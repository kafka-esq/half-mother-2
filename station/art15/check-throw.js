// Project-specific assertions. Coordinates and thresholds describe this take.
'use strict'
const assert=require('node:assert/strict')
const {canvas}=require('./pixel')
const {drawHead}=require('./hero')
const sheet=require('./handling')[0]
const path=[[8,21],[6,20],[5,20],[5,21],[6,21],[8,22]]
let [start,release]=[0,0]
for(const [n,f] of sheet.frames.entries()){
 const {px,root,sockets:{crown,freeHand,hand,prop},events,ticks}=f
 assert.deepEqual(root,[12,30])
 let skull=canvas(36,32)
 const [hx,hy]=[crown[0]-8,crown[1]]
 drawHead(skull,2,hx,hy,false,n===10)
 for(let y=hy+11;y<=hy+15;y++)for(let x=hx;x<=hx+12;x++){
   if(skull.px[y][x])assert.ok(![81,82,83,84].includes(px[y][x]),'sleeve colour on lower face '+n+' '+x+','+y)
 }
 if(n>=11&&n<=16){
   assert.deepEqual(freeHand,path[n-11])
   assert.ok([77,78,109].includes(px[freeHand[1]][freeHand[0]]))
   if(n>=12&&n<=14)assert.equal(px[23][freeHand[0]],0,'keep hand and rear leg separated in extension')
 }else assert.equal(freeHand,undefined)
 if(n>=4&&n<=12)assert.deepEqual([hand[0]-prop[0],hand[1]-prop[1]],[-3,1])
 if(n===4)assert.deepEqual(events,[{tick:0,op:'attach',socket:'prop'}])
 if(n===13){
  assert.deepEqual(events,[{tick:0,op:'release',socket:'prop'}])
  assert.deepEqual(prop,[30,15])
  release=start
 }
 start+=ticks
}
assert.equal(start,124)
assert.equal(release,81)
console.log('PASS • 18 poses, 6 visible free-hand markers, fixed grip, release tick',release,'of',start)
