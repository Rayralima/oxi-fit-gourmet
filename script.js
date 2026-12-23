let WHATSAPP_NUMERO = "5500987654321";
let CATEGORIAS_LABEL = {};
let DESTAQUES_HERO = [];
let GUIA_BEBIDAS = {};
let PRODUTOS = [];

const CATEGORIAS_SUCOS = [
  "sucos-naturais",
  "sucos-gourmet",
  "suco-funcional",
  "sucos-sos",
];

let indiceDestaque = 0;
let categoriaGuiaAtual = "sucos-gourmet";

function montarLinkWhatsApp(mensagem) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

function limparQuantidadeIngrediente(texto) {
  const semQuantidade = texto
    .replace(
      /^\s*\d+([.,]\d+)?\s*(g|kg|ml|l|un|und|col\.?|colheres?|xícaras?|pedras?|folhas?|rodelas?|fatias?)?\s*(de\s+)?/i,
      ""
    )
    .trim();

  if (!semQuantidade) return texto;
  return semQuantidade.charAt(0).toUpperCase() + semQuantidade.slice(1);
}

/* Destaque rotativo do hero */
function inicializarHeroDestaque() {
  const btn = document.getElementById("hero-destaque-btn");
  const img = document.getElementById("hero-destaque-img");
  const titulo = document.getElementById("hero-destaque-titulo");
  const desc = document.getElementById("hero-destaque-desc");
  const lista = document.getElementById("hero-destaque-lista");

  if (!btn || !img || !titulo || !desc || !lista || !DESTAQUES_HERO.length) return;

  function aplicarDestaque(index) {
    const item = DESTAQUES_HERO[index % DESTAQUES_HERO.length];
    img.src = item.imagem;
    img.alt = item.alt;
    titulo.textContent = item.titulo;
    desc.textContent = item.descricao;
    lista.innerHTML = item.itens.map((li) => `<li>${li}</li>`).join("");
  }

  aplicarDestaque(0);

  btn.addEventListener("click", () => {
    indiceDestaque = (indiceDestaque + 1) % DESTAQUES_HERO.length;
    aplicarDestaque(indiceDestaque);
  });
}

/* Guia "Como é feito e benefícios" */
function renderizarGuiaBebida(bebida) {
  const listaIngredientes = document.getElementById("guia-lista-ingredientes");
  const listaBeneficios = document.getElementById("guia-lista-beneficios");
  const img = document.getElementById("guia-imagem-ingredientes");

  if (!listaIngredientes || !listaBeneficios) return;

  if (!bebida) {
    listaIngredientes.innerHTML = "<li>Em breve novas opções nesta categoria.</li>";
    listaBeneficios.innerHTML = "<li>Consulte disponibilidade pelo WhatsApp.</li>";
    if (img) {
      img.removeAttribute("src");
      img.classList.remove("visivel");
    }
    return;
  }

  listaIngredientes.innerHTML = bebida.ingredientes
    .map((item) => `<li>${limparQuantidadeIngrediente(item)}</li>`)
    .join("");

  listaBeneficios.innerHTML = bebida.beneficios
    .map((item) => `<li>${item}</li>`)
    .join("");

  if (img) {
    const srcImagem = bebida.imagemIngredientes || bebida.imagem;
    if (srcImagem) {
      img.src = srcImagem;
      img.alt = `Imagem de ${bebida.nome}`;
      img.classList.add("visivel");
    } else {
      img.removeAttribute("src");
      img.classList.remove("visivel");
    }
  }
}

function popularSubmenusGuia() {
  document.querySelectorAll("[data-guia-submenu]").forEach((ul) => {
    const cat = ul.dataset.guiaSubmenu;
    const bebidas = GUIA_BEBIDAS[cat] || [];
    const btnPai = ul.previousElementSibling;

    if (bebidas.length <= 1) {
      ul.innerHTML = "";
      ul.hidden = true;
      if (btnPai) {
        btnPai.dataset.guiaDireto = "true";
        btnPai.textContent = btnPai.textContent.replace(/\s*▸\s*$/, "");
      }
      return;
    }

    if (btnPai) delete btnPai.dataset.guiaDireto;

    ul.innerHTML = bebidas
      .map(
        (bebida, idx) => `
          <li>
            <button
              type="button"
              class="filtro-item-btn ${cat === categoriaGuiaAtual && idx === 0 ? "ativo" : ""}"
              data-guia-cat="${cat}"
              data-bebida-idx="${idx}"
            >
              ${bebida.nome}
            </button>
          </li>
        `
      )
      .join("");
  });
}

function inicializarGuia() {
  popularSubmenusGuia();
  const inicial = (GUIA_BEBIDAS[categoriaGuiaAtual] || [])[0];
  renderizarGuiaBebida(inicial);
}

/* Cardápio */
function renderizarProdutos(categoria = "todos") {
  const grid = document.getElementById("grid-produtos");
  if (!grid) return;

  let filtrados = PRODUTOS;

  if (categoria === "todos") {
    filtrados = PRODUTOS.filter((item) => CATEGORIAS_SUCOS.includes(item.categoria));
  } else {
    filtrados = PRODUTOS.filter((item) => item.categoria === categoria);
  }

  if (!filtrados.length) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center;">Nenhuma opção cadastrada nesta categoria ainda.</p>`;
    return;
  }

  grid.innerHTML = filtrados
    .map((produto) => {
      const msg = `Olá! Gostaria de pedir ${produto.nome} (${produto.preco}) na OxiFit Gourmet.`;
      const labelCategoria =
        produto.categoria === "salada-frutas"
          ? "Saladas"
          : produto.categoria === "shake-acai"
            ? "Shakes"
            : produto.categoriaNome || CATEGORIAS_LABEL[produto.categoria] || produto.categoria;

      return `
        <article class="card-produto">
          <div>
            <img
              src="${produto.imagem}"
              alt="${produto.nome}"
              class="card-imagem"
              loading="lazy"
            />
            <span class="categoria-label">${labelCategoria}</span>
            <h3>${produto.nome}</h3>
            <p>${produto.descricao}</p>
          </div>
          <div class="card-rodape">
            <span class="preco">${produto.preco}</span>
            <a
              class="btn-link"
              href="${montarLinkWhatsApp(msg)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pedir →
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

/* Dropdowns de filtro (sem disparar "todos" ao clicar em Sucos/Shakes) */
function inicializarDropdownsFiltro() {
  const containers = document.querySelectorAll(".filtro-dropdowns");

  function fecharSubmenus(container) {
    container.querySelectorAll(".filtro-submenu").forEach((sub) => {
      sub.hidden = true;
    });
  }

  function fecharTodos(exceto = null) {
    document.querySelectorAll(".filtro-item-wrap.aberto").forEach((wrap) => {
      if (wrap === exceto) return;
      wrap.classList.remove("aberto");
      const trigger = wrap.querySelector("[data-abrir-menu]");
      const menu = wrap.querySelector(".filtro-menu");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
      if (menu) menu.hidden = true;
      wrap.querySelectorAll(".filtro-submenu").forEach((sub) => {
        sub.hidden = true;
      });
    });
  }

  containers.forEach((container) => {
    const isGuia = container.id === "guia-filtros";

    container.querySelectorAll(".filtro-item-wrap").forEach((wrap) => {
      const trigger = wrap.querySelector("[data-abrir-menu]");
      const menu = wrap.querySelector(".filtro-menu");
      const pill = wrap.querySelector(".filtro-pill");

      if (trigger && menu) {
        trigger.addEventListener("click", (e) => {
          e.stopPropagation();
          const vaiAbrir = menu.hidden;
          fecharTodos(vaiAbrir ? wrap : null);
          menu.hidden = !vaiAbrir;
          wrap.classList.toggle("aberto", vaiAbrir);
          trigger.setAttribute("aria-expanded", String(vaiAbrir));
        });
      }

      wrap.querySelectorAll(".filtro-sub-btn").forEach((subBtn) => {
        subBtn.addEventListener("click", (e) => {
          e.stopPropagation();

          if (isGuia) {
            categoriaGuiaAtual = subBtn.dataset.guiaCat;
            const bebidas = GUIA_BEBIDAS[categoriaGuiaAtual] || [];
            renderizarGuiaBebida(bebidas[0] || null);

            const submenu = subBtn.nextElementSibling;
            fecharSubmenus(container);

            container.querySelectorAll(".filtro-sub-btn").forEach((b) => b.classList.remove("ativo"));
            subBtn.classList.add("ativo");
            container.querySelectorAll(".filtro-pill").forEach((p) => p.classList.remove("ativo"));
            if (pill) pill.classList.add("ativo");

            if (subBtn.dataset.guiaDireto === "true" || bebidas.length <= 1) {
              fecharTodos();
            } else if (submenu) {
              submenu.hidden = false;
            }
          } else {
            container.querySelectorAll(".filtro-pill").forEach((p) => p.classList.remove("ativo"));
            container.querySelectorAll(".filtro-sub-btn").forEach((b) => b.classList.remove("ativo"));
            subBtn.classList.add("ativo");
            if (pill) pill.classList.add("ativo");
            renderizarProdutos(subBtn.dataset.categoria);
            fecharTodos();
          }
        });
      });

      wrap.addEventListener("click", (e) => {
        const itemBtn = e.target.closest(".filtro-item-btn");
        if (!itemBtn) return;
        e.stopPropagation();

        container.querySelectorAll(".filtro-item-btn").forEach((b) => b.classList.remove("ativo"));
        itemBtn.classList.add("ativo");

        const cat = itemBtn.dataset.guiaCat;
        const idx = Number(itemBtn.dataset.bebidaIdx);
        const bebidas = GUIA_BEBIDAS[cat] || [];
        if (bebidas[idx]) {
          categoriaGuiaAtual = cat;
          renderizarGuiaBebida(bebidas[idx]);
        }
        fecharTodos();
      });

      const solo = wrap.querySelector(".filtro-pill-solo");
      if (solo && pill) {
        solo.addEventListener("click", () => {
          container.querySelectorAll(".filtro-pill").forEach((p) => p.classList.remove("ativo"));
          container.querySelectorAll(".filtro-sub-btn").forEach((b) => b.classList.remove("ativo"));
          pill.classList.add("ativo");
          fecharTodos();

          if (isGuia) {
            categoriaGuiaAtual = solo.dataset.guiaCat;
            const bebidas = GUIA_BEBIDAS[categoriaGuiaAtual] || [];
            renderizarGuiaBebida(bebidas[0] || null);
          } else {
            renderizarProdutos(solo.dataset.categoria);
          }
        });
      }
    });
  });

  document.addEventListener("click", () => fecharTodos());
}

function mostrarErroDados(mensagem) {
  const grid = document.getElementById("grid-produtos");
  const listaIng = document.getElementById("guia-lista-ingredientes");
  if (grid) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center;">${mensagem}</p>`;
  }
  if (listaIng) {
    listaIng.innerHTML = `<li>${mensagem}</li>`;
  }
}

/* Carrega os dados de data/catalogo.json */
async function carregarDados() {
  try {
    const resp = await fetch("./data/catalogo.json", { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();

    if (!data || !Array.isArray(data.itens) || data.itens.length === 0) {
      throw new Error("data/catalogo.json sem itens");
    }

    if (data.marca?.whatsapp) WHATSAPP_NUMERO = data.marca.whatsapp;

    CATEGORIAS_LABEL = {};
    (data.categorias || []).forEach((c) => {
      CATEGORIAS_LABEL[c.slug] = c.nome;
    });

    DESTAQUES_HERO = Array.isArray(data.destaquesHero) ? data.destaquesHero : [];

    GUIA_BEBIDAS = {};
    PRODUTOS = data.itens.map((item) => {
      if (!GUIA_BEBIDAS[item.categoria]) GUIA_BEBIDAS[item.categoria] = [];
      GUIA_BEBIDAS[item.categoria].push({
        nome: item.nome,
        imagem: item.imagem,
        imagemIngredientes: item.imagemIngredientes || "",
        ingredientes: item.ingredientes || [],
        beneficios: item.beneficios || [],
      });

      return {
        nome: item.nome,
        categoria: item.categoria,
        categoriaNome: item.categoriaNome,
        preco: item.preco,
        descricao: item.resumo || "",
        imagem: item.imagem,
      };
    });
    return true;
  } catch (erro) {
    console.error("Erro ao carregar data/catalogo.json:", erro);
    mostrarErroDados(`Não foi possível carregar data/catalogo.json (${erro.message}).`);
    return false;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const ok = await carregarDados();
  inicializarDropdownsFiltro();
  if (!ok) return;
  inicializarHeroDestaque();
  inicializarGuia();
  renderizarProdutos("todos");
});