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
const label=c=>c===107||c===108
for(let f=0;f<4;f++){
 for(let phase=0;phase<3;phase++)assert.equal(lift[3*f+phase].some(label),phase>0)
 for(let i=0;i<9;i++){
  const [x,y]=[[9,21],[17,14],[17,16],[3,16]][f]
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

// The same 6x10 can belongs to the floor, hand and first free cel.
// Oblique angles retain the same ink area to within four pixels.
const spins=read('tinSpin',6,16,16)
const study=read('throwEast15',18,36,32)
const body=require('../station/art15/station')[0].frames[4].px.slice(12,22).map(row=>row.slice(9,15))
for(const [i,spin] of spins.entries()){
 const points=spin.flatMap((v,k)=>v?[[k%16,Math.floor(k/16)]]:[])
 assert.equal(points.length,i%3===0?56:52)
 for(const axis of [0,1]){
  const values=points.map(pt=>pt[axis])
  assert.equal(Math.max(...values)+Math.min(...values),axis===0?15:19)
 }
}
for(let y=0;y<10;y++)for(let x=0;x<6;x++){
 const v=body[y][x]
 assert.equal(spins[0][(y+5)*16+x+5],v)
 assert.equal(study[1][(y+20)*36+x+25],v)
}
for(const index of [7,8]){
 // On the release side the entire far edge stays uncovered.
 for(let y=0;y<10;y++)for(let x=3;x<6;x++){
  if(body[y][x])assert.equal(study[index][(16+y)*36+x+20],body[y][x])
 }
}
console.log('PASS enamel can, shared 6x10 body, 6 consistent spin silhouettes and stable landing anchor')
