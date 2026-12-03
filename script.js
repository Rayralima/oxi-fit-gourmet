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