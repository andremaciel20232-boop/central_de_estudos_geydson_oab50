#!/usr/bin/env node
// Gera editais/oab-50.js a partir de:
//   analise/disciplinas.json  (nome, cor, ícone e QUESTÕES POR PROVA de cada disciplina; edite aqui se a distribuição mudar)
//   analise/mapeado.json      (árvore de tópicos dos guias, com o nº de questões FGV/OAB de cada tópico; sai de mapear-guias.py)
//   analise/edital-base.js    (partes escritas à mão: datas, eliminação, plano tático, frases, imagens)
// Uso: node analise/gerar-edital.js
// Prioridade de cada tópico final = questões esperadas por prova = questões da disciplina x (questões do tópico / questões da disciplina nos guias).
//   P (piso)   = 0,20 ou mais por prova (cai, em média, ao menos 1 vez a cada 5 exames) e o tópico mais cobrado de cada disciplina
//   A (ataque) = de 0,10 a 0,20 por prova
'use strict';
const fs = require('fs'), path = require('path');
const AQUI = __dirname, RAIZ = path.join(AQUI, '..');
const LIMITE_P = 0.20, LIMITE_A = 0.10;

const discs = JSON.parse(fs.readFileSync(path.join(AQUI, 'disciplinas.json'), 'utf8'));
const mapa = JSON.parse(fs.readFileSync(path.join(AQUI, 'mapeado.json'), 'utf8'));
const base = fs.readFileSync(path.join(AQUI, 'edital-base.js'), 'utf8');

const r2 = x => Math.round(x * 100) / 100;
const js = s => JSON.stringify(s);
const plano = {}, unidades = [], resumo = [];
let espP = 0, espA = 0, nP = 0, nA = 0, nFolhas = 0;

const blocosDisc = discs.map(d => {
  const linhas = mapa[d.id].linhas, folhas = linhas.filter(l => l.folha);
  const soma = folhas.reduce((a, l) => a + l.q, 0);
  const esp = l => d.q * l.q / soma;
  const itens = {};
  folhas.forEach(l => { const e = esp(l); if (e >= LIMITE_P) itens[l.num] = 'P'; else if (e >= LIMITE_A) itens[l.num] = 'A'; });
  const topo = folhas.reduce((a, l) => (l.q > a.q ? l : a), folhas[0]);
  itens[topo.num] = 'P';
  plano[d.id] = itens;
  folhas.forEach(l => { nFolhas++; if (itens[l.num] === 'P') { nP++; espP += esp(l); } else if (itens[l.num] === 'A') { nA++; espA += esp(l); } });

  // incidência: unidades = tópicos de nível 1 que somam 0,2 questão por prova ou mais
  linhas.filter(l => l.nivel === 1).forEach(l => {
    const sub = linhas.filter(x => x.folha && (x.num === l.num || x.num.startsWith(l.num + '.')));
    const e = sub.reduce((a, x) => a + esp(x), 0);
    if (e >= 0.2) unidades.push({ disc: d.id, unidade: l.texto, itens: sub.map(x => x.num), questoes: l.q, faixa: e >= 0.5 ? 'P' : 'A', esperado: r2(e) });
  });
  resumo.push({ id: d.id, q: d.q, folhas: folhas.length, P: Object.values(itens).filter(v => v === 'P').length, A: Object.values(itens).filter(v => v === 'A').length });

  const txt = linhas.map(l => `        ${js(l.nivel + ' ' + l.num + '. ' + l.texto.replace(/\.$/, '') + '.')}`).join(',\n');
  return `    {
      id: ${js(d.id)}, nome: ${js(d.nome)}, curto: ${js(d.curto)}, cor: ${js(d.cor)},
      capa: { grad: ${js(d.grad)}, icone: ${js(d.icone)} },
      questoes: ${d.q}, pontosPorQuestao: 1,     // guias: ${mapa[d.id].totalGuia} questões FGV/OAB classificadas
      linhas: [
${txt}
      ]
    }`;
}).join(',\n');

const planoTxt = discs.map(d => `      ${d.id}: ${js(plano[d.id]).replace(/,/g, ', ')}`).join(',\n');
unidades.sort((a, b) => b.esperado - a.esperado);
const incTxt = unidades.map(u => `      { disc: ${js(u.disc)}, unidade: ${js(u.unidade)}, itens: ${js(u.itens)}, questoes: ${u.questoes}, faixa: ${js(u.faixa)}, esperado: ${u.esperado} }`).join(',\n');

const pct = x => Math.round(x / 80 * 100) + '%';
const saida = base
  .replace('/*@DISCIPLINAS@*/', blocosDisc)
  .replace('/*@PLANO@*/', planoTxt)
  .replace('/*@INCIDENCIA@*/', incTxt)
  .replace(/@NP@/g, String(nP)).replace(/@NA@/g, String(nA))
  .replace(/@QP@/g, String(Math.round(espP))).replace(/@QA@/g, String(Math.round(espA)))
  .replace(/@PCTP@/g, pct(espP)).replace(/@PCTA@/g, pct(espA))
  .replace(/@NFOLHAS@/g, String(nFolhas));
if (/@[A-Z]+@/.test(saida)) throw new Error('Marcador sem valor em edital-base.js: ' + saida.match(/@[A-Z]+@/)[0]);
fs.writeFileSync(path.join(RAIZ, 'editais', 'oab-50.js'), saida);
fs.writeFileSync(path.join(AQUI, 'prioridades.json'), JSON.stringify({ limites: { P: LIMITE_P, A: LIMITE_A }, totais: { folhas: nFolhas, P: nP, A: nA, esperadoP: r2(espP), esperadoA: r2(espA) }, disciplinas: resumo, unidades }, null, 1));
console.log(`editais/oab-50.js gerado: ${nFolhas} tópicos finais; P = ${nP} (${r2(espP)} questões/prova), A = ${nA} (${r2(espA)} questões/prova).`);
