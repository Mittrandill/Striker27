import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {people} from '../src/cast-list.js'
import {contacts} from '../src/data.js'
import {headshot,face,portraitGrid} from '../src/portraits.js'
import {portraitCast} from '../tools/portrait-cast.mjs'

const {columns,rows,side}=portraitGrid
const all=new Set()
for(const [i,p] of people.entries()){
 assert.equal(portraitCast(p).identity,p.id,p.name)
 const cell=headshot(p.id)
 assert.ok(cell.includes('background-size:'+columns*100+'% '+rows*100+'%'))
 const [,px,py]=cell.match(/background-position:([\d.]+)% ([\d.]+)%/)
 const x=Math.round(+px*(columns-1)/100),y=Math.round(+py*(rows-1)/100)
 assert.ok(+px>=0&&+px<=100&&+py>=0&&+py<=100,p.name)
 assert.equal(y*columns+x,i,p.name)
 all.add(cell)
}
assert.equal(all.size,people.length)
assert.equal(headshot(-1),'')
for(const i of contacts.keys()){
 assert.equal(face(i),headshot(320+i).replace('castFace','face'))
 assert.ok(face(i))
}
const images=['rehber','rehber-epic'].map(name=>readFileSync('art/'+name+'.png'))
for(const data of images){
 assert.equal(data.readUInt32BE(16),columns*side)
 assert.equal(data.readUInt32BE(20),rows*side)
}
assert.ok(!images[0].equals(images[1]))
console.log('Both directory sheets cover all',all.size,'residents and',contacts.length,'friends')
