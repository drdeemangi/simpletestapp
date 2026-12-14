export type Item = {name:string, quantity:number, unitPrice:number, costCode?:string}
export type Order = {id:string, items:Item[], staffNote?:string, routing?:string}
export type Receipt = Order & {total:number}
export type GeneratorFn = (order:Order) => Receipt

export const example = "Staff only — waive shipping on the next order."
export function sample(note = example):Order {
  return {id:"JS-1042", items:[{name:"Canvas tote", quantity:2, unitPrice:24}], staffNote:note}
}
export function amount(items:Item[]) {
  return items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
}
