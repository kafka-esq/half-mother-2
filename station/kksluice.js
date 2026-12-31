// Canal maintenance rooms. Native 240×160 rooms with a shared 16px grid.
// Hallway openings at y=96…111. Keep x=16…223, y=64…143 free of props.
;(()=>{
 let grit=1543
 const roll=n=>{grit=grit*16807%2147483647;return grit%n}
 const stripe=(x,y,w,cc)=>cc.forEach((c,i)=>r(x,y+i,w,1,c))
 const column=(x,y,h,cc)=>cc.forEach((c,i)=>r(x+i,y,1,h,c))
 const run=(c,...pts)=>{for(let i=2;i<pts.length;i+=2)l(pts[i-2],pts[i-1],pts[i],pts[i+1],c)}
 const metal={'#':112,k:113,d:114,s:115,g:116,a:117,w:118,W:119,u:49,v:50,e:51,t:52,h:53}
 // Brick courses are interrupted by lime deposits and old mortar.
 function masonry(cool){
  for(let y=0;y<64;y+=5){
   for(let x=-((y%2)*6);x<240;x+=12){
    let off=Math.abs(x+6-(cool?133:46)),edge=Math.abs(x+6-(cool?51:211))
    let lit=cool?off<54&&y>=10||edge<30:off<38||edge<15
    const c=cool?lit?50:49:lit?49:114
    let fill=roll(10)==0?lit?50:49:c
    r(x,y,12,5,cool&&lit?49:48)
    r(x+1,y,11,4,fill)
    if(roll(3)==0)r(x+2+roll(5),y,2+roll(4),1,cool&&lit?51:lit?115:49)
    if(roll(6)==0)r(x+1+roll(9),y+3,2,1,cool&&lit?49:48)
   }
  }
  // Damp line and accumulated iron deposits just above the paving.
  stripe(0,58,240,[48,49,48,113,112,48])
  for(let i=0;i<60;i++){
   let x=roll(240),y=53+roll(8)
   r(x,y,roll(5)+1,60-y,48)
   if(i%2)r(x,y-3,1,3,48)
  }
 }
 // Cast-iron barrel sections and crescent-shaped fastening collars.
 function main(x,y,u,cold){
  const c=cold?[112,49,51,52,53,52,51,51,51,50,50,49,49,48,112]:
   [112,113,114,50,115,50,49,49,49,114,114,48,48,113,112]
  stripe(x,y,u,c)
  for(let i=0;i<u/4;i++){
   let k=roll(u),s=roll(10)+3
   r(x+k,y+s,roll(5)+1,1,c[s+1])
   if(i%3==0)r(x+k,y+3,3,1,c[4])
  }
  for(let d=x+16;d<x+u;d+=54){
   r(d-1,y-2,8,19,112)
   for(let i=0;i<17;i++)r(d,y-1+i,5,1,c[Math.max(1,Math.min(13,i-1))])
   r(d+1,y,1,13,cold?51:50);r(d+1,y+1,1,4,cold?54:116)
   r(d+4,y,1,15,48)
   for(let j of [1,8,13]){r(d+2,y+j,2,2,113);p(d+2,y+j,cold?53:115)}
   r(d+6,y+2,1,12,113)
  }
 }
 function conduit(x,y,v){
  column(x,y,v,[112,51,50,49,48,112])
  for(let j=y+8;j<y+v-3;j+=21)stripe(x-1,j,8,[112,115,49,48])
 }
 function debris(x,y){
  stamp(x,y,`
    ......dks....
    .dkg.ssdk....
    dgskkddkmm...
    kddkkkmmmsdk.
    ..#####kkkkdk`,{...metal,m:65})
 }
 function ladder(x,y,v){
  for(let yy=y+1;yy<y+v;yy+=7)stripe(x+2,yy,10,[76,75,72])
  for(let z of [x,x+12]){
   column(z,y,v,[112,76,74,72])
   for(let i=y+3;i<y+v;i+=19)stripe(z-1,i,6,[112,115,114,112])
  }
 }
 function light(x,y){
  stamp(x-7,y,`
   .....####.....
   ....#dddk#....
   .###gsssdd###.
   #aggggggsssssk
   #kkkkkkkkkkkk#
   ..oYWWWWWWYo..
   ..rYYWWWWYYr..
   ...roYYYYor...
   ....rroorr....`,{...metal,o:61,Y:62,r:75})
 }
 function glint(x,y,c1,c2){
  r(x+3,y,5,1,c2);r(x,y+1,3,1,c1)
  r(x+8,y+1,4,1,c1);r(x+2,y+2,6,1,c1);p(x+9,y+2,c2)
 }
 // Deep cylindrical outfall with the near face cropped by the vault.
 function outfall(x,y){
  o(x,y,32,30,112);o(x,y,30,29,49)
  o(x,y-1,29,27,51);o(x,y,27,25,48)
  o(x,y,25,23,112);o(x,y+2,23,22,49)
  o(x,y+3,21,21,51);o(x,y+3,19,20,53)
  o(x,y+7,17,20,86)
  for(let i=-18;i<=18;i+=6){
   let d=Math.abs(i),h=d==18?10:d==12?15:19
   column(x+i-1,y+3-h,2*h,[48,114,112])
   r(x+i-1,y+3-h,1,h-2,50)
  }
  stripe(x-21,y-2,43,[50,48,112]);stripe(x-19,y+12,39,[50,48,112])
  for(let [dx,dy] of [[-27,-9],[-27,5],[-21,16],[-11,24],[-10,-25],[-20,-20]]){
   for(let side of [-1,1])stamp(x+dx*side-1,y+dy-1,'##. #sk .kk',metal)
  }
 }
 // The storm drain. A shallower floor remains visible through the wash.
 start(240,160,112);masonry(false)
 outfall(41,43)
 // A small service ladder and lamp pick out the way toward the sluice.
 r(196,8,24,53,48);r(198,12,20,46,49)
 r(200,12,16,47,113);ladder(200,0,61)
 conduit(188,4,54);conduit(222,5,57)
 // Hatches along the foot of the wall, behind the mouths.
 for(let x of [78,119,152]){
  b(x,46,12,13,114,48)
  for(let j=0;j<4;j++)r(x+2,48+j*2,8,1,112)
 }
 for(let y=64;y<160;y++)for(let x=0;x<240;x++){
  let j=y-64,z=x+Math.floor(j*.55)+14,
      damp=x>74+Math.floor(j*.25)&&x<176+Math.floor(j*.28),edge=j<3||j>76,
      lit=z>13&&z<68,slat=lit&&(z%13>9)
  let c=lit?(slat?50:51):damp?49:50
  if(z>67&&z<76)c=50
  if(x>186&&x<226&&j<68){
   let dx=Math.abs(209-x+Math.floor(j*.14))
   if(dx<4+Math.floor(j*.16))c=51
  }
  if((j%16==0||(x+16*(j>>4))%32==0)&&!lit)c--
  if(edge)c=j<2||j>79?48:49
  p(x,y,c)
 }
 // Curved tongues of current, broader in the foreground.
 for(let i=0;i<180;i++){
  let x=roll(240),y=65+roll(78),c=a[x+y*240]
  if(c<49)continue
  r(x,y,2+roll(6),1,roll(3)?c+1:c-1)
  if(i%5==0){r(x+3,y+1,6,1,c+1);p(x+11,y+1,c+1)}
 }
 // A broken reflection bleeds light from behind the grating.
 for(let y=65;y<=128;y+=1+roll(4)){
  const x=31+roll(19)-Math.floor((y-65)*.36)
  r(x,y,1+roll(7),1,y<90?53:52)
  if(y<83)r(x+10,y,3,1,54)
 }
 for(let y=66;y<107;y+=1+roll(3)){
  let i=209+roll(6)-2+Math.floor((y-66)*.10)
  r(i,y,1+roll(4),1,y<82?53:52)
  if(y<90&&y%3)r(i-4,y-1,2,1,y<76?69:52)
 }
 // Concrete rim and water cascading over the bottom of the pipe.
 for(let y=56;y<68;y++){
  let j=y-56
  r(26-Math.floor(j/3),y,30+Math.floor(j/2),1,51)
  for(let x of [28,35,38,43,49,52])r(x,y,1+roll(3),1,52+roll(2))
 }
 for(let i=0;i<12;i++)r(23+roll(34),65+roll(6),2+roll(5),1,i%3?53:86)
 for(let [x,y] of [[38,73],[82,97],[116,118],[178,78],[160,132],[30,127],[198,106]])glint(x,y,51,52)
 // Tall ribs, retaining the left and right openings at floor level.
 function abutment(x,y,h){
  column(x,y,h,[112,114,50,50,49,49,49,114,114,48,113,112])
  for(let yy of [y,y+h-5])stripe(x-1,yy,14,[112,115,49,48,112])
  for(let i=0;i<h/7;i++)r(x+roll(6)+2,y+roll(h-9)+4,2,2,48)
 }
 for(let x of [1,227]){abutment(x,8,86);abutment(x,115,42)}
 for(let x of [0,227]){
  r(x,96,13,16,49)
  for(let j of [97,101,105,109])r(x,j,13,1,48)
 }
 // The heavy beam crosses in front of the upper pipework. It is solid
 // through y=29 to support the three mouths at x=104,136,168.
 r(0,0,240,12,112);main(0,4,240,false)
 cable(47,-2,190,-2,8,112);cable(48,-1,190,-1,5,112)
 stripe(0,18,240,[112,49,50,114,48,113,113,112,112,112,112,112])
 for(let x=0;x<240;x+=16){
  r(x,19,1,4,48);r(x+1,19,1,4,49);p(x+8,20,115);p(x+8,21,112)
 }
 for(let x of [4,17,23,64,72,77,86,111,118,124,143,151,176,182,210,235]){
  let v=3+roll(9)
  r(x,24,2,v,112);r(x+1,27,1,v,48);r(x+3,26,2,2+roll(7),112)
  if(x%2==0){r(x,27+v,1,3,51);p(x,30+v,53)}
 }
 for(let [x,y] of [[72,47],[118,53],[151,42],[182,54]]){r(x,y,1,3,51);p(x,y+2,53)}
 light(209,26)
 // A maintenance crew left chalk marks on the service side.
 stamp(79,35,'m.m.m.m .m.m.m. m.m.m.m ....... m.m....',{m:115})
 for(let z of [1,6,13])r(27+z,70+z,2,1,53)
 // Low foreground curb. Washed-up debris gives it uneven weight.
 stripe(0,144,240,[48,49,50,49,48,112,113,114,114,48,113,112])
 for(let i=0;i<45;i++){
  let x=roll(240);r(x,146+roll(2),1+roll(5),1,51)
  if(i%3==0)r(x,149,2,2+roll(6),48)
 }
 for(let x of [5,12,20,70,76,168,180,213,224,228])debris(x,140+roll(4))
 for(let x of [15,84,172,218]){r(x,144,8,2,65);r(x+1,143,5,1,91);p(x+4,143,92)}
 require('./kanal15')('Drain',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkDrain')
 // Suckers and scar tissue spread across the underside of the beam.
 // At (center−12,26), draw the retractable tongue before the mouth,
 // starting under the upper lip at local (12,17). Corpse stays attached.
 const flesh={'#':112,k:96,b:97,d:98,r:99,m:100,g:101,o:102,
  e:106,s:107,c:108,h:109,a:110,y:46,w:47,t:76,x:120,l:127}
 const foot=`
 ...####..######...###...
 ..#kdrr##dmmdrr###dbk#..
 .#krmgmrmogrmggmrrrdkb#.
 .#dmrrmggmdrdmrrmmrdbk#.
 #kddmmmdrdmggmrdgmrdbkk#
 #kdrgmrdmgoomrdmdrrbdkk#
 .##dmmrmggmdrmdmdbkk##..
 ...#rmrmdrmrmbdddk##....
 ....#mdrmggmdrdbdk#.....
 .....#drgmrmrdkdb#......
 ......#rmrdrdkbb#.......
 .......#drdddbk#........`
 const lips=`
 ...###....###....
 ..#mgg####rrd#...
 .#mgordmmmrrdb#..
 .#gmdcgohhrdbk#..
 #drchoooaccdbbd#.
 #dgockbbkkbcskb#.
 #mhyxwxxxtxkcek#.
 #chyyxxxxyyxysb#.
 .#oywxtbxtxywd#..
 .#awwxtgkxxwwk#..
 ..#w#kglgk##w#...
 ...#..#gt#..#....
 ......#gt#.......`
 const grasp=`
 ....####..####....
 ...#rggm##grrm#...
 ..#gohmdddmggrb#..
 .#gmdoaaahhcdrrb#.
 .#osawwwyyyaasdb#.
 #mooyybwbkwkwohbk#
 #rokwxxwxxwxkysbk#
 #coxyxxxxxxxyxhdk#
 #hawxxxxkxxxxxysk#
 #ghwyxkygkxxwyac#.
 .#oywx#gg##xwwsb#.
 .#yyw##yg#.#wwd#..
 ..#y#.#lg#..#y#...
 ...#..#lg#...#....
 ......#lg#........`
 const full=`
 .....########.....
 ...##gogmmgmr##...
 ..#rgogmmrrrgmr#..
 .#mggmmrrooogmrd#.
 .#gmrggmmgmrrdmb#.
 #gmmoogmrmdggrdrk#
 #mgooogmrrmrrdmdb#
 #gogggmmmdrmdmrdk#
 #mggmmrrdrrdrdbbk#
 #dmmrdmgggmrdrbdk#
 .#rddmohhccsdbkb#.
 .#dbkochhaacdbkk#.
 ..#bddybbkybdbk#..
 ...##bwdkdwkk##...
 .....########.....`
 const shock=`
 ..####.....###.....
 .#ghaa#..##ma#.....
 #harcsh##hghod#....
 #ghswyaachhcrdk#...
 #cwyxywywhsbbbdk#..
 #hyxxxxxxxxxwssbk#.
 #cwysxxxxxxxxyck#..
 .#awyykxxxxkwys#...
 .#wy#kgtyykkwyk#...
 ..##.#y##tt##k#....
 .....#l#..##.......
 ......##...........`
 const husk=`
 .###..#######..####...#.
 #bdr##gddrdrm##drdb#.#d#
 #dmmrrmrmrrrddmrmmrb#db#
 #grdmmdmddbbrdrmgdbdrbb#
 .#bddrrdbkkbbrdbdbkdk##.
 ..#kbmdk##.##bkk#kkk#...
 ...#dkb#....#bdk#.......
 ..#rbkd#....#drk#..###..
 ..#mk##..#...#rb###rd#..
 ...#dk##rd#..#brdrdb#...
 ....#dbbr#....######....
 .....####...............`
 const mouths=[]
 for(let phase=0;phase<5;phase++){
  start(24,24,0)
  if(phase<4)stamp(0,0,foot,flesh)
  if(phase===0)stamp(5,8,lips,flesh)
  if(phase===1)stamp(5,9,grasp,flesh)
  if(phase===2)stamp(3,7,full,flesh)
  if(phase===3)stamp(2,4,shock,flesh)
  if(phase===4)stamp(0,0,husk,flesh)
  mouths.push(a)
 }
 emit('kkBarnacle',Buffer.concat(mouths))
 // Blow-moulded HDPE. Twin rim beads and a sealed filling port on top.
 start(16,22,0)
 const blue={'#':112,k:81,d:82,b:39,m:83,c:38,h:84,g:85,a:37,w:119,t:117,
  s:115,r:114,o:61}
 stamp(0,0,`
 ....########....
 ..##aggghhhh##..
 .#ghcccccddmb#..
 #gcbbbbbdwwdbb#.
 #hccbbbbbrsbmd#.
 .#aghccbmmbdd#..
 .#ddddddddddk#..
 #bgaacccbbbmdk#.
 #baccccbbbbddk#.
 #baccbbbbbbddk#.
 #bhccbbbbbbddk#.
 #bhccbbbbbbddk#.
 #bcbbbbbbbmddk#.
 .#mbbbbbbbddk#..
 .#ddddddddddk#..
 #bghcccbbbbmdk#.
 #mhccbbbbbbddk#.
 #bhccbbbbbmddk#.
 #mbcbbbbbmmddk#.
 .#mbbbmmmddkk#..
 ..##dddddkk##...
 ....#######.....`,blue)
 emit('kkDrum')
 // Reservoir. The outflow, deep channel and two dry piers all share
 // the exact x=96 and x=176 seams used for the floating walkway.
 start(240,160,112);masonry(true)
 for(let x of [1,78,176,227])abutment(x,4,60)
 // High brick sluice. Silt streaks in the bright mortar.
 for(let i=0;i<30;i++){
  let x=95+roll(79)
  r(x,21,1,roll(14)+1,49)
 }
 b(98,18,76,45,49,112)
 r(101,20,70,38,112)
 for(let i=0;i<11;i++){
  let x=103+i*6
  column(x,23,36,[49,115,50,48])
  r(x+1,37,1,12,51);r(x+2,48,1,11,73)
  r(x,51+roll(4),3,4,48)
 }
 for(let y of [28,43,52])stripe(101,y,70,[50,49,48,112])
 for(let x of [96,168]){
  column(x,24,36,[112,49,115,51,50,50,48,112])
  stripe(x-1,55,10,[112,115,50,49,48,112])
  for(let y of [27,39,51])stamp(x+2,y,'kd. skk .k#',metal)
 }
 // Narrow spill under the gate, ink-dark between the bars.
 for(let x=104;x<168;x+=3){
  let y=53+roll(4)
  r(x,y,3,65-y,17+roll(2))
  if(roll(3)>0)r(x+1,y+2,1,5,19)
 }
 // Corroded pipes and a service gantry.
 for(let x of [19,32,196,203])conduit(x,0,60)
 stripe(13,27,64,[112,115,49,48,112])
 stripe(188,29,42,[112,115,49,48,112])
 r(0,0,240,6,112);main(0,1,240,true)
 for(let i=0;i<8;i++)r(101+i*9,11,3,4,48)
 stripe(0,17,240,[112,115,49,48,112])
 for(let x of [21,76,190,225])column(x,0,21,[112,114,48,112])
 for(let x=8;x<=239;x+=18)r(x,19,2,1,115)
 // Cool linear fixtures and their broken reflections in the water.
 for(let x of [40,122,194]){
  q(x-2,18,32,7,112);stripe(x,20,28,[115,117,119,86])
  for(let end of [x,x+26])r(end,20,2,4,49)
 }
 // Relief pipe on the right with an old gauge.
 b(189,37,34,21,49,112);b(190,38,32,17,114,48)
 for(let i=0;i<6;i++)r(208,41+i*2,10,1,48)
 o(199,46,7,7,48);o(199,46,5,5,52);o(199,46,4,4,93)
 l(199,46,196,44,99);p(199,46,113)
 for(let x of [189,221])r(x,58,3,5,48)
 // Missing enamel and a faded inspection card under the pressure gauge.
 r(199,55,7,6,48);r(199,55,6,5,68);r(200,56,4,1,94);r(200,58,3,1,65)
 r(213,53,4,1,65);r(216,53,2,2,73);r(217,54,1,3,72)
 // Handwheel backing, exactly aligned to kkValve at (48,40).
 column(51,26,36,[112,114,51,52,51,50,50,49,48,112])
 b(41,33,30,30,49,112)
 r(42,34,28,2,116);r(43,36,26,25,50)
 for(let x of [43,66]){
  for(let y of [36,57])stamp(x,y,'ggk ddk kk#',metal)
  r(x,42,2,12,48)
 }
 o(55,47,10,10,48);o(55,47,8,8,112)
 // Isolated light on an old caution label.
 r(49,58,14,3,72);r(49,58,14,2,61)
 for(let x=51;x<62;x+=5)l(x,59,x+1,58,72)
 // Walkways. The painted edge is wholly within the boardable tiles.
 for(let y=64;y<160;y++)for(let x=0;x<240;x++){
  const j=y-64,offset=x+Math.floor(j*.39)
  let inLight=(offset>22&&offset<72)||(offset>185&&offset<225)
  let c=inLight?115:114
  if((x+((j/20|0)%2)*12)%36===0||j%20===0)c=inLight?114:48
  if(j<3)c=48
  p(x,y,c)
 }
 for(let i=0;i<180;i++){
  let x=roll(240),y=68+roll(79)
  let c=a[x+y*240]
  if(c<114)continue
  r(x,y,1+roll(4),1,c===115?roll(3)?50:116:49)
  if(i%5===1)r(x-1,y+1,2,1,c===115?114:48)
 }
 // Drain slots, damp seams and several hairline cracks along the quay.
 for(let [x,y] of [[23,68],[193,135],[59,135],[201,68]]){
  b(x,y,18,6,114,48)
  for(let k=2;k<17;k+=3)r(x+k,y+1,2,4,112)
  r(x+1,y+5,16,1,50)
 }
 run(48,73,84,70,88,65,88,59,93,58,96)
 run(48,68,88,68,91,65,92)
 run(48,187,120,192,117,197,117,203,111)
 run(48,197,117,199,122)
 // Inside the tank the spill spreads out and deepens toward the bottom.
 r(96,60,80,100,16)
 for(let y=61;y<160;y++)for(let x=96;x<176;x++){
  let z=y-60,dx=Math.abs(x-136),t=dx+Math.floor((z+dx)/4)
  let c=dx>36?16:t<26||dx<25?17:16
  if(z<9&&dx<32)c=18
  if(z<5&&dx<32)c=19
  if(z>79)c=16
  p(x,y,c)
 }
 for(let i=0;i<165;i++){
  let x=99+roll(68),y=61+roll(94),c=a[x+y*240]
  r(x,y,2+roll(6),1,c===16?17:roll(4)?c+1:c-1)
  if(i%4==0)r(x+3,y+1,4,1,c)
 }
 for(let i=0;i<45;i++){
  let x=105+roll(57),y=61+roll(7)
  r(x,y,2+roll(5),1,i%3?20:86)
  if(i%4==0)p(x+1,y-2,86)
 }
 for(let y=69;y<140;y+=1+roll(4)){
  let x=128+roll(10)
  r(x,y,1+roll(10),1,y<90?19:18)
  if(y%3==0)r(x+3,y+1,2,1,y<82?20:19)
 }
 for(let [x,y] of [[110,80],[150,91],[114,116],[139,131],[107,149],[133,72],[150,123]])glint(x,y,18,19)
 // Depth staff and the rusted lip. The landing remains open on row 6.
 for(let x of [90,176]){
  column(x,60,100,[112,115,114,114,48,112])
  for(let j=0;j<20;j++)for(let k=1;k<5;k++){
   let offset=(x==90?k:5-k)
   for(let t=0;t<4;t++)p(x+k,j*5+60+t,(offset+t+j*5)%10<5?75:113)
  }
  for(let y of [64,89,97,108,129,147])stripe(x,y,6,[112,115,49,112])
  r(x,98,6,11,114);r(x+1,98,4,11,115)
  for(let y=100;y<108;y+=3)r(x+1,y,4,1,51)
 }
 for(let x of [96,173]){
  r(x,67,3,25,49)
  for(let y=69;y<90;y+=4)r(x,y,(y-69)%8?2:3,1,53)
 }
 // Discarded washers and scraps at the foot of the wall.
 for(let [x,y] of [[14,64],[75,66],[184,65],[216,137]]){
  stamp(x,y,'....dd. .ssdgsk kdkskkk .kkk...',metal)
 }
 // Foreground toe board and rail run to the water's edge.
 for(const [x,u] of [[0,90],[182,58]]){
  stripe(x,144,u,[48,49,115,114,48,112,114,114,48,113,112,113,113,112,112,112])
  for(let i=x+4;i<x+u-1;i+=17)column(i,146,14,[112,115,49,112])
  stripe(x,150,u,[112,75,74,72,112])
 }
 for(let x of [1,227]){
  abutment(x,63,31);abutment(x,116,31)
  for(let y of [97,110])stripe(x-1,y,14,[48,115,49])
 }
 require('./kanal15')('Sluice',{a,w,h,p,r,l,o,b,q,cable,stamp})
 emit('kkSluice')
 // A floating section's top fills exactly one cell. Front pontoons
 // show through the gap below the decking. Do not bake in a shadow.
 start(16,20,0)
 stamp(0,0,`
 ################
 #thhggggghhhhhh#
 #gcbbbbbbbbmbmb#
 #hbhhhhhhhhhhmb#
 #hbddddddddddmb#
 #hbhhhhhhhhhhmb#
 #hbddddddddddmb#
 #hbhhhhhhhhhhmb#
 #hbddddddddddmb#
 #hbhhhhhhhhhhmb#
 #hbddddddddddmb#
 #hbhhhhhhhhhhmb#
 #gbddddddddddmb#
 #hcbbbbbbbbbbmb#
 #kddddddddddddk#
 #hggggghhhhgggg#
 #mbccmbkkmbccmb#
 #dbbbbddddbbbdd#
 .#ddddk##kdddk#.
 ..####....####..`,blue)
 emit('kkFloat')
 // Red shutoff wheel. The shadow is offset a pixel below the steel
 // spokes. Four hand-plotted spoke patterns advance by a quarter turn.
 const spokes=[[
   '.....rr.....','.....rr.....','.....rr.....','.....rr.....',
   '.....rr.....','rrrrrrrrrrrr','rrrrrrrrrrrr','.....rr.....',
   '.....rr.....','.....rr.....','.....rr.....','.....rr.....'
  ],[
   '.......rr...','.......rr...','rr....rr....','rrrr..rr....',
   '..rrrrrr....','....rrr.....','.....rrr....','....rrrrrr..',
   '....rr..rrrr','....rr....rr','...rr.......','...rr.......'
  ],[
   'r..........r','rr........rr','.rr......rr.','..rr....rr..',
   '...rr..rr...','....rrrr....','....rrrr....','...rr..rr...',
   '..rr....rr..','.rr......rr.','rr........rr','r..........r'
  ],[
   '...rr.......','...rr.......','....rr....rr','....rr..rrrr',
   '....rrrrrr..','.....rrr....','....rrr.....','..rrrrrr....',
   'rrrr..rr....','rr....rr....','.......rr...','.......rr...'
  ]]
 const ring=`
 .....######.....
 ...##hhhhhh##...
 ..#ohrrrrrrro#..
 .#ohrbb..bbrro#.
 .#hrb......brr#.
 #hrb........brr#
 #hrb........bvr#
 #hrb........bvr#
 #orb........bvr#
 #rrb........bvv#
 #vrb........bvv#
 .#vrb......bvv#.
 .#vvrbb..bbrvv#.
 ..#vvrrrrrrvv#..
 ...##vvvvvv##...
 .....######.....`
 const red={...metal,b:121,v:122,r:124,o:125,h:110}
 const wheel=[]
 for(let j=0;j<4;j++){
  start(16,16,0)
  const ribs=spokes[j].join(' ')
  stamp(2,3,ribs,{r:121});stamp(2,2,ribs,{r:125})
  for(const x of [2,13])for(const y of [2,13,14])p(x,y,0)
  stamp(0,0,ring,red)
  stamp(6,6,'.kk. kagk kddk .##.',metal)
  let [x,y]=[[7,1],[10,2],[12,3],[13,5]][j]
  stamp(x,y,'WW aa',{W:119,a:62})
  wheel.push(a)
 }
 emit('kkValve',Buffer.concat(wheel))
})()
