'use strict'
const assert=require('node:assert/strict')
const [alyx,barney,police,traveller,porter]=require('./cast')
const [faces]=require('./close')
// Ports for the field and dialogue rigs. Front row has blank space under
// soles so characters keep their world position through a change of pose.
module.exports=function install(emit){
 function actor(sheet,ids){
  return Buffer.concat(ids.map(i=>{
   const f=sheet.frames[i]
   assert.deepEqual(f.root,[14,26]);assert.equal(f.px.findLastIndex(row=>row.some(Boolean)),25)
   const cel=Buffer.from(f.px.flat())
   assert.equal(cel.length,784);assert.ok(cel.every(c=>c<128))
   cel.copyWithin(28,0,756);cel.fill(0,0,28)
   return cel
  }))
 }
 const stride=[6,7,8,9,5,16,17,18,19,15,1,2,3,4,0,11,12,13,14,10]
 emit('visitor15',actor(alyx,stride))
 emit('duty15',actor(police,stride))
 emit('kkAlyx11',actor(alyx,[0,20,21,23,24,10,16,17,18,19,15,15,6,7,8,9,5,29]))
 emit('warden',actor(police,[0,0,20,20]))
 emit('mate',actor(barney,[0,21,20,26]))
 for(const [n,artist] of [['watch',porter],['letter',traveller],['quiet',barney],['baton',police]]){
  emit(n+'15',actor(artist,[0,20,21,22,23,24,25,26,27,28,29]))
 }
 for(const [name,keys,bg] of [
   ['rescuePortrait',[4,5,6,7],49],['port3',[8,9,10,11],50],
   ['port2',[12,14,13,15],88],['kkEliPortrait11',[20,21,22,23],49],
   ['kleinerPortrait',[24,25,26,27],50],['port1',[28,29,30,31],104]
 ]){
  emit(name,Buffer.concat(keys.map(i=>{
   let cel=Buffer.from(faces.frames[i].px.flat().map(c=>c||bg))
   assert.equal(cel.length,1936);assert.ok(cel.every(c=>c>0&&c<128))
   return cel
  })))
 }
}
