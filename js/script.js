window.addEventListener(
  "scroll",
  () => {
    const scroll = window.scrollY;

    if (scroll > 50) {
      document.querySelector(".header").classList.add("scrolled");
    } else {
      document.querySelector(".header").classList.remove("scrolled");
    }
  },
  { passive: true },
);


const slides = document.querySelectorAll(".slide");
const btnAnterior = document.getElementById("btn-anterior");
const btnSeguinte = document.getElementById("btn-seguinte");
const textoLegenda = document.getElementById("texto-legenda");
const indicadoresContainer = document.getElementById("indicadores-container");
let indiceAtual = 0;
const miniaturas = document.querySelectorAll(".miniatura");

slides.forEach((_, index) => {
    const bolinha = document.createElement("button");
    bolinha.classList.add("bolinha");
    bolinha.setAttribute("aria-label", `Ir para a imagem ${index + 1}`);
    if (index === 0) bolinha.classList.add("ativa");
    bolinha.addEventListener("click", () => mostrarSlide(index));
    indicadoresContainer.appendChild(bolinha);
});

const bolinhas = document.querySelectorAll(".bolinha");

function mostrarSlide(novoIndice) {
    if (novoIndice < 0) {
        indiceAtual = slides.length - 1;
    } else if (novoIndice >= slides.length) {
        indiceAtual = 0;
    } else {
        indiceAtual = novoIndice;
    }
    slides.forEach((slide, i) => {
        slide.classList.toggle("ativo", i === indiceAtual);
    });
    bolinhas.forEach((bolinha, i) => {
        bolinha.classList.toggle("ativa", i === indiceAtual);
    });
    miniaturas.forEach((miniatura) => {
        miniatura.classList.toggle(
            "ativa",
            Number(miniatura.dataset.slide) === indiceAtual
        );
    });

    textoLegenda.textContent =
        slides[indiceAtual].getAttribute("data-legenda");
}

miniaturas.forEach((miniatura, index) => {

    miniatura.addEventListener("click", () => {

        if (index === 0) {
            mostrarSlide(0);
            const imagemMiniatura = miniatura.querySelector("img");
            const imagemPrincipal = slides[0].querySelector("img");
            const imagemTemporaria = imagemPrincipal.src;
            const altTemporario = imagemPrincipal.alt;
            imagemPrincipal.src = imagemMiniatura.src;
            imagemPrincipal.alt = imagemMiniatura.alt;
            imagemMiniatura.src = imagemTemporaria;
            imagemMiniatura.alt = altTemporario;
        } else {
            mostrarSlide(Number(miniatura.dataset.slide));
        }
    });
});
btnAnterior.addEventListener("click", () => {
    mostrarSlide(indiceAtual - 1);
});
btnSeguinte.addEventListener("click", () => {
    mostrarSlide(indiceAtual + 1);
});
