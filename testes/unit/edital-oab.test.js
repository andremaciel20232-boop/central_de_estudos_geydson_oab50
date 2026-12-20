'use strict';
// Confere a configuração do 50º Exame de Ordem (1ª fase, FGV) contra o edital do 48º Exame (abertura 21/09/2026, complementar 12/11/2026)
// e contra a análise dos guias (analise/).
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const A = require('../apoio.js');
const RAIZ = path.resolve(__dirname, '../..');
const ID = 'oab-50';

const J = {}; J.window = J; J.globalThis = J; vm.createContext(J);
for (const f of ['editais/padroes.js', 'motor/validar-edital.js', `editais/${ID}.js`]) vm.runInContext(fs.readFileSync(path.join(RAIZ, f), 'utf8'), J);
const cfg = J.EDITAIS[ID];
const porId = id => cfg.disciplinas.find(d => d.id === id);
const N_LINHAS = cfg.disciplinas.reduce((a, d) => a + d.linhas.length, 0);

test('a configuração é válida e sem avisos', () => {
  assert.deepEqual(Array.from(J.MODELO_validarEdital(cfg, ID)), []);
  assert.deepEqual(Array.from(J.MODELO_avisosEdital(cfg)), []);
});

test('prova objetiva (item 3.4.1): 80 questões de 1 ponto, em um bloco só, com as 20 disciplinas do item 3.1', () => {
  assert.equal(cfg.disciplinas.length, 20);
  assert.equal(cfg.disciplinas.reduce((a, d) => a + d.questoes * d.pontosPorQuestao, 0), 80);
  assert.ok(cfg.disciplinas.every(d => d.pontosPorQuestao === 1));
  assert.equal(cfg.blocos.length, 1);
  assert.equal(cfg.blocos[0].discs.length, 20);
});

test('aprovação (item 4.1.3): 40 de 80 pontos; sem mínimo por disciplina e sem desconto por erro', () => {
  assert.equal(cfg.blocos[0].minimoPontos, 40);
  assert.equal(cfg.eliminacao.minimoTotalPontos, 40);
  assert.equal(cfg.eliminacao.zerarElimina, false);
  assert.ok(!cfg.pontuacao || !cfg.pontuacao.erroDesconta);
});

test('item 3.4.1.1: Ética + Filosofia + Direitos Humanos somam ao menos 15% (12 questões)', () => {
  const q = ['etica', 'filosofia', 'humanos'].reduce((a, id) => a + porId(id).questoes, 0);
  assert.ok(q >= 12, `só ${q}`);
  assert.equal(porId('etica').questoes, 8);
});

test('disciplinas.json e o edital gerado estão em dia (rode analise/gerar-edital.js se falhar)', () => {
  const D = JSON.parse(fs.readFileSync(path.join(RAIZ, 'analise/disciplinas.json'), 'utf8'));
  assert.deepEqual(JSON.parse(JSON.stringify(cfg.disciplinas.map(d => [d.id, d.questoes]))), D.map(d => [d.id, d.q]));
  const M = JSON.parse(fs.readFileSync(path.join(RAIZ, 'analise/mapeado.json'), 'utf8'));
  for (const d of cfg.disciplinas) assert.equal(d.linhas.length, M[d.id].linhas.length, d.id);
});

test('plano: tópicos marcados existem, são finais, e P + A cobrem mais que os 40 pontos da aprovação', () => {
  const P = JSON.parse(fs.readFileSync(path.join(RAIZ, 'analise/prioridades.json'), 'utf8'));
  for (const d of cfg.disciplinas) {
    const itens = J.MODELO_lerLinhas(d.linhas), folhas = new Set(itens.filter(i => i.folha).map(i => i.numero));
    const marcados = Object.keys(cfg.plano.itens[d.id] || {});
    assert.ok(marcados.length > 0, d.id + ' sem tópico marcado');
    assert.ok(Object.values(cfg.plano.itens[d.id]).includes('P'), d.id + ' sem tópico P');
    for (const n of marcados) assert.ok(folhas.has(n), `${d.id} ${n} não é tópico final`);
  }
  assert.ok(P.totais.esperadoP + P.totais.esperadoA > 40);
  assert.equal(cfg.plano.itens.etica['2.3'], 'P');   // Dos Direitos dos Advogados: o tópico mais cobrado da prova
});

test('incidência: cada unidade cita só tópicos finais da própria disciplina', () => {
  for (const u of cfg.incidencia.unidades) {
    const folhas = new Set(J.MODELO_lerLinhas(porId(u.disc).linhas).filter(i => i.folha).map(i => i.numero));
    for (const n of u.itens) assert.ok(folhas.has(n), `${u.disc} ${n}`);
  }
});

test('plano tático: 5 fases em sequência até a prova, regras e rotina', () => {
  const T = cfg.planoTatico;
  assert.deepEqual(Array.from(T.fases.map(f => [f.deDiasAntes, f.ateDiasAntes])), [[365, 241], [240, 121], [120, 46], [45, 8], [7, 0]]);
  assert.ok(T.regras.some(r => /em branco/.test(r)));
  assert.equal(T.rotinaSemanal.length, 7);
  assert.ok(T.fases.every(f => f.tarefas.length >= 3));
});

test('dados do cliente: saudação, data provisória no fim de 2027 e meta semanal pela média pura', () => {
  assert.equal(cfg.saudacao, 'Geydson');
  assert.equal(cfg.dataProvaPadrao, '2027-11-28'); assert.equal(cfg.dataProvisoria, true);
  assert.deepEqual(JSON.parse(JSON.stringify(cfg.metaSemanal)), { semanas: 3, ganho: 0 });
  assert.ok(cfg.disciplinas.every(d => d.meta === undefined));
});

test('frases: versículos, cada um com referência', () => {
  assert.ok(cfg.frases.length >= 20);
  assert.ok(cfg.frases.every(f => /^"/.test(f.texto) && /\d/.test(f.ref)));
  assert.match(cfg.fraseHeroi, /Isaías 1:17/);
});

test('imagens citadas existem e não têm EXIF', () => {
  const arqs = [cfg.imagens.perfil, cfg.imagens.banner, cfg.imagens.fundoCabecalho, ...cfg.imagens.mural].filter(Boolean);
  assert.equal(arqs.length, 7);   // logotipo, banner, herói e 4 fotos do mural
  assert.equal(cfg.imagens.mural.length, 4);
  for (const a of arqs) {
    const buf = fs.readFileSync(path.join(RAIZ, a));
    assert.ok(buf.length > 1000, a);
    assert.ok(!buf.includes(Buffer.from('Exif\0\0')), a + ' tem EXIF');
  }
});

let T;
before(async () => { T = await A.iniciarTeste(); });
after(async () => { await T.fim(); });

test('a central abre com o nome do cliente, a data provisória e sem erros', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID, altura: 900 });
  try {
    assert.equal(await r.pagina.locator('#hr-ola').textContent(), 'Olá, Geydson.');
    assert.equal(await r.pagina.locator('#lat-titulo').textContent(), 'Central de Estudos OAB');
    assert.match(await r.pagina.locator('#hr-prova-txt').textContent(), /28\/11\/2027 · provisória/);
    assert.equal(await r.pagina.locator('#hr-frase').textContent(), cfg.fraseHeroi);
    assert.match(await r.pagina.locator('#hr-topicos').textContent(), new RegExp(`0 de ${N_LINHAS.toLocaleString('pt-BR')} tópicos|0 de ${N_LINHAS} tópicos`));
    assert.deepEqual(r.erros, []); assert.deepEqual(r.falhas, []);
  } finally { await r.fechar(); }
});

test('Edital Verticalizado: todas as linhas dos guias, sem erros', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID, altura: 900 });
  try {
    await r.pagina.evaluate(() => { navigate('edital'); expandirTodosEdital(); });
    const n = await r.pagina.evaluate(() => { let t = 0; meusDados.forEach(d => percorrerNos(d.topicos, () => t++)); return t; });
    assert.equal(n, N_LINHAS);
    assert.deepEqual(r.erros, []);
  } finally { await r.fechar(); }
});

test('simulado sem desconto: 42 acertos aprovam; 39 não', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID, altura: 900 });
  try {
    await r.pagina.evaluate(() => navigate('simulados'));
    await r.pagina.locator('#sm-novo').click();
    assert.equal(await r.pagina.locator('#sm-form [data-sme]').count(), 0);   // sem campo de "errados"
    const acertos = { etica: 7, filosofia: 1, constitucional: 4, humanos: 1, eleitoral: 1, internacional: 1, financeiro: 1, tributario: 3, administrativo: 3, ambiental: 1,
      civil: 3, eca: 1, consumidor: 1, empresarial: 2, proc_civil: 3, penal: 3, proc_penal: 2, previdenciario: 1, trabalho: 2, proc_trabalho: 1 };   // 42
    for (const [id, c] of Object.entries(acertos)) await r.pagina.fill(`[data-sm="${id}"]`, String(c));
    await r.pagina.locator('#sm-form button[type=submit]').click();
    const R = await r.pagina.evaluate(() => { const x = calcularEliminacao(); return { min: x.total.minimo, st: x.total.status, tot: resumoSimulado(simulados[0]).total }; });
    assert.equal(R.min, 40); assert.equal(R.st, 'ok'); assert.equal(R.tot, 42);
    await r.pagina.evaluate(() => { simulados[0].acertos.etica = 4; salvarTudo(); });   // 39
    assert.equal(await r.pagina.evaluate(() => calcularEliminacao().total.status), 'abaixo');
    assert.deepEqual(r.erros, []);
  } finally { await r.fechar(); }
});

test('plano tático no Painel: Fase 1 e datas a partir da data da prova', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID, altura: 900 });   // relógio de teste: 01/12/2026; prova provisória em 28/11/2027 = 362 dias
  try {
    assert.equal(await r.pagina.locator('#pt-sub').textContent(), 'Fase 1 de 5 · 362 dias para a prova');
    const txt = await r.pagina.locator('#pt-corpo').innerText();
    assert.match(txt, /Fase 1 · Ética e as grandes disciplinas/); assert.match(txt, /28\/11 a 01\/04/);
    assert.match(txt, /Próxima fase: Fase 2 · Cobertura de todas as disciplinas em 122 dias/);
    assert.deepEqual(r.erros, []);
  } finally { await r.fechar(); }
});

test('plano aplicado: estrelas nos tópicos P e A e o Montar ciclo dá mais horas a Ética do que a uma disciplina de 2 questões', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID });
  try {
    r.pagina.on('dialog', d => d.accept());
    await r.pagina.locator('#ci-abrir').click();
    for (const d of cfg.disciplinas) await r.pagina.locator(`input[name="nv-${d.id}"][value="1"]`).check({ force: true });
    await Promise.all([r.pagina.waitForEvent('download'), r.pagina.locator('#plano-aplicar').click()]);
    await r.pagina.waitForFunction(() => planoAplicado);
    const e = await r.pagina.evaluate(() => {
      let est = 0; meusDados.forEach(d => percorrerNos(d.topicos, n => { if (n.estrela) est++; }));
      const R = mcCalcular(); return { est, horas: Object.fromEntries(R.discs.map((d, i) => [d.id, R.horas[i]])) };
    });
    assert.equal(e.est, Object.values(cfg.plano.itens).reduce((a, o) => a + Object.keys(o).length, 0));
    assert.ok(e.horas.etica > e.horas.eleitoral);
    assert.deepEqual(r.erros, []);
  } finally { await r.fechar(); }
});

test('cores do edital: abre no tema claro, com vinho nos botões e azul no herói; no escuro, vinho mais claro', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID, tema: null });
  try {
    const claro = await r.pagina.evaluate(() => ({ claro: document.body.classList.contains('light-mode'), brand: getComputedStyle(document.body).getPropertyValue('--brand').trim(),
      btn: getComputedStyle(document.querySelector('.lat-reg')).backgroundColor, acento: getComputedStyle(document.getElementById('hr')).getPropertyValue('--hr-acento').trim() }));
    assert.equal(claro.claro, true); assert.equal(claro.brand, '#8b1a2f'); assert.equal(claro.btn, 'rgb(139, 26, 47)'); assert.equal(claro.acento, '#93c5fd');
    await r.pagina.evaluate(() => toggleTheme());
    assert.equal(await r.pagina.evaluate(() => getComputedStyle(document.body).getPropertyValue('--brand').trim()), '#f0899a');
    assert.deepEqual(r.erros, []);
  } finally { await r.fechar(); }
});

test('modo demo ignora as cores e o tema inicial do edital', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID, tema: null, consulta: 'demo=1' });
  try {
    assert.equal(await r.pagina.evaluate(() => !!document.getElementById('cores-edital')), false);
  } finally { await r.fechar(); }
});

test('botão "Simulados" na lateral (Acompanhamento) abre a tela de simulados; no celular, fica no "Mais"', async () => {
  const r = await A.abrir(T.browser, T.base, { edital: ID });
  try {
    const grupo = await r.pagina.locator('#lat-g2').locator('xpath=..').locator('.lat-it .nav-longo').allTextContents();
    assert.deepEqual(grupo, ['Pendências e Revisões', 'Simulados', 'Caderno de Erros', 'Caderno de Favoritos', 'Histórico']);
    await r.pagina.locator('#nav-simulados').click();
    assert.equal(await r.pagina.locator('#view-simulados').isVisible(), true);
    assert.equal(await r.pagina.locator('#view-dashboard').isVisible(), false);
    assert.equal(await r.pagina.locator('#nav-simulados').getAttribute('aria-current'), 'page');
    assert.equal(await r.pagina.locator('#sm-novo').isVisible(), true);
    assert.equal(await r.pagina.locator('#view-dashboard #sm').count(), 0);   // saiu do Painel
    assert.deepEqual(r.erros, []);
  } finally { await r.fechar(); }
  const m = await A.abrir(T.browser, T.base, { edital: ID, largura: 390, altura: 844 });
  try {
    await m.pagina.locator('#bn-mais').click();
    await m.pagina.locator('.mais-lk[data-tela="simulados"]').click();
    assert.equal(await m.pagina.locator('#view-simulados').isVisible(), true);
    assert.equal(await m.pagina.locator('#bn-mais').getAttribute('aria-current'), 'page');
  } finally { await m.fechar(); }
});

test('questões por disciplina = prova do 47º Exame (analise/prova-47.json), na ordem do caderno', () => {
  const P = JSON.parse(fs.readFileSync(path.join(RAIZ, 'analise/prova-47.json'), 'utf8'));
  assert.equal(P.disciplinas.reduce((a, d) => a + d.questoes, 0), 80);
  let prox = 1;
  for (const d of P.disciplinas) { assert.equal(d.de, prox, d.id); assert.equal(d.ate - d.de + 1, d.questoes); prox = d.ate + 1; }
  assert.deepEqual(JSON.parse(JSON.stringify(cfg.disciplinas.map(d => [d.id, d.questoes]))), P.disciplinas.map(d => [d.id, d.questoes]));
  assert.equal(porId('administrativo').questoes, 5); assert.equal(porId('proc_penal').questoes, 6);
});
