/* =========================================================
   MENU DO CELULAR
   Abre e fecha o menu pelo botão de três linhas.
   Também avisa os leitores de tela se o menu está aberto
   (aria-expanded) e fecha o menu com a tecla Esc.
   ========================================================= */

const menuBotao = document.getElementById("menu-botao");
const menuCabecalho = document.querySelector("header");

function abrirOuFecharMenu(abrir) {
    menuCabecalho.classList.toggle("menu-aberto", abrir);
    menuBotao.setAttribute("aria-expanded", abrir);
    menuBotao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
}

if (menuBotao && menuCabecalho) {
    menuBotao.addEventListener("click", function () {
        const estaAberto = menuBotao.getAttribute("aria-expanded") === "true";
        abrirOuFecharMenu(!estaAberto);
    });

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && menuBotao.getAttribute("aria-expanded") === "true") {
            abrirOuFecharMenu(false);
            menuBotao.focus();
        }
    });
}
