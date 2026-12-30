// Dog, facing left. 64 x 56 LCD pixels. Ground at (32,54), air in the stride.
// Plate and lens shapes are redrawn at the pixel grid. Limb pins are authored
// separately so the paws can stay put while the weight shifts above them.
;(()=>{
 const ink=112,steel=114,iron=113
 const paint={'#':ink,k:iron,s:steel,u:115,f:116,F:117,w:119,
   d:97,r:98,t:99,m:100,g:61,G:62,Y:63,
   b:121,c:123,e:124,E:125,O:127,a:84,A:86}
 const far={...paint,F:116,f:115,u:steel,s:iron,G:61,Y:62,g:61,m:100,t:99,r:98}
 function mark(x,y,s,dark=false){stamp(x,y,s,dark?far:paint)}
 // Chest: sloped yellow loader cowl with a raised central rail, worn
 // section of raw metal and a black socket underneath for the neck.
 function shell(x,y){
  mark(x-13,y-11,`
 ..........#########........
 .......###GggggGggg##......
 ......#GYGggmmmmgGGgg##....
 .....#YYGgmtttrrmgGgggg#...
 ....#YGGgmrrttttrmgGgggm#..
 ...#GGGgmrtmGGggtrmgGggm#..
 ..#YGGgmrmgGGGGggtrmgGgm#..
 .#YGGgmrmgGGGgggggtrmgGgm#.
 .#GGgmrtgGggggggggmrtgggm#.
 #YGGmrtgGggggmmmmmmrrmgmt#.
 #GGgmrtmrtrdtrtttrrrrmmttr#
 #Gggmrrmmmttrrddddd#rtmtrr#
 #ggmtrrttdd###kkksk##rttrd#
 #gmtrdd##kksssuuuskk#drdd#.
 .#mrrd##ksufFffuusk##ddd#..
 .#trd#kk#kksuusskk#kk###...
 ..#rd#suuk##kkk###ksk#.....
 ...##ksuukk####kkksk#......
 .....##ssskkkksssuk#.......
 .......###sssss###.........
 ..........#####............`)
 }
 function face(x,y,look){
  // Optical head rides on two rails. Keep the glint on camera left
  // when the housing tilts, and close a metal shutter for the blink.
  const high=look==2, down=look==1, closed=look==3
  mark(x-7,y-6,high?`
 ....#######....
 ..##ggGGggm##..
 .#YGGGggmmmmt#.
 #Ggtttttttttr#.
 #rd#####rrddkk#
 .##kkkkk##susk#
 ..#kssssk#kfsk#
 ..#skkkksk#kkk#
 ..#kksssk#kk##.
 ...#ssuu#ksu#..
 ....##kk#kk#...
 ......#####....`:down?`
 .......#####...
 .....##GGggg#..
 ...##YYGGgggm#.
 ..#YGGgggmmmt#.
 .#GGggmmmtttrk#
 #Ggmtttrrddkkk#
 #ttrd###ksfusk#
 #rd#kkkk#kfusk#
 .##kssssk#kkk#.
 ..#kkkkk#ksk#..
 ...#sss#kk#....
 ....#####......`:`
 .....#######...
 ...##GYGGggm#..
 ..#YGGGGggmmt#.
 .#GGggmmttttr#.
 #ggmttrrdddkks#
 #trd####ksuusk#
 .##kkkkk#kfusk#
 .#kssssk#kkkk#.
 .#kkkkkk#ksk#..
 ..#ssss#kss#...
 ...########....
 ...............`)
  const X=x-4,Y=y+(high?-1:down?3:1)
  mark(X-3,Y-3,closed?`
 ..###..
 .#uuk#.
 #kkkkk#
 #suuus#
 #kbcbk#
 .#kkk#.
 ..###..`:`
 ..###..
 .#bcb#.
 #bwOec#
 #cwEec#
 #ceecb#
 .#bbk#.
 ..###..`)
  // Hinge of the eyepiece.
  p(x+4,y-(high?1:0),116)
 }
 function knuckle(x,y,dark,pose){
  if(pose=='open')mark(x-6,y-5,`
 ....#####....
 .#.#rrmtm##..
 #f#tggGgmt#..
 #u#Gggmmrt#..
 #s#tmmtrrs#..
 .##rttduk#...
 ..#kk#s#k##..
 .#fu##us#uf#.
 .#us#.#sk#s#.
 .#sk#..##.#..
 ..##.........`,dark)
  else if(pose=='cup')mark(x-6,y-5,`
 ....######...
 ..##Gggggm#..
 .#u#gmmttr#..
 #sk#trrdkk#..
 .###kusu#kk#.
 .##.#kssk#uk#
 #us#.##kk#sk#
 #sk#...###s#.
 .##.......#..`,dark)
  else if(pose=='up')mark(x-6,y-5,`
 ..###...###..
 .#fu#..#fu#..
 .#us#.#us#.#.
 .#sk##ss##su#
 .#kssssk#ksk#
 ..#kukkkskk#.
 ..#tGGggmm#..
 ..#mggmmtr#..
 ...#mtttr#...
 ....#####....`,dark)
  else if(pose=='left')mark(x-6,y-5,`
 ..###..##....
 .#Ffu##gg#...
 ..##ks#Ggm#..
 .###ss#ggm#..
 #Fuu#k#mmr#..
 .##kkk#mt#...
 ..#sus#tr#...
 .#fu##rr#....
 ..##..##.....`,dark)
  else mark(x-6,y-5,`
 ....#####....
 ..##mgggm##..
 .#GYGGggmtr#.
 .#ggmmmttrr#.
 .#mttttrrd##.
 #f#rrrrdd#u#.
 #s#######ks#.
 .#Fuuk#uuk#..
 .#uss#kssk#..
 ..####.###...`,dark)
 }
 function shoulder(x,y,dark){
  mark(x-7,y-7,`
 .....#####.....
 ...##YYGGg##...
 ..#GYGggggmm#..
 .#GGgmmmmtttr#.
 .#Ggmmtttttrr#.
 #Ggmtttrrrdddk#
 #gmttrd####ksk#
 #mttrd#uufs#sk#
 #ttrd#ufussk#k#
 .#rdk#uskkuk##.
 .#dkks#usss#k#.
 ..##ksk####sk#.
 ....#ksssskk#..
 .....#######...`,dark)
 }
 function knee(x,y,dark){
  mark(x-4,y-4,`
 ...###...
 .##uuf##.
 #ufssssu#
 #usk#ksu#
 #ss#u#ss#
 #ksk#ksk#
 .#ksssk#.
 ..#####..`,dark)
 }
 function boot(x,y,dark){
  mark(x-7,y-5,`
 .....#####...
 ...##uggmt#..
 ..#GGg#ttr##.
 .#ggmt####sk#
 #mttr#uusssk#
 #kkk#kkkkkk#.
 .##########..`,dark)
 }
 // A short, bevelled bar between two pin centres. Each layer has its
 // own staircase for the top edge, flange and facing plane.
 function rod(x,y,X,Y,width,dark,warm=false){
  const ramp=warm?(dark?[97,98,99]:[98,100,62]):(dark?[113,114,116]:[113,115,117])
  for(let size=width;size>=1;size--){
   const color=size==width?ink:size==width-1?ramp[0]:ramp[1]
   for(let i=-size;i<=size;i++)for(let j=-size;j<=size;j++)
    if(i*i+j*j<=size*size+1)l(x+i,y+j,X+i,Y+j,color)
  }
  const [dx,dy]=Math.abs(x-X)>Math.abs(y-Y)?[0,2]:[2,0]
  l(x-dx,y-dy,X-dx,Y-dy,ramp[2])
 }
 function arm(x,y,X,Y,h,v,dark,shape){
  rod(x,y,X,Y,3,dark,true)
  rod(X,Y,h,v,4,dark)
  if(Math.abs(Y-v)>11&&dark) {
   // Counterweight cable is slack on the inside of each elbow.
   let sign=-1
   l(X+6*sign,Y,h+5*sign,v,ink)
   l(X+6*sign,Y,x+4*sign,y,ink)
  }
  knee(X,Y,dark)
  if(!dark) {p(X-1,Y,121);p(X,Y,124);p(X,Y-1,125)}
  knuckle(h,v,dark,shape)
 }
 function leg(x,y,k,j,h,v,dark){
  rod(x,y,k,j,3,dark)
  rod(k,j,h+1,v-3,3,dark,true)
  knee(k,j,dark)
  boot(h,v,dark)
 }
 // Clavicle, head, hip; rear and front knee and foot; rear and front
 // elbow and wrist. Coordinates are keyed, not transformed images.
 const keys=[
 // Breathe, notice and blink
 [32,18,19,22,40,32, 27,37,25,49, 40,41,49,52, 9,31,8,46, 48,34,33,49,0],
 [32,17,19,21,40,32, 27,37,25,49, 40,41,49,52, 9,30,8,46, 48,33,33,49,0],
 [32,16,18,19,40,31, 27,36,25,49, 40,40,49,52, 9,30,8,46, 48,32,33,49,2],
 [32,18,19,22,40,32, 27,37,25,49, 40,41,49,52, 9,31,8,46, 48,34,33,49,3],
 // Forelimbs land, compress, launch; alternate the leading arm.
 [29,18,18,20,41,31, 33,38,42,45, 42,40,54,52, 11,31,8,46, 46,28,42,40,0],
 [31,22,18,25,41,33, 31,38,45,50, 41,41,56,49, 13,36,17,46, 45,33,32,44,1],
 [33,14,20,16,43,26, 34,36,51,44, 41,35,56,42, 20,27,25,37, 29,29,12,36,2],
 [29,18,16,20,41,31, 38,37,52,49, 34,40,44,47, 25,32,33,39, 29,35,14,49,0],
 [31,22,18,25,41,33, 37,39,52,49, 31,43,43,52, 23,33,29,42, 34,38,22,49,1],
 [32,15,19,17,44,27, 39,35,55,41, 37,38,51,46, 12,26,7,36, 40,31,29,41,2],
 // Bow. Open the far claw and curl it around the ball.
 [30,21,20,25,40,33, 29,39,35,49, 41,42,50,52, 12,32,9,43, 48,34,40,49,1,'open'],
 [28,24,19,28,40,34, 27,40,35,49, 42,43,50,52, 11,32,7,38, 47,36,40,49,1,'open'],
 [28,26,19,29,40,35, 27,40,35,49, 43,43,50,52, 10,33,7,38, 47,37,40,49,1,'cup'],
 [30,20,23,23,40,32, 28,39,35,49, 40,41,50,52, 10,30,12,30, 48,34,40,49,1,'cup'],
 // Draw the ball in close, rock back, release and follow through.
 [38,18,31,23,41,31, 31,37,35,49, 40,41,50,52, 13,31,18,25, 48,31,39,46,2,'left'],
 [38,15,27,20,42,29, 32,37,35,49, 40,41,50,52, 12,12,26,13, 51,29,46,41,2,'up'],
 [29,15,22,20,41,30, 31,38,34,49, 40,41,50,52, 14,31,12,17, 47,31,45,46,0,'left'],
 [26,22,15,25,39,32, 27,38,34,49, 41,41,50,52, 13,30,7,39, 44,35,38,49,1,'open'],
 // Fold onto haunches. Hover the near paw, then cock the head.
 [32,23,18,25,44,40, 31,40,27,49, 40,43,36,52, 13,34,10,46, 48,37,43,49,0],
 [34,20,20,22,44,41, 31,41,27,49, 40,43,36,52, 16,31,10,46, 47,36,32,42,2,'','open'],
 [34,18,18,19,44,41, 31,41,27,49, 40,43,36,52, 16,31,10,46, 45,34,29,32,2,'','left'],
 [34,20,18,22,44,41, 31,41,27,49, 40,43,36,52, 16,31,10,46, 45,35,29,39,1,'','open'],
 // Brace, lift, lock the elbow and drive down through the knees.
 [29,25,18,27,41,35, 30,40,36,49, 42,43,51,52, 12,32,8,40, 38,40,22,46,1,'up','up'],
 [31,18,18,22,40,31, 28,37,36,49, 40,41,51,52, 11,23,8,11, 40,26,31,12,2,'up','up'],
 [33,14,21,18,41,27, 29,36,36,49, 42,40,51,52, 12,17,9,6, 46,20,35,6,2,'up','up'],
 [26,29,16,32,42,38, 27,42,36,49, 45,44,54,52, 9,36,8,46, 36,42,22,49,1]
 ]
 const pages=[]
 for(const [x,y,h,v,bx,by,k,j,t,u,K,J,T,U,e,f,m,n,E,F,M,N,look,shape,nears] of keys){
  start(64,56,0)
  leg(bx-5,by-1,k,j,t,u,true)
  shoulder(x-11,y,true)
  arm(x-11,y,e,f,m,n,true,shape)
  rod(x+5,y+4,bx,by,5,false)
  leg(bx+2,by,K,J,T,U,false)
  knee(bx,by,false)
  for(let i=0;i<2;i++){
   let low=y+13+i*3
   l(x-8+i*3,y+3,x-4+i*3,low,ink)
   l(x-4+i*3,low,x+1+i*3,low,ink)
   l(x+1+i*3,low,x+6+i*3,y+6,ink)
  }
  shell(x,y)
  face(h,v,look)
  if(nears=="up")shoulder(x+8,y+2,false)
  arm(x+8,y+2,E,F,M,N,false,nears)
  if(nears!="up")shoulder(x+8,y+2,false)
  pages.push(a)
 }
 emit('kkDog11',Buffer.concat(pages))
 // Mirror the run only. The throwing hand always keeps its own keys.
 const right=Buffer.concat(pages.slice(4,10))
 for(let i=0;i<right.length;i+=64)right.subarray(i,i+64).reverse()
 emit('kkDogRight11',right)
})()

// Dialogue close-up. A camera nested under an old machine cowl. Catch a
// reflection of the yard lights in the iris, then blink the shutter over it.
;(()=>{
 const colors={'#':112,n:113,s:114,u:115,f:116,F:117,W:118,w:119,
   d:97,r:98,t:99,m:100,g:61,G:62,Y:63,
   b:120,j:121,c:122,v:123,e:124,E:125,O:126,H:127}
 function layer(x,y,lines){stamp(x,y,lines,colors)}
 const close=[]
 for(let f=0;f<3;f++){
  start(44,44,49)
  const tilt=f==1
  // Neck cabling disappearing behind the armoured collar.
  layer(1,25,`
   ........############....................
   ......##sssuuusssnn##...####............
   .....#uufFsnnnnsunnn####nnn###..........
   ....#us#snsssnn##snn##sssfusn##.........
   ...#un#n###nnnnn#nn###nssssnnn##........
   ..#sn##nnnn##nnnssn##ns###nnnnn##.......
   ..#sn#ssnnnn####nnn##nsnsu#nnnnn##......
   ..#nnnnnnnnnsssun##nn#suuff#ssssn#......
   ..#nnnnnnnun#nnn##sunn######nsssn#......
   ..#nsnssnnssn##sunfFunnnnnnnnuun#.......
   ..#nssfffnnn#snfFffun#nnnnnnnsnn##......
   .##nnnsssnnsufFffusnn#nnnnnnnnn#mt##....
   .#usnnnnnnnuffussnnn###nnnnnnn#Gggtr#...
   #suusnnnnnnssnnnn##nnn#nnnnnn#GGggmrr#..
   #ssunnnnnnnnnn###uuffsn#nnnn#YGGgmmtrr#.
   #ssnnnnnsnnnnnnsuuusssnn####GGggmmttrd#.
   #nnsuufffusnnnnsssssnnn#GGGGggmmmttrrd##
   #nnnssuuussnnnnnnnnnnnn#Gggggmmmttttrdd#
   #nnnnnnnnnnnnnnnnnnnnnn#ggggmmttttrrrrd#`)
  layer(2,tilt?1:2,tilt?`
  .............##########............
  ..........###Gggggggggg##..........
  ........##YYGGggmmmmmmgtm#.........
  .......#YGGgggmmmtttttmggg#........
  ......#GGgggmmttrrrttmmggGg#.......
  .....#GgggmmttrrrtmgggGGGGGg#......
  ....#GggmmtrrrtmggGGGGYYYYYGg#.....
  ...#gggmttrrtmggGGGYYYYGGGgggm#....
  ...#ggmttrtmgGGGYYYGGGgggggggm#....
  ..#ggmttrmgGGGYYGGggggggmmmmtr#....
  ..#gmtttmggGGGGgggggmmttttrrrd#....
  .#gmmttmgGGGggggmmmtttrrddddd##....
  .#gmttmgGGgggmmttttrrdd#######n#...
  .#mttmgGGggmmtttrdd###nnnsssssnn#..
  .#mttmgggmmttrdd###nnssuufufusssn#.
  #mttrtgmmttrd###nssuuufffffuuussnn#
  #mttrtmttrd##nnssuuffffffuuussnnnn#
  #ttrrtttrd#nnsssuufffuusssnnnnnnnn#
  #trdrttrd#nssssuuusssnnnnnnnnn###n#
  #trdrtrd#nsssusssnnnnnnnnnnnn#ssn##
  #rrdrrd#nssussnnnnnnnnnnnnnn#sussn#
  .#rdrd#nssssnnnnnnnnnnnnnnnn#nsusn#
  .#rdd#nssnnnnnnnnnnnnnnnnnnnn#nns#
  ..#dd#nsnnnnnnnnnnnnnnnnnnnnnn###
  ...##nnnnnnnnnnnnnnnnnnnnnnnn#`:`
  ............##########...........
  .........###GGgggggggg##.........
  .......##GYGggmmtttttmgm##.......
  ......#YYGggmmtttrrtttgggg#......
  .....#YGGgmmtrrrrttmggGGGGg##....
  ....#YGggmtrrtmgggGGYYYYYGGGg#...
  ...#GGggmtrtmgGGYYYYYGGGGGGggg#..
  ...#GggmtrmgGGYYYGGGggggggggggm#.
  ..#GggmtrmgGGYGGgggggggggggggmm#.
  ..#ggmttmgGGGGggggggmmmmmmmmmtt#.
  .#GgmttrgGGGgggggmmmtttttttttrr#.
  .#ggmtrmgGggggmmtttrrrdddddddd##.
  .#gmttmgGgggmmttrdd############n#
  #ggmtrgGggmmttrdd##nsssssssssssn#
  #gmttmgGgmmttrd##ssuuffffffuuusn#
  #gmttmggmtttrd#suuuffffffffuuusn#
  #mmtrmgmttrrd#suffffuuusssssssnn#
  #mttrgmmtrdd#suuffussnnnnnnnnnnn#
  #mttrmmttrd#suufusnnnnnnnnnnn###n#
  #ttrtmtrrd#suussnnnnnnnnnnnn#ssnn#
  #ttrttrrd#nssnnnnnnnnnnnnnnn#sussn#
  .#trttrd#nssnnnnnnnnnnnnnnnn#nsusn#
  .#rrtrd#nssnnnnnnnnnnnnnnnnnn#nns#
  ..#rrd#nnnnnnnnnnnnnnnnnnnnnnn###
  ...###nnnnnnnnnnnnnnnnnnnnnnn#`)
  // Left cheek hinge and heat sink.
  layer(2,tilt?20:18,`
   .....#######...
   ...##ffuuuss##.
   ..#fFffffuuusn#
   .#ffusnnnnssun#
   .#fun#####nsun#
   #fun#uffus#nsn#
   #us#uussus#nsn#
   #us#us#nsn#nsn#
   #ss#usnnnn#nsn#
   #sn#nssssn#nsn#
   .#nn#nnnn#nsnn#
   .#snn####nsnn#.
   ..#nsnnnnsnn#..
   ...#nnsssnn#...
   ....#######....`)
  const x=tilt?17:18,y=tilt?14:17
  layer(x-3,y-1,`
   ........##########.....
   ......##ufFFfffuss##...
   ....##uFFusnnnnnsssn#..
   ...#ufusnn######nnsun#.
   ..#ufsn##nnnnnnnn#nssn#
   .#fusn#nnnnnnnnnnn#nsn#
   #fusn#nnnnnnnnnnnnn#sn#
   #usn#nnnnnnnnnnnnnnn#n#
   #usn#nnnnnnnnnnnnnnn#n#
   #ssn#nnnnnnnnnnnnnnn#n#
   #ssn#nnnnnnnnnnnnnnn#n#
   #nsn#nnnnnnnnnnnnnnn#n#
   #nssn#nnnnnnnnnnnnn#sn#
   .#nssn#nnnnnnnnnnn#usn#
   .#nnssn#nnnnnnnnn#usn#.
   ..#nnsun##nnnnn##usn#..
   ...#nnsusn#####sssn#...
   ....#nnssuuuuuusnn#....
   .....##nnnnnnnnn##.....
   .......#########.......`)
  layer(x+1,y+2,f==2?`
   .....#####.....
   ...##suuu##....
   ..#uffffffs##..
   .#ufuuuuuuuus#.
   .#usssssssssn#.
   #snnnnnnnnnnnn#
   ###############
   #bjeEEeevvvcjb#
   ###############
   #nnnnnnnnnnnnn#
   .#nsssssssssn#.
   .#ssuuuuusssn#.
   ..#nnssssssn#..
   ...##nnnnn##...
   .....#####.....`:`
   .....bbbbb.....
   ...bbjccvjjb...
   ..bjveeEEEEvb..
   .bjvEwwHOEEevb.
   .bvewwwHOOEEvj.
   bjvEHwHOOOEEecb
   bceEOHHOOOEEwwb
   bceEEOOOOEEevHb
   bceeeEEEEEeeecb
   bjveeeeeeecvcjb
   .bjvveeeevvvcb.
   .bjccvvvvvccjb.
   ..bjccjjjccjb..
   ...bbjeEEvbb...
   .....bbbbb.....`)
  // Near shoulder comes forward when the head tips.
  layer(0,tilt?34:32,`
   .......#########.....
   .....##GGggggggg##...
   ...##YGGGGgggggggm##.
   ..#YYGGggggmmmmmgggt#
   .#YGGgmmttttrrrttmmgr#
   #GGgmttttrrrrddrrtmgm#
   #ggmtttrrd#######rtmgm#
   #mmtttrd##ffuussn#rtgm#
   #mttrrd#uFFfffuusn#tmmt#
   #ttrrd#uffuuuusssn#tmtr#
   #rrrd#ufsnnnnnsssn#ttrd#
   #rrd#ufsnnnnnnnssn#trrd#`)
  close.push(a)
 }
 emit('kkDogPortrait11',Buffer.concat(close))
})()
