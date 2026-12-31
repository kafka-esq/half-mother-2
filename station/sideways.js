// Two rooftop radio outposts. Every point is a native LCD pixel.
;(()=>{
 let state=95687
 const pick=n=>{state=state*16807%2147483647;return state%n}
 const strips=(x,y,len,c)=>c.forEach((v,i)=>r(x,y+i,len,1,v))
 const rails=(x,y,len,c)=>c.forEach((v,i)=>r(x+i,y,1,len,v))
 const path=(c,...v)=>{for(let i=2;i<v.length;i+=2)l(v[i-2],v[i-1],v[i],v[i+1],c)}
 const metal={'#':112,k:113,s:114,b:115,h:116,w:118,W:119,i:48,j:49,t:50,T:51,v:52,V:53,
  n:97,m:98,o:99,O:100,g:101,G:102,r:123,R:125,Y:62,a:18,u:19,A:20,U:21}
 function sill(c){
  for(let [x,n] of [[0,108],[132,108]]){
   strips(x,145,n,[113,c+1,c,c,113,112,113,113,113,113,113,113,113,113,113])
   for(let i=x+8;i<x+n-10;i+=21){
    rails(i,150,10,[112,c-1,c-1,113,113]);p(i+2,152,c+1)
   }
  }
  for(let x of [101,131]){
   b(x,143,8,18,c,112);r(x+1,144,6,2,c+1);r(x+1,150,6,2,c-1);p(x+2,148,112)
  }
  for(let y=146;y<161;y+=4)strips(109,y,22,[c+1,c,c-1,113])
  stamp(116,145,`
   ...kkk...
   ...kyk...
   .k.kyk.k.
   kykyyykyk
   .kyyyyyk.
   ..kyyyk..
   ...kyk...
   ....k....
  `,{k:113,y:62})
 }
 function planter(x,y){
  stamp(x,y,`
   .......d....
   .d....ll..d.
   .dl..hl..ld.
   ..hldld.lld.
   dl.ldl.hldld
   .lh.ddld.dh.
   ..lddldldd..
   .##########.
   .#OOggOOOO#.
   ..#nnnnnn#..
   ..#gOOOoo#..
   ..#OOoooO#..
   ...######...
  `,{...metal,d:22,l:23,h:24})
 }
 // The same field transceiver appears in both rooms. The power bay is
 // left open at the workshop. A porcelain cartridge survives in the tower.
 function radio(x,y,donor){
  l(x-9,y-1,x-16,y-18,113);l(x-10,y-1,x-16,y-16,115)
  r(x-17,y-20,3,3,113);p(x-16,y-19,92)
  q(x-12,y-4,39,21,112);q(x-11,y-3,37,18,49)
  strips(x-10,y-3,35,[116,115,114,48])
  for(let j=0;j<5;j++)strips(x-9,y+2+j*2,6,[113,50])
  r(x-11,y+11,37,3,113)
  for(let i of [-10,23])r(x+i,y+1,2,9,114)
  r(x+17,y+1,7,11,114)
  for(let j of [4,9]){
   o(x+20,y+j,2,2,112);r(x+19,y+j-1,3,3,115);p(x+20,y+j-1,119);p(x+21,y+j+1,114)
  }
  b(x,y,16,12,113,112)
  b(x+1,y+1,14,5,donor?49:81,114)
  for(let i=2;i<=12;i+=2)p(x+i,y+4,115)
  r(x+2,y+7,12,4,112)
  r(x+2,y+7,2,3,100);r(x+12,y+7,2,3,100)
  if(donor)strips(x+4,y+7,8,[119,62,75])
  else {r(x+7,y+7,2,3,123);r(x+7,y+7,2,1,125)}
 }
 // A low brick vault. A cone of workshop light falls on a strip of old carpet.
 start(240,160,40)
 for(let y=8;y<61;y+=8)for(let x=-10-(y%16?0:9);x<240;x+=18){
  let shade=pick(4)?49:48
  r(x,y,17,7,shade);r(x,y,17,1,50);r(x+1+pick(9),y+2+pick(4),3,1,shade==49?50:49)
 }
 for(let y=12;y<61;y++){
  for(let x=72;x<167;x++)if(Math.abs(x-119)<(y-8)*.69+3){
   let c=a[y*240+x]
   p(x,y,c===40?57:c===50?75:c===49?43:14)
  }
 }
 strips(0,58,240,[113,115,114,113,48,112])
 // Planks have a shallow warm pool that dies off towards the corners.
 for(let y=64;y<160;y++)for(let x=0;x<240;x++){
  const u=(y-64)%10,j=Math.floor((y-64)/10)
  const d=(x-119)*(x-119)+(y-71)*(y-71)*2
  const k=(x+39*j+21)%86
  const lit=d<2950?3:d<5100?2:d<7400?1:0
  const tone=[41,65,66,43,67,44,68]
  let s=(u==0||!k)?0:u==1?3:1+((Math.floor((x+39*j+21)/86)+j)%3==0?0:1)
  if(y<68||x<21||x>=216)s=0
  p(x,y,tone[lit+s])
 }
 for(let i=0;i<72;i++){
  let x=16+pick(203),y=66+pick(8)+10*pick(8)
  r(x,y,2+pick(6),1,a[y*240+x]==65?41:65)
 }
 // Dark woven runner. Frayed flax fringe and flattened centre.
 r(85,73,70,67,41)
 for(let i=86;i<154;i+=2){
  r(i,70+pick(3),1,4,69);r(i,138,1,1+pick(4),68)
 }
 for(let i=0;i<6;i++)r(86+i,73+i,68-2*i,65-2*i,[48,50,66,51,49,50][i])
 for(let x of [89,149])for(let y=78;y<135;y+=8)stamp(x-1,y,'..g.. .gkg. ..g..',{g:68,k:49})
 for(let i=0;i<2;i++)for(let y=0;y<=10;y++){
  let u=2*y
  for(let d of [-1,1]){
   r(119-u,83+44*i+d*(10-y),u*2+1,1,49)
   r(118-u,83+44*i+d*(10-y),3,1,51);r(118+u,83+44*i+d*(10-y),3,1,51)
  }
 }
 for(let y of [89,104,119])for(let d of [-1,1])for(let j=0;j<5;j++){
  let u=9-2*j
  r(120-u,y+d*j,2*u,1,j==4?68:51)
  if(j<3)r(124-u,y+d*j,2*u-8,1,50)
 }
 // Iron side beams and return pipes, then a pair of door jambs.
 for(let x of [0,225]){
  rails(x,5,143,[112,113,114,114,49,113,112,113,49,49,50,49,48,113,112])
  for(let y of [21,52,89,126])strips(x,y,15,[112,115,114,113,112])
  for(let y of [21,52,89,126])p(x+3,y+2,116)
 }
 sill(66)
 // Locker. Bent door, punched vents, brass handle and two generations of labels.
 b(21,15,31,49,97,112);r(23,17,27,40,73)
 for(let x of [23,37]){
  b(x,18,13,42,58,97);r(x+1,19,1,34,108);r(x+2,19,10,1,109)
  for(let j of [21,23,25,50,52,54])strips(x+3,j,7,[97,108])
  r(x+3,30,7,4,45);r(x+4,31,4,1,67)
  r(x+9,38,2,6,97);r(x+9,38,1,4,70)
 }
 path(97,38,19,37,45,37,56);r(27,44,4,2,74);p(30,43,59)
 // Pinned circuit diagram and a small shelf of carefully saved parts.
 b(55,17,26,23,43,112);r(57,18,22,20,69)
 path(66,59,25,64,25,64,30,72,30,72,27,77,27)
 for(let j of [21,23,35])r(61,j,8+pick(7),1,67)
 p(59,19,58);p(76,20,58);r(69,31,5,2,115)
 b(54,53,28,10,14,112);r(55,54,26,1,67)
 for(let x of [55,64,73]){
  b(x,47,8,6,50,113);r(x+2,48,4,1,116);r(x+2,50,4,1,93)
  r(x+2,56,5,2,41)
 }
 planter(65,35)
 // Bench, drawers, oil rag and trailing mains lead.
 b(84,40,77,24,14,112)
 r(104,48,37,15,97);r(106,48,33,15,40)
 for(let x of [86,142])for(let j=0;j<3;j++){
  b(x,46+5*j,17,6,74,97);r(x+1,47+5*j,15,1,75)
  r(x+6,48+5*j,5,1,97);r(x+6,49+5*j,5,1,45)
 }
 strips(83,40,79,[97,75,76,45,103,14,97])
 for(let x of [88,105,123,125,131,151])r(x,44,2,1,75)
 stamp(147,41,'...sss... .ssssbhh. ssbhbhhhs ...bbhh.. ...bsbhh. ....sbhs. ....sbs.. ....ss... ',metal)
 cable(114,44,128,50,9,113);cable(127,48,133,44,5,112)
 r(111,55,17,7,49);r(111,55,17,1,51);r(116,57,7,2,113)
 // Coffee and the tools waiting just where the repairer left them.
 stamp(90,34,'kkkkkk.. khhhhk.. khTTTkki khTTTksk khTTTkk. khTTTk.. .kkkk... ',metal)
 for(let x of [84,89,94]){
  r(x,20,1,10,113);r(x-1,18,3,5,115);p(x,18,49);r(x-1,28,3,2,114)
 }
 radio(112,28,false)
 // Wall mounted parts bins and a coil of bell wire.
 for(let y of [22,34,46]){
  for(let j=0;j<4;j++){
   let x=173+j*10
   b(x,y-7,10,8,[66,49,42,14][(j+y/2)%4],113)
   r(x+1,y-6,8,1,67);r(x+3,y-4,4,2,j==0?68:92)
  }
  strips(171,y+1,44,[113,66,41,113])
 }
 for(let x of [171,213])rails(x,14,49,[112,115,114])
 cable(146,13,174,14,10,112);cable(149,14,176,14,13,97)
 for(let j of [0,2,4]){o(206,53+j,6,4,112);o(206,53+j,5,3,74);o(206,53+j,4,2,49)}
 planter(181,51)
 // Distinct silhouette of the enamel factory pendant against the pipes.
 strips(0,0,240,[112,113,115,114,114,113,113,112,48,112])
 for(let x of [14,41,77,148,191,218])rails(x,0,10,[112,115,114,113,112])
 cable(42,8,111,8,5,112);cable(127,6,212,5,6,113)
 rails(118,0,12,[112,115,113,112])
 stamp(104,6,`
  ............kkkkkkkk............
  ...........ksbhhbbssk...........
  ...........kbsbbbbssk...........
  ........kkkkkkkkkkkkkkkk........
  ......kkbbbbbbbbbbbbbbbbkk......
  ....kkbhhhhbbbbbbbbbbbbbsskk....
  ..kkbbhbbbbbbbbbbbbbbbbbbbsskk..
  .kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.
  .kssstggGYYYYYYYYYYYYYYGggtsssk.
  .....koogGYYYYWWWWYYYYGgook.....
  .........ggGYYYYYYYYGgg.........
  .............gGGGGg.............
 `,metal)
 // A resident tabby has claimed the most useful drawer.
 o(64,109,20,4,41)
 b(47,96,34,15,58,112);r(49,98,30,3,73);r(49,101,30,2,108)
 for(let x of [49,76])rails(x,98,12,[97,115,113])
 for(let x of [57,67])b(x,102,5,4,92,97)
 stamp(51,85,`
  ..................nnnnn......
  .n......n......nnnGGGGGnn....
  .on....onn...nnGGgogogoGgn...
  .oGnnnnGon.nnGgggogogoogGgn..
  .nGGgogGGnnGgggggogogggggggn.
  nGGggoggGGngggggggoggggggggn.
  nGggggggggnggggggggggggggggn.
  nGknGgGknGnGGGGGGGGggooogggn.
  nGwWwwwWGGGGGGWGGGGGggggggon.
  .ngwwgwwwGGGGWWGGGGGGggggoon.
  ..nnwwwwGGGGGGGGGGGggggoogn..
  ..nGGGnnnWWWWnnnnnnnnnnnnn...
  ...nnn...nnnn................
 `,metal)
 // Reel. The tail trails under the front edge of the desk.
 path(41,172,118,151,116,147,113,149,108,155,106,161,109,165,108,166,104,157,92,157,70,154,63)
 o(176,125,19,4,41)
 for(let j of [0,1]){
  o(176,120-j,15,6,j?43:112)
  o(176,120-j,10,4,14)
 }
 r(165,104,23,14,97)
 for(let j=0;j<5;j++){
  o(176,117-2*j,11,4,97);o(176,116-2*j,11,4,74)
 }
 o(176,105,15,7,112);o(176,103,15,7,97);o(176,103,14,6,44)
 for(let y of [100,104,107])r(165,y,22,1,43)
 o(176,103,5,3,14);o(176,103,3,2,40);r(173,105,7,1,45)
 for(let x of [165,186]){p(x,102,40);p(x,103,69)}
 require('./kanal15')('Workshop',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkWorkshop')
 start(16,12,112)
 stamp(0,0,`
  ################
  #ssssssssssssss#
  #siiiiiUiiiiiis#
  #siiiiAtAiiUiis#
  #sAUAAuiAUuuAAs#
  #ssssssssssssss#
  #kkkkkkkkkkkkkk#
  #kooWWWWWWWWook#
  #kOgAAAAAAAAgOk#
  #kooaaaaaaaaook#
  #kkkkkkkkkkkkkk#
  ################
 `,metal)
 emit('kkBroadcast')
 // The tower overlooks the same canal, seen through the missing panes.
 start(240,160,115)
 for(let y=0;y<54;y++)r(0,y,240,1,y<11?116:y<19?117:y<27?118:y<34?94:71)
 o(107,23,13,13,47);o(107,23,11,11,119)
 for(let [x,y,n] of [[24,11,18],[35,13,39],[47,9,12],[83,17,20],[89,18,17],[112,25,28],[147,16,12],[143,18,30],[181,9,23],[204,18,12]]){
  r(x,y,n,1,71);r(x+2,y-1,n-4,1,94)
 }
 // Distant roofs are lower contrast than the abandoned docks.
 for(let x=0;x<240;x+=8+pick(5)){
  let y=26+pick(12)
  r(x,y,12,16,91);r(x+5,y-3,2,3,91);r(x+1,y,3,16,92)
  if(x%2)r(x+6,y+2,2,6,92)
 }
 for(let x=0;x<240;x+=24){
  let y=34+pick(4)
  r(x,y,26,12,115);r(x+2,y-3,7,3,115)
  for(let j=0;j<3;j++)r(x+3+7*j,y+2,4,4,116)
 }
 for(let x of [31,52,153,160,214]){
  let y=10+pick(11)
  r(x,y,4,45-y,115);r(x,y,1,28,91)
  r(x-1,y-1,6,2,114);r(x-1,y+4,6,1,90)
  for(let i=0;i<5;i++)r(x+i*4-2,y-3-i*2,7+i,2,116)
 }
 // One distinctive, stepped Citadel and a gantry crane.
 rails(74,-1,45,[115,114,114,114,115,49,49,50,49,49,50,115])
 r(74,16,2,6,116);r(85,12,1,9,114)
 for(let i=0;i<5;i++){
  r(73-i,21+4*i,14+i*2,4,114)
  r(74-i,21+4*i,8,3,115);r(77-i,21+4*i,3,2,114)
 }
 rails(130,16,25,[114,49,115,114])
 r(129,13,8,5,114);r(133,14,3,2,116);r(120,16,26,2,114)
 path(115,121,15,133,8,144,15);r(132,7,2,7,114);r(143,18,1,8,115)
 // West bank.
 for(let x of [3,29,175,196,228]){
  r(x,30,25,20,114);r(x,30,6,20,90);r(x-1,29,26,1,114)
  for(let y of [32,38])for(let i=0;i<3;i++){
   r(x+8+5*i,y,3,4,116);r(x+8+5*i,y+1,3,1,114)
  }
 }
 strips(0,42,240,[114,114,115,116,115,115,116,116,116,115])
 r(100,43,15,10,71)
 for(let j=0;j<19;j++)r(93+pick(22),43+pick(8),2+pick(7),1,pick(2)?47:116)
 for(let x of [17,96,160,202]){
  r(x,34,2,17,114);r(x-2,36,6,1,114)
 }
 for(let [x,y] of [[50,31],[96,37],[150,31],[210,29]])stamp(x,y,'b.b.b .b.b.',{b:114})
 cable(17,35,96,35,5,114);cable(96,36,160,35,3,114);cable(160,35,202,36,4,114)
 // Tinted glass remnants, diagonal chips and brief hard white reflections.
 for(let x of [20,55,89,124,159,194]){
  let j=pick(2)
  for(let y=2;y<45;y++){
   let len=Math.max(0,14-Math.floor(y/2))
   if(x==89||x==124)len=Math.max(0,len-7)
   if(j||y<10)r(x,y,len,1,116)
   if(j&&len>0)p(x+len,y,118)
  }
  for(let [u,n] of [[3,4],[9,1],[18,3],[24,6],[28,13]])for(let y=0;y<n;y++){
   let k=Math.floor(y/2)
   r(x+u+k,49-y,Math.min(32-u-k,n-y),1,115)
   p(x+u+k,49-y,118)
  }
 }
 for(let x of [17,52,87,122,157,192,227]){
  rails(x,2,50,[113,114,113,115])
  if(x!=87&&x!=122)r(x+1,21,34,2,114)
 }
 // Leave the open vista uninterrupted behind the broken central mullion.
 r(88,21,4,2,114);r(120,21,3,3,114);r(123,21,8,2,114)
 path(113,50,22,46,25,47,28,42,30);path(113,199,21,203,18,201,13,206,8)
 strips(0,0,240,[112,113,114,113])
 strips(0,50,240,[112,115,114,113,49,114,114,114,114,113,115,114,113,112])
 for(let x=18;x<216;x+=17)r(x,56,8,2,113)
 // Raking shafts from the broken windows leave a hard edge on the floor.
 for(let y=64;y<160;y++)for(let x=0;x<240;x++){
  let d=x+Math.floor((y-64)*.67)
  const beam=d>=52&&d<87||d>=90&&d<123||d>=126&&d<157||d>=193&&d<226
  const rim=y==64||x<20||x>220
  let col=beam&&!rim?[89,90,91,92]:[113,114,89,115]
  let seam=(x+1)%39===0||(y-64)%21===0
  p(x,y,col[seam?0:(x+1)%39===1||(y-64)%21===1?2:1])
 }
 for(let i=0;i<76;i++){
  let x=19+pick(203),y=66+pick(78)
  let lit=a[y*240+x]==90
  r(x,y,2+pick(3),1,lit?89:49)
 }
 for(let [x,y] of [[27,74],[89,70],[95,85],[125,105],[181,73],[194,87],[54,135]]){
  stamp(x,y,'.hh... hhb... b...b. ...hw.',metal)
 }
 for(let x of [0,225]){
  rails(x,2,144,[112,113,113,114,112,113,114,115,114,114,113,112,113,114,112])
  for(let y of [24,54,90,128])strips(x,y,16,[112,114,115,113,112])
 }
 // Transceiver perched on the windowsill, stack of signal sheets.
 b(143,45,52,19,114,112);strips(144,46,50,[116,115,49,113])
 for(let x of [145,182])b(x,51,11,11,49,113)
 for(let x=158;x<181;x+=3)r(x,53,1,7,113)
 radio(160,32,true)
 for(let i=0;i<3;i++)strips(145+i,46-2*i,12,[70,66])
 cable(178,48,195,51,8,112)
 // Two gulls on the sill, a lined wing and an ochre beak.
 for(let [x,y,flip] of [[29,38,false],[61,41,true]]){
  stamp(x,y,`
   ........kkk...
   .......kWWwk..
   .......kW#WgG.
   .......kwwwk..
   ..kkkkkhwwhk..
   .ksssshhwhhk..
   kkbbbhwwwhk...
   kkkhhwwhhk....
   ...kkkkkk.....
   .....o.o......
   ....oo.oo.....
  `,metal,flip)
 }
 // Retired point lever and partly erased lamp numbers.
 o(80,111,21,4,113)
 b(64,94,32,18,49,112);strips(65,95,30,[115,114,114,114,113,48])
 for(let x of [68,78,88]){
  b(x,94,4,6,113,112)
  let dx=x==78?3:-2,y=x==78?82:87
  l(x+1,96,x+1+dx,y,112);l(x+2,96,x+2+dx,y,116)
  o(x+1+dx,y,3,3,112);o(x+1+dx,y,2,2,x==78?99:114);r(x+dx,y-1,2,1,x==78?101:116)
  b(x-1,103,7,5,91,113);r(x,104,3,1,66)
 }
 // A weed in a bucket is the only green left inside the tower.
 o(200,127,10,3,113);b(193,115,14,13,114,112)
 strips(194,116,12,[116,115,114,114,113]);strips(194,125,12,[115,114])
 stamp(190,99,`
  ......T..........l..
  ..l..Td..h......dl..
  ..dl..d..lh..d.dl...
  ..Tld.d..hl.dddl...T
  ...Tl.d..hl.Tdl..TTd
  ....dl.d.llddl..Tdd.
  .ddd.dl.dltld..Tdd..
  .lllddll.ddld.ddd...
  ...llddll.ddldd.lll.
  .....ddlldddddlll...
  .llddddlddddlddddd..
  ...lllldddlldlll....
  .....d.lddll.ddll...
  ....d.dldlddd...d...
  ...d...ddddd.d......
  ........ddd...d.....
 `,{T:52,d:22,l:23,h:24,t:50})
 sill(115)
 require('./kanal15')('Nest',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkNest')
 start(16,12,112)
 b(0,0,16,12,113,112);b(1,1,14,5,49,114)
 for(let i=2;i<=12;i+=2)p(i,4,115)
 r(2,7,12,4,112);r(2,7,2,3,100);r(12,7,2,3,100)
 emit('kkStripped')
 const boxes=[]
 for(let open=0;open<2;open++){
  start(16,16,0)
  stamp(0,0,open?`
    .##############.
    #TvvvvvvvvvvvvT#
    #ikkkkkkkkkkkki#
    #ikkkkkkkkkkkki#
    #ikkkkkkkkkkkki#
    ################
    #tt#k#kk##kk#tt#
    #Ti##########iT#
  `:`
    ................
    ................
    ................
    .##############.
    #ThhTvvvvvvThhT#
    #TggggggggggggT#
    #TTiiTTTTTTiiTT#
    #ii##iiiiiikkki#
  `,metal)
  stamp(0,8,`
   ################
   #TiTvvWWWWvvTiT#
   #TiaaTiYYiTaaiT#
   #TiaTYYYYYYTaiT#
   #TiaaTiYYiTaaiT#
   #TittTggggTttiT#
   #kskkkkkkkkkksk#
   .##############.
  `,metal)
  boxes.push(a)
 }
 emit('kkCache',Buffer.concat(boxes))
 start(12,12,0)
 stamp(0,0,`
  .......####.
  ......#GWWG#
  .....#GWGog#
  ....#wWGooG#
  ...#wWhTk##.
  ..#wWhTk#...
  .##WhTk#....
  #GWGok#.....
  #WGgo#......
  #Goo#.......
  .###........
  ............
 `,metal)
 emit('kkFuse')
 // The lock control is mounted in the wall between the two discharge pipes.
 start(240,160,48)
 for(let y=0;y<160;y++)for(let x=0;x<240;x++){
  if(y>56)p(x,y,17)
  else{
   let j=(x+Math.floor(y/6)*11)%22
   p(x,y,j&&y%6?y%6==1?67:65:64)
  }
 }
 for(let i=0;i<168;i++){
  let x=pick(240),y=60+pick(100)
  r(x,y,2+pick(8),1,pick(3)?18:19)
  if(x>20&&x<221&&y>140)r(x,y,3,1,49)
 }
 // Steel-beamed retaining wall, old basalt foundation and runnels.
 strips(0,0,240,[112,114,115,114,113,112,113,64])
 strips(0,50,240,[113,114,49,49,48,48,113,112,49,18,17])
 for(let x of [1,73,157,229]){
  rails(x,1,59,[112,90,115,114,114,49,113,113,112])
  for(let y of [8,47]){b(x-2,y,13,6,114,112);r(x-1,y+1,11,1,115);p(x+1,y+3,116);p(x+7,y+3,116)}
 }
 for(let x of [40,198]){
  for(let [k,c] of [[25,113],[24,68],[22,67],[19,64],[18,113],[17,114],[15,112]]){
   o(x,38,k,k,c)
   r(x-k,38,k*2+1,18,c)
  }
  for(let j=-2;j<3;j++){
   let a=x+j*6
   rails(a,24+Math.abs(2*j),28,[113,115,114])
   p(a+1,41,51)
  }
  strips(x-14,40,30,[113,115,114,113])
  // Damp rings, brick seams and moss.
  for(let i of [-1,1]){
   path(64,x+6*i,13,x+5*i,18)
   path(64,x+19*i,22,x+14*i,25)
   for(let y of [35,45,53])r(i<0?x-24:x+19,y,6,1,64)
  }
  for(let j=-13;j<13;j+=4){
   let y=46+pick(7),d=pick(2)?18:51
   r(x+j,y,5,60-y,d)
   r(x+j+1,y+1,1,59-y,19);r(x+j,56,2,4,20)
  }
  for(let i=0;i<10;i++)r(x-15+pick(24),57+pick(5),3+pick(6),1,pick(3)?20:86)
 }
 for(let x of [11,64,145,193,223]){
  for(let i=0;i<8;i++){
   let tx=x-7+i*2,d=2+pick(5)
   r(tx,2,1,d*3,22)
   for(let j=0;j<d;j++){r(tx-1,1+3*j,3,2,22);r(tx-1,1+3*j,2,1,j<2?24:23)}
  }
 }
 // Route stencil, conduit, striped enamel backplate and red breaker.
 for(let x of [86,146]){
  rails(x,0,58,[113,58,100,75,74,97,113])
  for(let y of [15,38])strips(x-2,y,11,[113,115,114,113])
 }
 cable(86,25,109,31,6,113);cable(127,28,147,22,6,113)
 b(97,8,46,50,48,112);b(100,10,40,46,114,113)
 stamp(113,13,`
  ...wwwwww...
  .wwwwwwwww..
  .ww.....ww..
  .......ww...
  ......ww....
  .....www....
  .....ww.....
  ....ww......
  ....ww......
 `,metal)
 b(102,25,36,28,61,112)
 for(let y=26;y<=51;y++)for(let x=103;x<=136;x++)if(((x+y)&7)<4)p(x,y,113)
 b(107,28,26,23,115,112)
 for(let x of [109,130])for(let y of [30,48])p(x,y,113)
 const breaker=(on)=>{
  b(0,0,16,16,113,112);b(2,1,12,5,on?19:123,112)
  strips(3,2,10,on?[86,20,19]:[126,125,124])
  rails(4,6,9,[112,115,114,112,112,114,115,112])
  let y=on?6:10
  b(2,y,12,5,on?18:123,112);strips(3,y+1,10,on?[21,19,18]:[126,125,123])
 }
 // Render into a local tile and copy both states without mutating the screen.
 const bg=a
 let active
 for(let k=0;k<2;k++){
  start(16,16,0);breaker(k)
  if(k)active=a
  else for(let j=0;j<16;j++)a.copy(bg,(32+j)*240+112,j*16,j*16+16)
 }
 a=bg;w=240;h=160
 // Timber landing. Sloping window shadows soften the plank rhythm.
 for(let y=64;y<145;y++)for(let x=14;x<226;x++){
  const j=Math.floor((y-64)/9),v=(y-64)%9,u=(x+31*j)%74
  const lit=(x+Math.floor(y*.72))%85>22
  const tonal=lit?[41,43,67,68,69]:[113,64,65,66,67]
  let i=!v||u===0?0:v===1?4:v===8?1:2+((j+Math.floor((x+31*j)/74))%2)
  if(x<19||x>=221)i=Math.max(0,i-1)
  p(x,y,tonal[i])
 }
 for(let i=0;i<80;i++){
  let x=17+pick(200),y=67+pick(5)+9*pick(9)
  r(x,y,2+pick(6),1,a[y*240+x]==67?43:65)
 }
 strips(14,144,212,[113,64,41,41,113,112])
 for(let x of [18,56,95,145,184,222]){
  for(let y of [64,142]){
   r(x-4,y,9,10,112);r(x-3,y,7,9,97);r(x-2,y,3,9,43)
   o(x,y,5,3,112);o(x,y,4,2,67);r(x-2,y,4,1,43)
  }
 }
 // Small bollards, a crate for spare parts and a coil of rope.
 o(64,94,18,4,41)
 b(48,74,30,20,14,112)
 strips(49,75,28,[69,67,44,43,40,44])
 for(let x=51;x<75;x+=6){r(x,81,5,11,43);r(x,81,1,11,44)}
 for(let x of [51,70]){rails(x,75,18,[113,115,114,113]);p(x+1,83,116);p(x+1,90,116)}
 b(58,83,10,6,69,41);r(60,85,4,1,67);r(60,87,6,1,67)
 o(176,126,19,4,41)
 for(let y of [121,118,115,112]){
  o(174,y,14,5,97);o(174,y-1,14,5,75);o(174,y-2,12,4,45);o(174,y-2,9,3,14)
 }
 o(174,109,8,3,41)
 path(97,185,113,200,119,201,127,197,131,192,131,187,135,179,146)
 path(45,185,112,200,118,201,126,197,130,192,130,187,134,179,145)
 // Bow of the moored airboat and a point to board from.
 stamp(116,132,'...nnn... ...nYn... .n.nYn.n. nYnYYYnYn .nYYYYYn. ..nYYYn.. ...nYn... ....n....',metal)
 o(120,159,31,5,113)
 for(let x of [98,134]){
  q(x,153,9,9,112);r(x+1,154,7,6,114);r(x+2,154,4,6,116)
 }
 q(104,151,33,13,112);q(105,152,31,11,114)
 strips(108,153,24,[116,115,114,113,113,114,113])
 for(let x of [109,125])r(x,154,6,3,100)
 for(let x of [101,132]){r(x,156,6,2,49);r(x,156,6,1,116)}
 require('./kanal15')('LockHouse',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkLockHouse')
 emit('kkBreaker',active)
})()
