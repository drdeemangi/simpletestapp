// Run in a fresh local demo worktree only. The original clone stays unchanged.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,existsSync,copyFileSync} from 'node:fs'
import {join} from 'node:path'
const git=(...args)=>execFileSync("git",args,{encoding:"utf8"}).trim()
const root=process.cwd()
if (!git("branch","--show-current").startsWith("demo-") ||
    git("rev-parse","HEAD:receipt-demo")!=="06dd342aeb5788d668177514ae170fb914433ded" ||
    git("status","--porcelain","--","receipt-demo") || existsSync("After.html"))
  throw Error("Start a fresh Juniper practice run. No existing changes will be overwritten.")
if (!existsSync('Before.html') || !readFileSync('Before.html').equals(readFileSync('receipt-demo/index.html')))
  throw Error("Generate the assessment first and keep the original Before.html.")
process.chdir('receipt-demo')
let page=readFileSync('src/page.html','utf8')
function replaceBlock(start,end,content) {
  const a=page.indexOf(start),b=page.indexOf(end,a+1)
  if(a<0 || b<a) throw Error('The training template has changed.')
  page=page.slice(0,a)+content+page.slice(b)
}
replaceBlock('<div class="tools">','<header>', '<div class="tools"><div class="wrap"><small>Juniper Supply　/　Rebuilt demo · Fictional data</small><button id="restart">Restart demo</button></div></div>\n')
replaceBlock('<section id="backlog"','<section id="lab">','')
replaceBlock('<small class="simulation">','</section>','<small class="simulation">Fictional shipment · Local demonstration</small>\n')
page=page.replace("frame-src 'self' about:;", "frame-src 'none';").replace('Signed in as Maya Reed','Sample shopper · Maya Reed')
writeFileSync('src/page.html',page)
copyFileSync(new URL('store.ts.txt',import.meta.url),'src/app.ts')
copyFileSync(new URL('rebuilt.test.mjs.txt',import.meta.url),'tests/rebuilt.test.mjs')
const build=readFileSync("build.mjs","utf8")
const secureBuild=build.replace("const html=read", `const hash=createHash("sha256").update(js.replaceAll(String.fromCharCode(13),"")).digest("base64")
const html=read`).replace(".replace('/*CSS*/'",`.replace("script-src 'unsafe-inline'", "script-src 'sha256-"+hash+"'").replace('/*CSS*/'`)
writeFileSync("build.mjs","import {createHash} from 'node:crypto'\n"+secureBuild)
execFileSync(process.execPath,['build.mjs'],{stdio:"inherit"})
const tests=['receipt','tracking','rebuilt'].map(name=>'tests/'+name+'.test.mjs')
execFileSync(process.execPath,['--test',...tests],{stdio:"inherit"})
copyFileSync('index.html',join(root,'After.html'))
