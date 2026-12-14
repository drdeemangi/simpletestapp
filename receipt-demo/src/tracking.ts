// A scripted impact demonstration. No SQL is executed or accepted.
export const orders = [
  {id:"JS-1042", name:"Maya Reed", address:"18 Linden Walk, Pine Cove, OR", color:"Fern", count:2, status:"In transit", history:"Nov 12 · Clay tote · $24"},
  {id:"JS-1043", name:"Evan Park", address:"72 Quarry Lane, Northmere, VT", color:"Navy", count:1, status:"Delivered", history:"Oct 08 · Two Fern totes · $48"},
  {id:"JS-1044", name:"Lena Ortiz", address:"5 Aspen Row, Willow Bay, ME", color:"Clay", count:3, status:"Packing", history:"Sep 26 · Natural tote · $24"}
]
export const myOrder = orders[0]
export function lookup(input:string, fixed:boolean, replay=false) {
  if (replay) return fixed ? {kind:"blocked", rows:[]} : {kind:"exposure", rows:orders}
  const value=input.trim().toUpperCase()
  if (!value) return {kind:"empty", rows:[]}
  if (!fixed && /['’]/.test(value)) return {kind:"syntax", rows:[]}
  const rows=orders.filter(order=>order.name===myOrder.name && order.id===value)
  return {kind:rows.length?"found":"missing", rows}
}
