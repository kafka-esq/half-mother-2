// Prison wing. Native LCD scale, opaque, with a 13 x 5 walkable rectangle.
// The field owns all actionable objects. Keep contrast near the screen edges.
'use strict'
module.exports=function prison17(){
 const W=240,H=160
 let a, seed=17051
 function next(n){seed=seed*16807%2147483647;return seed%n}
 function px(x,y,c){
  if(x>=0&&x<W&&y>=0&&y<H)a[x+W*y]=c
 }
 function box(x,y,w,h,c){
  const u=Math.max(x,0),v=Math.min(x+w,W)
  if(u>=v)return
  for(let j=Math.max(y,0);j<Math.min(y+h,H);j++)a.fill(c,u+W*j,v+W*j)
 }
 function rows(x,y,w,...colors){colors.forEach((c,i)=>box(x,y+i,w,1,c))}
 function cols(x,y,h,...colors){colors.forEach((c,i)=>box(x+i,y,1,h,c))}
 function line(c,...v){
  for(let j=2;j<v.length;j+=2){
   const x=v[j-2],y=v[j-1],u=v[j]-x,t=v[j+1]-y,n=Math.max(Math.abs(u),Math.abs(t),1)
   for(let i=0;i<=n;i++)px(x+Math.round(i*u/n),y+Math.round(i*t/n),c)
  }
 }
 function plane(c,...v){
  const levels=v.filter((_,i)=>i&1)
  for(let y=Math.min(...levels);y<Math.max(...levels);y++){
   const hits=[]
   for(let i=0,j=v.length-2;i<v.length;j=i,i+=2){
    if((v[i+1]>y)===(v[j+1]>y))continue
    hits.push(Math.round(v[i]+(v[j]-v[i])*(y-v[i+1])/(v[j+1]-v[i+1])))
   }
   hits.sort((x,X)=>x-X)
   for(let i=0;i<hits.length;i+=2)box(hits[i],y,hits[i+1]-hits[i],1,c)
  }
 }
 function disc(x,y,c,profile){
  profile.forEach((w,i)=>{
   box(x-w,y-profile.length+1+i,w*2+1,1,c)
   box(x-w,y+profile.length-1-i,w*2+1,1,c)
  })
 }
 // Elliptical flanges are cut from horizontal scan lines.
 function oval(x,y,w,h,c){
  for(let j=-h;j<=h;j++){
   const r=Math.round(w*Math.sqrt(1-j*j/(h+.34)**2))
   box(x-r,y+j,r*2+1,1,c)
  }
 }
 function wire(c,x,y,w,h){
  for(let i=0;i<=w;i++)px(x+i,y+Math.round(4*i*(w-i)*h/(w*w)),c)
 }
 function vent(x,y,w,h){
  box(x,y,w,h,112)
  for(let j=1;j<h-1;j+=2)box(x+1,y+j,w-2,1,114)
  box(x,y+h,w,1,115)
 }
 const yard=a=Buffer.alloc(W*H,82)
 box(0,14,W,20,83)
 for(let i=0;i<24;i++)box(next(W),10+next(9),10+next(30),1,83)
 disc(144,12,84,[3,5,6,7,8,8,9,9,9,9])
 disc(144,12,117,[2,4,5,6,6,7,7,7])
 rows(122,14,23,84,83);rows(141,17,23,83)
 for(let i=0;i<35;i++)px(next(W),next(14),next(4)?83:84)
 for(let x=-6;x<W;x+=15)box(x,17+next(11),16,28,82)
 // Distant wing, two banks of narrow windows and long hanging insulators.
 for(const [x,y,w] of [[-3,23,65],[72,14,47],[119,19,13],[213,16,31]]){
  box(x,y,w,41,81);rows(x-1,y,w+2,80,82)
  for(let i=3;i<w-2;i+=6){
   for(let j=y+4;j<36;j+=9){
    box(x+i,j,3,6,80)
    if(!next(4))rows(x+i,j+1,2,6,77,57)
   }
  }
 }
 for(let i=0;i<2;i++)wire(80,39,4+3*i,151,22+i)

 // A second keep seen through the missing section. Ripples on the water.
 for(let i=0;i<3;i++){
  let x=134+i*12,y=[27,31,24][i]
  box(x,y,15,22,81);rows(x-1,y,17,83,80)
  cols(x+8,y-6,7,81,80)
  for(let j=0;j<3;j++)box(x+1+j*4,y+3,2,3,j===1?67:83)
 }
 rows(137,42,34,83,82,82,81,82,81,81,81,81,81,81,81,81)
 rows(147,44,11,84);rows(151,46,9,83);rows(149,47,6,83)
 const mast=186
 for(let s of [-1,1]){
  line(112,mast+3*s,0,mast+11*s,40,mast-8*s,23,mast+6*s,10,mast-3*s,0)
  line(112,mast+4*s,0,mast+12*s,40)
 }
 for(let i=0;i<3;i++){
  const w=12+i*4,y=3+i*9
  rows(mast-w,y,w*2+1,112,113)
  for(let s of [-1,1]){
   const x=mast+s*(w-1)
   cols(x,y+2,4,112,81);rows(x-1,y+3,4,80)
   if(i>0||s===1)line(80,x,y+5,x+s*60,y+13)
  }
 }
 // Yard, damp flagstones with concrete patches.
 box(0,57,W,103,114)
 for(let j=0;j<5;j++){
  const y=64+j*23
  box(0,y,240,1,113)
  for(let x=18+(j%2)*28;x<240;x+=56){
   box(x,y+1,1,22,113)
   box(x+1,y+1,1,next(9)+2,115)
   box(x+1,y+1,6+next(14),1,115)
  }
 }
 for(let [x,y,w] of [[44,88,24],[153,126,37],[211,73,17],[7,135,18]]){
  oval(x,y,w,3,113);oval(x-10,y+2,w-5,3,113)
  rows(x-7,y-2,11,115);rows(x-12,y+3,6,115);rows(x+5,y+2,9,114)
 }
 for(let i=0;i<74;i++)box(next(W),65+next(86),1+next(3),1,next(3)?113:115)
 line(113,46,110,40,113,42,115,35,121,35,124,25,130)
 line(113,39,117,32,117,29,115)
 // The torn parapet, missing capstone between 134 and 171.
 for(let x=-3;x<240;x+=23){
  if(x>116&&x<170)continue
  rows(x-1,34,26,116,115,113)
  box(x,37,23,20,114);box(x,37,23,3,113)
  cols(x,37,23,112,115,114,113)
  for(let i=0;i<7;i++)box(x+4+next(19),40,1,next(9),113)
  box(x-1,27,2,8,112)
  line(112,x,27,x+3,24)
  if(x>105&&x<151)continue
  for(let i=0;i<24;i+=6){
   line(113,x+i,33,x+i-2,29,x+i,27,x+i+4,27,x+i+6,31,x+i+4,33)
   px(x+i+4,26,112)
  }
  rows(x,30,24,112)
 }
 rows(0,56,W,113,112,112,113,113,113)
 for(let x=134;x<181;x+=3){
  const y=37+Math.min(15,Math.round((23-Math.abs(x-156))*.95))+next(4)
  box(x,y,3,58-y,113); rows(x,y,3,115)
  if(next(4)==0)line(112,x,y,x+next(6)-3,y-8)
 }
 function rocks(x,y,n){
  for(let i=0;i<n;i++){
   const X=x+next(22)-11,Y=y+next(6),w=next(4)+1
   box(X-w,Y,w*2+1,2,112);box(X-w,Y-w+1,w*2,w,113);box(X-w,Y-w,w+1,1,115)
  }
 }
 rocks(143,56,16);rocks(172,56,18);rocks(5,57,11)

 // Enamel plate on the pier, fractured masonry and an old pipe collar.
 box(202,39,23,15,113);box(203,38,21,15,64)
 rows(203,38,21,67);rows(203,52,21,112)
 box(205,40,17,11,105)
 for(let y of [39,51]) for(let x of [204,222])px(x,y,115)
 cols(210,42,7,70,70);rows(209,43,1,70)
 rows(214,42,5,70,70);line(70,218,44,215,48);line(70,217,44,214,48)
 line(113,132,40,129,44,131,47,127,50,127,53)
 line(113,129,49,135,48)
 rows(181,43,7,113,115);rows(184,46,4,113)
 cols(7,35,24,112,113,66,64,113)
 for(let y of [37,49])rows(6,y,7,67,64,112)
 // Watch house and ladder.
 box(27,23,25,35,112);cols(28,24,31,115,114,114,113,113,113,113,113)
 for(let i=27;i<56;i+=4)rows(41,i,7,114)
 cols(40,25,33,115);cols(48,25,33,114)
 box(20,11,39,14,112);rows(16,6,47,115,114,113,112,112)
 rows(19,5,41,113);rows(23,4,33,114)
 cols(38,0,5,112,112);rows(38,0,2,125)
 for(let x=22;x<56;x+=7){
  box(x,12,5,8,57);box(x,13,5,5,x<29?76:61);box(x,13,2,4,79)
 }
 rows(16,24,47,114,112,112,113)
 for(let x=16;x<=62;x+=9)cols(x,19,5,112)
 rows(16,19,47,112);rows(22,17,34,64)

 // Battered barricade and its reflection.
 for(let i=0;i<3;i++){
  const x=97+10*i
  box(x,49,10,8,113)
  plane(67,x+3,50,x+8,50,x+5,55,x,55)
  rows(x,49,10,115);rows(x,55,10,112)
 }
 for(let x of [100,122])cols(x,56,5,112,114,113)
 rows(141,124,8,115);rows(156,127,4,115);rows(146,128,6,115)
 rows(137,127,3,115);rows(216,73,3,66);rows(211,75,5,65)
 rows(35,87,6,66);rows(39,86,2,67);rows(43,88,4,65)
 // Soft spill leaves the walkway's seams readable.

 for(let y=22;y<92;y++){
  const left=56+Math.round(.71*(y-22)), right=62+Math.round(1.37*(y-22))
  for(let x=left;x<=right;x++){
   let p=x+y*W
   const g=a[p]
   a[p]=g===112||g===113||g===80?114:g===114?115:g===115?116:g===81?82:g===82?83:g===83?84:115
  }
 }
 oval(130,92,26,6,115);oval(131,91,21,4,116)
 rows(103,87,48,114);rows(113,88,6,116)
 line(116,61,22,154,89);rows(130,89,8,117)
 disc(58,21,112,[2,3,4,4,4]);disc(59,21,84,[1,2,3,3]);disc(60,21,119,[1,2,2])
 for(let x of [2,82,182]){
  rows(x,145,13,115,114,113)
 }
 rows(0,147,W,113,112,115,114,113,112);box(0,153,W,7,112)
 for(let x=-7;x<244;x+=22)cols(x,149,5,112,114)
 rocks(32,145,10);rocks(199,144,10)
 for(let x of [4,71,86,222]){
  for(let i=-4;i<=4;i++){
   const top=144-next(7)
   line(113,x,149,x+i,top+2,x+i*2,top)
   if(i%3===0)line(50,x+i-1,top+3,x+i*2-1,top)
  }
 }

 const cells=a=Buffer.alloc(W*H,52)
 // Plaster over two courses of sea-green enamel, peeled down to brick.
 box(0,0,W,14,51)
 rows(0,30,W,53,50,49,51);box(0,34,W,23,50)
 for(let y=34;y<56;y+=7){
  box(0,y+6,W,1,49)
  for(let x=0;x<240;x+=12)cols(x,y,7,49)
 }
 for(let i=0;i<24;i++){
  const x=next(W)
  box(x,10,next(4)+1,5+next(13),51)
  if(i%3)box(x,13,1,8+next(9),50)
 }
 for(let x of [14,77,123,166,223]){
  for(let i=0;i<9;i++){
   const j=x+next(9)-4,y=28+next(7)
   box(j,y,1+next(4),1+next(4),50);px(j,y+1,49)
  }
 }
 rows(0,55,W,49,48,49,112,112,112)
 // The old utility main and two replacement couplings.
 rows(0,2,W,112,64,68,66,65,64,48,49)
 for(let x=9;x<242;x+=42){
  box(x,1,6,10,48);rows(x+1,2,4,65,67,69,67,66,65,64,64)
 }
 for(let x of [6,213,222]){
  cols(x,6,52,48,65,67,66,64,48,49)
  for(let y of [13,37,51]){
   box(x-1,y,8,4,48)
   rows(x,y+1,6,67,65)
  }
 }
 // Shallow brick arches with bar shadows set back inside.
 function cell(x,w,lit){
  box(x-2,19,w+4,41,48)
  for(let i=0;i<4;i++)rows(x-1+[7,4,2,0][i],15+i,w+2-2*[7,4,2,0][i],48)
  for(let i=0;i<w;i++){
   const r=Math.min(i,w-1-i),t=[7,5,4,3,2,2,1,1,1][r]||0
   box(x+i,16+t,1,7,50);px(x+i,16+t,53)
   if(i%6===2)box(x+i,16+t,1,5,49)
   box(x+i,22+t,1,38-t,112)
  }
  box(x+2,30,w-4,26,48);box(x+2,52,w-4,5,49)
  if(lit){
   plane(50,x+22,29,x+35,29,x+21,55,x+7,55)
   for(let i=0;i<3;i++)box(x+20+i*5,26,3,8,54)
  }else{
   rows(x+5,43,22,49,49,113,112)
   cols(x+6,46,8,112);cols(x+25,46,8,112)
  }
  for(let i=3;i<w-2;i+=6)cols(x+i,22,36,112,50,48)
  for(let y of [22,39,55]){
   rows(x,y,w,50,48,112)
   for(let i=3;i<w-2;i+=6)px(x+i+1,y+1,51)
  }
  rows(x,58,w,49,48,112)
  cols(x+1,23,34,49);cols(x+w-2,23,34,49)
  const k=x+w-10
  box(k,37,8,8,112);box(k+1,38,6,5,64);rows(k+1,38,6,67)
  rows(k+3,40,2,112,112);px(k+3,42,112)
 }
 cell(24,42,false);cell(93,48,true);cell(159,42,false)
 // Evidence of a person behind the third door. A torn blanket and tallies.
 const hem=[5,10,8,11,11,7,9,6,3]
 for(let i=0;i<9;i++)box(166+i,38,1,hem[i],[64,67,66,65,66,68,67,66,64][i])
 rows(167,38,7,69)
 for(let i=0;i<4;i++)cols(146+2*i,25,5,49)
 line(49,145,29,153,26)
 wire(48,60,11,40,7);wire(49,142,11,57,3)
 // Caged sconces and splashes of aged sodium light.
 for(let x of [79,231]){
  oval(x,21,9,9,53);oval(x,21,6,8,54)
  rows(x-4,15,9,48,64,48);box(x-2,18,5,6,79);box(x-1,18,3,5,119)
  rows(x-3,24,7,65,48);rows(x-3,20,7,66)
  cols(x-3,18,6,64);cols(x+3,18,6,64)
 }
 // Worn checks. Broad light and dark tiles leave contact shadows visible.
 for(let y=61,j=0;y<151;y+=15,j++){
  for(let x=-5,i=0;x<W;x+=15,i++){
   const light=(i+j)%2
   box(x,y,15,15,light?51:49)
   box(x+1,y+1,14,14,light?52:50)
   for(let n=next(4);n>0;n--)box(x+next(13),y+1+next(13),2,1,light?51:49)
   if(next(3)===0)rows(x+1,y+1,4+next(8),light?53:51)
  }
 }

 for(let y=65;y<73;y++)for(let x=0;x<240;x++){
  const p=x+y*240
  if(y<68||((x>=18&&x<65||x>149&&x<202)&&y<73))a[p]--
 }
 for(let x of [79,231]){
  for(let y=65;y<85;y++){
   const r=Math.round(Math.sqrt(400-(y-65)**2))
   for(let u=x-r;u<=Math.min(x+r,239);u++)a[u+y*W]++
  }
 }
 // Bars across the pool of light echo the window overhead.
 for(let y=61;y<122;y++){
  const start=104-(y-61),end=start+31+((y-61)>>2)
  for(let x=start;x<end;x++){
   if(y<106&&((x-start)%8)<2)continue
   if(y>112&&y>114+((x-47)>>3))continue
   const p=x+W*y
   a[p]=[50,51,52,53,54][a[p]-49]||a[p]
  }
 }
 for(let j=0;j<2;j++)box(0,61+j*2,W,2,48+j)
 for(let x of [21,169])vent(x,62,21,4)
 for(let [x,y] of [[26,76],[161,106],[203,139]]){
  line(49,x,y,x-4,y+3,x-3,y+6,x-7,y+11)
  line(49,x-4,y+7,x-9,y+6)
 }
 rows(0,145,240,49,48,51,50,48,112);box(0,151,W,9,48)
 for(let x=-8;x<246;x+=9)cols(x,147,13,112,50,49,48,112)
 rows(0,151,W,50,49,112)
 for(let x of [0,65,151,218]){box(x,144,22,16,48);rows(x,144,22,52,51,50,49);cols(x,147,13,50,49)}

 const transmitter=a=Buffer.alloc(W*H,113)
 // Transmission chamber. Blue-green glass against unlit gantries.
 for(let x=-2;x<242;x+=22){
  box(x,11,21,44,114)
  rows(x,11,21,113,113,113,113,113,113,49,49)
  cols(x,18,38,49)
  for(let i=21;i<60;i+=18)px(x+2,i,115)
 }
 for(let x=0;x<240;x+=5)cols(x,0,11,112,48,49)
 rows(0,7,W,114,49,48,112,112)
 rows(0,35,W,113,49,113);rows(0,50,W,113,48,48,112,112,112)
 for(let x of [14,83,140,210]){
  cols(x,0,54,112,113,114,49,48,113,112,112,113)
  rows(x,33,8,115,114,113,112)
 }
 for(let x of [0,96,120,216]){
  box(x+2,22,20,23,112);box(x+4,23,16,20,113)
  vent(x+6,26,12,7)
  rows(x+7,35,2,126);rows(x+11,35,2,115)
 }
 for(let x of [12,89,123,182]){
  wire(112,x,0,42,17);wire(112,x+1,0,42,18)
  wire(48,x-4,0,37,14)
 }
 for(let x of [0,111,222]){
  rows(x,10,18,112,113,112,84,86,84)
  rows(x+2,14,14,119)
 }
 // Machined floor panels. Display a long empty service lane down the centre.
 box(0,56,240,100,114)
 for(let j=0;j<4;j++){
  let y=58+j*22
  for(let x=-(j%2)*24;x<240;x+=48){
   rows(x,y,48,113);rows(x+2,y+1,32,115)
   cols(x,y,22,113)
   for(let xx of [x+3,x+44])for(let yy of [y+3,y+19])px(xx,yy,113)
   if(!next(3))rows(x+27,y+20,11,49)
  }
 }
 for(let x of [32,192]){
  box(x,57,16,89,49)
  for(let j=58;j<145;j+=3)rows(x+2,j,12,114,114)
  for(let k of [0,14])cols(x+k,57,89,113,115)
 }
 for(let x of [68,168]){
  cols(x,57,88,49,113,115)
  for(let y=67;y<145;y+=19){
   rows(x-1,y,5,113,115,114,113)
   px(x+1,y+2,113)
  }
 }

 // Striped thresholds between the siding and the bare deck.
 for(let x of [0,208])for(let y of [71,129]){
  rows(x,y-1,32,49)
  for(let i=0;i<4;i++)plane(67,x+i*8+3,y,x+i*8+7,y,x+i*8+4,y+4,x+i*8,y+4)
  rows(x,y+4,32,49)
 }
 for(let y=64;y<144;y+=22)for(let x of [71,160]){
  rows(x,y,7,49,49)
  rows(x,y+1,3,83)
 }
 // Recessed chambers, elevator rails and glowing solenoids.
 function pod(x){
  oval(x,54,36,8,112)
  box(x-18,5,37,43,112)
  box(x-15,5,31,40,16)
  for(let i=-14;i<=14;i+=7)cols(x+i,8,34,17)
  for(let y of [16,29])rows(x-14,y,29,49,48,112)
  for(let s of [-1,1]){
   const X=x+11*s
   cols(X-2,7,35,17,18,19,18,17)
   cols(X,15,8,85);cols(X,28,12,85)
  }
  for(let i=0;i<24;i++)px(x+next(21)-10,13+next(28),next(4)?18:85)
  for(let i=0;i<3;i++){
   const w=33-3*i,y=54-i*4
   oval(x,y,w,6,48);oval(x,y-2,w,6,115);oval(x,y-3,w,6,114)
  }
  oval(x,43,23,5,112);oval(x,42,20,4,18);oval(x,42,16,3,85)
  oval(x,41,15,2,38);oval(x,41,11,1,17)
  rows(x-6,45,13,119);rows(x-5,46,11,38)
  oval(x,8,26,7,112);oval(x,9,21,5,49);oval(x,10,17,4,38);oval(x,10,14,3,112)
  oval(x,10,9,2,18);oval(x,11,6,1,37)
  for(let s of [-1,1]){
   function b(u,y,w,h,c){box(s===1?x+u:x-u-w+1,y,w,h,c)}
   b(17,0,8,51,112);b(18,2,5,47,113);b(18,8,1,33,18)
   b(19,9,3,31,16);b(20,13,1,24,38)
   b(21,2,8,15,112);b(22,2,5,12,49);b(22,2,2,7,114)
   b(20,18,10,21,112);b(21,17,8,21,113);b(21,18,2,19,114)
   b(23,19,5,17,16);b(24,20,3,15,18)
   for(let y of [21,26,31]){b(24,y,3,3,38);b(25,y,1,3,86)}
   b(20,43,8,8,112);b(21,42,6,7,114);b(23,43,5,5,49)
  }
  for(let i=0;i<7;i++)rows(x-10+i*3,55,2,i===3?19:49)
  // Sparse bounce colour reflected in the floor on either side of hardware.
  
  for(let i=-15;i<=15;i++){
   const h=(15-Math.abs(i))>>1
   if(h>0)box(x+i,63,1,h,83)
  }
  rows(x-8,64,20,83);rows(x-3,65,5,84);rows(x-7,68,9,83)
  rows(x-8,71,8,83);rows(x+3,73,4,83);rows(x-4,77,6,83)
  rows(x-10,72,3,83)
  rows(x-1,48,5,85);rows(x,49,3,38)
  for(const u of [-15,13])rows(x+u,51,3,84)
 }
 pod(50);pod(190)
 // Foreground cutaway rail and a return cable with an asymmetric sag.
 rows(0,145,W,113,112,112,114,49,48,112)
 box(0,152,W,8,112)
 for(let x=0;x<240;x+=12)rows(x,153,9,48,49,48)
 for(let x of [3,86,132,215]){
  box(x,143,22,17,112);rows(x+1,144,20,115,114,114,113)
  cols(x+2,148,12,49,48,113)
  rows(x+8,146,9,48,112,18,85,17,112)
 }
 wire(48,19,147,73,9);wire(49,19,148,73,9)
 wire(112,151,147,69,12);wire(114,151,146,69,12)
 return Buffer.concat([yard,cells,transmitter])
}
