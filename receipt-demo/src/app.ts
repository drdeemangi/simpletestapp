import {resetStore, setupStore} from "./store.ts"
import {resetSearch} from "./search.ts"
import {sample, example, amount} from "./orders.ts"
import {replay} from "./training.ts"
import {makeReceipt} from "./receipt.ts"
import {checks} from "./checks.ts"
import {render, lines} from "./render.ts"
import {el} from "./dom.ts"
import {resetLab} from "./lab.ts"

const note = el("note") as HTMLTextAreaElement
const stages = Array.from(document.querySelectorAll<HTMLButtonElement>("nav button"))
const versions = [replay,makeReceipt]
let step = 0
let runs:ReturnType<typeof checks>[] = []
note.value = example
el("code").textContent = versions.map((fn,i)=>(i?"After":"Before")+"\n"+fn.toString()).join("\n\n")

function preview() {
  const order = sample(note.value)
  const staffLines = lines({...order,staffNote:undefined,total:amount(order.items)})
  el("staffLines").replaceChildren(...staffLines.map((text,i)=>{
    const row=document.createElement("div")
    row.className=i===staffLines.length-1?"total":"line"
    row.textContent=text
    return row
  }))
  const receipt = versions[step-1](order)
  render(receipt,el("paper"))
  const exposed = Object.hasOwnProperty.call(receipt,"staffNote")
  el("status").className = exposed ? "bad" : "good"
  el("status").textContent = exposed ? (receipt.staffNote ? "⚠ Staff note exposed" : "⚠ Private field included") : "✓ Staff note excluded"
}
function score(rows:ReturnType<typeof checks>) {
  return rows.filter(r=>r.pass).length + "/" + rows.length
}
function results() {
  const rows = runs[step-1]
  el("report").hidden = !rows
  el("idle").hidden = !!rows
  el("details").hidden = !rows
  el("compare").hidden = !rows || step!==2
  el("grid").replaceChildren()
  if (!rows) return
  for (const key of ["privacy","ordinary"]) {
    const group = rows.filter(r=>r.privacy===(key==="privacy"))
    const ok = group.every(r=>r.pass)
    el(key).className = ok ? "good" : "bad"
    el(key).textContent = (ok?"✓ Pass":"✕ Fail")+" · "+(key==="privacy"?"Privacy":"Ordinary use")+" "+score(group)
  }
  if (step===2) el("compare").textContent = "Before "+score(runs[0])+" passed  →  After "+score(rows)+" passed"
  for (const r of rows) {
    const tr = document.createElement("tr")
    for (const value of [r.name,r.expected,r.observed,r.pass?"✓ Pass":"✕ Fail"]) {
      const td = document.createElement("td")
      td.textContent = String(value)
      tr.append(td)
    }
    tr.lastElementChild!.className = r.pass?"good":"bad"
    el("grid").append(tr)
  }
}
function show(index:number) {
  step = index
  el("reviewTools").hidden = step!==3
  el("orderTools").hidden = step!==4
  document.title = "Juniper Supply · " + (step===3 ? "Everyday Canvas Tote" : step===4 ? "Track My Order" : "Receipt review")
  el("sql").hidden = step!==4
  stages.forEach((b,i)=>b.setAttribute("aria-current",i===step?"step":"false"))
  el("backlog").hidden = !!step
  el("lab").hidden = step!==3
  el("review").hidden = step!==1 && step!==2
  if (step!==3 && el("feed").childElementCount) resetLab()
  document.querySelectorAll("details").forEach(d=>d.open=false)
  if (step===1 || step===2) {
    el("heading").textContent = step===1?"Before the fix":"After the fix"
    el("run").textContent = step===1?"Run checks":"Run checks again"
    el("next").hidden = step===2
    el("patch").hidden = step===1
    preview()
    results()
  }
  window.scrollTo(0,0)
}
stages.forEach((b,i)=>b.onclick=()=>show(i))
el("start").onclick=()=>show(1)
el("next").onclick=()=>show(2)
el("restart").onclick=()=>{
  resetLab()
  resetSearch()
  resetStore()
  note.value=example
  runs=[]
  show(3)
}
note.oninput=()=>{
  runs=[]
  preview()
  results()
}
el("run").onclick=()=>{
  if (step===2 && !runs[0]) runs[0]=checks(replay)
  runs[step-1]=checks(versions[step-1])
  results()
}

const presenter = el("presenter") as HTMLDetailsElement
document.addEventListener("click", event=>{
  const target = event.target as HTMLElement
  if (!presenter.contains(target) || target.closest("button")) presenter.open=false
})
document.addEventListener("keydown", event=>{
  if (event.key==="Escape" && presenter.open) {
    presenter.open=false
    presenter.querySelector("summary")!.focus()
  }
})
setupStore(show)
show(3)
