import test from 'node:test'
import assert from 'node:assert/strict'
import {readRoute,href,groupJourney} from './routes.ts'
test('language changes preserve the linked dish and legacy day',()=>{
 assert.equal(readRoute('#/dia/old').id,'old')
 const {kind,id,entryId}=readRoute('#/ja/sabores/tokyo?prato=soba')
 assert.equal(href('en',kind,id,entryId),'#/en/sabores/tokyo?prato=soba')
})
test('excursion remains nested until transfer',()=>{
 const groups=groupJourney([{city:'a'},{city:'b',base:'a'},{type:'transfer'},{city:'a'}])
 assert.equal(groups.length,3)
 assert.equal(groups[0].visits[1].city,'b')
})
