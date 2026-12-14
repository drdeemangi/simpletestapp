import {amount, type Order, type Receipt} from "./orders.ts"

// Training fixture only. Exact historical generator for Before.
export const replay = function makeReceipt(order:Order):Receipt {
  return {...order, total:amount(order.items)}
}
