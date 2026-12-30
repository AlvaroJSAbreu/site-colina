/* =========================================================
   FILTROS DOS VINHOS
   Monta os campos País, Região, Uva e Tipo que aparecem na
   categoria "Vinhos e bebidas". As opções saem dos próprios
   vinhos: um vinho novo em dados-vinhos.js já entra nos filtros.

   Cada campo mostra só as opções que combinam com os outros
   filtros já escolhidos, com a quantidade de vinhos ao lado.
   ========================================================= */

/* Nome da uva no filtro. Aragonez, Tinta Roriz e Tempranillo, por
   exemplo, são a mesma uva (lista UVAS_COM_VARIOS_NOMES). */
function nomeDaUvaNoFiltro(uva) {
    return UVAS_COM_VARIOS_NOMES[uva] || uva;
}

const CAMPOS_DO_FILTRO = [
    {
        id: "pais",
        nome: "País",
        todos: "Todos",
        valores: function (vinho) { return [vinho.pais]; }
    },
    {
        id: "regiao",
        nome: "Região",
        todos: "Todas",
        valores: function (vinho) { return vinho.regiao ? [vinho.regiao] : []; }
    },
    {
        id: "uva",
        nome: "Uva",
        todos: "Todas",
        valores: function (vinho) { return vinho.uvas.map(nomeDaUvaNoFiltro); }
    },
    {
        id: "tipo",
        nome: "Tipo",
        todos: "Todos",
        valores: function (vinho) { return [vinho.tipo]; }
    }
];

/* Monta os filtros dentro da área indicada.
   - vinhos: a lista de vinhos;
   - aoMudar: função chamada quando o cliente muda um filtro.
   Devolve duas funções: combina(vinho) e temFiltro(). */
function criarFiltrosVinhos(area, vinhos, aoMudar) {
    const escolhas = { pais: "", regiao: "", uva: "", tipo: "" };
    const seletores = {};

    /* O vinho passa pelos filtros escolhidos? "menosEstes" lista os campos a ignorar. */
    function combina(vinho, menosEstes) {
        return CAMPOS_DO_FILTRO.every(function (campo) {
            const escolha = escolhas[campo.id];
            const ignorar = menosEstes && menosEstes.includes(campo.id);
            return !escolha || ignorar || campo.valores(vinho).includes(escolha);
        });
    }

    function temFiltro() {
        return CAMPOS_DO_FILTRO.some(function (campo) {
            return escolhas[campo.id] !== "";
        });
    }

    /* Conta quantos vinhos cada opção do campo teria */
    function contarOpcoes(campo) {
        // A região depende do país, então o campo País não olha a região escolhida
        const ignorar = campo.id === "pais" ? ["pais", "regiao"] : [campo.id];
        const contagem = new Map();

        for (const vinho of vinhos) {
            if (combina(vinho, ignorar)) {
                for (const valor of campo.valores(vinho)) {
                    contagem.set(valor, (contagem.get(valor) || 0) + 1);
                }
            }
        }
        return contagem;
    }

    function criarOpcao(valor, texto) {
        const opcao = criarElemento("option", "", texto);
        opcao.value = valor;
        return opcao;
    }

    function atualizarCampo(campo) {
        const seletor = seletores[campo.id];
        const contagem = contarOpcoes(campo);
        const valores = Array.from(contagem.keys()).sort(function (a, b) {
            return a.localeCompare(b, "pt-BR");
        });

        seletor.textContent = "";
        seletor.appendChild(criarOpcao("", campo.todos));

        if (campo.id === "regiao" && !escolhas.pais) {
            // Sem país escolhido, separa as regiões por país
            const paises = Array.from(new Set(vinhos.map(function (vinho) { return vinho.pais; }))).sort();
            for (const pais of paises) {
                const grupo = document.createElement("optgroup");
                grupo.label = pais;
                for (const valor of valores) {
                    const doPais = vinhos.some(function (vinho) {
                        return vinho.pais === pais && vinho.regiao === valor;
                    });
                    if (doPais) {
                        grupo.appendChild(criarOpcao(valor, valor + " (" + contagem.get(valor) + ")"));
                    }
                }
                if (grupo.children.length > 0) {
                    seletor.appendChild(grupo);
                }
            }
        } else {
            for (const valor of valores) {
                seletor.appendChild(criarOpcao(valor, valor + " (" + contagem.get(valor) + ")"));
            }
        }

        seletor.value = escolhas[campo.id];
        seletor.classList.toggle("filtro-ativo", escolhas[campo.id] !== "");
    }

    function atualizarTudo() {
        for (const campo of CAMPOS_DO_FILTRO) {
            atualizarCampo(campo);
        }
        botaoLimpar.hidden = !temFiltro();
    }

    /* Trocar de país apaga a região que não é dele */
    function acertarRegiao() {
        const regiaoExiste = vinhos.some(function (vinho) {
            return vinho.pais === escolhas.pais && vinho.regiao === escolhas.regiao;
        });
        if (escolhas.pais && !regiaoExiste) {
            escolhas.regiao = "";
        }
    }

    for (const campo of CAMPOS_DO_FILTRO) {
        const caixa = criarElemento("div", "filtro-campo");
        const rotulo = criarElemento("label", "", campo.nome);
        const seletor = document.createElement("select");
        seletor.id = "filtro-" + campo.id;
        rotulo.htmlFor = seletor.id;

        seletor.addEventListener("change", function () {
            escolhas[campo.id] = seletor.value;
            acertarRegiao();
            atualizarTudo();
            aoMudar();
        });

        seletores[campo.id] = seletor;
        caixa.appendChild(rotulo);
        caixa.appendChild(seletor);
        area.appendChild(caixa);
    }

    const botaoLimpar = criarElemento("button", "limpar-filtros", "Limpar filtros");
    botaoLimpar.type = "button";
    botaoLimpar.addEventListener("click", function () {
        for (const campo of CAMPOS_DO_FILTRO) {
            escolhas[campo.id] = "";
        }
        atualizarTudo();
        aoMudar();
        seletores.pais.focus();
    });
    area.appendChild(botaoLimpar);

    atualizarTudo();
    return { combina: combina, temFiltro: temFiltro };
}
