// Each room starts at (1,6). Coordinates here are native LCD pixels.
;(()=>{
 let salt=629
 const pick=n=>{salt=salt*16807%2147483647;return salt%n}
 const rows=(x,y,u,C)=>C.forEach((c,j)=>r(x,y+j,u,1,c))
 const cols=(x,y,v,C)=>C.forEach((c,i)=>r(x+i,y,1,v,c))
 const path=(c,...pts)=>{for(let i=2;i<pts.length;i+=2)l(pts[i-2],pts[i-1],pts[i],pts[i+1],c)}
 function cut(x,y,u,v){
  let data=Buffer.alloc(u*v)
  for(let j=0;j<v;j++)a.copy(data,j*u,(j+y)*w+x,(j+y)*w+x+u)
  return data
 }
 function pipe(x,y,v){
  cols(x,y,v,[112,115,114,49,48])
  for(let j=y+6;j<y+v-2;j+=38)rows(x-1,j,7,[48,115,49,112])
 }
 function flakes(x,y,u,v,n,c,d){
  for(let i=0;i<n;i++){
   let xx=x+pick(u),yy=y+pick(v)
   r(xx,yy,1+pick(4),1,c)
   if(i%3===0){r(xx-1,yy+1,3,1,d);p(xx+2,yy-1,c)}
  }
 }
 function grate(x,y,u,v){
  b(x,y,u,v,49,48);r(x+1,y+1,u-2,1,115)
  for(let i=2;i<u-1;i+=3)cols(x+i,y+2,v-3,[112,114])
  r(x+1,y+v-1,u-2,1,114)
 }
 function lambda(x,y){
  stamp(x,y,`
 ....ssssss....
 ..ss.....ss...
 .s..yyyy...s..
 s......yy...s.
 s......yy...s.
 ......yyyy....
 s....yy.yy...s
 s...yy...yy..s
 .s.yy....yyy.s
 ..yy........s.
 .yy.......ss..
 .....sssss....`,{s:75,y:61})
 }
 function papers(x,y){
  r(x,y,8,4,49);r(x+1,y-1,7,4,92);r(x+1,y-1,3,1,93)
  r(x+2,y,4,1,91);p(x+6,y+1,91);p(x+7,y+3,67)
 }
 function lamp(x,y,u){
  q(x-2,y-1,u+4,6,48);rows(x,y,u,[114,116,119,117])
  for(let t of [x,x+u-2])cols(t,y,4,[49,114])
 }
 // Passage. Amber poster pool on the left, cooler light over the machines.
 // Two stacked file boxes block x6..7,y4. The lab door is (11,3).
 start(240,160,49)
 for(let j=0;j<160;j++)for(let i=0;i<240;i++){
  let d=Math.abs(78-i),e=Math.abs(198-i),f=j-64
  let c
  if(f<0){
   let brim=Math.round(Math.max(0,j-14)*.52)
   c=d<22+brim?d<13+brim&&j<48?68:67:d<35+brim?66:e<26+brim?e<18+brim?92:91:e<44+brim?90:114
   if(j>43&&((j%4===3)||((i+4*(j>>2))%9)===0))c--
   if(j<11)c=49
  }else{
   let vert=(i+15)%26===0,seam=vert||f%16===0
   let glow=Math.floor(Math.hypot(d,f*.71)),blue=Math.floor(Math.hypot(e,f*.72))
   c=glow<32?68:glow<46?67:blue<37?91:blue<52?90:114
   if(f>74||f<4||i<12||i>=228)c=49
   if(seam)c=c===114?49:c===49?48:c-1
  }
  p(i,j,c)
 }
 flakes(43,14,54,38,32,66,65);flakes(102,14,34,42,29,49,48)
 flakes(198,21,31,22,14,91,90)
 for(let [x,y] of [[31,79],[93,116],[154,99],[65,124],[213,87],[118,137]]){
  let c=a[y*w+x],d=c===114?49:c-1;path(d,x,y,x+3,y+3,x+2,y+4,x+5,y+7,x+5,y+11)
  r(x+5,y+7,3,1,d);p(x+4,y+9,c===114?115:c)
 }
 for(let i=0;i<65;i++){
  let x=pick(234),y=68+pick(75),c=a[y*w+x]
  if(c===114||c===67||c===91)r(x,y,2+pick(4),1,c===114?49:c-1)
 }
 rows(0,61,240,[49,48,112,48])
 for(let y of [2,7])rows(0,y,240,[112,114,49,48])
 for(let x of [46,128,220])cols(x,1,11,[48,114,49,112])
 cable(35,5,73,7,8,48);cable(78,5,137,7,7,48);cable(126,6,169,5,9,112)
 cable(137,7,167,5,11,48)
 // Scissor gate and lift call button.
 b(3,11,39,54,48,112);r(6,14,33,47,90);r(6,37,33,24,50)
 rows(6,35,33,[114,48,49,51])
 for(let i=6;i<38;i+=8){
  for(let j of [14,30,46]){
   l(i,j,i+8,j+15,48);l(i+8,j,i,j+15,48)
   l(i,j+1,i+8,j+16,112);p(i+4,j+7,115)
  }
  cols(i,13,49,[48,112])
 }
 rows(4,61,38,[48,115,114,49,112]);pipe(42,3,61)
 b(42,39,7,13,49,112);r(44,41,3,3,58);p(45,41,125);r(44,46,3,2,115)
 // Torn propaganda print. One raised brow, beard and high collar.
 r(65,18,27,40,65);r(64,17,27,39,76);r(65,17,25,38,61)
 stamp(66,19,`
 ..........sssssss......
 ........ssyyyyyyyss....
 .......syywwwwwyyyss...
 ......syywwyyyysysss...
 ......sywsyyysssskkss..
 ......syssyyyyyyysksk..
 ......ssswwyyyyyyyskk..
 ......ssywyyyyyyyysks..
 ......sssysssyyssssss..
 ......syyykksyykksyss..
 ......syyyysyyysyyssk..
 ......ssyyysyysyysskk..
 .......syyssssssyssk...
 .......syssyyyyssssk...
 .......syyysssssyssk...
 .......syyyyyyyyyssk...
 ........syyyyyyyssk....
 .......skssyyyyssks....
 ....ssskksyssssskkkss..
 ..sskkkkkssyyyskkkkkks.
 .skkkkkkksyyyskkkkkkkkk`,{w:63,y:62,s:75,k:72})
 for(let i=0;i<3;i++){r(66,41+i*4,9,3,72);r(67,42+i*4,4,1,76)}
 for(let i=0;i<4;i++)r(77,41+i*3,11-i,1,74)
 r(64,51,2,6,67);r(66,54,3,3,67);r(89,35,2,4,68);r(87,36,2,2,68)
 rows(72,10,10,[48,65,75]);q(74,12,6,5,62);r(75,12,4,4,63)
 // A coil entering an old breaker box.
 pipe(106,5,59);b(99,25,16,21,49,48);b(100,26,13,18,114,48)
 r(101,27,11,1,115);r(103,29,6,4,48);r(104,30,4,2,61);r(110,36,1,4,48)
 for(let y of [48,52])r(112,y,24,2,49)
 lamp(173,10,49);lambda(204,35)
 // Blue water dispensers. A black keypad and return slot keep the
 // silhouette readable when the right machine hinges away.
 function vendor(x,lit){
  let A=lit?[48,81,82,83,84,117]:[112,48,81,82,83,115]
  b(x,20,28,44,A[0],112);r(x+1,21,26,40,A[1]);r(x+2,22,19,38,A[2])
  r(x+2,22,19,12,A[3]);r(x+2,22,1,34,A[3]);r(x+2,21,22,1,A[4])
  r(x+20,23,1,36,A[1]);r(x+2,60,24,2,A[0])
  for(let i=0;i<3;i++)r(x+4,25+2*i,[11,9,8][i],1,A[5])
  stamp(x+4,34,`
 .......c.......
 ......cwc......
 ......cwc......
 .....cwwcc.....
 .....cwccc.....
 ......ccc......
 ..bb.......bb..
 bb..bbbbbbb..bb
 ..cc.......cc..
 ....ccccccc....`,{w:A[5],c:A[4],b:A[1]})
  b(x+6,49,11,7,112,48);r(x+7,52,9,3,A[1]);r(x+7,53,9,1,A[3])
  b(x+21,25,6,24,48,112);r(x+22,27,4,3,lit?62:75);r(x+23,28,2,1,48)
  r(x+22,34,4,2,A[4])
  for(let y=38;y<46;y+=2){p(x+23,y,A[5]);p(x+25,y,A[5])}
 }
 vendor(141,false);vendor(170,true)
 emit('vendingRed',cut(170,20,28,44))
 rows(140,64,58,[112,49]);rows(172,66,23,[115,114])
 for(let x of [96,111]){
  r(x-1,76,18,4,48)
  b(x,61,17,18,49,112);r(x+1,62,15,5,51);r(x+1,67,15,2,48)
  r(x+2,62,12,1,52);r(x+5,70,7,3,48);r(x+6,70,5,2,92)
 }
 b(100,46,18,17,50,48);rows(101,47,16,[52,51,51,51,48]);r(105,54,8,3,48);r(106,54,6,2,92)
 papers(53,105);papers(57,109);papers(169,126);papers(113,85)
 grate(80,131,24,8);grate(181,84,17,6)
 for(let x of [0,228]){
  r(x,66,12,87,48)
  cols(x+1,65,81,[112,114,49,49,49,49,48,114,48,112])
  for(let y of [78,128,143])rows(x,y,12,[112,114,49,48])
 }
 rows(0,149,240,[112,49,114,49,48,112])
 r(0,155,240,5,112)
 emit('passageRed')
 start(28,44,112)
 r(3,2,22,39,48);r(5,4,18,34,67);r(6,6,16,23,68);r(8,8,12,19,92)
 rows(6,25,16,[65,49,114,115])
 r(14,10,7,15,49);r(15,11,5,7,88);r(16,12,3,4,85);r(9,9,4,6,70)
 for(let i=0;i<8;i++)r(5-(i>>2),30+i,18+2*(i>>2),1,115)
 rows(2,39,24,[114,48,49,112])
 emit('passageOpenRed')
 // Outdoor stage. Both locations use the same storm bank, westward sun,
 // and an opening in the fence at x184..215, north of (12,4).
 function sky(){
  start(240,160,116)
  for(let [y,c] of [[8,117],[16,118],[23,119],[34,94]])r(0,y,240,50,c)
  for(let [x,y,u,v,c] of [
   [0,0,49,7,115],[25,0,40,4,115],[40,0,60,2,115],[12,7,74,5,116],
   [59,11,45,2,116],[130,5,84,4,116],[195,4,51,8,116],[163,3,66,4,115],
   [147,1,80,3,115],[114,13,37,3,117],[97,15,33,3,117],[0,15,58,4,117],
   [148,19,44,3,119],[191,16,65,9,117],[183,24,49,4,118],[66,21,53,3,119],
   [81,20,27,2,119],[46,19,21,4,118],[0,26,49,3,118],[29,27,67,1,118]
  ])r(x,y,u,v,c)
  for(let x=-3;x<238;){
   let u=5+pick(12),y=25+pick(12)
   r(x,y,u,32,92);r(x+1,y-2,4,3,92);x+=u
  }
 }
 function wall(x,y,u,v,lit){
  let c=lit?68:114
  r(x,y,u,v,c)
  for(let j=0;j<v;j++){
   for(let i=0;i<u;i++){
    let edge=i%24<1,shade=j<3||j>=v-3
    let col=lit?(edge||shade?67:68):(edge||shade?49:114)
    p(x+i,y+j,col)
   }
  }
  flakes(x+3,y+3,u-7,v-7,Math.floor(u/6),lit?67:49,lit?66:48)
  rows(x,y,u,[48,lit?70:115,lit?67:49,48])
 }
 function fence(x,y,u,v){
  for(let i=0;i<u;i++)for(let j=0;j<v;j++){
   if((i+j)%9===0||(i-j)%9===0)p(x+i,y+j,49)
  }
  for(let xx=x;xx<x+u;xx+=38){
   cols(xx,y-1,v+3,[112,115,48]);l(xx,y,xx-4,y-8,48)
  }
  cols(x+u-3,y-1,v+3,[48,115,112]);l(x+u-3,y,x+u-7,y-8,48)
  rows(x,y,u,[48,114]);rows(x,y+v,u,[49,48])
  for(let k of [4,7])r(x-2,y-k,u-1,1,48)
  for(let i=x+6;i<x+u-8;i+=17)l(i,y-8,i+2,y-6,48)
 }
 function siding(x,y,u,v){
  r(x,y,u,v,75)
  for(let i=0;i<u;i+=4)cols(x+i,y,v,[74,75,76])
  rows(x,y,u,[48,68,74])
  for(let j=y+8;j<y+v-6;j+=17){
   for(let i=x+6;i<x+u-14;i+=20){
    b(i,j,13,8,49,72);r(i+1,j+1,11,3,115);r(i+2,j+4,10,3,114)
    r(i+4,j+1,1,6,72);r(i+8,j+1,1,6,72);r(i,j+8,13,1,76)
   }
  }
 }
 function ivy(x,y,u,height){
  for(let i=0;i<u;i+=3){
   let len=pick(height)+1
   if(i%4)len=Math.floor(len*.48)
   for(let j=0;j<len;j+=2){
    let t=x+i+(j%4===0?-1:1)
    r(x+i,y+j,1,3,48);r(t,y+j,3,2,49);p(t,y+j,51);p(t+1,y+j+2,48)
   }
  }
  for(let j=0;j<u*2;j++){
   let i=x+pick(u),v=y-2+pick(5)
   r(i,v,2,2,v>y?49:50);p(i-1,v,v>y?50:51)
   if(j%4===0)p(i,v-1,52)
  }
 }
 function yard(track){
  for(let y=64;y<160;y++)for(let x=0;x<240;x++){
   let edge=x<13||x>225||y<70||y>=146
   let d=x+Math.floor(.8*(y-64))
   let light=track?(d>153&&d<204||d>218&&d<238||d>249):(d>54&&d<186||d>203&&d<270)
   let seam=y%24===16||(x+(Math.floor((y+8)/24)%2)*27)%54===0
   if(track&&y>130)light=false
   if(!track&&((d>=91&&d<=94)||(d>=103&&d<=108)||(d>=145&&d<=150)||(d>180&&d<204))&&y<106)light=false
   let c=light?(edge?67:69):(edge?49:114)
   p(x,y,seam?(c===114?49:c-1):c)
  }
  for(let i=0;i<118;i++){
   let x=pick(232),y=70+pick(75),c=a[x+y*w]
   if(c===69||c===114){
    let col=c===69?(i%4?68:70):(i%4?49:115)
    r(x,y,1+pick(5),1,col);if(i%5===0)p(x-1,y+1,col)
   }
  }
  for(let [x,y] of [[32,127],[88,116],[117,84],[163,137],[203,108]]){
   let c=a[y*w+x]===114?49:67
   path(c,x,y,x+5,y+2,x+5,y+4,x+8,y+5,x+7,y+8);r(x+7,y+5,5,1,c)
  }
  // North gate sill with two chipped yellow paint marks.
  rows(184,63,32,[48,67,68,75])
  for(let i of [186,209])r(i,65,4,2,62)
  for(let j of [68,72]){
   for(let i=0;i<4;i++){
    r(198-2*i,j+i,4,1,62);r(198+2*i,j+i,4,1,62)
   }
  }
  for(let x of [180,216]){
   cols(x,33,34,[112,115,114,48])
   rows(x-1,32,6,[48,115,48])
   for(let j of [38,53])rows(x-1,j,6,[48,62,75,48])
  }
 }
 // Substation. Two transformer banks occupy x3..5 and x9..10, y4..5.
 sky()
 r(0,13,53,50,92);rows(0,12,53,[114,115,114])
 for(let i=4;i<43;i+=17){b(i,21,13,10,114,49);r(i+1,22,11,2,115);r(i+5,22,1,8,49)}
 r(127,9,43,40,67);r(127,9,32,40,70)
 rows(126,8,46,[65,69,68])
 for(let x=130;x<160;x+=8)for(let y=13;y<37;y+=6){
  r(x,y,5,4,65);r(x,y+1,4,3,115)
 }
 siding(154,18,88,39)
 for(let i=0;i<12;i++)r(153+i,18-i,2,34,75)
 rows(162,5,78,[48,67,75]);r(163,8,77,10,75)
 for(let x=165;x<240;x+=4)cols(x,8,11,[74,75,76])
 wall(0,42,180,23,true);wall(219,42,23,22,true)
 ivy(124,42,40,13)
 for(let x of [63,107,136]){
  for(let j=7;j<60;j+=10){
   l(x,j,x+9,j+10,49);l(x+9,j,x,j+10,49);r(x,j,10,1,49)
  }
  for(let i of [x,x+9])cols(i,6,55,[48,115])
 }
 rows(58,5,94,[48,115,49])
 for(let x=59;x<147;x+=12)path(49,x,7,x+6,13,x+12,7)
 r(58,13,94,1,48)
 for(let [x,y,X,Y,d] of [[0,1,61,9,6],[64,6,140,5,6],[118,8,241,22,8],[118,12,241,25,9],[0,10,64,17,12]])cable(x,y,X,Y,d,48)
 fence(0,37,43,26);fence(96,37,47,26);fence(218,37,22,26)
 yard(false)
 // Glimpse of stairs descending behind the open gate.
 for(let j=0;j<7;j++)rows(184,42+j*3,32,[49,115,114])
 for(let xx of [185,209]){l(xx,32,xx+4,61,48);l(xx+1,33,xx+5,60,115)}
 for(let x of [0,228])pipe(x+3,61,91)
 function transformer(x,u){
  for(let j=0;j<12;j++)r(x-j,94+j,u,1,49)
  r(x-1,92,u+2,5,48)
  // Steel cooling fins and porcelain insulators.
  b(x,61,u,34,67,112);r(x+1,63,u-2,9,69)
  rows(x,69,u,[48,70,68,65,48])
  for(let i=x+2;i<x+u-2;i+=4)cols(i,74,17,[65,69,67,66])
  rows(x,91,u,[48,68,66,48])
  for(let i of [x+7,x+u-8]){
   let side=i<x+u/2?-1:1
   for(let j=0;j<23;j++){
    let k=i+Math.floor(j*.28)*side
    r(k-3,64-j,7,1,48);r(k-2,64-j,5,1,73);p(k-2,64-j,76)
    if(j%3===0){rows(k-4,63-j,9,[48,75,72]);r(k-3,64-j,2,1,77)}
   }
   q(i-6,60,13,7,48);q(i-5,60,11,6,67);rows(i-4,61,9,[70,69,68]);r(i-3,61,3,1,71)
   q(i+6*side-3,38,7,6,48);r(i+6*side-2,39,5,2,74)
   r(i+6*side,33,1,6,48)
  }
  let z=x+(u>>1)
  b(z-6,74,13,14,49,112);b(z-5,75,11,10,62,48)
  path(48,z+1,76,z-2,80,z+1,80,z-1,83)
  p(z-3,86,125);p(z,86,91)
 }
 transformer(48,48);transformer(144,32)
 cable(6,30,50,34,7,48);cable(87,34,145,33,14,48);cable(173,35,232,28,10,48)
 grate(110,118,27,9);papers(38,138)
 rows(0,149,240,[112,115,114,48,112,49,48,112,112,112,112])
 for(let x=8;x<240;x+=32)cols(x,147,12,[112,115,114,49,112])
 emit('substationRed')
 // Rail overlook. Clear floor, gate at (12,3). Add breakable boards
 // inside x184..215,y38..63. Barney stands at (104,36). The handrail
 // is a separate foreground layer drawn at (72,21) after Barney.
 sky()
 // Citadel and its gravity anchors, visible through the rail yard.
 for(let [x,y,X,Y] of [[0,27,36,4],[42,6,114,41],[44,9,89,39]]){
  cable(x,y,X,Y,4,115)
 }
 r(34,0,15,39,115);r(36,0,10,37,82);r(38,0,4,36,49)
 r(32,11,3,18,83);r(47,0,5,23,83);r(49,3,1,20,84)
 r(33,0,1,7,82)
 for(let j=4;j<32;j+=5)p(40,j,85)
 r(32,21,5,3,115);r(44,19,9,3,115)
 for(let i=0;i<7;i++)r(33-i,30+i,16+2*i,1,83)
 // The cooling plant on the far right catches the last sun.
 for(let i of [153,163]){
  let y=i===153?0:9
  r(i,y,6,33,114);r(i,y,4,32,68)
  for(let j=y+2;j<31;j+=10){r(i,j,4,5,99);r(i+4,j,2,5,73)}
  rows(i-1,y,8,[48,74])
 }
 siding(172,11,70,39)
 for(let i=0;i<11;i++)r(162+i,21-i,1,18,74)
 r(171,22,69,3,74)
 // Sheds and narrow windows seen behind the fences.
 for(let [x,y,u] of [[-4,29,47],[49,32,34],[128,26,37],[178,30,63]]){
  r(x,y,u,34,90);r(x+3,y,u-6,35,91)
  for(let i=0;i<8;i++){
   r(x+2*i,y-i,u-4*i,1,50);p(x+2*i,y-i,52)
  }
  r(x,y,u,2,49)
  for(let i=x+4;i<x+u-7;i+=8){
   b(i,y+4,6,9,114,49);r(i+1,y+5,4,2,115);r(i+1,y+8,4,1,49)
  }
 }
 // Telephone service pole, slack wires and porcelain bobbins.
 cols(7,7,58,[48,68,66,65,48])
 for(let j of [12,19]){
  rows(0,j,23,[48,67,48]);l(10,j+6,17,j+2,48)
  for(let i of [2,5,16,20]){r(i,j-4,2,4,48);r(i-1,j-3,4,1,115)}
 }
 cable(18,10,76,2,6,48);cable(19,17,74,6,4,48);cable(123,0,241,19,9,48)
 // The brick portal at the end of the siding leads underneath the tracks.
 wall(0,47,182,18,false);wall(216,44,24,22,true)
 r(180,33,40,32,73)
 for(let j=0;j<8;j++){
  r(180,34+4*j,39,1,72)
  for(let i=0;i<5;i++)r(180+i*9+(j%2)*4,31+4*j,1,3,72)
 }
 rows(177,30,46,[48,68,66,48])
 r(184,36,32,28,48);r(187,38,26,23,112)
 for(let i=0;i<4;i++){
  r(189-i,55+i*2,22+i*2,1,49)
  p(204+i,55+i*2,114)
 }
 rows(193,39,14,[49,51,53])
 fence(0,39,75,24);fence(136,39,47,24);fence(216,37,25,26)
 yard(true)
 // Ivy spills from the catwalk between the expansion joints of the wall.
 wall(68,35,72,30,false)
 rows(65,33,78,[48,115,114,49,112,48])
 for(let x of [69,92,116,137]){
  r(x,39,1,23,49)
  for(let y of [44,55]){r(x+3,y,2,2,49);p(x+3,y,115)}
 }
 rows(67,61,74,[49,48,112,49])
 ivy(68,38,34,23);ivy(97,38,13,9);ivy(108,38,30,20)
 for(let [x,y] of [[78,43],[85,46],[105,39],[123,40],[126,43],[72,44]]){
  p(x,y,61);p(x+1,y+1,75);p(x-1,y+1,52)
 }
 // Reflections broken by gravel. Keep the middle clear for the catch.
 function puddle(x,y,spans){
  spans.forEach(([i,u],j)=>{
   r(x+i,y+j,u,1,49);if(j>0)r(x+i+1,y+j-1,u-1,1,90)
   if(j>1&&j<6)r(x+i+3,y+j-2,u>>1,1,91)
  })
  r(x+4,y+2,5,1,116);r(x+15,y+4,3,1,115);r(x+8,y+6,6,1,91)
  r(x+1,y+4,9,1,114);r(x+10,y+1,4,1,114);r(x+11,y+3,7,1,115)
  r(x+9,y+7,14,1,49);r(x+17,y+6,8,1,90);r(x-2,y+5,5,1,115)
 }
 puddle(28,86,[[5,8],[4,16],[2,19],[0,23],[1,20],[4,14],[6,9],[8,5]])
 puddle(160,121,[[0,8],[3,13],[2,19],[1,24],[1,26],[4,16],[10,6]])
 grate(19,135,20,7);papers(150,91);papers(157,89);papers(191,128)
 // Sleepers and polished rails. The nearest rail glows in one broken band.
 rows(0,146,240,[48,114,49,48,48,112,48,48,49,48,48,112,48,48])
 for(let x=3;x<240;x+=16){
  cols(x,146,14,[48,75,74,74,73,74,73,48])
  for(let j of [147,152,158])r(x+2,j,2,2,48)
  r(x+11,150,3,2,49);p(x+9,155,114);r(x+9,157,3,1,49)
 }
 for(let j of [148,156]){
  rows(0,j,240,[112,115,49,112])
  for(let [x,u] of [[26,35],[64,9],[130,23],[187,51]])r(x,j+1,u,1,117)
 }
 for(let [x,y] of [[3,67],[10,140],[122,68],[135,69],[222,94],[228,98],[64,67],[215,137]]){
  stamp(x,y-6,`
 .a.....a.....
 ..b.a..a.b..a
 ...bb.c.b..b.
 a..bb.bc..b..
 .b.c.bcb.bc.a
 ..c.c.ccccc..
 ..ddccddd....`,{a:52,b:51,c:50,d:49})
 }
 emit('trackRed')
 start(64,16,0)
 rows(0,4,64,[48,115]);rows(0,10,64,[48,114])
 for(let x of [0,16,46,62]){cols(x,4,11,[48,114]);r(x-1,13,4,2,48);p(x,13,115)}
 emit('trackRailRed')
})()
