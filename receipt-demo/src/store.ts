import {el} from "./dom.ts"
import {swatches} from "./catalog.ts"

const bag = el("bag") as HTMLDialogElement
const quantities = swatches.map(()=>0)
let selected = 0
let quantity = 1
function position(i:number) {
  return (i%2 ? "100%" : "0%")+" "+(i>=2 ? "100%" : "0%")
}
function selectColor(i:number) {
  selected=(i+swatches.length)%swatches.length
  const color=swatches[selected].shade
  el("current").textContent=color
  el("photo").style.backgroundPosition=position(selected)
  el("photo").setAttribute("aria-label",color+" canvas tote")
  el("position").textContent=(selected+1)+" / "+swatches.length
  Array.from(el("swatches").children).forEach((b,index)=>b.setAttribute("aria-pressed",String(selected===index)))
}
function changeQuantity(value:number) {
  quantity=Math.max(1,Math.min(value,99))
  el("number").textContent=String(quantity)
}
function updateBag() {
  const count=quantities.reduce((a,b)=>a+b,0)
  el("bagCount").textContent=String(count)
  el("subtotal").textContent="$"+(count*24).toFixed(2)
  el("bagItems").textContent=count?"":"Your bag is empty."
  quantities.forEach((n,i)=>{
    if (!n) return
    const row=document.createElement("div")
    row.className="bar"
    const image=document.createElement("div")
    image.className="mini"
    image.style.backgroundPosition=position(i)
    const info=document.createElement("span")
    info.textContent=swatches[i].shade+" tote × "+n+" · $"+(24*n).toFixed(2)
    const remove=document.createElement("button")
    remove.textContent="Remove"
    remove.onclick=()=>{quantities[i]=0;updateBag()}
    row.append(image,info,remove)
    el("bagItems").append(row)
  })
}
export function resetStore() {
  quantities.fill(0)
  updateBag()
  changeQuantity(1)
  selectColor(0)
}
export function setupStore(show:(step:number)=>void) {
  swatches.forEach(({hex,shade},i)=>{
    const b=document.createElement("button")
    b.title=shade
    b.setAttribute("aria-label",shade)
    b.style.background=hex
    b.onclick=()=>selectColor(i)
    el("swatches").append(b)
  })
  el("shop").onclick=()=>show(3)
  el("track").onclick=()=>show(4)
  el("reviews").onclick=()=>{show(3);el("feedback").scrollIntoView()}
  el("write").onclick=()=>{el("feedback").scrollIntoView();el("entry").focus()}
  el("prev").onclick=()=>selectColor(selected-1)
  el("nextColor").onclick=()=>selectColor(selected+1)
  el("less").onclick=()=>changeQuantity(quantity-1)
  el("more").onclick=()=>changeQuantity(quantity+1)
  el("bagOpen").onclick=()=>bag.showModal()
  el("add").onclick=()=>{
    quantities[selected]+=quantity
    updateBag()
    changeQuantity(1)
    bag.showModal()
  }
  el("closeBag").onclick=el("continue").onclick=()=>bag.close()
  resetStore()
}
