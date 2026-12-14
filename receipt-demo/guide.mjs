import {readFileSync,writeFileSync} from 'node:fs'
const lines=readFileSync('PRESENT.md','utf8').trim().split('\n')
const inline = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g,'<a href="$2">$1</a>')
let table=false
let page=`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Juniper Supply · Presenter notes</title>
<style>
body{margin:3% auto;padding:0 4%;max-width:1100px;background:#fafaf6;color:#18342a;font:17px/1.55 system-ui}
a,strong,h2{color:#125c41}h1{letter-spacing:-1px}h2{margin-top:1.5em}
table{border-collapse:collapse;background:white}
td,th{padding:13px;text-align:left;vertical-align:top;border-bottom:1px solid #d4dfd8}
td:first-child{white-space:nowrap;font-weight:bold}td:nth-child(3){width:50%}
th{background:#13553d;color:white}tr{break-inside:avoid}
@media(max-width:760px){td{display:block;border:none}td:nth-child(3){width:auto}th{display:none}tr{border:1px solid #ddd}}
</style><body>`
for (const line of lines){
  if(line.startsWith('|---')) continue
  if(line.startsWith('|')){
    const tag=table?'td':'th'
    if(!table)page+='<table>'
    table=true
    page+='<tr>'+line.slice(1,-1).split('|').map(cell=>'<'+tag+'>'+inline(cell.trim())+'</'+tag+'>').join('')+'</tr>'
    continue
  }
  if(table){page+='</table>';table=false}
  if(!line)continue
  const tag=line.startsWith('## ')?'h2':line.startsWith('# ')?'h1':'p'
  page+='<'+tag+'>'+inline(line.replace(/^([#]+|-) /,''))+'</'+tag+'>\n'
}
writeFileSync('PRESENT.html',page+'</body></html>')
