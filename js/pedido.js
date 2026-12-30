/* =========================================================
   PEDIDO PELO WHATSAPP E CARTÃO DE PRODUTO
   Funções usadas pela página de produtos e pelos destaques
   da página inicial:
   - criarMenuPedido: o menu "Pedir pelo WhatsApp" com uma
     opção por loja, já com a mensagem pronta;
   - criarCartaoProduto: o cartão com foto, selos, nome e menu.
   Usa os dados de dados-lojas.js. Todo texto entra com
   textContent, nunca com innerHTML (regra de segurança).
   ========================================================= */

function linkWhatsapp(numero, mensagem) {
    return "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);
}

function criarMenuPedido(nomeDoProduto) {
    const menu = document.createElement("details");
    menu.className = "pedido";

    const titulo = document.createElement("summary");
    titulo.textContent = "Pedir pelo WhatsApp";
    menu.appendChild(titulo);

    const lista = document.createElement("ul");
    const mensagem = "Olá! Vim pelo site do Colina e tenho interesse em: " + nomeDoProduto + ".";

    for (const loja of LOJAS) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = linkWhatsapp(loja.whatsapp, mensagem);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Loja " + loja.nome;
        item.appendChild(link);
        lista.appendChild(item);
    }

    menu.appendChild(lista);
    return menu;
}

/* Monta o cartão de um produto (usado na página de produtos e nos destaques) */
function criarCartaoProduto(produto, nivelTitulo) {
    const item = document.createElement("li");

    const cartao = document.createElement("article");
    cartao.className = "cartao-produto";

    if (produto.foto) {
        const foto = document.createElement("img");
        foto.className = "cartao-produto-foto";
        foto.alt = produto.nome;
        foto.width = 400;
        foto.height = 400;
        foto.loading = "lazy";
        foto.src = produto.foto;
        cartao.appendChild(foto);
    } else {
        const semFoto = document.createElement("div");
        semFoto.className = "foto-pendente cartao-produto-foto";
        semFoto.setAttribute("aria-hidden", "true");
        semFoto.textContent = "Foto do produto";
        cartao.appendChild(semFoto);
    }

    const corpo = document.createElement("div");
    corpo.className = "cartao-produto-corpo";

    const etiquetas = document.createElement("div");
    etiquetas.className = "cartao-produto-etiquetas";

    if (produto.importado) {
        const selo = document.createElement("span");
        selo.className = "etiqueta etiqueta-importado";
        selo.textContent = "Importado";
        etiquetas.appendChild(selo);
    }

    if (produto.etiqueta) {
        const etiqueta = document.createElement("span");
        etiqueta.className = "etiqueta etiqueta-clara";
        etiqueta.textContent = produto.etiqueta;
        etiquetas.appendChild(etiqueta);
    }

    corpo.appendChild(etiquetas);

    const nome = document.createElement(nivelTitulo);
    nome.textContent = produto.nome;
    corpo.appendChild(nome);

    if (produto.descricao) {
        const descricao = document.createElement("p");
        descricao.textContent = produto.descricao;
        corpo.appendChild(descricao);
    }

    corpo.appendChild(criarMenuPedido(produto.nome));
    cartao.appendChild(corpo);
    item.appendChild(cartao);
    return item;
}
