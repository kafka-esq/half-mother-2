{
 // Suit check. The cuffs stay planted at the same screen coordinate
 // as the fingers curl. All contour points are on the 72 x 72 grid.
 const ink={'#':112,k:113,d:114,s:115,g:116,a:117,w:118,W:119,
  q:97,r:74,R:75,o:60,O:61,Y:62,F:63,B:82,b:83,C:84,c:85,L:86}
 const poly=(color,...pts)=>{
  for(let y=0;y<h;y++){
   const hits=[]
   for(let i=0;i<pts.length;i+=2){
    const x=pts[i],v=pts[i+1],X=pts[(i+2)%pts.length],V=pts[(i+3)%pts.length]
    if((y>=v&&y<V)||(y>=V&&y<v))hits.push(Math.round(x+(X-x)*(y-v)/(V-v)))
   }
   hits.sort((a,b)=>a-b)
   for(let i=0;i<hits.length;i+=2)r(hits[i],y,hits[i+1]-hits[i]+1,1,ink[color])
  }
 }
 const strip=(color,...pts)=>{
  for(let i=0;i+3<pts.length;i+=2)l(pts[i],pts[i+1],pts[i+2],pts[i+3],ink[color])
 }
 function open(){
  // Pinkie, ring, middle and index, with individual joint folds.
  poly('k',16,35,14,25,13,15,14,13,17,12,19,14,21,21,23,32)
  poly('d',16,31,14,20,14,15,15,13,17,13,19,19,20,28)
  strip('s',14,19,14,15,16,13,17,13)
  strip('k',14,21,18,20)
  strip('s',15,22,17,21)
  poly('k',23,28,24,19,27,9,29,6,32,5,34,6,35,9,33,17,31,29)
  poly('d',24,27,25,18,28,9,30,6,33,6,33,11,31,16,28,27)
  strip('s',25,20,28,10,31,6,32,6)
  strip('k',28,12,32,13)
  strip('k',25,19,31,20)
  strip('s',25,20,29,21)
  poly('k',31,29,36,17,43,5,46,3,49,3,51,5,51,8,47,17,43,23,40,31)
  poly('d',32,29,37,17,43,6,46,4,49,4,50,6,44,17,37,30)
  strip('s',34,25,38,16,44,6,47,4,48,4)
  strip('g',45,5,47,4)
  strip('k',41,11,47,13)
  strip('s',42,12,45,13)
  strip('k',37,18,42,20)
  strip('s',36,19,39,20)
  poly('k',38,33,48,23,59,14,63,13,66,15,66,18,58,27,48,36,42,42)
  poly('d',40,32,48,24,60,14,64,14,65,16,57,24,47,33,44,35)
  strip('s',42,30,49,23,60,14,63,14)
  strip('g',60,14,62,14)
  strip('k',55,19,59,23)
  strip('k',49,24,53,28)
  strip('s',48,25,51,28)
  // Webbing and thumb. The edge below the thumb rolls into shadow.
  poly('k',12,50,17,31,21,27,27,26,33,27,40,30,47,35,45,42,48,43,54,40,61,40,65,42,66,45,63,48,57,48,48,53,41,54,33,53,27,59)
  poly('d',39,49,45,44,51,43,56,41,61,41,65,43,63,45,58,45,54,47,49,48,44,51)
  strip('s',49,43,55,41,61,41,63,42)
  strip('k',55,41,56,45)
  strip('s',54,42,54,44)
  strip('#',40,42,43,45,48,46)
  poly('d',13,47,17,33,20,29,25,28,36,29,45,34,42,40,39,42,35,49,28,53)
  poly('k',14,47,19,35,27,35,39,39,39,43,33,51,27,56)
  poly('d',16,45,19,37,27,38,35,41,33,44,27,48,24,49)
  strip('s',14,43,17,34,20,30)
  strip('#',22,28,24,32)
  strip('#',31,28,31,31)
  strip('#',39,30,38,34)
 }
 function fist(){
  poly('k',13,48,14,34,17,26,23,20,29,19,33,16,38,16,41,18,44,17,49,18,52,23,55,23,58,27,58,33,55,38,51,40,47,47,39,53,31,56,25,56)
  poly('d',14,44,15,33,18,27,23,21,29,20,33,17,38,17,43,20,39,26,36,31,27,32,21,40)
  poly('d',40,22,44,18,48,18,51,22,51,27,47,31,40,31)
  poly('d',48,29,52,24,55,24,57,27,56,32,51,36,46,36)
  poly('d',38,49,42,43,47,38,52,37,54,39,51,44,46,48,41,50)
  strip('s',15,35,18,27,23,22,27,21)
  strip('s',30,22,34,18,38,18)
  strip('g',33,18,37,18)
  strip('s',41,23,44,19,47,19,49,21)
  strip('s',50,27,53,25,55,25)
  strip('s',45,42,49,39,52,38)
  strip('#',29,20,28,23,28,27)
  strip('k',30,21,29,26)
  strip('#',41,19,39,22,38,27)
  strip('#',51,23,47,28,46,32)
  strip('#',53,35,47,37,44,40)
  strip('#',46,45,51,41)
  poly('d',15,44,17,35,21,30,27,29,35,30,44,33,42,40,37,46,28,51)
  poly('k',17,44,21,35,28,36,40,39,37,45,27,51)
  poly('d',17,43,20,38,26,38,34,41,31,45,26,46)
  strip('s',15,40,17,33,20,30)
 }
 function panels(closed,right){
  const x=closed?0:1,y=closed?-1:0
  // Segmented knuckle pads with narrow reflected edges.
  stamp(x+16,y+26,`
....###...#####.................
...#dss###sgggs##...............
..#dsddk#dsssdkk######..........
.#ddkkk#kdddkkk#dsgggs#.........
.#dkkk#kddkkkk#dssssdk#####.....
.#####kddkkkk#dddddk#dsgggs#....
.....#######kddkkk##dsssddk#....
............#####kkddddkkk#.....
.................##ddkkk##......
...................#####........`,ink)
  if(right){
   strip('d',18,36,27,39,30,39)
   strip('s',30,40,34,41)
  }else{
   strip('s',19,36,26,38,30,38)
   strip('g',19,36,22,37)
  }
  // Ribbed wrist seal and a raised metal cuff.
  poly('#',6,53,10,44,14,42,20,42,30,46,37,52,39,58,34,66,22,64)
  poly('d',8,53,12,45,16,43,22,44,30,48,36,53,37,58,34,63,26,62)
  strip('s',11,47,15,44,20,44,28,47)
  strip('k',10,51,14,47,21,47,31,52,35,57,35,60)
  strip('k',9,53,13,49,19,49,30,54,34,59)
  poly('#',0,60,6,50,12,47,20,49,30,54,35,60,36,65,31,73,0,73)
  poly('s',0,61,6,51,12,48,19,50,29,55,34,60,35,65,30,72,0,72)
  poly('d',0,64,8,52,13,51,22,54,28,57,34,62,34,66,29,72,0,72)
  strip('g',3,56,7,51,12,49,18,50,24,53)
  if(!right)strip('a',9,50,12,49,16,50)
  poly('#',0,65,8,54,13,53,20,55,30,61,32,66,28,73,0,73)
  poly('r',0,67,8,56,13,55,19,56,29,62,30,66,26,73,0,73)
  poly('o',0,69,10,56,15,56,24,60,27,64,23,73,0,73)
  poly('O',1,72,12,57,16,57,20,59,14,65,10,72)
  strip('Y',8,63,13,57,16,57)
  strip('R',17,71,23,63,26,63)
  if(right){
   stamp(8,57,`
....########......
...#dggggggd##....
..#dk######kdg##..
.#dk#Wc#Wc#C##kd#.
.#dk#cC#cC#b###k#.
#dk#cC#cC#b###kd#.
#dk##########kd#..
.#kddddddddddk#...
..############....`,ink)
  }else{
   strip('q',19,71,25,63,27,64)
   strip('o',20,71,25,65)
  }
 }
 for(let side of [0,1]){
  let frames=[]
  for(let pose of [0,1]){
   start(72,72,0)
   if(pose)fist();else open()
   panels(pose,side)
   // The outer single-pixel seam never crosses a joint or the silhouette.
   // Bring the sleeve in from below the screen, leaving the sides clear.
   for(let y=48;y<72;y++){
    const edge=Math.max(1,Math.round((72-y)*.42))
    r(0,y,edge,1,0)
    if(a[y*72+edge])p(edge,y,112)
   }
   strip('d',8,54,9,53,14,54)
   strip('#',8,56,13,54,16,54)
   strip('r',7,59,10,56,13,55)
   strip('o',6,62,9,58,12,56)
   const before=Buffer.from(a)
   for(let y=0;y<72;y++)for(let x=0;x<72;x++){
    let i=y*72+x
    if(!before[i]&&((x>0&&before[i-1])||(x<71&&before[i+1])||before[i-72]||before[i+72]))a[i]=112
   }
   if(side)for(let y=0;y<72;y++)a.subarray(72*y,72*y+72).reverse()
   frames.push(a)
  }
  emit(side?'gloveRight':'gloveLeft',Buffer.concat(frames))
 }
 // Two occupants of the live relay. Hints of the arch and pipes remain
 // behind them, inside the boxy monitor bezel.
 start(64,44,112)
 r(1,1,62,42,114);r(2,2,60,40,49)
 r(2,3,60,2,50)
 for(let x of [7,10,28,56]){
  r(x,5,2,33,48);r(x,7,1,26,50)
 }
 r(3,13,58,2,50);r(3,15,58,1,48)
 for(let x of [3,31,58]){
  r(x,22,3,15,51);r(x,23,2,13,50)
 }
 const face={...ink,G:116,u:91,t:90,f:45,v:44,l:43,i:14,m:72,H:40,h:41,U:64,
  e:97,z:58,P:52,Q:51,V:22,N:48,T:66}
 // The olive vest, rolled silver curls and box beard identify Eli.
 stamp(2,27,`
.........######...#####........
.......##QQPVV#####PPVV##......
.....##QPPPVVVillliVPPPVV#.....
...##ggPPPVVViillliiVPPPVV##...
..#aagQPPPVVNiilliiNVVPPPPgg#..
.#aggQPPPVVNdbbbbbsdNVVPPPQgg#.
#WaggQPPVVNbCCbbbbbbdNVVPPQagg#
#aaggQPPVNNbCCbbbbbbsNVVPPQagg#
#aggQPPVVNbbsddddddsbNVVVPPQgg#
#aggQPPVVNbbdCcccCbdNNVVVPPQgg#
#gggQPPVVNbbsdddddbbNNVVVPPQgg#
#gggQQPVVNbbbdkkdbbbNNVVVPPQgg#
#gggQQPVVNbbbdbbdbbbNNVVVPPQgg#
#gggQQVVVNbbbdCCdbbbNNVVVVPQgg#
#gggQQVVVNbbbdkkdbbbNNVVVVPQgg#`,face)
 stamp(4,4,`
.........#########.........
......###ggawwagg###......
.....#ggawwaaaaggggs#.....
....#sgaawaaaaagggggs#....
...#ggaassggggsgsgggss#...
...#ggssllvvvvvvllssgs#...
..#ggslvvvffffffvvvlsds#..
..#gslvvvfffffffvvvvlss#..
..#gslvvvvvlllllvvvvlss#..
..#sslvvvvvvvvvvvvvvvls#..
..#slliiiiilvvvliiiiill#..
..#slivvvvvllvllvvvvvil#..
.#lllvvvvvvvvvvvvvvvvll#..
#lvllvvH###vvvvvv###Hvlv#.
#lillvvf##fvvvvvvf##fvil#.
#lillvvf##fvvvfvvf##fvil#.
#lvllvvf##fvlvfvlf##fllv#.
.#illvvvvvvliiivvvvvvli#..
..#dsgvvlsggaggsglvvgsd#..
...#sgllsgggaagggslsgs#...
...#ssgsgilllllllisggs#...
....#dgsliHHHHHHillgs#....
.....#dsgsliiiilsggs#.....
......#ssgggaggggss#......
.......##ssggggss##.......
.........########.........`,{...face,v:43,l:14,i:72,f:44})
 // The white hood, ochre jacket, broad hair ribbon and drop earring
 // match the companion's field and dialogue art.
 stamp(30,29,`
..........#####..#####..........
........##gwwW####Wwwg##........
......##sgwwwWvvvvWwwwgs##......
.....#glgWWWGvffffvGWWWglv##....
...##lsgwwwgGvffffvGgwwwglvl#...
..#llsgawwWgGffffffGgWwwaglll#..
.#vllsggaWwgGviiffiGgwWagglll#..
#vllgssgaWwgGvfiiifGgwWaglllll#.
#vllgsgagWwwgGvYYvGgwwWalvllll#.
#llllgsggaWwgGvOOvGgwWaalvllll#.
#lllllllgaWwwgGvvGgwwWalvlllll#.
#lllllllggawwwgGGgwwwaglvlllll#.
#llllllllggawwwggwwwagllllllll#.`,face)
 stamp(32,6,`
..........########.........
.......###hhhhhhHe###......
.....##hhUhhhhhHzHHHH##....
....#hhUUhhhhhHHHHHHHHH#...
...#hhUUhhHeeeeeeeeeHHHH#..
...#hhhhHeiiiiiiiiiiieHH#..
..#hhhhHeiiiiieeeeeiiieHH#.
..#hhHeiiievvvvvvvveiiieH#.
..#hHeiiievffffffffveiiie#.
..#hHeiievffffffffffveiiH#.
..#HHeievffffffffffffveiH#.
..#HHeiviiiiifffffiiiiivH#.
..#HHeviffffiffffiffffivH#.
.#vHHvfffffffffffffffffvHv#
.#vlHvvv###ffffffff###fvfv#
.#vvHvvvf##ffffffff##ffvvv#
..#vHvvvf##ffffffff##ffvv#.
..#YHvvvf##ffflffff##fvYv#.
.#hYHvvlvlffffllffflvlvYH#.
.#hHHHvvffffffffffvffvvHH#.
.#HHHHHvvffHfffffHffvvHHH#.
..##HHHHvvffHHHHfffvvHH##..
....##HHHvvfffffffvvH##....
......####vvvvvvvvv##......
..........#########........`,face)
 r(1,41,62,2,113);r(1,43,62,1,112)
 r(1,3,1,39,115);r(62,3,1,39,113)
 r(3,2,6,1,116);r(54,2,5,1,116)
 r(57,41,3,1,24)
 emit('labFeed')
}
