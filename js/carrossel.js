/* =========================================================
   CARROSSEL DA PÁGINA INICIAL
   - Troca o destaque a cada 7 segundos.
   - Para quando o mouse ou o foco do teclado está nele,
     quando a aba fica escondida e quando o cliente aperta Pausar.
   - Não troca sozinho para quem pediu menos movimento no aparelho.
   - Sem JavaScript, mostra só o primeiro destaque.
   Para mudar textos e fotos, edite os destaques em index.html.
   ========================================================= */

function iniciarCarrossel() {
    const carrossel = document.querySelector(".carrossel");
    if (!carrossel) {
        return;
    }

    const slides = carrossel.querySelectorAll(".slide");
    if (slides.length < 2) {
        return;
    }

    const areaSlides = carrossel.querySelector(".slides");
    const controles = carrossel.querySelector(".carrossel-controles");
    const botaoPausa = carrossel.querySelector(".carrossel-pausa");
    const botaoAnterior = carrossel.querySelector(".carrossel-anterior");
    const botaoProximo = carrossel.querySelector(".carrossel-proximo");
    const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pontos = [];

    let atual = 0;
    let temporizador = null;
    let pausadoPeloCliente = menosMovimento.matches;
    let mouseDentro = false;
    let focoDentro = false;

    // Um ponto (botão) para cada destaque
    slides.forEach(function (slide, indice) {
        const ponto = document.createElement("button");
        ponto.type = "button";
        ponto.className = "carrossel-ponto";
        ponto.setAttribute("aria-label", "Mostrar destaque " + (indice + 1) + " de " + slides.length);

        const bolinha = document.createElement("span");
        ponto.appendChild(bolinha);

        ponto.addEventListener("click", function () {
            mostrar(indice);
        });

        controles.appendChild(ponto);
        pontos.push(ponto);
    });

    function mostrar(indice) {
        atual = (indice + slides.length) % slides.length;

        slides.forEach(function (slide, i) {
            slide.hidden = i !== atual;
        });

        pontos.forEach(function (ponto, i) {
            if (i === atual) {
                ponto.setAttribute("aria-current", "true");
            } else {
                ponto.removeAttribute("aria-current");
            }
        });
    }

    function podeTrocarSozinho() {
        return !pausadoPeloCliente && !mouseDentro && !focoDentro && !document.hidden;
    }

    function atualizarTroca() {
        clearInterval(temporizador);
        temporizador = null;

        if (podeTrocarSozinho()) {
            temporizador = setInterval(function () {
                mostrar(atual + 1);
            }, 7000);
            areaSlides.setAttribute("aria-live", "off");
        } else {
            // Parado: leitores de tela anunciam o destaque escolhido
            areaSlides.setAttribute("aria-live", "polite");
        }

        if (pausadoPeloCliente) {
            botaoPausa.textContent = "Continuar";
            botaoPausa.setAttribute("aria-label", "Continuar a troca automática dos destaques");
        } else {
            botaoPausa.textContent = "Pausar";
            botaoPausa.setAttribute("aria-label", "Pausar a troca automática dos destaques");
        }
    }

    botaoPausa.addEventListener("click", function () {
        pausadoPeloCliente = !pausadoPeloCliente;
        atualizarTroca();
    });

    botaoAnterior.addEventListener("click", function () {
        mostrar(atual - 1);
    });

    botaoProximo.addEventListener("click", function () {
        mostrar(atual + 1);
    });

    carrossel.addEventListener("mouseenter", function () {
        mouseDentro = true;
        atualizarTroca();
    });

    carrossel.addEventListener("mouseleave", function () {
        mouseDentro = false;
        atualizarTroca();
    });

    carrossel.addEventListener("focusin", function () {
        focoDentro = true;
        atualizarTroca();
    });

    carrossel.addEventListener("focusout", function (evento) {
        if (!carrossel.contains(evento.relatedTarget)) {
            focoDentro = false;
            atualizarTroca();
        }
    });

    document.addEventListener("visibilitychange", atualizarTroca);

    menosMovimento.addEventListener("change", function () {
        if (menosMovimento.matches) {
            pausadoPeloCliente = true;
            atualizarTroca();
        }
    });

    // Mostra os controles (ficam escondidos se não houver JavaScript)
    controles.hidden = false;
    botaoAnterior.hidden = false;
    botaoProximo.hidden = false;

    mostrar(0);
    atualizarTroca();
}

iniciarCarrossel();
