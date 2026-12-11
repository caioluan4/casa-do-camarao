#!/usr/bin/env python3
"""Gera o que o WhatsApp usa para mostrar a prévia (foto + título) de um link de receita.

Rode depois de cadastrar ou mudar receitas em receitas.js:

    python3 receitas/gerar-compartilhamento.py

Precisa de Python 3 com Pillow (pip install pillow) e do Node (para ler receitas.js).

Para cada receita cria:
  - receitas/<id>/index.html   página curtinha com as tags de prévia, que leva para /receitas/#<id>
  - receitas/midia/<id>-previa.jpg   imagem 1200 x 630 da prévia
E também receitas/midia/previa.jpg, a prévia da página geral de receitas.
Pastas de receitas que saíram de receitas.js são apagadas.
"""
import html
import json
import os
import shutil
import subprocess

from PIL import Image, ImageDraw, ImageFont, ImageOps

SITE = 'https://casadocamaraoam1.com.br'
AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
MARCA = '<!-- gerado por gerar-compartilhamento.py -->'
RESERVADAS = {'icones', 'midia'}

CREME = (251, 246, 238)
VERMELHO = (199, 9, 43)
VERDE = (13, 59, 69)
FONTE_TITULO = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
FONTE_TEXTO = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'


def ler_receitas():
    codigo = ("global.window={};require(process.argv[1]);"
              "process.stdout.write(JSON.stringify(window.RECEITAS))")
    saida = subprocess.check_output(['node', '-e', codigo, os.path.join(AQUI, 'receitas.js')])
    return json.loads(saida)


def fonte(caminho, tamanho):
    try:
        return ImageFont.truetype(caminho, tamanho)
    except OSError:
        return ImageFont.load_default()


def quebrar(draw, texto, f, largura):
    linhas, atual = [], ''
    for palavra in texto.split():
        teste = (atual + ' ' + palavra).strip()
        if draw.textlength(teste, font=f) <= largura or not atual:
            atual = teste
        else:
            linhas.append(atual)
            atual = palavra
    linhas.append(atual)
    return linhas


def gerar_imagem(foto, titulo, destino):
    W, H, FAIXA = 1200, 630, 210
    img = Image.new('RGB', (W, H), CREME)
    prato = ImageOps.fit(Image.open(foto).convert('RGB'), (W, H - FAIXA), Image.LANCZOS)
    img.paste(prato, (0, 0))
    d = ImageDraw.Draw(img)
    d.rectangle((0, H - FAIXA, W, H - FAIXA + 6), fill=VERMELHO)

    logo = Image.open(os.path.join(RAIZ, 'images', 'links', 'logo.png')).convert('RGBA').resize((150, 150), Image.LANCZOS)
    img.paste(logo, (40, H - FAIXA + 32), logo)

    x, largura = 220, W - 220 - 40
    for tamanho in (54, 48, 42, 36, 32):
        f = fonte(FONTE_TITULO, tamanho)
        linhas = quebrar(d, titulo, f, largura)
        if len(linhas) <= 2:
            break
    linhas = linhas[:2]
    alto = tamanho + 8
    kicker = fonte(FONTE_TEXTO, 22)
    bloco = 22 + 14 + alto * len(linhas)
    y = H - FAIXA + 6 + (FAIXA - 6 - bloco) // 2
    d.text((x, y), 'RECEITAS · CASA DO CAMARÃO', font=kicker, fill=VERMELHO)
    y += 22 + 14
    for linha in linhas:
        d.text((x, y), linha, font=f, fill=VERDE)
        y += alto
    img.save(destino, quality=85, optimize=True)


def pagina(r):
    titulo = html.escape(r['titulo'])
    descricao = html.escape(r.get('descricao') or 'Ingredientes e modo de preparo. Receita da Casa do Camarão.')
    destino = '../?de=link#' + r['id']
    return f"""<!DOCTYPE html>
{MARCA}
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo} — Receitas — Casa do Camarão</title>
<meta name="robots" content="noindex, nofollow">
<meta name="description" content="{descricao}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Casa do Camarão">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="{titulo}">
<meta property="og:description" content="{descricao}">
<meta property="og:url" content="{SITE}/receitas/{r['id']}/">
<meta property="og:image" content="{SITE}/receitas/midia/{r['id']}-previa.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{titulo}">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0; url={destino}">
<script>location.replace('{destino}');</script>
</head>
<body style="background:#1c1c1c;color:#f2f2f0;font-family:sans-serif;padding:24px">
<p><a href="{destino}" style="color:#fff">Abrir a receita {titulo}</a></p>
</body>
</html>
"""


def main():
    receitas = ler_receitas()
    ids = set()
    for r in receitas:
        rid = r['id']
        if rid in RESERVADAS:
            raise SystemExit(f'O id "{rid}" não pode ser usado (é nome de pasta).')
        ids.add(rid)
        foto = os.path.join(AQUI, r['foto']) if r.get('foto') else None
        if foto and os.path.exists(foto):
            gerar_imagem(foto, r['titulo'], os.path.join(AQUI, 'midia', rid + '-previa.jpg'))
        else:
            print(f'Aviso: "{rid}" sem foto, a prévia vai sem imagem própria.')
        os.makedirs(os.path.join(AQUI, rid), exist_ok=True)
        with open(os.path.join(AQUI, rid, 'index.html'), 'w', encoding='utf-8') as arq:
            arq.write(pagina(r))

    # Pastas de receitas que não existem mais
    for nome in os.listdir(AQUI):
        caminho = os.path.join(AQUI, nome, 'index.html')
        if nome not in ids and os.path.isfile(caminho):
            with open(caminho, encoding='utf-8') as arq:
                if MARCA in arq.read():
                    shutil.rmtree(os.path.join(AQUI, nome))
                    previa = os.path.join(AQUI, 'midia', nome + '-previa.jpg')
                    if os.path.exists(previa):
                        os.remove(previa)
                    print('Removida:', nome)

    # Prévia da página geral
    capa = next((r for r in receitas if r.get('foto')), None)
    if capa:
        gerar_imagem(os.path.join(AQUI, capa['foto']), 'Receitas de frutos do mar para fazer em casa', os.path.join(AQUI, 'midia', 'previa.jpg'))
    print(f'{len(ids)} receitas prontas para compartilhar.')


if __name__ == '__main__':
    main()
