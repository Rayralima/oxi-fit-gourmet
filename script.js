const botoes = document.querySelectorAll(".filtro-btn");
const cards = document.querySelectorAll(".card-produto");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoes.forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");

    const categoria = botao.dataset.categoria;

    cards.forEach((card) => {
      const corresponde = categoria === "todos" || card.dataset.categoria === categoria;
      card.style.display = corresponde ? "" : "none";
    });
  });
});

const catalogoGuia = {
  "sucos-gourmet": {
    nomeCategoria: "Sucos Gourmet",
    itens: [
      {
        nome: "Abacaxi com Hortelã",
        preco: "R$ 7,00",
        ingredientes: ["100g de abacaxi", "5 folhas de hortelã", "180 ml de água gelada", "2 pedras de gelo"],
        preparo: "Bata o abacaxi e a água gelada, finalize com hortelã fresca e 2 pedras de gelo para um resultado leve e aromático.",
        beneficios: ["Refrescância imediata", "Aroma herbal suave da hortelã", "Hidratação leve no dia a dia", "Sabor natural equilibrado"]
      },
      {
        nome: "Maracujá com Manga",
        preco: "R$ 7,50",
        ingredientes: ["60g de manga picada", "40g de polpa de maracujá", "180 ml de água gelada", "2 pedras de gelo"],
        preparo: "Combine a manga picada, a polpa de maracujá, a água gelada e 2 pedras de gelo para equilibrar doçura e acidez tropical.",
        beneficios: ["Contraste tropical refrescante", "Fonte natural de vitaminas das frutas", "Ótima opção para tardes quentes", "Sabor frutado marcante"]
      },
      {
        nome: "Melancia com Hortelã e Limão",
        preco: "R$ 7,00",
        ingredientes: ["120g de melancia sem sementes", "5 folhas de hortelã", "Suco de 1/2 limão", "100 ml de água gelada", "Gelo"],
        preparo: "Misture a melancia sem sementes, o suco de 1/2 limão, 5 folhas de hortelã, 100 ml de água gelada e gelo.",
        beneficios: ["Alta hidratação refrescante", "Toque cítrico do limão com hortelã", "Leveza para dias quentes", "Preparo rápido e sabor suave"]
      },
      {
        nome: "Laranja com Morango",
        preco: "R$ 8,50",
        ingredientes: ["180 ml de suco de laranja natural", "60g de morangos (frescos ou congelados)", "2 pedras de gelo", "Opcional: 3 folhas de hortelã"],
        preparo: "Combine 180 ml de suco de laranja natural com 60g de morangos e 2 pedras de gelo (com 3 folhas de hortelã opcionais).",
        beneficios: ["Combinação cítrica e frutada", "Presença de vitamina C natural", "Textura agradável e refrescante", "Versátil para manhã ou lanche"]
      }
    ]
  },
  "suco-detox": {
    nomeCategoria: "Suco Detox",
    itens: [
      {
        nome: "Suco Verde (Couve, Abacaxi, Limão e Gengibre)",
        preco: "R$ 9,00",
        ingredientes: ["1 folha média de couve sem talo", "80g de abacaxi", "Suco de 1/2 limão", "3g de gengibre", "160 ml de água gelada (não coar)"],
        preparo: "Bata 1 folha média de couve sem talo, 80g de abacaxi, suco de 1/2 limão, 3g de gengibre e 160 ml de água gelada — sirva sem coar.",
        beneficios: ["Mantém fibras por não ser coado", "Toque picante suave do gengibre", "Frescor cítrico de limão e abacaxi", "Ideal para começar o dia com leveza"]
      },
      {
        nome: "Antitoxinas (Uva, Beterraba e Maçã)",
        preco: "R$ 9,50",
        ingredientes: ["3 a 4 uvas roxas", "35g de beterraba crua", "50g de maçã", "160 ml de água gelada"],
        preparo: "Bata 3 a 4 uvas roxas, 35g de beterraba crua e 50g de maçã com 160 ml de água gelada até ficar homogêneo.",
        beneficios: ["Combinação de frutas e raiz natural", "Doçura equilibrada pela maçã e uva", "Aporte de fibras e compostos vegetais", "Coloração intensa e sabor marcante"]
      }
    ]
  },
  "suco-funcional": {
    nomeCategoria: "Suco Funcional",
    itens: [
      {
        nome: "Metabolismo (Abacaxi, Kiwi, Limão e Gengibre)",
        preco: "R$ 9,50",
        ingredientes: ["60g de abacaxi", "1/2 kiwi descascado (40g)", "Suco de 1/2 limão", "3g de gengibre", "160 ml de água gelada"],
        preparo: "Bata 60g de abacaxi, 1/2 kiwi descascado (40g), suco de 1/2 limão e 3g de gengibre com 160 ml de água gelada.",
        beneficios: ["Perfil cítrico e levemente picante", "Combinação de kiwi, abacaxi e limão", "Sensação refrescante para o dia a dia", "Fácil de encaixar na rotina"]
      },
      {
        nome: "Limonada Funcional (Gengibre, Hortelã e Limão)",
        preco: "R$ 8,50",
        ingredientes: ["Suco de 1 limão e 1/2", "5 folhas de hortelã", "4g de gengibre", "200 ml de água gelada", "Gelo"],
        preparo: "Misture o suco de 1 limão e 1/2, 5 folhas de hortelã, 4g de gengibre e 200 ml de água gelada, finalizando com gelo.",
        beneficios: ["Frescor cítrico intenso do limão", "Toque aromático de hortelã e gengibre", "Boa hidratação gelada", "Opção leve e revigorante"]
      }
    ]
  },
  "suco-desincha": {
    nomeCategoria: "Suco Desincha",
    itens: [
      {
        nome: "Anti-inchaço (Beterraba, Maçã, Limão e Gengibre)",
        preco: "R$ 9,00",
        ingredientes: ["40g de beterraba crua", "60g de maçã", "Suco de 1/2 limão", "3g de gengibre", "160 ml de água gelada (não coar)"],
        preparo: "Bata 40g de beterraba crua, 60g de maçã, suco de 1/2 limão, 3g de gengibre e 160 ml de água gelada — sirva sem coar.",
        beneficios: ["Preserva fibras ao não coar", "Equilíbrio entre raiz, maçã e limão", "Nota levemente aquecida do gengibre", "Prático para a rotina diária"]
      },
      {
        nome: "Abacaxi com Gengibre e Limão",
        preco: "R$ 8,50",
        ingredientes: ["110g de abacaxi", "1 rodela fina de gengibre (3g)", "Suco de 1/2 limão", "170 ml de água gelada", "Gelo"],
        preparo: "Bata 110g de abacaxi, 1 rodela fina de gengibre (3g), suco de 1/2 limão e 170 ml de água gelada, servindo com gelo.",
        beneficios: ["Refrescância tropical com toque cítrico", "Presença suave de gengibre", "Boa opção após refeições ou lanches", "Preparo simples e saboroso"]
      }
    ]
  },
  "suco-imunidade": {
    nomeCategoria: "Suco Imunidade",
    itens: [
      {
        nome: "Laranja, Cenoura e Cúrcuma",
        preco: "R$ 9,50",
        ingredientes: ["180 ml de suco de laranja natural", "35g de cenoura crua", "1/2 colher (chá) rasa de cúrcuma em pó", "3g de gengibre"],
        preparo: "Bata 180 ml de suco de laranja natural com 35g de cenoura crua, 1/2 colher (chá) rasa de cúrcuma em pó e 3g de gengibre.",
        beneficios: ["Combinação cítrica com vegetais e especiarias", "Presença de vitamina C e carotenoides", "Toque terroso e aromático da cúrcuma", "Ótimo para reforçar a rotina diária"]
      },
      {
        nome: "Acerola com Limão",
        preco: "R$ 8,50",
        ingredientes: ["60g de polpa de acerola", "Suco de 1/2 limão", "180 ml de água gelada", "Gelo"],
        preparo: "Bata 60g de polpa de acerola com suco de 1/2 limão e 180 ml de água gelada, servindo com gelo.",
        beneficios: ["Sabor cítrico e refrescante", "Fonte natural de vitamina C", "Hidratação gelada e leve", "Rápido e fácil de consumir"]
      },
      {
        nome: "Manga com Limão e Gengibre",
        preco: "R$ 9,00",
        ingredientes: ["80g de manga", "Suco de 1/2 limão", "3g de gengibre", "170 ml de água gelada", "Gelo"],
        preparo: "Bata 80g de manga, suco de 1/2 limão, 3g de gengibre e 170 ml de água gelada, finalizando com gelo.",
        beneficios: ["Cremosidade natural da manga com toque cítrico", "Leve picância do gengibre", "Sabor encorpado e refrescante", "Boa alternativa para o meio do dia"]
      }
    ]
  },
  "vitamina-energia": {
    nomeCategoria: "Vitamina Energia",
    itens: [
      {
        nome: "Energia Matinal (Banana, Mamão e Aveia)",
        preco: "R$ 10,00",
        ingredientes: ["50g de banana", "60g de mamão", "10g de aveia em flocos", "1 pitada de canela", "160 ml de leite gelado"],
        preparo: "Bata 50g de banana, 60g de mamão, 10g de aveia em flocos, 1 pitada de canela e 160 ml de leite gelado até ficar cremoso.",
        beneficios: ["Ideal para café da manhã ou manhã corrida", "Fibras da aveia e das frutas", "Aroma suave de canela", "Textura cremosa e nutritiva"]
      },
      {
        nome: "Energia Cacau (Banana, Aveia e Cacau)",
        preco: "R$ 10,00",
        ingredientes: ["70g de banana madura", "10g de aveia em flocos", "1 colher (chá) de cacau 100%", "1 pitada de canela", "160 ml de leite gelado"],
        preparo: "Bata 70g de banana madura, 10g de aveia em flocos, 1 colher (chá) de cacau 100%, 1 pitada de canela e 160 ml de leite gelado.",
        beneficios: ["Sabor intenso de cacau 100% com banana", "Aveia em flocos para maior saciedade", "Sem necessidade de fruta extra", "Excelente para lanches energéticos"]
      }
    ]
  },
  "shake-proteico": {
    nomeCategoria: "Shake Proteico",
    itens: [
      {
        nome: "Shake Proteico Cacau e Banana",
        preco: "R$ 15,00",
        ingredientes: ["50g de banana congelada", "20g de Whey Protein", "1 colher (chá) de cacau 100%", "170 ml de leite ou água gelada"],
        preparo: "Bata 50g de banana congelada, 20g de Whey Protein, 1 colher (chá) de cacau 100% e 170 ml de leite ou água gelada.",
        beneficios: ["Aporte de 20g de Whey Protein por porção", "Textura gelada e encorpada com banana congelada", "Toque de cacau 100%", "Ótimo para pós-treino ou lanche proteico"]
      },
      {
        nome: "Shake Proteico Morango e Aveia",
        preco: "R$ 15,00",
        ingredientes: ["60g de morangos congelados", "20g de Whey Protein", "10g de aveia em flocos", "170 ml de leite ou água gelada"],
        preparo: "Bata 60g de morangos congelados, 20g de Whey Protein, 10g de aveia em flocos e 170 ml de leite ou água gelada.",
        beneficios: ["Combina Whey Protein com aveia em flocos", "Frescor frutado dos morangos congelados", "Boa saciedade para o dia a dia", "Prático para rotina de treinos"]
      }
    ]
  }
};

const guiaCatBotoes = document.querySelectorAll(".guia-cat-btn");
const guiaBebidasContainer = document.getElementById("guia-bebidas");
const guiaBadgeCategoria = document.getElementById("guia-badge-categoria");
const guiaTituloBebida = document.getElementById("guia-titulo-bebida");
const guiaTextoPreparo = document.getElementById("guia-texto-preparo");
const guiaListaIngredientes = document.getElementById("guia-lista-ingredientes");
const guiaListaBeneficios = document.getElementById("guia-lista-beneficios");
const guiaLinkWhats = document.getElementById("guia-link-whats");

let categoriaAtualGuia = "sucos-gourmet";
let indiceBebidaAtual = 0;

function renderizarDetalhesBebida(catKey, idx) {
  const categoriaObj = catalogoGuia[catKey];
  if (!categoriaObj) return;

  const item = categoriaObj.itens[idx] || categoriaObj.itens[0];
  guiaBadgeCategoria.textContent = categoriaObj.nomeCategoria;
  guiaTituloBebida.textContent = `${item.nome} — ${item.preco}`;
  guiaTextoPreparo.textContent = item.preparo;

  guiaListaIngredientes.innerHTML = item.ingredientes
    .map((ing) => `<li>${ing}</li>`)
    .join("");

  guiaListaBeneficios.innerHTML = item.beneficios
    .map((ben) => `<li>${ben}</li>`)
    .join("");

  const msg = encodeURIComponent(
    `Olá! Quero pedir ${item.nome} (${categoriaObj.nomeCategoria} - ${item.preco}).`
  );
  guiaLinkWhats.href = `https://wa.me/5500987654321?text=${msg}`;
}

function renderizarBebidasDaCategoria(catKey, idxSelecionado = 0) {
  const categoriaObj = catalogoGuia[catKey];
  if (!categoriaObj || !guiaBebidasContainer) return;

  guiaBebidasContainer.innerHTML = "";

  categoriaObj.itens.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `guia-bebida-btn${idx === idxSelecionado ? " ativo" : ""}`;
    btn.textContent = item.nome;
    btn.addEventListener("click", () => {
      indiceBebidaAtual = idx;
      guiaBebidasContainer.querySelectorAll(".guia-bebida-btn").forEach((b, i) => {
        b.classList.toggle("ativo", i === idx);
      });
      renderizarDetalhesBebida(catKey, idx);
    });
    guiaBebidasContainer.appendChild(btn);
  });

  renderizarDetalhesBebida(catKey, idxSelecionado);
}

guiaCatBotoes.forEach((btn) => {
  btn.addEventListener("click", () => {
    guiaCatBotoes.forEach((b) => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    categoriaAtualGuia = btn.dataset.guiaCat;
    indiceBebidaAtual = 0;
    renderizarBebidasDaCategoria(categoriaAtualGuia, 0);
  });
});

if (guiaBebidasContainer) {
  renderizarBebidasDaCategoria(categoriaAtualGuia, indiceBebidaAtual);
}