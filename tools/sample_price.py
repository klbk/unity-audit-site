#!/usr/bin/env python3
"""Sample pages must not carry the audit price: it lives on the home page only.
Run after every rebuild of a sample page (idempotent): python3 tools/sample_price.py"""
import glob,re
PAIRS=[
 (r"Audit price: \$\d+\. Order fixes","Audit price: see the home page. Order fixes"),
 (r"Ціна аудиту: \$\d+\. Замовите","Ціна аудиту: на головній сторінці. Замовите"),
 (r"Audit from \$\d+, report within","Audit: report within"),
 (r"Аудит від \$\d+, звіт за","Аудит: звіт за"),
]
n=0
for f in sorted(glob.glob('*.html')):
    if f in ('index.html','about.html','brief.html','contract.html','method.html','onepager.html'): continue
    h=open(f,encoding='utf8').read();o=h
    for a,b in PAIRS: h=re.sub(a,b,h)
    if h!=o: open(f,'w',encoding='utf8').write(h);n+=1;print('updated',f)
print(n,'pages')
