// Player feet use x*16+8 and y*16+16. The two roof planes occupy rows
// 4..7 in columns 0..6 and 9..13. The stacks fill (3..4,4..5)
// and (9..10,4..5). The bridge spans (7..8,7), the exit is (13,4).
// The warehouse floor spans (1..13,4..8) except the two crate blocks,
// (4..5,4..5) and (12..13,7..8). The elevator is centered on (10,4).
// Rooftop chase. The warm roof planes are the walking surface. Everything
// beyond the gutter or behind the ridge is five storeys below the player.
;(()=>{
 let salt=1888
 function pick(n){salt=salt*16807%2147483647;return salt%n}
 function layers(x,y,u,colors){for(let i=0;i<colors.length;i++)r(x,y+i,u,1,colors[i])}
 function uprights(x,y,v,colors){for(let i=0;i<colors.length;i++)r(x+i,y,1,v,colors[i])}
 function path(c,...xy){for(let i=2;i<xy.length;i+=2)l(xy[i-2],xy[i-1],xy[i],xy[i+1],c)}
 start(240,160,116)
 // Long streaks of afternoon sun between banks of storm clouds.
 for(let [y,c] of [[7,117],[15,118],[25,94],[36,71]])r(0,y,240,160-y,c)
 for(let [x,y,u,d,c] of [
  [0,0,39,5,117],[12,4,48,5,117],[60,0,98,4,115],[125,2,69,8,115],[111,7,89,4,116],
  [149,7,84,9,116],[185,15,53,6,116],[145,14,65,5,117],[162,17,46,6,117],
  [3,13,36,6,117],[28,15,25,2,117],[28,10,13,1,118],[11,19,55,3,119],[0,21,42,7,119],
  [24,27,65,2,118],[4,26,24,8,119],[98,19,33,2,117],[113,18,24,2,117],[135,23,68,4,118],
  [47,27,14,1,119],[94,31,66,3,118],[124,28,25,3,118],[146,32,35,3,118],
 ])r(x,y,u,d,c)
 // Sparrows in silhouette against the break in the clouds.
 for(let [x,y,d] of [[27,8,1],[34,11,2],[44,7,1],[49,11,1]]){
  r(x,y,d,1,89);r(x+d,y+1,2,1,89);r(x+d+2,y,d,1,89)
 }
 // Distant skyline. Offset silhouettes, dish aerials, and the Citadel
 // rising through the clouds, its anchors vanishing behind the houses.
 for(let x=-2;x<220;){
  let d=6+pick(12),y=31+pick(14)
  r(x,y,d,18,92);r(x+2,y-2,2,3,92);r(x+d-3,y-1,2,2,92);x+=d
 }
 for(let [x,y,d,side] of [[1,29,12,3],[29,26,14,4],[54,20,13,5],[125,27,9,2],[138,14,14,5],[155,21,11,3],[174,33,18,5]]){
  r(x,y,d,39,116);r(x,y,d-side,39,93);r(x+2,y-1,d-6,1,91)
  r(x+4,y-4,1,4,91);r(x+d-5,y-2,1,2,91)
  for(let j=y+3;j<48;j+=4){r(x+1,j,d-side-2,2,91);r(x+3,j,1,2,93);r(x+d-side+1,j,side-2,2,115)}
  r(x,y,1,25,118)
 }
 for(let [x,X,c,y] of [[53,88,91,7],[102,143,91,1],[102,123,91,15],[71,86,91,21]]){
  cable(x,x<85?49:y,X,x<85?y:52,6,c)
 }
 r(85,0,19,51,115);r(87,0,12,42,82);r(90,0,6,37,49)
 r(83,0,4,21,83);r(83,17,2,4,84);r(101,0,4,25,83)
 r(83,0,1,17,116);r(87,3,1,27,115);r(96,11,1,27,83);r(98,0,1,23,83)
 for(let y=1;y<31;y+=4)p(93,y,84)
 r(81,20,7,3,115);r(99,24,7,2,115);r(86,36,18,7,115)
 for(let i=0;i<7;i++)r(85-i,35+i*2,19+i*2,2,83)
 r(80,45,30,5,115);r(82,46,1,5,116)
 // Blocks of nearer apartments with mansards and narrow windows.
 for(let [x,y,u] of [[-6,36,40],[30,46,31],[59,40,27],[84,50,35],[119,42,35],[152,39,32],[183,45,37]]){
  r(x,y,u,51,89);r(x+1,y+1,u-3,7,65);r(x+1,y+7,u-3,44,68)
  r(x+1,y+9,u-4,35,69);r(x+u-7,y+7,6,39,66)
  for(let i=x+3;i<x+u-6;i+=6){
   for(let j=y+10;j<88;j+=9){
    r(i,j,3,6,89);r(i+1,j+1,1,4,90);r(i-1,j+6,5,1,70)
   }
  }
  r(x+4,y-3,3,4,65);r(x+4,y-2,1,3,68)
  r(x+u-6,y-5,2,6,89);r(x+u-7,y-5,4,1,89)
  r(x+1,y+6,u-2,1,89);r(x+1,y+7,u-2,1,70)
 }
 // The street is only a slit between two recessing sidewalls. A patrol
 // car and its shadow give the eye a sense of the distance to the road.
 r(107,84,50,76,90)
 for(let i=0;i<25;i++){
  r(107,86+3*i,Math.max(3,14-Math.floor(i/2)),3,89)
  r(134,86+3*i,20,3,114)
 }
 for(let i=0;i<74;i++){
  let y=86+i
  r(109,y,7,1,66);r(116,y,4,1,67);r(120,y,1,1,91)
  r(133,y,10,1,115);r(143,y,1,1,49)
  if(i%15<7)r(126,y,1,3,91)
 }
 for(let y=90;y<160;y+=12){r(111,y,2,7,64);r(136,y,3,8,49);r(136,y,1,8,89)}
 stamp(121,139,`
 .##..##..
 #aaaaaa#.
 #abbbba#.
 #cccccc##
 #cddddc##
 #cddddc##
 #cddddc##
 #ceeeec##
 #aaaaaa##
 #ffffff##
 .########`,{'#':49,a:114,b:116,c:51,d:52,e:49,f:53})
 // TV aerials and a few long cables. Never cross the walking plane.
 for(let [x,y] of [[17,12],[113,30],[179,20]]){
  r(x,y,1,59-y,64)
  l(x-9,y,x+7,y+5,64)
  for(let i=-6;i<=4;i+=5)l(x+i,y+Math.round((i+8)/3)-2,x+i-1,y+Math.round((i+8)/3)+2,64)
  l(x,y+16,x-5,y+23,64)
 }
 cable(0,52,113,41,12,64);cable(113,41,204,15,8,64)
 cable(113,43,204,21,11,64)
 // Near facades. Recessed lintels and divided panes below the eaves.
 for(let x of [0,144]){
  let u=x?104:112
  r(x,128,u,34,65);r(x,130,u,30,67)
  for(let i=x+8;i<x+u-9;i+=31){
   r(i-3,143,21,20,66);r(i-2,145,18,16,68)
   b(i,146,14,22,49,41);r(i+2,147,4,14,115);r(i+8,147,4,14,50)
   r(i,151,14,2,41)
   r(i-3,143,20,1,69);r(i-2,144,18,1,65)
  }
  layers(x,131,u,[40,41,41,65,65,66,67,65,68,66])
  let sx=x?148:104
  uprights(sx,132,28,[40,67,90,89,49,40])
  for(let j of [136,152])layers(sx-1,j,8,[40,90,49,40])
 }
 // Each red tile is one cluster, with a darker overlap and occasional
 // chipped edges. Broken highlights keep the courses from reading as a grid.
 for(let origin of [0,144]){
  let u=origin?100:112
  for(let j=0;j<11;j++){
   for(let i=-1;i<=u/8;i++){
    let tx=origin+i*8+(j&1?4:0),ty=64+j*6
    let type=pick(9),glint=pick(7)
    for(let dy=0;dy<6;dy++)for(let dx=0;dx<8;dx++){
     let x=tx+dx,y=ty+dy
     if(x<origin||x>=origin+u)continue
     let cast=x-(y-96)
     let shade=((cast>=47&&cast<81||cast>=143&&cast<177)&&y<110&&y>90)||(y<85&&x>193+(y-75))||(x<y-116)||(x>229+(125-y)/2)
     let tones=shade?[41,105,57,107,108]:[97,98,99,100,101]
     let tint=(dy==5&&dx>0&&dx<7)?1:dx==7?2:dx==0&&dy!==5?3:type==0?3:2
     if(dy==4&&dx<6&&type!==3)tint=3
     if(dy==4&&glint<2&&dx>0&&dx<4)tint=4
     if(dx==0&&dy>2&&type<3)tint=2
     if(dy==0&&dx==6&&type!==1)tint=1
     p(x,y,tones[tint])
    }
   }
  }
  layers(origin,60,u,[40,101,100,99,98,97])
  for(let x=origin+1;x<origin+u;x+=11){r(x,61,1,4,98);r(x+1,61,1,3,101)}
  layers(origin,127,u,[98,97,40,90,49,40])
  for(let x=origin+12;x<origin+u-2;x+=26)uprights(x,129,4,[40,115,49,40])
  let side=origin?origin-2:origin+u-3
  uprights(side,60,74,[40,68,90,49,40])
  for(let y of [64,92,124])layers(side,y,5,[89,40,91])
 }
 // A few patched tiles.
 for(let [x,y] of [[3,80],[36,117],[80,71],[83,77],[186,112],[214,98]]){
  r(x,y,5,1,75);r(x+1,y+1,4,1,100);r(x+2,y+1,2,1,76)
  r(x+1,y+2,4,1,98)
 }
 // Bridge over the alley. Ends rest on the gutters and retain nail heads.
 for(let [x,y,u] of [[99,112,56],[102,118,58],[98,124,59]]){
  b(x,y,u,7,75,40);r(x+1,y+1,u-2,1,78);r(x+1,y+4,u-2,1,74)
  r(x+1,y+5,u-2,1,72)
  for(let xx of [104,151]){p(xx,y+2,72);p(xx,y+3,77)}
  r(x+7,y+3,10+pick(16),1,74);r(x+32,y+2,5+pick(9),1,76)
 }
 // Stacks of weathered brick with different chimney pots.
 function chimney(x,y,count){
  let u=32
  r(x-1,94,34,3,40);r(x+1,97,32,1,97)
  b(x,y,u,96-y,98);r(x+2,y+1,22,94-y,74);r(x+24,y+1,7,94-y,97)
  for(let j=y+3,n=0;j<94;j+=4,n++){
   r(x+1,j,23,1,98)
   for(let i=0;i<3;i++){
    let t=x+2+8*i+4*(n%2)
    r(t,j-3,1,3,98)
    if(t<x+18&&pick(3)==0)r(t+1,j-3,6,3,pick(3)==0?99:75)
   }
   r(x+25,j-1,6,1,41)
   p(x+25+pick(5),j-2,105)
  }
  r(x+1,y+2,1,92-y,100)
  layers(x,y+3,32,[40,97,98])
  layers(x-2,y-2,36,[40,68,70,67,65,40]);r(x-2,y-1,1,4,40);r(x+33,y-1,1,4,40)
  for(let [i,v] of count){
   b(x+i,y-v,7,v,65)
   r(x+i+1,y-v+1,2,v-2,67);r(x+i+1,y-v+2,1,v-3,68);r(x+i+5,y-v+1,1,v-2,41)
   layers(x+i-1,y-v,9,[40,65,41]);r(x+i-1,y-v+1,2,1,68);r(x+i+1,y-v,5,1,41)
  }
  layers(x-1,92,34,[97,67,65,40])
  // Pale flaked mortar along the sunny corner and soot on the return.
  for(let [dx,dy] of [[1,9],[1,13],[2,13],[8,14],[16,20],[13,27],[22,22]]){
   r(x+dx,y+dy,2,1,100);p(x+dx,y+dy-1,75)
  }
  r(x+24,y+5,7,6,41);r(x+28,y+11,2,5,41);p(x+25,y+12,41)
  r(x+1,93,10,1,68)
 }
 chimney(48,53,[[1,15],[11,20],[23,13]])
 chimney(144,58,[[5,19],[18,14]])
 // End dormer. Open black sash, raised panes, broken glass, and a strip
 // of yellow cloth hung over the sill are readable from the opposite roof.
 for(let j=0;j<14;j++)r(213-2*j,6+j,7+4*j,57-j,40)
 b(191,18,51,50,69);r(193,20,46,43,70);r(194,24,44,8,69)
 for(let j=0;j<12;j++)r(215-j*2,10+j,3+4*j,8,69)
 for(let [j,c] of [[0,40],[1,76],[2,75],[3,98],[4,40],[5,41]])path(c,184,21+j,216,5+j,241,18+j)
 for(let i=0;i<13;i++){let x=194+pick(44),y=25+pick(38);r(x,y,2+pick(4),1,68);p(x-1,y+1,68)}
 b(201,23,30,43,65);b(203,24,26,40,112,67);r(205,26,22,36,48)
 r(205,38,22,3,112);r(205,42,4,16,49);r(225,41,2,21,49)
 for(let x of [205,216]){b(x,26,11,11,115,68);r(x+1,27,8,3,116);l(x+2,34,x+8,28,117);l(x+4,34,x+8,30,116)}
 layers(203,36,26,[69,91,41,112])
 // One stubborn bit of glass remains in the broken lower sash.
 stamp(221,40,`
 .....l
 ...psl
 ..pskl
 psskkl
 ..pkkl
 ....pk
 .....p`,{l:90,p:117,s:115,k:114})
 // Sun catches the flashing and a few cracks in the stucco.
 path(67,192,42,195,43,194,46,196,49,195,54)
 path(67,237,36,235,35,234,31,231,29)
 r(193,30,1,9,71);r(199,39,1,18,71);r(201,24,1,12,69)
 r(213,17,5,1,68);r(218,19,2,1,68)
 layers(198,62,36,[40,71,69,67,65,40])
 r(202,62,2,3,66);r(227,62,2,3,66)
 stamp(211,61,`
 .ddddddddd...
 dyyyyyyhhhd..
 dyyhhhhyyd...
 .dyyyhhhyd...
 .dyyyhhhyd...
 .dcyyyhhhd...
 .dcyyyyhhd...
 .dcydcyyhd...
 .ddd.dyyhd...
 .....dchd....
 ......dd.....`,{d:72,c:75,y:61,h:62})
 // Loose fragments from the broken panes and terracotta.
 for(let [x,y] of [[201,69],[204,71],[231,75],[179,104],[19,108],[88,78],[37,89]]){
  let glass=x>200
  r(x,y+1,4,1,97);r(x,y,3,1,glass?116:75);p(x+2,y-1,glass?118:76)
 }
 cable(-1,139,105,153,7,40);cable(105,153,149,143,8,40);cable(149,143,240,154,7,40)
 emit('rooftops')
 // Freight room. Blue-grey flaking plaster, broad timber floorboards
 // and the last patch of sun reaching across the floor from the entry.
 start(240,160,112)
 r(0,1,240,64,49);r(0,13,240,14,50)
 r(11,10,114,16,115);r(6,27,116,34,50)
 layers(0,24,126,[114,49,49,114])
 for(let i=0;i<80;i++){
  let x=pick(240),y=12+pick(47),c=a[x+y*w]
  if(c===115)c=114
  else if(c===50)c=49
  else c=48
  r(x,y,1+pick(5),1,c)
  if(i%2===1)r(x+1,y+1,1+pick(2),1,c)
 }
 layers(0,60,240,[49,48,49,48,112])
 layers(0,0,240,[112,112,48,49,48,112,112,48])
 // Pipework at the ceiling, overhead cable, conduit to the call box.
 for(let y of [3,9]){
  layers(0,y,240,[48,114,49,48])
  for(let x of [36,90,132,206])uprights(x,y-1,6,[112,114,48])
 }
 cable(3,7,82,8,8,112);cable(57,9,135,6,18,48);cable(57,9,135,6,15,48)
 cable(179,9,244,12,10,112)
 r(78,8,2,56,48);r(77,10,1,49,49);r(74,31,8,13,48)
 b(73,30,8,12,114,48);r(75,33,4,5,49);r(75,33,4,1,66);p(78,39,61)
 uprights(119,6,59,[112,115,114,49,48,112])
 for(let y of [15,49])layers(118,y,8,[48,115,49,112])
 // Backlit entry window. One sash lifted. Tiny fragments of the skyline
 // are just visible through the dusty glass. It is the light source.
 b(6,14,52,48,48,49);b(7,15,49,43,67,48);b(9,17,45,39,117,49)
 r(10,18,43,11,119);r(10,28,43,11,94);r(10,38,43,17,70)
 for(let [x,y,u] of [[10,38,7],[17,33,9],[26,40,16],[40,35,12]]){
  r(x,y,u,54-y,91);r(x,y,u,1,92)
  for(let i=x+1;i<x+u-2;i+=4)for(let j=y+2;j<53;j+=6)r(i,j,2,4,90)
 }
 for(let x of [10,21,32,43]){l(x+1,27,x+8,20,118);l(x+2,28,x+9,21,118)}
 for(let x of [20,31,42])uprights(x,17,x==42?39:15,[49,65])
 for(let y of [29,31])layers(9,y,45,[49,65])
 layers(7,54,49,[65,91,115,49,48,48])
 uprights(45,31,23,[49,114,49])
 layers(44,42,10,[49,66])
 // Rising freight gate, steel guide rails and a battered warning stripe.
 for(let x of [124,198]){
  r(x,1,15,66,112)
  uprights(x+1,3,62,[114,115,50,50,50,50,50,50,50,50,49,49,48])
  layers(x+1,6,13,[48,49,49]);layers(x+1,24,10,[114,114,49])
  for(let [i,j,u] of [[1,27,3],[2,29,2],[3,44,6],[2,45,4],[8,34,2],[1,56,2],[4,54,2]]){
   r(x+i,j,u,1,49);p(x+i,j+1,66)
  }
  layers(x,60,15,[48,114,49,49,48,112])
 }
 b(138,1,61,65,48,112);r(141,6,56,60,112)
 for(let x of [139,195])uprights(x,7,58,[49,114,48])
 layers(137,1,63,[112,114,49,48,112,48])
 r(143,12,52,52,48);r(144,14,50,45,22)
 for(let y of [15,26,49,55]){
  layers(144,y,50,[50,48,49])
  for(let x of [145,191])p(x,y+2,51)
 }
 for(let [x,y,u] of [[152,24,7],[155,23,5],[169,32,3],[183,23,4],[147,52,9],[149,53,3],[176,46,4],[181,46,3]])r(x,y,u,1,49)
 for(let x of [147,162,177]){
  b(x,36,13,9,112,48);r(x+1,37,11,5,91)
  for(let i=3;i<12;i+=3)r(x+i,37,1,7,49)
  r(x+1,40,11,1,49);r(x+2,41,1,2,115)
 }
 layers(144,59,50,[48,49,48,112,112])
 layers(141,63,56,[112,115,49,48])
 for(let i=0;i<51;i++)for(let j=0;j<4;j++)p(143+i,8+j,((i+j)%8)<4?61:48)
 layers(157,1,24,[48,51,53,55,53,51,48])
 r(155,2,2,4,114);r(181,2,2,4,114)
 r(132,6,2,43,48);r(132,7,1,42,114)
 b(129,41,8,13,114,112);r(131,43,4,8,48);q(131,44,4,4,58);r(132,44,2,2,125);p(132,44,127)
 p(132,49,51);p(133,49,51)
 // Floor lighting follows the window mullions. A pale strip at the gate
 // connects the lamp high above it with the threshold.
 for(let y=65;y<160;y++)for(let x=0;x<240;x++){
  let j=y-65,s=x-Math.floor(j*.82)
  let band=s>=9&&s<54&&s!==42&&s!==43
  if(j>47&&((s-9)%11<2))band=false
  if(j<9||j===48||j===49||j>78)band=false
  let edge=x<10||x>227||j>84||j<5
  let plank=(j%8===0||((x+17*Math.floor(j/8))%60)===0)
  let c=band?(plank?65:67):edge?(plank?112:48):(plank?48:49)
  if(!band&&!edge&&(j<31&&x>145-j/2&&x<193+j/2))c=plank?49:50
  if(x>=64+Math.max(0,y-94)*.82&&x<96+(y-80)*.82&&y<=105&&y>=80)c=plank?112:48
  if(x>=192+Math.max(0,y-142)*.82&&x<224+(y-128)*.82&&y<=150&&y>=128)c=plank?112:48
  p(x,y,c)
 }
 for(let i=0;i<220;i++){
  let x=pick(238),y=66+pick(93),u=1+pick(8),c=a[x+w*y]
  if(c===48||c===112||c===65)continue
  for(let i=0;i<u&&a[x+i+w*y]===c;i++)p(x+i,y,c+(i%3===0&&i>2?0:x%3===0?1:-1))
 }
 // Threshold, safety markings and control panel.
 layers(138,63,61,[48,115,114,49,112])
 for(let x=141;x<194;x+=5)r(x,65,3,1,48)
 for(let x of [11,56,118,211])r(x,64,10,1,48)
 // Vertical steel supports are confined to the borders of the room.
 for(let x of [-5,224]){
  r(x,0,21,146,112)
  uprights(x+2,0,141,[48,49,114,49,50,50,50,49,49,49,48,48,114,49,48,48])
  for(let y of [4,42,114,131]){
   layers(x+1,y,19,[112,114,49,49,48,112])
   for(let i of [3,15]){r(x+i,y+2,2,2,48);p(x+i,y+2,115)}
  }
  layers(x-1,140,22,[48,114,49,48,48,112,112]);r(x-1,146,21,4,112)
 }
 function crate(x,y,cool=false){
  let mid=cool?64:72, lit=cool?65:43, edge=cool?66:44, hi=cool?67:69
  b(x,y,32,31,mid,112)
  r(x+1,y+1,30,7,lit)
  for(let i=3;i<=27;i+=5)r(x+i,y+1,1,6,mid)
  r(x+1,y+1,30,1,edge)
  for(let i=5;i<30;i+=5)r(x+i,y+9,1,20,41)
  for(let i=0;i<22;i++){
   let xx=x+4+i,yy=y+26-Math.floor(i*.8)
   r(xx,yy,1,5,40);r(xx,yy,1,3,lit);p(xx,yy,edge)
  }
  for(let i of [1,27])uprights(x+i,y+8,20,[edge,lit,lit,41])
  layers(x+1,y+7,30,[edge,lit,lit,41]);layers(x+1,y+26,30,[edge,lit,lit,41])
  for(let xx of [3,28])for(let yy of [8,28])p(x+xx,y+yy,72)
  r(x+5,y+12,6,5,69);r(x+6,y+13,4,1,65);r(x+6,y+15,2,1,66)
 }
 crate(84,32,true);crate(64,64);crate(192,112,true)
 // A folded tarpaulin and a few loose pages.
 layers(63,62,33,[48,50,51,49,50,49])
 r(84,65,11,8,49);r(85,67,7,4,50);r(91,66,2,7,48);r(86,70,2,3,51)
 for(let [x,y] of [[32,82],[46,119],[108,72],[20,139],[163,129],[170,126]]){
  let light=a[x+w*y]>=65
  r(x,y,7,3,light?69:115);r(x+1,y+3,6,1,light?67:114);r(x+2,y+1,3,1,light?67:114)
 }
 // Softly worn hatch lines, kept outside the route.
 for(let x=13;x<224;x+=6)for(let j=0;j<4;j++)r(x-j,150+j,3,1,64)
 layers(0,155,240,[112,49,48,112,112])
 emit('warehouse')
 // The top slab of the elevator door slides upwards. Reveal rows of the
 // interior from the bottom up for the opening animation.
 start(52,52,112)
 r(1,0,50,51,49);r(4,1,44,45,51);r(7,3,38,40,52)
 layers(8,2,36,[53,55,118,53,51]);layers(7,6,38,[50,49])
 for(let x of [3,45])uprights(x,0,46,[48,114,49,48])
 for(let x of [7,25,44])uprights(x,8,35,[50,51])
 layers(7,30,38,[51,50,49,50,51]);layers(7,40,38,[51,50,48])
 for(let i=0;i<8;i++){
  let d=Math.floor(i/2);r(7-d,43+i,38+d*2,1,115)
  for(let x of [15,26,37])p(x,43+i,114)
 }
 for(let x of [2,49])l(x,0,x==2?17:34,5,49)
 for(let x of [7,44])l(x,5,x===7?24:27,1,50)
 layers(0,50,52,[49,112])
 emit('freightOpen')
 // Fast patrol helicopter. Tail fan, beacon and main rotor have separate
 // exposures. The fuselage is anchored on the same pixels in both.
 const frames=[]
 for(let t=0;t<2;t++){
  start(64,32,0)
  const heli={'#':112,d:48,b:49,g:114,s:115,l:116,w:118,r:58,o:60,y:127,m:50,k:51}
  if(t===0){
   path(48,11,4,17,4,39,5,59,5,63,6)
   path(114,8,4,12,4,30,5);path(49,25,6,42,6,60,5)
   l(32,3,42,7,48)
   l(2,4,11,12,48);l(2,12,11,4,48)
  }else{
   path(48,19,1,37,5,55,9)
   path(114,18,9,35,5,54,1);path(48,14,10,35,6,55,2)
   l(6,2,6,14,48);l(0,8,12,8,48)
  }
  layers(34,4,7,[48,115,112]);uprights(36,6,4,[112,114,112])
  stamp(2,5,`
 .#####.........................
 .#ssg#.........................
 ..#lb#.........................
 ..#sg##........................
 ...#gb#........................
 ...#db##.......................
 ....#ggg#####..................
 ....##bgggggg#########.........
 .....##ddbbgggssssssgg####.....
 ......#dddbbbbbbbbbggggg##.....
 ......###dddddddddddbbbbb#.....
 .....##dg###########ddddd#.....
 ....#ggd##..........#####......
 ....####.......................`,heli)
  stamp(18,8,`
 ............############..................
 .........###gssslsssbbbg###...............
 .......##ssggggggggbbbbdddb##.............
 ......#sggg####ggbbddgggggbbb##...........
 .....#sbbb#sssg####ddbbbbbgggbb##.........
 ....#gbbd#gggbdbbbd#####dddbbbbb##........
 ..##gbbb##bbdddbbbd#sssg########bg#.......
 .#sgbbb#ggdddddggbd#ggbbdb#kslwb#bg#......
 #gbbbdd#bbdddbbbbdd#bbdddb#bmkksb#gg#.....
 #bbbddd#dddbbbddd###dddbdd#dbmmkkb#bg#....
 .#dddbbb###bbbbddbbb####dd##########bb#...
 ..##bbddggg#####dddddbbbddggggsssggssb#...
 ....##dgssgddddd#####dddbbbbdgbbgggggbb#..
 ......#sbbbdbbggggggb####dddbbbddbbbbbb#..
 .......#bbddbbdbbbddd#..#ddddddd###dddg#..
 ........#ddddd#######....##ddddd#ro#dd#...
 .........#####.............######oy###....
 .............................#######......
 ..............................#db#........
 ..............................#ggg#######.
 ...............................##########.`,heli)
  r(5,7,3,3,48);p(6,8,115);p(7,8,114)
  p(4,5,t===0?125:58);p(51,23,t===0?127:60);p(51,24,t===0?126:58)
  frames.push(a)
 }
 emit('gunship',Buffer.concat(frames))
})()
