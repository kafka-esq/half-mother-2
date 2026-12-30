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
