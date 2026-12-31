// Route Kanal. Each array is painted at native resolution. Feet meet the wall at y=64.
;(()=>{
 let state=12287
 const pick=n=>{state=state*16807%2147483647;return state%n}
 const rows=(x,y,u,cs)=>cs.forEach((c,i)=>r(x,y+i,u,1,c))
 const cols=(x,y,v,cs)=>cs.forEach((c,i)=>r(x+i,y,1,v,c))
 const path=(c,...ps)=>{for(let i=2;i<ps.length;i+=2)l(ps[i-2],ps[i-1],ps[i],ps[i+1],c)}
 function lambda(x,y,c,d){
  stamp(x,y,`
 ....oooooo....
 ..oo......oo..
 .o..###.....o.
 .o....##....o.
 o.....##.....o
 o.....###....o
 o....####....o
 o....##.##...o
 o...##..##...o
 o...##...#...o
 .o.##....###o.
 .o..........o.
 ..oo......oo..
 ....oooooo....`,{'#':c,o:d})
 }
 function pipe(x,y,len,cs=[112,115,114,48,113]){
  cols(x,y,len,cs)
  for(let j=y+2;j<y+len-3;j+=25)rows(x-1,j,7,[cs[4],cs[1],cs[2],cs[0]])
 }
 function drum(x,y,warm=false){
  const [s,t,u,v,z]=warm?[96,97,98,100,102]:[112,113,114,50,91]
  q(x,y,16,20,s);r(x+1,y+2,14,15,t)
  cols(x+2,y+2,16,[u,v,u,u,u,u,u,t,t,t,s,s])
  for(let j of [6,13]){
   rows(x,y+j,16,[u,s]);r(x+2,y+j,8,1,v);r(x+3,y+j,3,1,z)
  }
  o(x+7,y+2,7,2,s);r(x+2,y+1,12,1,u);r(x+4,y+2,8,1,t)
  r(x+2,y+3,12,1,v);r(x+5,y+4,6,1,u);r(x+2,y,6,1,z)
  r(x+2,y+18,10,1,u);r(x+3,y+18,2,1,v)
 }
 function radio(x,y){
  l(x+2,y+1,x-2,y-10,112);p(x-2,y-10,69)
  b(x+3,y-2,9,5,66,112);r(x+4,y-1,7,1,40)
  b(x,y,16,9,50,112);r(x+1,y+1,14,1,91);r(x+1,y+7,14,1,48)
  for(let j=2;j<=6;j+=2)r(x+2,y+j,6,1,112)
  r(x+9,y+2,5,2,112);r(x+10,y+2,3,1,61);p(x+11,y+3,126)
  r(x+10,y+5,2,2,112);r(x+13,y+5,2,2,112);p(x+10,y+5,92);p(x+13,y+5,92)
 }
 function box(x,y,u,v){
  b(x,y,u,v,72,112);r(x+2,y+2,u-4,v-4,44)
  for(let i=x+3;i<x+u-2;i+=4)cols(i,y+2,v-4,[43,67])
  for(let i of [x+1,x+u-2])r(i,y+1,1,v-2,68)
  r(x+1,y+1,u-2,1,69);r(x+1,y+v-2,u-2,1,43)
  l(x+2,y+v-3,x+u-3,y+2,72);l(x+2,y+v-4,x+u-3,y+1,68)
 }
 function ember(x,y){
  stamp(x,y,`
 .............y...
 ......r.....rd...
 ......or....d....
 .....roo.........
 ....roo....r.....
 ....oyo...or.....
 ....oyyo.ror..r..
 .r..royy.oy...o..
 .or..oyyooyy.oo..
 .oo..oyyyoyyroo..
 .oyoooyywyyyooyr.
 .oyyoywwwwwyyyyo.
 ..oyyywwwwwwyyo..
 ...oywwwwwwwyo...`,{r:124,d:100,o:126,y:127,w:95})
 }
 // A burst grate. The bent ends pick up light from the shaft beyond.
 function grille(x,y){
  o(x,y+2,23,23,113);o(x,y,23,23,112);o(x,y,22,22,49)
  o(x,y+1,21,21,114);o(x,y+1,19,19,112);o(x,y,17,17,81)
  o(x,y-2,16,15,82);o(x,y-4,14,12,83);o(x-3,y-8,10,6,84)
  for(let [i,j] of [[0,-20],[14,-14],[20,0],[14,14],[0,20],[-14,14],[-20,0],[-14,-14]]){
   r(x+i-1,y+j-1,3,3,112);r(x+i,y+j-1,1,2,115)
  }
  for(let i of [-14,-9,-4,1,6,11,16]){
   const h=Math.floor(Math.sqrt(18**2-i**2))
   cols(x+i,y-h,2*h,[112,48])
   if(i>=-9&&i<=6){
    let t=i===1?8:6
    for(let j=-t;j<t;j++){
     const c=j<=-2?84:j<=3?83:82
     r(x+i,y+j,2,1,c)
    }
    let a=i<0?-1:1
    path(112,x+i,y-t-2,x+i+2*a,y-t,x+i+4*a,y-t+1)
    path(48,x+i,y+t+2,x+i+2*a,y+t,x+i+4*a,y+t-1)
    r(x+i+4*a,y-t+1,2,1,86);r(x+i+4*a,y+t-1,2,1,85)
   }
  }
  path(112,x-17,y-4,x-12,y-4,x-9,y-7,x-8,y-10)
  path(112,x+17,y-4,x+12,y-4,x+8,y-6,x+6,y-10)
  path(112,x-17,y+6,x-9,y+7,x-6,y+10,x-4,y+15)
  path(112,x+16,y+6,x+8,y+6,x+6,y+3)
  r(x-6,y+17,11,1,115);r(x-4,y+18,7,1,84)
 }
 function mattress(x,y,cover){
  q(x-1,y+2,38,11,113);q(x,y,36,11,112);q(x+1,y+1,34,8,67)
  r(x+2,y+1,32,5,69);r(x+3,y+9,29,1,64)
  for(let i=4;i<34;i+=5)r(x+i,y+7,2,1,65)
  q(x+2,y-2,10,7,66);q(x+2,y-3,10,7,70);r(x+4,y-3,6,1,71)
  r(x+9,y+2,3,1,68);r(x+3,y,2,1,68)
  q(x+13,y,21,10,cover);r(x+14,y,18,6,cover+1)
  r(x+15,y,15,1,cover+2);r(x+15,y+1,2,5,cover+2)
  r(x+15,y+6,2,3,cover+1);r(x+28,y+6,2,3,cover-1)
  path(cover,x+20,y+1,x+24,y+3,x+29,y+3)
 }
 function shelter(){
  start(240,160,48)
  // Cold concrete walls grade into the warm service alcove.
  for(let y=0;y<64;y++)for(let x=0;x<240;x++){
   let d=(x-188)**2+1.35*(y-44)**2
   const i=d<250?5:d<510?4:d<920?3:d<1580?2:d<2300?1:0
   let c=(y>=43?[113,88,40,105,97,98]:[48,88,64,65,43,44])[i]
   if(y===41||y===42)c=[49,64,65,66,44,45][i]
   if(y<=6||y>=59)c=[112,113,88,40,97,98][i]
   p(x,y,c)
  }
  for(let i=0;i<130;i++){
   let x=pick(240),y=pick(59),c=x>=150?64:113
   r(x,y,1+pick(7),1,c);if(i%3===0)r(x+1,y-1,2,1,c)
   if(i%5===0)r(x+1,y+1,1,1+pick(6),c)
  }
  for(let i of [8,38,75,102,148,176,212]){
   r(i,7,1,51,i>148?88:113);r(i+1,7,1,33,i>148?66:49)
  }
  rows(0,0,240,[112,113,48,49,48,113,112])
  for(let x=4;x<240;x+=32){rows(x,0,5,[112,114,48,113,113,112,112]);p(x+1,2,115)}
  pipe(13,0,61);pipe(21,6,54);pipe(76,3,60);pipe(214,1,60,[112,67,65,88,40])
  for(let c of [112,113])cable(-4,0,90,4,c===112?9:11,c)
  cable(145,-2,236,2,8,112);cable(184,5,243,-2,10,112)
  path(113,98,5,94,15,98,17,95,22)
  path(113,153,6,151,11,157,16,155,20,160,28)
  path(112,116,45,110,49,110,53,98,60)
  path(112,107,18,101,14,101,10,94,6)
  path(112,138,41,149,42,152,48,160,51)
  grille(125,29)
  // Salvaged notice wall and the old pumping-station stencil.
  stamp(85,23,`
 ...#####..
 ..######..
 .###......
 ###.......
 ###.......
 ##.#####..
 #####.###.
 ###....##.
 ###....###
 ###....###
 ###....###
 .##....##.
 .########.
 ..######..`,{'#':91})
  r(85,29,6,1,48);r(91,26,1,2,48)
  for(let j=0;j<2;j++)r(85,18+j*2,10,1,91)
  lambda(153,23,61,100);r(154,33,1,6,99);r(162,35,1,3,100)
  for(let [x,y,c] of [[31,29,68],[40,30,51],[36,35,69],[65,33,68],[200,26,69]]){
   r(x+1,y+1,7,9,40);r(x,y,7,9,c)
   r(x+1,y+2,5,1,65);r(x+1,y+4,3,1,65);p(x+3,y,112)
  }
  // Rope, frayed awning and a pair of drying garments.
  for(let x=-4;x<=77;x++){
   let t=(x+4)/81,y=Math.round(10+6*t+19*t*(1-t))
   let d=x<18?9:x<30?10:x<55?8:x<68?6:5
   r(x,y+2,1,d+1,112);r(x,y,1,d,50);r(x,y,1,2,51)
   p(x,y,52);r(x,y+d-2,1,2,49);p(x,y+d,48)
   if([8,19,32,57,64].includes(x))r(x,y+d,1,4,49)
  }
  for(let [x,y] of [[8,14],[17,15],[50,18],[58,18],[73,17]]){
   path(51,x,y+1,x-2,y+4,x-7,y+6);l(x,y+2,x-2,y+6,49)
   p(x,y,112)
  }
  cable(-1,19,76,18,11,112)
  stamp(44,29,`
 .#...#.........
 rrr.rrr........
 rrrrrrr..sssss.
 rrRRRrr..sSSss.
 ..RRR....sSSss.
 ..RRR....sSsSs.
 ..rrr....sS.sS.
 .........ss.ss.`,{'#':44,r:106,R:108,s:50,S:51})
  // Large worn floor slabs, one hard-edged cool shaft and local fire bounce.
  for(let y=64;y<160;y++)for(let x=0;x<240;x++){
   let d=(x-188)**2+1.9*(y-63)**2
   const i=d<500?5:d<1030?4:d<2010?3:d<3000?2:d<4440?1:0
   let j=(y-63)%23,k=(x+(Math.floor((y-63)/23)%2)*23)%47
   let c=[49,89,65,66,44,45][i]
   if(!k||!j)c=[48,88,64,65,66,43][i]
   if(y<67||y>=146)c=[48,88,64,65,66,43][i]
   if(x>115-(y-64)*.6&&x<136-(y-64)*.43&&y<110-(x%4===0?1:0)){
    c=!j||!k?49:(y<88?115:50)
   }
   if(y>135)c=(!k||!j)?113:48
   p(x,y,c)
  }
  for(let i=0;i<134;i++){
   let x=pick(240),y=68+pick(87),c=a[y*w+x]
   if([49,89,65,66,48].includes(c)){
    r(x,y,1+pick(4),1,c===48?113:c===49?48:c-1)
    if(i%4===1){r(x+1,y+1,2,1,c===49?50:c+1);p(x+4,y-1,c)}
   }
  }
  for(let [x,y] of [[34,86],[59,130],[125,113],[193,132],[232,90]]){
   path(48,x-9,y,x-6,y-1,x-2,y+2,x+3,y+2,x+6,y+4)
   r(x+3,y+3,2,1,50)
  }
  // Puddles do not obstruct the player.
  for(let [x,y] of [[100,104],[89,111],[12,119],[224,134],[147,141]]){
   o(x,y,13,3,48);o(x+8,y+1,12,2,48)
   r(x-10,y-2,13,1,50);r(x+2,y+2,10,1,51);r(x-2,y,7,1,115)
   r(x+9,y+1,3,1,84);r(x-15,y+2,3,1,50)
  }
  for(let i=0;i<52;i++){
   let y=40+pick(54),x=127-Math.floor((y-45)*.5)+pick(24)-12
   p(x,y,i%4===0?86:84)
  }
  o(46,65,45,5,113);o(175,65,31,5,64)
  mattress(4,50,50);mattress(36,55,106)
  bag(73,50,49)
  r(40,62,4,5,112);r(41,62,3,4,97);r(41,62,2,1,102)
  r(46,63,4,5,112);r(47,63,3,4,97);r(47,63,2,1,102)
  // Reading lamp suspended from a patched seam.
  r(25,25,1,10,112);q(21,33,9,6,43);r(23,34,5,5,61)
  r(24,35,3,3,63);rows(21,39,9,[72,112])
  for(let j of [32,36,41])p(j===36?19:29,j,61)
  // A radio operator left mid-transmission.
  box(150,53,21,13);radio(152,44)
  r(167,48,4,6,112);r(168,49,3,4,125);r(168,49,3,1,71)
  cable(157,53,173,60,9,112);r(173,60,3,2,72)
  o(188,67,15,2,98);o(188,68,11,1,101)
  drum(181,46,true)
  rows(182,48,14,[126,102,100]);r(184,49,7,1,127)
  for(let j of [53,55,60]){r(184,j,2,1,61);r(188,j,2,1,126);p(192,j,101)}
  ember(180,35)
  for(let i=0;i<16;i++){let x=181+pick(16),y=23+pick(17);p(x,y,i%2?126:61)}
  box(211,47,18,18);box(215,33,16,16);drum(201,47)
  // Framing pipes at the access tunnels, foreground hoses and loose rubble.
  for(let x of [0,229]){
   r(x,0,11,84,112);pipe(x+3,-3,83)
   rows(x,77,11,[49,48,48,113,112,112,112,112])
   r(x,140,11,20,112);pipe(x+3,139,23)
  }
  for(let i=0;i<20;i++){
   let x=i<11?100+pick(39):pick(240),y=i<11?61+pick(7):148+pick(10)
   let s=2+pick(7);q(x,y,s+2,4,113);r(x+1,y,s,2,114);r(x+2,y-1,s-1,2,i%2?50:115)
  }
  path(112,0,147,32,147,39,153,68,153,77,159)
  path(113,0,146,32,146,39,152,68,152,77,158)
  bag(8,144,49);box(25,149,19,15);drum(205,147);box(222,142,20,18)
  rows(0,156,240,[112,48,113,112])
  require('./kanal15')('Shelter',{a,w,h,p,r,l,o,b,q,cable,stamp})
  emit('kkShelter')
 }
 function dock(){
  start(240,160,116)
  // Canal haze. Smoke from the two stacks drifts to screen left.
  r(0,9,240,9,117);r(0,18,240,13,93);r(0,31,240,24,71)
  for(let [x,y,n,c] of [[85,11,22,118],[122,17,13,93],[139,15,24,93],[116,28,36,71],[195,27,58,71],[221,12,24,117],[187,8,13,117]]){
   r(x,y,n,2,c);r(x+6,y-1,n-9,2,c);r(x-4,y+2,n+3,1,c)
  }
  o(206,24,12,12,79);o(206,24,10,10,63)
  r(192,26,9,1,71);r(213,23,17,1,71);r(195,29,28,1,79)
  for(let i=0;i<22;i++){
   const x=pick(240),y=31+pick(7)
   r(x,y,10+pick(21),15,92);r(x+3,y-2,6,4,92)
   if(i%2)r(x+7,y-5,2,5,92)
  }
  for(let [x,y,tone] of [[136,15,90],[154,8,89],[232,17,90]]){
   for(let i=0;i<12;i++){
    let tx=x-i*3,ty=y-Math.round(i*.85)-3
    o(tx,ty,2+Math.floor(i/2),2+Math.floor(i/4),i<7?91:116)
   }
   cols(x-2,y,33,[tone,tone,tone,tone+1,69])
   rows(x-3,y,7,[tone,90]);r(x-3,y+16,7,17,tone);r(x+2,y+16,2,17,69)
   for(let j=3;j<15;j+=6){r(x-2,y+j,4,3,66);r(x+1,y+j,1,3,68)}
  }
  for(let [x,y,u] of [[61,32,33],[95,39,22],[116,35,23],[138,38,23],[163,37,16],[218,32,29]]){
   r(x,y,u,49-y,90)
   for(let i=x;i<x+u;i+=11){
    for(let j=i;j<i+11;j++)r(j,y-Math.floor((j-i)/2),1,5,90)
    r(i+9,y-4,2,3,69);r(i+2,y+2,6,3,89);r(i+6,y+2,1,3,90)
   }
  }
  for(let [x,y] of [[172,18],[181,14],[185,21]]){
   path(65,x-2,y-1,x,y,x+2,y-1)
  }
  // Far bank. A warm opening in the canal leads out to the right.
  rows(0,44,240,[65,69,65,65,64,64,88,88,113])
  for(let i=97;i<240;i+=26){
   cols(i,45,8,[88,65,64,88]);r(i,45,4,1,68)
   if(i<175){r(i+8,47,11,5,48);q(i+7,46,13,9,48);q(i+9,47,9,8,113)}
  }
  r(0,53,240,110,51);r(0,81,240,80,50);r(0,131,240,30,49)
  for(let j=53;j<160;j++){
   let t=Math.floor((j-53)*.085)+pick(5)
   r(206-t,j,2*t+2,1,j<81?53:52)
   r(226+pick(6),j,9+pick(7),1,j<81?50:49)
   if(j%3!==2)r(198-pick(t),j,3+pick(t*3),1,j<81?71:53)
   if(j%4===0)r(201+pick(10),j,4+pick(t),1,j<81?95:70)
  }
  for(let i=0;i<180;i++){
   let x=157+pick(86),y=53+pick(110),col=a[w*y+x]
   if([50,51,52,53].includes(col))r(x,y,pick(7)+1,1,col+(i%3?1:-1))
  }
  // Corrugated maintenance bay on the left.
  r(0,0,77,65,112)
  for(let x=0;x<76;x+=6){
   cols(x,0,59,[97,98,99,99,98,97]);cols(x,34,27,[113,48,49,49,48,113])
   if(x%12===0)r(x+2,14+pick(9),1,7,98)
  }
  rows(0,30,76,[96,101,98,112]);rows(0,56,76,[48,113,112])
  b(14,10,39,18,49,96);r(16,12,35,13,48)
  for(let i=17;i<51;i+=7){
   r(i,12,5,13,50);r(i,13,5,5,51)
   l(i+1,17,i+4,13,52);r(i,18,5,1,113)
  }
  rows(14,27,39,[101,97,96])
  b(49,16,21,22,113,72);r(50,17,19,1,66);lambda(53,20,61,100)
  for(let x of [51,67])for(let y of [18,35])p(x,y,67)
  // Riveted gantry, pulley block and curved lifting hook.
  for(let x of [0,70]){
   cols(x,0,62,[96,75,98,97,98,99,100,102,97,112])
   for(let j=6;j<60;j+=21){
    rows(x-1,j,12,[96,101,99,98,97,96])
    for(let i of [2,8]){p(x+i,j+2,102);p(x+i,j+3,97)}
   }
  }
  for(let i=0;i<6;i++)l(77,35-i,107,5-i,[112,96,99,98,97,102][i])
  rows(0,0,130,[98,97,98,99,99,100,96,112])
  for(let i=2;i<130;i+=13){p(i,4,102);p(i,5,97)}
  cable(73,5,120,4,11,112);cable(61,0,110,1,9,96)
  for(let i of [116,121])r(i,7,1,12,113)
  b(113,5,12,6,98,96);r(114,6,10,1,101)
  q(114,17,10,8,112);q(115,18,8,6,75)
  for(let x of [115,120]){l(x,22,x+2,18,40);l(x+1,22,x+3,18,40)}
  stamp(116,24,`
 ..xx...
 ..sx...
 ..xx...
 ..xx..x
 .xsx..x
 xsx..sx
 xsxxxsx
 .xsssx.
 ..xxx..`,{x:112,s:114})
  // Quayside handrail and workshop hardware.
  rows(78,45,83,[113,69,65,112]);rows(78,53,83,[88,113])
  for(let i of [83,106,131,156]){
   cols(i,44,21,[112,67,68,72,112]);r(i,44,4,1,69)
   rows(i-1,60,7,[68,65,72,112])
  }
  // Deck shadow and pilings.
  for(let y=63;y<160;y++){
   r(157,y,7+pick(4),1,48)
   r(164+pick(4),y,1+pick(4),1,49)
  }
  r(0,63,160,97,72)
  for(let x=0;x<160;x+=10){
   let tone=[67,68,67,68,68,67,67,67,68,67,68,67,68,67,67,68][x/10]
   for(let y=63;y<160;y++){
    for(let i=x;i<x+10;i++){
     let edge=i+(y-64)*.78
     let shadow=edge<66||Math.abs(edge-87)<6||y>151
     let c=shadow?tone-3:tone, dark=shadow?88:c-2
     p(i,y,i===x+9?dark:i===x+8?c+1:c)
     if((x%20===0?93:132)===y)p(i,y,dark)
     if((x%20===0?94:133)===y&&i<x+9)p(i,y,c+1)
     if((i===x+1||i===x+6)&&[x%20===0?91:130,x%20===0?96:135].includes(y))p(i,y,dark)
    }
   }
   for(let i=0;i<10;i++){
    let u=x+1+pick(7),v=66+pick(88),c=a[v*w+u]
    if(c>=65&&c<=68)r(u,v,1,2+pick(4),i%2?c-1:c+1)
   }
  }
  rows(0,62,160,[112,65,66,64])
  cols(155,65,95,[72,68,67,66,72])
  for(let j of [72,133,155]){r(156,j,2,2,64);p(157,j,69)}
  for(let [x,y] of [[0,67],[85,66],[132,65]])o(x,y,21,3,64)
  box(3,44,25,21);box(8,32,18,16)
  // Red tool drawers on casters, radio and open-end wrench.
  for(let i of [30,52])r(i,63,4,4,112)
  b(28,46,30,18,122,112);rows(28,45,30,[112,90,65,112])
  for(let j of [49,54,59]){
   rows(30,j,26,[125,124,123,120]);r(37,j+1,12,1,92);r(37,j+2,12,1,104)
  }
  radio(31,36);r(49,43,6,2,114);r(49,42,3,2,91);p(50,42,112)
  drum(59,47,true);drum(75,44);drum(89,48)
  // Individual turns of the line around two iron bollards.
  for(let y of [63,141]){
   o(148,y+4,9,2,65);q(142,y,13,5,112);cols(145,y-5,7,[112,49,115,114,48,113,112])
   rows(143,y-7,11,[112,116,114,112]);r(144,y-7,7,1,91)
   for(let j=0;j<3;j++)rows(143,y-3+2*j,11,[69,43])
  }
  for(let i=0;i<3;i++){
   o(126,66-i*2,12,4,72);o(126,65-i*2,11,4,44);o(126,65-i*2,10,3,69)
   o(126,64-i*2,7,2,72)
  }
  path(72,136,64,141,66,140,70,123,73,120,75)
  path(69,136,63,141,65,140,69,123,72,120,74)
  // Foreground beams leave the full 16-pixel grid open.
  box(3,142,23,20);box(25,149,19,15);drum(45,146,true)
  rows(0,154,159,[112,67,66,72,113,112])
  for(let i=10;i<155;i+=19){p(i,155,69);p(i,156,112)}
  require('./kanal15')('Dock',{a,w,h,p,r,l,o,b,q,cable,stamp})
  emit('kkDock')
 }
 // Boat frames are layered over a fixed waterline. The propeller is seen
 // obliquely, so the blades foreshorten inside the oval guard.
 function boat(t){
  start(64,56,0)
  let y=t===1?-1:0
  o(31,43,27,5,48);o(51,41,10,3,48)
  for(let [x,j,n] of [[3,48,11],[11,50,9],[26,49,8],[45,48,7],[52,45,5],[55,44,6]]){
   let xx=x+((x+t*2)%5)-2
   r(xx,j+(t===2?1:0),n,1,51);r(xx+2,j+(t===2?1:0),Math.floor(n*.5),1,86)
  }
  // Far float, cockpit keel and pointed nose.
  q(7,27+y,52,10,112);q(8,28+y,50,7,115);r(11,28+y,44,2,117)
  r(38,29+y,12,1,118);r(11,33+y,44,3,48)
  r(14,31+y,41,10,112);r(19,32+y,33,6,114)
  for(let x=21;x<52;x+=4)r(x,33+y,1,5,113)
  for(let i=0;i<=6;i++)l(54+i,30+y,57-i,40+y,i<2?112:49)
  r(57,31+y,4,7,112);r(57,31+y,3,5,115)
  r(56,31+y,4,1,117)
  // Fabric bucket seat with exposed support rails.
  path(112,18,32+y,25,17+y,31,17+y,34,34+y)
  path(115,19,32+y,26,18+y,30,18+y,33,34+y)
  q(26,18+y,11,17,112);q(27,19+y,9,15,97);r(28,20+y,7,3,99)
  r(28,20+y,6,1,101);r(28,24+y,7,1,96);r(29,25+y,6,5,98)
  q(30,31+y,14,6,112);q(31,32+y,12,4,98);r(32,32+y,9,1,100)
  // Steering stem, black handgrips and sunlit cable.
  path(112,51,36+y,48,24+y,44,22+y,43,24+y)
  path(112,52,36+y,49,24+y,45,21+y)
  path(117,51,35+y,48,25+y,45,22+y)
  path(112,52,32+y,54,25+y,48,22+y)
  r(40,21+y,6,3,112);r(41,21+y,4,1,115);p(45,22+y,124)
  // Propeller and its double guard.
  for(let [dx,c] of [[2,113],[0,112]]){
   path(c,12+dx,36+y,9+dx,34+y,6+dx,28+y,5+dx,23+y,5+dx,16+y,6+dx,11+y,8+dx,7+y,10+dx,5+y,13+dx,4+y,16+dx,5+y,19+dx,8+y,21+dx,13+y,22+dx,18+y,22+dx,24+y,20+dx,31+y,17+dx,35+y)
  }
  path(116,8,8+y,11,5+y,14,5+y,16,6+y);r(6,15+y,1,8,115)
  for(let [x,j,dx,dj] of [
    [[12,7,2,1],[18,26,0,2],[9,26,-1,2]],
    [[18,11,1,2],[15,33,-2,0],[7,18,1,-2]],
    [[19,20,0,3],[10,30,-1,-3],[10,10,2,-2]]
   ][t]){
    l(14,20+y,x,j+y,113);l(13,20+y,x+dx,j+dj+y,112)
    l(14,19+y,x+dx,j+dj+y,114);p(x,j+y,116)
  }
  path(113,6,20+y,13,19+y,21,20+y);l(13,6+y,13,34+y,113)
  q(10,16+y,9,8,112);q(11,17+y,7,6,114);r(13,17+y,3,1,117)
  r(15,19+y,6,3,112);r(15,19+y,5,1,115)
  // Fuel feed and a big olive engine block.
  path(112,8,34+y,12,26+y,18,26+y,20,21+y,24,21+y,29,35+y)
  path(100,9,34+y,13,27+y,18,27+y,20,22+y,23,22+y,28,35+y)
  b(12,26+y,15,11,49,112);r(13,27+y,13,2,92)
  r(16,25+y,9,2,112);r(17,25+y,7,1,69)
  for(let i=14;i<=19;i+=2)r(i,29+y,1,5,112)
  r(21,29+y,5,6,72);r(22,29+y,3,5,68);r(22,29+y,3,1,71)
  q(7,31+y,8,6,112);r(8,32+y,5,2,100);r(8,32+y,4,1,101)
  // Safety rail and the near float with welded straps.
  path(112,21,39+y,27,31+y,30,31+y,39,36+y,51,36+y,57,30+y)
  path(116,27,32+y,30,32+y,39,37+y,51,37+y,57,31+y)
  q(4,36+y,54,10,112);q(5,37+y,51,8,114);r(7,38+y,48,5,115)
  r(7,38+y,46,2,117);r(9,38+y,16,1,118);r(39,38+y,11,1,118)
  r(9,42+y,43,1,114);r(10,43+y,41,2,48)
  for(let x of [11,25,46]){
   cols(x,37+y,8,[112,114,113]);r(x+1,38+y,1,2,116)
  }
  q(52,35+y,10,9,112);q(53,36+y,8,7,114);r(54,37+y,6,2,117)
  r(54,37+y,4,1,118);r(54,41+y,5,1,48)
  r(14,44+y,8,1,49);r(30,44+y,7,1,49)
  return a
 }
 // The cutter's top fin, paired vents, vertical red light and spinner
 // read at field scale. Only the moving parts are cycled by the engine.
 const m={'#':112,k:113,d:114,s:115,g:116,a:117,w:118,W:119,
          x:120,q:121,z:122,v:123,r:124,o:125,h:126,y:127,
          b:83,c:84,C:85,L:86}
 function saw(t){
  start(24,20,0)
  stamp(5,1,`
 ...#####......
 ....#agk#.....
 .....#gd####..
 ...###sd#gg##.
 ..#wassgsssdk#
 .#gddkk##kddk#
 .#cC##xro#cbk#
 ..#dk#ryh###k#
 ..#kk#ror#kk#.
 ..###krvq###..
 ...#g##x##b#..
 ...#ss###sd#..
 ....#dk#dk#...
 .....##k##....
 ....##s#s##...
 ...#sk#.#dk#..
 ...###...###..`,m)
  if(t===0){
   stamp(0,9,`.####### ######## #Wwaagsd ..###ddd .....###`,m)
   stamp(15,8,`.....#### ..###gaW# #dsagg### #dk###...`,m)
  }else if(t===1){
   stamp(1,7,`####.... #wa###.. .#gaaa## ...##ssd .....###`,m)
   stamp(14,10,`##dk##... .##sga### ...##agW# .....####`,m)
   r(2,13,4,1,85);r(17,7,4,1,85);p(12,8,119)
  }else{
   stamp(2,11,`...#### ..#ass# .#wa##. ####...`,m)
   stamp(15,6,`...#### ..#aaW# .#gg##. #sd#... ###....`,m)
   r(1,10,4,1,84);r(18,11,5,1,84)
  }
  return a
 }
 function blade(t){
  start(64,56,0)
  const attack=t===3, tense=t===2
  const x=attack?27:tense?38:32, y=attack?30:tense?19:25
  // Lower hinge, opposed prongs and slotted undershell.
  const fork=`
 ..##########..
 .#gsdddddksk#.
 #wsd#######dk#
 #gd#.......#k#
 #sk#.####..#k#
 #dk##gssk###k#
 #kk#sdkdks#kk#
 .#k#dk#kkd#k#.
 ..##dk#kkd##..
 ...#sk##kd#...
 ...#dk##dk#...
 ..#sd#..#dk#..
 ..#gd#..#ds#..
 .#sd#....#kd#.
 #ws#......#ks#
 ###........###`
  stamp(x-7,y+5,fork,m)
  // Stabilizer and sunlit bevel. The fin leans back before the lunge.
  stamp(x-10,y-18,tense?`
 ..............#####
 ...........###sgak#
 .........##asgssk#.
 ........#ggssddk#..
 .......#sdddkdk#...
 ......#ddkk#kk#....
 .....#kk##ddk#.....
 ....#adkkddk#......
 ....#sddddd#.......
 ....#dkkk##........
 ....####...........`:attack?`
 ..........#######..
 .........#sgggsgk#.
 ........#gwagdk##..
 .......#agddk##....
 ......#gssk##......
 .....#gdd##........
 ....#sdd#..........
 ...#dkdd#..........
 ...#kdkk#..........
 ....####...........
 ...................`:`
 .#######...........
 .#waaaag###........
 ..#ggsssgag##......
 ...##dddsssgs#.....
 .....#ksdkkds#.....
 ......#dkk#ds#.....
 ......#sdkkds#.....
 .....#gsddddk#.....
 .....#dkkddkk#.....
 ......#######......
 ...................`,m)
  stamp(x-13,y-11,`
 ........#########.........
 .....###gaaaaassg###......
 ....#wwgddkkkddsssgs##....
 ...#agsd########ddsdkk#...
 ..#gsdk#xqrrrvxx#kddkdk#..
 .#ssdk#xvoryhorvq#kdkkdk#.
 #ggdk#xvoryWWyhrvx#kkkdk#.
 #dkdk#qrhWyyyhhovx#kdkgsk#
 #sCbk#xvoohhyhhrqx#kCCcbk#
 #dcck#xxrroooorvq##kbbbdk#
 #kbdd##xvqrrrvqx##kddkkk#.
 .#dkdk##xqzvvzq##kksggsk#.
 .#kgsdk##xvrrvx##kgsskdk#.
 ..##kdk#xzroorvq#kddkkk#..
 ...###k#qvrhyrvq#k####....
 .....###zvryorqx###.......
 .......#xzvvvzqx#.........
 ........##qzzq##..........
 ..........####............`,m)
  if(tense){
   r(x-4,y-5,7,2,127);r(x-3,y-6,5,3,119);r(x-1,y-3,2,1,119)
   path(124,x-24,y-4,x-12,y-4,x-7,y-3);r(x+4,y-4,15,1,125)
   r(x-17,y-5,4,1,125);p(x+20,y-4,127)
  }
  if(t===1)r(x-2,y-5,4,2,119)
  // Blades and their trails are plotted at four explicit pitches.
  function edge(cx,cy,X,Y){
   for(let [d,c] of [[-2,112],[-1,117],[0,115],[1,114],[2,112]])l(cx,cy+d,X,Y+d,c)
   l(X,Y-1,X+Math.sign(cx-X)*4,Y-1,119)
   l(X,Y-1,X,Y+1,112)
   let midX=Math.round((cx+X)/2),midY=Math.round((cy+Y)/2)
   l(midX,midY,midX+Math.sign(cx-X),midY+1,116)
  }
  if(t===0){
   edge(24,29,3,32);edge(40,28,60,24)
   path(84,14,36,8,35,5,34);path(86,49,20,56,21,59,22)
   r(8,30,5,1,119)
  }else if(t===1){
   edge(24,28,6,24);edge(39,30,57,34)
   path(86,3,29,8,32,14,33,21,33);path(84,45,25,54,26,61,29)
   r(48,31,4,1,119)
  }else if(tense){
   edge(30,25,11,31);edge(45,21,60,15)
   path(84,7,34,14,34,23,32,28,30)
   path(86,43,16,54,11,62,10)
  }else{
   edge(18,37,3,44);edge(35,31,58,19)
   path(85,60,14,63,20,62,25,56,31,45,39,28,46,12,49,2,48)
   path(119,62,22,60,27,54,31,45,37,31,43,16,47,7,47,2,45)
   path(86,62,26,54,33,40,40,27,45,19,46)
   path(84,54,37,47,42,35,47,20,51,11,51)
   path(119,40,40,47,37,51,34)
   r(49,28,6,1,119);r(52,25,1,7,119);p(51,27,119);p(53,29,119)
   path(124,54,8,43,12,32,17,27,20)
   path(125,44,10,36,14,31,17)
  }
  for(let i of [-1,1]){
   stamp(x+(i===1?5:-12),y+1+(attack||tense?-2*i:0),`
 ..####.
 .#agsd#
 #asddk#
 #gk#dk#
 #dkkdk#
 .#sdk#.
 ..###..`,m,i===1)
  }
  return a
 }
 shelter()
 dock()
 emit('kkBoat',Buffer.concat([0,1,2].map(boat)))
 emit('kkSaw',Buffer.concat([0,1,2].map(saw)))
 emit('kkBlade',Buffer.concat([0,1,2,3].map(blade)))
})()
