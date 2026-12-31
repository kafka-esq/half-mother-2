// Water Hazard shore visits. Static architecture is drawn on the LCD grid.
// The east and west prop groups occupy the same two footprints in each room.
;(()=>{
 let seed=70409
 const pick=n=>{seed=seed*16807%2147483647;return seed%n}
 const rows=(x,y,d,pal)=>pal.forEach((v,i)=>r(x,y+i,d,1,v))
 const cols=(x,y,d,pal)=>pal.forEach((v,i)=>r(x+i,y,1,d,v))
 const path=(c,...u)=>{for(let i=2;i<u.length;i+=2)l(u[i-2],u[i-1],u[i],u[i+1],c)}
 function patch(x,y,dx,dy,c){
  q(x,y,dx,dy,112);q(x+1,y+1,dx-2,dy-2,c)
  r(x+2,y+1,dx-4,1,c+2);r(x+1,y+2,1,dy-4,c+1)
  r(x+2,y+dy-2,dx-4,1,c-1);r(x+dx-2,y+3,1,dy-5,c-1)
 }
 function dots(x,y,w,h,n,c,size=4){
  for(let i=0;i<n;i++)r(x+pick(w),y+pick(h),1+pick(size),1,c)
 }
 function floor(c,boards){
  for(let y=60;y<160;y+=boards?8:20){
   let d=boards?8:20
   r(0,y,240,d,c);r(0,y,240,1,c-1)
   for(let x=-32+pick(17);x<240;){
    let z=boards?42+pick(34):40
    let tone=pick(5)?c:c+1
    r(x,y+1,z-1,d-1,tone)
    r(x,y+1,z-1,1,tone+1);r(x,y,1,d,c-1)
    if(boards){
     p(x+2,y+3,c-1);p(x+z-3,y+5,c-1);dots(x+3,y+2,z-13,5,3,c-1,10)
    }else{r(x+1,y+1,1,d-2,c+1);dots(x+5,y+4,z-12,d-6,3,c-1)}
    x+=z
   }
  }
  shadow(0,61,240,5)
 }
 function tint(x,y,w,d,k){
  for(let j=y;j<y+d;j++)for(let i=Math.max(x,0);i<Math.min(x+w,240);i++){
   let c=a[j*240+i]
   p(i,j,Math.max(c+k,c&~7))
  }
 }
 function shadow(x,y,w,d,k=-2){
  for(let j=0;j<d;j++)tint(x+(j>>1),y+j,w,1,k)
 }
 function beam(x,y,w,h,dx,k=1){
  for(let j=0;j<h;j++)tint(x+Math.floor(dx*j/h),y+j,w,1,k)
 }
 function entry(c){
  for(let flip=0;flip<2;flip++){
   let x=flip?224:0
   r(x,60,16,100,112);r(x+2,62,12,95,c-2)
   cols(x+1,60,96,[c+1,c,c-1]);cols(x+10,60,96,[c-1,c,c+1,c-1])
   for(let y of [72,107,140])patch(x-1,y,17,8,c)
   let i=flip?134:0
   r(i,145,106,16,112);rows(i,145,106,[112,c+2,c+1,c,c-1,112,c-2])
   for(let j=i+7;j<i+106;j+=26)cols(j,150,10,[112,c,c-1,c-2,112])
  }
  for(let x of [100,132])patch(x,143,8,20,c)
  for(let y=145;y<160;y+=4)rows(108,y,24,[c+2,c+1,c-1,112])
  exitMark()
 }
 function exitMark(){
  stamp(116,145,`
   ...kkk...
   ...kyk...
   .k.kyk.k.
   kykyyykyk
   .kyyyyyk.
   ..kyyyk..
   ...kyk...
   ....k....
  `,{k:112,y:62})
 }
 function rag(x,y,c){
  q(x,y,38,24,c-2);q(x+1,y+1,36,22,c)
  b(x+3,y+3,32,18,c,c+1);b(x+4,y+4,30,16,c,c-1)
  for(let k=x+4;k<x+35;k+=3)for(let j of [-1,23])r(k,y+j,1,2,c+2)
 }
 function windowPane(x,y,d,v,sunset){
  patch(x-3,y-3,d+6,v+7,65)
  b(x,y,d,v,113,112)
  let sky=sunset?[109,110,102,103]:[83,84,85,86]
  for(let j=0;j<v-2;j++)r(x+1,y+j+1,d-2,1,sky[Math.floor(j*4/(v-2))])
  for(let i=x+1;i<x+d-5;){
   let h=pick(7)+2
   r(i,y+v-h-1,4,h,sunset?106:50);if(pick(4)==0)r(i+1,y+v-h-6,1,6,65)
   i+=4
  }
  for(let i=x+12;i<x+d-5;i+=12)cols(i,y,v,[112,114])
  rows(x,y+(v>>1),d,[112,114]);rows(x-4,y+v,d+8,[112,68,65,112])
 }
 function timber(x,y,h,c=73){
  cols(x,y,h,[40,c-1,c+1,c,c,c,c-1,40])
  for(let i=0;i<h;i+=12)r(x+3+pick(3),y+i,1,pick(8),c-1)
  for(let i of [y+5,y+h-8]){patch(x-1,i,10,6,114);p(x+2,i+2,118)}
 }
 function paper(x,y,c){
  r(x+1,y+1,9,6,64);r(x,y,9,6,c);r(x+2,y+2,4,1,c-2);r(x+2,y+4,5,1,c-2);p(x+8,y,c-2)
 }
 function pennant(x,y){
  for(let i=0;i<17;i++)r(x,y+i,23,1,i>14?97:107)
  for(let i=0;i<4;i++)r(x+2+i*6,y+16,3,pick(4)+1,98)
  stamp(x+7,y+3,`
   111111111
   111111111
   ......111
   .....111.
   ....111..
   ...111...
   ...111...
   ..111....
   ..111....
   ..111....
  `,{1:8})
 }
 function can(x,y,c){
  q(x-6,y-13,13,15,112)
  cols(x-5,y-11,12,[c-1,c+1,c+1,c,c,c,c,c-1,c-1,c-1,c-2])
  for(let j of [-7,-3])rows(x-5,y+j,11,[112,c+1])
  o(x,y-11,6,3,112);o(x,y-11,5,2,c+1);o(x,y-11,4,1,c);p(x-2,y-11,112)
 }
 function crate(x,y,w,c=74){
  b(x,y,w,15,c-1,40);b(x+2,y+5,w-4,8,c-1,c+1)
  path(c+1,x+2,y+5,x+w-3,y+12);path(c,x+2,y+12,x+w-3,y+5)
  rows(x+1,y+1,w-2,[c+2,c+1,c,40]);r(x+2,y+2,w-4,1,c)
 }
 // Station 7. Light falls through split rafters. The shell has shattered
 // the wall behind the old loading ramp, scattering splinters across it.
 start(240,160,40)
 floor(66,true)
 for(let x=4;x<240;x+=9){
  let c=pick(3)?105:106
  r(x,0,8,60,c);r(x+1,0,1,60,c+1)
  for(let i=0;i<4;i++)r(x+2+pick(5),pick(52),1,pick(7),c-1)
 }
 rows(0,54,240,[40,75,74,73,72,40,40])
 for(let x of [27,155]){
  windowPane(x,8,52,32,true)
  for(let i=0;i<4;i++){
   beam(x+2+i*12,60,10,22,10)
   beam(x+14+i*12,85,10,36,16)
  }
 }
 for(let x of [7,84,142,216])timber(x,0,62)
 for(let j=0;j<4;j++){
  l(12,28+j,40,j,j?74:40);l(195,j,219,24+j,j?74:40)
 }
 pennant(49,28)
 // Plank ramp and rope railing.
 shadow(89,59,63,36,-1)
 for(let j=0;j<7;j++){
  let x=93-j,y=58+j*5,u=53+j*2
  rows(x,y,u,[40,69,67,67,66])
  dots(x+5,y+2,u-16,2,3,66,9);p(x+3,y+2,40);p(x+u-4,y+2,40)
 }
 for(let j of [-1,1]){
  for(let k=0;k<3;k++)timber(116+j*(27+3*k),42+k*14,21)
  for(let k=0;k<2;k++)for(let i=0;i<2;i++)l(120+j*(27+3*k),48+14*k+i,120+j*(30+3*k),62+14*k+i,45)
 }
 // Crushed siding and a black, splayed capsule.
 for(let j=0;j<42;j++){
  let w=12+pick(9)
  r(119-w,17+j,2*w,1,112)
 }
 for(let j=0;j<9;j++){
  let x=95+pick(41),y=7+pick(13)
  for(let i=0;i<3;i++)l(x+i,y,x+6+i,y+19,[40,74,76][i])
 }
 for(let j of [-1,1]){
  for(let i=0;i<7;i++)l(117+j*5+i,32,117+j*21+i,54,[112,114,115,50,49,113,112][i])
  path(40,120+j*9,34,120+j*20,38,120+j*27,57)
 }
 for(let i=0;i<26;i++){
  let u=Math.min(10,3+(i>>1))
  let x=116+Math.floor(i/6)
  r(x-u,17+i,u*2+1,1,112);r(x-u+1,17+i,u*2-2,1,49)
  r(x-u+2,17+i,3,1,115);r(x+2,17+i,3,1,113)
 }
 for(let j of [30,34,38])rows(110,j,19,[112,114])
 q(110,40,21,17,112);q(112,42,17,13,114);q(114,43,13,12,112)
 rows(114,44,12,[122,125,59]);r(117,44,6,1,62)
 for(let i=0;i<34;i++){let x=75+pick(86),y=55+pick(40);l(x,y,x+pick(7),y-pick(3),pick(2)?75:72)}
 shadow(48,103,32,11);crate(48,93,23);can(72,109,98)
 shadow(159,118,32,12);crate(160,109,32,66)
 // A blanket and an abandoned book on the crate.
 q(162,108,14,12,18);rows(164,116,10,[17,20]);paper(178,109,71)
 entry(66)
 require('./kanal15')('Loft10',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkLoft10')

 function stone(c){
  for(let y=-1;y<60;y+=9)for(let x=-(y%2)*12;x<240;x+=24){
   let tone=pick(6)?c:c+1
   r(x,y,24,9,c-1);r(x+1,y+1,23,8,tone)
   r(x+1,y+1,23,1,tone+1);dots(x+3,y+2,14,5,2,c-1)
  }
  rows(0,54,240,[112,c+1,c,c-1,c-1,112,112])
 }
 function hazard(x,y,v){
  r(x,y,v,6,112)
  for(let j=1;j<=4;j++)for(let i=j;i<v-2;i+=8)r(i+x,y+j,4,1,j>3?75:61)
 }
 function disk(x,y,colors){
  for(let i=colors.length;i;i--)o(x,y,i,i,colors[colors.length-i])
 }
 function dial(x,y){
  disk(x,y,[112,116,114,112,118,118,118]);l(x,y,x+2,y-2,123);p(x,y,112)
 }
 function worktop(x,y,w,c=74){
  shadow(x,y+11,w,10)
  for(let j of [x+1,x+w-5])cols(j,y+5,12,[112,c,c-1,112])
  b(x,y,w,11,c,112);rows(x+1,y+1,w-2,[c+2,c+1,c+1,c+1,c+1,c+2,112,c,c-1])
 }
 function mug(x,y){
  b(x+3,y-3,4,3,112,117);q(x-2,y-5,7,7,112)
  r(x-1,y-4,5,5,117);r(x,y-4,3,1,72);r(x+3,y-3,1,4,115)
 }
 function lamp(x,y,c){
  cols(x-1,0,y,[112,114,112])
  for(let i=0;i<7;i++){
   r(x-2-i,y+i,5+2*i,1,112)
   if(i>0)r(x-1-i,y+i,3+2*i,1,c)
   if(i>0)r(x-i,y+i,2,1,c+2)
  }
  rows(x-9,y+7,19,[112,111]);r(x-6,y+8,13,1,119);r(x-3,y+9,7,1,62)
 }
 // Floodgate checkpoint. Warm light through the steel gate carries
 // the eye up from the entry steps to the brass padlock.
 start(240,160,112)
 floor(90,false);stone(50)
 for(let x of [3,225])timber(x,0,62,114)
 for(let j=0;j<3;j++)rows(0,2+4*j,240,[112,115,114,113])
 for(let x of [27,65,176,205])patch(x,1,5,14,114)
 for(let x of [20,39,58]){
  patch(x,17,18,44,114);r(x+2,20,14,37,113);r(x+3,21,13,36,114)
  for(let y of [24,27,30,52])rows(x+5,y,9,[112,115])
  cols(x+5,38,5,[112,116,113])
 }
 paper(46,34,70);paper(41,40,117)
 patch(85,0,70,62,113);r(93,9,54,51,112)
 for(let y=11;y<=58;y++)r(95,y,50,1,[109,110,111,103,94,69][Math.floor((y-11)/8)])
 for(let i=95;i<144;i+=9){
  let h=pick(9)+12;r(i,58-h,8,h,89);rows(i,58-h,8,[90,65])
 }
 rows(95,48,50,[66,69,68,67,68,68,68,68,67,67,66])
 for(let x=96;x<=144;x+=6){
  cols(x-1,10,50,[112,115,113])
  if(x<144)beam(x+2,61,3,41,18,2)
 }
 for(let y of [18,39,55])rows(94,y,52,[112,115,113,112])
 for(let x of [89,151]){
  cols(x-1,10,49,[112,114,115,112]);for(let y of [20,48])patch(x-3,y,8,7,114)
 }
 hazard(90,3,59)
 patch(112,37,17,7,115)
 stamp(114,37,`
  ....kkkkk....
  ...kwwwwwk...
  ..kwskkkswk..
  ..ksk...ksk..
  ..ksk...ksk..
  .kkkkkkkkkkk.
  kyyhhhhhhhyyk
  kywyyyyyyyyok
  kywyykkkyyyok
  kywyykkkyyyok
  kygyyykyyygok
  kyggggkggggok
  koooooooooook
  .kkkkkkkkkkk.
 `,{k:112,w:119,s:116,y:61,h:63,o:74,g:60})
 path(112,157,10,157,30,166,30,166,51,192,51,192,28,207,28,207,12)
 patch(160,16,31,32,114);b(164,20,23,13,16,112)
 for(let i=0;i<8;i++)r(166+pick(6),22+i,7+pick(8),1,20)
 r(166,24,14,1,85)
 for(let x of [166,175,184]){disk(x,40,[112,113,x===184?124:52]);p(x-1,39,x===184?126:53)}
 q(198,19,20,23,112);q(200,21,16,19,81);word(203,25,'02',117);r(202,34,12,2,124)
 shadow(48,102,32,11);crate(48,93,31,50)
 for(let x of [54,69]){
  q(x-4,90,12,9,112);q(x-3,91,10,6,114);r(x-2,91,6,1,116);r(x-2,95,8,2,112);p(x-1,95,19)
 }
 worktop(160,110,32,114);mug(183,114);paper(169,112,71)
 patch(161,101,12,13,113);r(163,94,1,8,112);rows(163,104,8,[19,20,112,113,114,112,114,112])
 entry(114)
 require('./kanal15')('Depot10',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkDepot10')

 function corrugation(c){
  for(let x=0;x<240;x+=5){
   cols(x,0,60,[c-2,c-1,c+1,c,c])
   for(let j=0;j<3;j++)r(x+pick(3)+2,pick(46),1,pick(14),c-1)
  }
  rows(0,54,240,[112,66,65,64,40,40,112])
 }
 function wheel(x,y,c){
  disk(x,y,[112,c+2,c,c-1,112,113,113,113,113])
  for(let i of [-1,1]){
   l(x-6,y-6*i,x+6,y+6*i,c);l(x-6,y-6*i-1,x+6,y+6*i-1,c+1)
  }
  disk(x,y,[112,c+2,c])
 }
 function hook(x,y){
  cols(x,0,y,[112,114])
  stamp(x-3,y,`
   ..kkkk..
   ..kssk..
   ..kssk..
   ...ksk..
   .kkssk..
   kkwwkk.k
   kskk..kk
   ksk..ksk
   .ksssskk
   ..kkkkk.
  `,{k:112,w:117,s:115})
 }
 // Salvage shop. A hand-plotted river route, a repurposed rail
 // under a cobbled-together gun, and a little life by the window.
 start(240,160,112)
 floor(66,true);corrugation(74)
 for(let x of [4,77,153,226])timber(x,0,62,65)
 windowPane(165,6,52,32,true)
 for(let i=0;i<4;i++){
  beam(165+i*12,61,10,23,-11,2);beam(151+i*12,87,10,19,-9)
 }
 for(let i=0;i<4;i++)cable(7,9+i*2,157,3+i*2,9+i,i%2?65:112)
 patch(19,10,51,36,73);b(22,13,45,30,69,40);r(24,14,42,27,71)
 for(let i=0;i<24;i++){
  let x=25+pick(35),y=15+pick(23)
  r(x,y,3+pick(3),2+pick(2),pick(3)?69:68)
 }
 for(let i=0;i<5;i++)path(i===0?50:84,29+i,41,39+i,32,36+i,24,54+i,14)
 path(106,28,34,35,29,33,23,47,16,59,18)
 for(let x of [25,63])for(let y of [15,39])p(x,y,98)
 rows(52,33,10,[67,71,67,71,67]);disk(40,28,[97,124,126]);paper(19,38,94)
 hook(91,16);hook(146,21)
 lamp(119,6,49)
 worktop(91,46,58,74);patch(107,53,27,8,98);r(115,55,10,2,112)
 paper(95,48,70);mug(142,49)
 const emptyStand=Buffer.concat(Array.from({length:28},(_,i)=>a.subarray((25+i)*240+100,(25+i)*240+146)))
 emit("kkEmptyStand",emptyStand)
 // Rotor, swivel bracket and perforated barrel.
 patch(113,40,13,11,114);patch(110,48,20,4,114)
 cols(116,42,8,[112,115,114,112,114,112]);disk(111,36,[112,114,113,112,50,115,114,112,113])
 patch(115,30,27,8,114);rows(116,35,23,[113,112]);r(121,31,15,1,117)
 for(let i=0;i<5;i++)r(123+3*i,33,2,2,112)
 for(let x of [120,138])patch(x,29,5,10,114)
 disk(113,36,[112,115,114,112,82,38,85]);r(111,34,2,2,119)
 path(112,105,35,102,35,102,43,105,45,110,45)
 r(104,40,3,3,112)
 // Trailing leaves and a buoy.
 for(let x of [175,183,201]){
  let j=x===201?2:0
  for(let i=-2;i<=2;i++){
   let y=36-pick(6)-j
   l(x,39,x+i*3,y,22);o(x+i*3,y,2,2,23);r(x+i*3-1,y-1,2,1,24)
  }
  patch(x-4,36,9,7,99)
 }
 for(let y=-12;y<=12;y++)for(let x=-12;x<=12;x++){
  let d=Math.round(Math.hypot(x,y)),stripe=Math.abs(Math.abs(x)-Math.abs(y))<3
  if(d>6&&d<=12)p(218+x,49+y,stripe?[112,68,69,70,71,112][d-7]:[112,99,107,108,110,112][d-7])
 }
 shadow(48,104,31,10);can(55,108,50);crate(62,95,18,74);wheel(71,94,98)
 rag(157,104,106)
 worktop(160,110,32,50);patch(162,102,15,12,98);rows(163,108,13,[112,109]);r(168,108,4,3,115)
 mug(185,114);path(112,168,127,174,125,183,126,189,132,203,132,223,110)
 entry(66)
 require('./kanal15')('Shop10',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkShop10')

 // Spillway control house. Amber corrugated iron and the blue glow
 // of a tower of old cathode ray screens flank the gate throw.
 start(240,160,112)
 floor(114,false);corrugation(66)
 for(let j=0;j<7;j++)rows(12,6*j,72,[112,100,98,97])
 for(let x of [4,77,151,226])timber(x,0,62,114)
 for(let x of [24,59])cols(x,0,55,[112,116,114,113,112])
 // Main generator, foot mounts and fan housing.
 for(let x of [22,54])patch(x,47,15,13,114)
 o(44,30,24,24,112);o(44,30,22,22,115);o(44,31,22,21,114)
 o(44,31,20,20,112);o(44,31,18,18,113)
 for(let i=0;i<10;i++){
  let angle=2*Math.PI*i/10
  let X=(u,j)=>44+Math.round(Math.cos(angle+j)*u)
  let Y=(u,j)=>31+Math.round(Math.sin(angle+j)*u)
  for(let j=0;j<6;j++)l(X(4,j*.07),Y(4,j*.07),X(17,j*.04+.29),Y(17,j*.04+.29),[115,50,114,114,49,112][j])
  p(X(21,0),Y(21,0),117)
 }
 disk(44,31,[112,115,114,114,112,74,76,74,72])
 for(let i=0;i<3;i++)cable(62,17+i,188,3+i,20,[112,114,113][i])
 for(let x of [15,70,165,215])patch(x,34,6,22,114)
 for(let j=0;j<3;j++)rows(158,35+j*8,70,[112,75,74,73,72,112])
 patch(173,1,33,37,65);b(176,4,27,10,98,112)
 word(181,6,'DAM',119)
 dial(182,25);dial(197,25)
 lamp(214,5,98)
 // Blue control screens. Broken little lines form a sluice schematic.
 patch(87,8,66,32,113)
 for(let x of [91,139])for(let y of [12,24]){
  b(x,y,10,11,82,112);q(x+1,y+1,8,9,83);r(x+2,y+2,6,2,84)
  rows(x+2,y+5,6,[82,84,83,84])
 }
 patch(101,3,38,37,114);b(105,6,30,29,81,112);q(107,7,26,27,83);q(108,8,23,24,84)
 for(let y=10;y<32;y+=3)r(109,y,19,1,83)
 path(82,109,12,114,12,114,17,126,17,126,12,130,12)
 path(85,109,21,114,21,114,27,126,27,126,21,130,21)
 for(let x of [117,120,123])r(x,12,1,13,85)
 r(110,9,10,2,117)
 patch(86,38,68,23,114);r(89,41,62,11,112);r(90,41,60,2,84)
 for(let x of [91,133])for(let j=0;j<2;j++)for(let i=0;i<5;i++)r(x+3*i,45+j*3,2,2,i===j?85:115)
 hazard(91,54,58)
 patch(110,39,21,21,115);q(114,41,13,17,112)
 cols(117,35,20,[112,118,116,115,114,113,112])
 disk(120,50,[112,115,114,112,114,116])
 patch(110,31,21,9,123);r(113,33,11,2,126);r(114,33,8,1,119)
 for(let j of [0,1,2])beam(92+j*20,61,16,14,5)
 for(let x of [19,198]){
  b(x,92,22,9,113,112);for(let i=0;i<6;i++)rows(x+2+i*3,93,1,[116,115,114,114,114,114,114])
 }
 shadow(47,104,33,11);can(55,107,74);can(70,106,98)
 shadow(159,118,33,12);patch(159,104,33,23,114);patch(161,105,29,9,115)
 for(let x of [165,183])cols(x,115,10,[112,114,115,112])
 wheel(175,106,107);r(171,119,10,1,112);rows(171,120,10,[115,112,115])
 entry(114)
 require('./kanal15')('Power10',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkPower10')

 // Pontoon. The free-standing frame leaves 2 x 20px working bays.
 // Barrel sprites have their own shadows and sit on the lip at y=47.
 start(240,160,51)
 floor(66,true)
 for(let j=0;j<160;j++){
  let u=pick(3)
  if(j<59||j>=152)r(0,j,240,1,j<23?50:j<37?51:50)
  if(j>58)for(let x of [0,232])r(x,j,8,1,u?50:51)
 }
 for(let j=0;j<300;j++){
  let y=pick(61),x=pick(240)
  let c=y<18?49+pick(3):y<40?51+pick(3):49+pick(3)
  r(x,y,2+pick(13),1,c)
 }
 for(let j=0;j<70;j++){
  let y=pick(46),x=158+pick(50)-(y>>2)
  r(x,y,3+pick(9),1,[69,70,53,52][pick(4)])
 }
 // Bank and cattails.
 for(let x=0;x<240;x+=34){
  let d=4+pick(6)
  r(x,0,34,d,65);r(x+2,0,31,d-1,67);r(x,0,34,3,68);r(x,d,34,2,49)
  for(let i=0;i<4;i++)r(x+pick(30),d+2+pick(7),4+pick(8),1,49)
 }
 for(let x of [7,11,23,32,76,83,144,211,220,230]){
  let y=14+pick(5)
  for(let j=-4;j<=4;j++){
   let h=pick(11)+3
   l(x+j,y,x+2*j,y-h,j%2?22:23)
   p(x+2*j,y-h,24)
   if(pick(5)===0)r(x+2*j,y-h-3,2,4,73)
  }
  r(x-3,y+2,7,1,52)
 }
 for(let i=0;i<12;i++)r(7+pick(6),152+pick(8),216,1,49)
 // Riveted perimeter and repurposed sheet steel.
 for(let x of [8,224]){
  patch(x,57,8,95,114);for(let y of [66,99,129])patch(x-1,y,10,7,74)
 }
 for(let [x,y,u,v] of [[16,61,61,26],[156,91,66,27],[79,125,42,19]]){
  b(x,y,u,v,90,65);rows(x+1,y+1,u-2,[91,90]);dots(x+1,y+3,u-11,v-6,14,89,6)
  for(let i of [x+2,x+u-4])for(let j of [y+2,y+v-4])rows(i,j,2,[64,91])
 }
 rows(10,55,220,[112,116,114,113,112,113])
 for(let x of [11,56,93,147,184,229]){
  cols(x-2,40,22,[112,76,74,73,112]);patch(x-4,40,9,5,74)
 }
 for(let [x,X] of [[11,56],[56,93],[147,184],[184,229]]){
  cable(x,44,X,44,8,112);cable(x,43,X,43,8,69)
 }
 // Cage, gantry, guide cables, and the two winch drums.
 b(97,22,47,28,49,112)
 for(let y=23;y<48;y++)for(let x=98;x<143;x++){
  if((y+x)%6===0||(x-y)%6===0)p(x,y,51)
 }
 for(let x of [110,130]){
  o(x,43,8,4,113);o(x,43,7,3,50);o(x,43,6,2,49)
 }
 for(let x of [94,146]){
  cols(x-3,13,42,[112,116,114,114,113,112]);patch(x-4,50,9,9,114)
  cols(x-1,23,27,[112,75,112])
  disk(x,16,[112,74,76,74,112,115,112])
 }
 rows(99,13,42,[112,116,115,114,113,112])
 rows(98,21,45,[112,116,114,112]);rows(98,48,45,[112,116,115,114,113,112])
 hazard(96,54,48)
 for(let x of [57,156]){
  for(let i of [x+4,x+19])cols(i,34,25,[112,115,114,113,112])
  let h=x===57?84:146
  rows(h,34,10,[112,115,114,112])
  rows(x,30,28,[112,74,73,112]);rows(x,40,28,[112,74,73,112])
  for(let dx of [5,18]){
   patch(x+dx,26,6,20,114);cols(x+dx+1,28,16,[115,114,113,114])
  }
  wheel(x+14,36,74)
 }
 // Old tyres keep the deck away from the retaining wall.
 for(let x of [8,231])for(let y of [80,116]){
  disk(x,y,[112,115,114,113,113,112,49,49]);rows(x-2,y-7,5,[114,116])
 }
 shadow(48,103,32,11);crate(48,93,31,74)
 for(let x of [56,69]){
  disk(x,96,[112,115,114,113,112,74,74]);r(x-2,91,4,1,116)
 }
 shadow(160,118,32,11);crate(160,112,32,65)
 patch(161,107,15,10,98);r(163,112,12,1,112);r(167,112,3,3,116)
 for(let i=0;i<3;i++){o(184,113-i*2,7,3,72);o(184,113-i*2,6,2,69);o(184,113-i*2,3,1,72)}
 for(let x of [9,133])rows(x,144,98,[112,116,114,113,112,73,72,112])
 for(let x of [11,89,142,223])patch(x,143,6,10,74)
 for(let x of [100,132])patch(x,143,8,20,114)
 for(let y=145;y<160;y+=4)rows(108,y,24,[69,67,65,112])
 exitMark()
 require('./kanal15')('Pontoon10',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkPontoon10')

 // Light keeper's lookout. A gap in the hills puts the setting sun and
 // its broken reflection in a single window bay.
 start(240,160,40)
 floor(66,true)
 const sky=[106,107,108,109,110,102,103]
 for(let j=0;j<28;j++)r(0,j,240,1,sky[j>>2])
 for(let [x,y,dx] of [[28,9,23],[63,15,28],[121,14,18],[156,11,15],[207,13,29]]){
  r(x,y,dx,1,111);r(x+4,y-1,dx-9,1,110);r(x-5,y+2,dx-4,1,110)
 }
 disk(184,19,[111,103,63,63,119,119,119,119,119])
 r(171,22,19,1,103)
 for(let x=0;x<240;x++){
  let rim=Math.round(22+Math.sin(x*.064)*2+Math.cos(x*.17))+pick(2)
  if(x>158&&x<205)rim+=Math.min(5,Math.round((23-Math.abs(x-181))/2))
  r(x,rim,1,28-rim,106)
 }
 // Low skyline, a line of working lights, and a single dock crane.
 for(let x=8;x<158;x+=5){
  let y=20+pick(7)
  r(x,y,5,29-y,81)
  if(pick(3)===0)r(x+2,y-4,1,5,81)
  if(pick(3)===0)p(x+3,y+2,111)
 }
 path(80,46,29,47,14,52,12,56,26)
 path(80,40,17,62,10,52,12,48,14,52,20,48,23,52,25)
 r(61,11,1,7,80);r(42,16,9,3,80);r(49,13,3,14,80)
 r(0,27,240,1,81)
 for(let j=0;j<21;j++)r(0,28+j,240,1,[109,106,89,82,82,81][Math.floor(j/4)])
 dots(0,29,236,19,72,90,7)
 dots(0,31,233,17,53,81,7)
 for(let j=0;j<20;j++){
  let u=3+pick(7)
  r(184-u+pick(7)-3,28+j,u*2,1,j%3===0?110:103)
  r(168+pick(27),28+j,2+pick(5),1,110)
 }
 for(let i=0;i<14;i++)r(173+pick(16),29+pick(18),1+pick(4),1,119)
 for(let i=0;i<4;i++){
  let x=31+i*33
  r(x,28,4,9,80);r(x-3,36,10,1,80)
  dots(x-4,37,7,5,5,81)
 }
 rows(23,27,123,[40,81,80])
 for(let x of [34,66,99,132]){
  r(x,24,1,4,80);r(x-1,24,2,1,62)
 }
 for(let [x,y] of [[87,13],[95,10],[103,15],[213,16]])path(80,x-2,y,x,y+1,x+2,y)
 // A diagonal shaft of light carries the warm patch down to the steps.
 for(let x of [16,82,155]){
  beam(x,60,57,28,-12,1)
  beam(x-14,91,57,39,-17,1)
  if(x===155)beam(x+15,60,33,69,-30,1)
 }
 rows(0,47,240,[40,76,74,73,72,40,74,73,73,72,40,73,72,40])
 for(let x of [6,72,148,225])timber(x,0,62)
 rows(0,0,240,[40,73,74,72,40])
 for(let x of [13,79,155,225])for(let i=0;i<5;i++){
  let k=x===225?-1:1
  l(x,21+i,x+16*k,5+i,[72,74,73,73,40][i])
 }
 // Little signal pennants on the roof line.
 cable(11,8,76,5,10,40)
 for(let i=0;i<5;i++){
  let x=19+i*11,y=[13,16,17,16,13][i],c=[99,92,50,107,69][i]
  for(let j=0;j<8;j++)r(x+(j>>1),y+j,8-j,1,c)
  r(x+1,y+2,5,1,c+2)
 }
 // Brass telescope on a wooden tripod. Each stepped drawtube has
 // a flared collar and a cooler dark underside.
 shadow(107,59,26,6,-1)
 for(let i of [-1,0,1])for(let j=0;j<5;j++)
  l(118+j,39,118+i*11+j,i===0?63:59,[40,77,75,73,40][j])
 disk(120,39,[40,115,113,112,76,73])
 function drawtube(u,v,radius,c){
  for(let x=u;x<=v;x++){
   let y=38-Math.floor((x-106)/2)
   r(x,y-radius,1,radius*2+1,112)
   if(x>u&&x<v){
    r(x,y-radius+1,1,radius*2-1,c)
    r(x,y-radius+1,1,1,c+2)
    r(x,y+radius-2,1,2,c-1)
   }
  }
 }
 drawtube(103,114,3,114);drawtube(108,122,4,75)
 drawtube(115,132,5,75);drawtube(127,138,6,114);drawtube(133,141,7,75)
 disk(120,35,[112,114,116,74,76])
 for(let j=0;j<4;j++)l(137+j,16,142+j,27,[112,116,114,112][j])
 // Ledger, ink, coffee, and a sailor's wool coat on a sea chest.
 worktop(48,93,32,74)
 paper(51,93,71);paper(58,94,94);mug(74,97)
 cols(67,87,9,[112,115,112]);l(68,88,73,82,71);l(68,88,71,82,117)
 shadow(159,119,32,11);patch(160,111,32,16,50)
 rows(161,115,30,[52,112,114]);patch(166,115,5,6,74)
 q(174,110,14,12,112);q(175,111,12,10,105)
 rows(176,117,10,[106,107,109]);r(178,111,1,6,107)
 entry(66)
 require('./kanal15')('Lookout10',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkLookout10')

 // Trawler cabin. Salt streaks, a dim reflection under each porthole
 // and one dry shelf above the tide mark.
 start(240,160,112)
 floor(114,false)
 for(let x=0;x<240;x+=30){
  let c=pick(3)?65:114
  r(x,0,30,60,c);cols(x,0,54,[64,c+1])
  for(let y=1;y<53;y+=10)rows(x+3,y,2,[64,66])
  for(let j=0;j<4;j++){
   let u=x+pick(25),dy=pick(40)
   r(u,dy,1,7+pick(12),64)
   if(pick(3)===0)r(u+1,dy,2,3+pick(7),73)
  }
 }
 rows(0,2,240,[112,99,74,73,72,112]);rows(0,46,240,[64,50,49,50,113,49,49,49,49,112,114,73,72,112])
 for(let j=0;j<105;j++)r(pick(238),40+pick(8),2,2+pick(6),pick(2)?49:50)
 for(let x of [6,53,92,144,180,226]){
  cols(x,0,61,[112,67,66,65,65,73,72,40])
  for(let i of [2,26,47])patch(x-1,i,10,6,74)
 }
 // Thin standing water follows the wall seam. Low-contrast edges
 // distinguish the reflected patches from raised obstacles.
 for(let x=0;x<240;x++)r(x,60,1,6+Math.round(3*Math.sin(x*.1))+pick(3),49)
 for(let x of [33,203]){
  for(let i=0;i<12;i++){
   let y=64+pick(20)
   r(x-10+pick(15),y,6+pick(14),1,50)
   r(x-6+pick(15),y,2+pick(8),1,pick(2)?51:52)
  }
  disk(x,23,[112,74,99,65,72,112,113,82,83,84,84,85,85,85,85,85])
  for(let j=-9;j<=9;j++){
   let d=Math.floor(Math.sqrt(81-j*j))
   r(x-d,23+j,d*2+1,1,j<3?84:j<5?85:51)
  }
  r(x-6,20,12,1,85);r(x-6,28,6,1,54);r(x+2,30,2,1,53)
  path(117,x-7,22,x-6,19,x-3,16);p(x-5,22,117)
  for(let i of [-1,1]){
   p(x+i*13,23,112);p(x,23+i*13,112)
   p(x+i*9,14,112);p(x+i*9,32,112)
  }
 }
 // Ship's wheel and the chart tucked behind it.
 b(151,10,22,18,69,65);paper(154,12,94)
 for(let j of [-1,1]){
  l(164,35,164+j*14,35,72);l(164,35,164,35+j*14,72)
  for(let i of [-1,1])l(164,35,164+j*10,35+i*10,72)
 }
 wheel(164,35,74);cols(163,25,20,[72,76,72]);rows(154,34,20,[72,76,72]);disk(164,35,[112,115,114,112])
 for(let i=0;i<3;i++)cable(57,2+i,105,3+i,10+i,[112,114,112][i])
 for(let i=0;i<2;i++)cable(135,6+i,187,1+i,7+i,[112,114][i])
 // Sidelight caught on the two seams of the buckled floor.
 for(let [x,y,d] of [[18,100,22],[148,80,61],[57,120,46],[190,140,31]]){
  r(x,y,d,1,49);dots(x,y-2,d-7,6,8,50,8);dots(x,y-2,d-7,5,5,51,6)
 }
 // Speaker grille, illuminated tuning scale and a bent aerial.
 worktop(99,46,44,65)
 path(112,134,31,141,17,138,5);path(116,135,31,142,17,139,5)
 patch(101,28,38,22,74);patch(104,31,15,16,114)
 for(let i=0;i<5;i++)r(106,34+i*2,11,1,112)
 b(121,31,15,7,16,112);r(122,33,13,3,19);r(124,33,8,1,85)
 for(let i=0;i<4;i++)r(123+i*3,35,1,1,112)
 r(130,32,1,5,62);disk(125,43,[112,114,115,114]);disk(133,43,[112,114,115,114])
 p(125,41,117);p(131,42,117)
 rows(55,35,41,[40,76,74,73,40]);for(let x of [58,88])cols(x,40,7,[112,114,113,112])
 q(60,30,34,5,105);r(62,31,30,1,108);r(62,33,28,1,106)
 stamp(61,17,`
  ...k.......k...................
  ..kok.....kok..................
  ..kyokkkkkoek...kkkkkkkkk......
  ..kyyooyyyeek.kkyooyoyyookk....
  ..kyyooyyyyokkyyyooyoyyyooek...
  .kyyyyyyyyyykyyyyooyoyyyyoeek..
  .kyyyyyyyyyykyyyyyyyyyyyyooek..
  .koKKoooKKyokyyyyyyyyyyyyooek..
  .kwwwwwwwwwwkooyyyyyyoooyyook..
  ..kwwwwkwwwkkyoooyykkkkkkyook..
  ...kowwwwwokkoooookyyyookyyok..
  ..kwwwwokwwwwwookyyyeeeekyook..
  ..kwwikkkwwiikkkyyeekkkkyook...
  ...kkkkkkkkkkkkkkkkkkkkkkkk....
 `,{k:40,K:112,y:101,o:99,e:73,i:69,w:71})
 shadow(48,103,32,11);crate(48,94,32,50)
 for(let i=0;i<2;i++)stamp(50+i*12,92+i*2,`
  ...kkkkkkkk....
  ..kwwhhhhhkk..k
  .khkhhhhsssokk
  kshhhhsssoookk
  .ksssssoookk..k
  ..kkkkkkkk.....
 `,{k:112,w:119,h:116,s:51,o:49})
 shadow(160,119,32,12);crate(161,110,30,74)
 for(let y=109;y<125;y++)for(let x=162;x<184;x++){
  if((x+y)%6===0||(x-y)%6===0)p(x,y,52)
 }
 for(let x of [164,170,176,182]){disk(x,110,[112,108,107]);p(x-1,109,111)}
 entry(114)
 require('./kanal15')('Wreck10',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkWreck10')

 // East of the locks. Keep the water at (76,109) free for the boat.
 start(240,160,105)
 const dusk=[105,106,107,108,109,110,102,103,111]
 for(let y=0;y<70;y++)r(0,y,240,1,dusk[Math.min(y>>3,8)])
 for(let [x,y,u] of [[11,11,68],[67,19,46],[128,10,58],[192,19,52],[165,32,54],[24,31,71],[0,21,39]]){
  let c=dusk[(y>>3)+1]
  for(let j=0;j<11;j++){
   let i=pick(u-15),d=pick(5)
   r(x+i,y-d,9+pick(13),d+1,c-2)
  }
  r(x,y,u,1,c-1);r(x+5,y+1,u-16,1,c+1)
  r(x-6,y+4,23,1,c)
 }
 o(139,49,22,22,110);o(139,49,19,19,102);o(139,49,17,17,103)
 o(139,49,15,15,63);o(139,49,14,14,119)
 r(97,45,35,1,103);r(149,38,32,1,103);r(147,53,20,1,111)
 // Distant wooded ridges with a cut through to the sun.
 function ridge(points,c,rough){
  for(let i=2;i<points.length;i+=2){
   let x0=points[i-2],x1=points[i],y0=points[i-1],y1=points[i+1]
   for(let x=x0;x<x1;x++){
    let y=Math.round(y0+(y1-y0)*(x-x0)/(x1-x0))-pick(rough)
    r(x,y,1,72-y,c)
   }
  }
 }
 ridge([0,30,23,38,42,33,86,51,107,45,139,61,169,46,190,43,219,31,240,34],108,2)
 ridge([0,34,37,46,79,48,105,55,126,56,146,63,173,53,203,49,240,37],106,2)
 ridge([0,48,66,55,100,59,140,67,191,57,219,49,240,46],105,3)
 // Twin chimneys, a little observation tower and a faded mill.
 for(let [x,y,d] of [[163,44,19],[180,38,18],[196,48,12]]){
  r(x,y,d,15,41);r(x,y,4,15,106)
  rows(x-1,y,d+2,[40,105])
  for(let j=0;j<3;j++)for(let i=x+2;i<x+d-2;i+=3)
   r(i,y+3+j*4,2,2,pick(6)===0?110:40)
 }
 for(let [x,y] of [[181,22],[190,17]]){
  r(x,y,5,22,40);r(x,y,1,22,107)
  rows(x-1,y,7,[40,41,40])
  for(let j=0;j<2;j++)rows(x,y+6+j*6,5,[105,105])
 }
 cols(158,36,25,[40,41,40]);b(155,39,10,6,111,40);r(159,32,1,7,40)
 cable(121,51,159,36,5,41);cable(159,36,205,44,6,41);r(121,51,1,14,41)
 // The old dam. Each arch catches a narrow rim of west light.
 for(let x=144;x<223;x+=11){
  r(x,57,11,14,40);r(x+2,62,6,9,81);q(x+2,60,6,9,81)
  r(x,58,1,11,106);r(x+2,66,1,5,107)
 }
 rows(141,55,81,[40,105,40,40])
 for(let x=145;x<209;x+=14){r(x,51,1,5,40);p(x+1,51,62)}
 ridge([0,41,31,51,57,55,83,64,115,70,133,71,158,71,202,58,227,51,240,47],80,3)
 for(let i=0;i<4;i++){
  let x=75+i*8,y=[34,31,29,32][i]
  path(41,x-3,y,x-1,y+1,x,y+2,x+1,y+1,x+3,y)
 }
 // Water mirrors the far bank. Horizontal fragments split the image.
 for(let y=71;y<160;y++){
  let d=y-71
  r(0,y,240,1,[106,89,82,82,81,81][Math.floor(d/15)])
  if(d<35)for(let x=0;x<240;){
   let u=2+pick(10),c=a[(69-d)*240+Math.min(239,Math.max(0,x+pick(9)-4))]
   if(c===40||c===80||c===41||c===105||c===81)r(x,y,u,1,pick(4)?81:89)
   x+=u
  }
  for(let j=0;j<4;j++)r(pick(235),y,2+pick(10),1,pick(2)?89:82)
  let dx=12+pick(13)+(d>>2)
  r(139-dx+pick(14),y,dx*2-12,1,d<18?109:107)
  for(let j=0;j<4;j++)r(127+pick(18),y,4+pick(10),1,pick(4)?110:103)
  if(pick(3))r(130+pick(16),y,3+pick(8),1,d<21?119:111)
 }
 // Warm reeds along the near shore.
 for(let j of [-1,1]){
  let edge=j<0?0:239
  for(let y=68;y<160;y++){
   let t=y-68
   let u=Math.max(3,82-t*8,Math.floor(t*.92)+pick(5)-7)
   r(j<0?0:240-u,y,u,1,t<10?40:112)
  }
  for(let i=0;i<64;i++){
   let x=pick(40),y=89+x+pick(19)-10
   let h=3+pick(19),d=pick(10)
   let c=i<25?74:i<38?101:40
   x=edge-j*x
   l(x,y,x-j*d,y-h,c)
   if(i%4===0)r(x-j*d,y-h-5,2,6,c)
  }
 }
 emit('kkEast10')
})()
