/* =========================================================
   VINHOS: CARTÃO, BANDEIRINHA E JANELA DE DETALHES
   Usado na página de produtos e nos destaques da página inicial.
   - criarCartaoVinho: o cartão com a foto, a bandeira do país e
     as informações básicas (tipo, país, região e uvas);
   - abrirVinho: abre a janela com a descrição completa, sem sair
     da página;
   - listarVinhos e criarCartao: juntam os vinhos com os outros
     produtos.
   Os vinhos ficam em dados-vinhos.js. Usa também pedido.js e
   dados-lojas.js. Todo texto entra com textContent, nunca com
   innerHTML (regra de segurança).
   ========================================================= */

/* Atalho: cria um elemento já com a classe e o texto */
function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) {
        elemento.className = classe;
    }
    if (texto) {
        elemento.textContent = texto;
    }
    return elemento;
}

/* Bandeira do país de origem (a lista BANDEIRAS fica em dados-vinhos.js) */
function criarBandeira(pais) {
    const bandeira = document.createElement("img");
    bandeira.className = "bandeira";
    bandeira.src = "img/bandeiras/" + BANDEIRAS[pais];
    bandeira.alt = "";
    bandeira.width = 32;
    bandeira.height = 24;
    return bandeira;
}

/* "Portugal · Douro", ou só "Portugal" se a região estiver vazia */
function origemDoVinho(vinho) {
    return vinho.regiao ? vinho.pais + " · " + vinho.regiao : vinho.pais;
}

/* Foto da garrafa com a bandeira no canto.
   No cartão entra a versão pequena, que carrega mais rápido;
   na janela de detalhes, a versão grande. */
function criarFotoVinho(vinho, usarPequena) {
    const moldura = criarElemento("div", "foto-vinho");

    if (vinho.foto) {
        const foto = document.createElement("img");
        foto.className = "foto-vinho-garrafa";
        foto.alt = "Garrafa do vinho " + vinho.nome;
        foto.width = 1200;
        foto.height = 1200;

        if (usarPequena) {
            foto.loading = "lazy";
            foto.src = vinho.foto.replace("img/vinhos/", "img/vinhos/pequenas/");
            // Se a versão pequena não existir, usa a grande
            foto.addEventListener("error", function () {
                foto.src = vinho.foto;
            }, { once: true });
        } else {
            foto.src = vinho.foto;
        }

        moldura.appendChild(foto);
    } else {
        const semFoto = criarElemento("div", "foto-pendente foto-vinho-garrafa", "Foto da garrafa");
        semFoto.setAttribute("aria-hidden", "true");
        moldura.appendChild(semFoto);
    }

    if (BANDEIRAS[vinho.pais]) {
        moldura.appendChild(criarBandeira(vinho.pais));
    }

    return moldura;
}

/* Cartão do vinho. Clicar em qualquer parte dele abre a janela,
   menos no menu "Pedir pelo WhatsApp". */
function criarCartaoVinho(vinho, nivelTitulo) {
    const item = document.createElement("li");
    const cartao = criarElemento("article", "cartao-produto cartao-vinho");
    cartao.appendChild(criarFotoVinho(vinho, true));

    const corpo = criarElemento("div", "cartao-produto-corpo");

    const etiquetas = criarElemento("div", "cartao-produto-etiquetas");
    etiquetas.appendChild(criarElemento("span", "etiqueta etiqueta-clara", vinho.tipo));
    if (vinho.etiqueta) {
        etiquetas.appendChild(criarElemento("span", "etiqueta etiqueta-importado", vinho.etiqueta));
    }
    corpo.appendChild(etiquetas);

    const nome = document.createElement(nivelTitulo);
    const botao = criarElemento("button", "cartao-vinho-abrir", vinho.nome);
    botao.type = "button";
    botao.setAttribute("aria-haspopup", "dialog");
    botao.addEventListener("click", function () {
        abrirVinho(vinho);
    });
    nome.appendChild(botao);
    corpo.appendChild(nome);

    corpo.appendChild(criarElemento("p", "", origemDoVinho(vinho)));
    corpo.appendChild(criarElemento("p", "", vinho.uvas.join(", ")));

    const verDetalhes = criarElemento("span", "cartao-vinho-detalhes", "Ver detalhes");
    verDetalhes.setAttribute("aria-hidden", "true");
    corpo.appendChild(verDetalhes);

    corpo.appendChild(criarMenuPedido("vinho " + vinho.nome));
    cartao.appendChild(corpo);
    item.appendChild(cartao);
    return item;
}


/* ----- Janela de detalhes ----- */

let janelaVinho = null;

/* Monta a janela vazia, uma vez só. Ela é reaproveitada por todos os vinhos. */
function criarJanelaVinho() {
    const janela = criarElemento("dialog", "janela-vinho");
    janela.setAttribute("aria-labelledby", "janela-vinho-nome");

    const fechar = criarElemento("button", "janela-vinho-fechar");
    fechar.type = "button";
    fechar.setAttribute("aria-label", "Fechar");
    fechar.addEventListener("click", function () {
        janela.close();
    });

    janela.appendChild(fechar);
    janela.appendChild(criarElemento("div", "janela-vinho-conteudo"));

    // Clicar fora da janela também fecha
    let apertouFora = false;
    janela.addEventListener("pointerdown", function (evento) {
        apertouFora = evento.target === janela;
    });
    janela.addEventListener("click", function (evento) {
        if (apertouFora && evento.target === janela) {
            janela.close();
        }
    });

    // No celular, o botão Voltar fecha a janela em vez de sair da página
    window.addEventListener("popstate", function () {
        if (janela.open) {
            janela.close();
        }
    });
    janela.addEventListener("close", function () {
        if (history.state && history.state.janelaVinho) {
            history.back();
        }
    });

    document.body.appendChild(janela);
    return janela;
}

/* Uma linha da ficha: "Uvas", "Produtor"... Se não houver dado, a linha não aparece. */
function acrescentarNaFicha(ficha, nome, valor) {
    if (!valor) {
        return;
    }
    ficha.appendChild(criarElemento("dt", "", nome));
    ficha.appendChild(criarElemento("dd", "", valor));
}

function criarTextoDaJanela(vinho) {
    const texto = criarElemento("div", "janela-vinho-texto");

    texto.appendChild(criarElemento("p", "sobretitulo", origemDoVinho(vinho)));
    const nome = criarElemento("h2", "", vinho.nome);
    nome.id = "janela-vinho-nome";
    texto.appendChild(nome);
    texto.appendChild(criarElemento("p", "janela-vinho-sobre", vinho.sobre));

    const ficha = criarElemento("dl", "ficha-vinho");
    acrescentarNaFicha(ficha, "Tipo", vinho.tipo);
    acrescentarNaFicha(ficha, vinho.uvas.length === 1 ? "Uva" : "Uvas", vinho.uvas.join(", "));
    acrescentarNaFicha(ficha, "Denominação", vinho.denominacao);
    acrescentarNaFicha(ficha, "Produtor", vinho.produtor);
    acrescentarNaFicha(ficha, "Teor alcoólico", vinho.teor);
    acrescentarNaFicha(ficha, "Servir a", vinho.temperatura);
    acrescentarNaFicha(ficha, "Combina com", vinho.combina);
    texto.appendChild(ficha);

    texto.appendChild(criarElemento("p", "janela-vinho-pedir", "Pedir pelo WhatsApp"));
    const botoes = criarElemento("div", "janela-vinho-botoes");
    const mensagem = "Olá! Vim pelo site do Colina e tenho interesse em: vinho " + vinho.nome + ".";
    for (const loja of LOJAS) {
        const link = criarElemento("a", "botao botao-escuro", loja.nome);
        link.href = linkWhatsapp(loja.whatsapp, mensagem);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        botoes.appendChild(link);
    }
    texto.appendChild(botoes);

    texto.appendChild(criarElemento("p", "janela-vinho-nota",
        "Foto ilustrativa: safra, rótulo e teor alcoólico podem variar. Venda proibida para menores de 18 anos."));
    return texto;
}

function abrirVinho(vinho) {
    if (!janelaVinho) {
        janelaVinho = criarJanelaVinho();
    }

    const conteudo = janelaVinho.querySelector(".janela-vinho-conteudo");
    conteudo.textContent = "";
    conteudo.appendChild(criarFotoVinho(vinho, false));
    conteudo.appendChild(criarTextoDaJanela(vinho));

    janelaVinho.showModal();
    conteudo.scrollTop = 0;

    try {
        history.pushState({ janelaVinho: vinho.id }, "");
    } catch (erro) {
        // Alguns navegadores não deixam mexer no histórico de arquivos abertos no computador
    }
}


/* ----- Vinhos junto com os outros produtos ----- */

/* Devolve os vinhos com os campos que a página de produtos espera */
function listarVinhos() {
    if (typeof VINHOS === "undefined") {
        console.error("Erro ao ler js/dados-vinhos.js. Confira as vírgulas e as aspas desse arquivo.");
        return [];
    }
    return VINHOS.map(function (vinho) {
        return Object.assign({ ehVinho: true, categoria: "vinhos", importado: vinho.pais !== "Brasil" }, vinho);
    });
}

function criarCartao(produto, nivelTitulo) {
    return produto.ehVinho ? criarCartaoVinho(produto, nivelTitulo) : criarCartaoProduto(produto, nivelTitulo);
}
