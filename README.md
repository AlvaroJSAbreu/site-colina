# Site do Colina Mercado Gourmet

Site das três lojas do Colina Mercado Gourmet em Juiz de Fora: Itamar Franco, São Pedro e Olegário Maciel.
É feito só com HTML, CSS e JavaScript, sem frameworks e sem programas extras: o que está nesta pasta já é o site.

## O que falta preencher

- **Produtos:** nomes, descrições e fotos, em `js/dados-produtos.js`. Os produtos que estão lá são exemplos. Os vinhos já estão cadastrados em `js/dados-vinhos.js`.
- **Lambrusco Rosso e Lambrusco Bianco:** falta a marca. Com ela, dá para completar a foto, o produtor e o teor alcoólico.
- **Pipa Rosa Tradição:** falta a região, que está no contrarrótulo.
- **Valpolicella Ripasso:** falta a marca, e com ela a foto, o produtor e o teor alcoólico.
- **Casa al Pruno:** falta saber qual é o vinho (Valpolicella Superiore, Ripasso ou Amarone), que está escrito no rótulo. Depois disso entram a foto e o resto da ficha.
- **Um terceiro tinto da Prunotto, do Piemonte:** ainda não está no site, porque falta o nome que aparece no rótulo.
- **Conferência dos vinhos com as garrafas da loja**, principalmente uvas, tampa e desenho do rótulo.
- **Fotos das categorias**, na página inicial (`index.html`).
- **Fotos dos destaques 2 e 3 do carrossel**, na página inicial (`index.html`).
- **Fotos das cestas**, em `cestas.html`.
- **Publicação:** hospedagem e domínio (veja "Antes de publicar", no fim deste guia).

O site não mostra preços: foi uma decisão da família enquanto o site for só vitrine.

## Como ver o site no computador

1. No VS Code, instale a extensão **Live Server** e clique em **Go Live**, no canto de baixo da janela.
2. O site abre no navegador. Depois de salvar uma mudança, recarregue a página (Cmd+R).

A recarga automática do Live Server não funciona neste site, porque a regra de segurança bloqueia o código que ele coloca na página. Isso é esperado.

Se você abrir o arquivo com dois cliques, o Chrome mostra fontes parecidas no lugar das fontes do site. Isso só acontece no computador: no site publicado, as fontes certas aparecem.

## Onde fica cada coisa

```
index.html            página inicial
produtos.html         produtos (a lista vem de js/dados-produtos.js)
cestas.html           cestas e presentes
lojas.html            endereços, horários e dados das lojas para o Google
404.html              página de "não encontrada"
css/style.css         todo o visual do site (cores e fontes nas variáveis do :root)
js/dados-produtos.js  CATEGORIAS e PRODUTOS: é aqui que se cadastram produtos
js/dados-vinhos.js    VINHOS: é aqui que se cadastram os vinhos
js/dados-lojas.js     WhatsApp, horários e feriados das lojas
js/lojas.js           mostra "Aberta agora" / "Fechada agora" no horário de Juiz de Fora
js/produtos.js        abas, filtro "Só importados" e lista da página de produtos
js/vinhos.js          cartão do vinho, bandeirinha e janela com os detalhes
js/filtros-vinhos.js  filtros de país, região, uva e tipo em "Vinhos e bebidas"
js/destaques.js       destaques da semana na página inicial
js/pedido.js          cartão de produto e menu "Pedir pelo WhatsApp"
js/carrossel.js       carrossel da página inicial
js/menu.js            menu do celular
fonts/                fontes do site e as licenças delas
img/                  fotos, logos e ícones
img/vinhos/           fotos das garrafas (a pasta pequenas/ tem a versão leve, usada na lista)
img/bandeiras/        bandeirinhas dos países
robots.txt            orientação para o Google
_headers              regras de segurança para a hospedagem
```

## Como cadastrar ou mudar produtos

Abra `js/dados-produtos.js`. Cada produto é uma linha assim:

```js
{ categoria: "vinhos", nome: "Vinho tinto Exemplo", descricao: "Chile · Carménère", importado: true, foto: "img/produtos/vinho-tinto-exemplo.jpg", destaque: false, etiqueta: "" },
```

- `categoria`: uma destas: `colina`, `vinhos`, `queijos`, `mercearia`, `bomboniere`, `saudaveis`.
- `nome` e `descricao`: o texto que aparece no cartão.
- `importado`: `true` mostra o selo "Importado"; `false` não mostra.
- `foto`: o caminho da foto. Enquanto não houver foto, deixe `""`.
- `destaque`: `true` coloca o produto nos "Destaques da semana" da página inicial. Aparecem no máximo 4, na ordem da lista.
- `etiqueta`: um texto curto opcional, como `"Vinho da semana"`. Deixe `""` para não mostrar.

Cuidados: todo texto fica entre aspas, e entre um produto e outro vai uma vírgula.
Se a lista sumir da página depois de uma mudança, provavelmente faltou uma vírgula ou uma aspa. Abra o console do navegador (Cmd+Option+J no Chrome): a mensagem de erro diz a linha.

O link de pedido de cada produto já vai com a mensagem pronta para a loja escolhida, por exemplo: "Olá! Vim pelo site do Colina e tenho interesse em: Vinho tinto Exemplo."

## Como cadastrar ou mudar vinhos

Os vinhos ficam em `js/dados-vinhos.js`. Cada um é um bloco assim:

```js
{
    id: "vinho-exemplo",
    nome: "Vinho Exemplo Tinto",
    tipo: "Tinto",
    pais: "Chile",
    regiao: "Vale do Maipo",
    denominacao: "",
    uvas: ["Carménère", "Syrah"],
    produtor: "Vinícola Exemplo",
    teor: "13,5%",
    temperatura: "16 a 18 °C",
    combina: "Carnes assadas e queijos curados",
    sobre: "A descrição que aparece na janela de detalhes.",
    foto: "img/vinhos/vinho-exemplo.jpg",
    destaque: false,
    etiqueta: ""
},
```

- **No cartão** aparecem a foto, a bandeira, o tipo, o nome, o país, a região e as uvas. **Na janela**, que abre quando o cliente clica no vinho, aparece todo o resto.
- `id`: um apelido único, sem acento e sem espaço.
- `tipo`: use sempre `Tinto`, `Branco`, `Rosé`, `Espumante` ou `Frisante`, escrito igual.
- `denominacao`, `produtor`, `teor`, `temperatura` e `combina`: se não souber, deixe `""` e a linha some da janela. Sem `regiao`, o cartão mostra só o país.
- `destaque: true` põe o vinho nos "Destaques da semana" da página inicial. Para trocar o **vinho da semana**, passe o `destaque` do antigo para `false`, apague a `etiqueta` dele e preencha os dois no novo.
- **Os filtros se montam sozinhos** com o que está escrito nos vinhos. Por isso, escreva o país, a região e a uva sempre do mesmo jeito.
- **Uvas com vários nomes** (Aragonez, Tinta Roriz e Tempranillo são a mesma) contam como uma só no filtro. A lista delas está no começo do arquivo.
- **Bandeiras prontas:** Portugal, Itália, Espanha, França, Alemanha, Argentina, Chile, Uruguai, Brasil, Estados Unidos, África do Sul, Austrália e Nova Zelândia. A lista está no começo do arquivo. Um país sem bandeira aparece só com o nome.

## Como colocar fotos

**Antes de tudo, tire a localização da foto.** Fotos de celular guardam o lugar onde foram tiradas.
O jeito mais simples é passar a foto pelo site [squoosh.app](https://squoosh.app): ele diminui o arquivo e apaga os dados escondidos.
No iPhone, também dá para desligar a localização ao compartilhar: toque em **Opções** e desligue **Localização**.

**Fotos de produtos**
- Quadradas, com 800 × 800 pixels, em JPG, com até 200 KB.
- Salve em `img/produtos/` (crie a pasta, se ainda não existir), com nome sem acento e sem espaço (por exemplo, `vinho-tinto-exemplo.jpg`).
- Coloque o caminho no campo `foto` do produto.

**Fotos de vinhos**
- Quadradas, com 1200 × 1200 pixels, em JPG, com a garrafa inteira e fundo off-white (cor `#F7F5F0`).
- Salve em `img/vinhos/`. Salve também uma cópia de 480 × 480 em `img/vinhos/pequenas/`, com o mesmo nome: é ela que aparece na lista e deixa a página leve. Sem a cópia, o site usa a foto grande.

**Fotos das categorias, do carrossel e das cestas**
Em `index.html` e `cestas.html`, cada espaço de foto tem um comentário logo acima, assim:

```html
<!-- FOTO: troque a linha abaixo por
     <img src="img/categorias/vinhos.jpg" alt="" width="800" height="600" loading="lazy"> -->
<div class="foto-pendente" aria-hidden="true">Foto da categoria</div>
```

Salve a foto com o nome indicado (crie a pasta `img/categorias` ou `img/cestas`, se ainda não existir) e troque a linha do `<div class="foto-pendente" ...>` pela linha do `<img>` do comentário.
Tamanhos sugeridos: categorias 800 × 600, cestas 800 × 1000, carrossel 1200 × 900.

As fotos precisam estar dentro da pasta do site. Fotos de outros sites não aparecem: a regra de segurança bloqueia.

## Como mudar horários, telefones e feriados

Os horários aparecem em quatro lugares. Ao mudar um, mude todos:

1. `js/dados-lojas.js`: é daqui que sai o "Aberta agora".
2. `index.html`: cartões da seção "Nossas lojas".
3. `lojas.html`: cartões das lojas.
4. `lojas.html`: bloco `application/ld+json`, no fim do arquivo (os dados que o Google lê).

Os feriados ficam em `js/dados-lojas.js`. Os de data fixa valem para sempre.
Carnaval, Sexta-feira Santa e Corpus Christi estão cadastrados até 2028: no fim de 2028, acrescente as datas de 2029.

Os números de WhatsApp aparecem em `js/dados-lojas.js` e nos links das páginas (procure por `wa.me` no VS Code com Cmd+Shift+F).

## Regras de segurança do site

- **Só arquivos do próprio site.** O `<head>` de cada página tem uma regra (Content-Security-Policy) que faz o navegador recusar scripts, imagens e fontes de outros sites, e scripts escritos dentro do HTML. Isso protege os clientes se alguém um dia conseguir colocar um código estranho no site. Se no futuro vocês quiserem algo de fora (Google Analytics, mapa do Google dentro da página, publicações do Instagram, pagamento), essa regra precisa ser ajustada com cuidado. A mesma regra está no arquivo `_headers`: se mudar uma, mude a outra.
- **Texto entra com `textContent`.** Nunca use `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write` ou `eval`.
- **Links que abrem outra aba** levam `target="_blank" rel="noopener noreferrer"`.
- **Nenhuma senha, token ou chave** no código: tudo o que está no site é público.
- **Fotos sem localização** (veja "Como colocar fotos").
- **Privacidade dos clientes.** As fontes ficam no próprio site, então a visita não passa pelo Google. O site não usa cookies, não guarda dados de ninguém e não tem formulários. Por isso não precisa de aviso de cookies.
- As fotos originais do iPhone (arquivos `.heic`, que guardam a localização) ficam fora do Git, pelo `.gitignore`.
- As imagens gravadas pelo Claude levam um selo de procedência (C2PA). Ele não contém localização nem dados pessoais.

## Antes de publicar

1. **Aprovação da família** em todas as páginas, no computador e no celular.
2. **Juntar a branch `novo-site` na `main`**, por um Pull Request no GitHub.
3. **Hospedagem com HTTPS.** A Netlify e a Cloudflare Pages têm planos grátis e já leem o arquivo `_headers`. O GitHub Pages só publica de graça repositórios públicos, e os termos dele não permitem usá-lo como loja virtual.
4. **Com o domínio definido**, acrescente no `<head>` de cada página, trocando `SEU-DOMINIO` e o nome da página:
   ```html
   <link rel="canonical" href="https://www.SEU-DOMINIO.com.br/index.html">
   <meta property="og:url" content="https://www.SEU-DOMINIO.com.br/index.html">
   <meta property="og:image" content="https://www.SEU-DOMINIO.com.br/img/compartilhar.jpg">
   ```
   A `og:image` é a imagem que aparece quando alguém manda o link do site no WhatsApp. A imagem já está pronta em `img/compartilhar.jpg`.
5. **Mapa do site:** crie um `sitemap.xml` com os endereços das quatro páginas e tire o `#` da linha `Sitemap` no `robots.txt`.
6. **Google:** cadastre o site no Google Search Console. Confira se o Perfil da Empresa de cada loja no Google tem o mesmo endereço, telefone e horário do site.
7. **Se a hospedagem não ler o `_headers`**, copie as mesmas regras para o painel dela. A regra que está no `<head>` das páginas já protege o essencial.
8. **Bebidas alcoólicas e idade:** o ECA Digital (Lei 15.211/2025) e o decreto que o regulamenta (12.880/2026) pedem verificação de idade de quem oferta ou vende bebida alcoólica pela internet, e dizem que só perguntar "você tem 18 anos?" não basta. O site é uma vitrine e a venda acontece pelo WhatsApp: confirme com um advogado o que se aplica ao Colina antes de publicar.
9. **Fotos dos vinhos:** elas vieram dos sites de produtores, importadoras e lojas. Peça a autorização de cada fornecedor ou troque por fotos próprias.
10. **Loja virtual com pagamento (no futuro):** o site vai precisar mostrar razão social, CNPJ e endereço (Decreto 7.962/2013) e ter uma política de privacidade (LGPD). Chaves de pagamento nunca podem ficar no JavaScript do site.

## Como testar

- Abra todas as páginas no computador e no celular.
- No Chrome, o painel de desenvolvedor (Cmd+Option+I) tem a aba **Lighthouse**, que mede velocidade, acessibilidade e itens do Google. Na última revisão, as páginas tiraram 100 em acessibilidade, boas práticas e Google, e de 95 a 100 em velocidade no celular.
- O validador [validator.w3.org](https://validator.w3.org) confere se o HTML está correto.
- No Claude Code, peça para usar as skills `webapp-testing` e `web-quality-audit` e rode `/security-review` antes de publicar.

## Git

- Trabalhe na branch `novo-site`. A `main` só recebe o site quando ele estiver aprovado.
- Depois de cada parte pronta, faça um commit com uma mensagem que diga o que mudou e envie com **Sync Changes** no VS Code.
