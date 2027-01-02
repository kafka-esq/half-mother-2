// Palace of glass. Keep the walkable part flat, even when the light falls across it.
// Occlusion and all interactive scenery belong to the field renderer.
'use strict'
module.exports = function tower17() {
 const W=240,H=160
 let a,seed=3601
 const rnd=n=>(seed=seed*16807%2147483647)%n
 const box=(x,y,w,h,c)=>{
  const r=Math.min(W,x+w); x=Math.max(x,0)
  if(x<r) for(let t=Math.max(y,0);t<Math.min(y+h,H);t++)a.fill(c,t*W+x,t*W+r)
 }
 const row=(x,y,w,...colors)=>colors.forEach((c,j)=>box(x,y+j,w,1,c))
 const col=(x,y,h,...colors)=>colors.forEach((c,i)=>box(x+i,y,1,h,c))
 const p=(x,y,c)=>box(x,y,1,1,c)
 function path(c,...v){
  for(let i=2;i<v.length;i+=2){
   const x=v[i-2],y=v[i-1],dx=v[i]-x,dy=v[i+1]-y
   const n=Math.max(Math.abs(dx),Math.abs(dy),1)
   for(let j=0;j<=n;j++)p(x+Math.round(j*dx/n),y+Math.round(j*dy/n),c)
  }
 }
 function slab(c,...v){
  for(let j=0;j<H;j++){
   let hits=[]
   for(let i=0,k=v.length-2;i<v.length;k=i,i+=2) {
    if((v[i+1]>j)===(v[k+1]>j))continue
    hits.push(Math.round(v[i]+(j-v[i+1])*(v[k]-v[i])/(v[k+1]-v[i+1])))
   }
   hits.sort((x,y)=>x-y)
   for(let l=0;l<hits.length;l+=2)box(hits[l],j,hits[l+1]-hits[l],1,c)
  }
 }
 function oval(x,y,w,h,c){
  for(let j=-h;j<=h;j++){
   let r=Math.round(w*Math.sqrt(1-(j/(h+.24))**2))
   box(x-r,y+j,r*2+1,1,c)
  }
 }
 function glint(x,y,c){
  box(x-2,y,5,1,c);box(x,y-2,1,5,c);p(x,y,9)
 }
 function built(x,y,w,h,c){
  box(x,y,w,h,c);box(x+2,y-2,w-5,2,c)
  if(w>11)box(x+4,y-5,1,3,c)
 }
 function sky(){
  for(const [y,c] of [[0,105],[7,106],[14,107],[20,108],[25,109],[31,110],[37,111],[42,8]])box(0,y,W,60-y,c)
  for(let i=0;i<25;i++){
   let y=6+rnd(30), x=rnd(244)-8
   box(x,y,6+rnd(24),1,a[y*W+Math.min(239,Math.max(0,x))+720])
  }
  oval(39,30,9,9,111);oval(39,30,7,7,63)
  row(9,28,33,110);row(31,34,34,111)
  for(let i=0;i<W;i+=10)built(i,40+rnd(8),13,24,107)
  for(let i=1;i<W;i+=14)built(i,45+rnd(9),15,22,105)
 }
 function tracery(x,y,w,lit){
  box(x,y,w,6,112);row(x,y+6,w,115)
  for(let i=x+2;i<x+w-1;i+=3)col(i,y+1,4,113,lit?39:114)
 }
 function runway(){
  box(0,58,W,102,114)
  for(let y=67;y<160;y+=24){
   row(0,y,W,113)
   for(let x=-14+(y%48<24?24:0);x<W;x+=48){
    box(x,y+1,1,23,113)
    row(x+2,y+1,13,27);row(x+25,y+1,15,27)
    p(x+2,y+3,113);p(x+45,y+3,113)
    if(rnd(3)==0){row(x+5,y+19,6,113);row(x+6,y+17,4,113)}
   }
  }
 }
 const intake=a=Buffer.alloc(W*H,112)
 runway()
 // The induction coils sit behind two stepped, tapered pylons.
 for(let x=0;x<W;x+=6)col(x,0,49,113,114,113,113,112,112)
 for(let x of [14,58,182,226]){
  col(x-5,0,48,112,16,17,18,39,38,37,39,17,16,112)
  for(let y of [3,36]){
   box(x-8,y,17,6,112);row(x-7,y+1,15,115,114,113)
  }
 }
 row(0,46,W,112,113,114,113,112,112,114,113,112,112,112,112,112,113,113)
 for(let x of [27,198]){
  col(x-3,0,55,112,114,115,114,114,114,113,113,112,113,113,113,114,114,115,112,113,113,112,112)
  box(x+3,0,4,29,112);col(x+4,17,11,39,37)
  tracery(x-2,32,14,false)
  box(x-6,42,24,14,112);box(x-5,43,22,7,114)
  row(x-4,43,20,116);row(x-3,50,17,115,114,113,113)
  row(x,46,8,112,112);row(x+1,46,4,126);p(x+2,46,127)
 }
 for(let s of [-1,1]){
  const X=t=>120+s*t
  slab(112,X(20),-1,X(56),-1,X(48),35,X(62),59,X(21),59)
  slab(114,X(27),0,X(53),0,X(44),34,X(56),55,X(30),55)
  slab(113,X(28),0,X(45),0,X(38),35,X(48),55,X(30),55)
  path(115,X(52),0,X(44),34,X(56),54)
  path(112,X(48),0,X(41),33,X(49),49)
  path(39,X(44),4,X(39),26);path(37,X(43),5,X(39),19)
  path(38,X(41),39,X(48),52)
  for(let t of [26,61]){
   let x=X(t)
   box(x-3,57,7,105,113);box(x-2,58,5,102,112)
   box(x-1,60,3,99,17);box(x,60,1,99,18)
   for(let j=59;j<160;j+=20){
    row(x-3,j,7,114,115,114,113)
    if(t===61)row(x-1,j+5,3,39,38)
   }
  }
 }
 // Reflected light diffuses rapidly into the slats.
 for(let y=59;y<H;y++){
  let span=18-rnd(3)+Math.floor((y-59)/10)
  for(let x=120-span;x<=120+span;x++){
   let dist=Math.abs(x-120)*3+2*(y-59)+14*Math.floor(Math.abs(x-120)/6)+((y*17)%13)
   if(a[x+y*W]===114&&dist<105)a[x+W*y]=dist<23?39:dist<59?18:50
  }
 }
 for(let i=0;i<32;i++)box(116+rnd(14)-rnd(10),61+rnd(34),3+rnd(11),1,i%6?39:38)
 box(90,0,61,55,112)
 for(let r=29;r>0;r--){
  let c=r>27?114:r>24?113:r>23?115:r>15?112:r>11?17:r>8?39:r>5?38:r>3?37:9
  oval(120,24,r,r,c)
 }
 for(let i=0;i<8;i++){
  // Each blade is painted as three beveled planes with an illuminated tip.
  const angle=Math.PI*i/4
  function blade(c,...v){
   let pts=[]
   for(let n=0;n<v.length;n+=2){
    let x=v[n],y=v[n+1]
    pts.push(120+Math.round(x*Math.cos(angle)-y*Math.sin(angle)),24+Math.round(y*Math.cos(angle)+x*Math.sin(angle)))
   }
   slab(c,...pts)
  }
  blade(112,12,-3,19,-8,26,-8,28,2,23,8,16,6,12,3)
  blade(115,14,-3,20,-7,25,-7,26,1,21,6,17,5,14,2)
  blade(114,15,-2,20,-5,25,-6,25,1,21,5,17,4,15,2)
  blade(113,17,-1,24,-4,24,1,20,4,17,3)
  blade(39,13,-2,16,-4,16,4,13,2)
  blade(37,13,-1,14,-2,14,2,13,1)
 }
 row(78,24,86,37);row(112,23,17,63,9)
 glint(101,24,9);glint(123,20,9)
 for(let x of [81,158])for(let y=5;y<50;y+=7)p(x+rnd(3),y,38)
 row(0,56,240,112,114,113,112)
 for(let x of [0,41,107,181,224])row(x,56,x===107?27:16,39,37)

 // The administrator kept the view. A long runner cuts through the cold floor.
 const office=a=Buffer.alloc(W*H,112)
 sky()
 for(let x of [0,20,49,72,157,180,209,232]){
  col(x,0,58,112,113,113,112,112,112,105,106)
  col(x+6,18,29,106,109)
 }
 box(81,0,76,57,112)
 for(let s of [-1,1]){
  const X=t=>120+s*t
  slab(113,X(52),0,X(27),0,X(20),24,X(31),53,X(40),53,X(39),35)
  path(114,X(48),0,X(35),36,X(39),51)
  path(112,X(46),0,X(33),35,X(36),51)
  path(114,X(33),0,X(27),14,X(27),24)
  path(115,X(49),0,X(38),31)
  let x=X(30)
  col(x-2,15,11,112,17,38,39,112)
  box(x-2,12,5,2,114);row(x-1,13,3,37)
 }
 box(0,54,W,106,113)
 for(let y=62;y<160;y+=18){
  for(let x=0;x<240;x+=30){
   row(x+1,y,29,114);box(x,y,1,18,114)
  }
 }
 for(let x of [8,28,57,165,188,217]){
  let d=x<100?-1:1,w=x===28||x===188?21:15
  for(let y=54;y<H;y++){
   let off=Math.floor((y-54)/3)*d
   box(x+off,y,w,1,y<56?108:y<63?106:y<86?105:40)
   if(y<125)box(x+off+(d<0?w-2:0),y,2,1,y<80?107:105)
   if((y-62)%18===0)box(x+off,y,w,1,y<80?106:104)
  }
 }
 // Gold braid, dark repeating lozenges, contrasting fringe.
 box(73,55,95,105,104);box(77,55,87,105,105)
 for(let x of [74,160]){
  col(x,55,105,66,69,67,104,70,68,66)
  for(let y=56;y<160;y+=10){
   path(68,x+1,y,x+3,y+3,x+5,y,x+3,y-3,x+1,y)
   p(x+3,y,70)
  }
 }
 for(let x=86;x<=154;x+=17)for(let y=70;y<H;y+=17){
  path(104,x-5,y,x,y-4,x+5,y,x,y+4,x-5,y)
  row(x-1,y,3,106);p(x,y-1,106);p(x,y+1,106)
 }
 for(let x=82;x<160;x++)p(x,55,104)
 // Terminal's tiny cyan broadcast and two suspended prisoner braces.
 box(99,0,43,26,112);box(100,1,41,23,114);box(101,1,39,21,113)
 box(103,3,35,17,17);box(104,4,33,15,39)
 for(let i=6;i<20;i+=4)row(104,i,33,18)
 oval(120,10,7,5,17)
 slab(17,107,19,112,15,120,13,129,15,133,19)
 row(115,9,11,38);row(118,10,5,37,38)
 box(122,11,2,3,38)
 for(let x of [106,129]){
  row(x,6,6,37);row(x,8,4,38);row(x,13,7,38)
 }
 col(117,26,10,113,114,113,112,113,114,113)
 for(let x of [42,198]){
  col(x-1,0,22,112,114,112)
  path(112,x,12,x-8,24,x-8,46,x-5,52,x+5,52,x+8,46,x+8,24,x,12)
  col(x-8,24,20,113,114,115,112)
  col(x+5,24,20,112,114,113,112)
  for(let y of [25,43]){
   box(x-10,y,21,6,112);row(x-9,y+1,19,115,114,113,113)
   row(x-3,y+2,7,17,38)
  }
  row(x-7,50,15,114,113,112,112)
 }
 oval(120,55,44,6,104)
 box(86,39,69,16,112);box(88,41,65,11,113)
 box(91,43,58,10,104);box(93,45,54,7,105)
 for(let x of [88,103,135,150])col(x,42,12,112,106,67,112)
 slab(112,84,41,92,33,149,33,157,41)
 slab(106,86,40,93,34,148,34,155,40)
 row(84,40,73,69,66,112);row(86,54,69,112,114,112)
 box(114,31,13,7,112);row(115,32,11,39,38,37,39)
 row(132,35,10,66,70,71);row(135,36,5,67)
 box(102,31,5,6,112);row(103,32,3,95,93,92,92)
 p(107,33,92);p(107,34,92)
 // Dark-energy gantry. The aperture itself is a separately animated actor.
 const crown=a=Buffer.alloc(W*H,112)
 sky();runway()
 box(118,0,94,59,112)
 for(let x of [58,71,82,96,107]){
  col(x,0,56,112,113,114,113,112)
  row(x,28+rnd(11),5,115,112)
 }
 for(let x of [2,89,231]){
  box(x-8,0,18,56,112)
  col(x-7,0,55,113,114,115,112,17,18,39,38,37,38,18,17,112,114,113)
  for(let y of [6,47]){
   box(x-10,y,21,7,112)
   row(x-9,y+1,19,115,114,113,113)
   row(x-2,y+2,5,17,38)
  }
 }
 for(let x of [17,36,55]){
  box(x,39,3,17,112);col(x,39,14,115,114,112)
 }
 row(12,38,57,116,114,112);row(12,46,56,114,112)
 for(let i of [-1,1]){
  let x=165+i*53
  col(x-7,0,60,112,113,114,115,114,112,112,39,37,38,17,112,113,114,112)
  for(let y=11;y<50;y+=18){
   box(x-11,y,23,7,112)
   row(x-10,y+1,21,115,114,114,113,113)
   row(x-4,y+2,9,112,38)
  }
  path(114,x,8,x-27*i,27,x-27*i,61)
  path(39,x,10,x-26*i,29,x-26*i,61)
 }
 oval(165,46,52,48,113);oval(165,46,48,44,114)
 oval(165,46,45,41,17);oval(165,46,44,40,39)
 oval(165,46,43,39,17);oval(165,46,41,37,16)
 oval(165,46,38,34,112)
 for(let x=124;x<=210;x+=8)col(x,0,15,113,114,112,112)
 col(161,0,20,17,39,38,37,119,37,38,39,17)
 row(0,55,114,112,114,113,112,113)
 row(216,55,24,112,114,113,112,113)
 for(let x=10;x<119;x+=23)row(x,56,12,39,37)
 for(let y=62;y<160;y+=11){
  let x=27+rnd(12)
  row(x,y,24,115);row(x+5,y+1,5,115)
 }
 for(let y=58;y<H;y++){
  for(let x=0;x<240;x++){
   let j=y*W+x
   if(a[j]===114){
    let r=Math.abs(x-165)*2+2*(y-60)+((y*17)%13)
    a[j]=r<86?18:r<140?50:114
   }
  }
 }
 oval(165,83,47,10,113);oval(165,80,47,11,112)
 oval(165,80,43,9,39);oval(165,80,41,8,17)
 oval(165,80,37,7,112)
 for(let x of [10,220]){
  box(x,59,9,101,112)
  col(x+1,59,101,113,114,113,17,39,113,114)
  for(let y=64;y<159;y+=24)row(x,y,9,114,115,114,113)
 }
 for(let x of [159,167,180])for(let i=0;i<9;i++)row(x+rnd(9)-6,94+rnd(19),2+rnd(8),i%4?18:39)
 glint(41,26,8)
 return Buffer.concat([intake,office,crown])
}
