// The practice yard is one continuous 480px plate. The wall, lamp crate,
// gate slats and foreground machinery are separate physical objects.
;(()=>{
 let z=9327
 const pick=n=>(z=z*16807%2147483647)%n
 const rows=(x,y,n,...cs)=>cs.forEach((c,i)=>r(x,y+i,n,1,c))
 const cols=(x,y,n,...cs)=>cs.forEach((c,i)=>r(x+i,y,1,n,c))
 function chain(x,y,len){
  for(let i=0;i<len;i+=5){b(x,y+i,3,4,114,113);r(x+1,y+i+2,1,4,115)}
 }
 function tyre(x,y,size=9){
  o(x,y,size+2,size,112);o(x+2,y,size,size,113);o(x+2,y-1,size-2,size-2,114)
  o(x+2,y+1,size-2,size-2,113);o(x+2,y,size-4,size-4,112)
  r(x-1,y-size,6,1,115);r(x-3,y-size+1,3,1,115)
  r(x-1,y+size-4,6,1,115)
 }
 function lamp(x,y){
  for(let i=0;i<31;i++){
   for(let j=x-6-(i>>1);j<x+7+(i>>1);j++){
    let c=a[j+w*(y+i)]
    if(c>=40&&(c&7)<6&&i+Math.abs(x-j)<37)p(j,y+i,c+1)
   }
  }
  cols(x-2,0,y,112,115,114,112);q(x-5,y-4,11,4,113)
  q(x-8,y-2,17,6,112);r(x-6,y-2,13,1,116);r(x-6,y,13,3,62);r(x-5,y,11,2,119)
 }
 function container(x,y,W,C){
  b(x,y,W,31,C,112)
  for(let i=3;i<W-5;i+=8)cols(x+i,y+3,24,C-1,C-1,C,C,C+1)
  rows(x+1,y+1,W-2,C+2,C+1);rows(x+1,y+27,W-2,C-1,C+1,C-1)
  for(let k of [x+2,x+W-4])cols(k,y+1,29,C+2,C+1,C-1)
  r(x+7,y+7,11,6,94);r(x+8,y+9,9,1,90);r(x+8,y+11,5,1,90)
  for(let j=0;j<8;j++){let i=x+3+pick(W-8);r(i,y+23+pick(4),2,1,C-1)}
 }
 function wreck(x,y){
  // Sagging estate car. Bent front bumper, long roofline, missing headlamp.
  o(x+30,y,35,4,49);q(x+8,y-23,36,16,113);q(x+5,y-20,45,13,113)
  q(x+9,y-22,34,15,82);r(x+11,y-22,29,2,85);q(x+11,y-20,30,10,112)
  r(x+14,y-19,26,4,114);r(x+25,y-20,3,10,82)
  for(let i=0;i<9;i++){r(x+40+i,y-20+i,5,2,112);r(x+40+i,y-20+i,3,1,85)}
  q(x,y-13,62,12,112);q(x+1,y-12,59,10,82);r(x+2,y-12,56,2,84)
  r(x+3,y-9,41,1,85);r(x+2,y-4,56,2,81);r(x+3,y-12,4,4,59)
  r(x+54,y-10,6,3,93);r(x+57,y-10,3,2,95);r(x+27,y-12,1,9,81)
  r(x+30,y-10,4,1,113);r(x+9,y-10,4,1,113);l(x+54,y-4,x+63,y-2,117)
  for(let i of [13,46]){tyre(x+i,y-2,6);q(x+i,y-4,5,5,115);p(x+i+2,y-2,112)}
  r(x+18,y-14,6,1,114);r(x+22,y-7,3,1,98);r(x+23,y-6,2,2,99)
 }
 start(480,160,109)
 rows(0,0,480,106,106,106,106,106,107,107,107,107,107,107,107,107,108,108,108)
 for(let j of [271,310,360,449]){q(j,7+pick(14),60,3,110);r(j+10,8,20,2,108)}
 // Water tower and two generations of hills behind the far fence.
 for(let band=0;band<2;band++)for(let x=0;x<480;x++){
  let y=Math.round(26+10*band+8*Math.sin(x*.041+band)+2*Math.cos(x*.12))+pick(2)
  r(x,y,1,62,band?50:51)
 }
 for(let x of [259,277,427,439]){
  let Y=10+pick(12)
  cols(x,Y,39,49,50,50,49);r(x-1,Y,6,2,49);r(x-1,Y+5,6,1,49)
 }
 for(let x of [334,350])r(x,15,2,24,49)
 l(334,19,350,33,49);l(350,19,334,33,49)
 q(329,6,28,14,49);r(330,7,25,8,50);r(329,10,28,1,49)
 for(let i=0;i<6;i++)r(330+2*i,6-i,26-4*i,1,49)
 cable(214,3,393,6,10,49);cable(208,-3,393,5,14,49)
 // Rusty retaining wall and boarded-up workshop.
 r(0,0,224,69,114)
 for(let y=0;y<64;y+=16)for(let x=-(y%32)*2;x<222;x+=64){
  r(x,y,63,15,82);r(x,y,63,1,83);r(x+1,y+1,1,10,83)
  for(let j=0;j<10;j++)r(x+pick(62),y+2+pick(12),1+pick(4),1,pick(2)?81:83)
 }
 for(let x of [0,92,209,388,471]){cols(x,0,70,112,115,114,113,113,114,112)
  for(let y of [14,48]){b(x-1,y,9,5,114,112);r(x,y+1,7,1,116);p(x+3,y+2,112)}}
 for(let x=14;x<84;x+=12){
  b(x,3,13,18,113,112);r(x+1,4,10,13,105);r(x+1,11,10,6,108)
  r(x+1,4,10,2,106);l(x+1,15,x+5,11,109)
 }
 cols(6,23,43,112,116,115,114,113,112)
 rows(0,22,95,112,115,114,113,112)
 b(17,30,49,35,114,112);r(19,32,45,32,81)
 for(let y=32;y<64;y+=5)rows(19,y,45,83,82,82,81,113)
 r(16,61,51,5,112);chain(72,25,27);tyre(73,53,9)
 for(let i of [117,188]){chain(i,0,27);tyre(i+1,30,11)}
 lamp(151,25)
 for(let i=224;i<480;i+=18)cols(i,36,32,49,50,49)
 for(let i=224;i<480;i+=9){l(i,37,i+22,59,49);l(i,59,i+22,37,49)}
 rows(222,35,258,49,51,49);rows(222,54,258,49,50,49)
 container(209,11,61,82);container(195,39,74,98);container(271,43,64,107)
 r(397,0,74,68,81)
 for(let x of [414,450]){
  o(x,20,16,16,113);o(x,20,15,15,83);o(x,21,13,13,112);o(x+2,23,11,11,113)
  for(let j=-8;j<=8;j+=4)r(x+j,11+(Math.abs(j)>>1),1,20-Math.abs(j),114)
 }
 lamp(432,43)
 // Cool paving makes a quiet silhouette behind the orange subjects.
 r(0,67,480,93,83)
 for(let y=68;y<160;y+=21){
  rows(0,y,480,82,84)
  for(let x=-pick(41);x<480;x+=64+pick(33)){
   l(x,y,x-5,y+21,82);l(x+1,y+2,x-3,y+19,84)
  }
 }
 for(let j=0;j<268;j++){
  let x=pick(480),y=70+pick(90)
  r(x,y,pick(4)+1,1,pick(2)?82:84);if(!pick(3))p(x+4,y-2,82)
 }
 for(let i=0;i<29;i++){
  let x=363+i*4,y=67+pick(4)
  q(x,y-5-pick(9),7,10,113+pick(2))
 }
 wreck(335,63);tyre(417,64,7);tyre(446,60,11);tyre(463,64,7)
 for(let x of [9,114,222,234,307,380,431,470]){
  for(let j=0;j<9;j++)l(x+pick(8),66,x-6+pick(16),67-pick(11),pick(2)?82:85)
 }
 for(let x of [227,300,382]){
  cols(x,55,14,112,115,114,113,112);r(x+1,57,3,3,61)
  if(x!=382)cable(x+3,58,x+75,58,6,113)
 }
 // Lamp pool and the little road back towards the lift.
 for(let y=68;y<142;y++)for(let x=136-(y-68>>2);x<168+(y-68>>2);x++){
  let c=a[x+w*y];if(c>=82&&c<=84&&Math.abs(x-152)+(y-68)/2<40)p(x,y,c+1)
 }
 for(let y of [94,124]){
  r(0,y,20,2,94);for(let j=0;j<5;j++)r(22+6*j,y,3,2,92)
 }
 for(let x of [38,202,309,410]){
  b(x,137,24,6,114,82);for(let i=3;i<23;i+=4)r(x+i,138,2,4,113)
 }
 rows(0,146,480,82,49,115,114,113,112)
 for(let x=-4;x<480;x+=38)cols(x,145,15,112,115,114,113,112)
 for(let x of [55,228,359,445]){tyre(x,160,11);tyre(x+14,158,8)}
 // The fence throws broken shadows into the yard. Leave the middle
 // lane clear for the crate, the dog and the ball's real-time shadow.
 for(let j=0;j<27;j++)for(let x=245;x<479;x++){
  const k=x+480*(69+j), t=x+Math.floor(.45*j), c=a[k]
  const post=t%54<3||t>=411&&t<=414
  if(c>=82&&c<=84&&(j<4||post||j===12||j===13))a[k]=c-1
 }
 // One bent run of faded court paint, with a chalk tally scratched
 // beside the return line. The scrap yard has seen this game before.
 for(let y=87;y<139;y++)for(let i=0;i<2;i++){
  const x=361-Math.floor(y/6)+i,k=x+y*480,c=a[k]
  if(c>=82&&c<85&&(y<108||y>112)&&y!==126)p(x,y,c+1)
 }
 for(let x of [306,309,312,315,323,326])l(x,53,x-1,59,109)
 l(304,58,317,54,109)
 for(let x of [47,67,97])for(let j=0;j<17;j++){
  let u=x-Math.floor(j*.65),v=70+j,c=a[u+480*v]
  if(c===83||c===84)r(u,v,2,1,c-1)
 }
 emit('kkScrap11')
 // Side of the concrete partition. Breakable boards only occupy the opening.
 start(21+1,94,0)
 for(let y of [0,66]){
  let H=y?28:30;b(2,y,18,H,114,112);r(3,y+1,16,9,115)
  for(let i=1;i<14;i+=6){r(i+3,y+4,3,2,113);p(i+3,y+4,117)}
  for(let i=12;i<H-3;i+=6)rows(3,y+i,16,113,115)
  cols(3,y+10,H-12,116,114,113)
 }
 emit('kkPier11')
 start(24,40,0)
 for(let i of [2,11,20,29]){
  b(2,i,20,10,98,112);rows(3,i+1,18,101,100,99,99,99,99,98)
  r(5,i+4,2,2,97);p(5,i+4,94);r(12,i+3,6,1,100)
 }
 for(let i=0;i<4;i++)l(3+i,4,16+i,34,[97,101,100,97][i])
 emit('kkPlank11')
 start(22,22,0)
 b(0,1,22,21,98,112);rows(1,2,20,101,100,100,99,97);r(1,7,20,13,99)
 for(let i=2;i<20;i+=6)cols(i,7,13,98,100)
 r(1,7,20,2,101);r(1,18,20,2,100);cols(1,7,12,101,100,98);cols(18,7,12,100,100,98)
 for(let i=0;i<4;i++)l(4+i,17,14+i,9,[97,101,100,98][i])
 for(let i of [2,18])for(let j of [7,18]){p(i,j,113);p(i+1,j,94)}
 emit('kkBox11')
 start(22,32,0)
 b(0,1,22,31,115,112);rows(1,2,20,117,116,116,115,113)
 for(let y of [7,19]){b(2,y,18,12,114,113);r(3,y+1,16,1,116);b(7,y+3,9,4,92,112)}
 cols(1,7,24,116,113);r(5,22,1,4,98);emit('kkFile11')
 let sphere=[]
 for(let t=0;t<4;t++){
  start(16,16,0)
  stamp(0,0,`
 .....######.....
 ...##udkkkk##...
 ..#uWdssksusk#..
 .#uWsdskkssssk#.
 .#ussdd#kksssk#.
 #sksd##ksk#ksdk#
 #uk#ksuussk#sdk#
 #sk#ksssddk#sdk#
 #dd#ksdddk#kddk#
 #dk#kkkkk#kdddk#
 #ddk#####kddkkk#
 .#ddkkdddkkddk#.
 .#kkdddddkkdk#..
 ..#kkdkkkkdk#...
 ...##kkkkkk##...
 .....######.....`,{'#':112,k:113,d:114,s:115,u:117,W:119})
  let [x,y]=[[6,6],[10,6],[10,10],[5,9]][t]
  q(x-3,y-3,7,7,112);q(x-2,y-2,5,5,84);r(x-1,y-1,3,3,86);r(x-1,y-1,2,1,119)
  sphere.push(a)
 }
 emit('kkBall11',Buffer.concat(sphere))
 // Grip and barrel layered on the HEV walk cycle. The rails open to hold,
 // spread for the discharge and pull back into the housing on the next key.
 let hand=[]
 for(let face=0;face<4;face++)for(let t=0;t<4;t++){
  start(44,30,0)
  const C=t==1?85:t==2?119:61,D=t==1?87:t==2?87:63
  if(face>=2){
   let x=t==3?23:25,y=14
   q(x-2,y+2,13,8,112);r(x-1,y+3,10,4,114);r(x,y+2,7,2,116)
   for(let i=0;i<3;i++)cols(x+4+2*i,y+3,5,C,98)
   q(x-3,y+4,7,5,112);r(x-2,y+5,4,2,99);r(x-1,y+5,3,1,101)
   q(x+9,y+3,7,6,112);r(x+10,y+4,5,3,C);r(x+10,y+4,4,1,D)
   let gap=[0,1,2,0][t]
   for(let k of [-1,1]){
    let j=y+5+4*k
    r(x+7,j-1,6,3,112);r(x+8,j,4,1,116)
    l(x+12,j,x+16,j+k*gap,112);l(x+12,j-1,x+16,j+k*gap-1,115);p(x+16,j+k*gap-1,119)
   }
   if(face==3)for(let j=0;j<h;j++)a.subarray(j*w,j*w+w).reverse()
  }else{
   const y=face?6:17
   q(15,y-1,15,9,112);q(16,y,13,7,115);r(16,y+2,13,3,113)
   for(let k of [-1,1]){q(20+6*k,y+1,6,5,112);r(21+6*k,y+2,4,2,100)}
   q(18,y-1,10,10,112);q(19,y,8,8,115);q(20,y+1,6,6,112);r(21,y+2,4,4,C);r(22,y+2,2,2,D)
   for(let k of [0,1,2]){let x=21+[0,-5,5][k],j=y+[-3,6,6][k]
    b(x,j,4,5,116,112);p(x+1,j+1,D)}
  }
  hand.push(a)
 }
 emit('kkHands11',Buffer.concat(hand))
})()
