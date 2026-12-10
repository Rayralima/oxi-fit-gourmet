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

// Preencha `imagemIngredientes` com o caminho da imagem de cada bebida quando quiser exibir (ex.: "images/ing-abacaxi-hortela.jpg")
const catalogoGuia = {
  "sucos-gourmet": {
    nomeCategoria: "Sucos Gourmet",
    itens: [
      {
        nome: "Abacaxi com Hortelã",
        preco: "R$ 7,00",
        imagemIngredientes: "",
        ingredientes: ["100g de abacaxi", "5 folhas de hortelã", "180 ml de água gelada", "2 pedras de gelo"],
        beneficios: [
          "Fonte de vitamina C e bromelina do abacaxi",
          "Auxilia na digestão e reduz a retenção de líquidos",
          "Hidratação refrescante e de baixa caloria"
        ]
      },
      {
        nome: "Maracujá com Manga",
        preco: "R$ 7,50",
        imagemIngredientes: "",
        ingredientes: ["60g de manga picada", "40g de polpa de maracujá", "180 ml de água gelada", "2 pedras de gelo"],
        beneficios: [
          "Rico em vitaminas A e C",
          "Fibras naturais que apoiam a saciedade e o intestino",
          "Ajuda a equilibrar a vontade de doces no lanche"
        ]
      },
      {
        nome: "Melancia com Hortelã e Limão",
        preco: "R$ 7,00",
        imagemIngredientes: "",
        ingredientes: ["120g de melancia sem sementes", "5 folhas de hortelã", "Suco de 1/2 limão", "100 ml de água gelada", "Gelo"],
        beneficios: [
          "Alta concentração de água para diminuir retenção líquida",
          "Fonte de vitamina C e antioxidantes",
          "Leve, refrescante e com poucas calorias"
        ]
      },
      {
        nome: "Laranja com Morango",
        preco: "R$ 8,50",
        imagemIngredientes: "",
        ingredientes: ["180 ml de suco de laranja natural", "60g de morangos (frescos ou congelados)", "2 pedras de gelo", "Opcional: 3 folhas de hortelã"],
        beneficios: [
          "Alto teor de vitamina C e antioxidantes",
          "Apoia as defesas naturais e a disposição diária",
          "Sabor frutado leve e refrescante"
        ]
      }
    ]
  },
  "suco-detox": {
    nomeCategoria: "Suco Detox",
    itens: [
      {
        nome: "Suco Verde (Couve, Abacaxi, Limão e Gengibre)",
        preco: "R$ 9,00",
        imagemIngredientes: "",
        ingredientes: ["1 folha média de couve sem talo", "80g de abacaxi", "Suco de 1/2 limão", "3g de gengibre", "160 ml de água gelada (não coar)"],
        beneficios: [
          "Rico em fibras por ser servido sem coar",
          "Auxilia na redução da retenção de líquidos",
          "Gengibre apoia o metabolismo e o gasto calórico leve",
          "Fonte de vitaminas A, C e K e compostos digestivos"
        ]
      },
      {
        nome: "Antitoxinas (Uva, Beterraba e Maçã)",
        preco: "R$ 9,50",
        imagemIngredientes: "",
        ingredientes: ["3 a 4 uvas roxas", "35g de beterraba crua", "50g de maçã", "160 ml de água gelada"],
        beneficios: [
          "Rico em antioxidantes (polifenóis e betalaínas)",
          "Fibras que favorecem a saciedade e o trânsito intestinal",
          "Auxilia na circulação e na energia do dia a dia"
        ]
      }
    ]
  },
  "suco-funcional": {
    nomeCategoria: "Suco Funcional",
    itens: [
      {
        nome: "Metabolismo (Abacaxi, Kiwi, Limão e Gengibre)",
        preco: "R$ 9,50",
        imagemIngredientes: "",
        ingredientes: ["60g de abacaxi", "1/2 kiwi descascado (40g)", "Suco de 1/2 limão", "3g de gengibre", "160 ml de água gelada"],
        beneficios: [
          "Gengibre e limão apoiam a ativação metabólica e digestiva",
          "Fonte de vitamina C e enzimas naturais do kiwi e abacaxi",
          "Ajuda a diminuir retenção líquida e inchaço"
        ]
      },
      {
        nome: "Limonada Funcional (Gengibre, Hortelã e Limão)",
        preco: "R$ 8,50",
        imagemIngredientes: "",
        ingredientes: ["Suco de 1 limão e 1/2", "5 folhas de hortelã", "4g de gengibre", "200 ml de água gelada", "Gelo"],
        beneficios: [
          "Gengibre estimula o metabolismo e auxilia na queima calórica leve",
          "Favorece a digestão e reduz sensação de estufamento",
          "Rico em vitamina C com baixíssima caloria"
        ]
      }
    ]
  },
  "suco-desincha": {
    nomeCategoria: "Suco Desincha",
    itens: [
      {
        nome: "Anti-inchaço (Beterraba, Maçã, Limão e Gengibre)",
        preco: "R$ 9,00",
        imagemIngredientes: "",
        ingredientes: ["40g de beterraba crua", "60g de maçã", "Suco de 1/2 limão", "3g de gengibre", "160 ml de água gelada (não coar)"],
        beneficios: [
          "Ajuda a diminuir a retenção de líquidos e o inchaço",
          "Fibras naturais sem coar auxiliam na digestão e saciedade",
          "Gengibre apoia o ritmo metabólico e a leveza diária"
        ]
      },
      {
        nome: "Abacaxi com Gengibre e Limão",
        preco: "R$ 8,50",
        imagemIngredientes: "",
        ingredientes: ["110g de abacaxi", "1 rodela fina de gengibre (3g)", "Suco de 1/2 limão", "170 ml de água gelada", "Gelo"],
        beneficios: [
          "Auxilia na redução de retenção hídrica e inchaço",
          "Bromelina e gengibre favorecem a digestão e o gasto calórico leve",
          "Fonte de vitamina C e alta hidratação"
        ]
      }
    ]
  },
  "suco-imunidade": {
    nomeCategoria: "Suco Imunidade",
    itens: [
      {
        nome: "Laranja, Cenoura e Cúrcuma",
        preco: "R$ 9,50",
        imagemIngredientes: "",
        ingredientes: ["180 ml de suco de laranja natural", "35g de cenoura crua", "1/2 colher (chá) rasa de cúrcuma em pó", "3g de gengibre"],
        beneficios: [
          "Rico em vitaminas C e A (betacaroteno)",
          "Cúrcuma e gengibre têm ação antioxidante e anti-inflamatória",
          "Fortalece as defesas naturais e apoia a recuperação"
        ]
      },
      {
        nome: "Acerola com Limão",
        preco: "R$ 8,50",
        imagemIngredientes: "",
        ingredientes: ["60g de polpa de acerola", "Suco de 1/2 limão", "180 ml de água gelada", "Gelo"],
        beneficios: [
          "Alto teor de vitamina C natural",
          "Reforça o sistema imunológico e a proteção antioxidante",
          "Leve, refrescante e de baixa caloria"
        ]
      },
      {
        nome: "Manga com Limão e Gengibre",
        preco: "R$ 9,00",
        imagemIngredientes: "",
        ingredientes: ["80g de manga", "Suco de 1/2 limão", "3g de gengibre", "170 ml de água gelada", "Gelo"],
        beneficios: [
          "Fonte de vitaminas A e C e antioxidantes",
          "Gengibre auxilia na digestão e no conforto gástrico",
          "Fibras da manga ajudam na saciedade e na energia"
        ]
      }
    ]
  },
  "vitamina-energia": {
    nomeCategoria: "Vitamina Energia",
    itens: [
      {
        nome: "Energia Matinal (Banana, Mamão e Aveia)",
        preco: "R$ 10,00",
        imagemIngredientes: "",
        ingredientes: ["50g de banana", "60g de mamão", "10g de aveia em flocos", "1 pitada de canela", "160 ml de leite gelado"],
        beneficios: [
          "Energia sustentada para começar o dia com disposição",
          "Aveia e mamão favorecem a saciedade e o intestino",
          "Canela auxilia no controle glicêmico e tem toque termogênico suave"
        ]
      },
      {
        nome: "Energia Cacau (Banana, Aveia e Cacau)",
        preco: "R$ 10,00",
        imagemIngredientes: "",
        ingredientes: ["70g de banana madura", "10g de aveia em flocos", "1 colher (chá) de cacau 100%", "1 pitada de canela", "160 ml de leite gelado"],
        beneficios: [
          "Cacau 100% fornece antioxidantes e apoia o foco e o humor",
          "Banana e aveia garantem energia prolongada e saciedade",
          "Ajuda a controlar a vontade de doces fora de hora"
        ]
      }
    ]
  },
  "shake-proteico": {
    nomeCategoria: "Shake Proteico",
    itens: [
      {
        nome: "Shake Proteico Cacau e Banana",
        preco: "R$ 15,00",
        imagemIngredientes: "",
        ingredientes: ["50g de banana congelada", "20g de Whey Protein", "1 colher (chá) de cacau 100%", "170 ml de leite ou água gelada"],
        beneficios: [
          "20g de Whey Protein para recuperação e manutenção muscular",
          "Alta saciedade, auxiliando no controle calórico",
          "Cacau 100% com antioxidantes para pós-treino ou lanche"
        ]
      },
      {
        nome: "Shake Proteico Morango e Aveia",
        preco: "R$ 15,00",
        imagemIngredientes: "",
        ingredientes: ["60g de morangos congelados", "20g de Whey Protein", "10g de aveia em flocos", "170 ml de leite ou água gelada"],
        beneficios: [
          "20g de Whey Protein combinados às fibras da aveia",
          "Saciedade duradoura e apoio à massa magra",
          "Morangos com vitamina C e antioxidantes"
        ]
      }
    ]
  }
};

const guiaCatBotoes = document.querySelectorAll(".guia-cat-btn");
const guiaBebidasContainer = document.getElementById("guia-bebidas");
const guiaImgIngredientes = document.getElementById("guia-imagem-ingredientes");
const guiaListaIngredientes = document.getElementById("guia-lista-ingredientes");
const guiaListaBeneficios = document.getElementById("guia-lista-beneficios");
const guiaLinkWhats = document.getElementById("guia-link-whats");

let categoriaAtualGuia = "sucos-gourmet";
let indiceBebidaAtual = 0;

function renderizarDetalhesBebida(catKey, idx) {
  const categoriaObj = catalogoGuia[catKey];
  if (!categoriaObj) return;

  const item = categoriaObj.itens[idx] || categoriaObj.itens[0];

  if (guiaImgIngredientes) {
    if (item.imagemIngredientes && item.imagemIngredientes.trim() !== "") {
      guiaImgIngredientes.src = item.imagemIngredientes;
      guiaImgIngredientes.alt = `Ingredientes de ${item.nome}`;
      guiaImgIngredientes.classList.add("visivel");
    } else {
      guiaImgIngredientes.removeAttribute("src");
      guiaImgIngredientes.alt = `Ingredientes de ${item.nome}`;
      guiaImgIngredientes.classList.remove("visivel");
    }
  }

  if (guiaListaIngredientes) {
    guiaListaIngredientes.innerHTML = item.ingredientes
      .map((ing) => `<li>${ing}</li>`)
      .join("");
  }

  if (guiaListaBeneficios) {
    guiaListaBeneficios.innerHTML = item.beneficios
      .map((ben) => `<li>${ben}</li>`)
      .join("");
  }

  if (guiaLinkWhats) {
    const msg = encodeURIComponent(
      `Olá! Quero pedir ${item.nome} (${categoriaObj.nomeCategoria} - ${item.preco}).`
    );
    guiaLinkWhats.href = `https://wa.me/5500987654321?text=${msg}`;
  }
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

const destaquesHero = [
  {
    titulo: "Suco Verde — Suco Detox",
    imagem: "images/SDsucoverde.jpg",
    alt: "Suco Verde (Couve, Abacaxi, Limão e Gengibre)",
    descricao:
      "Couve, abacaxi, limão e gengibre preparados com frescor para apoiar a rotina diária com leveza.",
    itens: [
      "Suco Verde e Antitoxinas",
      "Sucos gourmet, funcionais e desincha",
      "Vitaminas de energia e shakes proteicos",
      "Pedido direto pelo WhatsApp"
    ]
  },
  {
    titulo: "Antitoxinas — Suco Detox",
    imagem: "images/SDantitoxinas.jpg",
    alt: "Suco Detox Antitoxinas (Uva, Beterraba e Maçã)",
    descricao:
      "Uva roxa, beterraba crua e maçã combinadas para oferecer antioxidantes, fibras e disposição no dia a dia.",
    itens: [
      "Antitoxinas e Suco Verde",
      "Sucos gourmet, funcionais e desincha",
      "Vitaminas de energia e shakes proteicos",
      "Pedido direto pelo WhatsApp"
    ]
  }
];

const heroDestaqueBtn = document.getElementById("hero-destaque-btn");
const heroDestaqueImg = document.getElementById("hero-destaque-img");
const heroDestaqueTitulo = document.getElementById("hero-destaque-titulo");
const heroDestaqueDesc = document.getElementById("hero-destaque-desc");
const heroDestaqueLista = document.getElementById("hero-destaque-lista");

let indiceDestaqueHero = 0;

function atualizarDestaqueHero(idx) {
  const destaque = destaquesHero[idx];
  if (!destaque) return;

  if (heroDestaqueImg) {
    heroDestaqueImg.src = destaque.imagem;
    heroDestaqueImg.alt = destaque.alt;
  }
  if (heroDestaqueTitulo) {
    heroDestaqueTitulo.textContent = destaque.titulo;
  }
  if (heroDestaqueDesc) {
    heroDestaqueDesc.textContent = destaque.descricao;
  }
  if (heroDestaqueLista) {
    heroDestaqueLista.innerHTML = destaque.itens
      .map((item) => `<li>${item}</li>`)
      .join("");
  }
}

if (heroDestaqueBtn) {
  heroDestaqueBtn.addEventListener("click", () => {
    indiceDestaqueHero = (indiceDestaqueHero + 1) % destaquesHero.length;
    atualizarDestaqueHero(indiceDestaqueHero);
  });
}