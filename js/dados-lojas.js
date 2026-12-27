/* =========================================================
   DADOS DAS LOJAS
   Este arquivo guarda os horários, os WhatsApps e os feriados.
   Os outros scripts usam estas informações para mostrar
   "Aberta agora" e montar os links de pedido.
   Ao mudar um horário aqui, mude também:
   - o texto dos horários em index.html e em lojas.html;
   - os horários do bloco "application/ld+json" no fim de
     lojas.html (são os dados que o Google lê).
   ========================================================= */

const LOJAS = [
    {
        id: "itamar",
        nome: "Itamar Franco",
        whatsapp: "5532988149867",
        abre: 8,             // segunda a sábado
        fecha: 22,
        abreEspecial: 9,     // domingos e feriados
        fechaEspecial: 21,
        diasEspeciais: [0]   // 0 = domingo, 6 = sábado
    },
    {
        id: "sao-pedro",
        nome: "São Pedro",
        whatsapp: "5532984639376",
        abre: 9,             // segunda a sexta
        fecha: 21,
        abreEspecial: 8,     // sábados, domingos e feriados
        fechaEspecial: 20,
        diasEspeciais: [0, 6]
    },
    {
        id: "olegario",
        nome: "Olegário Maciel",
        whatsapp: "5532999151522",
        abre: 10,            // segunda a sexta
        fecha: 22,
        abreEspecial: 9,     // sábados, domingos e feriados
        fechaEspecial: 21,
        diasEspeciais: [0, 6]
    }
];

/* Feriados com a mesma data todo ano (dia/mês) */
const FERIADOS_FIXOS = [
    "01/01", // Confraternização Universal
    "21/04", // Tiradentes
    "01/05", // Dia do Trabalho
    "13/06", // Santo Antônio (Juiz de Fora)
    "07/09", // Independência
    "12/10", // Nossa Senhora Aparecida
    "02/11", // Finados
    "15/11", // Proclamação da República
    "20/11", // Consciência Negra
    "25/12"  // Natal
];

/* Feriados que mudam de data a cada ano (ano-mês-dia).
   Já estão aqui 2027 e 2028. No fim de 2028, acrescente as
   datas de 2029 (Carnaval, Sexta-feira Santa e Corpus Christi).
   Datas de anos que já passaram podem ser apagadas. */
const FERIADOS_MOVEIS = [
    "2027-02-08", // Carnaval (segunda)
    "2027-02-09", // Carnaval (terça)
    "2027-03-26", // Sexta-feira Santa
    "2027-05-27", // Corpus Christi

    "2028-02-28", // Carnaval (segunda)
    "2028-02-29", // Carnaval (terça)
    "2028-04-14", // Sexta-feira Santa
    "2028-06-15"  // Corpus Christi
];
