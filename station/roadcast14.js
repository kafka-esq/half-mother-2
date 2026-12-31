// Coast actors. Every cel uses the LCD grid, facing east for the Scout Car
// and west for the two creatures. The renderer owns floor shadows and arcs.
;(()=>{
 const ink={
   '#':1,z:112,k:113,n:114,g:115,G:116,m:117,w:118,W:119,
   h:97,b:98,B:99,t:100,T:101,f:102,F:103,
   d:120,D:121,r:122,R:123,o:60,O:61,y:62,Y:63,
   s:65,S:66,j:67,J:68,e:69,E:70,i:50,I:51,c:52,C:53,L:54,
   x:81,X:82,Z:83,p:107,P:108,M:109,
   u:22,v:23,V:24,H:25,A:15,U:14,q:74,Q:75,N:76
 }
 const draw=(x,y,s,m=ink)=>stamp(x,y,s,m)
 function ride(f){return f===2?1:f===4?-1:0}
 function series(name,X,Y,N,paint){
   const sheet=[]
   for(let f=0;f<N;f++){start(X,Y,0);paint(f);sheet.push(a)}
   emit('kk'+name+'14',Buffer.concat(sheet))
   if(name==='Buggy'||name==='Ant'){
     // Mirror the geometry but keep the painted "17" legible both ways.
     if(name==='Buggy')for(const f of [0,1,2,3,4,8]){
       const top=24+ride(f)
       for(let y=top;y<top+4;y++)sheet[f].subarray(y*X+24,y*X+31).reverse()
     }
     for(const cel of sheet)for(let y=0;y<Y;y++)
       cel.subarray(y*X,(y+1)*X).reverse()
     emit(name==='Buggy'?'kkBuggyWest14':'kkAntEast14',Buffer.concat(sheet))
   }
 }
 function line(c,...pts){
   for(let i=2;i<pts.length;i+=2)l(pts[i-2],pts[i-1],pts[i],pts[i+1],c)
 }
 // Coordinates run between pixel centers. Keep the contour single-width,
 // even along thin tips. Separate strokes turn across the form, not the grid.
 function poly(fill,edge,...pts){
   let lo=h,hi=0,n=pts.length
   for(let i=1;i<n;i+=2){hi=Math.max(hi,pts[i]);lo=Math.min(lo,pts[i])}
   for(let y=lo;y<=hi;y++){
     let xs=[]
     for(let i=0;i<n;i+=2){
       let j=(i+2)%n,u=pts[i+1],v=pts[j+1]
       if((u<=y&&v>y)||(u>y&&v<=y))xs.push(pts[i]+(y-u)*(pts[j]-pts[i])/(v-u))
     }
     xs.sort((a,b)=>a-b)
     for(let i=0;i<xs.length;i+=2) l(Math.round(xs[i]),y,Math.round(xs[i+1]),y,fill)
   }
   line(edge,...pts,pts[0],pts[1])
 }
 function pipe(c,...pts){
   for(let i=2;i<pts.length;i+=2){
     const x=pts[i-2],y=pts[i-1],u=pts[i],v=pts[i+1]
     for(const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]])l(x+dx,y+dy,u+dx,v+dy,1)
   }
   line(c,...pts)
 }
 // Same face as hero12. His lower half is occluded by the near-side sill.
 const profile=`
 .....000000.....
 ...00333222000..
 ..0343322222110.
 .03332222112220.
 .03222221766710.
 .0222221755560..
 .02221000000000.
 .01117070955550.
 .0117678055!560.
 .0117877855!5760
 ..0112777111170.
 ...01177666110..
 ....007111110...
 ......011110....
 .......0000.....`
 const skin={0:1,1:97,2:98,3:99,4:100,5:79,6:78,7:77,8:75,9:119,'!':112}
 // The hub spins inside a stationary sidewall. Only the road tires carry
 // a broad, compressed contact patch. The wheels hang round in the flip.
 const tread=`
 .....zzzzz.....
 ...zzgnnnnzz...
 ..zgnnkkkknnz..
 .zgnkzzzzzkknz.
 .znkzgmGGgzkzz.
 zgnzgknnnkkzkzz
 znkzmnkkknkzknz
 znkzGnkkknkzkzz
 zkkzgnkkknkzkzz
 zkkznknnnkkzkzz
 .zkzzgnnnnzkzz.
 .zkkzzzzzzkkzz.
 ..zkkkzzkkkzz..
 ...zzkkkkkzz...
 .....zzzzz.....`
 function tire(x,y,f){
   draw(x-7,y-7,tread)
   if(y===28)r(x-4,y+7,9,1,112)
   const phase=f&3
   // Raised tread flashes only across the crown. A dark rim around
   // the warm spindle keeps the spokes separate at every angle.
   for(const [u,v] of [[[0,-6],[-5,-4]],[[2,-6],[-3,-5]],[[3,-5],[-2,-6]],[[5,-4],[-1,-6]]][phase])
     p(x+u,y+v,115)
   const [u,v]=[[3,0],[3,1],[2,2],[1,3]][phase]
   for(const [dx,dy] of [[u,v],[-v,u],[-u,-v],[v,-u]]){
     p(x+dx,y+dy,dx+dy<0?117:115)
     p(x+Math.round(dx*.67),y+Math.round(dy*.67),dx+dy<0?116:114)
   }
   r(x-1,y-1,3,3,112)
   r(x-1,y,3,1,99);p(x,y-1,61);p(x,y,62);p(x,y+1,98)
 }
 function beam(x,y){
   draw(x,y,`
   .....#######....
   ..###mgGgggg###.
   .#Wmggnnnnnnnnk#
   #gknzOOznzOOznkz
   #nkkzoozkzoozkk#
   .##############.`)
 }
 series('Buggy',56,36,9,f=>{
   const drive=f>0&&f<5, step=drive?f-1:0
   if(f===5){
     // Roof dug into sand. The engine, sill and struts hang free.
     pipe(99,6,14,15,29,19,33,32,33,44,16)
     pipe(114,17,16,15,29,31,33,34,17)
     draw(17,16,`
     #############....
     #nkkgkkknnnnk#...
     .#kngnnk####k#...
     .#gngnkk#..#k#...
     ..#nkkk#...#g#...
     ..#gnnn#...#k#...
     ...#nkkn#..#g#...
     ...#nnkk#..#g#...
     ....#ggkn#.#n#...
     .....####..#n#...`)
     pipe(75,25,16,37,29,40,29,46,17)
     r(13,32,24,4,1);r(14,33,22,1,98);r(16,34,13,1,100)
     pipe(115,41,16,45,22,52,23)
     beam(39,22)
     r(3,9,49,7,1);r(4,10,47,2,114);r(5,13,46,2,99);r(16,14,18,1,100)
     for(let i=19;i<37;i+=4)r(i,10,2,3,113)
     b(5,15,12,8,98,1);b(7,15,9,6,114,1)
     r(8,18,6,1,116);r(8,16,6,1,115)
     tire(11,8,3);tire(44,8,1)
     return
   }
   if(f===6||f===7){
     // Side roll through two distinct foreshortened views. Show the skid
     // plate and the opposite tires before the driver seat reappears.
     const under=f===6
     let y=under?4:17
     pipe(99,5,y+9,13,under?26:7,17,under?30:5,33,under?30:5,46,y+10)
     r(13,under?28:4,23,4,1);r(14,under?29:5,20,2,98)
     r(16,under?30:5,10,1,101)
     pipe(114,16,y+9,18,under?28:8,32,under?29:8,36,y+9)
     pipe(114,43,y+11,48,y+8,54,y+8)
     tire(10,under?8:12,1);tire(43,under?8:12,3)
     r(3,y+4,48,11,1)
     r(11,y+5,32,9,114);r(12,y+6,30,7,113)
     for(let x of [15,22,29,36]){
       l(x,y+6,x+2,y+12,115);p(x,y+5,117)
     }
     r(14,y+11,28,1,112)
     r(9,y+13,39,2,98);r(14,y+13,23,1,100)
     b(16,y+7,11,6,114,1);r(17,y+8,9,1,115)
     for(let x of [17,25])p(x,y+10,116)
     if(!under){
       draw(14,10,`#####... #Gnnn#.. #ngkk#.. #nknk#.. #nknn#.. .#nnnn#. .#nnnn#. ..#nknn# ..#nkkk# ...####.`)
       beam(39,13);r(12,20,34,2,1);r(14,20,28,1,74)
     }
     tire(11,under?17:27,2);tire(44,under?17:27,0)
     return
   }
   const y=ride(f)
   // Far tires, axle and floor. The ground contacts stay still while
   // the seat, the driver's grip and the gun ride on the suspension.
   for(const x of [8,41]){
     q(x-6,20,13,13,112);q(x-4,22,9,9,113)
     r(x-4,29,8,2,112);r(x-5,23,1,3,114)
   }
   r(1,23+y,53,5,1);r(4,24+y,46,2,114);r(17,27+y,22,2,113)
   pipe(115,5,20+y,14,5+y,18,3+y,31,3+y,41,19+y,48,22+y)
   pipe(74,13,22+y,14,6+y,17,2+y,32,2+y,35,5+y,42,20+y)
   // Folded lip of the roll cage, with a short sunlit edge.
   draw(14,1+y,`
   ..##################..
   .#fFFFFTTTTtttBBBBbb#.
   #tbhhhhhhhhhhbbbbbbbt#
   #bz#################b#`)
   // The dark cooling fins sit behind the top of the wheel housing.
   draw(0,11+y,`
   .....######.....
   ...##Gggnkn####.
   ..#gnnkzzkn#TTb#
   .#mGgggggkn#Oob#
   .#nnzzzznkn#oob#
   .#gnggggnkn#Ttb#
   ##nnzzzznkn#oob#
   #R#nggggnkn#bbh#
   #o#kkkkkkkn####.
   #r##tttBBBBbb#..
   .############...`)
   draw(15,9+y,`
   .####....
   #Ggnn#...
   #gnkk#...
   #gnkk#...
   .#nnk#...
   .#gnnk#..
   .#gnkk#..
   ..#nnkk#.
   ..#gnnn#.
   ..#gnnng#
   ...#nkkk#
   ...#kkkn#
   ....####.`)
   pipe(113,32,18+y,36,22+y,41,22+y)
   if(f!==0){
     draw(19,16+y,`
     .########......
     #nooQgTgn#.....
     #gOognnog##....
     #nQognnnTTn#...
     .#noonnkoOtn##.
     .#gnngnknnnngn#
     ..#kkknnk###nn#
     ..#nkkknnk##kk#
     ...############`)
     draw(f===8?16:17,4+y,profile,skin)
   }
   pipe(115,31,16+y,34,21+y)
   if(f!==0)draw(25,17+y,`...####.. .##ggng#. #yyonmg#. #Ooonnk#. .#QQ###.. ..##.....`)
   pipe(115,37,21+y,43,16+y,50,16+y)
   beam(40,11+y)
   // Amber upper rail against the dark seat. A double lip runs under
   // the door number and into the forward fender.
   pipe(99,4,22+y,14,17+y,22,24+y,32,24+y,42,20+y,51,21+y)
   line(61,14,17+y,21,23+y)
   r(15,25+y,24,4,1);r(16,25+y,22,1,100);r(19,26+y,17,1,98)
   draw(36,17+y,`
   ...############.....
   ..#FffTOOOootbb##...
   .#tTttBBBBBbbhh#yY#.
   #tbhhhhhhhhhhzh#yy#.
   #h##############Oo##
   ##.............##gn#
   .................##.`)
   draw(21,22+y,`
   .###########.
   #TyyyyyyOOOt#
   #OOOhOOhhhOB#
   #OOhhOOOOhOB#
   #OOOhOOOhOOb#
   #OOhhhOhOOob#
   #tBbbbbbbbbh#
   .###########.`)
   tire(11,28,step);tire(44,28,step+1)
 })
 // The antlion's hips carry a pair of green shell plates, divided by a
 // charcoal ridge. Amber lower legs fold forward at the knee.
 series('Ant',34,28,7,f=>{
   const [x,y,paw,hind]=[[0,0,0,0],[0,-1,2,-2],[-1,0,1,1],[0,-1,-1,2],[-1,-3,0,-1],[-3,-2,2,2],[0,5,3,-3]][f]
   const rear=f===4,leap=f===5,dig=f===6
   if(!dig){
     pipe(97,15+x,14+y,19+x,10+y,23-hind,24+(f===3?-3:0))
     pipe(98,11+x,15+y,7+x,10+y,3-paw,22+(f===1?-3:0))
   }
   draw(11+x,2+y+(rear?1:0),`
   ...........##......
   ..........#qQ#.....
   ........##QNQq#....
   ......##NOQqqN##...
   ....##yeJnbQvvVB#..
   ...#UVVvnnbvvVA##..
   ..#VvvvnkcvVvUq#...
   ..#VvunkcvVvqQ#....
   .#VvinkcvVUbQ#.....
   .#vukccvVLhQ#......
   #nkncVVUhqq#.......
   #nvvVUHhbb#........
   .#vuUhzbq#.........
   ..######...........`)
   if(leap||rear){
     const z=leap?4:0
     poly(68,97,13+x,13+y,6+z,1,12+z,4,18+x,12+y)
     line(101,8+z,3,12+x,9,15+x,12)
   }
   if(!dig){
     const st=26-(f===1?2:0)-(leap?5:0)
     const stop=29+hind
     pipe(97,18+x,14+y,25+x,8+y,stop,st-3)
     line(101,20+x,12+y,25+x,8+y,27+x,14+y)
     line(1,stop,st-3,stop+1,st+1);p(stop,st-2,74)
     r(24+x,8+y,2,2,61)
   }
   const drawFace=()=>draw(4+x,10+y,`
   .....#######.
   ...##gGnnqq#.
   ..#knn#oo##..
   .#nvVVv#Qgn#.
   .#vVHyVvnbB#.
   #VVVVvvuqg#..
   #ukknvUn#n#..
   #n#y#nnk##...
   ##y#g#y#.....
   .#Q#.#Q#.....
   .##..#O#.....
   .....##......`)
   if(!dig){
     const knee=rear?4:leap?1:11+paw
     const heel=rear?2:leap?1:7-paw
     const a0=rear?8:leap?11:6+y
     const b0=rear?18:leap?19:27-(f===3?3:0)
     pipe(98,16+x,16+y,knee,a0,heel,b0-4)
     line(100,16+x,16+y,knee,a0,heel+1,b0-7)
     l(heel,b0-4,heel,b0,1)
     r(knee-1,a0,2,2,101);p(knee-1,a0,62)
     p(14+x,14+y,98)
   }else{
     for(let j of [1,6,18,24]){r(j,24+(j&1),4,1,75);r(j+1,23+(j&1),2,1,69)}
     r(0,26,34,2,0)
   }
   drawFace()
 })
 // The duel pose is nearly head-on. It draws back the front limbs as the
 // abdomen rises, then throws them toward the screen and spreads its jaw.
 function limb(x,y,u,v,m,n,fg){
   const left=m<u?-1:1
   const j=fg?99:73
   pipe(j,x,y,u,v)
   poly(j,1,x-2,y-1,u-2,v,u+2,v,x+2,y+1,x,y+2)
   line(fg?101:75,x,y-1,u,v+1)
   poly(fg?75:98,1,u-2,v,u+2,v,u+2+left,v+7,m,n,m-left,v+Math.floor((n-v)*.76),u-2,v+5)
   line(fg?101:74,u-1,v+1,u,v+5,m-left,n-6)
   line(97,u,v+4,u+left,v+10)
   draw(u-2,v-2,`.###. #ggn# #Noq# #qbb# .###.`)
   p(u-1,v-1,fg?62:76)
 }
 series('BugBattle',72,62,5,f=>{
   const [x,y,high]=[[0,0,0],[0,1,-1],[0,-3,-3],[-3,4,3],[3,1,4]][f]
   const strike=f===3,arch=f===2,hit=f===4
   limb(33+x,17+high,22+x,12+high,14,42,0)
   limb(48+x,17+high,56+x,12+high,59,43,0)
   if(strike||arch){
     poly(69,97,34,23,12,3,22,7,37,18)
     line(76,14,5,32,18)
     poly(70,97,39,23,65,3,57,11,44,25)
     line(75,61,7,44,23)
   }
   // Swept, sharply ridged wing cases and the seam between them.
   const i=22+x,j=4+high
   draw(i,j,`
   ....................###.........
   ...................#gQq#........
   ..................#goOqb#.......
   ................##gyOqqbq#......
   ..............##gyONqqhQNb#.....
   ............##gyONQqhhqNyyB#....
   ..........##mOONQqhnnBQeeUNb#...
   .......###yOONQqhnnngbeQNUUVB#..
   .....##NyONNQbhhnkngnQNeUvVVBb#.
   ...##OONNNQqhhhnkngnQeUUvVvVOOb#
   ..#OOQqqbhhhhhnkngnQeUUNQQQQqhh#
   ...#qNVVVVvvuhkngnNUUQqhhhbbhb#.
   ...#bANUVVVvuknngNUNQbUNUVVuq#..
   ...#bAVVvvvuknngNNQbVUVVVVuq#...
   ...#qUVVVvuknngUNqvVUVVVVuq#....
   ...#qUVVvvuknggVQvVUVVVVuq#.....
   ...#qUVVvuknggvVvVUVVVvuq#......
   ...#qVVvvukngvVvVUVVVvuq#.......
   ...#qVvvukngvVvVUVVVvuq#........
   ...#bvvuukngvVVUVVVvuq#.........
   ...#uvvukncvVVUVVVvuq#..........
   ...#quukngvVVUVVVvuq#...........
   ...#qvukncVVUVVVvuq#............
   ...#qukncVVUVVVvuq#.............
   ...#qukncVVVVvubq#..............
   ....#ukkcVVVvubq#...............
   .....#nnvVvUubq#................
   ......##nnnubb#.................
   ........######..................`)
   // Hip sockets.
   for(let u of [21+x,39+x])draw(u,25+y,`
   ...####...
   .##Gggn##.
   #nknnnnkn#
   #nooTbbnk#
   #noTobbkn#
   #noobhhkn#
   .#nbhhnn#.
   ..######..`)
   if(arch){
     limb(24,30,9,5,2,32,1)
     limb(42,30,62,5,69,31,1)
   }else if(strike){
     limb(23,33,6,28,3,60,1)
     limb(40,33,62,31,66,61,1)
   }else{
     limb(24+x,30+y,12+hit,17+y,hit?8:2,56-hit*4,1)
     limb(43+x,30+y,59+x,16+y,69,60-hit*3,1)
   }
   const xx=15+x, yy=23+y
   // Throat and paired teeth under the broad shield.
   draw(xx+4,yy+14,`
   ...############...
   ..#nnhhbbbbhhhn#..
   .#ngnhhh#h#hhhnn#.
   .#gbhhhhb#hhhhhn#.
   #nkhhnhhhhhhhkhhn#
   #khhhhhhkknnnkkhn#
   .#h##hhkknhhhnnh#.
   ..#..###nhhhhhk#..
   ........######....`)
   draw(xx+(strike?-1:1),yy+14,`
   ..#####.
   .#gnnn#.
   #nGggn#.
   #nzTn#..
   #nyyq#..
   #qYOb#..
   #qYOb#..
   #qOq#...
   .#oq#...
   .#oq#...
   .#q#....
   ..#.....`)
   draw(xx+(strike?16:13),yy+18,`
   .#####..
   #gGGnn#.
   #nnqqgn#
   #nqTTqn#
   .#OYyqn#
   .#Oyyq#.
   .#OyOq#.
   ..#yOq#.
   ..#OOq#.
   ...#oq#.
   ...#qh#.
   ....##..`)
   draw(xx,yy,`
   ............#######........
   ..........##ngGGGgn##......
   .........#nGgngnnnnng#.....
   ........#gnnnnhhhknnng#....
   ......##gnhhQQOoyQqhkn#....
   .....#gnn#QNNNUUUUQqhgn#...
   ....#gkn#NUNUAVVVUVUQbgn#..
   ...#nkn#NVVAVVVVVVUUVQqnn#.
   ...#kn#NVVVVVVVVVVVVUUQqn#.
   ..#nn#NVVUVVVVVVVVVVVvUQn#.
   ..#k#NUVUVVvVVVVVVVVvuvuq#.
   .#g#NQVVVVvVVVVVVVVvvuvuq#.
   .#n#NUVVVvVVVVVVVvvvuvvuq#.
   .#kqVVVVvVVVVVVvvvvuvvub#..
   #nqVVVvvVVVVvvvvvuuvvubq#..
   #nUVVvvVvvvvuuvvvuvvubq#...
   #ngvvvvnnnuuvvvvuvvubq#....
   #nknnngggnnnuvvuvvubq#.....
   #gknnkhhhknnnnuuvubq#......
   #znh##...##ggnnnuubq#......
   #n##.......##nggnnbq#......
   ##...........#nnngbq#......
   ..............#nnnb#.......
   ...............#nnn#.......
   ................#nn#.......
   .................#n#.......
   ..................##.......`)
   if(hit){line(73,xx+19,yy+7,xx+15,yy+12,xx+17,yy+13,xx+13,yy+17);p(xx+18,yy+9,62)}
 })
 // The two ducts share a four-step rotor pattern. The rotor flicks through
 // the opening in the hull, while the forward flipper takes a slower stroke.
 const glass={...ink,a:39,A:38,V:37,U:9,u:17,H:49}
 series('Sky',56,36,4,f=>{
   let y=[0,-1,0,1][f]
   const Y=12+y
   o(40,Y,11,11,1);o(40,Y,10,10,114);o(40,Y-1,10,9,67)
   o(39,Y-2,9,8,69);o(40,Y,9,8,41);o(40,Y+1,8,7,0)
   line(55,33,Y-7,36,Y-9,40,Y-10,43,Y-10)
   // Four subtly bent vanes, drawn at each phase.
   let [a1,b1,c1,d1]=[[40,-7,48,0],[43,-7,48,3],[46,-5,46,5],[48,-3,43,7]][f]
   for(let s of [1,-1]){
     line(1,40,Y,40+s*(a1-40),Y+s*b1)
     line(1,40,Y,40+s*(c1-40),Y+s*d1)
     line(114,39,Y,39+s*(a1-40),Y+s*b1)
     line(114,40,Y-1,40+s*(c1-40),Y+s*d1-1)
   }
   line(1,43,Y,51,Y-1,55,Y-4)
   draw(29,8+y,`
   ...#######............
   .##SeeEEeJ##..........
   #JejjiHnGgng########..
   eEiH#nXuVUaHHnngIIIn##
   JiH#nXuaAAaHknn#####..
   iHH##nkHuuHnk##.......
   ##nnn###kk###.........
   .###knnn##............`,glass)
   // Stub wing on the far side, barrel and gill tendrils.
   poly(114,1,17,16+y,12,11+y,7,11-y,19,20+y)
   pipe(114,2,25,13,20+y)
   pipe(115,1,26,8,23)
   pipe(41,23,22+y,23,28+y,26,32+y)
   line(1,26,23+y,29,29+y,32,30+y)
   draw(8,9+y,`
   ..................######....
   ..............####jEEEJe#...
   ..........####JeEJJSiHHn##..
   ........##JEELJjiHHH#Unni##.
   ......##eLJjiHH##HHH#UAHn#..
   ....##JEjiHHH##gnHkin###n#..
   ...#eEiHHH##ngVaaknHinnn#...
   ..#eJiH##ngVUAaak#iIJen#....
   .#JIHHHn#VAaauuH#iIJJi#.....
   #gnnkHHk#aauuHkHiIjSi#......
   #UUAnkkkn###knniJJin#.......
   #aaHnknnnnggIIJJin##........
   #nnkn#kkIgIIIIin##..........
   .#kk#nnkkinnnn##............
   ..##.##kkkk###..............
   .......####.................`,glass)
   p(8,19+y,f==1?9:38)
   let t=[-1,-5,1,4][f]
   poly(67,1,27,18+y,31,17+y,38,24+t,40,29+t,36,29+t,30,25+t,27,21+y)
   line(69,29,19+y,36,25+t,38,27+t)
   line(114,28,20+y,32,25+t,36,28+t)
   p(29,19+y,55)
   line(1,16,22+y,14,24+y,11,24+y)
 })
 series('Gunship',100,64,8,f=>{
   let j=f&3,y=[0,-1,0,1,0,-2,2,4][f]
   const hit=f==5,burn=f>=6,dead=f==7,X=73+(hit?2:0)+(dead?2:0),Y=22+y-(dead?6:0)
   // Curved outer rim with reinforcement underneath.
   o(X,Y,20,19,1);o(X,Y,19,18,113);o(X,Y-1,19,17,114)
   o(X,Y-2,19,16,66);o(X-1,Y-3,18,15,67);o(X-2,Y-5,16,13,69)
   // The upper-left runs touch three stacked ellipses. Restore the
   // missing ink where a highlight would otherwise meet the sky.
   for(let row=Y-19;row<Y-1;row++)
     for(let column=X-21;column<=X+20;column++){
       const i=column+row*w
       if(a[i]>=64)for(let k of [-w,-1,1])if(!a[i+k])p(column+(k==-w?0:k),row-(k==-w?1:0),1)
     }
   o(X,Y,17,15,41);o(X,Y+1,16,14,1);o(X,Y+2,15,13,0)
   line(71,X-16,Y-9,X-13,Y-13,X-9,Y-16,X-5,Y-17,X+2,Y-17)
   line(68,X+6,Y-16,X+9,Y-15,X+14,Y-11,X+14,Y-9)
   line(114,X+8,Y-17,X+7,Y-14)
   line(1,X+15,Y-12,X+13,Y-9)
   line(1,X+18,Y+6,X+15,Y+6)
   line(68,X+18,Y+1,X+17,Y+4)
   line(51,X+13,Y+10,X+9,Y+13,X+6,Y+14)
   line(1,X+11,Y+12,X+13,Y+14)
   for(let s of [-1,1]){
     const [ax,ay,bx,by]=[[0,-12,16,0],[6,-11,15,6],[12,-8,12,11],[15,-3,6,14]][j]
     let u=X+s*ax,v=Y+s*ay,m=X+s*bx,n=Y+s*by
     if(!dead||s<0){
       poly(114,113,X,Y,u-2*s,v,u,v,u+s,v+4*s,X+2*s,Y)
       line(115,u-s,v+2*s,X,Y)
     }
     poly(114,113,X,Y,m,n-2*s,m,n,m-4*s,n+s,X,Y+2*s)
     line(115,m-2*s,n-s,X,Y)
   }
   // Long needle running down the centre of the duct.
   line(1,X+14,Y-1,X+19,Y-3,X+23,Y-7)
   pipe(115,X+11,Y,X+20,Y-1,X+24,Y-4)
   draw(X-14,Y-5,`
   .....#########..............
   ...##gmmGGGGgn####..........
   ..#gGXHHnnnnngGGng###.......
   .#nXHuaAVUVAauHHHnngg#####..
   #nXHuAaVUVAaauuuHkknggIICn##
   #nHuaAaAVAaauHHkkngnkkHHknn#
   #nXHuaaauHHkkknnnnkkk######.
   #kgXHuuHHkknngnkk####.......
   .##ngggggnnnkk###...........
   ...##nnnkk####..............
   .....#####..................`,glass)
   if(dead){
     poly(0,0,X+8,Y-10,X+6,Y-20,X+22,Y-20,X+22,Y-8,X+13,Y-4)
   }
   const x=hit?4:dead?-6:burn?1:0
   // Far stabilizer. The underside goes cool as the wing rises.
   poly(114,1,x+26,32+y,x+19,24+y,x+12,19-y,x+16,18-y,x+24,20-y,x+36,29+y)
   line(68,x+14,19-y,x+20,21-y,x+28,25)
   line(115,x+19,22-y,x+28,27)
   // Pincer silhouette continues into the barrel.
   let by=dead?11:hit?-4:y
   pipe(113,4,49+by,23+x,41+y)
   pipe(115,3,47+by,23+x,38+y)
   pipe(114,2,48+by,10,44+by)
   line(116,1,47+by,6,45+by)
   line(1,0,47+by,1,50+by,5,50+by)
   for(let i=0;i<3;i++)line(113,8+3*i,44+by-i,9+3*i,46+by-i)
   // Two loose cables lag behind the nose.
   let t=[-2,0,2,0,1,-3,3,1][f]
   pipe(114,x+40,41+y,39+x,50+y,41+x,54+y,46+x+t,57+y)
   line(1,x+43,42+y,44+x,49+y,50+x+t,53+y,55+x+t,53+y)
   line(115,41+x,53+y,44+x+t,55+y)
   pipe(114,31+x,42+y,29+x,46+y,24+x,47+y,22+x,46+y)
   line(1,31+x,40+y,32+x,47+y,30+x,50+y)
   // Large plates over the gills. The joins follow the arc of the shoulder.
   poly(114,1,x+17,36+y,x+28,26+y,x+52,16+y,x+62,16+y,x+66,20+y,x+65,28+y,x+59,35+y,x+49,42+y,x+37,47+y,x+32,46+y,x+23,42+y)
   draw(x+13,15+y,`
   .......................................########.......
   ....................................###jeeEEeeJ##.....
   ...............................#####eEEEEEeJJjjjS#....
   ............................###JeEELJjSIIHHHHHnniS#...
   .........................###eELLEJeSiHHHHH##kinnni#...
   ......................###JELLLJejSiiHHH###n#knniij#...
   ....................##eELLLJejSiiHHH###ngUV#knniji#...
   .................###JELLLJjSiiHHH####ngUVAA#nniJS#....
   ...............##JeLLLJjSiiHHH###gnkH#VAaau#niJIi#....
   .............##JeLLLJjSiiHHH##nGVUn#H#auuu#niJSn#.....
   ...........##JeLLJjSIiiHHH##ngVUUAa#H#uuH#niSIn#......
   .........##JeLJjSiiHHHHi##ngVUUVAaa#k#HH#niSii#.......
   ........#eLLJjSiiHHHHH#kn#VUVVAAaau#nk##niJSn#........
   .......#eLJjSiiHHH####nn#VUVVAAaauH#ninIiJSn#.........
   ......#eLJjSiHHH##ngVU##kVAaAaaauu#niIigJIn#..........
   .....#eLjSiHHH##ngVUVA#H#aaaaauuH#niIJjJIn#...........
   ....#eJjSiHHH#ngVUUVAa#H#auuuuHH#niIJjISn#............
   ...#eJSiHHH##nVUUVAaaa#nk#uuHH##niIJjISn#.............
   ..#eJIiHHH#n#VUVAAaaau#niH####niIJJjISn#..............
   ..#JIiHHH#nk#VAaaaauu#niiIiiniIJJjjISn#...............
   .#gIinnHH#ni#aaaauuH#niiIJJJJJJjjISnn#................
   .#gnnnnnn#ni#uuuHH##niIJCJJjSiiinnn##.................
   #gGHkkkgnnkhn####niIJJCJjSiiinnnn##...................
   #GUUAanknnniiiiiIJCJjSSiiinnnnn##.....................
   #UUVVAaknnnigICCJJjSiiinnnnnn##.......................
   #VAaaHknnnkkniiIIiiinnnnnnn##.........................
   #aauH#kkknnkkknnnnnnnnnkn##...........................
   #HHk#kknnknnnkkknnnnkkk##.............................
   .#k#knnknnnnnnnnkkkk###...............................
   ..#####knnkkknnnkk##..................................
   .......###kk######....................................
   ..........##..........................................`,glass)
   // Rivets and two seams over the brow.
   line(65,x+26,24+y,x+30,25+y,x+32,28+y)
   line(55,x+29,24+y,x+31,25+y)
   line(65,x+41,18+y,x+45,19+y,x+48,21+y)
   line(71,x+43,18+y,x+46,19+y)
   p(x+37,24+y,55);p(x+39,23+y,69)
   if(burn||f==4){
     for(let i=0;i<a.length;i++)if(i%100<60&&i%100>13) a[i]=({39:59,38:61,37:62,17:97})[a[i]]||a[i]
   }
   // Independently keyed pitch and extension.
   let [u,v]=[[76,54],[80,47],[79,51],[72,57],[67,60],[79,43],[66,60],[82,62]][f]
   let m=x+48+(dead?11:0),n=33+y+(dead?4:0)
   if(dead) v=59
   poly(65,1,m,n,m+6,n-3,m+10,n-1,u-3,v-9,u,v-3,u,v-1,u-5,v,u-12,v-3,m+1,n+9,m-1,n+5)
   poly(68,66,m+1,n+1,m+5,n-2,m+9,n,u-4,v-9,u-1,v-3,u-7,v-4,m+3,n+6)
   line(69,m+2,n+1,m+6,n,m+10,n+3,u-6,v-8)
   line(71,m+3,n,m+6,n,m+8,n+1)
   line(114,m,n+5,m+3,n+9,u-11,v-4,u-5,v-2)
   line(41,u-9,v-3,u-8,v-6,u-5,v-8)
   p(u-6,v-6,55)
   line(1,x+34,46+y,x+37,46+y,x+42,44+y,x+46,42+y)
   o(m+2,n+3,4,4,1);o(m+2,n+3,3,3,114);o(m+2,n+2,2,2,116);o(m+2,n+3,1,2,113)
   p(m+1,n+1,55)
   if(f==4){
     draw(0,38,`
     .....V............
     .....V......A.....
     ....VA.....A......
     ....VA...AV.......
     A..AVV..AV....A...
     VA.AUV.AVA..A.....
     .VVVUVVVAAAV......
     .VVUUUUVVAA.......
     VUUUUUUUVVVVVVAA..
     UUUUUUUUUVVAA.....
     UUUUUUUVVVV.......
     VUUUUUVV..VA......
     VVUVVVAVA...A.....
     V.VA.V..VA........
     .VA..V...V........
     .V....A...........
     A.................`,glass)
   }
   if(hit){
     for(let i=0;i<a.length;i++)a[i]=({1:97,113:105,114:109,115:110,65:107,66:108,67:110,68:111,69:63,39:61,38:62,37:9})[a[i]]||a[i]
   }
   if(burn){
     line(1,m+6,n+3,m+9,n+7,m+7,n+9,m+10,n+14)
     line(1,x+29,23+y,x+34,25+y,x+32,29+y,x+38,30+y,x+38,34+y)
     for(let [u,v,s] of (dead?[[46,15,8],[54,19,6],[33,28,8],[63,9,7],[62,39,5],[80,6,4],[86,49,3]]:[[52,10,7],[56,16,5],[46,19,6],[51,24,4]])){
       o(u,v,s,s,1);o(u,v,s-1,s-1,41);o(u-1,v-1,s-2,s-2,66);o(u-2,v-2,s-3,s-3,67)
       p(u+2,v,60)
     }
     for(let [u,v] of (dead?[[40,31],[49,25],[82,12],[54,47]]:[[49,21]])){
       draw(u-3,v-7,`
       ....o....
       ...o.o..o
       ...oo..o.
       o.oOo.oo.
       .oOyoOoo.
       .oOyyOot.
       oOyYyOot.
       oOyYyOot.
       .oOyOot..
       ..too....`)
     }
     if(dead)for(let [u,v] of [[13,28],[19,14],[35,55],[72,38],[96,43],[45,60],[54,4],[25,9]]){
       poly(114,1,u,v,u+1,v-3,u+3,v-1)
       p(u+1,v-2,62)
     }
   }
 })
 // Three local volunteers. The coat and webbing share a pattern,
 // but each character has a distinct neckline, face and posture.
 const uniform={...ink,a:43,t:44,f:45,F:46,l:110,u:40,d:41,A:84,E:93,K:49,V:89}
 const staff=(x,y,s,m=uniform)=>stamp(x,y,s,m)
 series('Staff',20,28,4,f=>{
   const chief=f>=2
   const m=f===0?{...uniform,X:22,Z:23,x:49,A:53,f:44,t:43,a:14}:
     f===1?{...uniform,X:50,Z:51,x:49,A:52}:uniform
   staff(4,21,`
   .#XXx##xXX#.
   .#Xxx##xXX#.
   .#xxx##xxx#.
   .#kkk##kkk#.
   #ggnk##kngg#
   #nnkk##kknn#
   #####..#####`,m)
   staff(2,12,`
   ....########....
   ..##xxannaxx##..
   .#AZnZggggZngZ#.
   #ZZxnXnggXZnXZx#
   #ZXxkkXggXkkXXx#
   #ZXknnnXXnnnkXx#
   #XXkgnnkkngnkxx#
   #xxkknnkkknnkxx#
   #kkk########kkk#
   #tt#knnEEknk#tt#
   #ft#xxxkkxxx#tf#
   .##.########.##.`,m)
   if(f===0)staff(2,1,`
   .....######.....
   ...##IccIIi##...
   ..#IccIIKiiiK#..
   .#cIIiiiiiiiKK#.
   .#iKKiiiiiiiKK#.
   .#KuuKKKKKKuuK#.
   .#utfFFFFFFftu#.
   #attfaaffffaatt#
   #fta#ffffff#atf#
   #tta#fFFFFf#att#
   .##afffFFfffa##.
   ...#uafFFfau#...
   ....#uuuuuu#....
   .....######.....`,m)
   if(f===1){
     staff(1,1,`
     ......#######.....
     ....##dVVVddu##...
     ...#dVVddduuuuu#..
     ..#dVVddduuuuunu#.
     ..#dddddutttuuuu#.
     .#udddutfffftuuu#.
     .#udduftffffftuu#.
     .#uduffaffffafuu#.
     .#utu#ffffff#utu#.
     .#uff#ffFFff#ffu#.
     .#uutfFFFFFFftuu#.
     .#uuutffffffquuu#.
     #uuun#tttttt#nuu#.
     .##n#e######e#n##.
     ....#MppMMMpp#....
     .....#pppppp#.....
     .....#Mp#pp#......
     .....#pp##p#......
     .....###.##.......`,m)
   }
   if(chief){
     staff(1,0,`
     .......#######....
     .....##ZAAZZZZ##..
     ...##ZZZZZZXyOX#..
     ..#ZZZXXXXXyYyXx#.
     .#ZZXXXXXxxxOxxx#.
     .#XXXXxxxkkkkkk#..
     .#xxxkkkttffffa#..
     ..#ngmgtffffffgn#.
     ..#nggVggfffVggg#.
     ..#ttVf#fffff#ft#.
     ..#ftgf#fFFFf#ft#.
     ...##fffllllfff#..
     ....#gGmmggmmGg#..
     ....#VGgVhhVgGV#..
     .....#ttffftt##...
     ......#######.....`)
     if(f===3){
       staff(6,13,'GgVhWWhVgG .thhPPhht. .#ttfftt#. ..######..')
       staff(15,15,'..##. .#ff# #tft# #nn#. #xk#. xx#.. k#... ##...')
     }
     staff(7,16,'xgzzgx .xWWx. ..xx..')
     staff(13,17,'yRz Oxx')
   }
 })
 series('ColonelFace',44,44,3,f=>{
   for(let y=0;y<44;y++)r(0,y,44,1,y<13?48:y<31?49:50)
   staff(0,30,`
   ............###################.............
   ..........##gnggXXnnnnnnnnnngg#.............
   ........##GXxgZZXnknnnnnnnngZgg##...........
   ......##gXxxgZZXXkngggggnknXZgXXg##.........
   .....#gXxxkgZZXXxknnGGGgnkxXZggkXXg##.......
   ...##gxxxkgZZXXxkxnnnggnnxkxXgggkXXgg#......
   ..#ggXxxknnnnXXxkxxngGgnxxkxXnnnnkXXgg#.....
   .#ggXxxknggggXXxxkxxgggxxkxxXgggnnkXXgg#....
   .#gXxxknggggXXxxxkxxngnxxkxxxXgggnkXXXg#....
   #gXxxkknggXXxxxxxxkxxxnxkxXXXXXXggnkXXXg#...
   #gXxxkkngXXXXXxxxxkxxxxkxxkRRyyRRykXXXXgg#..
   #gXxxkkngXXXXxxxxxxkxxkxxxkddOOddOkXXXxggg#.
   #gXxxkkngXXxxxxxxxxxkkxxxxxkkkkkkkXXxkxggg#.
   #XXXxkknXXXxxxxxxxxxggxxxxxxxxXXXXxxkkxggg#.`)
   staff(2,1,`
   .................##############.........
   .............####ZAAAAAAZZZZZZZ###......
   ...........##ZAAAAAZZZZZZZZZZZZZZX##....
   .........##ZAAAAZZZZZZZZZZZZZZZZZXXX#...
   .......##ZAAAZZZZZZZZZZZZZZZZZXXXZXX#...
   ......#ZAAZZZZZZZZZZZZZZXXXXZZXXXXXXX#..
   .....#ZAZZZZZZZZZZZZXXXXXXXXXXXXXXxxx#..
   ....#ZAZZZZZZZZZZZXXXXXXXXXXXXXXXXxxx#..
   ...#ZZZZZZZZZZZXXXXXXXXXXXXXXXXxxxxxx#..
   ..#ZZZZZZZZZZXXXXXXXXXXXXXxxxxxxxxxx#...
   .#ZZZZZZZXXXXXXXXXXxxxxxxxxxxkkkkkkk#...
   .#ZZZZZXXXXXXXXxxxxxxxxkkkkkkzzzzzzz#...
   #ZZZXXXXXXXXxxxxxxkkkkkzzzzzzzaaaaau#...
   #ZXXXXXXxxxxxxkkkkzzzzzatttttttttttu#...
   #XXXXxxxxxxkkkzzznngttttffffffffffft#...
   #XXxxxxxkkkzznggmmggatffffffffffffft#...
   .#xxxkkkzznnggmmggVtffffffffffffffft#...
   ..###knnggmGmmggVttffGGggVfffffVggGG#...
   ....#nnggmmgggVattGGmmGggVtfffVggGMmn#..
   ....#nggGggggVattgGggVVtfffffftVVVgGn#..
   ....#ggtatgggVtfatfffffffffffffffffft#..
   ...#gttfftaggVtfffffffffffFFFFfffffftt#.
   ...#gfttfftggVtfffffffffffFFFFfffffftf#.
   ...#gfaatftggVttfffffffffFFFFFFfffffff#.
   ...#gftatftggVttffffffffFFFFFFFfffflf#..
   ....#fttfttggVtffllffffflfffffflffllf#..
   ....#gttttaggVtffllffftllllllllaaffft#..
   .....#####ngVttfffffftallMllMlaaafff#...
   .........#gVVtttttttaattTTTTtaattttt#...
   .........#VattaatttggGGmmggggmmGGgtt#...
   .........#attttaggGmmwwwmmggmmwwwmmGg#..
   .........#ttttggGmmwmmmmggVVggmmwmwmGg#.
   ..........#ttgGmmmmmggggVVhuVVgggmmmmGg#
   ..........#aVggggggVVhhhhhhhhhhVVggggV#.
   ...........#aVVVVVattttffffffftttVVVV#..
   ............#aaattttfffffffffffftta#....
   .............#aatttttfffffffffttta#.....
   ..............##aaatttttttttttaa##......
   ................###aaaaaaaaaa###........
   ...................##########...........`)
   staff(26,4,`
   ....kkk....
   ...kOyOk...
   ..kOyYyOk..
   .koyyYyyo#.
   .koOYyYOo#.
   .koyOYOyo#.
   ..koOYOo#..
   ...koyo#...
   ....k#.....`)
   for(const x of [23,34]){
     if(f===2)staff(x-1,22,'ffffff .uuuu. uhhhhU .tttt.')
     else staff(x,22,'u##u #W## #### .uu.')
   }
   if(f===1)staff(25,33,'uuuuuuuuuu uWwwwwwwWu .uddddddu. ..upPPpu.. ...uuuu...')
 })
})()
