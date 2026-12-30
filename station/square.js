// The plaza. Native 240 x 160 backdrop, horizon at y=93. The dark column
// carries the broadcast. Behind it the tower disappears into low cloud.
start(240,160,117)
const slab=(x,y,X,Y,c)=>r(x,y,X-x+1,Y-y+1,c)
function bank(x,y,spans,c){
 for(const [j,[i,z]] of spans.entries())r(x+i,y+j,z-i+1,1,c)
}
function wire(x,y,X,Y,drop,c){
 for(let t=x;t<=X;t++){
  let u=(t-x)/(X-x)
  p(t,Math.round(y+(Y-y)*u+drop*4*u*(1-u)),c)
 }
}
// Clouds use long shallow ledges. Break up the horizon into successively
// smaller rooflines, reserving the clearest silhouettes for the square.
r(0,13,240,58,118)
r(0,31,240,48,94)
r(0,48,240,44,47)
for(let [x,y,u,v] of [[0,0,47,4],[46,3,18,3],[32,5,60,3],[2,7,54,5],[0,12,32,6],[110,7,63,5],[155,5,23,6],[161,1,70,4],[213,4,29,2]])r(x,y,u,v,116)
for(let [x,y,u,v] of [[0,14,60,5],[36,18,20,4],[29,20,50,4],[54,25,22,2],[119,13,19,2],[137,15,37,2],[144,12,28,3],[192,11,48,10],[173,17,32,7],[202,22,27,4]])r(x,y,u,v,117)
for(let [x,y,u,v] of [[20,30,39,5],[49,32,26,3],[108,31,41,4],[135,34,54,5],[164,37,32,4],[152,40,13,2]])r(x,y,u,v,118)
for(let [x,y,u] of [[20,47,39],[61,43,22],[70,42,10],[110,45,35],[127,43,12],[184,46,41]])r(x,y,u,1,47)
for(let [x,y,u] of [[35,55,27],[61,48,12],[68,54,20],[81,62,21],[116,52,13],[128,54,12],[141,48,21],[168,54,36]]){
 r(x,y,u,82-y,92);r(x+2,y-3,3,4,92);r(x+u-5,y-2,2,3,92)
}
// The stacked shell is asymmetric. Long, nearly uninterrupted vertical
// edges exaggerate its height against the shallow roofs.
slab(90,0,111,65,115)
slab(95,0,106,63,82)
slab(87,0,93,37,83)
slab(85,0,88,41,115)
slab(84,0,85,28,116)
slab(94,0,95,42,84)
slab(102,0,110,47,114)
slab(104,0,106,37,81)
slab(107,0,109,33,49)
slab(111,0,113,37,82)
slab(115,1,115,40,115)
slab(98,10,99,35,83)
slab(89,17,89,34,84)
r(86,37,11,5,82);r(87,38,6,1,84)
r(89,42,5,2,115)
for(let y of [38,41,44,47]){r(103,y,8,2,81);r(108,y,2,1,115)}
for(let y of [23,26,29,32])r(104,y,1,1,85)
slab(87,49,111,68,115)
slab(88,49,94,65,84)
slab(100,49,111,65,82)
slab(107,49,111,56,114)
slab(112,54,115,65,115)
slab(85,54,88,65,115)
for(const [x,y,u,v] of [[81,1,9,2],[86,0,11,2],[92,1,13,3],[101,2,9,1],[107,0,9,2],[84,5,5,2],[109,6,18,2]])r(x,y,u,v,116)
r(79,9,14,1,117);r(100,5,11,1,115)
// Elevated route linking the old buildings. Darkest ironwork in front.
slab(83,66,116,77,115)
slab(88,66,94,77,116)
slab(103,66,106,77,89)
wire(58,38,98,70,6,115)
wire(109,45,157,71,5,115)
r(50,63,135,4,89);r(50,63,135,1,115)
for(let x=56;x<180;x+=6){r(x,59,1,4,89);p(x,58,89)}
r(56,59,124,1,89)
for(let x=55;x<180;x+=22){r(x,66,3,15,89);l(x,72,x+6,66,89);l(x,72,x-6,66,89)}
for(let x=63;x<178;x+=12){
 let y=69+(x%9)
 slab(x,y,x+11,92,91);r(x,y,12,2,90)
 for(let k=0;k<2;k++)r(x+2+5*k,y+4,3,4,90)
}
// Recessed arches with a light keystone and a sliver of reflected sky.
function arch(x,y,h,trim,glass,warm){
 const cuts=[4,2,1,1,0,0,0,1,1,2,4]
 for(let i=0;i<11;i++){
  let z=y+cuts[i]
  r(x+i,z,1,y+h-z,trim)
  if(i>=1&&i<=9)r(x+i,z+1,1,y+h-z-1,48)
  if(i>=2&&i<=8)r(x+i,z+2,1,y+h-z-3,glass)
 }
 r(x+5,y+3,1,h-3,48);r(x+1,y+5,9,1,48)
 r(x+2,y+6,1,h-8,warm);r(x+6,y+6,1,h-8,warm)
 r(x+4,y-1,3,2,trim)
 r(x-1,y+h,13,1,trim);r(x-1,y+h+1,13,1,65)
}
// Mid-distance blocks. Thin aerials above a row of faded windows.
for(const [x,y,u,body,mull] of [[38,44,30,67,68],[65,57,17,90,91],[120,52,29,43,67],[148,43,30,68,69],[170,56,31,66,68]]){
 r(x,y,u,91-y,body);r(x-1,y-1,u+2,2,64);r(x,y+1,u,1,mull)
 r(x+u-3,y,3,91-y,65)
 for(let j=y+5;j<87;j+=11)for(let k=x+3;k<x+u-4;k+=8){
  r(k,j,5,7,89);r(k+1,j,1,6,j%3?115:91);r(k-1,j+7,7,1,mull)
 }
}
for(let x of [54,141,158,163]){let y=x==141?51:42;r(x,y-7,1,7,89);r(x-2,y-6,5,1,89)}
// A domed roof, a clock-like pinnacle and one narrow sunlit edge.
r(197,7,1,15,40)
bank(185,10,[[11,13],[10,14],[10,14],[9,15],[8,16],[6,18],[5,19],[4,20],[3,21],[3,21],[2,22],[2,22],[1,23],[1,23],[1,23],[0,24]],48)
for(let i=0;i<10;i++){let x=194-Math.min(5,Math.floor(Math.sqrt(i*4)));r(x,16+i,3,1,50)}
r(184,24,27,2,40);r(186,26,23,6,65);r(188,26,2,6,69)
// Right-hand stone facade and a shaded gallery.
r(178,32,62,61,66)
r(178,32,11,61,69)
r(177,30,64,3,40);r(180,29,60,1,91);r(178,33,62,2,65)
r(180,35,3,53,71);r(183,35,2,53,67)
r(187,35,2,54,65)
for(let x of [190,206,222]){
 arch(x,38,16,69,49,50)
 r(x+10,57,4,24,65)
 arch(x,62,25,68,48,49)
}
r(178,57,62,2,64);r(178,56,62,1,69);r(178,59,62,1,67)
r(177,89,63,3,64);r(176,92,64,1,49)
// Left facade in warm light with a cool, narrow return wall.
r(0,26,40,66,44);r(40,33,8,59,65)
r(0,24,41,3,40);r(0,26,40,1,69);r(0,27,40,2,43)
r(0,52,41,2,65);r(0,51,41,1,46)
r(0,54,40,1,45)
r(37,30,3,59,45);r(39,30,1,59,46)
for(let x of [-3,11,25]){
 arch(x,32,16,46,50,52)
 arch(x,59,26,45,49,50)
}
r(0,87,42,2,65);r(0,89,42,1,69);r(0,90,48,2,64)
r(5,19,26,6,40);r(6,18,24,5,58);r(7,19,22,1,59)
stamp(8,19,`yyy.yyy.yyy.y.y
y....y...y..y.y
y....y...y...y.
yyy.yyy..y...y.`,{y:62})
r(25,19,3,4,44);r(26,20,1,2,58)
// Sagging twin lines, held by glazed insulators.
for(const [x,y] of [[58,32],[185,22]]){
 r(x-1,y,3,92-y,40);r(x-1,y+1,1,89-y,64)
 for(let k of [4,9]){
  r(x-6,y+k,13,1,40)
  for(let t of [-5,5]){r(x+t,y+k-2,1,2,40);p(x+t,y+k-2,49)}
 }
}
for(const [x,y,X,Y,z] of [[-1,4,58,36,6],[58,36,185,26,11],[185,26,240,2,4],[-1,12,58,41,5],[58,41,185,31,10],[185,31,240,5,5]])wire(x,y,X,Y,z,40)
// One bare plane tree against the light. A handful of opposed branches
// break up the repeating windows, away from the tower's clear outline.
r(45,65,3,23,56)
r(46,53,2,25,56)
r(45,49,1,10,56)
for(let [x,y,X,Y] of [[46,73,43,66],[47,66,52,60],[52,60,52,53],[46,63,39,56],[39,56,39,52],[46,56,50,52],[50,52,51,47],[45,50,43,44],[44,46,46,41],[43,48,40,44],[39,55,36,53],[53,58,55,56],[43,67,42,62],[43,59,43,56],[44,53,41,51],[48,62,51,57]])l(x,y,X,Y,56)
r(45,75,1,11,67)
// Wall railing and a tall civic screen on a weathered stone plinth.
r(0,84,240,9,65);r(0,85,240,1,68)
for(let i=45;i<176;i+=5){r(i,80,1,8,48);r(i,80,1,1,91)}
r(44,81,133,1,48);r(44,87,133,1,48)
r(0,91,240,3,49);r(0,91,240,1,90)
{
 const px=8
 const rr=(x,...args)=>r(x+px,...args)
 rr(155,31,8,52,40);rr(156,30,5,51,49);rr(156,31,2,49,50)
rr(149,77,20,12,40);rr(150,77,18,11,65);rr(150,78,3,10,68)
for(let j=0;j<3;j++){rr(149-2*j,87+2*j,20+4*j,2,48);rr(149-2*j,87+2*j,20+4*j,1,90)}
rr(149,34,19,26,40);rr(150,35,17,23,49);rr(150,36,17,21,82)
for(let i=0;i<5;i++)rr(156-i,52+i,5+2*i,1,48)
stamp(152+px,37,`
.....####.....
...##wwww##...
..#wwwwwwgg#..
..#wwfffffg#..
.#gwffffffgg#.
.#g##ffff##g#.
..#feffffef#..
..#sffffffs#..
..#sffssffs#..
...#ggwwgg#...
...#ww##ww#...
....#wwww#....
.....####.....`,{w:118,g:116,f:117,s:115,e:48,'#':49})
rr(155,35,6,1,84);p(165+px,58,61)
}
// Walking lane. The angled shadow is interrupted by a painted crossing.
for(let j=0;j<66;j++)for(let x=0;x<240;x++){
 const y=j+94,v=x+Math.floor(j*1.55)
 const lit=(v>46&&v<120)||(v>180&&v<268)
 const row=j%11, block=(x+Math.floor(j/11)%2*12)%24
 const crossing=x>=186&&x<224&&(j+5)%10<5
 let c=lit?70:67
 if(crossing)c=lit?94:69
 if(row==0||block==0)c--
 if(j<4)c=lit?68:66
 if(y>=145)c-=1
 p(x,y,c)
}
for(const [x,y] of [[9,138],[63,104],[170,135],[42,129],[123,101],[221,144]]){
 const c=a[y*w+x]
 r(x,y,6,1,c+1);r(x+2,y+1,2,1,c-1)
}
for(let x of [4,73,133,209,234]){
 for(let j=0;j<5;j++)r(x-2-j*2,94+j,5,1,65)
 r(x-2,83,5,12,40);r(x-1,82,3,13,49)
 r(x-1,84,3,2,94);r(x-1,89,3,2,94);r(x-1,83,1,1,90)
}
// Curb and storm drains along the lower margin.
r(0,146,240,1,65);r(0,147,240,5,68)
for(let x=0;x<240;x+=24){r(x,147,23,1,71);r(x+23,147,1,5,65)}
r(0,152,240,8,64);r(0,153,240,1,66)
for(let x of [13,102,197]){
 b(x,148,28,9,49,64)
 for(let i=x+2;i<x+27;i+=3)r(i,149,1,6,48)
}
emit('square')
