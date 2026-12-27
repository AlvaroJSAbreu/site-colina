/* =========================================================
   ABERTA AGORA / FECHADA AGORA
   Mostra se cada loja está aberta, usando o horário de
   Juiz de Fora (mesmo que o celular do cliente esteja em
   outro fuso). Os horários e feriados ficam em dados-lojas.js.

   Para mostrar o status de uma loja em qualquer página, use:
   <p class="loja-status" data-loja="itamar"></p>
   (o data-loja é o "id" da loja em dados-lojas.js)
   ========================================================= */

/* Data e hora atuais em Juiz de Fora */
function dataEmJuizDeFora() {
    const agora = new Date();

    try {
        const partes = new Intl.DateTimeFormat("pt-BR", {
            timeZone: "America/Sao_Paulo",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23"
        }).formatToParts(agora);

        const valores = {};
        for (const parte of partes) {
            valores[parte.type] = parte.value;
        }

        return {
            ano: Number(valores.year),
            mes: Number(valores.month),
            dia: Number(valores.day),
            hora: Number(valores.hour) % 24,
            minuto: Number(valores.minute)
        };
    } catch (erro) {
        // Navegador muito antigo: usa o relógio do aparelho
        return {
            ano: agora.getFullYear(),
            mes: agora.getMonth() + 1,
            dia: agora.getDate(),
            hora: agora.getHours(),
            minuto: agora.getMinutes()
        };
    }
}

function doisDigitos(numero) {
    return String(numero).padStart(2, "0");
}

function ehFeriado(ano, mes, dia) {
    const diaMes = doisDigitos(dia) + "/" + doisDigitos(mes);
    const anoMesDia = ano + "-" + doisDigitos(mes) + "-" + doisDigitos(dia);
    return FERIADOS_FIXOS.includes(diaMes) || FERIADOS_MOVEIS.includes(anoMesDia);
}

/* Horário de uma loja em um dia (normal ou de fim de semana/feriado) */
function horarioDoDia(loja, ano, mes, dia) {
    const diaDaSemana = new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay();

    if (loja.diasEspeciais.includes(diaDaSemana) || ehFeriado(ano, mes, dia)) {
        return { abre: loja.abreEspecial, fecha: loja.fechaEspecial };
    }
    return { abre: loja.abre, fecha: loja.fecha };
}

function statusDaLoja(loja, data) {
    const hoje = horarioDoDia(loja, data.ano, data.mes, data.dia);
    const minutosAgora = data.hora * 60 + data.minuto;

    if (minutosAgora >= hoje.abre * 60 && minutosAgora < hoje.fecha * 60) {
        return { aberta: true, texto: "Aberta agora · fecha às " + hoje.fecha + "h" };
    }

    if (minutosAgora < hoje.abre * 60) {
        return { aberta: false, texto: "Fechada agora · abre às " + hoje.abre + "h" };
    }

    // Já fechou hoje: mostra o horário de abertura de amanhã
    const amanha = new Date(Date.UTC(data.ano, data.mes - 1, data.dia + 1));
    const horarioAmanha = horarioDoDia(loja, amanha.getUTCFullYear(), amanha.getUTCMonth() + 1, amanha.getUTCDate());
    return { aberta: false, texto: "Fechada agora · abre amanhã às " + horarioAmanha.abre + "h" };
}

function mostrarStatusDasLojas() {
    const data = dataEmJuizDeFora();
    const elementos = document.querySelectorAll("[data-loja]");

    for (const elemento of elementos) {
        const loja = LOJAS.find(function (item) {
            return item.id === elemento.dataset.loja;
        });

        if (!loja) {
            continue;
        }

        const status = statusDaLoja(loja, data);
        elemento.textContent = status.texto;
        elemento.classList.remove("status-aberta", "status-fechada");
        elemento.classList.add(status.aberta ? "status-aberta" : "status-fechada");
    }
}

if (typeof LOJAS === "undefined") {
    console.error("Não foi possível ler js/dados-lojas.js. Confira se o arquivo está carregado antes de lojas.js e se não falta nenhuma vírgula.");
} else {
    mostrarStatusDasLojas();
    // Atualiza a cada minuto, para quem deixa a página aberta
    setInterval(mostrarStatusDasLojas, 60000);
}
