const agora = new Date();
const hora = agora.getHours();
const dia = agora.getDay();

const diaDoMes = String(agora.getDate()).padStart(2, "0");
const mes = String(agora.getMonth() + 1).padStart(2, "0");
const hoje = `${diaDoMes}/${mes}`;

const feriados = [
    // Nacionais de data fixa (iguais todo ano)
    "01/01", // Confraternização Universal
    "21/04", // Tiradentes
    "01/05", // Dia do Trabalho
    "07/09", // Independência
    "12/10", // Nossa Senhora Aparecida
    "02/11", // Finados
    "15/11", // Proclamação da República
    "20/11", // Consciência Negra
    "25/12", // Natal

    // Nacional que muda de data (2027)
    "26/03", // Sexta-feira Santa

    // Municipais de Juiz de Fora (2027)
    "27/05", // Corpus Christi
    "13/06", // Santo Antônio

    // Pontos facultativos (2027) - confirmar se as lojas usam horário de feriado
    "08/02", // Carnaval (segunda)
    "09/02"  // Carnaval (terça)
];
const ehFeriado = feriados.includes(hoje);

const lojas = [
    {
        nome: "Itamar Franco",
        statusId: "status-itamar",
        abre: 8,
        fecha: 22,
        abreEspecial: 9,
        fechaEspecial: 21,
        diasEspeciais: [0]
    },
    {
        nome: "Olegário Maciel",
        statusId: "status-olegario",
        abre: 10,
        fecha: 22,
        abreEspecial: 9,
        fechaEspecial: 21,
        diasEspeciais: [0, 6]
    },
    {
        nome: "São Pedro",
        statusId: "status-saopedro",
        abre: 9,
        fecha: 21,
        abreEspecial: 8,
        fechaEspecial: 20,
        diasEspeciais: [0, 6]
    }
];

function estaAberta(hora, abre, fecha) {
    return hora >= abre && hora < fecha;
}

for (const loja of lojas) {
    let abre;
    let fecha;

    if (loja.diasEspeciais.includes(dia) || ehFeriado) {
        abre = loja.abreEspecial;
        fecha = loja.fechaEspecial;
    } else {
        abre = loja.abre;
        fecha = loja.fecha;
    }

    const status = document.getElementById(loja.statusId);

    if (estaAberta(hora, abre, fecha)) {
        status.textContent = `Aberta agora · até as ${fecha}h`;
        status.classList.add("aberta");
    } else {
        status.textContent = `Fechada agora · abre às ${abre}h`;
        status.classList.add("fechada");
    }
}