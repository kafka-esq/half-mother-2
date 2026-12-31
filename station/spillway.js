// A slice through the riverbed. Actor feet land on (16*x+8,16*y+16).
// Catwalk y6, aqueduct y11, service doors x6 and x23 at the north wall.
// Keep the stacks separate so the same actors can pass behind and in front.
;(()=>{
 let salt=1059
 const pick=n=>{salt=salt*16807%2147483647;return salt%n}
 function rows(x,y,d,c){c.forEach((v,i)=>r(x,y+i,d,1,v))}
 function cols(x,y,d,c){c.forEach((v,i)=>r(x+i,y,1,d,v))}
 function path(c,...v){for(let j=2;j<v.length;j+=2)l(v[j-2],v[j-1],v[j],v[j+1],c)}
 function weeds(x,y,mirror=false,dark=false){
  stamp(x-6,y-8,`
  ....s........
  ....dh.......
  ..h..h..s....
  ..hd.d..h...s
  ...hdhd.d..h.
  d..shdhdh.d..
  .hd.shdshddsd
  ..hdshdsshss.
  ..ssssssssss.
  `,dark?{s:48,d:22,h:23}:{s:22,d:23,h:24},mirror)
 }
 function ivy(x,y,n){
  for(let i=0;i<n;i++){
   let j=pick(6)+1
   for(let k=0;k<j;k++){
    let u=x+i*3+pick(3)-1,v=y+2*k
    if(k>1)p(u,v-1,22)
    r(u-1,v,3,2,22);p(u+1,v-1,23);r(u-1,v,2,1,k==0&&pick(2)?24:23)
    if(pick(4)==0)p(u-1,v,24)
   }
  }
 }
 function lambda(x,y){
  stamp(x,y,`
  ......aaa.....
  ...aa....aaa..
  ..a.aaa.....a.
  .a...aa.....a.
  .a...aaa.....a
  a.....aa.....a
  a....aaaa.....
  a....a.aa....a
  a...aa.aaa...a
  a..aa...aa.a.a
  .a.aa...aaa.a.
  .a.........a..
  ..aaa.....aa..
  ......aaaa....
  `,{a:61})
 }
 function arrow(x,y,c,flip=false){
  stamp(x,y,`
  ....aa...
  .....aa..
  ......aa.
  aaaaaaaaa
  ......aa.
  .....aa..
  ....aa...`,{a:c},flip)
 }
 function ring(x,y){
  o(x,y,9,5,40);o(x,y-2,9,5,40);o(x,y-3,8,4,49);o(x,y-2,8,3,114)
  o(x,y-3,6,3,40);o(x,y-2,5,2,113);r(x-4,y,7,1,115)
  r(x-7,y-5,3,1,115);r(x-1,y-7,5,1,50)
  for(let [u,v] of [[-7,1],[-4,3],[2,3],[6,2]])r(x+u,y+v,1,2,113)
 }
 function plank(x,y,w,c){
  for(let j=0;j<w;j+=4+pick(4)){
   if(pick(3))r(x+j,y,2+pick(3),1,c)
  }
 }
 function ripple(x,y,d,c){
  r(x,y,d,1,c)
  r(x+(d>>1)+1,y-1,(d>>1)+1,1,c)
  if(d>6)r(x+3,y+1,3,1,c)
 }
 start(480,240,91)
 // Whitewashed masonry, rain tracks and painted expansion joints. The old
 // service lanes are broad enough to leave silhouette space between props.
 r(0,64,480,176,67)
 for(let side of [0,1]){
  let x=side?272:0, end=side?480:192
  for(let y=64;y<225;y+=24){
   let off=side?(y%48==16?20:5):(y%48==16?3:25)
   r(x,y,end-x,1,66)
   for(let xx=x+off;xx<end;xx+=48){
    r(xx,y+1,1,23,66)
    if(pick(2))r(xx+1,y+1,1,pick(14)+3,68)
    r(xx-1,y-1,3,1,66)
    if(xx<end-25&&pick(4)==0){
     let u=xx+pick(8)+7,v=y+6+pick(8)
     path(66,u-6,v-5,u-4,v-5,u-2,v-3,u+1,v-3,u+3,v,u+6,v,u+8,v+2)
     r(u-1,v-2,2,1,68);p(u+5,v-2,66)
    }
   }
   for(let xx=x+off+1;xx<end-23;xx+=48){
    r(xx,y+1,8+pick(15),1,68)
   }
  }
  for(let j=0;j<85;j++){
   let xx=x+pick(end-x-12),yy=68+pick(149)
   let d=2+pick(4)
   r(xx,yy,d,1,66)
   if(pick(3)==0){r(xx+2,yy-1,d,1,66);r(xx+1,yy+1,d+2,1,68)}
   if(pick(2))p(xx+7,yy+pick(3)-1,66)
  }
 }
 function puddle(x,y,d){
  for(let i=0;i<d;i+=3){
   let dx=pick(5)-2,dy=pick(3)
   o(x+i+dx,y+dy,5,1+pick(3),90)
   r(x+i+dx-2,y+dy-1,5,1,91)
  }
  for(let i=0;i<3;i++)r(x+pick(d),y+1+pick(2),2+pick(4),1,i?116:117)
 }
 puddle(41,188,15);puddle(146,81,21);puddle(94,179,13)
 puddle(302,158,19);puddle(416,84,27);puddle(444,201,15)
 function curb(x){
  cols(x,64,164,[66,91,116,90,90,90,90,65])
  for(let i=65;i<224;i+=20){
   r(x+1,i,6,1,115);r(x+2,i+1,5,1,116)
   if(pick(2))r(x+5,i+7,2,3,115)
  }
 }
 curb(184);curb(272)
 for(let [x,y] of [[182,76],[181,156],[183,166],[182,218],[279,137],[279,150],[278,215],[78,68],[412,71]]){
  weeds(x,y,!!pick(2));weeds(x+6,y+1,true,true)
 }
 // Cold patches of shadow from bridges and overhead industrial pipework.
 const shadow={67:90,68:91,66:65,65:89,91:115,116:115,90:89,115:114,24:23,23:22,22:50}
 function shade(x,y,d){
  for(let i=Math.max(0,x);i<Math.min(480,x+d);i++){
   let k=480*y+i
   a[k]=shadow[a[k]]||a[k]
  }
 }
 for(let y=64;y<225;y++){
  let taper=112-Math.floor(y*2/3)
  if(y<165)shade(0,y,taper)
  shade(428-Math.floor((y-64)*2/3),y,16)
  shade(454-Math.floor((y-64)*2/3),y,3)
  if(y>=83&&y<116)shade(72-Math.floor((y-83)*2/3),y,7)
  if(y<78){shade(0,y,93);shade(117,y,120);shade(255,y,110);shade(389,y,91)}
  for(let x of [151,315])if(y<105)shade(x-Math.floor((y-64)*2/3),y,18)
 }
 function grate(x,y){
  b(x,y,24,9,115,65);r(x+1,y+1,22,1,116)
  for(let i=x+3;i<x+22;i+=3)r(i,y+2,1,5,114)
  r(x+3,y+8,9,1,91)
 }
 grate(26,104);grate(111,207);grate(409,168)
 // Water is always below both towpaths. Reflections break at the retaining
 // walls and old concrete supports. A die cut shadow under each crossing
 // separates the two bridge surfaces from the channel.
 r(192,53,80,187,17)
 for(let j=0;j<22;j++){
  let x=200+pick(61),y=62+pick(167)
  for(let i=0;i<7;i++)ripple(x+pick(4),y+i*2,3+pick(7),18)
 }
 for(let j=0;j<25;j++){
  let y=72+pick(155)
  ripple(201+pick(53),y,3+pick(6),pick(4)?51:84)
 }
 for(let j=0;j<32;j++){
  let y=64+pick(172),x=pick(2)?195:252
  r(x+pick(3),y,10+pick(6),1,16)
 }
 for(let x of [192,266]){
  cols(x,51,189,x==192?[48,49,16,16,16,16]:[16,16,16,16,49,48])
  for(let y=68;y<237;y+=8){
   r(x,y,6,1,48)
   r(x,y+1,6,1,49)
  }
 }
 // Translucent brown-gray patches suggest shallow water without noisy dithering.
 for(let i=0;i<4;i++){
  for(let [x,y] of [[201,141],[244,151],[235,77],[210,221]]){
   ripple(x+pick(6),y+pick(8),4+pick(6),i?50:52)
  }
 }
 // North skyline glimpsed through the upper handrails.
 r(0,0,480,20,93)
 for(let x=0;x<480;){
  let width=22+pick(49),y=5+pick(13)
  r(x,y,width,20-y,91);r(x,y,width,2,90)
  for(let j=x+4;j<x+width-3;j+=8)r(j,y+4,5,8,115)
  if(pick(3)==0){
   r(x+5,0,8,y,90);r(x+7,0,2,y,91);r(x+5,3,8,3,106)
  }
  x+=width
 }
 for(let x=0;x<480;x+=33){
  cols(x,0,19,[113,115,114])
 }
 rows(0,6,480,[114,115]);rows(0,13,480,[114,114]);rows(0,16,480,[115,116,49,113])
 // Bonded red brick with exposed courses at the dry edge.
 r(0,20,480,44,65)
 for(let y=20;y<64;y+=5){
  for(let x=(y%10?-7:0);x<480;x+=14){
   let c=pick(6)?43:pick(2)?66:42
   r(x,y,13,4,c)
   if(pick(3)==0)r(x+1,y,8,1,c==43?44:43)
   if(pick(3)==0)r(x+9,y+2,3,1,66)
  }
 }
 rows(0,60,480,[41,115,114,113])
 function pier(x){
  cols(x,15,47,[41,65,91,68,67,67,67,67,67,67,66,65,65,41])
  rows(x-1,9,16,[41,68,91,91,66,65,41])
  rows(x-1,55,16,[65,91,67,67,66,66,65,65,41,41])
  for(let j=20;j<53;j+=11)r(x+2,j,11,1,66)
 }
 for(let x of [0,58,144,175,276,309,405,465])pier(x)
 function pipe(x,y,n){
  rows(x,y,n,[41,74,76,75,74,74,73,97,41])
  for(let j=x+7;j<x+n-4;j+=33){
   b(j,y-2,5,13,73)
   r(j+1,y,3,1,75);r(j+1,y+1,3,2,76)
   r(j+3,y+5,1,3,97)
  }
 }
 pipe(0,37,81);pipe(129,23,61);pipe(266,36,76);pipe(407,29,74)
 function downPipe(x,y,h){
  cols(x,y,h,[41,74,76,75,74,74,73,97,41])
  for(let j=y+9;j<y+h-3;j+=23){
   b(x-2,j,13,5,73)
   r(x,j+1,1,3,75);r(x+1,j+1,2,3,76)
   r(x+5,j+3,3,1,97)
  }
 }
 downPipe(32,0,63);downPipe(435,0,65)
 cable(1,1,122,3,11,40);cable(124,1,312,5,9,40)
 cable(318,1,462,9,8,40);cable(326,0,461,9,6,65)
 function serviceDoor(x,hot){
  let light=hot?62:85
  b(x-16,15,32,49,114)
  b(x-13,19,26,45,48)
  r(x-11,26,22,38,112)
  r(x-10,43,20,20,113)
  r(x-15,16,30,1,116)
  for(let i=0;i<3;i++)rows(x-11,46+i*5,22,[114,48])
  rows(x-13,60,26,[115,114,116,113])
  rows(x-13,64,26,[91,65,115,66])
  for(let u of [x-14,x+12]){
   r(u,26,3,34,49);r(u,26,1,34,115)
   for(let v=28;v<57;v+=7)r(u,v,3,2,hot?101:84)
  }
  b(x-9,18,18,6,hot?75:50);r(x-7,20,14,2,light);r(x-5,20,10,1,119)
  r(x-9,25,18,1,hot?75:50)
  for(let u=0;u<3;u++)r(x+8-u,26,1,10-u*3,hot?101:84)
  b(x-6,64,12,4,67,67)
  r(x-6,66,12,1,light);r(x-4,65,8,1,light)
  r(x-2,64,4,1,light)
  // A marked threshold and a pool of spilled work light.
  if(hot){
   for(let v=0;v<22;v++){
    let x0=x-11-Math.floor(v/2)
    for(let i=0;i<22;i++){
     let k=x0+i+(68+v)*480
     if(a[k]===67)a[k]=68
     else if(a[k]===90)a[k]=67
    }
   }
  }
 }
 serviceDoor(104,true);serviceDoor(376,false)
 q(72,25,16,19,113);lambda(73,27)
 b(125,38,14,15,89);r(127,40,10,4,117);r(127,45,10,1,84)
 r(130,48,5,2,51)
 for(let x of [84,398]){
  b(x,46,4,11,113);p(x+1,48,21);p(x+2,49,21);r(x+1,51,2,3,115)
 }
 b(343,38,14,18,91);r(345,40,10,5,106);r(346,48,8,1,65);r(346,50,5,1,66)
 b(451,44,12,10,113);r(453,46,8,1,62);r(453,48,8,1,75);r(453,50,8,1,99)
 // Industrial outfall. The bright water lifts the dark brick arch.
 for(let [radius,c] of [[38,41],[36,90],[33,65],[31,115],[30,48],[29,112]]){
  o(232,49,radius,29-38+radius,c)
  r(232-radius,49,2*radius+1,15,c)
 }
 r(198,64,68,18,17)
 for(let x=198;x<=266;x++)for(let y=29;y<64;y++){
  let k=y*480+x
  if(a[k]===112&&x%6<2)a[k]=x%6?114:115
 }
 for(let x of [207,254])r(x,40,2,24,114)
 b(203,49,59,5,114,113);r(204,50,56,1,116)
 for(let x=208;x<261;x+=9)p(x,52,113)
 for(let i=0;i<60;i++){
  let x=202+i,y=61+pick(4),d=pick(8)
  r(x,y,1,8+d,18);r(x,y,1,2+d,51)
  if(pick(2))r(x,y+d,1,3+pick(3),84)
 }
 for(let i=0;i<27;i++){
  let x=200+pick(54),y=67+pick(9)
  ripple(x,y,pick(5)+1,pick(4)?85:118)
 }
 for(let x of [195,265])cols(x,51,17,[48,115,114,49,48])
 for(let x of [17,47,138,167,269,291,314,396,421,449])ivy(x,14+pick(4),3+pick(3))
 for(let x of [27,45,130,161,293,411,425,447,453])weeds(x,64+pick(3),!!pick(2),true)
 function sign(x,hot){
  b(x-10,2,20,14,49,112);r(x-9,3,18,1,115)
  if(hot)stamp(x-6,4,`
  ..........a..
  .........a...
  ........a....
  aaaaaaaaaaa..
  abbbbbbbbba..
  abcccbbcaba..
  abcccbbbbba..
  abcccbbcaba..
  abbbbbbbbba..
  aaaaaaaaaaa..`,{a:62,b:49,c:76})
  else stamp(x-7,5,`
  .......aa......
  ....aaaaaaa....
  ..aa..aab..aa..
  .a..babbbab..a.
  a...baabbab...a
  .a...abbba...a.
  ..aa..aaa..aa..
  ....aaaaaaa....
  .......aa......`,{a:85,b:119})
 }
 sign(104,true);sign(376,false)
 // Left and right exits share lined thresholds and a lightbox.
 for(let u of [0,464]){
  for(let [top,end] of [[66,126],[146,224]]){
   let west=u==0
   r(u,top,16,end-top,65)
   cols(u+1,top,end-top,[113,114,115,115,114,114,114,113,114,114,114,114,114,113])
   for(let y=top;y<end-10;y+=20)rows(u+1,y,14,[113,115,114])
   rows(u+1,end-4,14,[113,115,114,113])
   for(let j=0;j<4;j++)r(u+1+j*3,top-3,1,4,48)
  }
  b(u,106,16,15,49);r(u+1,107,14,1,115)
  arrow(u+3,110,u?62:85,u==0)
  r(u,128,16,17,90)
  for(let x=u+1;x<u+16;x+=4)r(x,128,2,17,115)
  rows(u,127,16,[48,115]);rows(u,144,16,[48,115])
  arrow(u?448:21,133,u?70:116,u==0)
  arrow(u?441:28,133,u?68:115,u==0)
  for(let y of [94,169,199])weeds(u?464:16,y,u==0,true)
 }
 // Narrow bridge, rough sawn timbers with a light emergency handrail.
 for(let y=112;y<127;y++)r(192,y,80,1,16)
 rows(183,93,98,[40,73,97])
 rows(183,110,98,[40,74,97,40,113,48])
 for(let i=0;i<11;i++){
  let x=183+i*9,y=94+pick(3)
  let c=pick(5)?68:44
  b(x,y,9,17,c,65);r(x+1,y+1,7,1,69)
  let k=x+1+pick(4)
  r(k,y+3,1,4+pick(7),c==68?67:43)
  r(k+1,y+4,1,4,69)
  for(let dy of [3,13]){
   p(x+2,y+dy,65);p(x+6,y+dy,65)
  }
  r(x+1,y+15,7,1,67)
 }
 for(let x of [186,207,228,249,270]){
  r(x,86,4,9,40);r(x+1,86,2,8,75)
  r(x,113,4,7,40);r(x+1,113,2,6,73)
  if(x==186||x==270){
   r(x,118,4,6,40);r(x+1,118,2,4,114)
  }
 }
 rows(184,85,92,[40,101,73,97])
 for(let x of [186,207,228,249,270]){
  p(x+1,86,78);r(x+1,88,2,2,115)
 }
 for(let x of [181,273]){
  b(x,93,8,21,49)
  for(let y=95;y<113;y+=5)r(x+1,y,6,2,101)
  r(x+6,94,1,18,114)
 }
 // Low stone arch and a small high-water line across the masonry.
 for(let i=0;i<17;i++){
  let span=i<5?0:i<8?7:i<12?12:16
  r(192,194+i,80,1,16)
  r(192,194+i,40-span,1,49);r(232+span,194+i,40-span,1,49)
 }
 for(let x of [197,208,216,248,256,267])r(x,196,2,13,48)
 for(let y of [199,207]){r(192,y,25,1,48);r(247,y,25,1,48)}
 for(let y of [200,201,202,203])r(213+(y-199),y,4,1,115)
 for(let x of [192,255]){
  rows(x,208,17,[48,114,113,48])
  ripple(x+1,212,7,51)
 }
 b(184,173,96,23,90,48);r(185,177,94,15,91)
 for(let x=189;x<279;x+=15)r(x,177,1,15,90)
 rows(184,173,96,[48,116,115,114])
 rows(184,192,96,[65,116,115,114,48])
 for(let i=0;i<18;i++){
  let x=191+pick(74),y=179+pick(11)
  r(x,y,2+pick(2),1,pick(2)?90:116)
 }
 for(let x of [184,272]){
  rows(x,167,8,[48,116,115,114,49,115,49,48,48])
  rows(x,191,8,[48,116,115,114,49,115,49,48,48])
  for(let y=176;y<192;y++)r(x,y,8,1,91)
 }
 // Iron cap on the near floodwall.
 for(let [x,d] of [[0,192],[272,208]]){
  rows(x,224,d,[65,116,115,114,49,48,114,115,114,113,113,114,49,48,48,113])
  for(let xx=x+6;xx<x+d-3;xx+=34){
   r(xx,225,2,5,114)
   b(xx-2,230,7,9,114,113);r(xx,231,2,5,115);p(xx+1,234,116)
  }
 }
 for(let x of [19,27,44,68,105,139,174,181,289,314,351,392,399,405,450]){
  weeds(x,224+pick(2),pick(2))
 }
 function clutter(x,y){
  for(let i=0;i<3;i++){
   let u=x+pick(22),v=y+pick(7),d=3+pick(5)
   r(u,v+2,d,1,66);r(u,v,d,2,92)
   r(u+1,v-1,d-2,1,93);r(u+1,v+1,3,1,91)
  }
 }
 clutter(103,163);clutter(62,78);clutter(405,157)
 // Cast shadows mark the footprint even when the protagonist stands behind it.
 for(let [x,y] of [[112,160],[320,144]]){
  for(let k=0;k<31;k++){
   let drift=4+Math.floor(k/4)
   shade(x-drift,y-28+k,46)
  }
  for(let j=0;j<4;j++)r(x-3-j,y-j,47+j,1,65)
  weeds(x-3,y-8,true,true)
  weeds(x+47,y-22,false)
 }
 require('./kanal15')('Reach',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkReach')
 // Stacked steel trunks. The warm metal is close in hue to the helmets and
 // bridge warning paint, but darker than the flares on operable equipment.
 start(48,42,0)
 function trunk(x,y,w=25){
  b(x,y,w,24,73)
  r(x+1,y+1,w-2,7,74);r(x+2,y+1,w-4,1,75)
  r(x+1,y+8,w-2,1,97);r(x+1,y+9,w-2,1,75)
  r(x+1,y+20,w-2,3,97)
  for(let j=x+2;j<x+w-4;j+=4)r(j,y+2,1,4,73)
  for(let k of [x+2,x+w-5]){
   r(k,y+1,2,21,113);r(k,y+2,1,6,115)
   r(k,y+8,1,3,116);r(k,y+11,1,9,114)
   r(k-1,y+14,4,2,113)
  }
  b(x+8,y+12,w-16,6,69,97);r(x+9,y+14,w-18,1,66)
 }
 trunk(1,1,26);trunk(22,8,26);trunk(0,17)
 ring(35,34);ring(36,29)
 emit('kkReachWest')
 start(48,42,0)
 function cargo(x,y,width){
  b(x,y,width,25,43)
  r(x+1,y+1,width-2,7,68)
  for(let i=0;i<3;i++)r(x+1,y+2+i*2,width-2,1,67)
  r(x+1,y+8,width-2,1,65);r(x+1,y+9,width-2,2,69)
  r(x+1,y+22,width-2,2,66)
  for(let k of [x+1,x+width-4]){
   r(k,y+10,3,12,68);p(k+1,y+10,65);p(k+1,y+22,65)
  }
  for(let k=x+6;k<x+width-4;k+=4)r(k,y+12,1,9,72)
  for(let i=0;i<5;i++)l(x+4,y+18+i,x+width-5,y+9+i,i==0||i==4?65:i==1?69:68)
 }
 cargo(18,0,27);cargo(0,10,20);cargo(24,16,24)
 function drum(x,y){
  b(x,y,16,17,114)
  cols(x+1,y,16,[113,114,115,116,115,115,115,114,114,114,50,50,49,113])
  r(x+2,y+16,12,1,113);r(x+3,y+17,10,1,40)
  for(let v of [y+5,y+11]){r(x,v,16,2,113);r(x+2,v,10,1,115);r(x+3,v,3,1,116)}
  o(x+7,y,7,3,40);o(x+7,y,6,2,115);r(x+4,y-1,7,1,116);r(x+9,y,2,1,113)
 }
 drum(13,24)
 emit('kkReachEast')
})()

// Pilotable airboat. Four separate projections and three propeller poses.
// The operator's head and suit use the same pixels as the walking sheet.
;(()=>{
 let pilot=Buffer.from(src.match(/ hevSteps\[\]=\{([^}]+)/)[1].trim().split(',').map(Number))
 const path=(c,...v)=>{for(let j=2;j<v.length;j+=2)l(v[j-2],v[j-1],v[j],v[j+1],c)}
 const m={'#':112,k:113,d:114,s:115,g:116,G:117,W:118,w:119,r:74,R:59,o:60,O:61,Y:62,y:63,F:79,f:78,p:77,e:75,a:41,A:89,b:83,h:40}
 const frames=[]
 function driver(f,x,y){
  for(let row=2;row<=20;row++)for(let col=3;col<=16;col++){
   let c=pilot[f*5040+row*20+col]
   if(c)p(x+col-10,y+row-2,c)
  }
 }
 function longitudinal(x,y,north){
  q(x,y,7,22,112);q(x+1,y+1,5,20,114)
  r(x+1,y+3,1,15,116);r(x+2,y+2,3,17,117)
  r(x+4,y+2,1,18,115);r(x+2,y+3,1,9,118)
  for(let dy of [5,15]){
   r(x+1,y+dy,5,2,112);r(x+2,y+dy,3,1,114)
   p(x+2,y+dy,116)
  }
  let v=north?y+1:y+18
  r(x+2,v+1,3,2,115);r(x+2,v,3,1,118)
  if(north){r(x+2,y+18,3,2,114);p(x+3,y+18,60)}
 }
 function profile(y){
  q(1,y,36,7,112);q(2,y+1,34,5,114);r(3,y+1,31,2,117)
  r(5,y+1,11,1,118);r(25,y+1,5,1,118);r(3,y+3,30,1,115)
  r(6,y+5,27,1,113)
  for(let x of [6,15,30]){
   r(x,y+1,2,5,112);r(x,y+1,1,2,116);p(x,y+3,114)
  }
  q(33,y-1,6,7,112);r(34,y+1,4,3,115);r(34,y+1,3,1,118)
  r(35,y,2,1,116);r(35,y+2,3,1,114)
 }
 function narrowFan(t){
  // The guard appears elliptical in profile. Tapered ends alternate
  // between the near and far half of the cage as each blade passes.
  for(let [dx,c] of [[2,112],[1,114],[0,112]])
   path(c,5+dx,22,2+dx,17,1+dx,14,1+dx,8,2+dx,5,4+dx,2,6+dx,1,9+dx,2,11+dx,6,12+dx,11,11+dx,16,9+dx,20)
  path(116,3,6,4,4,6,2,8,2)
  let wing=[
   [[6,3,8,3],[10,15,10,17],[3,17,2,15]],
   [[3,6,4,4],[10,6,11,9],[7,18,5,20]],
   [[8,4,9,5],[10,15,9,16],[3,12,2,10]]
  ][t]
  for(let [x,y,u,v] of wing){
   l(7,11,x,y,112);l(7,11,u,v,114)
   p(x,y,116);p(u,v,115)
  }
  l(2,11,11,11,112);l(7,3,7,18,113)
  q(4,8,6,6,112);r(6,9,2,3,115);p(6,9,118)
  r(9,10,4,2,114)
 }
 function wideFan(y,t){
  // Full fan seen from the front/rear has a braced hub with three
  // blade tips. The lower arc is occluded by the powerplant.
  for(let [dy,c] of [[1,114],[0,112]]){
   path(c,10,y+15+dy,8,y+12+dy,8,y+7+dy,10,y+4+dy,13,y+2+dy,16,y+1+dy,
       23,y+1+dy,26,y+2+dy,29,y+4+dy,31,y+7+dy,31,y+12+dy,29,y+15+dy)
  }
  path(117,12,y+4,16,y+2,22,y+2);r(9,y+7,1,4,115)
  for(let [x,v,X,V] of [
   [[18,3,22,3],[29,13,27,15],[10,13,13,15]],
   [[28,5,29,8],[17,15,21,16],[11,5,13,4]],
   [[27,4,25,3],[29,11,29,13],[10,9,10,12]]
  ][t]){
   l(19,y+9,x,y+v,113);l(20,y+9,X,y+V,114)
   l(x,y+v,X,y+V,115);p(x,y+v,116)
  }
  r(19,y+2,1,15,113);r(9,y+9,21,1,112)
  // Rim highlights and the moving outer portions remain visible above the pilot.
  for(let [x,v,U,V] of [
   [[12,6,14,5],[28,8,26,8],[19,5,20,3]],
   [[13,4,16,4],[28,6,26,5],[11,11,13,10]],
   [[11,8,13,8],[22,4,24,4],[27,11,29,12]]
  ][t]){
   l(x,y+v,U,y+V,115)
   p(x,y+v,116);p(U,y+V+1,114)
  }
  q(16,y+6,7,7,112);q(17,y+7,5,5,114)
  r(18,y+8,3,2,116);p(18,y+8,118);r(19,y+11,2,1,113)
 }
 function motor(x,y){
  b(x,y,12,7,114,112);r(x+1,y+1,10,1,91)
  for(let k=x+2;k<x+8;k+=2)r(k,y+2,1,4,112)
  r(x+8,y+2,3,3,73);r(x+8,y+2,2,1,101)
 }
 // Lower, upper, starboard, port. No rotation of a raster frame.
 for(let f=0;f<4;f++)for(let t=0;t<3;t++){
  start(40,32,0)
  if(f==0){
   q(7,12,26,16,112);q(8,13,24,13,114);q(9,14,22,10,113)
   longitudinal(4,9,false);longitudinal(29,9,false)
   wideFan(0,t)
   b(11,15,18,9,97);r(12,16,16,2,100)
   driver(f,20,6)
   stamp(11,19,`
   .##dso......osd##.
   #sddko......okdds#
   #skk##########kks#
   .#skksggggggskks#.
   .##dkkoorrookkdk#.
   ...############...
   `,m)
   q(9,24,22,5,112);r(11,25,18,2,114);r(12,25,16,1,115)
   r(17,25,6,1,60);r(18,26,4,1,73)
   p(12,26,116);p(27,26,116)
  }else if(f==1){
   q(7,5,26,19,112);q(8,6,24,17,114);q(9,7,22,13,113)
   longitudinal(4,4,true);longitudinal(29,4,true)
   r(11,8,17,2,112);r(13,8,14,1,115)
   driver(f,20,1)
   r(13,15,14,3,73);r(14,15,12,1,101)
   wideFan(12,t)
   motor(14,24)
   for(let x of [9,27]){b(x,23,4,7,73);r(x+1,24,2,1,101)}
  }else{
   profile(14)
   q(6,15,29,12,112);q(7,16,27,10,114)
   q(13,13,13,12,112);q(14,14,11,10,97)
   narrowFan(t)
   path(112,8,20,13,10,17,10,19,17)
   path(100,9,20,13,12,16,12,18,17)
   motor(5,16)
   driver(2,22,3)
   // Pilot faces the throttle. The bow sweeps right up above the near float.
   path(112,33,23,32,18,29,15,27,15)
   path(117,32,22,31,18,29,16,27,16)
   r(26,15,3,4,112);r(26,15,2,1,115)
   stamp(20,17,`
   ..sgo.###..
   .sdso#ssd#.
   .dooordd#..
   .dkoodk#...
   ..#####....
   `,m)
   path(112,12,24,16,20,19,20,23,22,32,22,35,18)
   path(115,14,24,17,21,19,21,23,23,32,23,35,20)
   profile(23)
   if(f==3){
    // Mirror only the direction, then relight the port hull and seat.
    for(let y=0;y<32;y++)for(let x=0;x<20;x++){
     let k=y*40+x,j=y*40+39-x,v=a[k];a[k]=a[j];a[j]=v
    }
    r(5,24,4,1,118);r(34,24,2,1,116);r(35,20,1,2,116)
    p(7,18,115);r(29,6,1,2,116)
   }
  }
  frames.push(a)
 }
 emit('kkSkiff',Buffer.concat(frames))
})()
