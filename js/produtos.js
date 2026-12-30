/* =========================================================
   PÁGINA DE PRODUTOS
   Monta as abas de categoria, o filtro "Só importados" e a
   lista de produtos. Os produtos ficam em dados-produtos.js e
   os vinhos em dados-vinhos.js. Na categoria "Vinhos e bebidas"
   aparecem também os filtros de filtros-vinhos.js.
   Um link como produtos.html#vinhos já abre a categoria certa.
   ========================================================= */

function iniciarPaginaProdutos() {
    const areaAbas = document.getElementById("abas-categorias");
    const areaFiltrosVinhos = document.getElementById("filtros-vinhos");
    const barraFiltro = document.getElementById("barra-filtro");
    const botaoImportados = document.getElementById("filtro-importados");
    const titulo = document.getElementById("categoria-nome");
    const descricao = document.getElementById("categoria-descricao");
    const contagem = document.getElementById("contagem-produtos");
    const lista = document.getElementById("lista-produtos");
    const avisoVazio = document.getElementById("sem-produtos");

    if (typeof PRODUTOS === "undefined" || typeof CATEGORIAS === "undefined" || typeof LOJAS === "undefined") {
        avisoVazio.textContent = "Não foi possível carregar os produtos agora. Fale com uma de nossas lojas pelo WhatsApp.";
        avisoVazio.hidden = false;
        console.error("Erro ao ler js/dados-produtos.js ou js/dados-lojas.js. Confira as vírgulas e as aspas desses arquivos.");
        return;
    }

    const TODAS = {
        id: "todos",
        nome: "Todos os produtos",
        descricao: "Uma seleção do que você encontra nas nossas lojas."
    };
    const opcoes = [TODAS].concat(CATEGORIAS);
    const botoesCategoria = [];
    const vinhos = listarVinhos();
    let filtrosVinhos = null;

    let categoriaAtual = TODAS;
    let soImportados = false;

    for (const categoria of opcoes) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "aba";
        botao.textContent = categoria.nome;
        botao.setAttribute("aria-pressed", "false");

        botao.addEventListener("click", function () {
            escolherCategoria(categoria);
            guardarNoEndereco(categoria);
        });

        areaAbas.appendChild(botao);
        botoesCategoria.push(botao);
    }

    if (vinhos.length > 0) {
        filtrosVinhos = criarFiltrosVinhos(areaFiltrosVinhos, vinhos, mostrarProdutos);
    }

    botaoImportados.addEventListener("click", function () {
        soImportados = !soImportados;
        botaoImportados.setAttribute("aria-pressed", soImportados);
        mostrarProdutos();
    });

    // Guarda a categoria no endereço (produtos.html#vinhos) sem recarregar
    function guardarNoEndereco(categoria) {
        const endereco = categoria.id === "todos" ? location.pathname : "#" + categoria.id;
        try {
            history.replaceState(null, "", endereco);
        } catch (erro) {
            // Alguns navegadores não deixam mudar o endereço de arquivos abertos no computador
        }
    }

    function categoriaDoEndereco() {
        const id = decodeURIComponent(location.hash.slice(1));
        return opcoes.find(function (categoria) {
            return categoria.id === id;
        }) || TODAS;
    }

    function escolherCategoria(categoria) {
        categoriaAtual = categoria;

        opcoes.forEach(function (opcao, indice) {
            botoesCategoria[indice].setAttribute("aria-pressed", opcao === categoria);
        });

        titulo.textContent = categoria.nome;
        descricao.textContent = categoria.descricao;
        areaFiltrosVinhos.hidden = categoria.id !== "vinhos" || !filtrosVinhos;
        mostrarProdutos();
    }

    // Os vinhos abrem a categoria deles; em "Todos os produtos", ficam no fim da lista
    function produtosDaCategoria() {
        if (categoriaAtual.id === "vinhos") {
            return vinhos.concat(PRODUTOS);
        }
        return PRODUTOS.concat(vinhos);
    }

    function mostrarProdutos() {
        const filtrandoVinhos = categoriaAtual.id === "vinhos" && filtrosVinhos && filtrosVinhos.temFiltro();

        const escolhidos = produtosDaCategoria().filter(function (produto) {
            const daCategoria = categoriaAtual.id === "todos" || produto.categoria === categoriaAtual.id;
            const passaNoImportado = !soImportados || produto.importado;
            const passaNosFiltros = !filtrandoVinhos || (produto.ehVinho && filtrosVinhos.combina(produto));
            return daCategoria && passaNoImportado && passaNosFiltros;
        });

        lista.textContent = "";
        for (const produto of escolhidos) {
            lista.appendChild(criarCartao(produto, "h3"));
        }

        const quantidade = escolhidos.length;
        const nomeDoItem = filtrandoVinhos ? "vinho" : "produto";
        let texto = quantidade + " " + nomeDoItem + (quantidade === 1 ? "" : "s");
        if (soImportados) {
            texto += quantidade === 1 ? " importado" : " importados";
        }
        contagem.textContent = texto;

        avisoVazio.hidden = quantidade !== 0;
        if (quantidade === 0) {
            avisoVazio.textContent = soImportados
                ? "Nenhum importado nesta categoria por enquanto. Pergunte pelo WhatsApp: as lojas têm muito mais."
                : "Em breve, novidades nesta categoria. Enquanto isso, pergunte pelo WhatsApp.";
        }
    }

    window.addEventListener("hashchange", function () {
        escolherCategoria(categoriaDoEndereco());
    });

    areaAbas.hidden = false;
    barraFiltro.hidden = false;
    escolherCategoria(categoriaDoEndereco());
}

iniciarPaginaProdutos();
document.querySelector(".secao-produtos").classList.add("pronta");
