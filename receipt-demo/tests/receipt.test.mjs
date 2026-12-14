import test from 'node:test'
import assert from 'node:assert/strict'
import {checks} from '../src/checks.ts'
import {sample} from '../src/orders.ts'
import {replay} from '../src/training.ts'
import {makeReceipt} from '../src/receipt.ts'
import {render} from '../src/render.ts'

for (const [label,fn] of [['Before',replay],['After',makeReceipt]]) {
  test(label+' preserves ordinary use and matches the expected privacy outcome',()=>{
    const rows=checks(fn)
    assert.equal(rows.length,12)
    assert.deepEqual(rows.filter(r=>!r.pass).map(r=>r.name), fn===replay ?
      ['Unapproved fields','Private data in receipt','Private text on receipt'] : [])
  })
}
test('Unfamiliar staff and inventory fields stay private',()=>{
  const order=sample('Dispatch ü & pickup')
  order.internalMemo='shelf 3'
  order.items[0].warehouse={zone:'west'}
  const result=makeReceipt(order)
  assert.deepEqual(result,{id:'JS-1042',items:[{name:'Canvas tote',quantity:2,unitPrice:24}],total:48})
  assert(!render(result).includes(order.staffNote))
  assert.notEqual(result.items[0],order.items[0])
})
