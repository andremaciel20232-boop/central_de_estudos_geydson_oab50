// =====================================================================
// 50º Exame de Ordem Unificado (OAB) · 1ª fase (prova objetiva) · FGV
// Base: edital de abertura do 48º Exame (21/09/2026) e edital complementar (12/11/2026).
// Quando o edital do 50º Exame for publicado, confira: data da 1ª fase, item 3.4 (prova objetiva) e item 3.1 (disciplinas).
// Tópicos de cada disciplina: guias de questões da FGV/OAB por assunto (ver analise/ e PLANO-TATICO.md).
// ARQUIVO GERADO por analise/gerar-edital.js a partir de analise/edital-base.js: edite lá e rode o script.
// =====================================================================
(window.EDITAIS = window.EDITAIS || {})['oab-50'] = {
  esquema: 1,
  id: 'oab-50',

  titulo: 'Central de Estudos OAB',
  subtitulo: '50º Exame de Ordem Unificado · 1ª fase · FGV',
  rotuloProva: '1ª fase · 50º Exame de Ordem',
  banca: 'FGV',
  saudacao: 'Geydson',                    // dado do cliente: só neste arquivo
  dataProvaPadrao: '2027-11-28',          // provisória: o 50º Exame deve ser no fim de 2027, ainda sem data
  dataProvisoria: true,                   // mostra o selo "provisória" até a data oficial ser informada no Painel

  // Prova objetiva (item 3.4.1): 80 questões de múltipla escolha (A a D), 1 ponto cada, sem desconto por erro.
  // Item 3.4.1.1: no mínimo 15% das questões (12) sobre Estatuto da Advocacia e da OAB, Regulamento Geral, Código de Ética e Disciplina,
  // Filosofia do Direito e Direitos Humanos.
  // O edital NÃO diz quantas questões há em cada disciplina. Os números abaixo vêm da PROVA DO 47º EXAME (06/09/2026), classificada
  // questão a questão (analise/prova-47.json): Ética 8; Constitucional, Civil, Processo Civil, Penal e Processo Penal 6;
  // Tributário, Administrativo, Trabalho e Processo do Trabalho 5; Empresarial 4; demais 2.
  // Se uma prova mais nova mudar a distribuição, ajuste analise/disciplinas.json (é a única edição necessária).
  disciplinas: [
/*@DISCIPLINAS@*/
  ],

  // Um bloco só: a 1ª fase é uma prova única de 80 questões.
  blocos: [
    { id: 'objetiva', nome: 'Prova objetiva · 80 questões',
      discs: ['etica', 'filosofia', 'constitucional', 'humanos', 'eleitoral', 'internacional', 'financeiro', 'tributario', 'administrativo', 'ambiental',
        'civil', 'eca', 'consumidor', 'empresarial', 'proc_civil', 'penal', 'proc_penal', 'previdenciario', 'trabalho', 'proc_trabalho'],
      minimoPontos: 40 }
  ],

  // Aprovação na 1ª fase (item 4.1.3): 50% de acertos, ou seja, 40 pontos. Não há mínimo por disciplina nem regra de "zerar".
  eliminacao: {
    minimo: 0.50,
    minimoTotalPontos: 40,
    zerarElimina: false
  },

  // Plano estratégico: prioridade de cada tópico final pelo nº de questões esperadas por prova (guias FGV/OAB x questões da disciplina).
  // P = 0,20 questão por prova ou mais, e o tópico mais cobrado de cada disciplina (estrela + peso alto); A = de 0,10 a 0,20 (estrela + peso médio).
  // O peso de cada DISCIPLINA vem do nível (0 a 4) informado pelo cliente, somado ao peso da disciplina na prova.
  plano: {
    versao: 1,
    horasSemana: [0, 3, 3, 3, 3, 3, 4],
    itens: {
/*@PLANO@*/
    }
  },

  // Histórico de incidência (referência): grandes temas de cada disciplina nas provas da FGV para a OAB, segundo os guias.
  // "questoes" = questões do tema nos guias; "esperado" = questões esperadas por prova.
  incidencia: {
    banca: 'FGV',
    fonte: 'Guias de questões por assunto da FGV no Exame de Ordem (OAB 2027 · 48º Exame), com a distribuição estimada de questões por disciplina',
    atualizadoEm: '2026-12-19',
    unidades: [
/*@INCIDENCIA@*/
    ]
  },

  // Plano tático: fases por dias antes da prova (as datas seguem a data da prova). Detalhes e justificativas: PLANO-TATICO.md.
  planoTatico: {
    titulo: 'Plano tático até a 1ª fase',
    fases: [
      { nome: 'Fase 1 · Ética e as grandes disciplinas', deDiasAntes: 365, ateDiasAntes: 241,
        foco: 'Ética inteira e os tópicos P das disciplinas de 6 questões. É aqui que a aprovação começa.',
        tarefas: [
          'Ética Profissional (8 questões, 10% da prova): Estatuto da Advocacia (Lei 8.906/1994), Regulamento Geral e Código de Ética e Disciplina. Lei seca + questões até acertar 7 de 8.',
          'Direito Constitucional: direitos e garantias fundamentais (art. 5º), organização do Estado e dos Poderes, controle de constitucionalidade.',
          'Direito Civil e Processo Civil: tópicos P na ordem do Código; no CPC, cumprimento de sentença, recursos e procedimentos especiais.',
          'Direito Penal e Processo Penal: tópicos P (teoria do crime, penas e crimes em espécie; ação penal, prisões, provas, recursos e o procedimento do júri).',
          'Todo dia: 20 a 30 questões da FGV do assunto estudado. Errou? Lance no Caderno de Erros com o motivo.'
        ] },
      { nome: 'Fase 2 · Cobertura de todas as disciplinas', deDiasAntes: 240, ateDiasAntes: 121,
        foco: 'Fechar a primeira passada nos @NP@ tópicos P (cerca de @QP@ questões por prova, @PCTP@ da objetiva) e começar os @NA@ tópicos A.',
        tarefas: [
          'Tributário, Administrativo, Trabalho e Processo do Trabalho (5 questões cada) e Empresarial (4): tópicos P e depois A.',
          'Disciplinas de 2 questões (Filosofia, Direitos Humanos, Eleitoral, Internacional, Financeiro, Ambiental, ECA, Consumidor e Previdenciário): só os tópicos P de cada uma. Rendem 18 questões juntas.',
          'Filosofia e Direitos Humanos entram no mínimo de 15% do edital junto com Ética: não deixe para o fim.',
          'Um simulado de 80 questões por mês, com 5 horas, para medir o ritmo.'
        ] },
      { nome: 'Fase 3 · Segunda passada com questões', deDiasAntes: 120, ateDiasAntes: 46,
        foco: 'Voltar aos tópicos P e A só com questões e revisões agendadas.',
        tarefas: [
          'Rodar o ciclo pelos tópicos marcados, com questões da FGV e revisão da lei seca de cada tema.',
          'Um simulado completo a cada 15 dias. Depois de cada um: "Depois do simulado", adequar o ciclo e Caderno de Erros.',
          'Atualizações: leis e súmulas novas cobradas pela FGV costumam aparecer no exame seguinte. Leia os informativos do semestre.'
        ] },
      { nome: 'Fase 4 · Simulados e correção', deDiasAntes: 45, ateDiasAntes: 8,
        foco: 'Treinar a prova inteira e corrigir o que o simulado mostrar.',
        tarefas: [
          'Um simulado completo por semana (80 questões, 5 horas), no horário da prova (das 13h às 18h, horário de Brasília).',
          'Meta da semana = média das 3 últimas semanas. Se alguma disciplina cair, reforce-a na semana seguinte.',
          'Ética precisa estar acima de 6 de 8 em todos os simulados: é o caminho mais curto para os 40 pontos.'
        ] },
      { nome: 'Fase 5 · Revisão final', deDiasAntes: 7, ateDiasAntes: 0,
        foco: 'Sem conteúdo novo: revisar, consolidar e descansar.',
        tarefas: [
          'Rever o Caderno de Erros, o Estatuto e o Código de Ética e os tópicos P de cada disciplina.',
          'Conferir documento, local de prova e horário no site da FGV.',
          'Nos 2 últimos dias, só revisão leve e sono em dia.'
        ] }
    ],
    regras: [
      'Não há desconto por erro: nunca deixe questão em branco. Elimine alternativas e marque a mais provável.',
      'A aprovação é com 40 de 80 pontos. Mire 50 nos simulados, para ter folga.',
      'São 5 horas para 80 questões (cerca de 3min45 por questão). Reserve 20 minutos para transcrever o gabarito.',
      'Ética (8 questões), Filosofia e Direitos Humanos garantem pelo menos 12 questões da prova: são as de maior retorno por hora de estudo.',
      'A FGV cobra muita lei seca: leia o artigo de cada tópico, não só o resumo. A resposta pode exigir a jurisprudência pacificada dos Tribunais Superiores (item 3.4.1.2): súmulas e teses repetitivas entram na revisão.',
      'Depois da aprovação na 1ª fase, a 2ª fase (peça + 4 questões, nota mínima 6,0) é em cerca de 7 semanas: escolha a área com antecedência.'
    ],
    rotinaSemanal: [
      { dia: 'Segunda', foco: 'Disciplina grande da fase: teoria do tópico P + 20 questões.' },
      { dia: 'Terça', foco: 'Ética Profissional (lei seca + questões) e Filosofia ou Direitos Humanos.' },
      { dia: 'Quarta', foco: 'Disciplina grande da fase: teoria + questões. Revisões agendadas.' },
      { dia: 'Quinta', foco: 'Disciplinas de 5 questões (Tributário, Administrativo, Trabalho, Processo do Trabalho).' },
      { dia: 'Sexta', foco: 'Disciplinas de 2 questões, um tópico P de cada vez.' },
      { dia: 'Sábado', foco: 'Questões mistas ou simulado (Fases 3 e 4) e Caderno de Erros.' },
      { dia: 'Domingo', foco: 'Descanso. Nas Fases 3 e 4, simulado no horário da prova.' }
    ]
  },

  // Metas: sem "meta" fixa por disciplina, a meta semanal = média das últimas 3 semanas de simulados (acertos), sem acréscimo.
  metaSemanal: { semanas: 3, ganho: 0 },
  depoisSimulado: { regras: [] },

  // Frases: versículos de força, ânimo, sabedoria e justiça (Almeida Revista e Atualizada, ARA)
  fraseHeroi: 'Aprendei a fazer o bem; atendei à justiça. (Isaías 1:17)',

  frases: [
    { texto: '"Ele te declarou, ó homem, o que é bom e que é o que o Senhor pede de ti: que pratiques a justiça, e ames a misericórdia, e andes humildemente com o teu Deus."', ref: 'Miquéias 6:8' },
    { texto: '"Antes, corra o juízo como as águas; e a justiça, como ribeiro perene."', ref: 'Amós 5:24' },
    { texto: '"Aprendei a fazer o bem; atendei à justiça, repreendei ao opressor; defendei o direito do órfão, pleiteai a causa das viúvas."', ref: 'Isaías 1:17' },
    { texto: '"Não te mandei eu? Esforça-te e tem bom ânimo; não temas, nem te espantes, porque o Senhor teu Deus é contigo por onde quer que andares."', ref: 'Josué 1:9' },
    { texto: '"Mas os que esperam no Senhor renovarão as suas forças; subirão com asas como águias; correrão, e não se cansarão; caminharão, e não se fatigarão."', ref: 'Isaías 40:31' },
    { texto: '"Tudo posso naquele que me fortalece."', ref: 'Filipenses 4:13' },
    { texto: '"O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a força da minha vida; de quem me recearei?"', ref: 'Salmos 27:1' },
    { texto: '"Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento."', ref: 'Provérbios 3:5' },
    { texto: '"Consagra ao Senhor as tuas obras, e os teus projetos serão estabelecidos."', ref: 'Provérbios 16:3' },
    { texto: '"Tudo o que fizerdes, fazei-o de todo o coração, como ao Senhor e não aos homens."', ref: 'Colossenses 3:23' },
    { texto: '"E não nos cansemos de fazer o bem; porque a seu tempo ceifaremos, se não formos remissos."', ref: 'Gálatas 6:9' },
    { texto: '"Porque Deus não nos deu o espírito de temor, mas de poder, de amor e de moderação."', ref: '2 Timóteo 1:7' },
    { texto: '"Entrega o teu caminho ao Senhor, confia nele, e ele tudo fará."', ref: 'Salmos 37:5' },
    { texto: '"Se algum de vós tem falta de sabedoria, peça-a a Deus, que a todos dá liberalmente e o não lança em rosto; e ser-lhe-á dada."', ref: 'Tiago 1:5' },
    { texto: '"Porque o Senhor dá a sabedoria; da sua boca vem o conhecimento e o entendimento."', ref: 'Provérbios 2:6' },
    { texto: '"Lâmpada para os meus pés é a tua palavra e luz, para o meu caminho."', ref: 'Salmos 119:105' },
    { texto: '"Ora, sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus."', ref: 'Romanos 8:28' },
    { texto: '"Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal, para vos dar o fim que esperais."', ref: 'Jeremias 29:11' },
    { texto: '"Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, e te ajudo, e te sustento com a minha destra fiel."', ref: 'Isaías 41:10' },
    { texto: '"Portanto, meus amados irmãos, sede firmes e inabaláveis, sempre abundantes na obra do Senhor."', ref: '1 Coríntios 15:58' },
    { texto: '"O princípio da sabedoria é: adquire a sabedoria; sim, com tudo o que possuis, adquire o entendimento."', ref: 'Provérbios 4:7' },
    { texto: '"Não andeis ansiosos por coisa alguma; mas em tudo, pela oração e súplicas, com ações de graças, apresentai os vossos pedidos a Deus."', ref: 'Filipenses 4:6' },
    { texto: '"Tu conservarás em perfeita paz aquele cujo propósito está firme em ti, porque em ti confia."', ref: 'Isaías 26:3' }
  ],

  // Cores: vinho e branco, com detalhes em azul. Abre no tema claro (a pessoa pode trocar no botão do herói).
  temaInicial: 'claro',
  cores: {
    claro: {
      '--bg-main': '#f7f3f4', '--bg-card': '#fbf8f9', '--bg-hover': '#f1e7ea', '--border-color': '#e2d3d7',
      '--brand': '#8b1a2f', '--brand-hover': '#741427', '--btn-iniciar-bg': '#8b1a2f', '--btn-iniciar-fg': '#ffffff',
      '--nav-ativo-fundo': 'rgba(139,26,47,.10)', '--nav-ativo-txt': '#8b1a2f', '--li-painel': '#8b1a2f', '--lb-painel': 'rgba(139,26,47,.10)',
      '--li-cron': '#8b1a2f', '--lb-cron': 'rgba(139,26,47,.10)', '--sel-fundo': 'rgba(139,26,47,.08)',
      '--ms-acento': '#1d4ed8', '--ms-acento-t': '#1e40af', '--ms-acento-fg': '#ffffff', '--ms-acento-bg': 'rgba(29,78,216,.08)', '--hs-hoje': '#1d4ed8',
      '--hr-acento': '#93c5fd', '--hr-acento-bg': 'rgba(147,197,253,.10)'
    },
    escuro: {
      '--brand': '#f0899a', '--brand-hover': '#e0607a', '--btn-iniciar-bg': '#9f1d35', '--btn-iniciar-fg': '#ffffff',
      '--nav-ativo-fundo': 'rgba(159,29,53,.24)', '--nav-ativo-txt': '#f7a8b5', '--li-painel': '#f7a8b5', '--lb-painel': 'rgba(159,29,53,.24)',
      '--li-cron': '#f7a8b5', '--lb-cron': 'rgba(159,29,53,.24)', '--sel-fundo': 'rgba(159,29,53,.18)',
      '--ms-acento': '#60a5fa', '--ms-acento-t': '#93c5fd', '--ms-acento-fg': '#0b1220', '--ms-acento-bg': 'rgba(96,165,250,.12)', '--hs-hoje': '#60a5fa',
      '--hr-acento': '#93c5fd', '--hr-acento-bg': 'rgba(147,197,253,.10)'
    }
  },

  // Imagens (caminhos relativos ao index.html). Enviadas pelo cliente: estátua da Justiça com o título do exame (herói),
  // estátua com a balança (fundo da barra lateral) e o logotipo da OAB recortado da mesma foto.
  imagens: {
    perfil: 'img/logo-oab.jpg', perfilTipo: 'logo',
    banner: 'img/banner-lateral.jpg', veuBanner: 0.74,
    fundoCabecalho: 'img/heroi-oab.jpg', veuCabecalho: 0.76,
    mural: ['img/familia-1.jpg', 'img/familia-2.jpg', 'img/familia-3.jpg', 'img/familia-4.jpg']   // Minha Força & Inspiração: fotos enviadas pelo cliente
  }
};
