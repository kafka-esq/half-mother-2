// Ground points use x*16+8, y*16+16. Both scenes enter at (1,6).
// These are flat backgrounds. Keep all people and their shadows in the
// field renderer so they can move without editing the artwork.
{
const mark={'#':40, D:64,S:65,G:66,T:67,F:68,W:69,Y:70,A:71,
 K:48,B:49,E:50,V:51,U:52,L:53,C:54,M:55,d:104,r:105,R:106,O:108,
 g:90,a:91,w:92,s:93,k:73,m:74,b:75,l:76,u:59,v:60,y:62}
function sign(x,y,shape,flip=false){stamp(x,y,shape,mark,flip)}
function paper(x,y){
 r(x-1,y+2,6,1,66);r(x,y,6,2,93);r(x+1,y-1,6,1,93)
 r(x+1,y,3,1,91);p(x,y+1,94)
}
function twigs(x,y,flip){
 function branch(width,c,...pts){
  for(let i=1;i<pts.length;i++){
   const [x1,y1]=pts[i-1],[x2,y2]=pts[i]
   for(let j=0;j<width;j++)l(x+x1*flip+j,y-y1,x+x2*flip+j,y-y2,c)
  }
 }
 branch(6,40,[-2,1],[-3,20],[-1,31],[0,48])
 branch(4,64,[-1,1],[-2,19],[0,30],[1,48])
 branch(1,66,[1,2],[0,14],[2,29],[2,35])
 branch(1,40,[0,7],[0,16],[1,18])
 branch(3,40,[1,30],[-6,43],[-9,51])
 branch(2,64,[1,31],[-5,43],[-8,51])
 branch(2,40,[4,36],[10,45],[15,56],[17,70])
 branch(2,40,[2,44],[3,58],[-1,70],[0,80])
 branch(2,40,[-8,49],[-11,62],[-17,71])
 for(let pts of [
  [[-6,43],[-13,47],[-18,52],[-18,56]],[[-17,51],[-22,52]],
  [[-9,60],[-6,67],[-7,72]],[[-11,59],[-18,63],[-21,67]],
  [[-15,67],[-14,74]],[[3,48],[7,56],[8,65]],[[1,64],[5,72],[4,80]],
  [[14,54],[21,58],[25,64]],[[20,57],[23,57]],[[16,65],[12,72],[12,76]],
  [[8,43],[17,48],[23,48]],[[18,48],[20,52]],[[16,60],[22,69]]])branch(1,40,...pts)
 for(let i=0;i<4;i++)r(x-3-i,y-4+i,7+2*i,i==3?1:2,40)
 r(x-1,y-5,3,4,64)
}
function weeds(x,y){
 sign(x,y,`.....E.......
..E..V..E....
V..VEV.BE..V.
.E.VVE.E..E..
..EBVEVE.VB..
..BEEBEEEBBB.
...BBBBBBBK..`)
}
// Courtyard. Row 3 is the building face. The raided door is at (4,3)
// and the open stairwell at (11,3). Block bench x1..2 y4, swings
// x6..8 y4..5 and the tree at (13,4). Keep rows 6 through 8 clear.
start(240,160,67)
for(let y=64;y<160;y++)for(let x=0;x<240;x++){
 const i=x+Math.floor((y-64)*1.24),j=(y-64)%10
 const lit=(i>56&&i<151)||(i>162&&i<202)||(i>268)
 let c=lit?70:67
 if(j===0||(x+(Math.floor(y/10)%2)*12)%24===0)c--
 if(y<68)c-=1
 if(y>133&&x>171)c-=1
 p(x,y,c)
}
for(let [x,y] of [[11,100],[28,118],[147,91],[168,113],[89,138],[217,124],[182,129],[56,90],[82,78]]){
 let v=a[y*240+x];r(x,y,5,1,v+1);r(x+5,y+1,2,1,v+1)
}
r(0,0,240,64,65)
// Sunlit stucco above the concrete foundation, cut by a chimney shadow.
for(let y=0;y<64;y++)for(let x=0;x<240;x++){
 let lit=x<135&&x-y*.7>15
 let c=y<27?(lit?45:67):y<29?(lit?43:65):y<56?(lit?68:66):65
 if(x>145)c=y<27?91:y<29?89:y<56?90:89
 if(x<5||x>237)c=65
 if(y==0||y==26)c=lit?46:68
 p(x,y,c)
}
for(let x of [0,134,234]){
 b(x,0,5,63,89);r(x+2,0,1,61,91)
 for(let y of [8,32,56]){b(x-1,y,7,4,49);r(x,y+1,4,1,91)}
}
for(let x of [21,49,79,106,151,179,211]){
 b(x,2,15,21,x<143?48:89,65)
 r(x+1,3,13,19,49)
 for(let i of [2,8]){
  r(x+i,4,5,6,51);r(x+i,11,5,10,50)
  r(x+i,4,1,5,84);r(x+i,12,1,8,51)
 }
 if(x===49||x===179){r(x+2,4,11,9,93);r(x+2,12,11,1,90);r(x+5,4,1,8,92)}
 if(x===21||x===211){r(x+9,12,4,9,92);r(x+12,11,1,10,91)}
 r(x-1,22,17,2,65);r(x-1,22,17,1,x<143?46:92)
}
for(let x of [23,103,146,216]){
 b(x,34,16,16,49,65)
 for(let j=0;j<3;j++)r(x+2+4*j,36,3,12,50)
 r(x+2,36,11,3,51)
 for(let j=0;j<4;j++)r(x+1+4*j,35,1,14,48)
 r(x-1,48,18,2,65);r(x-1,48,17,1,92)
}
for(let [x,y] of [[42,31],[95,22],[41,44],[122,39],[142,18],[203,38],[78,21]]){
 r(x,y,5,2,66);r(x+3,y+2,6,1,66);r(x+4,y-1,2,1,66);r(x+9,y+3,2,1,66)
}
// Closed timber door, brass mail slot and a recently posted order.
b(58,28,29,36,64)
b(61,31,23,33,74)
for(let x of [63,73])for(let y of [34,51]){
 b(x,y,9,y===34?14:11,73,96);r(x+1,y+1,1,6,74)
}
r(67,48,9,2,40);r(68,48,7,1,45)
r(80,46,2,2,61);r(57,62,31,2,66)
b(51,35,6,11,93,65);r(53,37,3,1,65);r(53,39,2,1,65);r(52,42,3,1,59)
// The way in. Cold reflected light carries onto the pavement.
for(let i=0;i<11;i++)r(173-i,64+i,22+i,1,i<4?53:i<8?92:69)
for(let j=0;j<33;j++)r(175-(j>>2),27+j,19+2*(j>>2),1,j<10?53:j<25?52:51)
r(181,24,7,3,48);r(179,26,11,3,49);r(181,28,7,1,87)
b(170,31,29,33,49,48);b(172,33,25,31,48,51)
r(174,34,21,24,22);r(174,35,13,21,50);r(174,48,15,9,49)
r(179,38,5,7,93);r(180,39,3,2,75);r(180,42,2,1,89)
r(174,57,21,6,85);r(174,62,21,2,86)
r(178,64,13,1,86);r(177,65,14,1,85);r(175,67,11,1,85)
for(let j=0;j<2;j++){
 let x=j?191:173
 b(x,34,5,29,49,48);r(x+1,35,1,25,50);p(x+2,48,62)
}
b(200,34,9,10,48,89);word(202,36,'3',94)
// Clothesline. Pin one sleeve up, fold the other hem under.
cable(4,1,137,2,10,40)
sign(32,7,`...##...##...
..sAsWWWsAs..
.sAAAAAAAAAs.
sAYAAAAAAYYYs
YYAYWAAAAWWYY
...YWAYAAs...
...YAYAYAs...
...YAYAYAs...
...YWYAYAs...
...sssssss...`)
sign(54,10,`#....#..#....#
CCLCLL..CCLCLL
LLLLLU..LLLLLU
ULLLLU..ULLLLU
ULLLLU..ULLLLU
ULLLLU..ULLLLU
UUUUUU..UUUUUU`)
sign(70,11,`.#.....#.
BBBBBBBBB
EEBEEEEEB
EEBBBEEBB
EEBB.BEEB
EEBB.BEEB
EEBB.BBEB
EEBB.BBEB
EEBB.BBBB
EEBB.BBBB
BBBB.BBBB`)
sign(99,9,`.#....#.
RRROOOOR
ROOOOROR
ROORROOR
WRRRRRYR
RRROORRR
RRORORRR
rRRRRRRr`)
for(let [x,y] of [[29,7],[69,11],[91,10],[114,8]])r(x,y-1,1,3,72)
// A small patch of soil and a timber park bench.
r(0,64,46,13,64);r(0,65,45,10,65)
for(let x of [1,15,29,38])weeds(x,59)
for(let [x,y] of [[14,76],[96,87],[216,75]])for(let j=0;j<5;j++)r(x-j, y+j, x===14?29:10,1,65)
for(let x of [20,41]){r(x,58,3,21,40);r(x+1,59,1,19,49)}
for(let y of [58,62,66,70]){
 b(16,y,32,4,74);r(17,y+1,30,1,y===70?45:75)
 for(let x of [21,42])p(x,y+2,65)
}
for(let x of [17,45]){r(x,68,2,7,40);p(x,68,91)}
twigs(7,73,-1);twigs(216,78,1)
weeds(204,71);weeds(223,72)
// Scuffed grass under a pair of swings. Both seats hang behind the lane.
for(let y=0;y<28;y++){
 let k=y<3?3-y:y>=25?y-24:0
 r(95+k,67+y,50-2*k,1,65)
 if(y<25)r(96+k,67+y,48-2*k,1,y<4?65:y<21?67:68)
}
for(let x of [95,128,136])weeds(x,64)
for(let x of [104,135]){
 for(let side of [-1,1]){
  for(let j=0;j<3;j++)l(x+j-1,51,x+j-1+6*side,91,48)
  l(x,52,x+6*side,89,side<0?51:50)
  r(x+6*side-2,90,5,2,64)
 }
}
b(101,49,38,5,99);r(102,50,36,1,76)
for(let x of [108,117,122,131]){
 r(x,53,1,26,48)
 r(x-1,52,3,2,48);p(x,52,92)
 for(let y=56;y<78;y+=4)p(x,y,91)
}
for(let x of [107,121]){
 b(x,78,12,4,99);r(x+1,79,10,1,75)
 r(x-2,86,11,2,66)
}
sign(128,85,`..###..
.#yuu#.
#uMuRO#
#uuORR#
#ORRrr#
.#rrr#.
..###..`)
// Chalk, scattered leaves and paper. Keep small high-contrast marks
// away from the open doorway so it stays the first thing to read.
for(let [x,y] of [[111,105],[103,110],[111,110],[111,115],[111,120],[119,120],[111,125]]){
 r(x,y,8,1,92);r(x,y+4,8,1,92);r(x,y,1,4,92);r(x+7,y,1,4,92)
}
for(let [x,y] of [[12,94],[28,91],[60,125],[23,139],[86,91],[93,91],[89,88],[119,99],[220,90],[228,92],[196,139],[190,140],[36,89]]){
 r(x,y,3,1,43);p(x+1,y-1,45)
}
paper(51,132);paper(149,106)
for(const [x,size] of [[0,82],[149,91]]){
 r(x,147,size,13,64);r(x,147,size,1,91)
 for(let i=x;i<x+size;i+=5){r(i,145,1,15,48);r(i+1,146,1,12,49)}
 r(x,153,size,2,48)
}
emit('courtyard')
// Apartment and stair landing. The upstairs threshold is (12,3). Occupied
// floor cells are radiator x1..2 y4, TV and sofa x4..7 y4, and the wall
// x8 y4..5 and y8. Its passage stays open at y6..7 for moving actors.
start(240,160,40)
// Uneven old floor boards. The slanting window frames continue on the floor.
function sunlight(x,y){
 let t=x+Math.floor((y-64)*.67)
 return (t>20&&t<34)||(t>36&&t<50)||(t>57&&t<68)||(t>70&&t<82)
}
for(let y=64;y<145;y++)for(let x=0;x<240;x++){
 const hall=x>=144, light=sunlight(x,y)&&y<112
 let k=y%5,j=(x+Math.floor(y/5)*13)%29
 let c=light?44:43
 if(y<70||x<6||x>124)c=42
 if(k===4||!j)c=light?43:65
 if(hall){
  c=(x+Math.floor(y/8)%2*8)%16===0||y%8===0?66:67
  if(x>225||x<147||y<71)c--
 }
 if(x>=128&&x<144)c=x===128||x===143?64:68
 p(x,y,c)
}
for(let [x,y,u] of [[41,78,9],[13,111,8],[19,114,3],[98,121,5],[24,136,11],[112,95,6],[167,106,7],[187,89,4],[211,125,6],[223,133,3],[162,77,3],[184,139,5]]){
 r(x,y,u,1,a[y*240+x]-1);r(x+2,y+1,3,1,a[y*240+x+2]+1)
}
// An old woven rug. Clip the stepped corners and leave a thin worn seam.
r(45,100,61,33,41)
for(let j=0;j<32;j++){
 let edge=j===0||j===31?2:0
 r(44+edge,99+j,62-edge*2,1,105)
 if(j%3===1)for(let x of [41,106])r(x,99+j,3,1,68)
}
for(let i of [0,1]){
 let y=i?127:102
 r(46,y,58,1,108);r(46,y+1,58,1,57)
 for(let x=48;x<103;x+=5)r(x,y,2,1,43)
 r(47+54*i,103,1,24,108)
}
for(let x=52;x<=99;x+=11){
 for(let i=-3;i<=3;i++){
  let e=3-Math.abs(i)
  p(x+e,115+i,106);p(x-e,115+i,106)
 }
 p(x,115,43)
}
// Weathered walls. Tall sash windows and a few warm patches of sky.
r(0,0,128,64,68)
r(0,0,128,4,65);r(0,4,128,2,69)
r(0,44,128,18,67);r(0,60,128,4,64);r(0,59,128,1,69)
r(0,0,8,63,65);r(1,1,2,61,66)
for(let x of [15,52]){
 b(x,7,32,39,67,65);b(x+1,8,30,37,53,69)
 r(x+3,10,26,30,54);r(x+3,10,26,11,94)
 for(let [i,top] of [[3,24],[10,27],[18,20]]){
  r(x+i,top,i==18?11:7,42-top,91);r(x+i,top,i==18?11:7,1,90)
  for(let j=top+3;j<39;j+=6){r(x+i+1,j,2,4,93);r(x+i+4,j,2,4,90)}
 }
 for(let i of [5,16])l(x+i,27,x+i+8,13,94)
 r(x+14,9,3,34,65);r(x+15,9,2,33,69)
 r(x+2,20,28,2,69);r(x+2,22,28,1,67)
 r(x+2,42,28,2,69)
 r(x-1,45,34,2,65);r(x-2,43,36,2,71)
}
// Frayed curtains pinned beside the glass.
for(let x of [11,75]){
 let hand=x===11?1:-1
 for(let i=0;i<43;i++){
  const edge=Math.max(0,Math.floor((24-Math.abs(28-i))/4))
  let u=x+(hand<0?edge:0)
  r(u,5+i,14-edge,1,105)
  r(u+1,5+i,3,1,107);r(u+6,5+i,2,1,106)
 }
 r(x+1,32,12,2,45)
}
r(10,4,81,2,64);r(13,4,74,1,72)
// Split enamel radiator, valves and exposed feed.
r(7,53,28,3,64);r(9,54,16,1,90)
r(13,65,31,10,65);r(17,67,29,4,64)
for(let i of [18,41]){r(i,64,3,9,40);p(i,70,89)}
r(17,51,29,17,64)
for(let i=0;i<7;i++){
 let x=18+4*i
 r(x,50,3,18,65);r(x,50,2,17,91)
 r(x,51,1,13,93);r(x+2,51,1,14,90)
 p(x,50,94)
}
r(14,52,3,6,48);r(12,52,6,2,91)
r(44,55,4,3,64);r(46,54,2,4,90)
r(46,53,3,1,105)
// The carpet was moved for an improvised TV stand. An aerial wire trails
// up the wall. The cool image and red indicator are the only electronics.
r(65,69,31,8,65);r(67,72,25,4,64)
for(let x of [67,90])b(x,62,4,14,74)
b(66,65,28,5,73);r(68,66,24,1,74)
b(63,60,33,5,74);r(65,61,29,1,75)
r(51,48,5,6,65);r(52,49,3,3,92);r(53,49,1,2,40)
cable(53,51,74,56,4,40)
l(76,41,69,34,40);l(77,41,83,32,40);p(69,34,91);p(83,32,91)
q(65,40,29,21,40);q(66,41,27,18,64)
q(67,42,21,16,48);q(68,43,19,14,49);r(69,44,17,12,82)
r(70,44,14,1,83)
sign(72,44,`....gggg....
...gwwwwg...
..gwwsswwg..
..gssssssg..
..sBBssBBs..
..sBssssBs..
...ssssss...
...gwwwwg...
...wwBBww...
....wwww....
...KggggK...
..KKKggKKK..`)
for(let y of [44,48]){r(89,y,3,3,48);r(89,y,2,1,91)}
for(let y=53;y<57;y+=2)r(89,y,3,1,40)
p(91,57,60)
// Faded photographs hung over an old teal settee.
for(let [x,y,u,v] of [[94,12,14,17],[112,17,11,14],[100,34,12,10]]){
 b(x,y,u,v,43,64);b(x+1,y+1,u-2,v-2,92,72)
 r(x+3,y+3,u-6,v-6,90)
 r(x+4,y+4,3,3,69);r(x+3,y+v-5,u-6,2,65)
}
r(95,68,32,10,65);r(97,71,29,5,64)
for(let x of [98,122])r(x,71,4,6,40)
q(96,49,31,24,40);q(97,50,29,21,49)
for(let x of [98,112]){
 q(x,51,13,13,50);r(x+2,51,9,1,51)
 r(x+2,53,9,2,51);p(x+5,57,49);p(x+6,58,51)
 q(x+1,63,12,5,51);r(x+3,63,8,1,52)
}
for(let x of [95,122]){q(x,60,6,12,48);q(x+1,60,4,10,50);r(x+1,61,4,2,52)}
sign(100,56,`..GGGGGGG..
.GsWWWWWsG.
.GWAAAAWWG.
.GWWAAAWWG.
.GWWWAYWWG.
..GWWWWWG..
...GGGGG...`)
// A worn blanket is slung over the far arm.
r(117,59,6,12,57);r(118,60,3,8,59);r(117,63,6,1,45);r(117,66,6,1,45)
// The hall has the same ochre-over-oxide paint as the uploaded stairwell.
r(144,0,96,64,69);r(144,0,96,4,67)
r(144,4,96,2,70);r(144,30,96,31,74);r(144,31,96,2,43)
r(144,60,96,4,40);r(144,60,96,1,72)
r(230,4,10,56,65)
for(let [x,y] of [[147,43],[168,53],[176,33],[223,46],[158,16],[216,22]]){
 r(x,y,4,2,67);r(x+3,y-1,2,1,67);p(x+5,y-2,67)
}
// Scissor gate across a dark lift. A small landing indicator, no implied exit.
b(148,16,26,48,64);b(150,19,22,43,48)
for(let y=20;y<=45;y+=12)for(let x=151;x<169;x+=6){
 l(x,y,x+5,y+11,49);l(x+5,y,x,y+11,49)
}
for(let x of [151,155,159,163,167,170])r(x,20,1,41,89)
r(149,18,24,1,90);b(156,12,9,5,64);r(159,14,3,1,60)
b(175,38,4,9,90);p(176,41,48);p(176,44,48)
// Staircase. Bright sun hits the top landing and the left edge of the rail.
b(180,5,40,60,64)
r(182,7,36,55,48);r(185,7,30,25,65)
r(188,7,24,14,92);r(190,7,20,12,94)
r(199,7,2,13,67);r(190,14,20,1,69)
r(186,20,28,3,90)
for(let i=0;i<8;i++){
 let x=189-Math.floor(i*.85),y=24+i*5,u=2*(200-x)
 r(x,y,u,5,72);r(x,y,u,2,67);r(x,y,u,1,69)
 r(x+2,y+2,u-4,2,43)
}
for(let side of [-1,1]){
 for(let j=0;j<3;j++){
  let x=200+side*(12+2*j)
  r(x,18+j*13,2,14,40)
  r(x,18+j*13,1,11,65)
 }
 for(let i=0;i<3;i++)l(200+side*11+i-1,17,200+side*17+i-1,48,40)
 l(200+side*11,17,200+side*17,48,75)
 let x=200+side*17
 b(x-2,45,5,19,72);r(x-1,46,1,16,75)
 b(x-3,44,7,5,74);r(x-2,45,4,1,45)
}
r(181,63,39,2,64);r(184,63,33,1,69)
// Framed passage. x8 y6 and y7 remain fully walkable.
for(let [y,height] of [[0,96],[128,19]]){
 r(128,y,16,height,40);r(130,y,12,height-2,65)
 r(131,y,2,height-3,68);r(139,y,3,height-3,64)
 r(133,y,5,height-3,67)
 for(let j=y+10;j<y+height-5;j+=17)r(132,j,7,1,66)
}
r(128,89,16,4,72);r(128,89,16,1,75);r(128,128,16,3,72);r(128,128,16,1,75)
for(let y of [23,47]){b(130,y,12,10,72);r(132,y+2,8,5,90)}
// Short runner marking the route toward the stair landing.
for(let i=0;i<2;i++){
 let x=185+i*28
 r(x,70,2,59,66);r(x+1,70,1,59,68)
}
r(0,145,240,15,40)
for(let x of [0,144]){
 let u=x?96:128
 r(x,146,u,8,x?74:67);r(x,146,u,2,x?75:69);r(x,151,u,1,x?73:65)
 r(x,155,u,5,64)
}
paper(24,126);paper(159,124)
emit('flat')
}
