const botoes = document.querySelectorAll(".filtro-btn");
const cards = document.querySelectorAll(".card-produto");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoes.forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    const categoria = botao.dataset.categoria;
    const usarHorizontal = categoria !== "todos";

    cards.forEach((card) => {
      const corresponde = categoria === "todos" || card.dataset.categoria === categoria;
      card.style.display = corresponde ? "flex" : "none";

      const img = card.querySelector(".card-imagem");
      if (img) {
        img.src = usarHorizontal ? img.dataset.imgH : img.dataset.imgR;
        img.classList.toggle("modo-horizontal", usarHorizontal);
      }
    });
  });
});