// Rail crossing and boxcar. Actors use (16*x+8,16*y+15), x1..13/y4..8.
// Set the train's left edge to 112, repeat every 96 pixels. The signal head
// fits at (98,47). The boxcar's recharge set is directly above (7,4).
;(()=>{
 let salt=27123
 function pick(n){salt=salt*16807%2147483647;return salt%n}
 function rows(x,y,d,colors){colors.forEach((c,i)=>r(x,y+i,d,1,c))}
 function cols(x,y,d,colors){colors.forEach((c,i)=>r(x+i,y,1,d,c))}
 function path(c,...xy){for(let i=2;i<xy.length;i+=2)l(xy[i-2],xy[i-1],xy[i],xy[i+1],c)}
 function chevron(x,y,c){
  stamp(x,y,`
  ....XX...
  .....XX..
  ......XX.
  XXXXXXXXX
  ......XX.
  .....XX..
  ....XX...
  `,{X:c})
 }
 function grass(x,y,dark=false,flip=false){
  stamp(x-5,y-7,`
  .......d....
  ..d...d....d
  ...h..d...d.
  ...hdod..d..
  .do.do.oh...
  ..hddohd...d
  o..doddoodd.
  .oooooodoo..
  `,dark?{d:22,h:23,o:48}:{d:23,h:24,o:22},flip)
 }
 function weeds(x,y,n,dark=false){
  for(let j=0;j<n;j++)grass(x+j*6,y+pick(3)-1,dark,!!pick(2))
 }
 // Above the cut: cloud banks and rooftops, trolley wires and climbing ivy.
 start(240,160,117)
 rows(0,0,240,[116,116,116,116,116,116,117,117,117,117,118,118,118,118,118])
 r(0,15,240,45,94)
 for(let [x,y,u,v,c] of [[0,1,28,9,115],[0,8,44,3,116],[18,3,27,3,116],[48,4,23,4,117],
  [70,0,45,8,115],[79,7,27,3,116],[15,12,53,2,119],[25,14,29,3,119],[150,9,49,4,117],
  [157,4,18,8,116],[180,1,54,2,117],[197,7,59,2,118],[157,13,30,4,118]])r(x,y,u,v,c)
 for(let i=0;i<16;i++){
  let x=pick(235),y=17+pick(8)
  r(x,y,6+pick(16),14,92);r(x+4,y-2,2,4,92)
 }
 for(let [x,y,d] of [[-1,12,13],[19,20,14],[66,15,12],[79,10,16],[166,17,16],[183,14,11],[195,18,21],[221,11,15]]){
  r(x,y,d,24,116);r(x,y,d-4,24,93);r(x+1,y-1,d-6,1,91);r(x+2,y-2,3,2,91)
  for(let j=y+2;j<32;j+=4){r(x+2,j,d-7,2,91);r(x+4,j,1,2,93);r(x+d-3,j,2,2,115)}
  r(x,y,1,20,118)
 }
 cable(15,26,43,1,4,90);cable(53,-2,78,27,4,90)
 cols(42,0,30,[116,83,115,82,82,49,49,49,49,49,82,83,115,115])
 r(54,0,3,12,83);r(55,10,2,4,115);r(42,15,2,6,84)
 for(let y=0;y<23;y+=5)p(49,y+1,84)
 for(let i=0;i<5;i++)r(44-i,18+i*2,11+i*2,2,83)
 r(39,24,21,10,115)
 // Old elevator house in the distance. Boxy chimney and a chipped fascia.
 r(196,11,50,30,66);r(197,12,43,17,69)
 for(let x=199;x<240;x+=6)rows(x,15,4,[65,89,89,90,90,69])
 rows(194,9,48,[89,68,65]);cols(221,-2,12,[65,68,67,67,65,65,65]);r(220,3,9,1,89)
 for(let [x,y] of [[10,3],[95,12],[181,7],[225,1]]){
  cols(x,y,30,[114,89,114]);r(x-5,y,13,2,114)
  for(let i of [-4,5]){r(x+i,y-2,2,2,114);p(x+i,y-1,115)}
 }
 for(let [x,y,X,Y,d,c] of [[-15,0,6,1,1,113],[6,1,91,10,7,114],[15,1,100,10,4,114],[15,2,91,13,9,89],
  [158,1,177,5,2,114],[186,5,221,-1,6,114],[186,6,221,0,7,89],[230,0,245,-3,3,114]])cable(x,y,X,Y,d,c)
 stamp(25,6,'x...x .x.x. ..x..',{x:114});stamp(31,5,'x.xx .x..',{x:114})
 // The elevated maintenance walk. Raising a dark rail against the sky gives
 // the height of the retaining wall without a second walkable path.
 for(let x=-4;x<244;x+=16){
  r(x,22,2,11,113);r(x,22,1,9,115);p(x,21,113)
 }
 rows(0,22,240,[114,113]);r(0,28,240,1,114)
 for(let x of [4,73,196,215]){
  for(let i=0;i<9;i++){
   r(x+i*2,23+pick(5),3,6,22);r(x+i*2,23+pick(5),3,2,23)
  }
 }
 // Spalling concrete panels and disused loading hatch.
 r(0,31,240,35,65);rows(0,31,240,[70,5,65,64,64,65])
 for(let x=-7;x<242;x+=32){
  r(x,37,31,26,67);r(x+1,37,30,22,68);r(x+1,57,30,5,67);r(x+1,60,30,4,66)
  for(let i=0;i<5;i++){
   let X=x+1+pick(26),Y=37+pick(20);r(X,Y,2+pick(3),1,67)
   if(!pick(3))r(X,Y+1,1,pick(4)+1,67)
  }
  for(let i of [3,28])for(let j of [40,56]){p(x+i,j,65);p(x+i,j+1,69)}
 }
 rows(0,61,240,[65,64,113])
 for(let x of [4,73,196,215])for(let i=0;i<6;i++){
  let X=x+i*3,Y=32+pick(11)
  r(X,29,1,Y-29,22);for(let y=28;y<Y;y+=3){
   r(X-1,y,3,2,22);r(X-1,y,2,1,pick(2)?23:24);p(X+1,y+2,22)
  }
 }
 for(let x of [14,81,186]){
  cols(x,0,64,[113,114,50,51,50,114,114,113])
  for(let j=1;j<59;j+=14){
   rows(x-1,j,10,[113,51,114,113]);p(x,j+1,115);p(x+7,j+1,115)
  }
  b(x-2,58,12,6,114,113);r(x-1,59,10,1,50)
 }
 // Flaked, sun-bleached yard number within a circular city marker.
 o(46,49,12,12,65);o(46,49,11,11,68)
 stamp(38,42,`
 ...XX..XXXXXXXXX
 ..XXX..XXXXXXXXX
 .XXXX..XX....XXX
 XXXXX........XXX
 ..XXX.......XXX.
 ..XXX.......XXX.
 ..XXX......XXX..
 ..XXX......XXX..
 ..XXX.....XXX...
 ..XXX.....XXX...
 ..XXX....XXX....
 ..XXX....XXX....
 .XXXXX...XXX....
 .XXXXX...XXX....
 `,{X:65})
 r(40,51,5,1,67);p(49,42,68);r(53,44,1,3,68);p(51,48,67);r(33,43,4,2,67)
 path(65,59,36,59,42,62,45,62,48,64,50);path(65,62,45,65,45,67,47)
 b(168,35,32,30,113,48);r(169,36,29,24,49)
 for(let y=37;y<58;y+=4)rows(169,y,29,[50,49,49,114])
 r(169,36,29,2,114);r(170,61,27,1,65)
 b(175,42,16,11,97,113);r(176,43,14,9,58);chevron(178,44,46)
 // Left and right concrete aprons. Long low-contrast seams frame the path.
 r(0,64,240,96,67)
 for(let y=64;y<153;y+=20){
  r(0,y,240,1,65);r(0,y+1,240,1,68)
  for(let x=12+((y-64)%40);x<240;x+=46){
   r(x,y+1,1,20,66);r(x+1,y+2,1,18,68)
   for(let j=0;j<5;j++){
    let X=x+pick(40)+2,Y=y+2+pick(15)
    r(X,Y,1+pick(5),1,pick(3)?66:68)
    if(!pick(4))p(X+2,Y+2,66)
   }
  }
 }
 // Morning shade can be read across joints, stains and gravel.
 let shade={65:64,66:65,67:90,68:91}
 for(let y=64;y<150;y++)for(let x=0;x<240;x++){
  if(y<72||x<y-59||x>190+Math.trunc((y-60)*.5)){
   let i=x+y*240;a[i]=shade[a[i]]||a[i]
  }
 }
 for(let [x,y] of [[0,70],[17,135],[72,63],[188,111],[201,71],[68,120]]){
  path(65,x,y,x+3,y+2,x+9,y+2,x+11,y+4,x+16,y+5,x+20,y+9)
  path(65,x+9,y+2,x+13,y,x+16,y)
  r(x+4,y+3,5,1,68);r(x+15,y+6,3,1,68)
 }
 for(let [x,y] of [[36,104],[189,134],[81,75],[16,77]]){
  r(x,y,12,2,65);r(x+3,y-2,8,4,65);r(x+8,y-4,8,4,65)
  r(x+3,y,8,1,115);r(x+8,y-2,7,1,115);r(x+7,y-2,3,1,116)
  r(x+14,y+1,3,1,65);r(x+19,y-4,2,1,65)
 }
 // Scuffs and painted stop marks outside the train's three-column hitbox.
 for(let x of [103,165]){
  r(x,64,4,84,65)
  for(let y=66;y<146;y+=9){
   r(x+1,y,2,6,62);p(x+1,y+pick(6),67)
  }
 }
 for(let [x,y] of [[85,101],[178,101]]){
  chevron(x,y,70);chevron(x-4,y,70)
 }
 // Sides of the rail cutting. Closely spaced sleepers, pairs of clips,
 // and a narrow, near-white reflected sky on each steel railhead.
 r(107,0,58,160,64)
 for(let j=0;j<560;j++){
  let x=108+pick(54),y=pick(160);r(x,y,1+pick(3),1+pick(2),[41,65,89,56][pick(4)])
 }
 for(let y=-4;y<160;y+=11){
  b(113,y,46,7,72,40);r(114,y+1,44,1,66);r(115,y+2,40,1,65)
  for(let j=0;j<4;j++)r(117+pick(33),y+2+pick(4),pick(4)+1,1,65)
  for(let x of [122,149]){
   b(x-4,y,10,6,114,113)
   for(let dx of [-3,4])rows(x+dx,y+2,2,[90,113])
  }
 }
 for(let x of [122,149]){
  cols(x-2,0,160,[113,49,116,117,115,113,113])
  for(let y of [17,103,142]){
   r(x,y,3,1,114);r(x-1,y-2,1,5,65);r(x+2,y-2,1,5,90)
  }
 }
 for(let x of [107,161]){
  cols(x,0,160,[48,115,114,113])
  for(let y=2;y<157;y+=13){p(x+1,y,113);p(x+2,y+1,90)}
  for(let y of [0,29,58])rows(x-1,y,6,[113,115,50,113])
 }
 // Foreground gate piers and the end of the stationary rust-red boxcar.
 function yardPier(x,y,ht){
  cols(x,y,ht,[113,114,50,51,51,50,114,114,113])
  for(let j=y;j<y+ht-4;j+=15){rows(x-1,j,11,[113,51,114,113]);p(x,j+1,115)}
  rows(x-2,y+ht-4,13,[113,115,114,113])
 }
 for(let [y,d] of [[44,44],[121,40]]){
  yardPier(2,y,d)
  cols(224,y,d,[40,97,107,100,99,98,97,98,107,100,99,98,98,97,97,40])
  for(let j=y+6;j<y+d;j+=12){p(227,j,97);p(228,j+1,109)}
  for(let j of [y,y+d-5])rows(223,j,17,[40,108,98,97,40])
 }
 cols(224,88,33,[113,115,65,40,104,105,105,104,40])
 r(233,88,7,33,97);rows(233,98,7,[74,75,98,97,74,74,98,97,74,75,98,97,74,74,98,97])
 b(226,76,14,8,48,40);r(229,78,8,2,19);r(230,78,6,1,21)
 // Piping at the near edge, and weeds reclaiming the verge.
 for(let [x,d] of [[-1,108],[165,79]]){
  r(x,146,d,15,49);rows(x,145,d,[114,115,114,113,49,50,49,114,113])
  rows(x,154,d,[48,115,50,49,114,113])
  for(let i=x+14;i<x+d-3;i+=29){
   b(i,145,6,17,49,113);r(i+1,146,4,1,115);r(i+1,148,4,3,50);p(i+3,149,115)
  }
 }
 for(let [x,y,n] of [[0,68,5],[62,65,4],[171,67,2],[199,67,4],[4,145,6],[91,145,2],[166,145,3],[226,145,3]])weeds(x,y,n,y>140)
 for(let [x,y] of [[194,60],[83,63],[210,67],[-5,69]]){
  let d=17
  b(x,y-d,18,d,72,40);r(x+1,y-d+1,16,d-2,43)
  for(let i=3;i<16;i+=4)r(x+i,y-d+2,1,d-4,65)
  rows(x+1,y-d+1,16,[69,44,72]);rows(x+1,y-3,16,[44,43])
  for(let i=0;i<13;i++)rows(x+3+i,y-5-i+2,1,[72,44,72])
  r(x+2,y-d+5,5,3,70);r(x+3,y-d+6,3,1,65)
 }
 // The low-facing signal is at the edge of the pedestrian crossing.
 cols(102,59,10,[113,91,115,113]);r(102,64,4,2,114)
 rows(99,68,9,[113,115,114,113])
 require('./kanal15')('Yard',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkYard')
 // Signal lenses share a small warm glass reflection, with separate states.
 let lamps=[]
 for(let lit of [0,1]){
  start(12,16,0);q(0,0,12,16,112);q(1,1,10,14,114);r(3,1,6,1,115)
  for(let i=0;i<2;i++){
   let y=2+i*6
   stamp(1,y,`
   ..bbbbbb..
   .bboooobb.
   bboddddobb
   .bohhhhob.
   ..boooob..
   ...bbbb...
   `,{b:112,o:113,d:49,h:114})
   if(i==lit)stamp(2,y,`
   ..oooo..
   .odhhdo.
   .dhWvvd.
   .dvvlld.
   .odllvo.
   ..oooo..
   `,lit?{o:17,d:19,h:21,v:20,l:25,W:9}:{o:122,d:124,h:127,v:125,l:126,W:9})
  }
  lamps.push(a)
 }
 emit('kkSignal',Buffer.concat(lamps))
 // Roof of a fast freight hopper, facing down-screen. At the two ends a
 // narrow coupling leaves just enough daylight to see motion over the ties.
 start(48,96,0)
 for(let y of [0,89]){
  b(19,y,10,7,114,112);cols(22,y,7,[49,115,114,113]);rows(20,y+3,8,[113,115,114])
 }
 for(let y of [4,79]){
  b(3,y,42,13,48,112);rows(5,y+2,38,[114,49,113]);rows(5,y+7,38,[114,49,113])
  for(let x of [1,41]){
   q(x,y+1,6,10,112);r(x+1,y+3,4,4,114)
  }
 }
 for(let x of [5,37])for(let y of [2,89]){
  b(x,y,6,5,114,112);rows(x-1,y+1,8,[112,115,112])
 }
 cols(2,8,80,[112,97,73,74,98,97,40])
 cols(39,8,80,[97,97,98,97,40,40,112])
 b(4,7,40,82,98,112)
 for(let x of [1,41]){
  for(let y of [11,76]){
   b(x,y,6,9,48,112);rows(x+1,y+2,4,[115,49,113,115,49,113])
  }
 }
 // Curled lips, chipped red paint and uneven, riveted flange shadows.
 for(let x of [3,42]){
  cols(x,9,78,[97,98,40])
  for(let y=14;y<85;y+=7){p(x+1,y,44);p(x+1,y+1,97)}
 }
 q(5,7,38,82,40);q(6,8,36,80,98);q(7,9,34,78,99);q(9,9,29,76,100)
 cols(34,10,76,[99,99,99,99,98,98,97]);cols(7,10,76,[100,101,100,100])
 rows(9,9,29,[101,99,100]);rows(9,84,29,[99,98,97])
 for(let j=0;j<52;j++){
  let x=9+pick(24),y=11+pick(72)
  r(x,y,1+pick(2),1+pick(5),pick(3)?99:101)
 }
 for(let y of [15,23,31,39,55,63,71,79]){
  rows(7,y,32,[99,98,97])
  rows(9,y,26,[101,100,98]);r(10,y,5,1,76);r(33,y+1,2,1,99)
  for(let x of [8,37]){p(x,y,100);p(x,y+1,97)}
 }
 // Narrow catwalk segments bracket maintenance hatches.
 for(let y of [20,60]){
  b(14,y,20,17,97,40);r(15,y+1,18,14,98);r(16,y+1,16,1,101)
  q(16,y+2,16,13,40);q(17,y+3,14,11,74);q(18,y+4,12,9,99)
  rows(19,y+3,10,[101,100]);r(17,y+5,1,7,100)
  for(let x of [15,30]){
   rows(x,y+5,3,[97,115,49,40]);rows(x,y+10,3,[97,115,49,40])
  }
  b(20,y+6,8,4,98,97);r(21,y+7,6,1,44)
 }
 for(let y of [11,43,80]){
  rows(5,y,38,[40,114,49,48,40])
  rows(8,y+1,30,[115,50])
  for(let i=0;i<6;i++)for(let j=0;j<2;j++)r(9+i*5-j,y+1+j,3,1,j?75:62)
  p(6,y+1,116);p(40,y+1,115)
 }
 // Painted dispatch code on a dark anti-slip band.
 b(12,48,24,7,98,97)
 stamp(14,49,`
 X..X..X.X...XXX.XXX
 X.X...X.X.....X.X.X
 XX....XXX...XXX.X.X
 X.X.....X...X...X.X
 X..X....X...XXX.XXX`,{X:70})
 emit('kkTrain',a)
 // Inside the red wagon: almost everything is scavenged. A river survey
 // pinned over the seams, an old television turned into a charging set, a
 // worn rug, soft bedding under the rafters and daylight through the slats.
 start(240,160,40)
 // Wide, worn floorboards. Keep the foot lanes completely free of props.
 for(let y=64;y<152;y+=8){
  let mid=[66,66,43,66,43,66,66,66,43,66,66][(y-64)/8]
  rows(0,y,240,[64,67,mid,mid,mid,mid,mid,65])
  for(let x=-60+pick(56);x<240;x+=53+pick(25)){
   r(x,y+1,1,7,65);r(x+1,y+1,1,6,67)
   for(let k of [-2,2]){p(x+k,y+2,65);p(x+k,y+5,65)}
   for(let j=0;j<4;j++){
    let X=x+4+pick(45),Y=y+2+pick(5)
    r(X,Y,3+pick(7),1,pick(3)?65:67)
   }
  }
 }
 let dim={64:40,65:64,66:65,67:66,43:65}
 let sun={64:65,65:43,66:44,67:45,43:44}
 let bright={64:43,65:44,66:45,67:46,43:45}
 for(let y=64;y<150;y++)for(let x=0;x<240;x++){
  let X=x-Math.floor((y-64)*.6),j=x+y*240,Y=y+Math.floor(0.28*x)
  let tone=(y<69||y>140||x<24||x>215)?dim:null
  if((Y>97&&Y<120&&x<46)||(Y>159&&Y<176&&x>198))tone=sun
  if((X>=29&&X<=39)||(X>=186&&X<=189)||(X>=198&&X<=205))tone=sun
  if((X>=30&&X<=32)||(X>=42&&X<=44)||(X==187)||(X>=199&&X<=200))tone=bright
  if(tone)a[j]=tone[a[j]]||a[j]
 }
 // A dark indigo carpet, its gold border frayed at either end. Alternating
 // knots, a stepped centre medallion and a pair of inward-looking buds.
 const top=79, bot=133
 r(49,top+2,145,55,64)
 for(let x of [45,191])for(let i=2;i<54;i+=2)if(pick(15)){
  let d=2+pick(4)
  r(x==45?x+5-d:x,top+i,d,1,[44,68,43][pick(3)])
 }
 b(49,top,142,55,106,97);b(51,top+2,138,51,97,75)
 b(52,top+3,136,49,106,105);b(58,top+9,124,37,50,44)
 b(59,top+10,122,35,49,97);b(61,top+12,118,31,49,50)
 function bud(x,y,u,d,c){
  for(let i=-d;i<=d;i++){
   let dx=Math.floor((d-Math.abs(i))*u/d)
   r(x-dx,y+i,dx*2+1,1,c)
  }
 }
 for(let x=55;x<188;x+=10)for(let y of [top+6,bot-6]){
  bud(x,y,3,2,98);bud(x,y,2,1,44);p(x+5,y,44)
 }
 for(let x of [55,185])for(let y=top+13;y<bot-10;y+=7){
  bud(x,y,2,2,97);bud(x,y,1,1,44)
 }
 for(let mirror of [false,true]){
  let x=mirror?178:61,d=mirror?-1:1
  for(let y of [top+12,bot-12]){
   for(let i=0;i<10;i++)r(mirror?x-16+i*2:x,y+(y<106?i:-i),18-i*2,1,105)
   bud(x+4*d,y+(y<106?3:-3),3,2,75)
  }
  let X=x+19*d
  bud(X,106,12,7,105);bud(X,106,10,5,75);bud(X,106,8,4,98)
  for(let i of [-4,4])bud(X+i,106,2,1,44)
  bud(X,106,2,3,107)
  for(let y of [96,116]){
   bud(X+10*d,y,8,3,50);bud(X+10*d,y,3,1,51)
  }
  for(let i=0;i<3;i++)bud(X+(13+3*i)*d,106,1,1,44)
 }
 for(let [u,v,c] of [[26,16,105],[23,15,107],[20,13,75],[18,12,98],[12,8,107],[9,6,105],[7,4,44],[4,3,97]]){
  bud(120,106,u,v,c)
 }
 for(let dx of [-14,14])bud(120+dx,106,2,1,44)
 for(let dy of [-9,9])bud(120,106+dy,1,2,44)
 for(let i=0;i<16;i++){
  let x=58+pick(114),y=(pick(2)?top+3:bot-5)+pick(3);r(x,y,pick(3)+1,1,105)
 }
 // Red sheet metal, vertical ribs, hinge bolt heads. Warm lights spill
 // down from the battered fixtures, with darker corners above the bedding.
 r(0,0,240,64,97)
 for(let x=7;x<240;x+=15){
  cols(x,4,56,[97,105,106,106,106,106,106,106,106,106,106,106,105,97,97])
  r(x,50,15,10,105);r(x+3,52,10,7,106)
  for(let y of [13,30,46]){
   p(x+2,y,97);p(x+3,y-1,107);p(x+11,y,97)
  }
  for(let i=0;i<4;i++)r(x+3+pick(8),11+pick(38),1,1+pick(6),105)
 }
 for(let x of [64,167]){
  for(let y=10;y<57;y++){
   let rad=4+Math.floor((y-10)*.47)
   for(let i=-rad;i<=rad;i++){
    let j=x+i+y*240,c=a[j]
    const glint=(Math.abs(i)<rad*.56&&y<39)
    a[j]=({97:98,105:98,106:glint?99:107,107:glint?100:108})[c]||c
   }
  }
 }
 rows(0,59,240,[97,64,65,104,40])
 // Splits in the steel. Slivers of a bright cream sky and pale facades.
 for(let [x,y,d] of [[29,17,4],[36,25,3],[42,21,1],[186,18,3],[198,17,5]]){
  r(x-1,y-1,d+2,44-y,97);r(x,y,d,42-y,118);r(x,y+5,d,25-y+8,94)
  r(x,y+12,d,30-y+10,91);r(x,y+17,d,4,116);r(x,y+7,d,3,119)
  r(x+1,y+13,1,2,115);r(x,y+20,d,2,68);r(x+d,y+2,1,38-y,109)
  if(d>2){r(x-1,y+2,1,6,69);r(x+1,y+19,1,2,116)}
  rows(x-1,32,d+2,[107,97])
 }
 // Brace, crossbeam, brace. Cables snake between the light fixtures.
 for(let x of [14,77,157,218]){
  cols(x,5,58,[40,64,66,65,65,65,64,40])
  for(let i of [9,30,53]){rows(x,i,8,[64,66,65,64]);p(x+2,i+2,40);p(x+5,i+2,40)}
 }
 for(let [x,d] of [[20,1],[78,-1],[162,1],[218,-1]]){
  for(let y=7;y<25;y++){
   let X=x+d*(25-y);rows(X-2,y,6,[64]);cols(X-2,y,1,[40,66,65,65,64,40])
  }
 }
 rows(0,0,240,[112,40,64,65,65,64,40,97])
 for(let x=14;x<238;x+=26){p(x,4,40);p(x,3,66)}
 cable(12,5,64,11,7,40);cable(64,11,94,5,4,40)
 cable(127,4,167,11,3,40);cable(167,11,226,4,8,40)
 for(let x of [64,167]){
  cols(x-1,5,6,[40,65,40])
  q(x-4,10,9,6,40);r(x-3,10,7,2,65)
  rows(x-7,12,15,[40,65,40]);rows(x-5,15,11,[61,62])
  r(x-3,15,7,2,63);r(x-2,17,5,1,62);r(x-1,17,3,1,63)
 }
 // A paper navigation chart. Soft folds, a winding canal, a marked route.
 b(90,13,61,36,64,97);r(91,14,58,33,68);r(92,14,56,31,69)
 r(92,14,56,1,70);r(91,39,58,5,68);r(111,15,1,25,68);r(131,15,1,25,70)
 path(67,93,26,104,21,123,28,136,20,147,20);path(67,113,15,110,22,112,30,105,34)
 path(67,129,16,129,22,136,29,147,29);path(67,128,33,138,32,145,38)
 path(115,94,35,100,31,107,31,112,28,119,28,125,23,132,23,139,17,146,17)
 path(51,94,36,101,32,108,32,113,29,120,29,126,24,133,24,140,18,147,18)
 for(let [x,y] of [[99,29],[105,26],[110,26],[116,23],[121,21],[126,21],[130,20]])r(x,y,3,1,58)
 o(135,18,2,2,58);o(135,18,1,1,69)
 for(let x of [93,146])for(let y of [16,43]){r(x,y,2,2,65);p(x,y,70)}
 r(95,18,9,1,66);r(95,20,6,1,67)
 // Insulator coils and patched mains lead disappear behind the desk.
 cable(151,43,167,27,19,40);cable(151,44,167,28,19,49)
 cable(93,46,107,45,15,40);cable(126,51,144,45,14,113)
 b(163,24,9,11,64,40);r(164,25,7,1,67);b(165,27,5,6,49,48)
 r(166,28,3,1,20);r(167,29,1,2,19)
 for(let x of [96,140]){cols(x,48,16,[40,43,72,40]);r(x-1,61,6,3,40)}
 rows(98,58,44,[40,72,40]);r(96,50,47,3,40)
 b(111,52,18,10,114,40)
 for(let x=113;x<127;x+=4){r(x,53,3,7,48);r(x,54,2,4,18);r(x,57,2,2,19);p(x,54,21)}
 rows(93,46,54,[40,44,43,72,40]);r(109,47,19,1,52)
 // Green phosphor in an old CRT, a toggle and analog meter.
 q(104,29,33,18,112);q(105,30,31,16,49);r(107,30,27,1,115)
 b(106,31,22,14,17,48);q(108,32,18,12,18);q(109,33,16,10,19)
 stamp(112,33,`
 .....X....
 ....XX....
 ...XXX....
 ..XXX.....
 .XXXXXXXX.
 .....XXX..
 ....XXX...
 ....XX....
 ....X.....
 ...X......
 `,{X:63})
 r(109,34,3,1,20);r(109,35,1,2,20);r(118,42,6,1,18)
 b(129,32,6,6,54,48);path(114,131,36,133,34)
 r(130,39,4,1,113);r(130,41,4,1,113);p(130,43,20);p(133,43,61)
 for(let x of [96,139]){
  b(x,36,6,10,113,40);rows(x+1,37,4,[115,18,19,20,19,18,17,49]);p(x+2,39,63)
  b(x+1,33,4,4,115,40)
 }
 // Stacked, tied bedding and a feather pillow on the improvised cot.
 b(18,54,47,10,72,40);r(20,56,42,4,43)
 for(let x of [20,60])r(x,58,3,6,40)
 q(18,48,47,11,40);q(19,49,45,9,67);r(21,49,41,5,69)
 q(20,44,20,10,40);q(21,45,18,8,68);r(22,45,15,5,70)
 r(21,46,4,1,94);r(30,49,5,1,69);r(24,51,10,1,69)
 q(34,46,29,16,48);q(35,47,27,13,49);r(37,47,24,6,51)
 for(let x of [37,39,56,58]){r(x,48,1,11,51);r(x,48,1,6,52)}
 path(50,40,54,45,51,50,51,53,49);r(41,54,12,3,50);r(51,57,3,1,50)
 // Tin travel trunk, painted stool, thermos and two little mugs.
 b(68,54,16,10,72,40);r(69,55,14,2,43)
 for(let x of [71,79]){r(x,55,2,7,65);p(x,57,69)}
 r(75,58,2,2,44)
 b(71,43,6,11,17,40);r(72,44,4,3,114);r(72,48,1,5,19);r(72,44,4,1,116)
 r(78,48,6,5,40);r(78,48,5,5,68);r(78,48,4,1,70);r(80,49,2,2,69)
 // Tailor's coat and satchel under the right-hand opening.
 stamp(171,20,`
 ......ooo......
 .....o.a.o.....
 ....o..a..o....
 ...obba.acco...
 ..ocbbbaaccoo..
 .ocbbaaccccbo..
 .ocbbbaaccbbo..
 ocbabbabcbabco.
 ocbabbabcbabco.
 ocbabbabcbabco.
 ocbabbabcbabco.
 ocbabbabcbabco.
 ocbabbbacbabco.
 obbabbbacbabbo.
 obbabbcabbabbo.
 obbabbcabbabbo.
 aaaabbcabbbaaa.
 ...abbcabbba...
 ...abbbabbba...
 ...aaa.aaaaa...
 `,{o:40,a:48,b:49,c:115})
 q(171,51,20,13,40);q(172,52,18,11,22);q(172,52,18,7,23)
 r(175,51,11,2,22);r(175,52,11,1,23)
 for(let x of [175,185]){r(x,53,2,9,72);r(x,57,2,2,44)}
 b(193,50,24,13,72,40);r(194,51,22,4,43);r(194,51,22,1,44);r(194,57,22,1,43)
 b(202,54,6,5,65,40);r(203,55,4,1,69)
 for(let x of [195,212])r(x,52,2,10,64)
 // A cutting, rooting in a jar beside the window.
 b(200,44,8,6,17,48);r(201,45,6,3,51);r(202,45,1,3,85)
 stamp(194,34,`
 ..........hh....
 ...hh....hdd....
 ...dhh..ddd.....
 ....ddd.o....hh.
 .....oo.o...hhhd
 ...dd..o...dddo.
 ..hhdd..o.ddo...
 ...dddooo.o.....
 ....oo...o......
 .........o......
 `,{h:24,d:23,o:22})
 // Near wall and both open sliding doorways meet the traversable strip
 // exactly at y=88..119, with the same threshold visible from outside.
 rows(0,146,240,[40,65,64,40,97,105,105,97,40,64,64,40,112,112])
 for(let x=17;x<225;x+=37){
  b(x,146,8,14,64,40);r(x+1,147,6,1,66);p(x+3,150,67);p(x+3,155,65)
 }
 for(let x of [0,225]){
  let arr=[40,97,106,105,97,40,64,65,64,40,97,105,105,97,40]
  if(x)arr.reverse()
  for(let [y,d] of [[0,88],[120,40]]){
   cols(x,y,d,arr)
   for(let i of [y+2,y+d-6])rows(x,i,15,[40,66,65,64,40])
  }
  cols(x,88,32,[40,65,66,65,64,40,65,66,65,64,40,65,66,65,64])
  for(let y of [90,117])for(let i of [2,7,12])p(x+i,y,40)
 }
 require('./kanal15')('Car',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkCar')
 // Long-limbed inhabitant of the wagon. Horn-colored shoulders, hocks bent
 // back, one big garnet eye set low under the crest. Feet at (16,32).
 let poses=[]
 for(let pose=0;pose<3;pose++){
  let talking=pose===1,charge=pose===2
  start(32,32,0)
  let m={k:1,s:72,b:43,t:44,h:45,H:46,d:14,w:69,r:122,R:124,O:125,L:127,W:9,
      a:22,g:19,G:20,j:21,Y:55}
  const part=(x,y,pixels)=>stamp(x,y,pixels,m)
  part(7,14,`
  .....kkkkkkkk....
  ....kbttttbbsk...
  ...kbhhttbtbsk...
  ..kbhhtbssbhbsk..
  ..khhtbskksbtbk..
  ..kttbsk..ksbbsk.
  ..kbtsk....kbtbk.
  ...kbtk....kshtk.
  ....kbtk..ksbtk..
  .....kbsk.ksbk...
  .....khbk.kbtk...
  ....khtbk.khtbk..
  ...khttk..kbhtbk.
  ...khtbk...kbttk.
  ..kbhtsk...kshtbk
  .kthtbsk...kbthbk
  .kbbssk....ksbbsk
  ..kkkk......kkkk.
  `)
  part(7,1,`
  ........kkkk........
  ......kkHHhhkk......
  ....kkHHhhttthkk....
  ..kkhhhhtttbtthhkk..
  .kHhhttbttbssbtthhk.
  khhtttbttbssssbbtthk
  ktttbssbbsssbsstttbk
  kttbksbbsssssksbbtsk
  kbbskktbssssskksbbsk
  ktsk.ktbbssssk.kbttk
  ktsk.ktbbsbbsk.kshtk
  kssk.kbbsbttsk..kbtk
  ....kbbssbtbsk..kbtk
  ....ktbbbtbbsk...kk.
  ....kbtbbtbbsk......
  ....kbbbtbbssk......
  .....kssssssk.......
  `)
  // The smaller third hand stays folded against the abdomen.
  part(12,12,`
  ..kkk..
  .kbhtk.
  .ktbsk.
  kbhsk..
  ktkbk..
  kskbk..
  .k.k...
  `)
  if(!charge){
   part(4,talking?9:10,`
   ...kk.
   ..khtk
   ..khtk
   .khttk
   .khtbk
   khtbk.
   khtbk.
   ktbsk.
   ksbbk.
   ksbbsk
   kskkbk
   ksk.sk
   .kk.kk
   `)
   if(!talking)part(22,10,`
   ..kkk..
   ..khtk.
   ..khtk.
   ..khtk.
   ..khtbk
   ..khtbk
   ..khtbk
   ..khtbk
   .kthtbk
   kbttbsk
   kskkbk.
   kk.ksk.
   ...kk..
   `)
   else part(19,10,`
   .....kkk..
   .....khtk.
   .....khtk.
   ....kbhtk.
   .k..khttk.
   kskkbhtbk.
   kbttthbk..
   ksbbtbsk..
   kk.kkbk...
   ....kk....
   `)
  }
  function face(x,y){
   part(x,y,`
   ......kkkkkk.....
   ....kkHHHhhhkk...
   ...khhhhttbtthk..
   ..ktthtttbbbtbbk.
   .ktbbsssssbbsbbsk
   kkbsrrrrrrsbsssks
   kRsrROOORRrsRsbk.
   .ksrOLWORRrsrsbk.
   .ksrROORRrrsssk..
   ..kbsrrrrsbtsk...
   ...kbbbbbbssk....
   ...ksHHwwHssk....
   ....ksbbsssk.....
   .....kkkkkk......
   `)
   if(talking)part(x+3,y+10,`
   kbbbbbbssk
   ksHHwwHssk
   .kkkkkkssk
   .kbwwbbsk.
   ..kkkkkk..
   `)
  }
  if(!charge)face(talking?6:5,talking?1:2)
  else {
   part(4,7,`
   ....kkk..
   ...kbhtk.
   ..kbhtsk.
   ..khtbk..
   .khttk...
   .khtbk...
   kthtbk...
   ktbbsk...
   kssbsk...
   .kkkk....
   `)
   part(13,9,`
   ...........kkk..
   ...........khtk.
   ...........khtk.
   ..........kbhtk.
   ..........khttk.
   .......kkkhttbk.
   ....kkkhhhhtbk..
   ..kkhhhtttbbk...
   .kthhttbbssk....
   .kbtbbsskkk.....
   ..kkkksk........
   `)
   face(9,3)
   // Charge reaches out from between two hooked fingers toward the hero.
   part(0,9,`
   .....j.........g.
   .g...G.......j...
   .....g.aaa..G....
   .....agGGga.....j
   ...aagGjjGgaa....
   ..agGjjWWjGGga...
   ..aGjWWWWWWjGa...
   .agjWWWWWWWWjga..
   .aGjWWWWWWWWjGa..
   gGjWWWWWWWWWWjGg.
   .aGjWWWWWWWWjGa..
   .agjWWWWWWWWjga..
   ..aGjWWWWWWjGa...
   ..agGjjWWjGGga...
   .g.aagGjjGgaa..G.
   j....agGGga....j.
   ....G..aaa..g....
   ...j........G....
   `)
   part(3,14,`
   .kkk..........
   khjgk.....kk..
   khjgk....kGgk.
   .kbjgk..kGggak
   .kbgGk.kGgbgak
   ..kbgk.kgbbak.
   ...kk..kkkak..
   .........kk...
   `)
  }
  poses.push(a)
 }
 emit('kkVort',Buffer.concat(poses))
})()
