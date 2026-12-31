// Revision 2 pack to the field renderer. All frame numbers are zero-based.
// Keep this pass after the other generators that slice the original sheets.
'use strict'
const assert=require('node:assert/strict')
const hero=require('./hero')
const [battle,field]=require('./optics')
const order=require('./hero-order.json')
const palette=require('./palette.json').map(s=>{
 const rgb=parseInt(s,16)
 return (rgb>>19)|((rgb>>11&31)<<5)|((rgb>>3&31)<<10)
})
const fieldOrder=['Observe','Open','Open','Track left','Track right','Shut',
                  'Fly left','Fly right','Away','Mark left','Mark right']
const battleOrder=['Observe','Angle left','Lock','Charge','Exposure','Reset',
                   'Angle right','Fly left','Fly right']

function encode(sheet,frame,shift=0){
 const {w,h}=sheet
 assert.ok(frame,sheet.id+' frame is missing')
 assert.equal(frame.px.length,h)
 assert.ok(frame.px.every(row=>row.length===w &&
   row.every(c=>Number.isInteger(c)&&c>=0&&c<128)),sheet.id+' '+frame.name)
 const pixels=Buffer.from(frame.px.flat())
 if(!shift)return pixels
 // The game places a 28 px cell by its bottom. Its standing boot ends
 // on row 26. The pack has the same boot on row 25 and two blank rows.
 assert.deepEqual(frame.root,[10,26])
 assert.ok(!pixels.subarray(-shift*w).some(Boolean),'clipped sole in '+frame.name)
 const out=Buffer.alloc(w*h)
 pixels.copy(out,shift*w)
 return out
}
function scanner(sheet,sequence){
 return sequence.map(name=>encode(sheet,sheet.frames.find(f=>f.name===name)))
}
module.exports=function install(src,emit){
 function original(name){
  const start=src.indexOf(' '+name+'[]={')
  assert.ok(start>=0,'missing '+name)
  return src.slice(src.indexOf('{',start)+1,src.indexOf('}',start))
            .split(',').map(s=>s.trim()).filter(Boolean).map(Number)
 }
 assert.equal(palette.length,128)
 assert.deepEqual(original('colors'),palette,'base.h/atelier.js palette differs from station art')
 function replace(name,frames,bytes,previous=original(name)){
  const data=Buffer.concat(frames)
  assert.equal(previous.length,bytes,name+' legacy stride')
  assert.equal(data.length,bytes,name+' pack stride')
  emit(name,data)
 }
 for(const [name,{sheet,frames}] of Object.entries(order)){
  const art=hero.find(s=>s.id===sheet)
  assert.deepEqual([art.w,art.h],[20,28])
  const count=/Blink$/.test(name)?4:/windup$/i.test(name)?8:36
  replace(name,frames.map(i=>encode(art,art.frames[i],1)),count*560)
 }
 const old=original('overheadDrone')
 const overhead=scanner(field,fieldOrder)
 // Field cels 1 and 2 used to differ only by the glare. Preserve exactly
 // that overlay on the new open lens. No new field flash is scheduled.
 for(let i=0;i<672;i++)if(old[672+i]!==old[1344+i])overhead[2][i]=old[1344+i]
 replace('overheadDrone',overhead,11*672,old)
 replace('battleDrone',scanner(battle,battleOrder),9*3584)
}
