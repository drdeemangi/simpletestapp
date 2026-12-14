import {amount, type Order, type Receipt} from "./orders.ts"

export function makeReceipt(order:Order):Receipt {
  const items = order.items.map(({name, quantity, unitPrice}) => ({name, quantity, unitPrice}))
  return {id:order.id, items, total:amount(items)}
}
