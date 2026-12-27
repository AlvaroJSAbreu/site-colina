/* =========================================================
   DADOS DOS PRODUTOS
   É aqui que se cadastram os produtos do site.
   Os produtos abaixo são EXEMPLOS: troque pelos produtos reais.

   Cada produto tem:
   - categoria:  o "id" de uma das categorias (lista CATEGORIAS)
   - nome:       nome que aparece no site
   - descricao:  uma linha curta (país, uva, marca, tamanho...)
   - importado:  true mostra o selo "Importado"; false não mostra
   - foto:       caminho da foto, por exemplo "img/produtos/vinho-tinto.jpg".
                 Deixe "" (vazio) enquanto não houver foto.
   - destaque:   true faz o produto aparecer na página inicial
                 (no máximo 4 aparecem, na ordem desta lista)
   - etiqueta:   texto curto opcional, como "Vinho da semana".
                 Deixe "" para não mostrar.

   Cuidado com a vírgula entre um produto e outro.
   ========================================================= */

const CATEGORIAS = [
    {
        id: "colina",
        nome: "Produtos Colina",
        descricao: "Montagens e receitas feitas pela equipe do Colina."
    },
    {
        id: "vinhos",
        nome: "Vinhos e bebidas",
        descricao: "Rótulos nacionais e importados para o dia a dia e para as ocasiões especiais."
    },
    {
        id: "queijos",
        nome: "Queijos e embutidos",
        descricao: "Para tábuas, receitas e para comer puro."
    },
    {
        id: "mercearia",
        nome: "Mercearia",
        descricao: "Azeites, massas, molhos, temperos e tudo o que deixa a cozinha mais gostosa."
    },
    {
        id: "bomboniere",
        nome: "Bomboniere",
        descricao: "Chocolates, doces e mimos para presentear ou para você."
    },
    {
        id: "saudaveis",
        nome: "Saudáveis",
        descricao: "Opções naturais, integrais e funcionais para o dia a dia."
    }
];

const PRODUTOS = [
    // Produtos Colina
    { categoria: "colina", nome: "Tábua de frios", descricao: "Queijos e embutidos montados sob encomenda", importado: false, foto: "", destaque: true, etiqueta: "Sob encomenda" },
    { categoria: "colina", nome: "Cesta de café da manhã", descricao: "Montada do seu jeito, com 48 horas de antecedência", importado: false, foto: "", destaque: true, etiqueta: "Personalizada" },

    // Vinhos e bebidas
    { categoria: "vinhos", nome: "Vinho tinto", descricao: "Rótulo, país e uva", importado: true, foto: "", destaque: true, etiqueta: "Vinho da semana" },
    { categoria: "vinhos", nome: "Vinho branco", descricao: "Rótulo, país e uva", importado: true, foto: "", destaque: false, etiqueta: "" },
    { categoria: "vinhos", nome: "Vinho rosé", descricao: "Rótulo, país e uva", importado: true, foto: "", destaque: false, etiqueta: "" },
    { categoria: "vinhos", nome: "Espumante", descricao: "Rótulo e país", importado: false, foto: "", destaque: false, etiqueta: "" },
    { categoria: "vinhos", nome: "Cerveja especial", descricao: "Marca e estilo", importado: false, foto: "", destaque: false, etiqueta: "" },
    { categoria: "vinhos", nome: "Destilado", descricao: "Marca e tipo", importado: true, foto: "", destaque: false, etiqueta: "" },

    // Queijos e embutidos
    { categoria: "queijos", nome: "Queijo curado", descricao: "Tipo e origem", importado: true, foto: "", destaque: false, etiqueta: "" },
    { categoria: "queijos", nome: "Queijo artesanal mineiro", descricao: "Produtor e região", importado: false, foto: "", destaque: false, etiqueta: "" },
    { categoria: "queijos", nome: "Presunto cru", descricao: "Tipo e origem", importado: true, foto: "", destaque: false, etiqueta: "" },
    { categoria: "queijos", nome: "Salame", descricao: "Tipo e origem", importado: false, foto: "", destaque: false, etiqueta: "" },

    // Mercearia
    { categoria: "mercearia", nome: "Azeite extravirgem", descricao: "Marca e origem", importado: true, foto: "", destaque: false, etiqueta: "" },
    { categoria: "mercearia", nome: "Massa italiana", descricao: "Marca e formato", importado: true, foto: "", destaque: false, etiqueta: "" },
    { categoria: "mercearia", nome: "Molho de tomate", descricao: "Marca", importado: false, foto: "", destaque: false, etiqueta: "" },
    { categoria: "mercearia", nome: "Geleia", descricao: "Marca e sabor", importado: false, foto: "", destaque: false, etiqueta: "" },

    // Bomboniere
    { categoria: "bomboniere", nome: "Chocolate", descricao: "Marca e teor de cacau", importado: true, foto: "", destaque: true, etiqueta: "" },
    { categoria: "bomboniere", nome: "Bombons", descricao: "Marca", importado: false, foto: "", destaque: false, etiqueta: "" },
    { categoria: "bomboniere", nome: "Biscoitos finos", descricao: "Marca e origem", importado: true, foto: "", destaque: false, etiqueta: "" },

    // Saudáveis
    { categoria: "saudaveis", nome: "Granola", descricao: "Marca", importado: false, foto: "", destaque: false, etiqueta: "" },
    { categoria: "saudaveis", nome: "Castanhas", descricao: "Tipo", importado: false, foto: "", destaque: false, etiqueta: "" },
    { categoria: "saudaveis", nome: "Chá", descricao: "Marca e sabor", importado: true, foto: "", destaque: false, etiqueta: "" }
];
