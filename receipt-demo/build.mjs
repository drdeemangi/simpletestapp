// Developer-only build. The presenter needs only index.html.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
const read = path => readFileSync(path,'utf8')
execFileSync('tsc',['src/app.ts','--strict','--target','ES2020','--module','esnext',
  '--allowImportingTsExtensions','--noEmit'],{stdio:'inherit'})
const js=execFileSync('esbuild',['src/app.ts','--bundle','--format=iife','--target=es2020'],{encoding:'utf8'})
const html=read('src/page.html').replace('/*CSS*/',()=>read('src/styles.css')).replace('/*APP*/',()=>js)
writeFileSync('index.html',html.replace('TOTE_ASSET',()=>readFileSync('src/totes.png').toString('base64')))
