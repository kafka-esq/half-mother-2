// Run after atelier.js. Check the emitted ROM planes, including the hold
// positions after the forearms and near fingers have covered the label.
'use strict'
const assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path')
const hero=require('../station/art15/hero')
const [battle,field]=require('../station/art15/optics')
const src=fs.readFileSync(process.argv[2]||path.join(__dirname,'../station/include/art.h'),'utf8')
function read(name,n,w=20,h=28){
 const matches=[...src.matchAll(new RegExp('const unsigned char '+name+'\\[\\]=\\{([^}]*)','g'))]
 assert.equal(matches.length,1,name+' definitions')
 const bytes=matches[0][1].trim().split(',').map(Number)
 assert.equal(bytes.length,w*h*n,name+' byte count')
 assert.ok(bytes.every(c=>Number.isInteger(c)&&c>=0&&c<128),name+' palette')
 return Array.from({length:n},(_,i)=>bytes.slice(w*h*i,w*h*(i+1)))
}
for(const [name,{sheet,frames}] of Object.entries(require('../station/art15/hero-order.json'))){
 const cells=read(name,frames.length)
 const poses=hero.find(h=>h.id===sheet).frames
 for(const [i,k] of frames.entries()){
  const expected=poses[k].px.flat()
  assert.deepEqual(cells[i],[...Array(20).fill(0),...expected.slice(0,-20)],name+' '+poses[k].name)
  assert.equal(Math.floor(cells[i].findLastIndex(Boolean)/20),26)
 }
}
const carry=read('tinCarry',36),lift=read('tinLift',12)
const label=c=>c===58||c===59
for(let f=0;f<4;f++){
 for(let phase=0;phase<3;phase++)assert.equal(lift[3*f+phase].some(label),phase>0)
 for(let i=0;i<9;i++){
  const [x,y]=[[9,21],[17,14],[17,16],[5,16]][f]
  assert.ok(label(carry[9*f+i][x+20*(y-(i&1))]),'can grip '+[f,i])
 }
}
const overhead=read('overheadDrone',11,28,24)
for(const [i,k] of [0,11,null,2,3,9,4,5,10,6,7].entries()){
 if(k!==null)assert.deepEqual(overhead[i],field.frames[k].px.flat())
}
assert.equal(overhead[2][14+11*28],63)
assert.ok(!field.frames[10].sockets.lens)
const duel=read('battleDrone',9,64,56)
for(const [i,k] of [0,3,2,24,12,8,4,5,6].entries())assert.deepEqual(duel[i],battle.frames[k].px.flat())
console.log('PASS 168 movement and cue cels, 48 can poses, 11 field and 9 battle scanner poses')
