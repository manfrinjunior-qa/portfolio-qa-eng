/* Projetos do portfólio.

   PARA ADICIONAR UM PROJETO: copie um bloco { ... } e cole no TOPO da lista.
   A página inicial mostra sempre os 3 primeiros; os demais continuam em projetos.html.

   - Textos em dois idiomas: ["português", "inglês"]. Texto igual nos dois: "texto".
   - slug: vira o endereço do artigo (projetos.html?p=slug). Não repita.
   - capa: imagem em assets/projetos/ (WebP, cerca de 1200 px de largura). "ia" usa a ilustração de conversa.
   - site: endereço e, se quiser, o texto do botão. Apague a linha se não houver site.
   - secoes: cada uma tem titulo e texto (parágrafos) ou lista (tópicos), e pode ter imagem. */
window.PROJETOS = [
  {
    slug: "agentes-de-ia",
    nome: ["Plataforma de testes para agentes de IA", "Testing platform for AI agents"],
    tipo: ["Inteligência artificial", "Artificial intelligence"],
    situacao: ["Em desenvolvimento", "In development"],
    resumo: ["Uma plataforma para empresas avaliarem o comportamento dos seus bots.", "A platform for companies to evaluate how their bots behave."],
    capa: "ia",
    objetivo: ["Verificar se o bot responde e age como a empresa espera", "Check that the bot answers and acts as the company expects"],
    teste: ["Avaliação de comportamento e E2E", "Behavior evaluation and E2E"],
    stack: ["Promptfoo", "Playwright"],
    secoes: [
      { titulo: ["O projeto", "The project"], texto: [
        ["Empresas de vários segmentos já atendem clientes com bots. Criei esta plataforma para responder a uma pergunta antes do cliente: o bot se comporta como a empresa espera?", "Companies in many industries already serve customers through bots. I created this platform to answer one question before the customer does: does the bot behave the way the company expects?"]] },
      { titulo: ["O desafio de qualidade", "The quality challenge"], texto: [
        ["Em um sistema comum, a mesma entrada gera a mesma saída. Em um agente de IA, a resposta muda de uma conversa para outra, e comparar texto com texto deixa de funcionar.", "In a conventional system, the same input gives the same output. With an AI agent, the answer changes from one conversation to the next, so comparing text with text stops working."],
        ["Por isso o teste olha para o comportamento: o que o bot respondeu, o que decidiu e se isso está de acordo com as regras da empresa.", "That is why the test looks at behavior: what the bot answered, what it decided and whether that follows the company’s rules."]] },
      { titulo: ["Como testo", "How I test it"], lista: [
        ["<b>Promptfoo</b> para avaliar as respostas do bot em cada cenário.", "<b>Promptfoo</b> to evaluate the bot’s answers in each scenario."],
        ["<b>Playwright</b> para percorrer o fluxo de ponta a ponta.", "<b>Playwright</b> to go through the flow end to end."]] },
      { titulo: ["Onde está hoje", "Where it stands"], texto: [
        ["A plataforma está em desenvolvimento e ainda não tem endereço público.", "The platform is in development and has no public address yet."]] }
    ]
  },
  {
    slug: "deploy-bomber",
    nome: "Deploy Bomber",
    tipo: ["Jogo", "Game"],
    situacao: ["No ar", "Live"],
    resumo: ["Jogo de arena para até 4 pessoas sobre o dia a dia de um time de software.", "Arena game for up to 4 people about daily life in a software team."],
    capa: "deploy-bomber.webp",
    site: ["https://deploy-bomber.vercel.app"],
    objetivo: ["Validar regras do jogo, fases e menus", "Validate game rules, stages and menus"],
    teste: ["Unidade e E2E", "Unit and E2E"],
    stack: ["Playwright", "Vitest", "TypeScript", "Phaser"],
    secoes: [
      { titulo: ["O projeto", "The project"], texto: [
        ["De 1 a 4 pessoas jogam no mesmo teclado. Cada uma escolhe um papel (DEV, QA, PO ou Comercial), explode blocos de TODO e FIXME e enfrenta bugs, reuniões e chefões.", "One to four people play on the same keyboard. Each picks a role (DEV, QA, PO or Sales), blows up TODO and FIXME blocks and faces bugs, meetings and bosses."],
        ["O mesmo bloco gera um item diferente conforme o papel de quem o explodiu. O QA, por exemplo, encontra ferramentas de automação e bugs.", "The same block drops a different item depending on the role of whoever blew it up. The QA, for example, finds automation tools and bugs."]],
        imagem: { arquivo: "deploy-bomber-arena.webp", alt: ["Arena do Deploy Bomber com dois jogadores entre blocos", "Deploy Bomber arena with two players among blocks"], legenda: ["Partida do Modo História.", "Story Mode match."] } },
      { titulo: ["O desafio de qualidade", "The quality challenge"], texto: [
        ["São muitas combinações de papel, item, fase e modo. Jogar tudo à mão a cada mudança levaria tempo demais, e os defeitos mais estranhos só aparecem em jogadas que ninguém planeja.", "There are many combinations of role, item, stage and mode. Playing them all by hand after every change would take too long, and the strangest defects only show up in moves nobody plans."]] },
      { titulo: ["Como testei", "How I tested it"], lista: [
        ["<b>Simulação com entradas aleatórias:</b> quatro jogadores automáticos percorrem todas as arenas e noites. O teste confere, quadro a quadro, que ninguém atravessa paredes nem passa dos limites do jogo.", "<b>Random-input simulation:</b> four automated players go through every arena and night. The test checks, frame by frame, that nobody walks through walls or exceeds the game’s limits."],
        ["<b>Testes de unidade:</b> explosões, itens, movimento e regras do Modo Zumbi.", "<b>Unit tests:</b> explosions, items, movement and Zombie Mode rules."],
        ["<b>Comparação de arte:</b> os 20 personagens e os 4 chefões do Desafio do Cliente são comparados pixel a pixel com a referência.", "<b>Art comparison:</b> the 20 characters and the 4 Client Challenge bosses are compared pixel by pixel with the reference."],
        ["<b>E2E com Playwright:</b> do menu à arena, passando pela seleção de personagens.", "<b>E2E with Playwright:</b> from the menu to the arena, including character selection."]] },
      { titulo: ["Resultado", "Result"], texto: [
        ["O jogo está publicado, e todas as arenas são simuladas automaticamente a cada execução dos testes.", "The game is live, and every arena is simulated automatically on each test run."]] }
    ]
  },
  {
    slug: "ifutmanager",
    nome: "iFutManager",
    tipo: ["Sistema web", "Web system"],
    situacao: ["No ar", "Live"],
    resumo: ["Gestão de futebol amador: jogos, jogadores, pagamentos e ranking.", "Amateur football management: matches, players, payments and rankings."],
    capa: "ifutmanager.webp",
    site: ["https://www.ifutmanager.com/auth"],
    objetivo: ["Garantir que cada cliente veja só os próprios dados e os recursos do seu plano", "Ensure each client sees only their own data and plan features"],
    teste: ["Unidade, banco de dados e segurança", "Unit, database and security"],
    stack: ["Vitest", "React", "TypeScript", "Supabase"],
    secoes: [
      { titulo: ["O projeto", "The project"], texto: [
        ["Quem organiza o futebol da semana controla em um só lugar os jogos, os jogadores, o caixa e o ranking. Cada organizador tem seu próprio espaço e um plano, que define os recursos liberados.", "Whoever organizes the weekly match manages games, players, cash and rankings in one place. Each organizer has their own space and a plan, which defines the features available."]] },
      { titulo: ["O desafio de qualidade", "The quality challenge"], texto: [
        ["Vários clientes usam o mesmo banco de dados. Uma regra de acesso errada mostraria os jogadores e os pagamentos de um cliente para outro, mesmo com a tela funcionando bem.", "Several clients share the same database. One wrong access rule would show a client’s players and payments to another, even with the screen working fine."]] },
      { titulo: ["Como testei", "How I tested it"], lista: [
        ["<b>Isolamento entre clientes:</b> o teste entra como um cliente e tenta ler, criar, alterar e apagar os dados de outro, em todas as tabelas.", "<b>Client isolation:</b> the test signs in as one client and tries to read, create, change and delete another’s data, in every table."],
        ["<b>Tentativas de ataque:</b> ganhar permissão de administrador, trocar de plano sem pagar, usar uma conta suspensa e injetar SQL.", "<b>Attack attempts:</b> gaining admin permission, changing plans without paying, using a suspended account and injecting SQL."],
        ["<b>Banco real em memória:</b> os testes aplicam todas as migrações em um Postgres, sem depender do ambiente de produção.", "<b>Real in-memory database:</b> the tests apply every migration to a Postgres instance, without relying on production."],
        ["<b>Varredura do código do navegador:</b> procura segredos expostos e padrões de XSS.", "<b>Browser code scan:</b> looks for exposed secrets and XSS patterns."]] },
      { titulo: ["Resultado", "Result"], texto: [
        ["As regras de acesso são testadas direto no banco, onde a proteção realmente acontece. Se uma função nova ficar exposta sem querer, o teste falha.", "Access rules are tested directly in the database, where protection really happens. If a new function is exposed by accident, the test fails."]] }
    ]
  },
  {
    slug: "idomoz",
    nome: "iDomoz",
    tipo: ["Sistema web", "Web system"],
    situacao: "MVP",
    resumo: ["Sistema para um escritório de arquitetura: contratos, pagamentos, agenda e clientes.", "System for an architecture firm: contracts, payments, schedule and clients."],
    capa: "idomoz.webp",
    site: ["https://idomoz.com/", ["Site (em breve)", "Site (coming soon)"]],
    objetivo: ["Validar cálculos financeiros, permissões da equipe e proteção de dados", "Validate financial calculations, team permissions and data protection"],
    teste: ["Unidade, integração, E2E e acessibilidade", "Unit, integration, E2E and accessibility"],
    stack: ["Playwright", "Axe", "Vitest", "Next.js", "PostgreSQL"],
    secoes: [
      { titulo: ["O projeto", "The project"], texto: [
        ["O sistema reúne a rotina de um escritório de arquitetura: contratos e parcelas, agenda da semana, clientes, equipe e parceiros.", "The system brings together the routine of an architecture firm: contracts and installments, weekly schedule, clients, team and partners."]],
        imagem: { arquivo: "idomoz-agenda.webp", alt: ["Agenda da semana com atendimentos por dia", "Weekly schedule with appointments by day"], legenda: ["Agenda da semana. As telas são do protótipo, com dados fictícios.", "Weekly schedule. The screens are from the prototype, with fictional data."] } },
      { titulo: ["O desafio de qualidade", "The quality challenge"], texto: [
        ["O sistema lida com dinheiro e com dados pessoais. Um centavo errado em uma parcela ou um valor visível para quem não deveria vê-lo já é um problema sério.", "The system handles money and personal data. One wrong cent in an installment, or an amount visible to someone who should not see it, is already a serious problem."]] },
      { titulo: ["Como testei", "How I tested it"], lista: [
        ["<b>Unidade:</b> regras de dinheiro, datas, agenda e documentos, separadas da tela e do banco.", "<b>Unit:</b> rules for money, dates, schedule and documents, kept apart from the screen and the database."],
        ["<b>Integração:</b> serviços e consultas em um Postgres real.", "<b>Integration:</b> services and queries on a real Postgres."],
        ["<b>E2E com Playwright:</b> os fluxos principais e as permissões de cada perfil da equipe.", "<b>E2E with Playwright:</b> the main flows and the permissions of each team profile."],
        ["<b>Acessibilidade:</b> Axe nas telas, uso só com teclado e layout sem rolagem horizontal em 360 e 1440 px.", "<b>Accessibility:</b> Axe on the screens, keyboard-only use and no horizontal scrolling at 360 and 1440 px."]] },
      { titulo: ["Resultado", "Result"], texto: [
        ["Em outubro de 2026, o MVP tinha 138 testes de unidade e componentes, 88 de integração e 48 E2E, todos passando.", "In October 2026, the MVP had 138 unit and component tests, 88 integration tests and 48 E2E tests, all passing."]] }
    ]
  },
  {
    slug: "teclar",
    nome: "Teclar",
    tipo: ["Educação", "Education"],
    situacao: ["Em desenvolvimento", "In development"],
    resumo: ["Plataforma web de treino de digitação, com trilha para alunos e painel de conteúdo.", "Web typing trainer with a learning path for students and a content dashboard."],
    capa: "teclar.webp",
    objetivo: ["Garantir que velocidade e precisão sejam calculadas corretamente", "Ensure speed and accuracy are calculated correctly"],
    teste: ["Unidade, integração, E2E e acessibilidade", "Unit, integration, E2E and accessibility"],
    stack: ["Playwright", "Axe", "Vitest", "GitHub Actions", "Next.js"],
    secoes: [
      { titulo: ["O projeto", "The project"], texto: [
        ["O aluno segue uma trilha de níveis e lições, com velocidade e precisão medidas a cada toque. Quem administra cria e publica as lições sem mexer em código.", "Students follow a path of levels and lessons, with speed and accuracy measured on every keystroke. The administrator creates and publishes lessons without touching code."]],
        imagem: { arquivo: "teclar-resultado.webp", alt: ["Resultado de uma lição, com velocidade, precisão, tempo e erros", "Lesson result with speed, accuracy, time and errors"], legenda: ["Resultado de uma lição. As telas são do protótipo.", "Lesson result. The screens are from the prototype."] } },
      { titulo: ["O desafio de qualidade", "The quality challenge"], texto: [
        ["O progresso do aluno depende dos números. Se o cálculo errar, ou se alguém enviar um resultado falso, a trilha libera a lição errada.", "The student’s progress depends on the numbers. If the calculation is wrong, or someone submits a fake result, the path unlocks the wrong lesson."]] },
      { titulo: ["Como testei", "How I tested it"], lista: [
        ["<b>Unidade:</b> cada critério de aceite do cálculo virou um teste. Um exemplo: 250 caracteres corretos em 60 segundos são 50 palavras por minuto.", "<b>Unit:</b> each acceptance criterion for the calculation became a test. For example, 250 correct characters in 60 seconds is 50 words per minute."],
        ["<b>Integração:</b> o servidor ignora os números enviados pelo navegador, recalcula tudo e recusa resultados impossíveis.", "<b>Integration:</b> the server ignores the numbers sent by the browser, recalculates everything and rejects impossible results."],
        ["<b>E2E com Playwright:</b> do cadastro à lição liberada, incluindo queda de internet no meio do treino.", "<b>E2E with Playwright:</b> from sign-up to the unlocked lesson, including losing the connection mid-practice."],
        ["<b>Acessibilidade:</b> Axe nas telas e criação de lição só com teclado.", "<b>Accessibility:</b> Axe on the screens and lesson creation using only the keyboard."]] },
      { titulo: ["Resultado", "Result"], texto: [
        ["O pipeline no GitHub Actions roda análise de código, unidade, integração, build e E2E. Se uma etapa falhar, o PR fica bloqueado.", "The GitHub Actions pipeline runs code analysis, unit, integration, build and E2E. If any step fails, the PR is blocked."]] }
    ]
  }
];
