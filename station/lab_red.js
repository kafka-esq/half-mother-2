// Kleiner's lab and the transmission bay. All coordinates are LCD pixels.
// Cabinet rectangles are interchangeable at (48,0). The matching drawers,
// green enamel and ribbed lamps belong to the same improvised workshop.
;(()=>{
 let seed=6842
 const roll=n=>{seed=seed*16807%2147483647;return seed%n}
 const rows=(x,y,u,z)=>z.forEach((c,i)=>r(x,y+i,u,1,c))
 const bars=(x,y,v,z)=>z.forEach((c,i)=>r(x+i,y,1,v,c))
 const bolt=(x,y)=>{r(x,y,2,2,48);p(x,y,91)}
 function duct(x,y,u){
  rows(x,y,u,[48,115,114,49,48])
  for(let i=x+7;i<x+u-2;i+=29)bars(i,y-1,7,[48,115,48])
 }
 function lamp(x,y,u){
  q(x,y,u,6,48);r(x+2,y+1,u-4,4,69)
  r(x+3,y+2,u-6,2,119)
  for(let i of [4,u-6])r(x+i,y+1,1,4,91)
 }
 function brick(cool){
  start(240,160,cool?49:65)
  for(let y=0;y<63;y++)for(let x=0;x<240;x++){
   let lip=y%5===0||(x+(Math.floor(y/5)%2)*13)%25===0
   let lit=Math.abs(x-(cool?206:143))+y*.36
   let t=lit<19?4:lit<29?3:lit<43?2:1
   if(y>46||x<22||x>228)t--
   let c=cool?[48,49,50,66,68][t]:[64,65,66,67,68][t]
   if(lip&&(y<12||y>41||x<66||x>192))c=c===64?41:c===48?48:c-1
   p(x,y,c)
  }
  for(let i=0;i<114;i++){
   let x=roll(238),y=roll(59),c=a[x+w*y]
   r(x,y,1+roll(4),1,c===48?48:c===64?41:c-1)
  }
  rows(0,58,240,[64,49,48,48,112,49])
  for(let y=64;y<160;y++)for(let x=0;x<240;x++){
   let edge=Math.abs(120-x),dist=Math.max(0,y-110)
   let shade=(edge>106||y<68||y>141)?2:edge>92||y<73||y>136?1:0
   let c=cool?[90,89,114][shade]:[68,67,66][shade]
   if(cool&&Math.abs(x-120)+dist<70)c=115
   let key=(x+8)%16
   if(y%12===3||key===0)c=cool?(c===115?114:89):c-1
   else if(y%12===4&&key>0)c=cool?(c===115?90:91):c+1
   if(y>147)c=cool?114:65
   p(x,y,c)
  }
  for(let i=0;i<65;i++){
   let x=roll(235),y=70+roll(74),c=a[x+w*y]
   if(c===115||c===114)continue
   r(x,y,2+roll(3),1,c-1)
  }
  rows(0,0,240,[48,49,114,48])
  for(let x of [0,227]){
   bars(x,0,146,[112,48,49,114,49,49,49,48,48,49,114,48,112])
   for(let y of [16,51,128])rows(x,y,13,[112,114,49,48,112])
  }
  // Open left passage, matching the width of a walking sprite.
  r(0,89,13,27,cool?114:66)
  rows(0,88,13,[48,65]);rows(0,114,13,[49,48])
  for(let x=1;x<13;x+=4)r(x,91,1,23,cool?49:65)
  rows(0,148,240,[48,90,49,48,112,48,49,49,48,112,112,48])
 }
 function paper(x,y,c=93){
  r(x,y+1,9,5,65);r(x+1,y,8,5,c);r(x+2,y+1,5,1,91);r(x+2,y+3,3,1,91)
 }
 function cabinet(phase){
  start(48,64,48)
  r(1,3,46,57,49)
  for(let x of [3,37])bars(x,2,58,[48,51,50,50,49,49,48,112])
  rows(0,0,48,[112,51,50,48,49,48])
  rows(0,58,48,[48,51,50,49,48,112])
  if(!phase){
   // A pair of dented olive lockers with recessed sliding handles.
   for(let x of [1,24]){
    b(x,5,23,54,52,48);r(x+1,7,21,49,51)
    r(x+2,8,1,46,52);r(x+20,7,2,50,50)
    for(let y of [10,13,16,49,52])rows(x+5,y,12,[49,52])
    for(let y of [21,43]){r(x+2,y,3,1,50);p(x+4,y-1,50)}
    b(x+(x===1?16:3),26,4,12,49,50)
    r(x+(x===1?17:4),27,1,8,91)
   }
   b(5,25,9,8,93,50);r(6,26,7,2,107);r(7,30,5,1,67)
   r(34,36,8,1,50);r(33,37,4,1,50)
   r(22,5,1,54,49)
  }else{
   for(let x of [1,42])bars(x,5,54,[48,52,51,50,48])
   for(let x of [8,36])bars(x,9,48,[48,114,49,112])
   r(12,11,24,44,48)
   for(let j of [10,55]){
    o(24,j,17,4,112);o(24,j-1,15,3,50);o(24,j-1,10,2,51)
   }
   if(phase===1){
    // Amber backlight behind the armour, brightest at the chest cell.
    o(24,30,13,22,72);o(24,27,12,17,74);o(24,25,11,13,75)
    o(24,22,9,9,61);o(24,22,7,7,62)
   }
   r(9,13,1,39,116);r(38,13,1,39,115)
   r(10,14,1,11,117);r(37,40,1,8,91)
   rows(13,7,23,[48,51,93,94,50])
   if(phase===1){
    // Separate grey shoulder yoke, battery, inset rubber, orange thigh
    // guards, segmented gauntlets and heavy boots, on a hanger.
    stamp(11,11,`
 ..........######..........
 .........#gggggg#.........
 ........#g######g#........
 ......##gg#dddd#gg##......
 ....##WWWss####ssWWW##....
 ...#WGGGggssssssggGGGW#...
 ..#WGGGggooooooooggGGGW#..
 ..#GGGggoYYYYYYYYoggGGG#..
 ..#GGgggoYWWWWWWYogggGG#..
 .#gggsssoYWWWWWWYosssggg#.
 .#ggssddoYWWWWWWYoddssgg#.
 .#ssdd#doYYYYYYYYod#ddss#.
 .#doo#.#dooooooood#.#ood#.
 .#oYo#.#ssddddddss#.#oYo#.
 .#ooR#..#gggggggg#..#Roo#.
 .#RRd#..#sdddddds#..#dRR#.
 .#ggg#..#ssssssss#..#ggg#.
 .#sdd#..#gggggggg#..#dds#.
 .#ood#.#doooYYoood#.#doo#.
 .#oYR#.#oRooooooRo#.#RYo#.
 .#ood#.#RddoYYoddR#.#doo#.
 .#RRd#.#ooRddddRoo#.#dRR#.
 .#dss#.#YoodssdooY#.#ssd#.
 .#ssd#.#Yood##dooY#.#dss#.
 ..###..#ooRd##dRoo#..###..
 .......#ooRd##dRoo#.......
 .......#RRsd##dsRR#.......
 .......#ssgd##dgss#.......
 .......#gggd##dggg#.......
 .......#sdsd##dsds#.......
 .......#oRsd##dsRo#.......
 .......#Rdsd##dsdR#.......
 .......#dssd##dssd#.......
 .......#ggsd##dsgg#.......
 .......#ssdd##ddss#.......
 ......#ggssd##dssgg#......
 .....#ggssdd##ddssgg#.....
 .....#ssdddd##ddddss#.....
 ......######..######......`,{'#':112,d:48,s:114,g:90,G:117,W:119,o:60,R:59,Y:62})
    r(21,19,6,3,119)
    // A glint crossing the lit cell, and amber reflected in the glass.
    r(19,19,5,1,119);r(20,17,1,5,119);p(17,19,62)
    r(11,21,1,7,75);r(36,21,1,6,75)
    for(let [x,y] of [[11,13],[33,15],[34,39]]){l(x,y+3,x+2,y,116);p(x+1,y+4,115)}
    for(let x of [12,35])r(x,18,1,8,62)
    r(19,53,11,1,75);r(22,53,5,1,61)
   }else{
    bars(22,11,40,[49,114,49,48])
    for(let y of [19,40])rows(15,y,18,[48,114,49])
   }
   rows(8,55,32,[48,114,49,48]);rows(16,58,16,[49,50])
   p(38,59,62)
  }
  emit(['cabinetClosed','cabinetOpen','cabinetEmpty'][phase])
  return a
 }
 let closed=cabinet(0);cabinet(1);cabinet(2)
 // Screens use simpler two-tone marks on glass, readable alongside actors.
 function scope(x,y,u,v,amber=false){
  let [d,m,g,f]=amber?[97,74,60,62]:[48,82,84,86]
  b(x,y,u,v,49,112);q(x+2,y+2,u-4,v-4,d)
  r(x+3,y+3,u-6,v-6,m)
  let mid=y+(v>>1)
  let mode=(y+x)%5
  if(mode===0||mode===4){
   for(let i=3;i<u-3;i++)p(x+i,mid+Math.round(Math.sin((i-3)*.58)*2),i<6?g:f)
  }else if(mode===1){
   for(let i=1;i<4;i++)r(x+4,y+2+i*2,Math.min(u-7,i*2+2),1,i===2?g:f)
  }else{
   r(x+3,mid,u-6,1,g)
   for(let j=0;j<5;j++){let x1=x+Math.floor(u/2)-2+j;r(x1,mid+[0,-2,-1,0,0][j],1,[1,3,4,2,1][j],f)}
  }
  p(x+u-3,y+v-2,f)
 }
 function rack(x,y,u,v){
  b(x,y,u,v,49,112);bars(x+1,y+1,v-2,[114,48]);bars(x+u-3,y+1,v-2,[48,114])
  for(let j=y+4;j<y+v-4;j+=8){
   rows(x+3,j,u-6,[114,48,48,48,49,112])
   r(x+5,j+2,4,1,90);p(x+u-6,j+2,j%3===0?61:52)
  }
 }
 function rug(){
  // A woven medallion rug. Small repeats at the hem, a quieter field
  // around the denser floral forms for people's shoes and shadows.
  const cy=104
  for(let i=0;i<2;i++){
   let x=i?173:51
   for(let y=78;y<131;y+=2)r(x,y,4+(y%5===0?1:0),1,69)
  }
  for(let [n,c] of [[0,72],[1,75],[2,97],[3,106],[6,97],[7,75],[8,98],[9,107]]){
   r(55+n,76+n,118-2*n,56-2*n,c)
  }
  for(let x=60;x<171;x+=8)for(let y of [80,127]){
   r(x-2,y,5,1,97);r(x-1,y-1,3,3,97);p(x,y,76);p(x+4,y,75)
  }
  for(let y=87;y<125;y+=6)for(let x of [59,168]){r(x-1,y,3,1,97);r(x,y-1,1,3,97);p(x,y,75)}
  for(let x=71;x<164;x+=14)for(let y of [91,116]){
   r(x-2,y,5,1,106);r(x,y-2,1,5,106);p(x,y,75);p(x-4,y,108);p(x+4,y,108)
  }
  for(let [x,u] of [[79,11],[114,24],[149,11]]){
   for(let i=-u;i<=u;i++)for(let j=-14;j<=14;j++){
    let d=Math.abs(i)+Math.abs(j)*(u===24?1.7:1.3)
    if(d>u)continue
    let c=d>u-2?98:d>u-3?75:d>u-6?106:d>u*.53?97:74
    if(Math.abs(i)===Math.abs(j))c=75
    if(Math.abs(i)<2||Math.abs(j)<2)c=106
    p(x+i,cy+j,c)
   }
   r(x-2,cy,5,1,75);r(x,cy-2,1,5,75);p(x,cy,76)
  }
 }
 brick(false)
 rug()
 // Wires and corner desk, a small bank of patched-together oscilloscopes.
 duct(5,1,77);cable(10,1,52,8,13,48);cable(7,3,49,12,10,48)
 rack(0,12,26,54);rack(25,8,21,57)
 for(let j=0;j<3;j++)scope(3,16+j*14,20,13,j===1)
 scope(27,14,17,13);scope(27,41,17,16,true)
 for(let x of [3,10,17,24,31])r(x,60,4,1,50)
 paper(34,28,70)
 for(let j=0;j<64;j++)closed.copy(a,48+j*240,48*j,48*(j+1))
 // Whiteboard with hand-scrawled waveforms, field arrows and a red circle.
 b(105,8,64,32,65,48);r(107,10,60,27,92);r(108,11,58,25,93)
 for(let x=113;x<132;x++)p(x,20+Math.round(4*Math.sin((x-114)*.5)),82)
 r(112,14,1,14,90);r(111,20,22,1,90)
 l(113,14,115,16,90);l(112,14,110,16,90)
 for(let i=0;i<3;i++){
  r(113,29+i*2,7+i*2,1,89);r(123+i*2,29+i*2,3,1,90)
 }
 for(let [x,y] of [[139,16],[154,23],[138,30]]){
  o(x,y,4,3,82);o(x,y,3,2,93);p(x,y,107)
 }
 l(143,17,149,21,82);l(149,25,143,28,82);l(139,20,139,26,82)
 for(let x of [157,160,163])r(x,31,2,1,89)
 o(154,23,8,6,107);o(154,23,7,5,93);o(154,23,4,3,82);o(154,23,3,2,93);p(154,23,107)
 r(117,37,7,1,82);r(127,37,5,1,106)
 r(157,11,7,6,70);p(160,11,107);r(159,13,4,1,66)
 lamp(114,0,43)
 // Plywood desk with manuscript, coffee, binders, and an ageing CRT.
 b(98,49,76,16,72);rows(98,47,76,[40,68,69,69,68,44,43,72])
 for(let x of [100,120,151]){
  b(x,54,16,10,65,48);r(x+1,55,14,1,67);r(x+6,57,5,2,48);r(x+6,57,4,1,91)
 }
 for(let i=0;i<6;i++){
  let x=99+i*4,y=37+(i%3)*2,c=[50,107,65,82,66,51][i]
  b(x,y,5,50-y,c,48);r(x+1,y+3,3,2,91);p(x+2,46,48)
 }
 q(130,46,9,5,48);r(131,47,7,3,90)
 b(125,34,20,14,91,48);q(127,36,15,10,48);q(128,37,13,8,50)
 r(130,38,5,1,85);r(130,40,9,1,84);r(130,42,7,1,85);p(143,45,23)
 r(124,50,18,2,91);r(126,50,14,1,116)
 paper(146,47);paper(150,45)
 for(let [y,c] of [[48,82],[45,98],[42,50]]){b(157,y,13,4,c,48);r(158,y+1,9,1,92)}
 stamp(119,44,`.....S.. ...S.... WWWWWGG. WGGGG.G. WGGGGGG. .GGGG...`,{W:94,G:91,S:117})
 // Desk lamp. Angled arm and a broad hood over the manuscripts.
 r(164,39,9,4,48);r(165,40,6,1,90)
 l(169,38,172,27,48);l(170,38,173,27,48)
 l(172,27,158,31,48);l(172,28,158,32,48)
 q(170,25,5,5,48);p(172,27,91)
 stamp(151,30,`
 .....##.....
 ....#sg#....
 ...#bggg#...
 ..#bggggg#..
 .#bbbbbbbb#.
 #ssgggggsss#
 .#WWWWWWWW#.
 ..########..`,{'#':48,b:49,g:50,s:52,W:94})
 // Open passage under an ice-blue light and a swipe lock.
 b(181,9,37,56,50,48);b(184,12,31,52,48,114)
 r(186,15,27,48,112);r(188,18,23,43,49)
 for(let j=0;j<17;j++)r(189-Math.floor(j/4),46+j,21+Math.floor(j/4)*2,1,j<6?114:j<13?115:116)
 bars(188,18,26,[114,50,49]);bars(208,18,26,[50,114,48])
 rows(184,62,32,[49,115,49,48])
 lamp(189,7,21)
 b(218,34,8,14,50,48);r(220,36,4,3,85);r(220,41,3,1,48);p(221,44,61)
 // A cable roll, loose notes, a tipped-over pen. Leave all upper tiles open.
 for(let y of [137,141,144])cable(11,y-9,65,y,4,48)
 for(let i of [0,1]){o(71,141,13-i*3,5-i,48);o(71,141,12-i*3,4-i,65)}
 bars(66,136,11,[48,114,48]);bars(75,136,11,[48,114,48])
 for(let [x,y] of [[17,69],[30,75],[43,132],[153,138],[181,120]])paper(x,y)
 l(189,126,194,124,82);p(195,124,90)
 for(let x of [7,198,222]){b(x,143,26,17,49,48);rows(x+1,144,24,[114,50,50,49,48]);r(x+5,150,15,5,48);r(x+7,151,9,1,115)}
 emit('labRed')
 // Transmission bay. The cold half of the palette separates the room
 // from the rug and the ember-coloured suit in the workshop.
 brick(true)
 // Insulated feeds from the gallery, and clay-coloured brick in the
 // reflection from the rack of orange diagnostic displays.
 duct(0,2,76)
 for(let j=0;j<5;j++)cable(4,j,87,j-4,16,[48,75,61,75,48][j])
 for(let j=0;j<4;j++)cable(24,j-2,78,j+4,6,[48,115,114,48][j])
 rack(3,24,20,41);rack(23,15,23,50);rack(46,10,27,55)
 scope(6,29,14,12);scope(26,19,17,15)
 for(let j=0;j<3;j++)scope(49,27+j*12,19,11,true)
 // Secondary CRT carrying an intermittent image of the remote station.
 b(47,8,25,19,114,112);q(49,10,21,14,48);q(50,11,19,12,50)
 r(51,12,9,5,51);r(52,13,6,2,52);r(64,12,3,9,49)
 stamp(53,11,`
 ....####....
 ...#WWWW#...
 ...#mmWs#...
 ...#sffF#...
 ...#ssss#...
 ....#ss#....
 ..##ttta##..
 .#WsataaaW#.
 #WWaattaaWW#
 #WWaaaaaaWW#
 #WWaaaaaaWW#`,{'#':48,W:91,m:49,f:68,F:69,s:67,t:52,a:22})
 r(68,24,2,1,53);paper(18,37,70)
 for(let i=0;i<3;i++)cable(9+3*i,64,71,55+i*2,9+i*2,48)
 // Substation right. Two permanent leads and a third socket for the
 // player's cable. Its loose head is a movable object in the field.
 lamp(179,1,45)
 for(let x of [162,166,209,214,221])bars(x,0,40,[48,67,65,48])
 duct(163,10,77)
 b(156,28,42,23,65,48);b(157,29,40,21,114,48)
 r(158,30,38,2,90);r(159,33,36,15,49)
 for(let x of [162,172,184]){
  o(x,42,5,6,112);o(x,42,4,5,90);o(x,42,3,4,48)
  q(x-2,31,5,5,48);r(x-1,32,3,2,x===184?125:24);p(x,32,x===184?62:21)
  if(x!==184){
   q(x-4,39,8,7,48);r(x-3,40,6,4,50);r(x-2,40,3,1,51)
   for(let i=-1;i<=1;i++)cable(151,54+i,x,44+i,x===162?7:13,i===0?49:112)
  }
 }
 for(let xy of [[193,32],[193,46]])bolt(...xy)
 // Pinholes in the unplugged socket.
 r(182,40,1,3,91);r(185,40,1,3,91);p(184,44,91)
 b(203,18,24,42,49,48);r(204,19,22,4,50)
 r(205,23,20,6,48);r(207,24,8,4,114);r(216,24,7,4,114)
 l(208,26,211,24,61);l(218,26,221,24,61)
 for(let x of [206,223])bolt(x,55)
 function breaker(x,y,on){
  b(x,y,16,24,114,48);r(x+2,y+2,12,19,49)
  for(let j of [4,10]){
   q(x+2,y+j,5,5,48)
   q(x+3,y+j+1,3,3,j===4?(on?58:125):(on?20:22))
   if(on===(j===10))p(x+4,y+j+1,94)
  }
  b(x+8,y+2,6,19,65,112)
  let top=on?y+3:y+14
  r(x+10,y+5,2,14,48)
  b(x+7,top,8,6,59,40);r(x+8,top+1,6,1,110);r(x+8,top+4,6,1,58)
 }
 breaker(208,30,false)
 // A ring of safety marks stretches far enough beneath the generator
 // to separate the arrival pad from the main walking lane.
 for(let i=0;i<22;i++){
  let x=55+6*i,y=100-Math.round((i-10.5)**2*.22)
  for(let d=0;d<3;d++)r(x-d,y+d,3,1,d===2?65:69)
 }
 for(let j of [0,4])cable(1,118+j,75,84+j,20,48)
 for(let j of [0,4])cable(157,78+j,239,103+j,12,48)
 for(let x of [18,176])for(let j of [0,7])r(x,130+j,43,1,89)
 for(let x of [17,176]){b(x,130,46,10,49,48);for(let i=0;i<10;i++)bars(x+3+4*i,132,6,[90,114,48])}
 for(let x of [0,208]){
  rack(x,143,32,25);r(x+3,147,25,5,48)
  for(let i=0;i<6;i++)r(x+6+i*3,148,1,3,50)
 }
 // Clear, cool oval on the deck beneath the machinery.
 for(let j=0;j<7;j++)r(97+3*j,92+j,47-6*j,1,j<3?90:91)
 const bay=a
 // Barrel and its lighted variant. The central actor's feet go at
 // (120,80), centered on the little glass plate at the base of the cage.
 function platform(active){
  start(80,92,0)
  for(let j=0;j<92;j++)bay.copy(a,80*j,j*240+80,j*240+160)
  const rim=active?85:115,blue=active?84:50,ice=active?119:116
  r(10,0,60,72,48)
  for(let i=0;i<8;i++)r(14+i,19,53-i*2,57,active?[49,50,83,51,84,85,86,117][i]:[49,114,50,50,50,50,51,51][i])
  // Wire cage falls away at the centre. Keep the actor's silhouette
  // clear even at full charge.
  for(let x=13;x<69;x++)for(let y=29;y<69;y++){
   if(x>27&&x<53||x>22&&x<58&&y<48)continue
   if((x+y)%9===0||(x-y+90)%9===0)p(x,y,active?83:49)
  }
  for(let x of [20,56])bars(x,27,40,[48,114,49,48])
  rows(12,59,57,[48,114,49])
  // Stacked landing rings. Each band has a broken specular highlight.
  function disc(y,u,v,outer,inside){
   o(40,y,u,v,outer);o(40,y-1,u-2,v-1,inside)
  }
  disc(80,39,11,112,49)
  disc(77,39,11,48,114)
  disc(75,38,11,112,115)
  disc(74,32,9,49,90)
  disc(73,27,7,48,blue)
  disc(73,22,6,rim,ice)
  disc(73,16,4,active?119:117,active?119:116)
  for(let x of [16,26,37,48,58]){
   let y=x===16||x===58?82:85
   b(x,y,7,4,rim,48);r(x+2,y+1,4,1,active?119:85)
  }
  for(let x of [2,67]){
   bars(x,0,77,[112,49,115,114,49,48,49,114,115,49,112])
   for(let y of [7,29,54,69]){
    rows(x-1,y,13,[112,115,114,49,48,112]);bolt(x+1,y+2);bolt(x+8,y+2)
   }
   bars(x+3,36,16,[48,blue,rim,blue,48])
   r(x+5,37,1,13,active?119:84)
   q(x-2,67,15,13,112);q(x-1,68,13,10,49)
   r(x+1,69,9,3,114);r(x+3,70,4,1,116)
  }

  for(let [y,u] of [[24,29],[15,31],[6,28],[-3,24]]){
   // The upper coil occludes the top of the one beneath it.
   disc(y+4,u,6,112,48);disc(y+1,u,6,48,114)
   for(let x of [40-u+3,24,37,50,40+u-9]){
    let j=y+(x<19||x>56?0:3)
    b(x,j,7,5,49,48);r(x+1,j+1,5,2,rim);r(x+2,j+1,2,1,active?119:85)
   }
  }
  disc(31,22,5,48,112);disc(31,15,3,blue,rim)
  r(33,30,15,1,ice)
  for(let i of [14,61]){bars(i,4,17,[48,90,114,49,48]);r(i,9,5,2,48)}
  if(active){
   for(let x of [25,30,48,53])for(let y=34;y<70;y++)if((y+x)%13>1)p(x,y,119)
   for(let [x,y] of [[28,38],[48,45],[31,58],[54,60],[40,39],[22,73],[57,74]]){r(x-2,y,5,1,119);r(x,y-2,1,5,119)}
  }
  return a
 }
 let cold=platform(false),hot=platform(true)
 start(240,160,0);bay.copy(a)
 for(let j=0;j<92;j++)cold.copy(a,80+240*j,80*j,80*(j+1))
 emit('teleportRoom');emit('teleportLit',hot)
 // Plug and switch are independent overlays so the two actions can
 // happen in either order without having to redraw the rest of the bay.
 start(40,40,0)
 for(let j=-1;j<=1;j++)cable(4,23+j,28,13+j,12,j===0?49:112)
 q(24,7,9,9,112);r(25,8,7,6,50);r(26,8,5,1,52);r(26,13,5,2,49)
 r(27,0,3,2,24);p(28,0,21)
 emit('labPlugged')
 start(16,24,0);breaker(0,0,true);emit('labSwitchOn')
})()
