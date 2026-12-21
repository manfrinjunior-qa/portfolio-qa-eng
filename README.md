# Portfólio QA Sênior: pacote de execução

Site com página principal e página de projetos, em dois temas: escuro (estilo terminal) e claro (profissional), alternados por um seletor ao lado do PT/EN no cabeçalho.

## Conteúdo

```
portfolio-qa-senior/
├── README.md              ← este arquivo
├── spec/
│   └── SPEC.md            ← especificação: estrutura, tokens, requisitos, critérios de aceite (Gherkin)
├── backup/                ← versões antigas, só no computador (fora do Git)
├── proposta/              ← protótipo que originou o design atual
├── imagens/               ← referência visual do design anterior (PNG)
│   ├── desktop-escuro-primeira-dobra.png   (1440 × 900)
│   ├── desktop-escuro-pagina-inteira.png
│   ├── desktop-claro-primeira-dobra.png
│   ├── desktop-claro-pagina-inteira.png
│   ├── mobile-escuro-primeira-dobra.png    (390 × 844, @2x)
│   ├── mobile-escuro-pagina-inteira.png
│   ├── mobile-claro-primeira-dobra.png
│   └── mobile-claro-pagina-inteira.png
└── site/                  ← implementação pronta, HTML + CSS + JS puros
    ├── index.html         ← página principal
    ├── projetos.html      ← lista de projetos e artigo de cada um (projetos.html?p=slug)
    └── assets/
        ├── projetos.js    ← textos dos projetos, em português e inglês
        ├── projetos/      ← imagens dos projetos (WebP)
        ├── site.css, site.js  ← estilos e comportamento das duas páginas
        └── fonts/         ← Inter, Manrope e JetBrains Mono (woff2, auto-hospedadas)
```

## Como rodar

Não precisa de build nem de dependências.

- Abra `site/index.html` direto no navegador, **ou**
- Sirva a pasta: `npx serve site` ou `python3 -m http.server -d site 8080` e acesse http://localhost:8080

## Como publicar

Envie o conteúdo de `site/` para qualquer hospedagem estática com HTTPS: GitHub Pages, Vercel ou Netlify.
No GitHub Pages: crie o repositório, coloque `index.html`, `projetos.html` e `assets/` na raiz e ative Pages em Settings › Pages.

## Como adicionar um projeto

1. Salve a imagem de capa em `site/assets/projetos/` (WebP, cerca de 1200 px de largura).
2. Em `site/assets/projetos.js`, copie um bloco `{ ... }`, cole no **topo** da lista e troque os textos.

A página inicial mostra os 3 primeiros. O projeto que sair dela continua em `projetos.html`.

O cabeçalho e o rodapé se repetem em `index.html` e `projetos.html`: ao mudar um, mude o outro.

## Antes de publicar

1. Confira os dados: o conteúdo veio dos currículos, do LinkedIn e dos repositórios públicos do GitHub.
2. Para mudar um texto, altere também o `data-en` do mesmo elemento.
3. Os PDFs em `site/assets/` são cópias dos currículos sem endereço, telefone, nascimento, estado civil e CNH. Ao trocar, mantenha os nomes `curriculo-roberto-manfrin-pt.pdf` e `curriculo-roberto-manfrin-en.pdf`.
4. A foto (`site/assets/foto.webp`) tem 233 px. Uma versão com 400 px ou mais fica mais nítida.

## Como o idioma funciona

- O visitante escolhe português ou inglês pelo seletor PT/EN no cabeçalho. O padrão é português, e a escolha fica salva no `localStorage`.
- O português é o texto normal do HTML; o inglês fica no atributo `data-en` do mesmo elemento (`data-en-label` para rótulos de acessibilidade).
- Ao mudar um texto, mude também o `data-en` dele.

## Como o tema funciona

- O seletor tem três opções: escuro, claro e sistema (acompanha o tema do aparelho). No celular, fica dentro do menu.
- A escolha fica no `localStorage`. O padrão é escuro (`DEFAULT_THEME`, no primeiro `<script>` do `<head>`).
- Cada tema tem seus próprios tokens no início de `site/assets/site.css`, em `[data-theme=dark]` e `[data-theme=light]`: cores, fontes, cantos, sombras e espaçamento. Para mudar a cor de destaque, edite `--primary`.
- O HTML é um só. O layout de cada tema muda por CSS, nos blocos marcados "ESCURO" e "CLARO".

## Já verificado neste pacote

Em Chrome e Edge, nos dois temas e nos dois idiomas:

- Sem rolagem horizontal de 320 a 1920 px.
- Nenhum erro na checagem automática de acessibilidade (axe).
- Troca de tema e de idioma mantida ao recarregar; modo sistema acompanha o aparelho.
- Links do menu levam à seção certa.

Falta testar em Firefox, Safari e celular real, e medir no Lighthouse.
