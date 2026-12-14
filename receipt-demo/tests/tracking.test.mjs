import test from 'node:test'
import assert from 'node:assert/strict'
import {lookup} from '../src/tracking.ts'

test('Normal lookup returns only Maya’s order in either version',()=>{
  for (const fixed of [false,true]) {
    assert.deepEqual(lookup('JS-1042',fixed).rows.map(r=>r.name),['Maya Reed'])
    assert.equal(lookup('JS-1043',fixed).rows.length,0)
  }
})
test('The quote illustrates an error without disclosing orders',()=>{
  assert.deepEqual(lookup("'",false),{kind:'syntax',rows:[]})
  assert.deepEqual(lookup("'",true),{kind:'missing',rows:[]})
})
test('Only the original preset replay displays the three fictional orders',()=>{
  assert.equal(lookup("'",false,true).rows.length,3)
  assert.deepEqual(lookup("'",true,true),{kind:'blocked',rows:[]})
})
