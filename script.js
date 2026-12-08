
document.addEventListener("DOMContentLoaded", function () {

  let slideAtual = 0;

  const slides = document.querySelectorAll(".slide");
  const bolinhas = document.querySelectorAll(".bolinha");
  const setas = document.querySelectorAll(".seta");

  function mostrarSlide(indice) {

    slides[slideAtual].classList.remove("active");
    bolinhas[slideAtual].classList.remove("ativa");

    slideAtual = (indice + slides.length) % slides.length;

    slides[slideAtual].classList.add("active");
    bolinhas[slideAtual].classList.add("ativa");
  }

  // Setas
  setas.forEach(function (seta) {
    seta.addEventListener("click", function () {
      const direcao = Number(seta.dataset.direcao);
      mostrarSlide(slideAtual + direcao);
    });
  });

  // Bolinhas
  bolinhas.forEach(function (bolinha) {
    bolinha.addEventListener("click", function () {
      const indice = Number(bolinha.dataset.slide);
      mostrarSlide(indice);
    });
  });

  // Troca automática
  setInterval(function () {
    mostrarSlide(slideAtual + 1);
  }, 5000);

});

// MENU HAMBÚRGUER

document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle");
  const menuPrincipal = document.getElementById("menuPrincipal");

  if (!menuToggle || !menuPrincipal) return;

  function fecharMenu() {
    menuToggle.classList.remove("active");
    menuPrincipal.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  }

  menuToggle.addEventListener("click", () => {

    const menuAberto = menuPrincipal.classList.toggle("active");

    menuToggle.classList.toggle("active", menuAberto);

    menuToggle.setAttribute("aria-expanded", menuAberto);
    menuToggle.setAttribute(
      "aria-label",
      menuAberto ? "Fechar menu" : "Abrir menu"
    );

  });

  // Fecha ao clicar em um link
  menuPrincipal.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", fecharMenu);
  });

  // Fecha ao clicar fora do menu
  document.addEventListener("click", (event) => {

    if (
      !menuPrincipal.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      fecharMenu();
    }

  });

  // Fecha ao pressionar ESC
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      fecharMenu();
    }
  });

});