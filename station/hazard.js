// Waterline is the collision edge. A reflected silhouette continues below
// each quay. Only piles, doors and ladders use the bright landing yellow.
;(()=>{
 let seed=44203
 const n=m=>{seed=seed*16807%2147483647;return seed%m}
 const quays=[...fs.readFileSync('include/hazard_layout.h','utf8').matchAll(/^ \{(\d+),(\d+),(\d+),(\d+),(\d+)\}/gm)].map(m=>m.slice(1).map(Number))
 if(quays.length!=20)throw Error("quay count")
 function rows(x,y,u,cs){cs.forEach((c,j)=>r(x,y+j,u,1,c))}
 function cols(x,y,v,cs){cs.forEach((c,i)=>r(x+i,y,1,v,c))}
 function spar(x,y,v){
  cols(x,y,v,[40,68,66,64,41,40])
  o(x+2,y,3,2,40);o(x+2,y,2,1,69)
  rows(x,y+v-7,6,[40,114,40])
 }
 function lamp(x,y){
  spar(x-2,y-23,24);q(x-4,y-32,10,12,40);r(x-3,y-28,8,5,61);r(x-2,y-28,4,4,95)
  r(x-1,y-34,4,2,40);r(x-2,y-31,6,1,116)
 }
 function grass(x,y,c){
  for(let i=0;i<6;i++){
   let dx=n(14)-7,t=n(10)+3
   l(x+dx,y,x+2*dx,y-t,c-1);l(x+dx+1,y-1,x+2*dx+1,y-t,c);p(x+2*dx,y-t,c+1)
   if(t>9)r(x+2*dx,y-t-4,2,4,99)
  }
 }
 function reedBank(x,y,u,v){
  for(let j=y+v-1;j>=y-10;j-=6){
   for(let i=x+6;i<x+u;i+=10){
    let Y=j+n(5)-3,W=7+n(7),t=5+n(4)
    o(i,Y+4,W,t,49);o(i,Y+1,W,t,64);o(i,Y,W,t,65);o(i,Y-3,W-1,t-1,67)
    o(i-1,Y-5,W-4,t-3,69)
    if(n(5))o(i,Y-4,W,5,51)
    if(n(4)==0)grass(i,Y-3,52)
   }
  }
 }
 function windows(x,y,count,style){
  for(let i=0;i<count;i++){
   let X=x+15*i
   b(X,y,13,15,style);r(X+1,y+1,11,2,48);r(X+2,y+3,3,4,style+1)
   r(X+6,y+1,1,14,40);r(X,y+7,13,1,40);r(X-1,y+14,15,2,40);r(X-1,y+14,14,1,68)
   if(n(4)==0){r(X+1,y+8,5,6,49);p(X+3,y+9,115)}
  }
 }
 function tinRoof(x,y,u,v,c){
  for(let i=0;i<v;i++){
   let d=2*Math.floor((v-i)/3)
   r(x+d-2,y+i,u-2*d+4,1,40);r(x+d,y+i,u-2*d,1,i===0?40:i<3?c+2:c)
   if(i>2)for(let j=x+d+5;j<x+u-d-2;j+=8)r(j,y+i,2,1,c-1)
  }
  rows(x-2,y+v,u+4,[40,68,64,40])
 }
 function tyre(x,y){
  o(x,y,6,7,40);o(x,y-1,5,6,113);o(x,y+1,3,4,40);l(x-4,y-4,x-2,y-6,115);p(x+4,y+2,114)
 }
 function container(x,y,u,c){
  b(x,y,u,29,c);r(x+1,y+1,u-2,2,c+2)
  for(let j=3;j<u-3;j+=6)cols(x+j,y+4,22,[c-1,c-1,c+1])
  for(let i of [x+1,x+u-5]){r(i,y+1,4,28,40);r(i,y+2,2,25,c+1);r(i,y+6,4,3,64)}
  r(x+8,y+7,14,7,93);r(x+9,y+8,12,2,107);r(x+9,y+11,7,1,66)
 }
 function wheel(x,y){
  for(let i of [8,7,6,5,4])o(x,y,i,i,[40,40,106,124,40][8-i])
  for(let z of [-1,1])l(x-4,y-4*z,x+4,y+4*z,124)
  o(x,y,2,2,40);o(x,y,1,1,70)
 }
 function building(x,y,u,id){
  let X=x+u/2
  if(id===1){
   for(let d of [-32,32]){b(X+d-7,y-24,15,20,83);o(X+d,y-23,7,3,40);o(X+d,y-23,6,2,84);rows(X+d-7,y-12,15,[48,115,40])}
   b(X-17,y-21,34,20,50)
   for(let i=0;i<7;i++)r(X-15+i*5,y-20,1,19,40)
   for(let j=0;j<3;j++)r(X-16,y-17+6*j,32,1,40)
   return
  }
  if(id===5){
   // A grounded trawler. List indicated by the waterline and missing rail.
   container(x+6,y-28,53,107);container(x+14,y-56,55,66)
   b(X-10,y-47,60,32,69);windows(X-5,y-42,3,83)
   rows(X-14,y-52,66,[40,70,69,40,40]);cols(X+14,y-81,29,[40,116,40])
   cable(X+14,y-79,x+u-13,y-31,8,40);r(X+14,y-79,15,7,108)
   cols(X+37,y-79,27,[40,74,75,74,73,40]);r(X+36,y-80,8,4,40)
   for(let i=0;i<26;i++){
    let d=i>>1
    r(x+5+d,y-26+i,u-10-2*d,1,i<2?40:i==2?70:i<6?98:i<19?106:i==19?40:49)
   }
   for(let i=0;i<6;i++){o(x+29+i*20,y-14,4,4,98);o(x+29+i*20,y-14,3,3,40);p(x+28+i*20,y-16,70)}
   return
  }
  let c=[107,0,66,75,50,0,65][id],t=id===3?29:43
  b(x+9,y-t,u-18,t+2,c)
  for(let i=x+11;i<x+u-10;i+=5)cols(i,y-t+1,t,[c+1,c-1])
  r(x+10,y-t,u-20,6,c-1)
  if(id===0||id===4||id===3){
   tinRoof(x+3,y-t-19,u-6,18,id===0?99:66)
   b(X-16,y-32,32,33,40);r(X-12,y-29,24,30,48);r(X-11,y-29,2,30,49)
   b(X-17,y-39,34,8,40);r(X-13,y-37,26,3,61);r(X-12,y-37,19,2,95)
   windows(x+16,y-25,id===3?1:2,68);windows(X+21,y-25,id===3?1:2,51)
   if(id===0){b(X-10,y-59,20,16,40);word(X-2,y-54,"7",62)}
   if(id===4){wheel(X+47,y-15);cols(x+15,y-78,21,[40,115,114,113,40]);r(x+14,y-79,7,3,40)}
  }else{
   for(let i=x+13;i<x+u-10;i+=24){cols(i,y-t,t,[40,69,67,66,64]);p(i+1,y-6,40)}
   b(X-38,y-69,76,28,67);windows(X-31,y-65,4,51)
   rows(X-42,y-73,84,[40,70,67,40]);rows(x+5,y-t,u-10,[40,69,68,64,40])
   cols(X+18,y-89,16,[40,40]);cable(X+18,y-88,X+108,y-72,14,40)
   b(X-14,y-35,28,36,114);for(let j=0;j<8;j++)rows(X-13,y-32+4*j,26,[115,114,113])
   b(X-11,y-28,22,9,40);r(X-9,y-26,17,4,id===2?125:84)
   wheel(X-32,y-21);container(X+21,y-24,42,id===2?99:82)
  }
 }
 start(2688,480,51)
 // Broken bands rather than independent noise, with a warm reflection in
 // the wide basin. The centre stays quiet enough for wake and mine cues.
 for(let i=0;i<1700;i++){
  let x=n(w),y=n(h),u=8+n(37)
  r(x,y,u,1,50);r(x+2,y-1,u-5,1,50)
  if(n(3)==0)r(x-4,y-2,10,1,52)
 }
 for(let i=0;i<2300;i++){
  let x=n(w),y=n(h),t=n(10)+2,c=n(6)?52:53
  if(Math.abs(x-2280)<n(112)+5&&y<360)c=n(4)?69:70
  r(x,y,t,1,c);if(n(3)==0)r(x+t+2,y,2,1,c)
 }
 require('./kanal15')('Evening',{a,w,h,p,r,l,o,b,q,cable,stamp},quays)
 for(let i=0;i<430;i++){
  let x=n(w),y=n(2)?91+n(95):366+n(60)
  for(let j=0;j<n(4)+1;j++){let xx=x+n(21),yy=y+n(13);o(xx,yy,4,2,49);o(xx,yy-1,3,2,52);p(xx-1,yy-2,53);r(xx+2,yy,2,1,51)}
 }
 r(0,0,w,40,110)
 for(let i=0;i<w;i+=7){
  let t=10+n(21)
  r(i,40-t,9,t,67);if(!n(6))r(i+3,0,4,28,66)
 }
 for(let i=0;i<w;i+=80){b(i,29,80,38,65);r(i+1,29,78,2,69);r(i+3,37,4,28,66);r(i,54,80,4,64);r(i,63,80,4,49)}
 reedBank(0,62,w,8);reedBank(0,447,w,43);reedBank(0,63,11,400)
 for(let [x,y,u,v,id] of quays){
  let Y=y+v,X=x+u/2
  for(let i=1;i<34;i++){
   let t=n(10),d=n(9)
   r(x+t,Y+i,u-t-d,1,i<5?48:i<12?49:i>n(21)+13?51:50)
   if(n(3))r(x+n(u-12),Y+i,n(12),1,i<10?50:52)
  }
  if(id===9){reedBank(x,y+10,u,v-10);continue}
  if(id>=7){
   b(x,y,u,v,64)
   for(let i=0;i<v-20;i+=23){r(x+2,y+i,u-4,21,67);r(x+4,y+i,5,20,68);r(x+u-9,y+i,7,21,65)}
   for(let t of [4,u-11])cols(x+t,y,v-1,[40,67,68,66,65,40])
   let z=y===60?Y-24:y+3
   rows(x,z,u,[40,70,66,64]);b(x+6,z+4,u-12,17,48)
   for(let j=0;j<6;j++)l(x+9+j*5,z+17,x+14+j*5,z+7,id===7?84:61)
   if(y===60){wheel(X,Y-43);lamp(X-1,Y-56)}
   continue
  }
  b(x,y,u,v,66)
  for(let j=y+1;j<Y-8;j+=7)rows(x+2,j,u-4,[68,67,67,67,67,66,64])
  for(let j=0;j<60;j++)r(x+2+n(u-9),Y-31+n(22),n(7),1,n(2)?69:66)
  building(x,Y-30,u,id)
  rows(x,Y-9,u,[40,69,66,64,64,64,40,48,48])
  for(let t of [-1,1]){
   spar(X+t*(u/2-8)-3,Y-25,29);tyre(X+t*29,Y-4);spar(X+t*19-3,Y-10,16)
  }
  lamp(X-42,Y-13);b(X-16,Y-12,32,14,40)
  for(let j=0;j<25;j++)for(let k=0;k<9;k++)p(X-13+j,Y-10+k,((k+j)>>2)&1?62:41)
  rows(X-16,Y+1,32,[40,61,40]);r(X-7,Y-14,14,2,93)
 }
 for(let x of [592,1056,2536]){
  for(let y=196;y<284;y+=6)r(x+4,y,40,2,50)
  if(x===592){
   for(let i=0;i<70;i++){
    let X=x-42+i,d=i>>3
    r(X,210+d,1,61-2*d,i%6?68:65)
    for(let t of [0,1]){r(X,210+d+t*(57-2*d),1,4,40);r(X,211+d+t*(57-2*d),1,2,(i>>2)%2?62:40)}
   }
   for(let j=0;j<3;j++)for(let t of [1,-1])for(let k=0;k<4;k++)l(557+j*14+k,230,567+j*14+k,240,49),l(557+j*14+k,250,567+j*14+k,240,49)
  }
 }
 require('./kanal15')('Estuary',{a,w,h,p,r,l,o,b,q,cable,stamp},quays)
 emit('kkEstuary')
 let arr=[]
 for(let i=0;i<4;i++){
  start(20,20,0);o(10,17,9,2,49)
  let y=i%2
  for(let z of [-1,1])for(let t of [-1,1]){l(10,10,10+8*z,10+7*t,40);r(9+8*z,9+7*t,3,3,112)}
  o(10,10+y,7,7,40);o(10,10+y,6,6,113);o(9,8+y,5,4,114);r(5,9+y,11,1,48)
  o(10,8+y,4,3,40);o(10,8+y,3,2,i<2?124:108);r(9,7+y,2,1,i<2?95:110)
  arr.push(a)
 }
 emit('kkBuoyMine',Buffer.concat(arr))
 start(16,20,0)
 q(1,0,14,20,40);q(2,1,12,18,106);r(3,3,7,13,124);r(4,4,2,8,125)
 for(let i of [3,13])rows(1,i,14,[40,66,40])
 o(7,2,6,2,40);o(7,2,5,1,108);p(10,2,40)
 stamp(5,7,'..y.. .yyy. yykyy yyyyy yykyy',{k:40,y:62})
 emit('kkRedDrum')
 const waves=[]
 for(let tone of [81,83,65,76])for(let accent of [82,86]){
  start(304,1,80)
  for(let x=0;x<w;x+=64){r(x,0,24,1,tone);r(x,0,3,1,accent)}
  waves.push(a)
 }
 emit('kkWaves',Buffer.concat(waves))
})()
