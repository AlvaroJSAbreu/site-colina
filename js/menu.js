const botao = document.getElementById("menu-botao");
const header = document.querySelector("header");

botao.addEventListener("click", function () {
    header.classList.toggle("menu-aberto");
});