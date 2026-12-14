// Run from the practice worktree. Read the completed scan without changing it.
import {readFileSync,writeFileSync,existsSync,copyFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {join,basename} from 'node:path'
import {createHash} from 'node:crypto'
const read=file=>readFileSync(file,'utf8')
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim()
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const digest=file=>createHash('sha256').update(readFileSync(file)).digest('hex')
const revision=git('rev-parse','HEAD')
if(git('rev-parse','HEAD:receipt-demo')!=='06dd342aeb5788d668177514ae170fb914433ded') throw Error('Use the original training worktree.')
const original='receipt-demo/index.html'
if(!existsSync('Before.html')) {
  if(git('hash-object',original)!==git('rev-parse','HEAD:'+original)) throw Error('Expected the original training page.')
  copyFileSync(original,'Before.html')
}
if(git('hash-object','--path='+original,'Before.html')!==git('rev-parse','HEAD:'+original)) throw Error('Baseline changed.')
let count=null,model='',id='',date=''
const scanDir=process.argv[2]
if(scanDir){
  const s=JSON.parse(read(join(scanDir,'scan-manifest.json'))).scan
  const f=JSON.parse(read(join(scanDir,'findings.json')))
  if(s.status!=='completed'||s.target.revision!==revision||s.target.displayName!==basename(process.cwd())||s.id!==f.scanId||!Array.isArray(f.findings))
    throw Error('Select the completed scan for this exact worktree and revision.')
  count=f.findings.length
  id=s.id
  date=s.completedAt.slice(0,10)
  model=read(join(scanDir,'threatmodel.md'))
}
const after=existsSync('After.html')&&digest('After.html')===digest(original)&&digest('After.html')!==digest('Before.html')
const proof=existsSync('browser-check.json')?JSON.parse(read('browser-check.json')):{}
const verified=after&&proof.Before===digest('Before.html')&&proof.After===digest('After.html')
const cases=[
  {name:'Product reviews',ref:'CWE-79',icon:'M4 5h24v17H14l-7 5v-5H4z M9 11h14 M9 16h8',tag:'Sandboxed script',impact:'In a shared store, an unsafe review could change what another shopper sees. This example runs in a private practice frame.',
   before:['Review submitted','HTML in sandbox','Browser alert'],after:['Same review','Plain text','No alert'],
   fix:'Display reviews as text. Remove the script frame and the alert relay from the customer page.',
   check:'One alert before. The same greeting appeared as text after, including after reset. An ordinary review still posted.',
   source:'lab.ts',lines:[25,27,40,52],match:/lab\.ts|review scripts/i},
  {name:'Order tracking',ref:'CWE-89',icon:'M3 9l13-6 13 6v14l-13 6-13-6z M3 9l13 6 13-6 M16 15v14 M10 6l13 6',tag:'SQL simulation',impact:'A real disclosure could reveal other shoppers’ addresses. Here a presenter button selects fictional orders. No database runs.',
   before:['Presenter replay','Sample records','3 orders shown'],after:['Order number','One local order','Maya only'],
   fix:'Remove the extra records and the replay. A real service would also enforce ownership and use parameterized queries on the server.',
   check:'The replay showed three orders before. Afterward another order number returned nothing. Maya could still see JS-1042.',
   source:'tracking.ts',lines:[9,12,13],match:/tracking\.ts|order lookup/i},
  {name:'Customer receipts',ref:'CWE-200',icon:'M7 3h18v26l-5-3-4 3-4-3-5 3z M12 10h8 M12 15h8 M12 20h5',tag:'Historical example',impact:'An internal shipping decision could reach a customer. The original Before screen deliberately copied the staff note.',
   before:['Staff order','Copy all fields','Note visible'],after:['Same order','Public fields','Only receipt details'],
   fix:'Use the existing approved-field generator for every customer receipt. Leave the historical example in the original file.',
   check:'The original showed the staff note. The rebuilt receipt showed $48.00 without the note.',
   source:'training.ts',lines:[4,5],match:/training\.ts|receipt privacy/i}
]
function excerpt(file,lines){
  const path='receipt-demo/src/'+file
  const body=git('show','HEAD:'+path).split('\n')
  return '<small>'+esc(path)+'</small><pre>'+lines.map(n=>esc(n+'   '+body[n-1])).join('\n')+'</pre>'
}
function route(nodes,cls){
  return '<div class="flow '+cls+'">'+nodes.map(n=>'<span>'+esc(n)+'</span>').join('<i aria-hidden="true">→</i>')+'</div>'
}
const cards=cases.map((c,i)=>{
  const quote=model.split('\n').find(line=>c.match.test(line))
  return `<article><div class="top"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2"><path d="${c.icon}"/></svg><small>0${i+1}　/　${c.ref}</small></div>
  <h2>${c.name}</h2><b>${c.tag}</b><p class="impact">${c.impact}</p>
  <label>Before</label>${route(c.before,'red')}
  <label>${after?'Rebuilt':'Recommended'}</label>${route(c.after,'green')}
  <details><summary>Evidence &amp; recommendation</summary><p>${c.fix}</p>
  <b>${quote?'Documented in scan review':'Separate source review'}</b>
  ${quote?'<blockquote>'+esc(quote)+'</blockquote>':''}
  ${excerpt(c.source,c.lines)}${i===2?excerpt('receipt.ts',[4,5]):''}
  </details></article>`
}).join('')
const page=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'">
<title>Juniper Supply · Security walkthrough</title>
<style>
*{box-sizing:border-box}body{background:#f6f5ef;color:#19392e;margin:0;font:16px/1.44 system-ui}
header{background:#143c32;color:white;padding:17px 0}main,header div{width:min(1200px,94%);margin:auto}
header div,.top,.hero,.buttons,.flow{display:flex;align-items:center;gap:12px}header div,.hero{justify-content:space-between;flex-wrap:wrap}
header strong{font:24px Georgia}small,label{font:650 12px system-ui;letter-spacing:1px;text-transform:uppercase}
.hero{padding:22px 0 16px}h1,h2,p{margin:0}h1{font:normal clamp(32px,3.4vw,48px) Georgia;letter-spacing:-1px}
h2{font:28px Georgia;margin:9px 0 3px}p{color:#43584f;margin:10px 0}a{color:inherit}
.buttons{flex-wrap:wrap}.buttons a{background:white;padding:12px 17px;border-radius:7px;border:1px solid #bfcac4;font-weight:600;text-decoration:none}.buttons a:last-child{background:#18563f;color:#fff}
.flow{gap:6px}.flow span{flex:1;text-align:center;padding:11px 3px;font-size:14px;font-weight:600;border-radius:6px}
.flow i{font:19px system-ui;color:#71877d}.path{background:#e4ebe3;padding:5px 8px;border-radius:9px;margin-bottom:20px}.path span{font-size:16px}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;align-items:start}
article{padding:19px;background:white;border:1px solid #d9dfd7;border-radius:13px;min-width:0}
.top{justify-content:space-between;color:#426d59}.impact{min-height:100px;font-size:15px}
label{display:block;margin:12px 0 6px}.red span{background:#fbeae4;color:#843826}.green span{background:#e0f1e5;color:#125136}
article .flow span{min-height:62px;display:grid;place-items:center;font-size:13px}
summary{cursor:pointer;color:#18563f;font-weight:650;padding:14px 0 0}blockquote,pre{font-size:13px;margin:9px 0;padding:10px;background:#f3f5f0;overflow-wrap:anywhere;white-space:pre-wrap}
.proof{margin-top:22px;border-top:1px solid #c2cec4;padding-top:12px}.proof p{margin:6px 0}.proof strong{color:#125136}
footer{margin:24px 0;color:#54665e;font-size:13px;overflow-wrap:anywhere}
@media(max-width:940px){.cards{grid-template-columns:1fr}.impact{min-height:0}.path{flex-wrap:wrap}.path span{font-size:13px}}
@media(min-width:941px) and (max-height:820px){
header{padding:10px 0}.hero{padding:12px 0 6px}h1{font-size:36px}.path{margin-bottom:12px}.path span{padding:7px 2px}
article{padding:15px}.impact{min-height:85px;margin:6px 0}article .flow span{min-height:52px;padding:5px 2px}
.proof{margin-top:13px;padding-top:4px}.proof h2{font-size:22px}summary{padding-top:9px}}
</style>
<header><div><strong>Juniper Supply</strong><small>Presenter briefing · Local training exercise</small></div></header>
<main><div class="hero"><div><h1>From review to retest</h1>
<p>Codex Security · ${count===null?'No completed scan supplied':esc(count)+' official findings · '+esc(date)}　 |　 3 teaching examples</p></div>
<div class="buttons"><a href="./Before.html" target="_blank" rel="noopener">Open original ↗</a>${after?'<a href="./After.html" target="_blank" rel="noopener">Open rebuilt store ↗</a>':''}</div></div>
${route(['1　Try the store','2　Review evidence','3　Rebuild','4　Repeat the test'],'path')}
<section class="cards">${cards}</section>
<section class="proof"><h2>${verified?'✓ Offline Chromium checks passed':after?'Rebuilt · Browser checks pending':'Recommended changes · Awaiting rebuild'}</h2>
${verified?cases.map(c=>'<p><strong>'+c.name+'</strong>　'+c.check+'</p>').join(''):'<p>Compare the original and rebuilt pages with the same inputs. Open each evidence panel for source references.</p>'}
</section><footer>Independent presenter summary · Teaching categories are separate from official findings. These checks cover a local simulation only. No production security certification.<br>Revision ${esc(revision.slice(0,10))}　 ${id?'Scan '+esc(id):''}</footer></main></html>`
writeFileSync('Assessment.html',page)
console.log({count,after,verified})
