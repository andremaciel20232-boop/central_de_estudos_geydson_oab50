# Plano tático · 1ª fase do 50º Exame de Ordem (FGV)

Plano de execução feito a partir do **edital do 48º Exame** (abertura em 21/09/2026 e complementar em 12/11/2026), da **prova do 47º Exame** (06/09/2026), classificada questão a questão, e dos **20 guias de questões da FGV por assunto**, um por disciplina. Os números e o método estão em `analise/RELATORIO-GUIAS.md`. No Painel, o cartão **Plano tático** mostra a fase do dia. O resto do ambiente (Edital, Montar ciclo, Simulados e Caderno de Erros) segue as mesmas prioridades.

> **Premissas:**
> - O 50º Exame repete as regras do 48º.
> - A data é provisória: **28/11/2027**. O cliente informou que a prova deve ser no fim de 2027.
> - O edital não informa quantas questões cada disciplina tem. A distribuição vem da **prova do 47º Exame** (`analise/prova-47.json`).
>
> Quando o edital do 50º sair, troque a data no Painel. Se a distribuição mudar, ajuste `analise/disciplinas.json` e gere tudo de novo (seção 7).

## 1. O que a 1ª fase cobra

| Regra | Valor | Edital (48º) |
|---|---|---|
| Questões | 80, de múltipla escolha (A a D), 1 ponto cada | 3.4.1 e 3.4.1.4 |
| Aprovação | **40 pontos** (50%) | 4.1.3 |
| Desconto por erro | não há | 4.1.2 |
| Duração | 5 horas (das 13h às 18h, horário de Brasília) | 3.1.1 |
| Conteúdo mínimo | 15% (12 questões) de Estatuto, Regulamento Geral, Código de Ética, Direitos Humanos e Filosofia do Direito | 3.4.1.1 |
| Jurisprudência | a resposta pode exigir a jurisprudência pacificada dos Tribunais Superiores | 3.4.1.2 |

**Distribuição das questões (prova do 47º Exame):**

| Questões | Disciplinas |
|---:|---|
| 8 | Ética Profissional |
| 6 | Constitucional, Civil, Processo Civil, Penal, Processo Penal |
| 5 | Tributário, Administrativo, Trabalho, Processo do Trabalho |
| 4 | Empresarial |
| 2 | Filosofia, Direitos Humanos, Eleitoral, Internacional, Financeiro, Ambiental, ECA, Consumidor, Previdenciário |

## 2. Onde estão os pontos

Cada tópico final dos guias tem um valor de **questões esperadas por prova**: as questões da disciplina multiplicadas pela fatia do tópico nos guias.

| Prioridade | Tópicos | Questões esperadas por prova | Parte da prova |
|---|---:|---:|---:|
| **P** | 73 | 25,9 | 32% |
| **A** | 142 | 19,1 | 24% |
| P + A | **215** | **45,0** | 56% |

Os demais 1.021 tópicos finais somam cerca de 35 questões, espalhadas em temas raros. Por isso a ordem é P primeiro, depois A, e o resto só com questões. No ambiente, os tópicos P têm estrela e peso alto; os A têm estrela e peso médio.

**Os tópicos de maior retorno:**
- **Estatuto e Código de Ética:** direitos dos advogados, infrações e sanções, atividade da advocacia, honorários, incompatibilidades, sociedade de advogados e inscrição. São 8 questões de lei seca, e é a disciplina com melhor retorno por hora de estudo.
- **Filosofia do Direito:** Direito, moral e justiça; hermenêutica; juspositivismo e jusnaturalismo.
- **Grandes disciplinas:** direitos fundamentais (art. 5º da CF), cumprimento de sentença e recursos no CPC, ação penal e procedimento do júri no CPP, responsabilidade e crédito tributário, recursos trabalhistas e extinção do contrato de trabalho.

A lista completa por disciplina está em `analise/RELATORIO-GUIAS.md`, seção 3.

## 3. Fases (contadas para trás a partir da data da prova)

| Fase | Dias antes da prova | Foco |
|---|---|---|
| 1 · Ética e as grandes disciplinas | 365 a 241 | Ética inteira e os tópicos P de Constitucional, Civil, Processo Civil, Penal e Processo Penal |
| 2 · Cobertura de todas as disciplinas | 240 a 121 | Fechar os P de todas as disciplinas e começar os A. Disciplinas de 2 questões: só os P |
| 3 · Segunda passada com questões | 120 a 46 | P e A só com questões e revisões agendadas. Simulado a cada 15 dias |
| 4 · Simulados e correção | 45 a 8 | Um simulado completo por semana, no horário da prova |
| 5 · Revisão final | 7 a 0 | Caderno de Erros, Estatuto e Código de Ética, tópicos P. Nada de conteúdo novo |

As tarefas de cada fase aparecem no cartão do Painel. As datas mudam sozinhas quando a data da prova muda.

## 4. Rotina semanal

| Dia | Foco |
|---|---|
| Segunda | Disciplina grande da fase: teoria do tópico P + 20 questões |
| Terça | Ética Profissional (lei seca + questões) e Filosofia ou Direitos Humanos |
| Quarta | Disciplina grande da fase: teoria + questões. Revisões agendadas |
| Quinta | Disciplinas de 5 questões (Tributário, Administrativo, Trabalho, Processo do Trabalho) |
| Sexta | Disciplinas de 2 questões, um tópico P de cada vez |
| Sábado | Questões mistas ou simulado (Fases 3 e 4) e Caderno de Erros |
| Domingo | Descanso. Nas Fases 3 e 4, simulado no horário da prova |

Horas sugeridas no Montar ciclo: 3 h de segunda a sexta e 4 h no sábado (pode mudar no próprio ciclo).

## 5. Regras de prova

1. **Sem desconto por erro: nunca deixe questão em branco.** Elimine alternativas e marque a mais provável.
2. A aprovação é com 40 pontos. **Mire 50 nos simulados**, para ter folga.
3. São cerca de 3min45 por questão. Reserve 20 minutos para passar o gabarito para a folha de respostas.
4. **Ética precisa render 6 ou mais de 8.** Com Filosofia e Direitos Humanos, são ao menos 12 questões de alto retorno.
5. A FGV cobra lei seca e jurisprudência pacificada. Leia o artigo de cada tópico e revise as súmulas e teses dos tópicos "Jurisprudência dos Tribunais Superiores" de cada disciplina.

## 6. Metas e simulados

- O simulado registra só **acertos** por disciplina, porque não há desconto.
- **Meta da semana** = média dos acertos das 3 últimas semanas de simulados, sem acréscimo (igual às outras centrais).
- O alerta de eliminação compara a projeção com os **40 pontos**. Não há mínimo por disciplina.

## 7. Como atualizar

1. **Data da prova:** troque no Painel. O selo "provisória" some.
2. **Distribuição das questões:** edite `analise/disciplinas.json` (campo `q`). Depois rode:
   ```
   node analise/gerar-edital.js
   node analise/gerar-relatorio.js
   npm test
   ```
3. **Regras e textos do plano** (fases, regras, frases, imagens): edite `analise/edital-base.js` e rode `node analise/gerar-edital.js`. O arquivo `editais/oab-50.js` é gerado e não deve ser editado à mão.
4. **Guias novos:** extraia o texto com `pdftotext -layout` para `guia-<Nome>.txt` e rode `python3 -I analise/mapear-guias.py analise/disciplinas.json <pasta> analise/mapeado.json`. Depois rode os passos do item 2.

## 8. Depois da 1ª fase

A 2ª fase (prova prático-profissional) costuma vir cerca de 7 semanas depois. Ela tem uma peça (5 pontos) e 4 questões discursivas (1,25 ponto cada), e a aprovação é com 6,0. A área é escolhida na inscrição, entre Administrativo, Civil, Constitucional, Empresarial, Penal, Trabalho e Tributário (Anexo II do edital).

**A peça errada zera a nota da peça** (item 4.2.6.1). Esta central cobre a 1ª fase. A 2ª fase pode ganhar uma central própria quando a área estiver escolhida.
