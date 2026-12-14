// Codex runs this helper from the original clone, once per presentation.
// The known tree includes the source, compiled page, guide, fixtures and tests.
import {execFileSync} from 'node:child_process'
import {randomUUID} from 'node:crypto'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const git = (...args) => execFileSync('git', args, {
  cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']
}).trim()
const trainingTree = '06dd342aeb5788d668177514ae170fb914433ded'
const tag = 'refs/tags/demo-baseline'
const isOriginal = id => {
  try { return git('rev-parse','--verify',id+':receipt-demo') === trainingTree }
  catch { return false }
}

try {
  if (git('rev-parse','--show-prefix')) throw Error('Open the top folder of the Juniper clone.')
  let baseline
  if (git('tag','--list','demo-baseline')) {
    baseline=git('rev-parse','--verify',tag+'^{commit}')
    if (!isOriginal(baseline)) throw Error('The existing demo-baseline tag differs from the original training app. Leave it untouched and use a separate fresh clone.')
  } else {
    baseline=git('rev-list','--all','--date-order').split('\n').find(isOriginal)
    if (!baseline) throw Error('The original training app is missing from local history. Use a fresh clone of the original project.')
    git('tag','--no-sign','demo-baseline',baseline)
  }
  const name='demo-'+new Date().toISOString().slice(0,10)+'-'+randomUUID().slice(0,8)
  const folder=join(dirname(root),'Juniper-'+name)
  git('worktree','add','-b',name,folder,baseline)
  console.log(JSON.stringify({folder,branch:name,baseline,open:join(folder,'receipt-demo','index.html')},null,2))
} catch (error) {
  console.error(error.stderr?.trim() || error.message)
  process.exitCode=1
}
