from pathlib import Path
import mistune
from weasyprint import HTML, CSS
from html import escape
root=Path(__file__).resolve().parent.parent
sections=[
 ('Project requirements and Agile plan','docs/REQUIREMENTS.md'),
 ('Content, privacy and ethics','docs/PRIVACY_ETHICS.md'),
 ('Architecture and UML','docs/DESIGN.md'),
 ('Agentic review notes','docs/REVIEW.md'),
 ('Test plan and traceability','docs/TEST_PLAN.md'),
 ('Local test results','tests/TEST_RESULTS.md'),
 ('Deployment instructions','docs/DEPLOY.md'),
 ('Submission checklist','docs/SUBMISSION.md'),
]
md=mistune.create_markdown(plugins=['table','strikethrough'])
page=["""<!doctype html><html lang='en'><head><meta charset='utf-8'><title>TSIS 01 — Engineering Dossier</title></head><body>
<section class='cover'><span class='masthead'>KBTU / SOFTWARE ENGINEERING / 2026</span><div class='bigmark'>L<span>.</span></div><h1>Engineering<br><em>dossier.</em></h1><p class='subtitle'>Personal Portfolio — Requirements, Design, Testing, Privacy and Deployment</p><div class='covermeta'><b>LEV BELOUSSOV</b><span>TSIS #01 · DRAFT / PRE-DEPLOYMENT</span><span>27 NOVEMBER 2026</span></div><p class='covernotice'>Prepared from the visible teacher slides. Live hosting, database checks and complete six-exchange AI evidence remain pending.</p></section>
<section class='contents'><h2>Contents</h2><ol>"""]
for title,_ in sections:page.append(f'<li>{escape(title)}</li>')
page.append('</ol></section>')
for title,path in sections:
 content=(root/path).read_text()
 # Strip first document H1 to avoid repetition of section heading.
 if content.startswith('# '):content=content.split('\n',1)[1]
 html=md(content)
 page.append(f'<section class="chapter"><div class="chapter-label">TSIS #01 · LEV BELOUSSOV</div><h1>{escape(title)}</h1>{html}</section>')
page.append('</body></html>')
markup=''.join(page)
css='''@page {size:A4;margin:16mm 16mm 18mm;@bottom-left{content:"LEV BELOUSSOV • SOFTWARE ENGINEERING";font:8px "Noto Sans", sans-serif;color:#7e8980} @bottom-right{content:counter(page);font:9px "Noto Sans", sans-serif;color:#53655a}} *{box-sizing:border-box}body{font-family:"Noto Sans",Arial,sans-serif;font-size:10px;line-height:1.6;color:#25332b}h1,h2,h3,h4{font-family:"Noto Sans",sans-serif;color:#1e3229;page-break-after:avoid;line-height:1.25}h1{font-size:25px;margin:0 0 18px;letter-spacing:-.04em}h2{font-size:16px;margin:25px 0 9px;border-top:1px solid #d0d9cd;padding-top:12px}h3{font-size:12px;margin:18px 0 7px}h4{font-size:10px}p{margin:8px 0}li{margin:3px 0}ul,ol{padding-left:20px}table{border-collapse:collapse;width:100%;font-size:8px;line-height:1.4;margin:10px 0 16px;table-layout:auto}thead{background:#e5ece2}th,td{padding:7px 7px;border:1px solid #cad4c7;overflow-wrap:anywhere;vertical-align:top}th{text-align:left;font-weight:700;color:#26402d}tr:nth-child(even){background:#f9faf8}code,pre{font-family:"DejaVu Sans Mono",monospace;font-size:7.2px;color:#384f42}pre{background:#eff3eb;border:1px solid #d6dfd3;padding:10px;white-space:pre-wrap;overflow-wrap:anywhere;page-break-inside:avoid}code{background:#eff3eb;padding:1px 3px}pre code{padding:0}blockquote{background:#eaf0e6;border-left:3px solid #e2754c;margin:10px 0;padding:8px 13px}a{color:#365d51;overflow-wrap:anywhere}.chapter{page-break-before:always}.chapter-label{font-size:8px;letter-spacing:.1em;color:#db744f;margin-bottom:10px}.cover{height:240mm;display:flex;flex-direction:column;justify-content:center;page-break-after:always;position:relative}.masthead{font-size:10px;color:#6b7f6b;letter-spacing:.13em}.bigmark{font-size:94px;font-weight:900;letter-spacing:-.1em;color:#263b2b;margin:29px 0 18px}.bigmark span,.cover h1 em{color:#e3704b;font-style:normal}.cover h1{font-size:63px;line-height:1.02;letter-spacing:-.07em;margin-bottom:25px}.subtitle{font-size:16px;color:#536559;max-width:450px}.covermeta{border-top:1px solid #b9c8b6;margin-top:55px;padding-top:20px;display:flex;flex-direction:column;gap:9px;font-size:10px;color:#56685d;letter-spacing:.035em}.covermeta b{color:#203c2b}.covernotice{font-size:10px;color:#798b80;margin-top:30px}.contents{page-break-after:always;padding-top:42px}.contents h2{font-size:28px;border:0}.contents ol{font-size:13px;line-height:2.3;padding-left:32px}@media print {tr,th,td {page-break-inside:avoid}}'''
out=root.parent/'TSIS01_Engineering_Dossier.pdf'
HTML(string=markup,base_url=str(root)).write_pdf(str(out),stylesheets=[CSS(string=css)])
print('PDF:',out,'bytes',out.stat().st_size)
