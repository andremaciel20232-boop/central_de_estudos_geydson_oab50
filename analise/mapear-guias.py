"""Lê os guias TEC (texto extraído com pdftotext -layout) e gera mapeado.json:
por disciplina, a árvore de tópicos renumerada (a raiz única da disciplina é removida) com o nº de questões FGV/OAB de cada tópico.
Uso: python3 -I mapear-guias.py <disciplinas.json> <pasta-dos-guias> <saida.json>"""
import re, sys, json

def ler(arq):
    L = [l.strip() for l in open(arq, encoding='utf-8')]
    itens = []; i = 0
    while i < len(L):
        m = re.match(r'^(\d+(?:\.\d+)*)\.\s+(.+)$', L[i])
        if m:
            num, txt = m.group(1), m.group(2); j = i + 1
            while j < len(L) and not re.match(r'^(\d+|uma) quest', L[j]) and not re.match(r'^\d+(?:\.\d+)*\.\s', L[j]) and j < i + 4:
                if L[j]: txt += ' ' + L[j]
                j += 1
            q = None
            if j < len(L):
                mq = re.match(r'^(\d+|uma) quest', L[j])
                if mq: q = 1 if mq.group(1) == 'uma' else int(mq.group(1)); j += 1
            if q is not None: itens.append({'num': num, 'texto': re.sub(r'\s+', ' ', txt).strip(), 'q': q})
            i = j
        else: i += 1
    return itens

def arvore(itens):
    raiz = {'num': '', 'filhos': []}; pilha = [raiz]
    for it in itens:
        no = dict(it, filhos=[])
        while pilha[-1] is not raiz and not it['num'].startswith(pilha[-1]['num'] + '.'): pilha.pop()
        pilha[-1]['filhos'].append(no); pilha.append(no)
    return raiz['filhos']

SEM = re.compile(r'^sem classifica', re.I)

def limpar(nos):
    out = []
    for n in nos:
        if SEM.match(n['texto']): continue
        n['filhos'] = limpar(n['filhos'])
        out.append(n)
    return out

def renumerar(nos, prefixo, nivel, linhas):
    for k, n in enumerate(nos, 1):
        num = f'{prefixo}{k}'
        folha = not n['filhos']
        linhas.append({'num': num, 'nivel': nivel, 'texto': n['texto'], 'q': n['q'], 'folha': folha, 'guia': n['num']})
        renumerar(n['filhos'], num + '.', nivel + 1, linhas)

def main(cfg, pasta, saida):
    out = {}
    for d in json.load(open(cfg, encoding='utf-8')):
        it = ler(f"{pasta}/guia-{d['guia']}.txt")
        raizes = limpar(arvore(it))
        total = sum(r['q'] for r in arvore(it))
        principal = max(raizes, key=lambda r: r['q'])
        tops = list(principal['filhos'] or [principal])
        while len(tops) == 1 and tops[0]['filhos']: tops = list(tops[0]['filhos'])   # invólucro único (ex.: "Legislação Profissional de Advocacia")
        tops += [r for r in raizes if r is not principal and r['q'] >= 2]   # raízes extras (ex.: Direito Digital, legislação especial)
        linhas = []; renumerar(tops, '', 1, linhas)
        out[d['id']] = {'totalGuia': total, 'raizes': [(r['texto'], r['q']) for r in raizes], 'linhas': linhas}
    json.dump(out, open(saida, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

main(*sys.argv[1:])
