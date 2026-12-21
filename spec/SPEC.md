# Spec – Portfólio QA Sênior

Dec 21, 2026 · @Roberto Manfrin Jr

## Visão geral

O projeto é um site de portfólio para um QA Engineer Sênior, com uma página principal e uma página de projetos, com dois temas visuais: escuro (estilo terminal) e claro (profissional), alternados por um botão.

- **Objetivo:** apresentar experiência, competências e projetos de QA para recrutadores e líderes técnicos, levando ao contato.
- **Público:** recrutadores, tech leads e gestores de engenharia avaliando um QA Sênior.
- **Escopo:** página principal com navegação por âncoras, página de projetos com um artigo por projeto, troca de tema e links externos (e-mail, LinkedIn, GitHub, currículo em PDF).
- **Fora do escopo:** blog, área administrativa, formulário com back-end e idiomas além de português e inglês.
- **Origem do design:** protótipo em `proposta/index.html`, que substituiu o artboard “Portfólio final · Escuro + Claro”.

## Estrutura da página

A página tem o mesmo conteúdo e as mesmas âncoras nos dois temas; só a apresentação muda.

| # | Seção | Âncora | Conteúdo | Escuro | Claro |
| --- | --- | --- | --- | --- | --- |
| 1 | Cabeçalho | — | Nome, menu, tema e idioma; fixo no topo, com menu recolhido abaixo de 1040 px | Mono | Manrope |
| 2 | Hero | #inicio | Cargo, título, resumo, “Ver projetos”, “Entrar em contato” e o cartão “pipeline · como eu trabalho” com as 5 etapas (descrição e ferramenta de cada uma) | Pipeline vertical ao lado do título | Título com “a confiança.” em azul, botões à direita e pipeline horizontal com checks verdes |
| 3 | Sobre mim | #sobre | Texto, foto, certificações, currículo e 4 números | Números após divisória fina | Primeiro parágrafo em destaque |
| 4 | Stack tecnológica | #habilidades | 8 categorias: rótulo com fio à esquerda e itens em cápsulas | Cápsulas em mono | Cápsulas em Inter |
| 5 | Projetos | #projetos | Texto que apresenta os projetos como iniciativas independentes; os 3 primeiros projetos da lista em cards (imagem, situação, tipo, resumo, link do site) e “Ver todos os projetos” | Painéis | Folhas brancas com sombra leve |
| 6 | Experiência | #experiencia | 6 cargos, com os 3 mais recentes visíveis e “Ver todas as experiências” para expandir: empresa, período, vínculo, responsabilidades, tecnologias e contribuição | Linha do tempo | Período à esquerda, cargo à direita |
| 7 | Metodologias e práticas | #praticas | 7 práticas com descrição | Painel em linhas | Duas colunas de texto |
| 8 | Contato | #contato | E-mail, LinkedIn e GitHub, com ícones, em uma linha no desktop | Cards com ícone | Lista com fios sobre faixa azul |
| 9 | Rodapé | — | © com nome e “QA Engineer · AI Orchestrator · Automation Specialist” | Áreas em mono | Texto simples |

A página `projetos.html` lista todos os projetos. Com `?p=slug`, mostra o artigo de um deles: capa, ficha (autoria, situação, objetivo, tipo de teste e stack), o projeto, o desafio de qualidade, como testei, resultado e outros projetos. Um slug inexistente mostra a lista.

## Temas: tokens visuais

Cada tema tem seu próprio conjunto de tokens. O verde é a cor do escuro e o azul, a do claro. O que une os dois é o símbolo de check e o conteúdo.

| Token | Escuro (sala de controle) | Claro (relatório editorial) |
| --- | --- | --- |
| `--background` | #0A0C0F | #F6F7F6 |
| `--surface` / `--surface-2` | #11151A / #181D24 | #FFFFFF / #ECEFF1 |
| `--primary` | #3DDC97 | #1E40AF |
| `--accent` | #3DDC97 | #1E40AF |
| `--text` / `--text-2` | #E8EDF2 / #9AA6B2 | #14181D / #535D68 |
| `--border` | #262D36 | #D5DADF |
| `--shadow` | Brilho interno no topo | Sombra leve e difusa |
| `--display` | JetBrains Mono 700 | Manrope 700 |
| Fonte de texto | Inter 400 e 600 | Inter 400 e 600 |
| `--radius` | 8 px | 2 px |

Largura máxima de 1240 px, com margem lateral de 40 px (20 px abaixo de 700 px). As fontes ficam hospedadas no próprio site. Os ícones são SVG de traço, sem emoji.

## Requisitos funcionais

| ID | Requisito |
| --- | --- |
| RF-01 | A página abre no tema escuro por padrão; o tema inicial é configurável (escuro, claro ou sistema). |
| RF-02 | Um seletor no cabeçalho, ao lado do PT/EN, oferece escuro, claro e sistema; abaixo de 1040 px, um botão só de ícone (sol no escuro, lua no claro) alterna direto entre escuro e claro. |
| RF-03 | A escolha troca a página inteira sem recarregar e fica salva no navegador. No modo sistema, a página acompanha o tema do aparelho. |
| RF-04 | Cada botão do seletor tem aria-label no idioma atual, e o ativo tem aria-pressed="true". |
| RF-05 | Os links do menu rolam até a seção, e o menu indica a seção atual. Abaixo de 1040 px, o menu abre como um cartão flutuante sob o botão ☰, com um ícone à esquerda de cada link. |
| RF-06 | “Baixar currículo” baixa o PDF e “Abrir PDF” o abre em nova aba, no idioma atual. |
| RF-07 | O botão de e-mail copia o endereço e confirma com “E-mail copiado”; LinkedIn e GitHub abrem em nova aba. |
| RF-08 | Cada projeto publicado tem link para o seu site, em nova aba. |
| RF-11 | A página inicial mostra sempre os 3 primeiros projetos de `assets/projetos.js`. Um projeto novo entra no topo e empurra os demais, que continuam em `projetos.html`. |
| RF-12 | O card inteiro abre o artigo do projeto; o link “Site” abre o site em nova aba. |
| RF-09 | A cor de destaque de cada tema é configurável pelo token `--primary`. |
| RF-10 | O visitante alterna entre português (padrão) e inglês pelo seletor PT/EN no cabeçalho; a escolha fica salva no navegador. |

Melhoria opcional: adotar o modo sistema como padrão na primeira visita.

## Requisitos não funcionais

| ID | Categoria | Requisito |
| --- | --- | --- |
| RNF-01 | Responsivo | Layout fluido de 360 px a 1440 px; grades de 4 e 3 colunas viram 2 e depois 1 coluna; abaixo de 1040 px o menu fica recolhido em um botão. |
| RNF-02 | Acessibilidade | Contraste de texto de no mínimo 4.5:1 (3:1 para texto de 24 px ou mais) nos dois temas. |
| RNF-03 | Acessibilidade | Elementos clicáveis são `<a>` ou `<button>` reais, navegáveis por Tab, com área de toque de no mínimo 44 px. |
| RNF-04 | Acessibilidade | Ícones decorativos com aria-hidden; foto com texto alternativo; um único `<h1>` na página. |
| RNF-05 | Performance | Página estática, sem back-end; Lighthouse Performance de no mínimo 90 no celular. |
| RNF-06 | Performance | Fontes hospedadas no site, com display=swap; imagens comprimidas (WebP) e com tamanho definido. |
| RNF-07 | SEO | Title, meta description e tags Open Graph com nome e cargo. |
| RNF-08 | Hospedagem | Publicação em hospedagem estática (por exemplo GitHub Pages, Vercel ou Netlify), com HTTPS. |

## Conteúdo a preencher

Preenchido com os currículos, o LinkedIn e os repositórios públicos do GitHub.

- [x] Nome, foto, formação e certificação
- [x] Números, experiência e habilidades
- [x] 5 projetos, 3 com link para o site
- [ ] Endereço do Teclar e da plataforma de testes de IA
- [ ] Tirar o “em breve” do link do iDomoz quando o site entrar no ar
- [x] E-mail, LinkedIn, GitHub e currículo em PDF nos dois idiomas
- [x] Empresas atuais e datas, conforme o LinkedIn
- [ ] Foto em resolução maior

## Critérios de aceite

```gherkin
Funcionalidade: Troca de tema do portfólio

  Cenário: Página abre no tema escuro
    Dado que o tema inicial está configurado como "escuro"
    Quando o visitante abre o portfólio
    Então a página exibe o layout escuro com fundo #0A0C0F
    E o botão “Tema escuro” aparece como ativo

  Cenário: Trocar para o tema claro
    Dado que a página está no tema escuro
    Quando o visitante clica em “Tema claro”
    Então a página exibe o layout claro com fundo #F6F7F6
    E o botão “Tema claro” aparece como ativo
    E a página não é recarregada

  Cenário: Voltar para o tema escuro
    Dado que a página está no tema claro
    Quando o visitante clica em “Tema escuro”
    Então a página volta ao layout escuro

  Cenário: Acompanhar o sistema
    Dado que o visitante escolheu “Seguir o sistema”
    Quando o aparelho muda de tema
    Então a página muda para o mesmo tema

  Cenário: Trocar o idioma
    Quando o visitante clica em “EN”
    Então a página é exibida em inglês
    E a escolha é mantida ao recarregar

  Cenário: Botão acessível por teclado
    Dado que o visitante navega com a tecla Tab
    Quando o foco chega a um botão do seletor de tema e ele pressiona Enter
    Então o tema é trocado
    E o leitor de tela anuncia o aria-label do botão

  Cenário: Navegação pelo menu
    Quando o visitante clica em um link do menu
    Então a página rola até a seção correspondente no tema atual
```

Critérios gerais de pronto:

- [ ] Nenhum texto entre colchetes na versão publicada
- [ ] Todos os links de contato, projetos e currículo funcionando
- [ ] Layout sem rolagem horizontal em 360 px, 768 px e 1440 px
- [ ] Contraste aprovado nos dois temas (axe ou Lighthouse sem erros de contraste)
- [ ] Lighthouse no celular: Performance ≥ 90, Acessibilidade ≥ 95
- [ ] Testado em Chrome, Firefox, Safari e Edge nas versões atuais
