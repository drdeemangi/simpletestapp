import {el} from "./dom.ts"
import {lookup, myOrder, type orders} from "./tracking.ts"
import {swatches} from "./catalog.ts"

const field=el("orderNumber") as HTMLInputElement
let fixed=false
let replay=false

function line(tag:string, text:string, className="") {
  const node=document.createElement(tag)
  node.className=className
  node.textContent=text
  return node
}
function card(order:typeof orders[number]) {
  const box=line("article","","panel order")
  const head=line("div","","bar")
  head.append(line("b",order.id),line("small",order.status,"good"))
  const product=line("div","","actions purchaseLine")
  const photo=line("div","","mini")
  const i=swatches.findIndex(s=>s.shade===order.color)
  photo.style.backgroundPosition=(i%2?"100%":"0%")+" "+(i>=2?"100%":"0%")
  product.append(photo,line("span",order.color+" tote × "+order.count),line("strong","$"+order.count*24+".00"))
  box.append(head,product,line("small","Ship to"),line("strong",order.name),
    line("p",order.address),line("small","Previous purchase"),line("p",order.history))
  return box
}
function render() {
  const {kind,rows}=lookup(field.value,fixed,replay)
  const messages:Record<string,string[]> = {
    empty:["",""],
    found:["Your shipment",""],
    missing:["Order not found","Check your confirmation email and try again."],
    syntax:["Order lookup failed","SQL syntax error · Unterminated string in order lookup. Simulated response."],
    exposure:["3 customer orders visible","Simulated exposure · Maya can see two other shoppers’ addresses and purchases."],
    blocked:["No orders disclosed","Same simulated request · The fixed lookup treats the entry as a value and limits results to Maya’s account."]
  }
  const [title,detail]=messages[kind]
  el("response").hidden=kind==="empty"
  el("response").className=kind==="syntax"||kind==="exposure"?"warning":kind==="blocked"?"protected":""
  el("outcome").textContent=title
  el("reason").textContent=detail
  el("matches").replaceChildren(...rows.map(card))
  el("sqlMode").textContent=fixed?"Fixed · Scoped lookup":"Before · Original lookup"
  el("sqlFix").textContent=fixed?"Return to Before":"Show fixed version"
}
field.onfocus=()=>field.select()
field.oninput=()=>{replay=false;render()}
el("trackForm").onsubmit=event=>{event.preventDefault();replay=false;render()}
el("expose").onclick=()=>{replay=true;render()}
el("sqlFix").onclick=()=>{fixed=!fixed;render()}
el("normal").onclick=()=>{replay=false;field.value=myOrder.id;render()}
export function resetSearch() {
  field.value=myOrder.id
  fixed=false
  replay=false
  render()
}
resetSearch()
