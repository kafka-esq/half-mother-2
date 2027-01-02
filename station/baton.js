// 88 x 64 patrol. Redraw mask, boots, armband and weapon at encounter scale.
// The blade rails follow four manually staged endpoints. No rotated sprites.
{
const colors={'#':112,k:113,d:114,s:115,g:116,a:117,w:118,W:119,x:120,q:121,z:122,v:123,r:124,o:125,h:126,y:127,Y:9,c:37,b:38,t:39,B:48,u:49,m:50}
const marks=(x,y,s,flip=false)=>stamp(x,y,s,colors,flip)
const faceplate=`
........##########........
......##aawwwwwwaa##......
....##gawWWwwwwwwwaa##....
...#sgwwWwwwwwwwwwwwa#....
..#sgawwwwwwwwwwwwwwaa#...
..#gawwwwwwwwwwaawwwaa#...
.#sgawwwwwwaaaawwwwaaag#..
.#dgawwwwawwwwwwaaaaagg#..
.#dsgaaagggaaaaaggggggg#..
.#ddsddkkkkdsggsskkkkkg#..
.kkdkk######kdak#####kdk..
#dkdkqzrrvvq#kw#zrrvq#dk..
#sdkkrohYhoz#kw#oYhvq#dk..
#dkk#vrrrvzx#ka#rvzzx#dk..
#kkds#zzqqx#dgag#qqx#sk#..
.k#kkd#####daawag###kk#...
.kd#kkddsgaawwaagggsdk#...
.#sd#kkdsggssddssggsd#....
..#kdddkdskk####kkdsd#....
...##kd#dk#ssssss#kdk#....
.....#k#k##########kk#....
......##k#dddddddd#k#.....
.......#kk########kk#.....
........#kddddddddk#......
.........##########.......`
const torso=`
......####...........#####....
....##sgad###########dsgags#..
...#sgadk#BumuuuuuuB#kkdggs#..
..#gaadk#ddkBBBBBBkkd#kkdgs#..
..#dsdk#dsgsdddddssgdk###kd#..
..#kkk#dddddkkk#dddddk##kd#...
..#ddk#sssssdkk#dsssdkk#kd#...
..#dk#ddddddkkk#ddddkkk#kd#...
..#kk#sggsssdkk#ddkkBkk##k#...
..#dk#ddddddkkk#kkkBBkkk#k#...
..#kd###kkkkkkk#kBBkkk###k#...
..#k#sd######kk#kkkk##sdk##...
..#k#dk#sdddk#######k#dkk#....
..#k#dk#kkdk#gagg#dkd#kkk#....
..#k#kk#kkk##gddg##kk####.....
..##k########gssg########.....
...#dddkdkkk#####kkkkkk#......
..#sgsdkkkBBBBkkkkkkkkkk#.....
..#ddkk#kkBBkkkkkkk#kkkk#.....
..#kkkk##kkk#####k##kkkk#.....
..######.###.....##.####......`
const boot=`
.....##########.
....#sgsdddkdk#.
...#sgddddddkk#.
..#ssdkddddkk#..
..#ddkkkdddk#...
..#kkkkddkkk#...
..#BuuuuBBk#....
..#mmuumBBk#....
..#uBBBBkkk#....
..#kkkkkdk#.....
..#dddsdkk#.....
.##ssddkkk#.....
#dkkkddkkk#.....
#saagssdddk#....
#dddddkkkkk#....
############....`
const sleeve=`
...######....
..#sssggd#...
.#sgggsddk#..
#dgssddkkk#..
#ssddkkkkkk#.
#ddkkkkdddk#.
#kkddgaaaak#.
#sgaawwwwgk#.
#gwwwwwggdk#.
#sgggddkkdk#.
.kddkkksdk#..
.#kkksddkk#..
..#sddkkk#...
..#dkkkk#....
...#####.....`
const fist=`
...######..
..#sgdddk#.
.#ggdkkddk#
#ddkk#ksdk#
#kkdd#kddk#
#ddkk#kkk#.
#kkkkkdkk#.
.#kdkkkk#..
..######...`
const drawArc=(pts,c)=>{for(let i=1;i<pts.length;i++)l(...pts[i-1],...pts[i],c)}
function arm(x,y,X,Y){
 const side=Math.abs(X-x)>Math.abs(Y-y)
 for(let i=-5;i<=5;i++){
  const c=[112,115,114,114,114,113,113,113,113,112,112][i+5]
  l(x+(side?0:i),y+(side?i:0),X+(side?0:i),Y+(side?i:0),c)
 }
}
function baton(t,x,y,X,Y){
 // A steel tube with a black grip, battery cuff and twin conducting rails.
 const diag=Math.abs(X-x)>Math.abs(Y-y)
 const dx=i=>diag?0:i,dy=i=>diag?i:0
 const pt=(f,i)=>[Math.round(x+(X-x)*f)+dx(i),Math.round(y+(Y-y)*f)+dy(i)]
 const stripe=(f,g,i,c)=>l(...pt(f,i),...pt(g,i),c)
 const cuff=(f,m,c)=>l(...pt(f,-m),...pt(f,m),c)
 for(let i=-2;i<=2;i++)stripe(-.26,1,i,[112,115,113,113,112][i+2])
 for(let f of [-.26,.2,.24,.87,.91,1])cuff(f,3,112)
 for(let f of [-.23,.24,.89])cuff(f,2,115)
 cuff(.29,2,112)
 stripe(.33,.84,-1,t?37:38);stripe(.33,.84,1,t?38:39)
 stripe(.94,1,-1,9);stripe(.94,1,1,37)
 if(t<0){
  stripe(.32,.84,-1,115);stripe(.32,.84,1,114)
  stripe(.95,1,1,115);return
 }
 let sparks=[
  [[.36,1],[.45,3],[.53,2],[.64,4],[.72,1]],
  [[.28,1],[.35,4],[.49,3],[.47,6],[.67,4],[.8,6],[.94,2]],
  [[.35,-1],[.4,-4],[.62,-5],[.6,-7],[.78,-4],[.89,-2]],
  [[.28,1],[.39,4],[.55,3],[.5,6],[.74,4],[.91,6],[1,2]]
 ]
 for(let sign of (t?[1,-1]:[1])){
  let coords=sparks[t].map(([f,i])=>pt(f,sign*i))
  drawArc(coords.map(([u,v])=>[u+dx(sign),v+dy(sign)]),39)
  drawArc(coords,t?9:37)
 }
 if(t){
  for(let [f,i] of [[.94,-4],[.83,5],[.44,-5],[1.09,2]]){
   let [u,v]=pt(f,i);p(u,v,37);p(u-1,v,38)
  }
 }
}
const frames=[]
for(let t=0;t<4;t++){
 start(88,64,0)
 const offs=[0,-1,-3,4][t],dy=[0,1,0,3][t],base=43+offs
 const [x,y,X,Y]=[[20,41,6,16],[18,37,11,9],[13,27,17,4],[53,40,78,49]][t]
 if(t==3){
   drawArc([[4,31],[10,40],[18,45],[31,50],[39,51]],39)
   drawArc([[8,34],[15,41],[24,46],[34,49],[44,51]],38)
 }
 marks(26-(t==2?3:0),46,boot)
 marks(45+(t==3?4:0),47,boot,true)
 // Thighs and the hand kept free of the charged baton.
 q(base-13,39+dy,25,11,112);q(base-11,40+dy,21,9,113)
 q(base-7,44+dy,12,5,112)
 // Bent knees and return light on the true inner seam
 marks(base-14,42+dy,`
...####kkkdk#....
..#gsddkddkk##...
.#sddkkkdk##.....
.#ddkkkdk#.......
..#kksdkk#.......
...#ddkk#........
....####.........`)
 marks(base-1,42+dy,`
...####kkkdk#....
..#gsddkddkk##...
.#sddkkkdk##.....
.#ddkkkdk#.......
..#kksdkk#.......
...#ddkk#........
....####.........`,true)
 marks(base+9,25+dy,sleeve,true)
 arm(base+16,36+dy,base+14,41+dy)
 marks(base+8,39+dy,fist,true)
 marks(base-14,24+dy,torso)
 if(t==2)baton(t,x,y,X,Y)
 marks(base-13+(t==3?3:0),4+dy,faceplate)
 if(t==2){
  arm(base-11,31,14,31)
  marks(base-21,23,sleeve)
  marks(x-5,y-3,fist)
 }else{
  const elbowX=base-(t==3?12:17)
  arm(elbowX,36+dy,x,y)
  if(t==3)arm(elbowX,35+dy,x,y-1)
  marks(base-21,25+dy,sleeve)
  if(t==3)arm(elbowX+1,37+dy,x,y)
  baton(t,x,y,X,Y)
  marks(x-5,y-4,fist)
 }
 if(t==1){r(17,33,3,1,37);p(17,32,9);p(30,22,38)}
 if(t==3){
   drawArc([[4,20],[8,29],[16,36],[29,42],[55,46],[79,48]],37)
   drawArc([[10,29],[23,37],[45,43],[62,45]],9)
   drawArc([[66,46],[73,43],[74,46],[81,41]],9)
   drawArc([[74,48],[82,54],[81,51],[86,54]],37)
   drawArc([[77,45],[77,54],[79,58]],9)
 }
 frames.push(a)
}
emit('patrolBattle',Buffer.concat(frames))
// Armed encounters. Separate poses leave the scripted arrest frames above
// intact. All offsets are authored in source pixels relative to the soles.
// The head and torso shift against the hips, never the floor. The left glove
// tightens near the chest before a swing, then swings out for balance.
const acting=[]
const openPalm=`
...##.##...
..#sd#sg#.#
.#ddkdsk##s#
.#ddkdkdkdk#
#sgskdkddkk#
#sdkddddsk#.
#kkdkddkkk#.
.#kkdkkkk#..
..#######...`
const knee=`
...##########..
..#sgddssdddk#.
.#sgsddddkkk#..
.#sddkkkkdk#...
..#kdsddkk#....
...#ddkkk#.....
....#kkk#......
.....###.......`
// Mass, mask, rear knuckles, front grip, tip, charge, release accent.
// Deliberately uneven steps around the contact preserve weight at 30 Hz.
const keys=[
 // Ready and charging.
 [ 0, 0, 0, 0, 56,42, 20,41,  6,16,-1], //  0 cold
 [ 0, 0, 0, 0, 56,42, 19,39,  9,12, 0], //  1 ready
 [ 0,-1, 0, 0, 56,41, 19,38, 10,11, 0], //  2 inhale
 [-1, 0, 0, 0, 56,41, 18,37, 11, 9, 1], //  3 bright
 [-2, 1,-1, 1, 54,39, 14,34,  9, 7, 1], //  4 weight back
 [-3, 1,-1, 1, 52,37, 13,31, 17, 5, 2], //  5 lift
 [-4, 0,-2, 0, 51,35, 13,27, 22, 4, 2], //  6 cocked
 [-2, 0,-1,-1, 54,35, 19,24, 14, 3, 1], //  7 cast
 [ 1, 1, 0, 1, 60,37, 27,32, 20,13, 1], //  8 towards lens
 [ 3, 2, 1, 1, 65,38, 39,38, 60,44, 3], //  9 contact
 [ 4, 3, 2, 1, 66,41, 53,40, 78,49, 3], // 10 follow
 [ 3, 3, 2, 1, 64,43, 49,43, 74,57, 0], // 11 checked
 [ 1, 2, 1, 0, 60,44, 35,46, 62,55,-1], // 12 fold
 [ 0, 1, 0, 0, 57,43, 24,45, 32,61,-1], // 13 withdrawn
 [ 0, 1, 0, 0, 57,43, 19,44,  5,58,-1], // 14 trailing
 // Low sweep. The line of force now travels at knee height.
 [-1, 2, 0, 1, 55,40, 19,43,  7,20, 0], // 15 hunker
 [-2, 3,-1, 1, 54,39, 15,43,  7,25, 1], // 16 crouch
 [-4, 3,-1, 1, 51,37, 13,44,  6,34, 2], // 17 wind
 [-2, 3, 0, 1, 55,36, 22,46,  5,52, 3], // 18 out
 [ 2, 4, 1, 0, 63,35, 37,48, 57,54, 3], // 19 sweep
 [ 4, 4, 2, 1, 66,36, 51,47, 77,51, 3], // 20 cut
 // Impact, recovery, stagger, fall.
 [-4, 1,-3,-1, 54,38, 14,38,  4,17,-1], // 21 reel left
 [ 4, 1, 3,-1, 64,37, 23,38,  8,16,-1], // 22 reel right
 [ 1, 2, 1, 1, 58,41, 20,42,  6,21, 0], // 23 catch weight
 [ 0, 3, 1, 2, 57,44, 19,46,  4,46,-1], // 24 bent
 [ 0, 5, 0, 3, 58,46, 18,48,  4,56,-1], // 25 buckling
 [ 0, 3, 0, 2, 59,44, 17,44,  5,36,-1], // 26 stagger
 [-1,-1,-1,-2, 63,30, 14,29,  6, 9,-1], // 27 thrown
 [-1, 1,-2, 0, 57,36, 28,34, 36,14, 1], // 28 blocked
 [-3, 1,-2,-1, 56,34, 20,30, 17, 5, 0], // 29 sprung back
 [ 0, 2, 0, 1, 58,40, 21,43,  6,31,-1], // 30 lower
 [ 0, 0, 0, 0, 56,42, 19,39,  9,12, 2]  // 31 coil pulse
]
for(const [k,[dx,dy,hx,hy,fx,fy,x,y,X,Y,t]] of keys.entries()){
 start(88,64,0)
 const cx=43+dx,mx=cx-13+hx,my=4+dy+hy
 const bent=dy>=3,wide=k>=9&&k<=11||k>=19&&k<=20
 marks(26,46,boot)
 marks(45,47,boot,true)
 q(31,40,24,10,112);q(33,41,20,8,113)
 marks(28+Math.min(1,dx),42+(dy>>1),knee)
 marks(44+Math.max(-1,dx),43+(dy>>1),knee,true)
 if(bent){r(32,51,4,1,113);r(50,52,4,1,113)}
 const sx=cx+15,sy=33+dy
 arm(sx,sy,fx,fy)
 marks(cx+9,25+dy,sleeve,true)
 marks(fx-5,fy-4,(wide||k===27)?openPalm:fist,true)
 marks(cx-14,24+dy,torso)
 marks(mx,my,faceplate)
 // White lens pin, then a short brown-out as the blow breaks the circuit.
 if(k===6||k===17||k===31){
  r(mx+6,my+12,3,1,119);r(mx+16,my+12,2,1,119)
  p(mx+7,my+11,126);p(mx+17,my+11,126)
  p(mx+3,my+14,121);p(mx+21,my+14,121)
 }else if(k===24||k===25||k===26||k===21||k===22){
  marks(mx+5,my+11,'qzvvvzq qvrrvzq qvvzzxx')
  marks(mx+16,my+11,'zvvvq vrvzq vvzzx')
  if(k!==25){p(mx+8,my+12,126);p(mx+17,my+12,125)}
 }
 const elbowX=cx-(x>=32?13:17),elbowY=36+dy
 arm(elbowX,elbowY,x,y)
 // The elbow and battery butt sit behind the fist on these near-side
 // angles. Round off the projecting edge before inking the knuckles.
 if(x<elbowX&&elbowX-x>Math.abs(elbowY-y)){
  r(x,y+4,3,1,113)
  for(let j=0;j<3;j++)if(a[(y+5)*88+x+j]===112)p(x+j,y+5,0)
 }
 marks(cx-21,25+dy,sleeve)
 if(x>=32){
  arm(elbowX,elbowY+1,x,y)
  r(elbowX-3,elbowY-2,6,2,114)
  r(elbowX-2,elbowY-3,5,1,115)
 }
 if(k===8||k===9||k===10||k===18||k===19||k===20){
  // Tapered leading edge with a gap to keep a clear reading of the hand.
  const trail={
   8:[[17,2],[10,7],[7,15],[8,23],[13,30],[22,36]],
   9:[[6,13],[8,22],[14,31],[23,38],[35,43],[51,46],[61,46]],
   10:[[21,40],[31,45],[44,48],[61,50],[77,49]],
   18:[[10,29],[5,35],[3,42],[5,50],[11,53]],
   19:[[4,36],[6,43],[14,50],[26,54],[42,56],[56,55]],
   20:[[16,53],[30,56],[46,57],[64,55],[76,52]]
  }[k]
  drawArc(trail,38)
  drawArc(trail.slice(1,-1).map(([x,y])=>[x-1,y+2]),9)
  drawArc(trail.slice(1,4).map(([x,y])=>[x-2,y+4]),39)
 }
 baton(t,x,y,X,Y)
 marks(x-5,y-4,fist)
 acting.push(a)
}
emit('baton17',Buffer.concat(acting))
// From the officer's outstretched hand to the floor. The broken contact
// loses its charge before it lands. Positions in the scene come from the
// release clock. Each frame has its own grip, rails and contacts.
const thrown=[]
for(const [x,y,X,Y] of [[19,16,10,5],[17,16,12,4],[14,16,20,5],[11,12,24,8],[10,10,23,16],[10,10,24,10]]){
 start(32,24,0)
 baton(-1,x,y,X,Y)
 thrown.push(a)
}
emit('dropped17',Buffer.concat(thrown))

let hover=[]
for(let t=0;t<3;t++){
 start(28,24,0)
 for(let flip of [false,true]){
  marks(flip?17:1,2+(t==1?1:0),`
...#...... 
...##.....
...#s##...
...#sgg##.
...#dssdd#
.###kdkk#.
#ssk#kk#..
#gdk#dk#..
#dk#kk#...
#dk###....
#dk#......
#kk#......
.##.......`,flip)
 }
 marks(6,5,`
.....######.....
...##gasssd##...
..#sdkk##kkdd#..
.#sk#xqzzqx#ks#.
.#d#zroyyovx#d#.
#skqohYYyovq#kd#
#dkzrrovvvvz#kd#
#dkqvvvzzzqq#kk#
#kkxzzqqqqxx#kd#
.#kkoqxxxxqhkd#.
.#dkxoyyyhoqkk#.
..#kkxxxxxxkk#..
..#sdk####kdk#..
.#kd#######dk#..
.#kk#.....#dk#..
..##.......#k#..
............##..`)
 if(t==1){
  marks(9,9,`
..#ahh#...
.#gYYYYa#.
#hYYYYYYh#
.#ahhhha#.
..######..`)
  r(2,9,2,1,126);r(24,9,2,1,126)
 }
 if(t==2){
  marks(8,6,`
....www.....
...wYYYY....
..wYYYYYY...
.wYYYYYYYY..
wYYYYYYYYYw.
wYYYYYYYYYYw
.wYYYYYYYYw.
..wYYYYYYw..
...wYYYYw...
....www.....`)
  r(0,11,28,1,9);r(13,1,1,20,9);r(12,5,3,12,9)
  for(let [x,y] of [[4,2],[19,17]])l(x,y,x+4,y+4,119)
 }
 hover.push(a)
}
emit('overheadDrone',Buffer.concat(hover))
}
