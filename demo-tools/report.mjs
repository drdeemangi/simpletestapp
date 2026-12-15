// Run from the practice worktree. Read the completed scan without changing it. See LIVE-DEMO.md for live progress.
import {renameSync,readFileSync,writeFileSync,existsSync,copyFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'
import {join,basename} from 'node:path'
import {createHash} from 'node:crypto'
const read=file=>readFileSync(file,'utf8')
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim()
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const digest=file=>createHash('sha256').update(readFileSync(file)).digest('hex')
const revision=git('rev-parse','HEAD')
if(git('rev-parse','HEAD:receipt-demo')!=='06dd342aeb5788d668177514ae170fb914433ded') throw Error('Use the original training worktree.')
const branch=git('branch','--show-current')
if(!/^demo-[a-zA-Z0-9-]+$/.test(branch)) throw Error('Expected a Juniper practice branch')
const target=basename(process.cwd())+' / '+branch+' / '+revision.slice(0,10)
const skill='$codex-security:security-scan'
const command=process.argv[2]
// Progress comes from the active Codex scan. Never infer it from an elapsed timer.
const ready=command==='--ready'
const live=command==='--live'
const stopped=command==='--stopped'
const phases={preflight:'Checking setup',threat_model:'Mapping what needs protection',discovery:'Reviewing source code',validation:'Checking the evidence',attack_path:'Checking who could be affected',reporting:'Preparing the official report'}
const liveFile=join(process.cwd(),'..','Juniper-'+branch+'-live.html')
let phase='',stamp='',reportURL='',activeId=''
if(live){
  const scan=JSON.parse(readFileSync(0,'utf8'))
  if(scan.mode!=='standard'||scan.targetPath!==process.cwd()||scan.targetRevision!==revision||
     scan.scope!=='.'||scan.lifecycle?.status!=='running'||scan.progress?.status!=='running'||
     !/^[a-zA-Z0-9-]+$/.test(scan.scanId||'')||!Object.hasOwn(phases,scan.progress.phase)) throw Error('Expected current running Standard scan for this practice folder.')
  phase=phases[scan.progress.phase]
  stamp=scan.progress.updatedAt
  if(!Number.isFinite(Date.parse(stamp))) throw Error('Missing progress time')
  activeId=scan.scanId
}
const original='receipt-demo/index.html'
if(!live&&!existsSync('Before.html')) {
  if(git('hash-object',original)!==git('rev-parse','HEAD:'+original)) throw Error('Expected the original training page.')
  copyFileSync(original,'Before.html')
}
if(!live&&git('hash-object','--path='+original,'Before.html')!==git('rev-parse','HEAD:'+original)) throw Error('Baseline changed.')
let count=null,model='',id=''
const scanDir=live||ready||stopped?null:command
if(scanDir){
  const s=JSON.parse(read(join(scanDir,'scan-manifest.json'))).scan
  const f=JSON.parse(read(join(scanDir,'findings.json')))
  if(s.status!=='completed'||s.target.revision!==revision||s.target.displayName!==basename(process.cwd())||s.id!==f.scanId||!Array.isArray(f.findings))
    throw Error('Select the completed scan for this exact worktree and revision.')
  reportURL=pathToFileURL(join(scanDir,'report.md')).href
  if(existsSync(liveFile)){
    const bound=read(liveFile).match(/<meta name="juniper-scan" content="([a-zA-Z0-9-]+)">/)
    if(bound&&bound[1]!==s.id) throw Error('Completed report does not match this live scan')
  }
  stamp=s.completedAt
  count=f.findings.length
  id=s.id
  model=read(join(scanDir,'threatmodel.md'))
}
const after=existsSync('After.html')&&digest('After.html')===digest(original)&&digest('After.html')!==digest('Before.html')
const proof=existsSync('browser-check.json')?JSON.parse(read('browser-check.json')):{}
const verified=after&&proof.Before===digest('Before.html')&&proof.After===digest('After.html')
const when=stamp?new Date(stamp).toLocaleString('en-US',{timeStyle:'medium',dateStyle:'medium'}):''
const state=live?'Running · '+phase:ready?'Ready to scan':stopped?'Scan interrupted':count===null?'No completed scan supplied':'Completed · '+count+' confirmed '+(count===1?'finding':'findings')
const activity=`<section class="activity" aria-label="Codex Security activity">
<div><small>Codex Security　/　Standard scan</small><h2>${esc(state)}</h2>
<code>${skill}</code><p>${live?'Last update · '+esc(when):ready?'Say “Next” in Codex to start the scan.':count!==null?'Completed '+esc(when)+' · <a href="'+esc(reportURL)+'" target="_blank" rel="noopener">Official report ↗</a>':'Official count unavailable.'}</p></div>
<div><small>In Codex　/　Read-only source review</small><p>Entire local practice folder</p>
<code>${esc(target)}</code>
${live||id?'<p class="scanid">Scan ID　'+esc(live?activeId:id)+'</p>':''}
<details><summary>Show folder on this computer</summary><code>${esc(process.cwd())}</code></details></div></section>`
const cases=[
  {name:'Product reviews',ref:'CWE-79',icon:'M4 5h24v17H14l-7 5v-5H4z M9 11h14 M9 16h8',
   before:['Review submitted','Treated as code','Script runs'],after:['Same review','Plain text','No pop-up'],
   fix:'Use textContent for the review. Remove the frame that runs scripts and the code that forwards pop-ups. In a shared store, this prevents a review from running code when another shopper reads it.',
   check:'One alert before. The same greeting appeared as text after, including after reset. An ordinary review still posted.',
   source:'lab.ts',lines:[25,27,40,52],match:/lab\.ts|review scripts/i},
  {name:'Order tracking',ref:'CWE-89',icon:'M3 9l13-6 13 6v14l-13 6-13-6z M3 9l13 6 13-6 M16 15v14 M10 6l13 6',
   before:['Replay button','Sample orders','3 shown'],after:['Rebuilt demo','One sample','Maya only'],
   fix:'Remove the extra records and the replay. A real service would also enforce ownership and use parameterized queries on the server.',
   check:'The replay showed three orders before. Afterward another order number returned nothing. Maya could still see JS-1042.',
   source:'tracking.ts',lines:[9,12,13],match:/tracking\.ts|order lookup/i},
  {name:'Customer receipts',ref:'CWE-200',icon:'M7 3h18v26l-5-3-4 3-4-3-5 3z M12 10h8 M12 15h8 M12 20h5',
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
const scripts=[
  {title:'A review can run code',kind:'Product reviews · Cross-site scripting (XSS)',
   why:'The store reads a review as part of the web page. That means a message can give the browser instructions. In a shared store, those instructions could change what another shopper sees.',
   evidence:'The pop-up shows that the browser ran code in the review. This demo keeps that code in an isolated box. We have no evidence it reached another shopper.',
   fix:'Show every review as plain text. The browser displays the words and symbols exactly as typed, so the instructions stay on the screen without running.',
   retest:'Post the same greeting again. Look for the full message and no pop-up. Then post “Great tote!” to check that ordinary reviews still work.',
   proof:'The greeting appeared as text with no pop-up, even after a restart. “Great tote!” appeared too.'},
  {title:'A shopper could see someone else’s order',kind:'Order tracking · SQL injection simulation',
   why:'If a store mixes what someone types with database instructions, a search can change meaning. Without an ownership check, it could reveal someone else’s address or purchases.',
   evidence:'A single quote brings up a pretend error. Clicking “Replay exposure” reveals three fictional orders. The button controls the replay. There is no database here.',
   fix:'Keep the order number separate from database instructions. Have the store’s server check that the signed-in shopper owns the order before showing it.',
   retest:'The rebuilt demo keeps only Maya’s sample order. Look up JS-1043, then JS-1042. Only the second should show a shipment.',
   proof:'The rebuilt demo had only Maya’s sample order. JS-1043 showed nothing and JS-1042 showed her $48 order. This checks the demo only.'},
  {title:'A private note can reach a receipt',kind:'Receipt privacy · Staff information',
   why:'The old receipt copied the whole order, including notes meant for staff. A shopper might mistake an internal suggestion about free shipping for a promise.',
   evidence:'In the original receipt preview, edit the staff note and watch the customer copy change too. Both views are on this computer. No email goes out.',
   fix:'Build the receipt from a short list of approved details. Include the order number, item names, quantities, prices and total. Keep staff notes off that list.',
   retest:'Compare the two receipts. Look for the same $48 total on both and the private note only on the original.',
   proof:'The original preview showed a staff note. The rebuilt receipt showed the $48 total without the note.'}
]
const cards=cases.map((c,i)=>{
  const quote=model.split('\n').find(line=>c.match.test(line))
  const talk=scripts[i]
  return `<article><div class="top"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2"><path d="${c.icon}"/></svg><small>Example 0${i+1}</small></div>
  <h2>${talk.title}</h2><b>${talk.kind}</b>
  <div class="story"><div><h3>What can go wrong</h3><p>${talk.why}</p>
  <h3>What the evidence shows</h3><p>${talk.evidence}</p>
  ${route(c.before,'red')}
  </div><div><h3 class="fix">How to fix it</h3><p>${talk.fix}</p>
  ${route(c.after,'green')}
  <h3>${verified?'What passed':'How to check the fix'}</h3><p>${verified?talk.proof:talk.retest}</p>
  </div></div>
  <details><summary>Evidence &amp; recommendation</summary><p><strong>${c.ref}</strong> · ${c.fix}</p>
  <b>${quote?'Documented in scan review':'Separate source review'}</b>
  ${quote?'<blockquote>'+esc(quote)+'</blockquote>':''}
  ${excerpt(c.source,c.lines)}${i===2?excerpt('receipt.ts',[4,5]):''}
  </details></article>`
}).join('')
const page=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'">
${live?'<meta name="juniper-scan" content="'+activeId+'"><meta http-equiv="refresh" content="4">':''}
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
.top{justify-content:space-between;color:#426d59}
label{display:block;margin:12px 0 6px}.red span{background:#fbeae4;color:#843826}.green span{background:#e0f1e5;color:#125136}
article .flow span{min-height:62px;display:grid;place-items:center;font-size:13px}
article h3{font-size:16px;margin:14px 0 4px}article h3+p{margin:4px 0 12px;font-size:16px}article b{font-size:14px;color:#426d59}article h3.fix{color:#125136}
summary{cursor:pointer;color:#18563f;font-weight:650;padding:14px 0 0}blockquote,pre{font-size:13px;margin:9px 0;padding:10px;background:#f3f5f0;overflow-wrap:anywhere;white-space:pre-wrap}
.proof{margin-top:22px;border-top:1px solid #c2cec4;padding-top:12px}.proof p{margin:6px 0}.proof strong{color:#125136}
footer{margin:24px 0;color:#54665e;font-size:13px;overflow-wrap:anywhere}
@media(max-width:940px){.cards{grid-template-columns:1fr}.path{flex-wrap:wrap}.path span{font-size:13px}}
@media(min-width:941px) and (max-height:820px){
header{padding:10px 0}.hero{padding:12px 0 6px}h1{font-size:36px}.path{margin-bottom:12px}.path span{padding:7px 2px}
article{padding:15px}article .flow span{min-height:52px;padding:5px 2px}
.proof{margin-top:13px;padding-top:4px}.proof h2{font-size:22px}summary{padding-top:9px}}
.activity{display:grid;grid-template-columns:1fr 1fr;gap:20px;background:#143c32;color:white;padding:22px;border-radius:12px;overflow-wrap:anywhere;margin:0 0 16px}
.activity small,.activity summary,.activity p{color:#d7ebe1}.activity p{margin:6px 0 0}.activity summary{padding-top:8px;font-size:14px}.activity h2{margin:6px 0 10px}.activity code{display:inline-block;font-size:15px;color:#fff4c5;margin-top:5px}.scanid{font-size:13px}.local{margin:0 0 16px;font-size:15px}
@media(max-width:830px){.activity{grid-template-columns:1fr;padding:16px}.activity>div{min-width:0}}
.choices{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 12px}
.choices label{cursor:pointer;font:600 15px system-ui;text-transform:none;letter-spacing:0;padding:9px 14px;margin:0;border:1px solid #c2cec4;border-radius:30px;background:white}
.choices input{margin:0 7px 0 0;accent-color:#18563f}
.choices label:has(:checked){background:#18563f;color:white}
.choices label:focus-within{outline:3px solid #cd812a}
.choices:has([value="0"]:checked)+.cards article:not(:first-child),
.choices:has([value="1"]:checked)+.cards article:not(:nth-child(2)),
.choices:has([value="2"]:checked)+.cards article:not(:nth-child(3)){display:none}
.choices:has(input:not([value="3"]):checked)+.cards{grid-template-columns:1fr}
@media(min-width:840px){
.choices:has(input:not([value="3"]):checked)+.cards .story{display:grid;grid-template-columns:1fr 1fr;gap:32px}
.story>div{min-width:0}}
</style>
<header><div><strong>Juniper Supply</strong><small>Presenter briefing · Local training exercise</small></div></header>
<main><div class="hero"><div><h1>${live?'Codex Security in progress':'From review to retest'}</h1>
<p>${live?'This page refreshes every four seconds and shows the latest update from Codex.':'Choose an example below. These lessons are separate from official findings.'}</p></div>
<div class="buttons" ${live?'style="display:none"':''}><a href="./Before.html" target="_blank" rel="noopener">Open original ↗</a>${after?'<a href="./After.html" target="_blank" rel="noopener">Open rebuilt store ↗</a>':''}</div></div>
${activity}
<p class="local"><strong>Local demo tools</strong>　Rebuild · <code>rebuild.mjs</code> (${after?'built':'pending'})　 Browser comparison · <code>verify.cjs</code> (${verified?'passed':'pending'})</p>
<div ${live?'hidden':''}>
<div class="choices" role="group" aria-label="Choose a teaching example">
${['Reviews','Orders','Receipts','Show all'].map((name,i)=>'<label><input type="radio" name="example" value="'+i+'" '+(i===0?'checked':'')+'>'+name+'</label>').join('')}
</div>
<section class="cards">${cards}</section>
<section class="proof"><h2>${verified?'✓ Offline Chromium checks passed':after?'Rebuilt · Browser checks pending':'Recommended changes · Awaiting rebuild'}</h2>
${verified?cases.map(c=>'<p><strong>'+c.name+'</strong>　'+c.check+'</p>').join(''):'<p>Use the same inputs on both pages after the rebuild. Expand “Evidence &amp; recommendation” for the source code.</p>'}
</section></div><footer>Independent presenter summary · Teaching categories are separate from official findings. These checks cover a local simulation only. No production security certification.<br>Revision ${esc(revision.slice(0,10))}　 ${id?'Scan '+esc(id):''}</footer></main></html>`
function publish(file,html){
  const tmp=file+'.'+process.pid+'.tmp'
  writeFileSync(tmp,html,{flag:'wx'})
  renameSync(tmp,file)
}
// During a read-only review, write only the sibling status page outside the target.
if(live) publish(liveFile,page)
else {
  publish('Assessment.html',page)
  if(!ready&&existsSync(liveFile)){
    const url=esc(pathToFileURL(join(process.cwd(),'Assessment.html')).href)
    publish(liveFile,'<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url='+url+'"><a href="'+url+'">Open assessment</a>')
  }
}
if(live) console.log(liveFile)
console.log({count,after,verified})
