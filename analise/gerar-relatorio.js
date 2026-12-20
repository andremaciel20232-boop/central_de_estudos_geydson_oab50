#!/usr/bin/env node
// Gera analise/RELATORIO-GUIAS.md: distribuição da prova, tópicos P de cada disciplina e grandes temas (incidência).
// Uso: node analise/gerar-relatorio.js (depois de gerar-edital.js)
'use strict';
const fs = require('fs'), path = require('path');
const AQUI = __dirname, RAIZ = path.join(AQUI, '..');
const J = { }; J.window = J;
new Function('window', fs.readFileSync(path.join(RAIZ, 'editais/oab-50.js'), 'utf8'))(J);
const cfg = J.EDITAIS['oab-50'];
const mapa = JSON.parse(fs.readFileSync(path.join(AQUI, 'mapeado.json'), 'utf8'));
const pri = JSON.parse(fs.readFileSync(path.join(AQUI, 'prioridades.json'), 'utf8'));
const f2 = x => x.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const f1 = x => x.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const L = [];
L.push('# Relatório dos guias · 1ª fase do Exame de Ordem (FGV)', '');
L.push('Gerado por `analise/gerar-relatorio.js`. Não edite à mão.', '');
L.push('**Fontes:** prova do 47º Exame (caderno Tipo 1 e gabarito definitivo); 20 guias de questões por assunto da FGV no Exame de Ordem (OAB 2027 · 48º Exame), um por disciplina; edital de abertura do 48º Exame (21/09/2026) e edital complementar (12/11/2026).', '');
L.push('**Método:** questões esperadas por prova de cada tópico = questões da disciplina na prova × (questões do tópico nos guias ÷ questões da disciplina nos guias). ' +
  `P = ${f2(pri.limites.P)} questão por prova ou mais (e o tópico mais cobrado de cada disciplina); A = de ${f2(pri.limites.A)} a ${f2(pri.limites.P)}. Tópicos "Sem classificação" dos guias ficam fora.`, '');
L.push('> O edital não informa quantas questões há em cada disciplina. A distribuição vem da **prova do 47º Exame** (06/09/2026), classificada questão a questão em `analise/prova-47.json`. Se uma prova mais nova mudar a distribuição, ajuste `analise/disciplinas.json`.', '');

L.push('## 1. Resumo', '');
L.push(`- ${pri.totais.folhas} tópicos finais nos guias (${cfg.disciplinas.reduce((a, d) => a + d.linhas.length, 0)} linhas no Edital Verticalizado).`);
L.push(`- **${pri.totais.P} tópicos P** somam ${f1(pri.totais.esperadoP)} questões por prova (${Math.round(pri.totais.esperadoP / 80 * 100)}% da objetiva).`);
L.push(`- **${pri.totais.A} tópicos A** somam mais ${f1(pri.totais.esperadoA)} questões (${Math.round(pri.totais.esperadoA / 80 * 100)}%).`);
L.push(`- P + A = ${pri.totais.P + pri.totais.A} tópicos e ${f1(pri.totais.esperadoP + pri.totais.esperadoA)} questões esperadas: mais que os 40 pontos da aprovação.`, '');

L.push('## 2. Distribuição da prova (47º Exame) e prioridades por disciplina', '');
L.push('| Disciplina | Questões (47º) | Questões nos guias | Tópicos finais | P | A |', '|---|---:|---:|---:|---:|---:|');
for (const d of cfg.disciplinas) {
  const r = pri.disciplinas.find(x => x.id === d.id);
  L.push(`| ${d.nome} | ${d.questoes} | ${mapa[d.id].totalGuia} | ${r.folhas} | ${r.P} | ${r.A} |`);
}
L.push('');

L.push('## 3. Tópicos P de cada disciplina', '');
for (const d of cfg.disciplinas) {
  const linhas = mapa[d.id].linhas, folhas = linhas.filter(l => l.folha), soma = folhas.reduce((a, l) => a + l.q, 0);
  const ps = folhas.filter(l => cfg.plano.itens[d.id][l.num] === 'P').map(l => ({ ...l, e: d.questoes * l.q / soma })).sort((a, b) => b.e - a.e);
  L.push(`### ${d.nome} (${d.questoes} questões)`, '');
  L.push('| Tópico | Questões nos guias | Esperado por prova |', '|---|---:|---:|');
  for (const l of ps) L.push(`| ${l.num} ${l.texto} | ${l.q} | ${f2(l.e)} |`);
  L.push('');
}

L.push('## 4. Grandes temas (incidência)', '');
L.push('Temas de nível 1 com 0,2 questão por prova ou mais. P = 0,5 ou mais.', '');
L.push('| Disciplina | Tema | Questões nos guias | Esperado por prova | Faixa |', '|---|---|---:|---:|:-:|');
for (const u of cfg.incidencia.unidades) L.push(`| ${cfg.disciplinas.find(d => d.id === u.disc).curto} | ${u.unidade} | ${u.questoes} | ${f2(u.esperado)} | ${u.faixa} |`);
L.push('');

fs.writeFileSync(path.join(AQUI, 'RELATORIO-GUIAS.md'), L.join('\n'));
console.log('analise/RELATORIO-GUIAS.md gerado.');
