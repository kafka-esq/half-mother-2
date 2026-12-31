// Scrolling battle textures. Each index stores depth, motif and a highlight
// lane. The GBA redraws only the row offsets and the 32 inks at run time.
'use strict'
module.exports=function(emit){
 const A=Buffer.alloc(7*128*368)
 for(let k=0;k<7;k++) for(let y=0;y<128;y++) for(let x=0;x<368;x++){
  const X=x%128,Y=y
  let u=(X+32)%64-32,v=(Y+32)%64-32
  let s=Math.sin(X*Math.PI/32),t=Math.cos(Y*Math.PI/32)
  const a=Math.atan2(v,u),r=Math.sqrt(u*u+v*v)
  let q
  switch(k){
   // Black enamel and oxidized copper. Double scallops and uniform braid.
   case 0:{
    const i=Math.abs(u),j=Math.abs(v)
    const d=Math.max(i*.95+j*.37,j*.95+i*.37)
    q=d+(Math.abs(i-j)<1?1.8:0)
    break}
   case 1:q=r+3.6*Math.sin(6*a+r/6)+2.4*t;break
   case 2:q=Math.abs(r-14)+4*Math.cos(a*2);break
   case 3:q=Y+8*s+Math.sin((X+Y)*Math.PI/16)*1.6+3*t;break
   case 4:q=u*2+Math.abs(v)+Math.sin((X-Y)*Math.PI/16)*2;break
   case 5:q=r+3*Math.sin(4*a)+4*s*t;break
   case 6:q=Y+6*s+3*Math.sin((X+Y)*Math.PI/32);break
  }
  let p=Math.floor(q+256)&15
  const lane=Number(((Math.floor((q+256)/16))&1))
  A[(k*128+y)*368+x]=128+p+lane*16
 }
 emit('ringPlate16',A)
 const faces=require('./art15/close')[0].frames
 let cast=[]
 for(let i=0;i<4;i++){
  const buf=Buffer.from(faces[i].px.flat())
  if(buf.length!==1936||Math.max(...buf)>=128)throw Error('portrait')
  cast.push(buf)
 }
 emit('combatFace16',Buffer.concat(cast))
}
