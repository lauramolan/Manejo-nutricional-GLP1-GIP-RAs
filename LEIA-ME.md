# Site do TCC — Manejo nutricional para usuários de GLP1/GIP-RAs no tratamento da obesidade

Site estático (HTML, CSS e JavaScript puros, sem instalação). Abra `index.html` no navegador
ou publique a pasta inteira em qualquer hospedagem estática (GitHub Pages, Netlify, Cloudflare Pages).
As páginas usam rotas com `#`, então funcionam sem configurar servidor.

## Arquivos

| Arquivo | O que é |
| --- | --- |
| `index.html` | Estrutura base (cabeçalho, conteúdo, rodapé) |
| `style.css` | Cores, tipografia, hover, versão para celular |
| `app.js` | Menu, busca inteligente, páginas e navegação |
| `data.js` | **Todo o conteúdo**: seções, subtópicos, referências e configurações |

## O que editar primeiro (em `data.js`)

1. `config`: confirme `autorABNT` (hoje `MOLAN, Laura Pereira`), `url` (quando publicar), `contato` e `atualizacao`.
2. `referencias`: preencha `titulo` de cada fonte (e volume, número, páginas e DOI no texto do periódico, se quiser). Enquanto o título estiver vazio, a referência aparece marcada em azul como pendente.
3. Cada subtópico (`it("5.1", ...)`) tem campos para preencher:
   - `pontos`: frases curtas de leitura rápida, com a fonte.
   - `corpo`: blocos `{ titulo, paragrafos: [...] }`.
   - `lacunas` e `divergencias`: listas de frases.
   - `figura`: `{ svg | src, alt, legenda, fonte }`. Sem figura, o bloco não aparece.
   - `ver`: “Veja também” como `[["5.6", "motivo"]]`.
   - `refs`: ids das referências citadas na página.
4. Com `modoRascunho: false`, os avisos de “a preencher” somem e blocos vazios deixam de aparecer.

## Observações

- Os vínculos entre referências e páginas (`refs`) são **provisórios**, baseados apenas no tema de cada artigo. Confirme-os.
- Nenhum dado clínico foi escrito no site: os textos de escopo só descrevem o que cada página vai reunir, conforme a estrutura da orientadora.
- A seção 0.0 “Outros / a classificar” da planilha de extração não aparece no site.
- As fontes (Newsreader e Figtree) vêm do Google Fonts; sem internet, o site usa fontes do sistema.

## Paleta e contraste

Honeydew, Ash Grey, Mauve Shadow, Charcoal Brown e Lavender. Todos os pares de texto e fundo usados
têm contraste mínimo de 4,5:1 (as razões medidas estão no começo do `style.css`). Para o texto
secundário e para os degraus de superfície há tons derivados, definidos no mesmo bloco.
A textura granulada fica no fim do `style.css` (bloco "Textura granulada"); a opacidade está em
`body::after` (.25) e em `.feat::before, .foot::before` (.275). Apague o bloco para remover.
No índice lateral "Seções" das páginas internas, fica destacada a seção que está aberta no momento.
