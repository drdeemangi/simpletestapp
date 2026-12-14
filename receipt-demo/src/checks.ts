import {sample, type Receipt, type Order, type GeneratorFn} from "./orders.ts"
import {render} from "./render.ts"

function violations(r:Receipt) {
  const extras = (obj:object, allowed:string[]) => Object.keys(obj).filter(k=>!allowed.includes(k))
  const bad = extras(r,["id","items","total"])
  if (typeof r.id !== "string" || !Number.isFinite(r.total)) bad.push("invalid order")
  for (const i of r.items) {
    bad.push(...extras(i,["name","quantity","unitPrice"]).map(k=>"item."+k))
    if (typeof i.name !== "string" || !Number.isFinite(i.quantity) || !Number.isFinite(i.unitPrice))
      bad.push("invalid item")
  }
  return bad
}

export function checks(generate:GeneratorFn) {
  const privateNote = "Staff only — hold shipment Q71"
  const staff = sample(privateNote)
  const extra:Order = {...sample("Internal note K22"), routing:"Dock R83",
    items:[...sample().items,{name:"Ink & paper", quantity:3, unitPrice:5, costCode:"Cost P17"}]}
  const plain:Order = {id:"JS-1051", items:[{name:"Ink & paper",quantity:1,unitPrice:5}]}
  const [a,b,c] = [staff,extra,plain].map(generate)
  const outputs = [a,b,c]
  const data = outputs.map(r=>JSON.stringify(r)).join("\n")
  const printed = outputs.map(r=>render(r)).join("\n")
  const secrets = ["staffNote",privateNote,"Internal note K22","routing","Dock R83","costCode","Cost P17"]
  const found = (s:string) => secrets.filter(token=>s.includes(token)).join(", ") || "None"
  function test(name:string, expected:string|number, observed:string|number, privacy=false) {
    return {name,expected,observed,privacy,pass:expected===observed}
  }
  const item = a.items[0]
  return [
    test("Unapproved fields","None",[...new Set(outputs.flatMap(violations))].join(", ") || "None",true),
    test("Private data in receipt","None",found(data),true),
    test("Private text on receipt","None",found(printed),true),
    test("Order number","JS-1042",a.id),
    test("Product","Canvas tote",item.name),
    test("Quantity",2,item.quantity),
    test("Unit price",24,item.unitPrice),
    test("Order total",48,a.total),
    test("Two-item total",63,b.total),
    test("Order without note","JS-1051 / 5",c.id+" / "+c.total),
    test("Ampersand in print","Ink & paper",render(c).includes("Ink & paper")?c.items[0].name:"Missing"),
    test("Staff note retained",privateNote,staff.staffNote ?? "Missing")
  ]
}
