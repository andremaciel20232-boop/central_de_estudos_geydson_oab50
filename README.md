# Central de Estudos OAB · 50º Exame de Ordem (1ª fase)

Central de estudos para a 1ª fase (prova objetiva) do 50º Exame de Ordem Unificado, banca FGV.

As regras vêm do edital do 48º Exame: abertura em 21/09/2026 e complementar em 12/11/2026. A distribuição das questões vem da prova do 47º Exame. O conteúdo de cada disciplina vem dos guias de questões da FGV por assunto.

- **Configuração do edital:** `editais/oab-50.js`.
  - Traz as 20 disciplinas com os tópicos dos guias, a prova de 80 questões e a aprovação com 40 pontos.
  - Também traz a data provisória, as frases e as imagens.
  - O arquivo é **gerado**: edite `analise/edital-base.js` ou `analise/disciplinas.json` e rode `node analise/gerar-edital.js`.
- **Edital ativo:** `editais/ativo.js`.
- **Como funciona:** o motor (`index.html`) lê tudo da configuração. Os dados de estudo ficam só no navegador. O guia completo está em `MODELO.md`.

## Plano tático e análise

- **`PLANO-TATICO.md`:** o plano de execução (fases, prioridades, rotina e regras de prova). No Painel, o cartão **Plano tático** mostra a fase do dia.
- **`analise/RELATORIO-GUIAS.md`:** distribuição da prova, tópicos P de cada disciplina e grandes temas.
- **Arquivos em `analise/`:**
  - `disciplinas.json`: questões por prova, cor e ícone de cada disciplina.
  - `mapear-guias.py`: lê os guias e gera `mapeado.json`.
  - `gerar-edital.js`: gera as prioridades P/A e o arquivo do edital.
  - `gerar-relatorio.js`: gera o relatório.

## Pendências (para confirmar)

1. **Questões por disciplina.** Vêm da prova do 47º Exame, classificada questão a questão (`analise/prova-47.json`): Ética 8; Constitucional, Civil, Processo Civil, Penal e Processo Penal 6; Tributário, Administrativo, Trabalho e Processo do Trabalho 5; Empresarial 4; as demais 2. Quando sair a prova do 48º, confira e ajuste `analise/disciplinas.json`.
2. **Data da prova.** A data provisória é 28/11/2027. Troque no Painel quando o edital do 50º sair.
3. **Mural de fotos.** O mural Minha Força & Inspiração está vazio. Para preenchê-lo, envie as fotos e preencha `imagens.mural` em `analise/edital-base.js`.
4. **2ª fase.** A área ainda não foi escolhida. Depois da escolha, a peça e as questões discursivas podem ganhar uma central própria.

## Aparência

- **Tema inicial:** claro, com vinho e branco e detalhes em azul. O tema escuro usa um vinho mais claro, para manter o contraste.
- **Onde ficam as cores:** `temaInicial` e `cores` em `analise/edital-base.js`.
- **Herói:** estátua da Justiça com o título do Exame.
- **Barra lateral:** estátua com a balança, com o logotipo da OAB por cima.
- **Contraste:** o véu das fotos foi ajustado até o texto passar no mínimo de 4,5:1 (`npm run test:layout -- --edital=oab-50`).

## Telas

- **Simulados** tem tela própria na barra lateral, no grupo Acompanhamento. No celular, fica no menu "Mais".
- A tela reúne o registro dos simulados, o gráfico de evolução e o "Depois do simulado".
- O alerta de eliminação continua no Painel.

## Como o ambiente conta os pontos

- **Sem desconto por erro:** o simulado registra só os acertos por disciplina.
- **Aprovação:** 40 de 80 pontos. O Painel avisa quando a projeção fica abaixo. Não há mínimo por disciplina.
- **Metas:** a meta da semana é a média dos acertos das 3 últimas semanas de simulados, sem acréscimo.

## Testes

```
npm install
npm test
npm run test:layout -- --edital=oab-50
```
