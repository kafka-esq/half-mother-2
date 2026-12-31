// The survey chart and collision use exactly the boundaries painted here.
// One pixel in the source is one pixel on the LCD.
;(()=>{
 const input=fs.readFileSync('include/river_layout.h','utf8')
 const banks=[...input.matchAll(/^ \{(\d+),(\d+),(\d+),(\d+),(\d+)\}/gm)].map(m=>m.slice(1).map(Number))
 if(banks.length!==10)throw Error('River survey changed')
 let s=34712
 const pick=n=>{s=s*16807%2147483647;return s%n}
 const rows=(x,y,u,list)=>list.forEach((c,i)=>r(x,y+i,u,1,c))
 const cols=(x,y,v,list)=>list.forEach((c,i)=>r(x+i,y,1,v,c))
 function box(x,y,u,v,c){
  b(x,y,u,v,c,40);r(x+1,y+1,u-2,1,c+2);r(x+1,y+2,1,v-3,c+1)
  r(x+2,y+v-2,u-3,1,c-1);r(x+u-2,y+2,1,v-3,c-1)
 }
 function tyre(x,y){
  o(x,y+2,5,6,40);o(x,y,5,5,112);o(x,y,4,4,114);o(x,y+1,3,4,113)
  o(x,y,2,2,40);r(x-2,y-4,4,1,115);p(x-4,y-2,116)
 }
 function lamp(x,y){
  l(x,y+2,x+13,y+8,49);box(x-3,y-4,7,6,114);cols(x-1,y-24,22,[40,116,40])
  box(x-4,y-30,9,8,114);r(x-3,y-28,7,3,62);r(x-2,y-28,4,2,8)
 }
 function grass(x,y,c=52){
  for(let j=0;j<5;j++){let u=pick(11)-5,z=3+pick(8);l(x+u,y,x+u+Math.sign(u)*2,y-z,49);l(x+u+1,y-1,x+u+Math.sign(u)*2+1,y-z,c);p(x+u,y-z,c+1)}
 }
 function drums(x,y){
  for(let [a,d,k] of [[0,0,75],[13,3,82],[5,7,66]]){
   r(x+a-5,y+d-9,11,12,40);cols(x+a-4,y+d-9,11,[k,k,k+1,k+1,k,k,k-1,k-1,k-2])
   r(x+a-4,y+d-3,9,2,40);r(x+a-3,y+d-3,5,1,k+2)
   o(x+a,y+d-9,5,3,40);o(x+a,y+d-9,4,2,k+2);p(x+a+2,y+d-10,40)
  }
 }
 function arrow(x,y,down=0){
  let pts=[[-6,0,5,0],[0,-5,5,0],[0,5,5,0]]
  for(let [a,d,u,v] of pts)for(let j=0;j<2;++j)
   if(down)l(x+d+j,y+a*down,x+v+j,y+u*down,62);else l(x+a,y+d+j,x+u,y+v+j,62)
 }
 function sign(x,y,what){
  cols(x-9,y-4,9,[40,115,40]);cols(x+6,y-4,9,[40,115,40]);box(x-16,y-21,32,18,113)
  if(what==='fork'){arrow(x-7,y-12,-1);arrow(x+7,y-12,1)}
  else if(what==='next'){word(x-12,y-15,'7',62);arrow(x+4,y-12)}
  else word(x-11,y-15,what,62)
 }
 function roof(x,y,u,v,brick){
  let c=brick?74:82
  box(x,y,u,v,c)
  for(let i=4;i<u-2;i+=6)cols(x+i,y+2,v-4,[c-1,c+1])
  for(let i=0;i<u/4;i++){let dx=pick(u-6);r(x+dx+3,y+2+pick(v-5),1,2,c-1)}
  rows(x-2,y+v-2,u+4,[40,c+1,c-2,40]);rows(x-1,y-2,u+2,[40,c+2,c-1,40])
 }
 function cabin(x,y,u,name,c){
  box(x,y-42,u,42,c)
  for(let i=5;i<u-3;i+=6)r(x+i,y-35,1,32,c-1)
  for(let i=6;i<u-13;i+=u-24){
   box(x+i,y-28,13,16,113);r(x+i+2,y-26,9,11,51);r(x+i+2,y-26,9,5,86);r(x+i+6,y-27,1,13,40);r(x+i+1,y-21,11,1,40)
   rows(x+i-1,y-12,15,[40,68,40])
  }
  let mid=x+Math.floor(u/2)
  box(mid-10,y-27,21,28,113);r(mid-7,y-24,15,22,40);r(mid-7,y-23,3,19,73);p(mid-6,y-11,62)
  roof(x-3,y-61,u+6,26,c===74)
  box(mid-16,y-43,33,14,113);word(mid-12,y-40,name,8)
  rows(mid-12,y-1,25,[40,68,67,40])
 }
 function deck(x,y,u,v,c){
  for(let j=y;j<y+v;j+=7){
   r(x,j,u,7,c+pick(2));r(x,j,u,1,c+2);r(x,j+6,u,1,c-2)
   for(let i=x+pick(37);i<x+u-6;i+=44+pick(28)){
    r(i,j,1,7,40);p(i-2,j+2,40);p(i+2,j+4,40)
   }
   for(let k=0;k<u/11;k++)r(x+pick(u-7),j+1+pick(5),pick(6),1,c+pick(3)-1)
  }
 }
 function moor(x,y){
  for(let k=-24;k<24;++k)for(let j=0;j<6;++j)p(x+k,y-7+j,((k-j+32)&7)<4?40:62)
  for(let i of [-27,27]){box(x+i-2,y-12,6,15,73);r(x+i-1,y-9,4,3,62)}
  arrow(x,y-16,-1)
 }
 function pier(x,y,u,v,k){
  for(let i=0;i<13;i++){
   r(x-4+pick(5),y+i*6,u+10,4,49)
   r(x+pick(9),y+v+i,u-7+pick(12),1,i<6?49:50)
  }
  box(x,y,u,v,66);deck(x+1,y+1,u-2,v-6,66)
  rows(x,y+v-6,u,[40,69,66,65,72,40])
  for(let xx of [x,x+u-7]){box(xx,y,7,v,73);tyre(xx+3,y+v-6);tyre(xx+3,y+15)}
  if(k===1){
   let cx=x+u/2
   for(let xx of [x+13,x+u-39]){box(xx,y+8,27,19,66);l(xx+2,y+10,xx+24,y+24,69);l(xx+2,y+24,xx+24,y+10,69)}
   lamp(x+14,y+v-19);drums(x+u-35,y+v-18);moor(cx,y+v)
   sign(x+24,y+v/2+13,'fork')
   for(let j of [-1,1])for(let i=0;i<4;i++)r(cx+j*9,y+33+i*8,2,4,69)
  }else if(k===3){
   cabin(x+33,y+v-37,82,'LOCK',82);lamp(x+21,y+v-18);drums(x+u-31,y+v-29);moor(x+74,y+v)
   for(let j of [-1,1]){let xx=x+u/2+j*58;cols(xx,y,62,[40,72,75,77,74,40]);for(let yy=y+5;yy<y+60;yy+=23)box(xx-2,yy,10,5,114)}
  }else if(k===5){
   grass(x+u-20,y+v-4)
  }else if(k===4){
   r(x+6,y,u-12,v,113)
   for(let yy=y;yy<y+v-6;yy+=12)rows(x+6,yy,u-12,[40,115,114,40])
   for(let i of [x,x+u-9]){cols(i,y,v,[40,115,116,115,114,113,114,73,40]);for(let yy=y+3;yy<y+v-4;yy+=13)r(i+3,yy,2,2,112)}
   let z=y<150?y+v-29:y+24;box(x+7,z-10,34,25,73);arrow(x+24,z)
  }else{
   roof(x+9,y+4,u-18,26,false)
   for(let xx=x+11;xx<x+u-20;xx+=32){box(xx,y+37,26,18,65);r(xx+3,y+40,18,1,68);r(xx+3,y+49,18,1,68)}
   drums(x+27,y+v-14);tyre(x+u-29,y+v-6);grass(x+u-16,y+v-7)
  }
 }
 start(1536,480,50)
 // Broken horizontal runs rather than white noise. Warm interruptions
 // under lit buildings give the water some late afternoon colour.
 for(let j=0;j<480;j+=3){
  let offset=pick(15)
  for(let x=offset;x<1536;x+=24+pick(81)){
   r(x,j,5+pick(37),1+pick(3),pick(4)?50:51)
   r(x+pick(24),j+2,pick(22),1,pick(3)?51:49)
  }
 }
 for(let i=0;i<550;i++){
  let x=pick(1536),y=pick(480),c=pick(3)?51:84
  r(x,y,4+pick(11),1,c);r(x-3,y+2,3,1,c);p(x+3,y+4,86)
 }
 for(let mid of [102,350,538,862,1184,1468]){
  for(let j=64;j<432;j++){
   let d=pick(26)-13
   if(pick(4))r(mid+d,j,4+pick(16),1,pick(6)?51:52)
   if(pick(6)===0)r(mid+d+4,j,2+pick(9),1,pick(3)?86:87)
  }
 }
 require('./kanal15')('Channel',{a,w,h,p,r,l,o,b,q,cable,stamp},banks)
 for(let y of [0,440]){
  r(0,y,1536,64,114)
  for(let j=0;j<62;j+=8){
   for(let i=-16+(j%16);i<1536;i+=24){
    r(i,y+j,23,7,64+pick(4));r(i+1,y+j,21,1,68);r(i+pick(14),y+j+4,5,1,65)
   }
  }
  for(let x=0;x<1536;x+=64){
   let z=y?y+18:y+60
   box(x,z-57,12,57,67);rows(x-2,z-55,16,[40,70,67,65,40])
   for(let k=0;k<4;k++)grass(x+13+pick(40),z-7+pick(4),pick(2)?52:20)
   if(pick(4)==0)tyre(x+12,z-5)
   if(!y&&x%128==0)lamp(x+34,z-14)
   if(!y){
    r(x+13,0,49,20,113);box(x+14,-2,47,21,82);r(x+17,1,41,14,48)
    for(let xx=x+18;xx<x+57;xx+=7)cols(xx,2,12,[114,116,112])
   }
  }
  rows(0,y?440:58,1536,[40,68,69,66,65,40])
 }
 for(let x of [0,1512]){
  r(x,0,24,480,40)
  for(let j=0;j<480;j+=30){box(x,j,23,30,67);box(x+5,j+3,10,9,114)}
 }
 for(let x=24;x<1512;x+=67){
  for(let y of [64,439]){
   let dir=y==64?1:-1
   for(let j=0;j<7;j++)r(x+pick(8),y+j*dir,64-pick(14),1,j<4?49:51)
   for(let k=0;k<3;k++)r(x+pick(53),y+(5+pick(7))*dir,5+pick(6),1,86)
  }
 }
 for(let bank of banks)pier(...bank)
 sign(154,60,'next');sign(638,405,'next');sign(1100,62,'next')
 for(let x of [979,1044])for(let y of [187,308]){box(x-6,y-9,13,17,114);r(x-4,y-6,9,3,62)}
 for(let y of [159,318]){sign(1492,y,'next');lamp(1472,y)}
 // Station 7. Open double doors and the loft number are visible from the boat.
 function barn(cx,y){
  let e=y-44
  b(cx-40,e,81,45,107)
  for(let j=-38;j<39;j+=5)cols(cx+j,e+3,39,[106,108])
  for(let j=0;j<25;j++){
   let span=42-j
   r(cx-span,e-j,span*2+1,1,107)
   for(let i=-35;i<=35;i+=6)if(Math.abs(i)<span-3)p(cx+i,e-j,106)
   for(let dir of [-1,1])r(cx+span*dir-3,e-j-1,7,2,40)
   for(let dir of [-1,1])r(cx+span*dir-2,e-j-1,5,1,114)
  }
  rows(cx-21,e-27,43,[40,115,114,40])
  rows(cx-40,e+2,81,[40,64,109,106])
  for(let dir of [-1,1]){
   let z=cx+dir*30-8
   box(z,e+12,16,15,114);r(z+2,e+14,12,10,50);r(z+2,e+14,12,4,87)
   r(z+7,e+13,2,12,40);r(z+1,e+19,14,1,40)
  }
  box(cx-19,y-36,39,37,65);r(cx-16,y-33,33,33,40)
  for(let j of [-21,8]){
   let z=cx+j
   box(z,y-32,14,32,106)
   r(z+1,y-31,12,1,70);r(z+1,y-31,1,30,69);r(z+12,y-31,1,30,69)
   for(let k of [0,14]){
    l(z+2,y-30+k,z+11,y-17+k,70);l(z+2,y-17+k,z+11,y-30+k,69)
   }
   r(z+1,y-17,12,1,69);r(z+1,y-3,12,1,69)
  }
  rows(cx-20,y,41,[40,68,66,40])
  box(cx-8,e-19,17,18,113)
  r(cx-4,e-16,9,2,8);for(let i=0;i<10;i++)r(cx+3-Math.floor(i/2),e-14+i,2,1,8)
  r(cx-5,e+6,11,2,62);r(cx-3,e+6,6,1,8)
 }
 barn(1453,151)
 // Cattails grow in short, uneven clumps on the lee side of pilings.
 for(let [x,y] of [[49,289],[87,334],[217,355],[272,259],[442,196],[567,143],[622,339],[748,329],[828,74],[1054,381],[1180,255],[1377,372],[1424,166],[1486,172]]){
  for(let j=0;j<4;j++){
   let h=x+pick(20)-10,t=y+pick(9)-4
   r(h-5,t+1,12,1,49);r(h,t+2,8,1,86)
   grass(h,t,pick(2)?52:53)
   l(h,t,h-2,t-12,49);r(h-3,t-15,2,5,73);p(h-3,t-15,77)
  }
 }
 for(let [x,y] of [[53,205],[133,141],[282,338],[389,83],[765,133],[731,314],[926,367],[1192,148],[1435,354]]){
  for(let j=0;j<5;j++){
   let h=x+pick(22)-11,t=y+pick(11)-5
   o(h,t+1,5,2,49);o(h,t,5,2,52);p(h+1,t,50);p(h+2,t-1,50)
   r(h-3,t-1,3,1,53);if(j==4){r(h-1,t-2,3,2,110);p(h,t-3,111)}
  }
 }
 require('./kanal15')('River',{a,w,h,p,r,l,o,b,q,cable,stamp},banks)
 emit('kkRiver')
 const strips=[]
 for(let j=0;j<2;j++){
  start(48,16,0);box(0,0,48,16,114);box(9,1,30,14,73)
  for(let x=1;x<47;x+=3)for(let y=4;y<12;y++)p(x,y,((x-y+16)&15)<8?61:40)
  r(2,2,4,2,j?21:124);r(42,2,4,2,j?21:124)
  strips.push(a)
 }
 emit('kkGate',Buffer.concat(strips))
 let buoys=[]
 for(let t=0;t<4;t++){
  start(20,24,0)
  o(9,21,9,2,49);r(3,22,7,1,86);r(14,20,4,1,87)
  o(9,17,7,4,40);o(9,16,6,3,t===3?19:59);o(9,15,6,2,t===3?21:61)
  box(6,8,7,8,115);r(7,11,5,2,119);r(8,4,3,6,112)
  box(6,1,7,7,113);r(7,3,5,3,[62,119,60,21][t])
  if(t===1){r(2,4,3,1,62);r(14,4,3,1,62);p(9,0,119)}
  buoys.push(a)
 }
 emit('kkBeacon',Buffer.concat(buoys))
})()
