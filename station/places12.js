// Native fixed scenery. All depth-sorted objects (including the trolley,
// passengers and columns) stay separate. No change to the walkable grid.
;(()=>{
 let noise=712
 function pick(n){noise=noise*16807%2147483647;return noise%n}
 function plate(name,width=240,height=160){
  const marker=' '+name+'[]={'
  const i=src.indexOf(marker)
  if(i<0)throw Error('Missing plate '+name)
  const bytes=src.slice(i+marker.length,src.indexOf('}',i)).trim().replace(/,$/,'').split(',').map(Number)
  if(bytes.length!==width*height)throw Error('Wrong dimensions for '+name)
  start(width,height,0)
  a.set(bytes)
 }
 function rows(x,y,n,...cs){cs.forEach((c,i)=>r(x,y+i,n,1,c))}
 function cols(x,y,n,...cs){cs.forEach((c,i)=>r(x+i,y,1,n,c))}
 function pen(c,...pts){for(let i=0;i<pts.length-2;i+=2)l(pts[i],pts[i+1],pts[i+2],pts[i+3],c)}
 function brass(x,y){
  r(x,y,3,3,40);r(x,y,2,2,100);p(x,y,62)
 }
 function ticket(x,y,lit=false){
  const c=lit?94:92
  r(x,y+1,6,2,66);r(x,y,5,2,c);p(x+1,y,lit?60:90);p(x+3,y+1,91)
 }
 function paper(x,y){
  r(x+1,y+2,19,11,41);r(x,y+1,19,10,91)
  for(const u of [x,x+10]){
   r(u,y,9,10,94);r(u+1,y+1,7,1,49)
   for(let i=0;i<3;i++)r(u+1,y+3+2*i,6-i%2,1,91)
  }
  r(x+1,y+3,4,5,115);r(x+1,y+4,3,3,90);p(x+3,y+4,92)
  p(x+17,y+9,92);p(x+18,y+8,92);p(x+18,y+9,41)
 }
 function sign(x,y,label,trim=62){
  const u=label.length*6+9
  q(x,y+1,u,15,40);q(x,y,u,14,48);r(x+2,y+1,u-4,1,51)
  r(x+2,y+12,u-4,1,49);p(x+2,y+6,100);p(x+u-3,y+6,100)
  word(x+5,y+3,label,trim)
 }
 // A common pressed-vinyl seat. Worn ridges pick up the warm window light.
 function couch(x,y,u,cloth=106){
  const d=cloth
  q(x,y,u,18,40);q(x+1,y+1,u-2,16,d-1)
  r(x+3,y+1,u-6,7,d+1);r(x+3,y+1,u-6,1,d+2)
  r(x+4,y+8,u-8,1,d)
  rows(x+2,y+9,u-4,d-1,d+1,d+2,d+1,d+1,d-1,d-2,48)
  for(let j=x+10;j<x+u-7;j+=10){
   r(j,y+3,1,4,d);r(j+1,y+4,1,3,d+2);p(j,y+6,d-1)
   r(j,y+10,1,3,d)
  }
  for(let j of [x,x+u-4]){
   b(j,y+8,4,8,50,40);r(j+1,y+9,2,2,92);p(j+1,y+11,51)
  }
  r(x+6,y+2,7,1,d+3)
 }
 // Padded carriage straps. Dark interior and open hole read at a glance.
 function loop(x,y){
  cols(x+2,y,5,40,73,40)
  stamp(x,y+4,'..###.. .#aaak. #wggggk #g...sk #g...sk .#gsgk. ..###..',
        {'#':40,k:48,a:117,w:118,g:116,s:114})
 }
 function jacket(x,y){
  stamp(x,y,`
   .....#####.....
   ...##BBvvB#....
   ..#vjtBBtvB#...
   .#vjjt##BjvB#..
   .#vjtBB#BjjvB#.
   .#jtBBjB#BjjB#.
   #vjtBBjB#.BjjB#
   #jtBBjB#..#BjB#
   .#BjjtB#...#BB#
   .#vjtBB#...###.
   .#jttB#........
   #vjtBB#........
   #jjBB#.........
   .####.......... `,{'#':40,B:49,t:50,j:51,v:52})
 }
 function strapBag(x,y,color){
  r(x+1,y+9,15,4,48)
  bag(x,y,color)
  r(x+3,y+2,4,1,color+1);r(x+3,y+8,6,1,color+1)
  p(x+11,y+7,115);r(x+12,y+7,3,3,93);p(x+12,y+8,59);p(x+13,y+9,92)
 }
 // Half the city can be read in a window: high cloud, stepped roofs,
 // a forest of aerials. The skyline continues behind the window jambs.
 function carriage(){
  start(432,160,50)
  rows(0,0,432,40,49,51,52,48)
  rows(0,28,432,48,51,53,49)
  rows(0,47,432,48,49,50,50,49,48,48)
  for(let y=5;y<=26;y++)r(5,y,422,1,[85,86,86,86,86,86,86,118,118,118,71,71,71,78,78,78,77,77,77,77,110,110][y-5])
  for(let x of [13,47,64,151,169,247,335,397]){
   r(x,8,14,2,117);r(x-3,9,20,1,117);r(x+14,12,11,1,117)
  }
  for(let x=0;x<430;){
   let u=5+pick(7),y=18+pick(6)
   r(x,y,u,27-y,115);r(x+1,y-1,2,1,115)
   if(u>7)r(x+u-3,y-3,1,3,115)
   x+=u
  }
  for(let x=0;x<430;){
   let u=8+pick(9),y=20+pick(5)
   r(x,y,u,27-y,50);r(x,y,u,1,49)
   for(let i=x+2;i<x+u-2;i+=4)r(i,y+2,2,2,pick(5)?51:71)
   if(u%3){r(x+3,y-3,2,3,50);r(x+2,y-4,4,1,50)}
   x+=u
  }
  for(let x of [76,380]){
   r(x,6,7,21,83);r(x,6,2,20,115);r(x+5,6,3,20,114)
   r(x-2,7,3,10,116);r(x-1,20,10,3,82);r(x+2,13,4,1,116)
  }
  for(let x of [0,60,120,180,290,350]){
   const u=x==180?50:60
   cols(x,47,12,40,43,45,43)
   rows(x,26,u,48,52,50,49)
   for(let i of [x+2,x+28,x+u-4])cols(i,5,21,48,50,52,48)
   r(x+4,13,u-8,1,50);r(x+4,14,u-8,1,51)
   for(let i of [x+8,x+35]){
    if(i+11>=x+u-3)continue
    l(i+9,5,i+3,12,87);l(i+10,5,i+4,12,87);l(i+3,15,i,18,118)
   }
   couch(x+1,30,u-2)
   cols(x-2,0,53,48,50,91,50,49,48)
   for(let yy of [2,27,46])rows(x-3,yy,8,48,52,50,48)
   if(x)loop(x+16,1);if(![60,180,350].includes(x))loop(x+43,1)
  }
  // Casing and service door, with two rounded windows cut at the same height.
  b(226,0,67,53,49)
  for(let x of [230,259]){
   b(x,2,29,50,50);q(x+4,7,21,25,48);q(x+5,8,19,23,115)
   rows(x+6,9,17,84,84,84,84,84,84,85,85,85,85,85,85,85,86,86,86,86,86,86,86,85)
   for(let j=0;j<4;j++)r(x+6+j*4,22+pick(5),4,4,115)
   r(x+6,26,17,4,51);l(x+18,10,x+11,18,117);l(x+21,10,x+16,16,117)
   cols(x+2,5,44,51,50);b(x+5,35,19,13,49)
   rows(x+8,37,13,50,48,50,48,50,48,50)
  }
  sign(243,0,'EAST',63)
  for(let x of [254,261])cols(x,32,7,48,92,48)
  for(let x of [0,412]){
   b(x,0,20,53,49);b(x+2,3,16,24,51);r(x+4,5,12,20,94)
   r(x+5,7,10,3,105);r(x+5,13,8,1,66);r(x+5,16,7,1,66)
   r(x+6,36,8,7,48);brass(x+8,38)
  }
  sign(104,1,'C 17')
  jacket(137,32);strapBag(32,36,99);strapBag(189,38,82)
  strapBag(306,37,74);strapBag(321,37,99);jacket(374,32)
  // A continuous aisle replaces the old stitched seam at the doorway.
  // Keep grain lower in contrast than feet. Let muted straw light cross blue.
  for(let y=53;y<139;y++)for(let x=0;x<w;x++){
   const d=(x+Math.floor((y-53)*.66)+22)%116
   const lit=d<52&&d!==28&&d!==27&&y!==72&&y!==95&&y!==96
   const row=(y-55)%13===0
   let c=lit?(row?67:69):(row?89:90)
   if(y<60||y>=133)c=lit?67:89
   if(d>=27&&d<52&&x+Math.floor((y-53)*.66)<275&&x+Math.floor((y-53)*.66)>225)c=row?89:90
   p(x,y,c)
  }
  for(let y of [56,133]){
   rows(0,y,432,49,115,90)
   for(let x=8;x<430;x+=20)r(x,y+1,8,1,68)
  }
  for(let x=12;x<430;x+=42){
   for(let j=0;j<3;j++){
    let X=x+pick(30),Y=63+pick(64),c=a[Y*w+X]
    if(c===90||c===69)r(X,Y,3+pick(3),1,c===90?91:70)
   }
  }
  for(let [x,y] of [[52,77],[57,81],[204,94],[307,68],[380,126],[387,124]])ticket(x,y)
  for(let x of [0,416]){
   for(let y of [59,77,114]){couch(x,y,16);r(x+4,y+9,8,1,108)}
   rows(x,95,16,48,91,50);rows(x,109,16,48,91,50)
   if(x)for(let i=0;i<15;i+=3)r(x+i,98,1,11,67)
  }
  rows(0,136,432,50,49,48)
  for(let x=0;x<360;x+=60)couch(x+1,139,58)
  couch(361,139,45);couch(407,139,25)
  r(0,157,432,3,48)
  paper(24,140);strapBag(197,141,50);jacket(283,141);paper(375,140)
  emit('longCar')
 }
 carriage()
 // Curved housings share inset jambs with the carriage. The interior
 // behind the centre door is in shadow; a worn brass rail catches the sun.
 function railcar(){
  r(0,0,178,74,48)
  rows(0,1,176,50,52,51,51,51,51,49,49,48,51,51)
  r(0,12,176,54,50)
  rows(0,44,176,51,52,51,50,104,106,107,106,105,49)
  rows(0,66,176,49,113,114,48,48,40,40,41)
  for(let x of [2,29,122,149]){
   q(x,16,24,28,48);q(x+1,17,22,25,52);q(x+2,18,20,23,48)
   r(x+3,19,18,20,82);r(x+3,21,18,7,84)
   r(x+3,20,18,1,85);r(x+3,28,18,2,49)
   r(x+3,36,18,3,83);r(x+1,42,22,1,115)
   // Reflected clerestory breaks where the window's crossbar passes.
   l(x+12,20,x+6,27,86);l(x+13,20,x+7,27,85)
   l(x+17,20,x+12,25,85);l(x+8,30,x+3,36,83)
   for(let i of [4,14]){r(x+i,31,6,2,114);r(x+i+1,32,4,1,115)}
   for(let j of [4,19]){p(x+j,57,51);p(x+j,58,49)}
  }
  for(let x of [0,137]){
   for(let i of [57,60,63])rows(x,i,33,49,51)
   r(x+18,58,2,5,50)
  }
  b(55,10,64,62,49)
  for(let x of [56,106]){
   cols(x,13,52,48,50,51,50,49,49,49,48,52,51,50,49)
   r(x+2,49,9,4,105);r(x+2,50,9,1,108)
  }
  r(68,16,38,48,40);r(70,23,34,35,81)
  for(let x of [71,88]){
   b(x,24,16,15,82,48);r(x+2,26,12,3,83)
   r(x+1,32,14,1,83)
  }
  couch(70,39,34,105)
  for(let i=0;i<3;i++){
   let y=60+i*5,x=68-i*3,u=38+i*6
   rows(x,y,u,48,116,114,113,48);r(x+3,y+1,u-7,1,70)
  }
  for(let x of [64,109]){
   cols(x,33,30,40,100,61,49)
   for(let y of [31,58]){b(x-1,y,6,4,74,48);p(x+1,y+1,62)}
  }
  for(let x of [56,113]){
   q(x,19,5,9,40);r(x+1,21,3,5,59);p(x+2,21,62)
  }
  sign(70,4,'C 17',63)
  sign(121,1,'ARRIVALS',63)
  clock(24,17)
  strapBag(127,66,50);strapBag(142,66,75)
 }
 function news(x,y,light=94,red=105){
  r(x+1,y+1,9,12,49);r(x,y,9,12,light)
  r(x+1,y+1,7,2,red);r(x+1,y+5,3,4,115)
  for(let i=5;i<=10;i+=2)r(x+5,y+i,3,1,91)
  p(x+8,y+11,91)
 }
 function plant(x,y,v=0){
  // Single masses of shadow support clusters of offset warm and cool leaves.
  const palette={'#':48,k:49,m:22,l:23,h:24,b:20,s:51}
  o(x,y,9,2,65)
  b(x-5,y-8,11,9,98);r(x-3,y-6,2,5,100);r(x+2,y-6,2,6,97)
  b(x-6,y-10,13,4,99);r(x-4,y-9,7,1,101)
  if(v===1){
   stamp(x-11,y-30,`
    .........##...........
    ........#lm#..........
    ........#hlm#.###.....
    ........#llm##lm#.....
    ...###...#lm#hlm#.....
    ..#llm##.#ll#lm#......
    ...#hlmm###l#mm#..###.
    ...#lllmkk#mmk#.##ll#.
    ....##llmmkkmk##lhlm#.
    ......#llmmkk#mhlmm#..
    ...#####llmm#mllmm#...
    ..#llhlmmllmkmmm##....
    .#hllmmmkkmmkmkk##....
    #llmm###mmmkkllmmm#...
    #mm##..#kmkkmmllmm#...
    ##....#mmkmk##mllmm#..
    .....#mkk#k#..##mlm#..
    .....#kk##k#....####..
    .....###.###..........
    .........#k#..........
    .........###.......... `,palette)
  }else{
   for(let i of [-1,1])l(x,y-9,x+7*i,y-16,48)
   stamp(x-11,y-25,`
    ........####..........
    .......#hllm###.......
    ....###lllbmlmm#......
    ...#hllmmmlmkmk#.###..
    ..#lllmmkmkmml###llm#.
    ..#mlmmkmmklhlmmllmm#.
    ..#kmkmlmlmllmmmlmmk#.
    ..##klhlmllmmmmmmkk#..
    .#hlllmmlmmkkmmkkmk##.
    #llmmmlmkmmmmllmmlmm#.
    #mmlmkmkmkmmllmmkllm#.
    .#kkmmkmk#kmlmmkkkm#..
    ..#mmkkmmkmkkmk####...
    ...###mkkm#kkk#.......
    ......#######......... `,palette)
  }
 }
 function booth(x,label){
  b(x,17,71,56,42);b(x+2,20,67,48,43,49)
  r(x+4,22,63,2,46);r(x+5,24,62,2,67)
  b(x+6,26,59,30,49);r(x+8,28,55,25,50)
  r(x+8,31,55,2,51)
  for(let k=0;k<5;k++){
   let i=x+10+k*11
   r(i,34,9,10,114);r(i+1,35,7,7,115);r(i,44,9,1,48)
   r(i+2,36,3,1,116)
   r(i+1,48,7,3,51)
  }
  if(label==='TICKETS'){
   r(x+8,47,12,6,43);rows(x+9,46,12,92,94,91,92,94)
   q(x+45,45,9,9,48);q(x+46,46,7,7,98);r(x+47,46,4,2,61)
  }else for(let u of [10,40])bag(x+u,40,u===10?74:50)
  for(let k=0;k<6;k++){
   let i=x+8+11*k
   cols(i,28,26,49,90)
   r(i+3,28,4,2,114)
  }
  rows(x+3,53,65,48,70,69,44,43,48)
  for(let u=0;u<4;u++){
   let i=x+5+16*u
   b(i,59,14,11,43,65);r(i+1,60,12,1,44);r(i+2,68,11,1,42)
   r(i+3,61,8,6,67)
  }
  r(x+1,71,68,1,48)
  sign(x+10,11,label)
 }
 function concourse(){
  plate('concourse',720,256)
  // Join broken light shafts. Under the columns, leave both the
  // tile seam and the narrower dark middle bar visible in shadow.
  for(let y=74;y<224;y++)for(let x=0;x<720;x++){
   if(x>=621&&y<=101||x>=621&&y>=122&&y<=176||x>=691&&y>=99&&y<=123)continue
   if(y<=83&&(x<177||[230,397,493,594].some(u=>Math.abs(x-u)<=11)))continue
   let ray=(x*2+y*3)%320,light=ray>46&&ray<172&&Math.abs(ray-109)>3
   let seam=y%16===8||(x+Math.floor((y-72)/16)*22)%44===0
   let c=light?70:68
   if((y>=134&&y<147)||y<80||y>214)c--
   if(y===137||y===143)c=45
   if(y===134||y===146)c=66
   if(y===209||y===213)c=67
   if((y===216||y===217)&&x%12<7)c=61
   if(c>=65&&seam)c--
   if(y>=159&&y<=177&&[200,440,584].some(X=>Math.abs(x+Math.floor((y-159)*1.5)-X)<10))c=Math.max(65,c-2)
   p(x,y,c)
  }
  railcar()
  for(let x of [251,326])booth(x,x===251?'TICKETS':'BAGGAGE')
  for(let [i,x] of [230,397,493,594].entries())plant(x,80,i%2)
  for(let [i,x] of [85,380,527].entries()){
   for(let j=0;j<6;j++)r(x-j,185+j,49,1,66)
   couch(x,170,51,i===1?76:106)
   if(i===1)paper(x+12,171);else strapBag(x+(i?8:28),174,i?50:74)
   plant(x-8,189,i===1?0:1)
  }
  // Border inlay and a narrow skirting accent, no high-contrast guide line.
  for(let x=5;x<611;x+=12)r(x,140,6,1,68)
  for(let j=0;j<7;j++)r(278-j,195+j,47,1,66)
  strapBag(276,187,74);strapBag(306,187,99);strapBag(291,187,82)
  strapBag(292,178,74);strapBag(311,179,50)
  for(let [x,y] of [[18,117],[115,88],[174,157],[181,160],[250,119],[446,116],[475,190],[480,194],[594,149]])ticket(x,y)
  for(let x of [205,450,560]){
   r(x,116,24,1,45)
   for(let j=0;j<5;j++)r(x+19+j,112+j,2,1,45)
   for(let j=0;j<5;j++)r(x+23-j,116+j,2,1,45)
  }
  for(let x of [621,708])for(let y of [91,122]){
   q(x,y,9,11,48);q(x+1,y+1,7,8,97);q(x+2,y+2,5,5,58)
   r(x+2,y+3,4,1,59);r(x+3,y+2,2,1,62);p(x+3,y+3,63)
  }
  // A different silhouette for the inspection arch.
  for(let x of [625,702]){
   cols(x,17,30,48,49,51,50,49,48)
   for(let y of [15,40])rows(x-2,y,10,48,53,50,48)
  }
  rows(621,6,99,48,52,51,50,49,48)
  for(let i=0;i<3;i++)cable(628,11+i*3,707,13+i,9+i*2,i===1?49:48)
  r(628,26,79,19,49);sign(633,29,'INSPECTION')
  for(let x=0;x<720;x+=40){
   r(x,235,39,3,41);r(x+1,236,4,2,65)
   for(let j of [4,15,32]){r(x+j,229,3,5,48);r(x+j,245,3,4,48);p(x+j,229,91);p(x+j,245,91)}
  }
  emit('concourse')
 }
 concourse()
 // Old tile halls. The checkpoint borrows daylight from the left arch.
 // The storeroom has colder light with the only clear ray under the open sash.
 function rooms(){
  for(let name of ['terminal1','terminal2']){
   plate(name)
   const check=name==='terminal2'
   for(let y=47;y<145;y++)for(let x=16;x<=223;x++){
    if(y<53&&a[y*w+x]<64)continue
    const u=x+Math.floor((y-47)*.68),d=(u-106+288)%144
    const lit=check?d>7&&d<92&&d!==29&&d!==30&&y!==68&&y!==113
                      :u>113&&u<163&&u!==127&&u!==128&&y!==64
    const seam=y%16===2||(x+(y>>4)*17)%35===2
    let c=lit?(check?70:69):(check?68:90)
    if(y<55||y>=140||x<19||x>=221)c--
    if(y<50&&c>89)c--
    if(check&&y<67&&x<52)c--
    if(seam&&(c>=90||c<88))c--
    if(!check&&x>174&&y<61)c=seam?88:89
    p(x,y,c)
   }
   // Skirting board, patched linoleum and low vents at the near edge.
   rows(0,144,240,48,51,50,49,48)
   for(let x=0;x<240;x+=30){
    b(x,149,30,12,49,48);r(x+1,150,28,1,50)
    r(x+3,151,24,7,48);r(x+4,152,22,5,49)
    if(x%90===0||x===210)for(let j=x+5;j<x+26;j+=3)r(j,152,1,6,48)
   }
   for(let [x,y] of [[52,61],[55,66],[84,129],[85,132],[201,127],[188,81],[57,107],[29,99],[105,66],[154,139]]){
    let c=a[y*w+x];r(x,y,4,1,c-1);r(x+1,y+1,2,1,c+1)
   }
   if(!check){
    for(let x of [0,224])for(let y of [54,119])for(let i=0;i<3;i++){
     const Y=y+i*8
     b(x,Y,16,9,67);r(x+1,Y+1,14,1,69)
     b(x+4,Y+2,8,4,43,65);r(x+5,Y+3,6,1,93)
     r(x+6,Y+6,4,1,64)
    }
    for(let x of [99,169]){
     rows(x-6,11,13,48,73,74);r(x-5,13,11,1,100)
     r(x-4,14,9,2,62);r(x-2,14,5,1,63)
     r(x-4,22,9,2,65)
    }
    // Spare time in the office. Four dates crossed off a paper calendar.
    b(66,7,16,21,91,48);r(67,8,14,4,58);r(69,8,9,1,60)
    for(let x of [68,71,74,77])for(let y of [14,18,22])r(x,y,2,2,y===14?58:49)
    for(let x of [69,77])r(x,5,1,4,48)
    r(184,34,43,1,75);r(189,38,16,1,65);b(199,39,8,5,42,64);r(201,40,4,1,75)
    rows(15,95,4,49,51,68);rows(16,109,6,67,51,49)
   }else{
    // Lambent signal and folding accordion gate. The inspection lane at
    // right remains open; the blocked service gate uses a different rhythm.
    r(70,16,105,29,49);r(73,18,100,10,50)
    for(let j=0;j<8;j++){
     let x=70+j*13
     cols(x,16,29,48,51,49)
     for(let y of [16,30]){
      l(x+1,y,x+13,y+14,48);l(x+2,y,x+13,y+13,114)
      l(x+1,y+14,x+13,y,48)
      r(x+6,y+6,3,3,48);p(x+7,y+7,116)
     }
    }
    rows(68,44,108,48,50,49,48)
    for(let x of [60,176]){
     q(x,5,10,12,48);q(x+1,6,8,10,97);q(x+2,7,6,6,58)
     r(x+2,8,5,2,60);r(x+3,7,3,1,61);p(x+3,8,63)
    }
    b(186,1,54,43,73);b(188,3,50,37,44,72)
    news(191,7);news(197,10,93,49);news(215,6,94,75)
    news(222,10);news(207,20,92)
    for(let x of [194,202,215,225])p(x,x===194?7:10,49)
    rows(187,40,53,75,73,48,49,48)
    couch(7,35,45);strapBag(15,40,75)
    for(let [x,y] of [[47,64],[53,65],[70,118],[77,127],[160,86],[151,81],[173,85],[183,88],[198,136],[206,133]])ticket(x,y,true)
    for(let i=0;i<12;i++)r(225+i,97,1,14,i%4===0?66:68)
   }
   emit(name)
  }
  // Enamel wastebasket, bottom centre directly beneath the toss target.
  start(16,20,0)
  stamp(0,0,`
   ....########....
   ..##aaWWwwgg##..
   .#aw########gd#.
   #aw##ddddddd#sg#
   #gg#kkkkkkkkkdd#
   #ss##kkkkkk##sd#
   .#sgg######gsd#.
   .#dbaaggssgdsd#.
   ..#bsbbbbbbgd#..
   ..#gsdsddsdsd#..
   ..#gsdsddsdsd#..
   ..#g######dsd#..
   ..#g#yyyo#dsd#..
   ..#g######dsd#..
   ..#gsdsddsdsd#..
   ..#gsdsddsdsd#..
   ..#bkkkkkkkkd#..
   ..#gaassssssd#..
   ...#dddddddd#...
   ....########.... `,{'#':40,k:48,d:49,s:50,b:114,g:115,a:116,w:117,W:118,y:62,o:100})
  emit('trash')
 }
 rooms()
 // Autumn at the edges of the square. Keep the lamp, swing, officers
 // and the walking lane legible. The warm/cool split continues indoors.
 function sprig(x,y,left){
  stamp(x,y,`
   ............o.........
   .........m.mOom.......
   ...om...mhOlllo...o...
   ..ohOm...mlllm..moO...
   .oommmlml...lmmmhoolm.
   ..l.kl...lmlkmlmmmo...
   .........kll...km...m.
   ....m..m..k.......m...
   ..........k........... `,{k:65,l:72,m:73,o:74,O:76,h:61},left)
 }
 function ivy(x,y,n){
  for(let i=0;i<n;i++){
   let X=x+i*4,Y=y+pick(3)
   stamp(X,Y,'..hmm.. .hllmk. mmlkklm .klmmmk ...mlk. ....k..',{h:24,m:22,l:23,k:49},i%2)
   if(i%4===2)for(let u=0;u<3;u++){
    let j=X+2-u
    r(j,Y+5+3*u,1,4,49);r(j-1+u%2,Y+6+3*u,3,2,22);p(j+u%2,Y+6+3*u,23)
   }
  }
 }
 function district(){
  plate('square')
  ivy(1,57,5);ivy(16,57,5);ivy(185,57,2);ivy(226,57,3)
  for(let x of [52,63,76,118]){
   let y=x===52?15:x===63?20:x===118?9:11
   pen(90,x-2,y-1,x,y+1,x+2,y-1)
  }
  // Plane change at the road drain. Wet cobbles under the near edge.
  for(let x of [45,58,73,81,139,176,182,232]){
   r(x,155+x%4,8,1,89);r(x+4,154+x%4,4,1,90);p(x+9,155+x%4,91)
  }
  emit('square')
  plate('courtyard')
  for(let [x,y] of [[-4,2],[189,8],[195,22],[218,11],[231,2]])sprig(x,y,x%2===0)
  for(let [x,y] of [[17,49],[147,48],[194,20]]){
   b(x,y,17,6,74,72);r(x+1,y+1,15,1,76)
   ivy(x,y-5,3)
  }
  for(let [x,y] of [[223,75],[215,77],[206,82],[30,71],[17,76],[47,84],[142,88],[200,131]]){
   for(let i=0;i<4;i++){
    let v=x+pick(10)-5,u=y+pick(5)
    r(v,u,3,1,73);r(v+1,u-1,2,1,75);p(v+2,u-1,i===1?61:76)
   }
  }
  // An open doorway picks up a cool stairwell reflection on the step.
  rows(172,61,25,52,117,50,49);rows(170,65,28,86,52,51)
  r(174,63,11,1,86);r(176,68,13,1,117)
  for(let x of [0,150])for(let i=0;i<3;i++)ivy(x+pick(47),146+pick(8),3+pick(4))
  emit('courtyard')
  plate('flat')
  // Curls of wallpaper, wall moulding and a row of dusty books.
  for(let x of [90,111]){r(x,41,15,2,65);r(x+1,41,13,1,69)}
  for(let i=0;i<7;i++){
   let x=92+i*2,y=34+pick(4)
   r(x,y,2,41-y,[105,49,83,49,74,72,51][i]);p(x,y+1,69)
  }
  for(let x of [25,33,58])r(x,13,3,1,71)
  // Tiny blue kettle and mug, backlit by the warm window.
  stamp(23,37,`
   ......#####.....
   .....#aaass#....
   ....#ak###ss#...
   ....#s#..##s#...
   ....####..#s#...
   .##..#ww###s#...
   .#s##saggsssk#..
   ..#ssaaagggssk#.
   ...#gaagggssss#.
   ...#gggggsssssk#
   ...#sssssssssk#.
   ....#kkkkkkkk#..
   .....########... `,{'#':48,k:49,s:82,g:83,a:84,w:118})
  for(let j of [0,1]){
   const x=47+j*51
   for(let y=105;y<126;y+=5){p(x,y,58);p(x+2,y+2,74);r(x+1,y+1,2,1,106)}
  }
  for(let x of [55,75,95]){
   for(let j=-6;j<=6;j++){
    let d=6-Math.abs(j)
    p(x-d,115+j,107);p(x+d,115+j,107)
   }
   r(x-1,115,3,1,74);p(x,114,74);p(x,116,74)
  }
  // Doorway light carried into the otherwise empty stairwell.
  for(let y=65;y<100;y++)for(let x=158;x<236;x++){
   const d=x+((y-65)>>1)
   if(d<186||d>221||d===203)continue
   let i=y*w+x
   if(a[i]>=65&&a[i]<=67)a[i]+=y<85?2:1
  }
  b(176,48,4,9,74,40);r(177,50,2,3,61)
  for(let i=0;i<5;i++)rows(191+i,52-i*7,24-i*2,45,67)
  emit('flat')
 }
 district()
 function fixtures(){
  // Folded broadsheets, press clippings and a pair of enamel sign brackets.
  start(68,62,0)
  b(3,21,62,40,43)
  b(5,23,58,23,49);r(6,26,56,5,48)
  for(let x of [4,60]){
   cols(x,22,35,48,75,73,48)
   for(let y of [24,37,57])rows(x-1,y,6,48,76,73,48)
  }
  for(let j=0;j<5;j++){
   let x=9+j*10,y=j===0?29:j===3?25:28
   news(x,y,j===1?110:93,[75,98,58,49,51][j])
   b(x-1,46,12,12,49,72)
   r(x,47,10,9,74);r(x+1,48,8,7,73);r(x+3,49,4,1,74)
  }
  rows(1,41,66,48,76,75,73,48);rows(3,58,62,72,48,40)
  for(let i=0;i<3;i++)r(44,39-i*2,14,2,91+i)
  // Deep scallops are explicit horizontal runs. Keep the tips in the same
  // value family as the canopy rather than cutting a black line through it.
  r(1,9,66,14,48)
  for(let i=0;i<8;i++){
   let c=i%2?105:92,x=2+i*8
   r(x,11,8,10,c+1);r(x+1,11,6,8,c+2)
   r(x,19,8,1,48);r(x,20,8,2,c);r(x+1,22,6,2,c-1);r(x+1,24,6,1,48)
  }
  sign(12,0,'PAPERS',63)
  for(let x of [7,55])brass(x,12)
  emit('kiosk')
  start(24,76,0)
  cols(5,1,69,48,49,50,51,52,51,50,49,50,50,49,48,48,40)
  for(let y of [2,7,53,62,68]){
   b(3,y,19,5,49);r(4,y+1,17,1,52);r(6,y+1,5,1,53);r(7,y+3,10,1,50)
  }
  rows(1,0,22,40,52,51,50,48)
  b(1,67,22,7,49);r(3,68,18,1,91);r(5,69,11,1,50)
  r(0,73,24,2,48);r(2,75,20,1,40)
  news(7,30)
  emit('column')
 }
 fixtures()
 // Interrupted little routines. A half-finished tea, a batch of missing
 // notices, an empty coat hook and a single drooping cluster by the vent.
 function closeRooms(){
  plate('passageRed')
  const metal={'#':48,d:49,m:50,b:83,g:115,s:116,w:118,l:84,h:86}
  // A suspended glass tube, wired to an aged transformer.
  r(171,5,52,3,48);r(173,6,46,1,116)
  for(let x of [172,216])cols(x,0,6,49,48)
  for(let x of [148,177]){
   stamp(x,34,`
    .....bb......
    ....blgb.....
    ....blgb.....
    ...blhlbb....
    ...blhhbb....
    ..bllbhbbb...
    ..bllbbbbb...
    ...bbbbbb....
    ....bbb...... `,metal)
   r(x-2,51,12,1,49);r(x-1,53,8,1,50)
  }
  for(let x of [193,196,208,213])r(x,104+pick(4),2+pick(4),1,90)
  for(let i=0;i<7;i++){
   let x=200+pick(18),y=127+pick(5)
   r(x,y,2+pick(4),1,51);p(x+2,y,115)
  }
  emit('passageRed')
  plate('labRed')
  // Tape, hidden binder spines and the light of the desk lamp on the pages.
  cols(61,22,13,49,115,49)
  for(let x of [63,87])for(let y of [15,17,19,53,55])r(x-6,y,9,1,50)
  for(let x of [63,87]){
   r(x+2,29,2,12,49);r(x+2,30,1,9,116)
  }
  r(146,48,9,1,94);r(149,49,6,1,91)
  for(let i of [107,121,136]){r(i,59,11,1,65);r(i+4,58,4,1,68)}
  stamp(118,38,`
   ...ggggggg...
   ..gwwwwwwgg..
   ..gwwgggwg##.
   ..gwwgggwg.g#
   ..gwbllbwg.g#
   ..gwbllbwg.g#
   ..gwwgggwg##.
   ..gwwwwwwg...
   ...gggggg.... `,metal)
  r(117,47,15,1,65)
  emit('labRed')
  require('./district15')({plate,emit,p,r,b,q,l,stamp,rows,cols,pen,cable,read:(x,y)=>a[y*w+x]})
  plate('kkLab11')
  // Sunset reflections stop at the glass. Preserve the readable family
  // photo, news clipping, portrait gaze and the walk-up inspection cells.
  for(let x of [31,42,83,122,152]){
   l(x,11,x-4,17,78);l(x+1,11,x-1,14,78)
  }
  // The cool half of the orange lamp and a small wired dimmer.
  for(let x of [56,146]){rows(x-3,12,7,48,74,73);r(x-5,19,9,1,75);p(x-7,20,78)}
  for(let x of [73,131]){
   rows(x,51,3,50,49,48)
   for(let i=0;i<3;i++)r(x-2+i,52+i,1,2,49)
  }
  // A trailing vine with individual folded leaves rather than round dots.
  const leaves={'#':49,m:22,l:23,h:24,s:51}
  for(let [x,y] of [[29,31],[32,35],[38,33],[33,28],[201,132],[207,136],[204,129]]){
   stamp(x,y,'..ll... .hllm#. #hmlm#. .#mmm#. ..##m#. ....#m. .....m.',leaves,x%2)
  }
  // Give the outer floor panels a narrow band of cool shade.
  for(let y=65;y<140;y++)for(let x of [17,18,19,220,221,222]){
   let i=y*w+x;if(a[i]>=65&&a[i]<=69)a[i]--
  }
  emit('kkLab11')
  plate('kkHall11')
  // Indirect safety strips tucked into the steel on either side of the
  // door. The opening stays dominant even when the tutorial is hidden.
  for(let x of [42,167]){
   rows(x,58,31,48,51,50,49,48)
   b(x+9,58,12,3,85,48)
   for(let j=0;j<28;j++){
    let u=x+6-j%3+Math.floor(j*.26)
    for(let i=0;i<17;i++){
     let k=(63+j)*w+u+i,shade=a[k]
     if(shade===89&&(i+j)%7!==0)a[k]=j<12?50:114
    }
   }
  }
  emit('kkHall11')
 }
 closeRooms()
})()
