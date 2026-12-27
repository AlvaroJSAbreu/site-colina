/* =========================================================
   DESTAQUES DA SEMANA (PÁGINA INICIAL)
   Mostra os produtos marcados com destaque: true em
   dados-produtos.js (no máximo 4, na ordem da lista).
   Se nenhum estiver marcado, a seção some da página.
   ========================================================= */

function mostrarDestaques() {
    const secao = document.getElementById("destaques");
    const lista = document.getElementById("lista-destaques");

    if (!secao || !lista) {
        return;
    }

    if (typeof PRODUTOS === "undefined" || typeof LOJAS === "undefined") {
        secao.hidden = true;
        console.error("Erro ao ler js/dados-produtos.js ou js/dados-lojas.js. Confira as vírgulas e as aspas desses arquivos.");
        return;
    }

    const destaques = PRODUTOS.filter(function (produto) {
        return produto.destaque;
    }).slice(0, 4);

    if (destaques.length === 0) {
        secao.hidden = true;
        return;
    }

    for (const produto of destaques) {
        lista.appendChild(criarCartaoProduto(produto, "h3"));
    }
}

mostrarDestaques();
