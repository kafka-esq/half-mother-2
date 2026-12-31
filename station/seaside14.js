// Highway 17, all coordinates 1:1 on the LCD. Feet travel along y=92..145.
// Salt-bleached sea, ochre brick and blue iron. Keep the most saturated
// colours for things above road level. Light arrives from upper left.
;(()=>{
 let state=1183
 function pick(n){state=state*16807%2147483647;return state%n}
 const rows=(x,y,u,...colors)=>colors.forEach((c,i)=>r(x,y+i,u,1,c))
 const cols=(x,y,v,...colors)=>colors.forEach((c,i)=>r(x+i,y,1,v,c))
 function line(c,...xy){for(let i=2;i<xy.length;i+=2)l(xy[i-2],xy[i-1],xy[i],xy[i+1],c)}
 // The tips of a broken hull and the planes of the headland need sharper
 // corners than the round skyline. Fill the artist's integer contour.
 function slab(c,...v){
  let hi=160,lo=0
  for(let i=1;i<v.length;i+=2){hi=Math.min(hi,v[i]);lo=Math.max(lo,v[i])}
  for(let y=hi;y<lo;y++){
   let cut=[]
   for(let i=0,j=v.length-2;i<v.length;j=i,i+=2){
    if((v[i+1]<=y)==(v[j+1]<=y))continue
    cut.push(Math.round(v[j]+(v[i]-v[j])*(y-v[j+1])/(v[i+1]-v[j+1])))
   }
   cut.sort((a,b)=>a-b)
   for(let j=0;j<cut.length;j+=2)r(cut[j],y,cut[j+1]-cut[j],1,c)
  }
 }
 function gull(x,y,size=1){
  let c=size>1?50:115
  for(let n of [-1,1]){
   l(x,y,x+n*size,y-size,c)
   l(x+n*size,y-size,x+n*(size+1),y-size,c)
   if(size>1)p(x+3*n,y-size+1,116)
  }
 }
 function sea(width,focus){
  start(width,160,84)
  rows(0,6,w,84,85);r(0,7,w,14,85);r(0,20,w,14,86);r(0,32,w,14,55)
  for(let n=0;n<width;n+=80+pick(50)){
   let x=n-22,y=11+pick(17),d=11+pick(20)
   for(let j of [1,4,7,11,16,21,24,30,36]){
    let z=2+pick(4);o(x+j,y-2+(j%3),z+3,z,118)
   }
   r(x-5,y,d+28,4,118)
   r(x-9,y+3,d+37,2,86);r(x-16,y+3,4,1,118)
   r(x-3,y+2,19,1,86);r(x+9,y+2,d+21,1,87)
   r(x+22,y,d,1,87)
  }
  // Two separate headlands and a smudge of distant conifers.
  for(let i=0;i<2;i++){
   let a=0,y=30
   for(let x=0;x<w;x+=a){
    a=9+pick(24)
    let Y=30+6*i+pick(6)-Math.floor(Math.cos((x+a+132*i)/43)*4)
    slab(i?116:117,x,y,x+a,Y,x+a,47,x,47)
    if(i&&Y<39)for(let t=x;t<x+a;t+=3+pick(4)){
     let u=2+pick(6),z=y+Math.round((t-x)*(Y-y)/a)
     r(t,z-u,1,u+2,116);if(u>4)r(t-1,z-u+3,3,u-2,116)
    }
    y=Y
   }
  }
  r(0,45,w,39,84);r(0,45,w,1,117);r(0,56,w,10,83)
  r(0,65,w,21,18);r(0,73,w,12,19)
  for(let i=0;i<width*3/4;i++){
   let x=pick(w),y=46+pick(31)
   r(x,y,2+pick(10),1,y<55?pick(3)?85:86:y<65?84:pick(2)?19:84)
  }
  for(let j=0;j<45;j++){
   let u=2+pick(14),y=45+pick(26),x=focus+pick(6+y-36)-pick(6+y-36)
   r(x-(u>>1),y,u,1,pick(3)?86:95)
  }
 }
 function jetty(x,y,width){
  for(let i=x+2;i<x+width;i+=12){
   cols(i,y,13,50,49);r(i,y-2,2,2,50);r(i-2,y+13,6,1,84)
   if(i+12<x+width)l(i+1,y+8,i+11,y+1,50)
  }
  rows(x,y,width,91,50,49)
 }
 function hull(x,y,derelict=false){
  // Listing cargo ship with an exposed waterline and an angled bow.
  const d=derelict?1:0,C=d?49:50,T=d?98:66
  function at(X,Y,u,v,c){r(x+X,y+Y,u,v,c)}
  function run(c,...xy){for(let i=0;i<xy.length;i+=2){xy[i]+=x;xy[i+1]+=y}line(c,...xy)}
  for(let j=0;j<68;j++){
   let edge=Math.min(2+j,9,67-j),cap=(j<6?-1:j<52?1:0)+Math.floor((j-3)*d/15)
   at(j,cap,1,edge,C)
   if(j<64)at(j,cap,1,1,67)
   if(edge>7){at(j,cap+6,1,2,T);at(j,cap+5,1,1,66)}
  }
  for(let j=0;j<5;j++){
   at(3+j*4,1+d,2,1,91)
   at(22+j*8,-2+d*(j>>1),7,4,[67,90,115,66,50][j])
   at(22+j*8,-2+d*(j>>1),6,1,91)
  }
  at(6,-8,11,9,51);at(6,-7,8,6,92);at(4,-9,14,2,50);at(4,-8,9,1,68)
  for(let j=0;j<4;j++)at(7+j*2,-6,1,2,49)
  at(12,-14,4,5,T);at(11,-15,6,2,49)
  at(7,-18,1,9,C);at(5,-15,6,1,C);at(8,-11,2,2,91)
  run(C,20,0,20+3*d,-17,19+3*d,-17)
  run(C,52,3,53+4*d,-11)
  run(115,18,-2,20+3*d,-16,27,-8,39,-5,49,-5,53+4*d,-10,61,d)
  if(d){
   run(49,42,1,49,-9,54,-3);at(33,2,3,1,116)
   at(49,6,4,1,66);at(50,7,2,3,66)
  }
  for(let n=0;n<14;n++)at(pick(61),8+pick(4),2+pick(7),1,pick(3)?18:84)
 }
 function cliff(x,y,X,Y){
  // Chalk benches shoulder to shoulder, with the dark sides facing east.
  let n=0
  for(let i=x;i<X;){
   let u=16+pick(22),t=y+Math.round((Y-y)*(i-x)/(X-x))+pick(5)-2,d=84-t
   let k=5+pick(4),f=5+pick(6)
   slab(67,i,t,i+u-5,t-1,i+u,t+5,i+u+6,84,i-6,84,i-2,t+k)
   slab(69,i,t,i+u-f,t,i+u-5,t+k,i+u-2,72,i+u-8,84,i-5,84,i-1,t+k)
   slab(70,i,t+2,i+u-f,t+1,i+u-f-4,t+6,i+4,t+6,i-2,t+k+5)
   slab(68,i+u-f,t+1,i+u-4,t+4,i+u-3,75,i+u-9,84,i+u-f-2,t+k+9)
   line(67,i+u-f,t+3,i+u-f-3,t+k+5,i+u-f-4,t+k+6)
   if(d>24){
    slab(68,i+2,t+k+4,i+6,t+k+2,i+5,71,i,78)
    line(70,i,t+k+6,i+1,t+k+9,i,72)
    line(67,i+3,78,i+6,70,i+13,67)
   }
   for(let j=0;j<4;j++)r(i+pick(u-9),t+5+pick(9),1+pick(5),1,j?68:70)
   for(let j=0;j<u;j++){
    let v=t-3+(((j+n*3)>>2)%3==0?1:0)
    r(i+j,v,1,4,22);p(i+j,v,pick(4)?23:22)
   }
   i+=u;n++
  }
 }
 function rock(x,y,u=13,h=7,C=65){
  slab(C,x,y,x+2,y-h+3,x+5,y-h,x+u-4,y-h+1,x+u,y-1,x+u-1,y+1,x+3,y+1)
  slab(C+2,x+1,y-1,x+3,y-h+3,x+5,y-h+1,x+u-5,y-h+2,x+u-8,y-2)
  line(C+3,x+2,y-3,x+4,y-h+2,x+u-6,y-h+1)
  if(u>12)line(C+1,x+u-6,y-h+2,x+u-4,y-2,x+u-2,y-1)
 }
 function grass(x,y,c=22,h=5){
  for(let i=-4;i<=4;i+=2){
   let top=y-Math.max(1,pick(h)+2-(Math.abs(i)>>1))
   l(x+(i>>1),y,x+i,top,c)
   if(i<3)l(x+(i>>1),y,x+i,top+2,23)
  }
  r(x-4,y,9,1,c)
 }
 function scrub(x,y,w){
  r(x,y,w,90-y,22)
  for(let m=x;m<x+w;m+=4+pick(6)){
   let u=4+pick(6),v=pick(5)+3
   o(m,y,u,v,22);o(m-1,y-v+2,u-2,2,23)
   if(pick(2))r(m-1,y-v+1,3,1,54)
  }
 }
 function fir(x,y,u,c=49,lit=50){
  r(x,y-u,2,u,c)
  let size=2
  for(let j=4;j<u-1;j+=4){
   for(let t=0;t<5;t++){
    let k=(size*t+2)>>2
    r(x-k,y-u+j+t-2,1+2*k,1,c)
    if(t>2&&k)r(x-k,y-u+j+t-3,k,1,lit)
   }
   size+=pick(2)+1
  }
 }
 function mast(x,v,y=86){
  cols(x,v,y-v,49,68,66,49)
  for(let j of [2,9]){
   let t=x-(j===2?6:9)
   rows(t,v+j,2*(x-t)+4,67,49)
   for(let m of [t+2,2*x+1-t]){r(m,v+j-3,2,3,49);p(m,v+j-3,116)}
  }
  r(x,v-3,4,5,49);r(x,v-3,4,1,91)
  b(x-2,v+14,8,10,50,49);r(x-1,v+15,3,8,115);r(x-1,v+16,3,2,116)
  for(let j of [5,10,33])r(x,v+j,4,1,49)
 }
 function gate(x,y,len){
  for(let n=x;n<=x+len;n+=15){
   cols(n,y,10,49,91,67,49)
   r(n,y,4,1,52);r(n,y+2,4,2,49)
   if(n+15<=x+len)rows(n,y+2,15,92,67,49)
  }
 }
 function wear(y,u){
  for(let i=0;i<w/12;i++){
   let x=pick(w),v=y+pick(u)
   let old=a[x+w*v]
   r(x,v,1+pick(6),1,old-1)
   if(pick(2))r(x-3,v+2,1+pick(4),1,old-1)
   if(!pick(4))r(x-1,v+1,1+pick(3),1,old+1)
  }
 }
 function sand(){
  r(0,79,w,81,70)
  for(let x=0;x<w;x+=2){
   let y=76+Math.round(Math.sin(x/38)*3+Math.cos(x/17)*2)
   r(x,y,2,10,70);r(x,y,2,2,71)
  }
  for(let j=0;j<2;j++)for(let x=0;x<w;x+=1){
   let y=136+Math.round(Math.sin(x/61)*5+Math.sin((x+55)/35)*4)+j*9
   if(x<87||x>329||pick(8))r(x,y,1,2,69)
   p(x,y+1,pick(4)?70:69)
  }
  wear(90,60)
 }
 // Backlit poles and trusses project onto the ground plane. Remap the
 // existing sand and road marks once, preserving their wear and seams.
 function groundLight(kind){
  const shadow=kind===1?{90:89,91:90,92:91,93:92,68:67,89:64}:
                        {67:66,68:67,69:68,70:69,71:70}
  const shade=(x,y)=>{
   if(x<0||x>=w||y<86||y>=149)return
   const k=x+w*y
   a[k]=shadow[a[k]]??a[k]
  }
  const shafts=[[94,175],[86,242,383],[132,314]][kind]
  for(const x of shafts){
   const len=kind===1?45:33
   for(let t=0;t<len;t++){
    const u=x+Math.round(t*.61),y=86+t
    for(let i=0;i<3;i++)shade(u+i,y)
    if(t>len-5&&t<len-2)for(let i=-7;i<11;i++)if(i<0||i>2)shade(u+i,y)
   }
  }
  for(const [x,end,length] of [[[0,115,17],[124,196,14],[215,354,7],[406,479,9]],
     [[2,77,12],[244,367,15],[551,639,10]],
     [[0,102,17],[153,297,17],[335,364,7],[438,475,7]]][kind]){
   for(let t=0;t<length;t++)for(let u=x;u<end;u++)shade(u+(t>>1),86+t)
  }
  // Near the slipway the arm casts a shallow lattice, broken into
  // trapezoids to read as shadow even when the buggy crosses it.
  if(!kind){
   for(let i=0;i<106;i++){
    const y=102+Math.floor(i/9),x=184+i
    const dy=i%12<6?i%12:12-i%12
    for(let j of [0,1,2+dy,9,10])shade(x,y+j)
   }
  }
  // Dry gravel seams and sand collected beside the faded wheel marks.
  if(kind!==1){
   for(let n=0;n<12;n++){
    const x=(n*137+33)%w,y=110+(n*29)%33
    const c=kind===2?68:69
    line(c,x,y,x+5,y,x+9,y-2,x+20,y-2)
    r(x+4,y+1,6,1,c+2);r(x+13,y-1,4,1,c+2)
    p(x+24,y-3,c);r(x+26,y-3,3,1,c)
   }
  }
 }
 function path(asphalt=false){
  r(0,82,w,78,asphalt?69:68)
  if(!asphalt){
   for(let x=0;x<w;x+=2){
    let y=90+Math.round(Math.sin(x/50)*5+Math.sin(x/24)*3)
    r(x,y,2,66,69)
    if(!pick(3))r(x,y-pick(5),2,3,69)
   }
   wear(94,57)
   return
  }
  // Soft bends keep the full drivable channel open, even at a crest.
  for(let x=0;x<w;x++){
   let bend=Math.round(3*Math.sin(x/58)+2*Math.sin((x+18)/94))
   let y=96+bend,edge=pick(4)
   r(x,y-4-edge,1,53+edge+pick(4),68)
   r(x,y-2,1,50,89)
   r(x,y,1,46,90)
   for(let t of [y+2,y+44]){
    if(x%140<124||pick(4))p(x,t,92)
    if(!pick(4))p(x,t,91)
   }
   let joint=(x+10)%62
   if(joint<31&&!(x>208&&x<219)){
    p(x,y+22,pick(12)?93:91);p(x,y+23,pick(8)?92:90)
   }
  }
  for(let [x,y] of [[72,120],[435,131]]){
   line(89,x-8,y-9,x-6,y-6,x,y-3,x-1,y-2,x+4,y+2,x+9,y+3,x+12,y+6)
   line(89,x-2,y-4,x-2,y-8,x+2,y-10)
  }
  line(89,182,135,193,138,197,136,196,132,202,129,209,129)
  line(89,193,138,199,141)
  line(89,356,100,367,99,375,101,378,100,386,101)
  line(89,512,125,508,126,499,122,497,117,488,117)
  line(89,496,116,499,111,510,109)
  line(89,614,96,609,100,611,105,608,107,617,110,620,114)
  wear(105,32)
 }
 function verge(){
  for(let x=0;x<w;x+=2){
   let y=151+Math.round(Math.sin(x/20)*2+Math.sin(x/81)*3)
   r(x,y,2,160-y,22);r(x,y-1,2,3,23)
  }
  for(let x=0;x<w;x+=6+pick(17)){
   let y=154+Math.round(Math.sin(x/20)*2+Math.sin(x/81)*3)
   if(pick(2))rock(x,y,9+pick(10),4+pick(4))
   else grass(x,y,22,4)
   if(!pick(4))grass(x+2,y+5,49)
  }
 }
 function window(x,y,u=12,v=16,lit=false,broken=false){
  // Deep inset and pale return on the wall. Split the reflection with a
  // horizontal muntin rather than scattering white chips across the pane.
  r(x-1,y,u+2,v+3,67)
  b(x,y,u,v,49,48);r(x+1,y+1,u-2,1,91);r(x+1,y+1,1,v-2,92)
  let M=x+(u>>1),N=y+(v>>1)
  r(x+2,y+2,u-3,v-3,lit?77:50)
  r(x+2,y+2,u-3,(v>>1)-1,lit?62:115)
  for(let i=0;i<3;i++)r(x+2,y+3+i,4-i,1,lit?95:116)
  r(x+2,N,u-3,1,49);r(M,y+2,1,v-3,49)
  if(broken){
   r(M+1,N+1,u-(u>>1)-2,v-(v>>1)-2,113)
   line(113,M+2,N-1,M+4,N-4,M+2,N-5)
   p(M+2,N-2,117)
  }
  rows(x-1,y+v,u+2,93,65)
 }
 function door(x,y,wide,C=99){
  let v=87-y
  r(x-wide-3,y-2,wide*2+7,v+2,66)
  b(x-wide-2,y-1,wide*2+5,v+1,49,48)
  r(x-wide-1,y,wide*2+2,v,65)
  r(x-wide,y+1,wide*2+1,v-1,112)
  // Recessed door, open a crack, bright brass pin under the sidelight.
  r(x-wide+3,y+2,wide*2-3,v-2,C-1)
  for(let i=x-wide+4;i<x+wide+1;i+=4)r(i,y+3,3,v-5,C)
  r(x-wide+4,y+4,wide*2-5,1,C+1)
  b(x-wide+4,y+5,wide*2-5,7,51,65)
  r(x-wide+5,y+6,wide*2-7,2,77)
  for(let i=x-wide+7;i<x+wide-2;i+=4)r(i,y+6,1,5,65)
  b(x-wide+4,y+17,4,3,62,65);p(x-wide+5,y+18,95)
  rows(x-wide-4,y-3,wide*2+9,94,68,49)
  rows(x-wide-3,86,wide*2+7,91,68,65)
  rows(x-wide-5,89,wide*2+11,70,67)
 }
 function tiles(x,y,U,D,C=98){
  for(let i=0;i<D;i++){
   let s=2*Math.floor(i/3),u=U-s*2
   let X=x+s,Y=y-i
   r(X,Y,u,1,i%4===0?C:C+1)
   if(i%4===2)for(let j=X+2+pick(6);j<X+u-5;j+=7+pick(7)){
    r(j,Y,4,1,pick(3)?C+2:C);p(j-1,Y,C)
   }
   p(X,Y,49);p(X+u-1,Y,49)
  }
  rows(x+2*Math.floor((D-1)/3),y-D,U-4*Math.floor((D-1)/3),49,C+2)
  rows(x-2,y,U+4,C+2,65,49);r(x+2,y+3,U-4,2,66)
 }
 function chimney(x,y,H){
  b(x,y,10,H,99,49);r(x+1,y+2,5,H-3,100)
  for(let i=y+4;i<y+H-1;i+=5){r(x+1,i,4,1,76);r(x+2,i-2,3,1,98)}
  rows(x-1,y,12,49,67,65,49);r(x,y+1,8,1,92)
 }
 function boards(x,y,U,H,C=69){
  b(x,y,U,H,C,49)
  for(let j=y+3;j<y+H-1;j+=5){
   r(x+1,j,U-2,1,C-1);r(x+1,j+1,U-2,1,C+1)
   let a=x+2+pick(U-10)
   r(a,j-1,3,1,C-1);r(a+2,j,2,1,C)
   if(pick(2))p(a+7,j-2,C-1)
  }
  r(x+U-10,y+1,9,H-2,C-2)
  cols(x+1,y+1,H-2,C-1,C+1,C)
 }
 function stones(x,y,U,H,C=68){
  b(x,y,U,H,C,49)
  for(let j=y+1;j<y+H-2;j+=6){
   let i=x+1
   while(i<x+U-1){
    let u=Math.min(5+pick(12),x+U-1-i)
    if(u>2){
     let t=pick(5)==0?C+1:C
     r(i,j,u-1,5,t);r(i+1,j,u-2,1,t+1)
     if(!pick(3))r(i+1,j+2,3,1,C-1)
    }
    r(i+u-1,j,1,6,C-1);r(i,j+5,u,1,C-1)
    i+=u
   }
  }
 }
 function crate(x,y,u=13){
  b(x,y-u,u,u,66,49)
  for(let j=x+2;j<x+u-1;j+=3)r(j,y-u+1,2,u-2,68)
  r(x+1,y-u+1,u-2,1,70);r(x+1,y-2,u-2,1,67)
  for(let i=0;i<2;i++)l(x+2,y-3+i,x+u-3,y-u+2+i,i?65:69)
 }
 function lamp(x,y){
  b(x-3,y-3,7,3,91,49)
  q(x-3,y-1,7,6,49);q(x-2,y,5,4,62)
  r(x-1,y+1,3,2,95);r(x-2,y+4,5,1,65)
 }
 function wheel(x,y,tyre=false){
  let pal=tyre?[49,50,49,48]:[49,71,109,49]
  for(let j=0;j<4;j++)o(x,y,7-j,7-j,pal[j])
  if(tyre){o(x,y,3,3,66);o(x,y,2,2,65);r(x-3,y-6,5,1,115)}
  else{
   o(x,y,3,3,67)
   r(x-1,y-6,3,2,103);r(x-1,y+5,3,2,103)
   r(x-6,y-1,2,3,103);r(x+5,y-1,2,3,103)
  }
 }
 function beam(x,y,X,Y,shade=98){
  let side=Math.abs(Y-y)>Math.abs(X-x)?1:0
  for(let i=-2;i<3;i++){
   let c=[49,shade+2,shade+1,shade,49][i+2]
   l(x+i*side,y+i*(1-side),X+i*side,Y+i*(1-side),c)
  }
 }
 function dockCrane(){
  // Two connected A frames, a rear winch and a cantilevered operator's cab.
  let X=275
  for(let [x,dx] of [[161,-14],[181,14]]){
   beam(x,50,x+dx,86,65)
   b(x+dx-5,81,11,7,66,49);r(x+dx-4,82,8,1,91)
  }
  beam(149,80,183,57,65);beam(193,81,157,57,65)
  for(let [x,dx] of [[160,-17],[186,16]]){
   beam(x,54,x+dx,87,98)
   b(x+dx-6,82,13,7,66,49);r(x+dx-5,83,11,1,91)
   b(x+dx-4,80,9,4,99,49)
  }
  rows(143,50,56,101,98,98,49,67,65,49)
  b(154,45,37,7,65,49);r(156,46,33,2,67)
  // The two stays rise to the sheave at x=275, y=14. The rig is dynamic.
  line(49,136,26,167,2,199,4,274,12);line(65,138,26,167,4,201,6,273,13)
  line(49,165,3,174,21,176,33)
  beam(167,5,153,33,98);beam(168,5,184,35,98)
  b(163,2,8,5,67,49);r(164,3,5,1,77)
  for(let j=0;j<8;j++){
   let t=187+j*11,u=190+j*11,n=38-3*j
   line(65,t,n,u,n-8,t+11,n-3)
   line(100,t+1,n,u+1,n-8,t+12,n-3)
  }
  beam(185,40,275,16,98);beam(185,30,274,10,98)
  for(let i=0;i<8;i++){p(187+11*i,39-3*i,66);p(188+11*i,38-3*i,70)}
  b(271,9,9,9,99,49);o(275,14,4,4,49);o(275,14,3,3,67);o(275,14,2,2,49);p(275,13,92)
  // Windlass housing
  b(129,24,55,23,99,49)
  r(130,25,51,3,101);r(130,28,41,15,100)
  rows(128,23,55,49,101,100)
  cols(131,28,14,98,76,98)
  for(let j=0;j<4;j++)rows(136,30+3*j,13,65,98,100)
  for(let j of [152,166,173])cols(j,28,16,98,101)
  for(let j=0;j<4;j++)l(158+j,30,154+j,35,62)
  r(130,43,45,2,98);r(146,44,4,2,73)
  b(174,20,26,27,100,49);b(176,22,22,16,49,65)
  for(let j of [177,184,191]){
   r(j,23,6,13,50);r(j,23,6,6,115)
   line(116,j,27,j+4,23,j+5,23)
  }
  rows(171,18,31,49,93,67,65)
  b(181,14,5,5,125,49);r(182,15,2,2,62)
  r(175,38,23,4,101);r(178,40,9,1,62);r(175,44,20,1,98)
  rows(124,46,82,49,69,66,49)
  for(let i=122;i<165;i+=9)r(i,36,1,11,49)
  rows(122,36,40,49,67);r(122,41,39,1,65)
  for(let j of [203,209])cols(j,44,41,49,67)
  for(let j=46;j<85;j+=5)rows(204,j,6,68,49)
  line(49,219,52,210,46,210,35,204,35,204,44)
  for(let [x,y] of [[159,58],[185,58],[171,68]]){q(x-2,y-2,5,5,49);r(x-1,y-1,3,2,67);p(x-1,y-1,91)}
 }
 function shorepoint(){
  sea(480,257)
  hull(308,49)
  cliff(356,66,480,12)
  for(let [x,y] of [[397,51],[412,46],[457,26],[468,23]])fir(x,y,19+pick(9),50,51)
  sand()
  for(let i=0;i<2;i++)jetty(288+92*i,59+9*i,84-12*i)
  // The low wharf and its mooring rings disappear into the sand.
  for(let x=117;x<357;x+=16){
   b(x,69,15,13,67,49);r(x+1,72,4,9,68)
   r(x+1,71,13,2,65);p(x+3,75,92)
   if(x%3===0)wheel(x+7,76,true)
   if(x%5===0){b(x+8,63,5,9,65,49);r(x+9,64,3,1,69)}
   r(x+4,82,pick(13)+3,1,69)
  }
  rows(110,67,247,69,67,65,49)
  for(let x=236;x<358;x+=30){
   r(x,58,2,10,49);r(x-1,57,4,2,67)
   if(x<336)cable(x,59,x+30,59,4,49)
  }
  gull(216,14);gull(201,11,2);gull(340,22,2);gull(353,18);gull(329,26)
  // Shorepoint radio shack. A downpipe, racks of oars and a live radio.
  cable(0,14,91,11,21,49);cable(0,7,91,8,18,50)
  cols(89,3,53,49,91,49)
  for(let i=0;i<4;i++){let n=4+i*2;rows(90-n,4+i*5,n*2,49,115)}
  r(88,0,5,3,49);p(90,1,125)
  boards(-12,36,125,51,67)
  r(0,69,112,17,50)
  for(let i=0;i<18;i++)r(4+6*i,70,1,15,51)
  tiles(-16,34,137,13,65)
  rows(-3,67,118,49,91,65)
  for(let x of [6,26,83])window(x,45,15,16,x===26)
  b(48,44,28,43,49,48);r(50,46,23,39,113)
  rows(43,42,38,49,92,67,65)
  r(53,49,16,1,46)
  b(54,57,14,12,50,49);r(55,58,12,6,18);r(56,61,9,1,20)
  for(let [x,y] of [[58,60],[59,59],[62,62],[63,60],[64,59]])p(x,y,85)
  r(56,65,2,2,61);r(60,65,6,1,115)
  rows(51,69,19,68,66,49);cols(52,72,13,49,65,49);cols(66,72,13,49,65,49)
  for(let x of [0,43,77,103])cols(x,37,49,49,91,67,65)
  wheel(31,77);lamp(80,42)
  b(108,61,10,25,51,49)
  r(109,62,5,23,52)
  r(109,64,8,3,50)
  for(let i=0;i<3;i++){l(10+i*4,85,19+i*4,60,49);l(11+i*4,85,20+i*4,60,76);r(8+i*4,78,4,9,65)}
  crate(-6,89);crate(104,87,14);crate(120,88,11)
  dockCrane()
  scrub(391,77,91)
  for(let x of [368,380,401,442,458,478])rock(x,83+pick(6),15+pick(17),10+pick(5))
  for(let x of [357,374,396,414,431,470])grass(x,83+pick(5))
  // Wooden deck guides and a few washed-up planks. Leave the landing area clear.
  for(let x=0;x<178;x++){
   let d=Math.floor(x/12)
   let end=90+Math.max(0,16-d)+pick(2)
   r(x,86,1,end-86,68)
   if(!(x%12))r(x,86,1,end-86,67)
   if(!(x%12))p(x+3,89,65)
   p(x,end,66)
  }
  for(let x=0;x<178;x+=37){
   r(x,86,34,1,69);r(x+5,90,20,1,69)
  }
  // Tide marks, a few pebbles and the shelter of a high bank.
  for(let t=0;t<48;t++){
   let x=(t*137)%474,y=96+((t*19)%56)
   if(x>250&&x<300)continue
   r(x,y,2+t%4,1,69);if(t%3===0)p(x+2,y-1,71)
   if(t%5===0){r(x+5,y+2,2,1,69);p(x+3,y,68)}
  }
  for(let [x,y] of [[49,149],[61,155],[335,159],[403,151],[410,153],[463,150]]){
   rows(x,y,16+pick(8),69,68,67)
  }
  for(let j=0;j<12;j++)rock(363+pick(131),155+pick(6),10+pick(16),6+pick(6))
  for(let x of [364,383,423,459,477])grass(x,156)
  groundLight(0)
  emit('kkLaunch14')
 }
 shorepoint()
 function skeleton(x,y,size,near=true){
  // Salt-killed trees. Split the straight runs a pixel before the fork.
  let c=near?49:115,d=near?66:51
  function stem(from,to,T){
   let [u,v]=from,[U,V]=to
   for(let n=0;n<T;n++)l(x+u+n,y+v,x+U+n,y+V,n?d:c)
  }
  stem([0,0],[2,-11],3);stem([2,-11],[-1,-22],2)
  stem([-1,-22],[1,-34],2);stem([2,-10],[9,-19],2);stem([8,-19],[11,-27],1)
  stem([8,-19],[16,-23],1);stem([14,-22],[16,-27],1)
  stem([0,-18],[-9,-23],2);stem([-7,-22],[-8,-29],1);stem([-8,-24],[-13,-27],1)
  stem([2,-28],[6,-37],1);stem([2,-30],[-4,-36],1)
  stem([1,-34],[2,-size],1);stem([2,-size+7],[5,-size+4],1)
  if(size>43){stem([0,-37],[-2,-42],1);stem([6,-37],[11,-42],1)}
 }
 function house(){
  // The last crew left a pair of yellow oilskins drying in the lee.
  cols(382,51,36,49,68,66);r(380,53,7,1,49)
  cable(352,50,383,55,4,49)
  for(let i of [0,8]){
   let j=363+i
   r(j,56,6,6,65);r(j+1,56,4,7,76)
   r(j,60,2,6,76);r(j+4,60,2,5,76);p(j+2,57,62)
   p(j,55,67);p(j+5,56,67)
  }
  chimney(279,12,33)
  boards(266,39,89,47,68)
  stones(265,76,90,10,67)
  for(let i of [266,303,348])cols(i,40,44,65,93,68,67)
  // Short wing to the sea. Two missing slats, nailed patches and a net.
  boards(243,63,32,23,67)
  tiles(239,58,39,10,65)
  for(let i of [248,254,256]){r(i,66,2,14,65);r(i,66,1,9,49)}
  for(let j of [0,4])for(let i=0;i<7;i++){
   let u=249+3*i,v=j+62+(i<4?i:8-i)
   line(49,u,v,u+1,v+2,u+3,v+1)
   if(!j)p(u,v,103)
  }
  lamp(270,62)
  wheel(260,77)
  window(281,57,14,15,false,true)
  for(let k of [276,296]){
   b(k,56,5,17,50,49)
   for(let y=58;y<71;y+=3)r(k+1,y,3,1,51)
  }
  line(65,277,70,297,65);line(66,277,69,297,64)
  p(278,69,91);p(296,65,91)
  // Weathered roof steps around a sleeping dormer.
  tiles(258,39,106,19,98)
  b(304,26,20,15,68,65)
  for(let i=0;i<8;i++)r(313-i,19+i,2*i+2,1,69)
  for(let m of [-1,1]){
   for(let t=0;t<4;t++)l(313,16+t,313+m*12,26+t,[49,109,98,65][t])
  }
  window(308,27,11,10)
  rows(298,40,34,65,49)
  // Retained copper gutter, a few straps and two irregular downspouts.
  for(let x of [263,290,334,352])r(x,39,2,3,49)
  cols(352,42,44,49,51,49)
  for(let y of [49,68,80])r(351,y,5,1,65)
  door(326,55,11,99);lamp(326,48)
  b(307,62,5,7,49,65);r(308,63,3,2,116)
  for(let i of [310,313,341,345])grass(i,84,22,3)
  crate(351,87)
  // Two pairs of rubber boots, one pair filled with sand.
  function boot(x,y,d,small){
   let c=small?100:51
   r(x,y,5,8,48);r(x+1,y+2,3,5,c);p(x+1,y+2,small?76:52)
   r(x+(d<0?-2:0),y+6,7,3,48);r(x+(d<0?-1:1),y+6,5,2,c)
   r(x,y,5,1,c+1);r(x+1,y+1,3,1,small?70:49)
   if(small){r(x+1,y-1,2,1,69);p(x+3,y,70)}
  }
  boot(273,79,-1,false);boot(278,79,-1,false)
  boot(285,80,1,true);boot(290,80,1,true)
  // Boat long above the waterline, its old lines still fixed to a peg.
  let x=199
  b(x-8,74,4,11,67,49);cable(x-6,77,x+9,76,3,49)
  for(let j=0;j<8;j++){
   let u=6+Math.floor(j/2)
   r(x+u,77+j,38-u,1,[48,69,100,99,98,65,65,49][j])
  }
  for(let j=0;j<4;j++){
   r(x+4+j,74+j,8,1,[49,69,100,99][j])
   r(x+33,74+j,5,1,[49,69,100,99][j])
  }
  l(x+33,72,x+10,77,65);l(x+33,73,x+10,78,70)
  r(x+31,76,2,4,65);r(x+13,76,2,4,65)
  for(let m of [179,188,196,205,226,238,242])grass(m,85+pick(4))
 }
 function road(){
  sea(640,424)
  cliff(-6,19,95,67)
  for(let [x,y] of [[1,30],[18,27],[33,35],[69,50],[86,55]])fir(x,y,16+pick(13))
  jetty(95,54,54)
  hull(135,47,true)
  // A smaller wreck lists the other way. Only half of her
  // wheelhouse is still above the waterline.
  slab(50,434,62,443,62,456,55,479,51,478,60,453,69,439,68)
  line(65,434,62,443,62,456,55,479,51)
  line(98,437,66,450,66,477,56)
  line(98,437,67,450,67,477,57)
  slab(69,450,59,447,52,458,49,462,56)
  line(50,445,52,460,48)
  for(let x of [450,453,456])r(x,53-Math.round((x-450)/3),2,2,50)
  line(49,466,54,459,36,462,36);line(67,465,54,458,36)
  line(115,447,53,459,37,477,51)
  line(49,446,60,441,49,443,48)
  for(let [x,y,n] of [[433,66,9],[449,68,12],[471,63,6],[460,65,7]])r(x,y,n,1,85)
  for(let n=0;n<14;n++)r(434+pick(40),66+pick(5),2+pick(5),1,pick(3)?18:84)
  jetty(550,56,99)
  for(let [x,y] of [[253,16],[220,19],[183,14],[453,22],[523,11],[555,26],[567,23]])gull(x,y,x%2+1)
  // Rows of surf under the causeway. Two wave lines and a rocky inlet.
  for(let x=0;x<w;x++){
   let t=76+Math.round(4*Math.sin(x/21)-2*Math.cos(x/38))
   r(x,t,1,9,70)
   p(x,t-1,pick(5)?86:85)
   if(pick(3))p(x,t-4,85)
  }
  for(let x of [112,128,164,173,196,389,406,429,481,567,606,632])rock(x,73+pick(5),15+pick(13),5+pick(7),66)
  path(true)
  scrub(-3,76,112);scrub(149,79,58);scrub(215,71,112)
  scrub(351,76,70);scrub(551,76,100)
  for(let x of [20,41,62,77,137,186,381,389,414,461,493,549,574,609,617])grass(x,84+pick(4))
  for(let x of [-6,16,45,70,100,156,374,394,451,595,619])rock(x,87,14+pick(16),6+pick(9))
  skeleton(225,78,43)
  skeleton(597,76,46)
  gate(-4,80,60);gate(96,78,75);gate(387,78,90);gate(559,78,75)
  for(let t of [0,6]){
   cable(-26,1+t,87,23+t,12,50)
   cable(87,23+t,243,12+t,14,50)
   cable(243,12+t,384,22+t,12,50)
  }
  mast(85,22)
  mast(241,10)
  mast(382,20)
  house()
  // Old bollard and cut cable. The concrete bed for the thumper is bare.
  b(471,70,6,18,66,49);r(471,72,6,5,70)
  b(477,66,9,5,67,49);r(479,67,6,1,62)
  rows(501,85,42,68,92,68,67,65)
  rows(498,89,48,91,67,65)
  for(let j of [500,505,534,539])l(j,89,j+2,91,49)
  for(let x of [83,154,237,254,360,397,437,484,552,583,604])grass(x,88+pick(3))
  verge()
  groundLight(1)
  emit('kkShore14')
 }
 road()
 function van(x,y){
  // Chipped sky-blue van outside the basement. The wheel on the driver's
  // side is missing. A stack of bricks is doing its best.
  const f=(dx,dy,u,v,c)=>r(x+dx,y+dy,u,v,c)
  q(x+1,y-26,45,21,49);q(x,y-16,58,12,49)
  f(3,-25,37,20,83);f(9,-24,27,18,84)
  f(1,-16,45,9,84);f(4,-26,37,2,116);f(2,-23,39,1,85)
  for(let j=0;j<10;j++){
   f(40,-24+j,6+Math.floor(j*.6),1,49)
   f(40,-24+j,4+Math.floor(j*.6),1,84)
  }
  for(let d of [3,15,27]){
   q(x+d,y-22,11,8,49);f(d+1,-21,9,6,50);f(d+2,-21,7,2,115)
   if(d===15){f(d+2,-20,6,5,113);f(d+1,-17,3,2,115)}
  }
  for(let j=0;j<7;j++)f(40+Math.floor(j*.6),-22+j,5,1,50)
  f(46,-14,11,8,83);f(47,-14,9,3,84);f(1,-7,55,2,50)
  f(1,-6,37,1,67);f(1,-4,56,1,49)
  f(0,-13,3,6,98);f(0,-11,3,2,109);f(54,-12,3,4,93);f(56,-12,1,2,103)
  f(52,-7,7,3,49);f(53,-7,5,1,91);f(0,-5,6,2,65)
  for(let i of [13,26,39])f(i,-15,1,10,83)
  f(29,-13,4,2,49);f(30,-13,3,1,116);f(15,-13,3,1,50)
  f(7,-8,6,1,67);f(19,-7,3,1,66);f(6,-9,3,2,66)
  for(let j of [12,45]){
   o(x+j,y-5,6,5,49);r(x+j-4,y-10,8,1,50)
   if(j===45){
    o(x+j,y-5,5,5,48);o(x+j,y-5,3,3,90);o(x+j,y-5,2,2,49);p(x+j,y-6,91)
   }else{
    f(10,-7,4,3,66);p(x+11,y-6,68);rows(x+8,y-4,8,68,65,67,49)
   }
  }
 }
 function barn(){
  // Missing corrugated panels leave slats of daylight on the loft floor.
  b(32,33,102,54,98,49)
  for(let t=34;t<131;t+=5)cols(t,35,51,65,98,99,98,98)
  r(32,37,101,4,65);r(32,41,101,2,97)
  slab(98,30,35,80,8,134,35)
  for(let j=0;j<18;j++)r(37+j,33-j,92-j*3,1,j%5===0?97:98)
  for(let j=0;j<3;j++){
   line([49,67,65][j],27,35+j,80,9+j,137,35+j)
   line([49,69,65][j],45,35+j,80,18+j,115,35+j)
  }
  r(79,15,3,25,65);r(79,13,1,25,99)
  rows(29,35,106,49,69,65)
  for(let t of [40,60,100,124])cols(t,38,48,49,99,65)
  b(67,25,27,10,66,49)
  for(let j of [26,29,32])r(69,j,23,1,49)
  b(58,44,49,43,113,49)
  for(let t of [64,79,99])r(t,46,3,40,49)
  line(65,74,45,104,74);line(65,75,45,105,74)
  r(74,65,4,20,49);r(82,46,13,7,66);r(83,47,11,5,67)
  for(let j of [85,89,93])r(j,47,1,6,49)
  for(let j=6;j<34;j+=4){
   l(81-Math.floor(j/4),46+j,91-Math.floor(j/4),46+j,66)
  }
  for(let j of [80,92])l(j,46,j-10,85,67)
  for(let x of [43,104]){
   b(x,44,18,43,67,49)
   for(let y=46;y<85;y+=4)r(x+1,y,16,1,66)
   cols(x+2,45,41,68,66);cols(x+14,45,41,65,68)
   for(let j of [48,63,80])rows(x+1,j,16,69,65)
   r(x+6,65,6,2,49)
  }
  rows(39,42,84,67,49)
  crate(95,87,13);crate(108,88,12)
  lamp(65,46)
  r(31,82,20,3,49);r(123,82,13,3,49)
 }
 function outpost(){
  // Low whitewashed fieldstone and a patched terracotta roof. Down a
  // shallow flight to the cellar. A lit transom marks the way in.
  chimney(256,14,39)
  stones(150,39,140,48,69)
  r(151,41,138,22,93)
  for(let x=151;x<288;x+=16){
   let y=46+pick(16)
   r(x,y,5,2,92);r(x+4,y,3,1,92)
  }
  for(let x of [153,173,238,260])window(x,46,14,13,x===238)
  tiles(143,36,154,15,98)
  // Two reinforcing straps and replacement tile patches.
  for(let x of [179,249]){
   for(let j=0;j<3;j++)l(x+j,21,x+j-5,35,[65,99,65][j])
  }
  for(let j=0;j<4;j++)r(206-j,30+j,16+j,1,[66,67,68,66][j])
  cols(281,38,47,66,91,67,65);r(280,53,6,2,65);r(280,74,6,2,65)
  r(152,61,134,2,67)
  r(150,83,137,4,65);r(150,84,137,1,67)
  for(let x of [174,248]){b(x,68,19,10,66,65);r(x+1,69,17,6,49);for(let j=0;j<4;j++)r(x+2+j*4,69,1,7,67)}
  b(191,48,44,39,67,65)
  r(193,49,39,38,66);r(195,50,36,35,65)
  for(let i=0;i<3;i++){
   r(188+i,77+i*3,50-i*2,3,67-i%2)
   r(190+i,77+i*3,46-i*2,1,69)
  }
  door(213,53,11,83)
  for(let x of [189,231]){
   b(x,50,7,34,91,65)
   r(x+1,51,2,31,93);r(x+3,51,2,31,92)
   r(x-1,79,9,6,67);r(x-1,79,9,1,92)
   r(x-1,83,9,2,65)
  }
  rows(186,47,55,49,92,67,65)
  rows(190,44,47,67,68,69)
  lamp(213,44)
  // A painted lambda on the sheltered wall.
  b(228,61,9,13,50,49)
  line(62,230,64,231,64,234,70)
  l(232,66,230,70,62)
  for(let i=0;i<3;i++)grass(153+i*7,86)
  // Barrel water tower and roofline radio aerial.
  for(let x of [271,278])cols(x,12,10,49,67)
  line(49,270,12,279,20);line(49,270,20,279,12)
  q(266,4,16,11,49);r(267,6,14,6,66);r(268,6,8,5,67)
  r(269,4,10,1,91);r(269,6,2,5,68);r(267,9,14,1,65)
  cols(163,5,18,49,67);r(156,7,16,1,49);r(153,11,22,1,50)
  r(168,4,1,12,49);r(159,4,1,13,49)
 }
 function bunker(x,y,len){
  for(let i=0;i<len;i++){
   let n=x+12*i
   q(n,y,13,5,49);q(n+1,y,11,4,67);r(n+3,y,8,1,69);r(n+8,y+2,3,1,66)
   if(i>0){q(n-6,y-4,12,5,65);q(n-5,y-4,10,4,68);r(n-4,y-4,6,1,70);p(n+3,y-2,67)}
  }
 }
 function beacon(x,y){
  // A tiny red-and-white lighthouse across the channel.
  for(let i=0;i<19;i++){
   let t=3+(i>>3)
   r(x-t,y-19+i,1+2*t,1,50)
   r(x-t+1,y-19+i,t,1,i%12<6?93:108)
   r(x+1,y-19+i,t-1,1,i%12<6?91:98)
  }
  rows(x-5,y-20,11,49,67,50)
  b(x-3,y-25,7,5,62,50);p(x-1,y-23,95)
  for(let j=0;j<4;j++)r(x-j,y-29+j,j*2+1,1,49)
  r(x-4,y-25,9,1,50);p(x,y-30,108)
  r(x-1,y-5,2,5,50)
 }
 function odessa(){
  sea(560,371)
  for(let [x,y,s] of [[12,15,1],[136,19,1],[359,20,2],[368,25,1],[541,18,2]])gull(x,y,s)
  cliff(-15,47,91,58)
  jetty(332,59,89)
  // The headland follows the eye along the way out to the bridge.
  for(let x=405;x<560;x++){
   let t=60+Math.round(3*Math.cos(x/16)+5*Math.sin(x/31)),j=Math.min(68,t+Math.max(0,20-Math.floor((x-405)/3)))
   r(x,j,1,72-j,pick(12)?51:50)
   p(x,j,52);if(!pick(4))p(x,72,85)
  }
  slab(50,442,64,448,58,455,54,459,51,473,51,484,56,494,62)
  slab(51,448,62,459,52,471,52,474,55,455,61)
  line(52,451,57,460,51,472,51)
  r(456,51,17,2,51)
  beacon(465,52)
  for(let x of [429,438,444,491,517,522,535]){
   fir(x,58,8+pick(9),50,51);o(x,60,6,4,51)
  }
  for(let x=0;x<560;x+=1){
   let t=78+Math.round(4*Math.cos(x/23))
   r(x,t,1,84-t,54);p(x,t,86)
  }
  path()
  for(let [x,y,n] of [[3,77,63],[119,73,58],[266,74,56],[435,78,44],[501,77,68]])scrub(x,y,n)
  skeleton(18,76,54)
  for(let x of [15,143,153,291,303,318])fir(x,78,25+pick(21))
  for(let j=0;j<3;j++)cable(-3,j*4+7,132,j*4+13,13+j,50)
  for(let j=0;j<2;j++)cable(132,14+6*j,314,12+j*6,17,50)
  mast(131,10)
  barn()
  outpost()
  van(5,89)
  for(let i of [3,64,74,102,126,173,248,257,271,286,303,311,342,346,390,461,474,477,516,525,538,551])grass(i,86+pick(5))
  for(let x of [292,326,352,481,532])rock(x,86,13+pick(11),7+pick(6))
  mast(312,12)
  // Low sea wall. The field of fire immediately above it stays open.
  gate(365,76,63);gate(472,76,60)
  bunker(126,84,4);bunker(267,83,3);bunker(341,85,5);bunker(436,84,3);bunker(503,84,6)
  crate(308,87)
  b(406,77,17,11,50,49);r(408,79,13,2,51);r(413,81,3,3,91)
  // Two dusty wheel ruts with occasional gaps on the loose gravel.
  for(let i=0;i<w;i++){
   let j=107+Math.round(Math.sin(i/69)*3+Math.cos((i+26)/44)*3)
   for(let y of [j,j+21])if((i%87<69)&&pick(7)){
    r(i,y+pick(2),1,1,68)
    if(!pick(4))p(i,y+3,70)
   }
  }
  verge()
  groundLight(2)
  emit('kkHarbor14')
 }
 odessa()
 function cottage(){
  start(240,160,68)
  // Tinted pine boards follow the window down to the last patch of sun.
  for(let x=0;x<w;x+=11){
   cols(x,0,75,67,69)
   r(x+1,12+pick(54),1,3+pick(7),68)
   if(!pick(3))r(x+4,39+pick(25),2,1,67)
  }
  rows(0,0,240,49,49,49,49,65,66,65,65)
  for(let x of [3,60,165,228])cols(x,6,66,49,68,67,67,66,65,65)
  for(let x=0;x<w;x+=6)cols(x,53,17,50,91,51,51,51,51)
  rows(0,50,w,49,92,50)
  rows(0,68,w,49,51,50,49,65,65)
  for(let y=74;y<160;y+=10){
   r(0,y,w,10,66)
   for(let x=-(y%4)*12;x<w;){
    let u=39+pick(23)
    r(x+1,y+1,u-1,9,67)
    r(x+4+pick(10),y+2,u-18-pick(15),1,68)
    r(x+9+pick(20),y+6,pick(7)+7,1,66)
    if(!pick(6)){o(x+12,y+5,2,1,66);p(x+14,y+6,68)}
    p(x+3,y+3,66);p(x+u-4,y+7,66)
    x+=u
   }
  }
  // Project a mullion and a narrow return, preserving plank seams.
  for(let y=74;y<155;y++){
   let dx=Math.floor((y-74)*.53),x=88+dx
   for(let j=0;j<53;j++){
    if((j>=23&&j<=26)||(y>104&&y<109))continue
    let u=x+j,at=u+w*y
    a[at]+=j<2||j>50||y>151?1:2
   }
  }
  // One small striped rug with worn corners and tied fringe.
  for(let x=83;x<157;x+=4){
   r(x,139,2,21,69);p(x,139,94);p(x,158,94)
  }
  b(80,141,80,17,106,65);rows(81,142,78,100,75,69,98)
  rows(81,153,78,98,69,75,100)
  for(let x=84;x<158;x+=8){
   for(let i=0;i<4;i++)r(x+Math.abs(2-i),147+i,6-2*Math.abs(2-i),1,109)
   r(x+2,148,2,2,69)
  }
  // A small window facing the drained harbour and the steamer.
  b(74,14,66,49,65,49)
  b(77,16,60,44,69,66)
  r(79,18,56,40,86)
  r(79,18,56,13,85);r(79,35,56,4,55)
  r(82,26,16,2,118);r(87,24,19,3,118);r(111,30,17,1,118)
  slab(117,79,31,86,29,91,31,99,35,109,34,117,38,135,37,135,42,79,42)
  rows(79,42,56,116,86,84,84,84,85,85,86,86,94,94,94,69,70,70,70)
  r(103,44,13,1,86);r(111,48,19,1,95);r(94,46,7,1,86)
  for(let i=0;i<4;i++)r(94+i,49+i,28-i*2,1,[67,68,66,65][i])
  r(97,45,10,4,90);r(96,44,12,1,66);r(100,41,2,3,66)
  for(let i of [99,102,105])p(i,46,65)
  r(117,36,1,13,65);l(117,37,106,45,91)
  r(123,50,7,1,69)
  // Half-drawn curtains and a rolling oak rod.
  cols(106,16,44,66,94,67)
  rows(78,36,57,67,94,66)
  for(let side of [-1,1]){
   for(let y=14;y<60;y++){
    let drag=y<41?Math.floor((y-14)/4):6-Math.floor((y-41)/3)
    let X=side===1?122+drag:76
    let D=16-drag
    r(X,y,D,1,side===1?99:108)
    for(let i=0;i<D;i++){
     if(i===0||i===D-1)p(X+i,y,98)
     if((i-Math.floor(drag/2))%6===1&&i<D-1)p(X+i,y,109)
     if((i-Math.floor(drag/2))%6===3)p(X+i,y,99)
     if((i-Math.floor(drag/2))%6===4)p(X+i,y,98)
    }
   }
   rows(side===1?127:76,41,11,65,62,76,65)
   rows(side===1?123:76,59,15,77,94,65)
  }
  rows(71,12,70,49,69,65)
  for(let x of [70,142]){o(x,13,2,2,65);p(x,12,70)}
  rows(72,62,70,49,94,68,66,65)
  // A postcard and a second blue envelope, tucked into the sill.
  b(101,50,19,13,116,67);r(102,51,17,2,117)
  b(98,52,18,12,94,66);r(99,53,16,10,95);r(100,54,14,8,85)
  r(100,58,14,4,23);r(103,57,8,4,70)
  r(104,55,6,1,98);r(102,56,10,1,109)
  r(105,58,2,2,65);r(108,58,2,3,67)
  // Crimped paper message below a clock with one surviving hand.
  let cx=152,cy=27
  for(let [k,t] of [[11,49],[10,75],[9,68],[8,47]])o(cx,cy,k,k,t)
  r(cx-2,cy-10,5,1,76)
  for(let j=0;j<12;j++){
   let ang=j*Math.PI/6
   p(cx+Math.round(7*Math.cos(ang)),cy+Math.round(7*Math.sin(ang)),65)
  }
  line(49,cx-1,cy-1,cx+3,cy-4);o(cx,cy,1,1,49)
  b(146,40,13,11,93,67);r(147,41,11,9,94)
  r(149,44,6,1,68);r(149,46,8,1,67);r(152,48,4,1,67);p(153,41,123)
  // Half-empty crockery shelf, little painted bowls and a copper pan.
  for(let x of [13,50])cols(x,26,10,65,67,65)
  rows(9,25,49,49,68,66,65)
  for(let i=0;i<3;i++){
   let x=12+6*i
   q(x,13+i*2,7,12-i*2,50);r(x+1,15+i*2,3,8-i*2,52)
   r(x+2,15+i*2,1,6-i*2,86);r(x+1,13+i*2,5,2,67)
  }
  for(let j=0;j<3;j++){
   rows(36,22-4*j,14,65,69,52)
   rows(38,25-4*j,10,49)
   r(38,23-4*j,7,1,94)
  }
  r(24,30,3,12,65)
  o(25,42,7,7,49);o(25,42,6,6,67);o(25,42,5,5,65);r(22,36,6,1,94)
  r(49,30,2,12,65);o(50,43,7,7,65);o(50,43,6,6,99);o(51,44,4,4,100);r(47,38,5,1,77)
  function dresser(x,u){
   b(x,67,u,21,65,49)
   for(let y of [70,78]){
    b(x+3,y,u-6,7,51,49);r(x+4,y+1,u-8,1,52)
    for(let X of [x+15,x+u-18]){r(X,y+2,4,3,50);r(X,y+2,4,1,69)}
   }
   rows(x-1,64,u+2,49,94,68,65,49)
   for(let i of [x+2,x+u-5])r(i,88,4,2,49)
  }
  dresser(3,64);dresser(171,65)
  // A red roll-top bread bin. The shotgun shells are just visible.
  q(28,49,34,16,49);q(30,50,30,14,98)
  r(32,50,26,2,109)
  for(let j of [0,3])rows(31,52+j,28,99,108,99)
  r(32,58,25,5,65);r(39,56,11,2,49);r(40,56,9,1,69)
  for(let x of [42,47,52]){r(x,59,3,4,123);r(x,61,3,2,61)}
  // The loaf in the ammunition box.
  b(8,50,18,15,50,49);b(9,49,16,10,22,49)
  q(11,52,13,7,75);q(12,52,11,5,76)
  r(13,52,8,1,78);for(let x of [15,19])l(x,52,x-1,55,74)
  b(8,57,18,8,22,49);r(9,58,16,1,53);b(15,58,4,5,91,49)
  // The salt tea, steam and a rack of blue-and-cream cups.
  rows(176,31,52,49,67,68,65)
  for(let x of [179,192,216]){
   r(x,35,2,4,49);q(x-1,38,9,9,49)
   r(x,39,7,6,93);r(x,40,7,2,83)
   b(x+7,40,3,4,67,49)
  }
  for(let [x,y] of [[182,22],[191,17],[203,20],[212,19]]){
   b(x,y,8,31-y,65,49);r(x+1,y+2,6,29-y,99)
   r(x+1,y+2,2,28-y,100);r(x+1,y+5,6,3,92)
  }
  rows(179,62,21,65,93,49)
  q(182,51,14,12,49);q(183,52,12,10,118);r(183,55,12,2,83)
  r(184,52,10,2,66);r(184,60,10,2,92)
  b(195,54,5,6,67,49);r(196,54,3,1,93)
  line(93,187,50,187,48,185,46,185,44)
  line(93,191,50,193,48,193,47)
  // A tea pot and a folded towel.
  q(208,49,18,15,49);q(209,51,16,12,83)
  r(211,52,5,3,84);r(211,49,12,2,116);b(215,46,4,4,91,49)
  b(225,51,6,10,67,49);r(227,53,2,6,68)
  for(let i=0;i<4;i++)l(210,55+i,204,50+i,i===1?84:49)
  b(209,64,15,13,69,66);r(211,65,11,10,94);r(213,65,1,10,109);r(215,65,1,10,109)
  for(let i=0;i<4;i++)r(212+3*i,76,1,2,68)
  emit('kkCottage14')
 }
 cottage()
})()
