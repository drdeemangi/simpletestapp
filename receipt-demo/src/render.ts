import type {Receipt} from "./orders.ts"

const money = (n:number) => "$" + n.toFixed(2)
export function lines(receipt:Receipt) {
  return [
    "Order " + receipt.id,
    ...receipt.items.map(i => i.name + " · " + i.quantity + " × " + money(i.unitPrice)),
    "Total " + money(receipt.total),
    ...(receipt.staffNote ? [receipt.staffNote] : [])
  ]
}
export function render(receipt:Receipt, target?:HTMLElement) {
  const rows = lines(receipt)
  if (typeof document === "undefined") return rows.join("\n")
  const box = target ?? document.createElement("div")
  box.replaceChildren(...rows.map((value,index) => {
    const row = document.createElement("div")
    row.textContent = value
    row.className = index === receipt.items.length+1 ? "total" :
      index > receipt.items.length+1 ? "leak" : "line"
    return row
  }))
  return box.textContent ?? ""
}
