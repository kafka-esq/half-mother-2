// The clock hall and adjoining inspection bay. Each piece is an original
// indexed drawing from the supplied station kit, placed by its foot pin.
'use strict'
const [small,iron,bays,kiosk]=require('./station')
const {canvas}=require('./pixel')
const assert=require('node:assert/strict')
const handling=require('./handling')[0]
module.exports=function install(src,emit){
 function backdrop(id,w,h){
  const i=src.indexOf(' '+id+'[]={')
  assert.ok(i>0,id)
  const data=Buffer.from(src.slice(src.indexOf('{',i)+1,src.indexOf('}',i)).trim().replace(/,$/,'').split(',').map(Number))
  assert.equal(data.length,w*h,id)
  const c=canvas(w,h)
  for(let j=0;j<h;j++)c.px[j]=Array.from(data.subarray(w*j,(j+1)*w))
  return c
 }
 function write(id,C){
  const d=Buffer.from(C.px.flat());assert.ok(d.every(v=>v>0&&v<128),id)
  emit(id,d)
 }
 function mural(C,sheet,idx,x,y){
  const f=sheet.frames[idx]
  C.blit(f.px,x-f.root[0],y-f.root[1])
 }
 function cable(C,x,X,y,h,k){
  for(let i=x;i<=X;i++){
   const t=(i-x)/(X-x)
   C.p(i,y+Math.round(4*h*t*(1-t)),k)
  }
 }
 function marble(C,w,top,base){
  for(let y=top;y<base;y++){
   let z=y-top,d=Math.floor(z*.61)
   for(let x=0;x<w;x++){
    let ray=(x+d+16)%48
    const lit=ray>6&&ray<41&&(z>21||ray!==18&&ray!==29)&&z>4&&x+z>52&&x+z<w+26
    const a=(x+2*z+12)%48,b=(x-2*z+480)%48
    let c=lit?69:90
    if(lit&&(ray===7||ray===40))c=68
    if(a<2||b<2)c=lit?68:89
    if(a<2&&b<4)c=lit?67:65
    if(lit&&(a===2||b===2)&&(x+y)%16<4)c=70
    if(z<4)c=z===0?49:89
    if(z>=4&&z<8||y>=base-5&&y<=base-2)c=(z<10?[65,68,67,65][z-4]:[65,67,68,65][y-base+5])+(lit?1:0)
    if(x<10||x>=w-10&&w===240){
     let k=x<10?x:w-x-1
     c=[65,69,67,107,106,106,107,67,69,65][k]
     if(k===4||k===5)c=z%8===4?69:z%8===3||z%8===5?68:106
     if(z<3)c=64
    }
    C.p(x,y,c)
   }
  }
  // Small scuffs at the sill, broken reflections only at the wet edge.
  for(let i=0;i<w/30;i++){
   let x=14+i*28,y=top+14+i*11%37
   C.r(x,y,2+i%3,1,67);C.p(x+3,y-1,68)
  }
 }
 function bridge(C,offset,end){
  for(let col=0;col<end/48;col++)mural(C,bays,[2,0,3,1,2,1,0,2,0,3,1,0,2][col],col*48+24,79+offset)
  for(let i=0;i<end-44;i+=48){
   const h=7+(i/48%3)*4
   cable(C,i,i+47,1,h,48);cable(C,i,i+47,2,h-3,40)
  }
 }
 function shadow(C,x,y,n){
  C.r(x+1,y-1,n,1,65);C.r(x-1,y,n+2,1,64);C.r(x-3,y+1,n,1,89)
 }
 function pile(C,x,y){
  shadow(C,x-9,y,20);mural(C,small,1,x,y);mural(C,small,11,x+13,y+1)
 }
 // Preserve the 720px walk and the separate side gates. The first LCD
 // view has the uninterrupted arcade and clock. Booking windows remain
 // above the same occupied queue cells.
 let C=backdrop('concourse',720,256)
 let old=C.px.map(row=>row.slice())
 bridge(C,0,624);marble(C,621,80,224)
 for(let [x,y,X,Y] of [[224,72,595,118],[55,159,154,200],[357,159,441,198],[497,158,597,202],[267,161,328,207]]){
  for(let j=y;j<Y;j++)for(let i=x;i<X;i++){
   const c=old[j][i]
   if(c<65||c>71)C.p(i,j,c)
  }
 }
 // Booking stalls, then wall furniture and the two hooks of the clock.
 for(let x of [20,221,405,586])mural(C,iron,9,x,38)
 for(let x of [78,161,315,371,450,548])mural(C,iron,5,x,34)
 for(let x of [120,500]){
  mural(C,iron,3,x,38);mural(C,iron,4,x,56)
 }
 for(let x of [210,389,572])mural(C,iron,10,x,41)
 for(let x of [213,421,578])mural(C,iron,8,x,81)
 for(let x of [270,342]){
  shadow(C,x-28,81,55);mural(C,kiosk,x===270?0:1,x,81)
 }
 mural(C,iron,11,458,64)
 shadow(C,4,86,55);mural(C,kiosk,0,32,86)
 shadow(C,72,83,95)
 mural(C,iron,0,96,83);mural(C,iron,2,144,83);mural(C,small,8,142,81)
 mural(C,small,0,122,85);mural(C,small,9,19,88);pile(C,48,84)
 shadow(C,461,83,95);mural(C,iron,0,485,83);mural(C,iron,2,533,83)
 mural(C,small,0,519,85);mural(C,small,2,540,76)
 for(let [x,y] of [[180,107],[363,163],[477,190]])mural(C,small,2,x,y)
 for(let x of [194,434,578])for(let j=0;j<6;j++)C.r(x-j,159+j,13,1,65)
 // Higher-contrast threshold tucked outside the lane.
 for(let x=0;x<621;x++)for(let j=0;j<7;j++)C.p(x,217+j,[65,69,106,x%8<2?70:107,106,69,65][j])
 write('concourse',C)

 // The next bay is shallower. The wall is one complete tile behind the
 // can and bin. Keep the side lane, the guard's step and the shot clear.
 C=backdrop('terminal2',240,160)
 bridge(C,-18,240);marble(C,240,61,147)
 for(let x of [19,220])mural(C,iron,9,x,37)
 for(let x of [73,166])mural(C,iron,5,x,33)
 mural(C,iron,3,120,38);mural(C,iron,4,120,55)
 mural(C,iron,10,208,43);mural(C,iron,11,215,61)
 mural(C,iron,8,72,62);shadow(C,3,64,54);mural(C,kiosk,1,31,64)
 shadow(C,94,65,68);mural(C,iron,0,117,65);mural(C,iron,2,156,65);mural(C,small,8,136,64)
 mural(C,small,9,18,69);mural(C,small,1,49,68)
 mural(C,small,2,209,91)
 mural(C,iron,0,147,172);mural(C,iron,2,195,172);mural(C,small,11,190,161)
 for(let i=0;i<117;i++){
  C.p(i,149,68);C.p(i,150,74);C.p(i,151,107);C.p(i,152,i%8===3?71:106)
 }
 write('terminal2',C)
 // Warm plank surrounds and brass bezels make this an adjoining workroom.
 // Preserve the blind, switched monitor, window, latch and crate geometry.
 C=backdrop('terminal1',240,160)
 for(let i=0;i<20;i++)for(let x of [4,225]){
  let y=52+i*4
  C.r(x,y,11,1, i%2?43:44)
  if(i%4===2)C.r(x+3,y,5,1,69)
 }
 for(let x of [16,221]){
  for(let y of [52,111,142]){
   C.r(x-1,y,4,1,72);C.r(x,y+1,2,1,45);C.p(x,y,77)
  }
 }
 for(let [x,y] of [[51,61],[70,122],[176,136]]){
  C.r(x,y,5,1,89);C.p(x+3,y-1,91)
 }
 write('terminal1',C)
 // Luggage takes the same wall slots as the inspectable tags.
 C=backdrop('longCar',432,160)
 mural(C,small,0,41,50);mural(C,small,8,144,48)
 mural(C,small,1,197,49);mural(C,small,11,319,50)
 mural(C,small,2,38,152);mural(C,small,9,330,157)
 for(let i=0;i<7;i++)for(let x of [120,290]){
  C.r(x-2*i,57+i,3,1,89)
 }
 write('longCar',C)
 // An open door in the right wall reads as the exit during the inspection.
 for(let [id,n] of [['hallBird15',[12,13,14,15]],['hallCase15',[0,1,11]]]){
  emit(id,Buffer.concat(n.map(i=>Buffer.from(small.frames[i].px.flat()))))
 }
 const bin=iron.frames[6].px
 emit('hallBin15',Buffer.from(bin.slice(16,38).flatMap(row=>row.slice(15,33))))
 emit('throwEast15',Buffer.concat(handling.frames.map(f=>Buffer.from(f.px.flat()))))
}
