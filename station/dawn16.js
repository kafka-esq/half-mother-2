// Commuter view in the last seconds of the opening. Five speeds from
// distant sun to telegraph pole. Each hand-authored shape stays on the
// 1px grid. Precomposing the moving strips keeps the cadence of the eye.
'use strict'
module.exports = function(emit){
 const W=196,H=48,strip=Buffer.alloc(W*H*128)
 const roofs=[11,10,6,5,7,10,12,8,9,7,5,12,10,10,8,12,7,8,6,11,10,9,7,8]
 const tenements=[7,11,10,15,13,10,9,15,8,10,13,11,15,9,6,10,8,7]
 for(let t=0;t<128;t++){
  const put=(x,y,n)=>{if(x>=0&&x<W&&y>=0&&y<H)strip[t*W*H+y*W+x]=160+n}
  const box=(x,y,w,h,c)=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++)put(x+i,y+j,c)}
  for(let y=0;y<H;y++)box(0,y,W,1,y<4?2:y<10?3:y<15?4:y<19?5:y<22?6:y<27?7:8)
  const sun=125-(t>>4),widths=[9,9,9,8,8,7,6,5,4,2]
  for(let y=-9;y<=9;y++){
   let r=widths[Math.abs(y)]
   box(sun-r,20+y,r*2+1,1,y<3?10:9)
  }
  for(const [x,y,w] of [[2,19,26],[8,18,31],[49,14,28],[64,13,22],[101,23,20],[134,16,29],[155,17,12],[178,22,23]]){
   box(x-Math.floor(t/12),y,w,1,y<16?5:y===23?8:7)
  }
  // The high silhouette and its two asymmetrical spires.
  let tower=92-(t>>2)
  box(tower-5,18,11,16,3);box(tower-3,9,7,14,3)
  box(tower-2,5,2,11,3);box(tower+1,3,2,11,3);box(tower+3,12,1,6,5)
  box(tower-2,13,1,11,2);put(tower,16,6)
  for(let i=0;i<roofs.length;i++){
   let x=i*11-(t>>2),y=34-roofs[i]
   box(x,y,11,14,3);box(x+2,y-1,4,2,3)
   if(i%4===0)box(x+3,y-5,2,6,3)
   if(i%2)box(x+4,y+2,2,2,5)
  }
  for(let i=0;i<tenements.length;i++){
   let x=i*20-t,y=39-tenements[i]
   box(x,y,20,30,1);box(x+1,y-1,18,1,2);box(x+13,y-4,3,4,1)
   if(i%3===1){box(x+5,y-7,1,8,1);box(x+3,y-6,5,1,1)}
   for(let r=0;r<2;r++)for(let n=0;n<4;n++){
    let g=(37*i+53*n+17*r)%13
    box(x+2+4*n,y+2+4*r,2,2,g<2?7:g<4?4:2)
   }
  }
  for(let x=0;x<W;x++){
   let u=(x+2*t+6)%164-82
   put(x,11-((u*u)>>10),1)
   if(x<48||x>151)put(x,14-((u*u)>>10),2)
  }
  for(let i=0;i<3;i++){
   let x=156+164*i-2*t
   box(x,0,3,48,0);box(x-5,4,13,2,0)
   box(x-4,2,2,2,1);box(x+5,2,2,2,1)
   for(let j=1;j<=4;j++){put(x-j,10-j,0);put(x+2+j,10-j,0)}
  }
  box(0,33,196,2,1);box(0,35,196,1,3)
  for(let x of [0,59,131,192]){
   box(x,0,5,H,0);box(x+5,0,1,H,1);box(x+5,4,1,19,4)
   for(let j=0;j<3;j++){box(x+5,j,3-j,1,0);box(x-j-3,45+j,3+j,1,0)}
  }
 }
 emit('window16',strip)
}
