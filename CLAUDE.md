# Site do Colina Mercado Gourmet

Site estático (HTML, CSS e JavaScript puro, sem frameworks e sem npm) do Colina Mercado Gourmet, empório gourmet de Juiz de Fora com três lojas: Itamar Franco, São Pedro e Olegário Maciel. O guia para a família está no `README.md`.

## Quem trabalha aqui

O Álvaro está aprendendo HTML, CSS e JavaScript enquanto constrói este site.

- Responda sempre em português do Brasil.
- Explique o que cada mudança faz e por quê, em linguagem simples.
- Antes de reescrever um arquivo inteiro, prefira mostrar o trecho a mudar e deixar o Álvaro digitar, a não ser que ele peça para você fazer.
- Não adicione bibliotecas, frameworks, npm ou etapas de build sem perguntar antes.

## Estrutura

- `index.html`, `produtos.html`, `cestas.html`, `lojas.html` e `404.html`: as páginas, na raiz. Todas têm o mesmo `<head>`, cabeçalho e rodapé; ao criar uma página nova, copie esses blocos de uma página existente.
- `css/style.css`: um único arquivo de estilo, escrito primeiro para o celular (`@media (min-width: ...)` para telas maiores). Cores, fontes e larguras ficam nas variáveis do `:root`; use sempre `var(--nome)` em vez de repetir valores.
- `js/dados-produtos.js`: `CATEGORIAS` e `PRODUTOS`. Os produtos atuais são exemplos que a família vai trocar.
- `js/dados-vinhos.js`: `VINHOS`, `BANDEIRAS` (país e arquivo da bandeira) e `UVAS_COM_VARIOS_NOMES` (sinônimos que contam como a mesma uva no filtro).
- `js/dados-lojas.js`: `LOJAS` (WhatsApp e horários), `FERIADOS_FIXOS` e `FERIADOS_MOVEIS` (cadastrados até 2028).
- `js/pedido.js` (cartão de produto e menu de pedido), `js/vinhos.js` (cartão do vinho, bandeira e janela de detalhes com `<dialog>`), `js/filtros-vinhos.js` (país, região, uva e tipo), `js/produtos.js`, `js/destaques.js`, `js/lojas.js` (aberta/fechada no fuso America/Sao_Paulo), `js/carrossel.js` e `js/menu.js`. Os scripts são carregados com `defer`, os de dados antes dos que os usam.
- `fonts/`: Montserrat e "Colina Display" (a Playfair Display reduzida às letras usadas; a licença OFL pede outro nome para versões modificadas). Não use o Google Fonts.
- `img/vinhos/` (1200 × 1200, fundo `#F7F5F0`) e `img/vinhos/pequenas/` (480 × 480, mesmo nome), e `img/bandeiras/` (SVG do projeto flag-icons, licença MIT).
- `img/`: imagens otimizadas para a web. Arquivos `.heic` são originais do iPhone e ficam fora do Git.
- `robots.txt` e `_headers` (cabeçalhos de segurança para Netlify ou Cloudflare Pages).
- O visual segue o protótipo aprovado: preto `#110814`, dourado `#D3AC5B`, fundo `#F7F5F0`, títulos em Colina Display e textos em Montserrat.

## Regras de segurança

- Cada página tem uma Content-Security-Policy no `<head>` (só recursos do próprio site). A mesma regra está em `_headers`: mantenha as duas iguais. Por causa dela, não use `<script>` com código dentro do HTML, nem `style="..."`, nem `onclick`.
- Para colocar texto na página, use `textContent`. Nunca use `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval` ou `new Function`.
- Todo link com `target="_blank"` deve ter também `rel="noopener noreferrer"`.
- Nenhuma senha, token ou chave de API pode ir para o código. Tudo o que está no JavaScript do site fica público. Isso vale principalmente para chaves de pagamento, quando houver loja online.
- Use só endereços `https://`.
- Não carregue scripts de outros sites sem perguntar antes. Se for preciso, ajuste a CSP e use o `integrity` (SRI).
- Fotos publicadas não podem conter localização GPS: remova os metadados antes de colocar em `img/`.

## Regras do negócio

- Pedidos e encomendas são feitos pelo WhatsApp de cada loja, com a mensagem começando por `Olá! Vim pelo site do Colina` no link `wa.me`.
- O site não mostra preços enquanto for só vitrine. Não coloque preços em `js/dados-vinhos.js`: o arquivo é público.
- Uvas, região e teor dos vinhos vêm da ficha do produtor ou da importadora. Não invente dado de vinho: se não souber, deixe `""`.
- Horários, endereços e feriados devem ser confirmados com a Lídia antes de qualquer mudança. Os horários aparecem em `js/dados-lojas.js`, `index.html`, `lojas.html` e no JSON-LD do fim de `lojas.html`.

## Fluxo de trabalho

- Trabalhe na branch `novo-site`; a `main` só recebe o site quando estiver aprovado.
- Antes de dizer que algo está pronto, teste no navegador, no tamanho de computador e de celular (skill `webapp-testing`), sem erros no console.
- Antes de cada commit importante, rode `/security-review`.
- Para auditar qualidade, acessibilidade, velocidade e SEO, use a skill `web-quality-audit`.
