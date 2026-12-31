// Authored on the 1:1 grid. Every animated device has a stationary base.
{
function frames(name,width,height,n,fn){
 const panels=[]
 for(let i=0;i<n;i++){start(width,height,0);fn(i);panels.push(a)}
 emit('kk'+name+'13',Buffer.concat(panels))
}
frames("Saw",24,24,4,t=>{
 stamp(1,1,`
.........##..##.......
......##.ss##ss..#....
...##.sssssssssss#....
...#sssssssssdddss....
...ssssssddddddddss##.
.#ssssddddffffddddss#.
.#sssddffggggffdddds..
.ssdddfgggfffggfdddss.
..sddfggffdddfffddddd#
.#sddfgfd****dffddddd#
#ssddfgfd*..*dffdddss.
#ssddfffd*..*dfddddd..
.sssddffd****dfddddss#
..sssddffddddfddddss##
.#sssddfffffffdddsss..
.#sssssdddddddddsssd#.
..sssssssddddsssss#.#.
...#sssssssssssssd#...
...#..sssssddsssss....
......#sss#...ss.#....
......#..s#...s#......
.........#....#.......`,{'#':80,s:114,d:116,f:117,g:119,'*':81})
 for(const [x,y] of [[[4,8],[6,6]],[[8,5],[11,4]],[[15,5],[17,7]],[[18,10],[18,13]]][t]){r(x,y,2,1,119);p(x,y+1,118)}
})
frames('Tank',20,28,3,t=>{
 q(4,4,12,24,80);q(5,5,10,21,122)
 r(6,4,7,21,124);r(7,5,2,18,125);r(7,6,1,6,126)
 for(let y of [7,21]){r(4,y,12,2,121);r(6,y,8,1,125);p(6,y,62)}
 b(7,0,6,5,114);r(9,2,5,1,117);r(13,0,2,3,124)
 o(10,14,4,4,70);r(8,15,5,1,121);l(10,12,8,15,121);l(10,12,12,15,121);p(10,14,60)
 if(t)p(6+t,19,127)
})
frames('Wall',24,88,2,t=>{
 for(let i=0;i<4;i++){
 let y=i*20
 b(6,y,12,26,t?82:72,80)
 if(t){r(7,y+1,3,19,114);r(7,y+4,9,2,115)}
 else{r(8,y+2,2,18,74);r(13,y+4,1,9,73)}
 for(let j=0;j<4;j++){
 let c=t?[80,116,83,80][j]:[40,76,74,72][j]
 l(1,y+8+j,22,y+j,c)
 if(t)l(1,y+10+j,22,y+18+j,c)
 }
 p(9,y+6,95);p(15,y+4,80)
 }
 if(t){b(1,29,22,20,62,80);for(let i=-2;i<=1;i++){l(14+i,31,10+i,39,80);l(8+i,39,15+i,39,80);l(12+i,39,9+i,46,80)}}
})
frames('Device',28,36,5,t=>{
 if(t<2){
 b(3,3,22,32,49,80);b(6,5,16,25,114,80);r(7,6,13,1,116)
 b(8,8,12,6,80);r(10,10,8,2,t?86:125);r(11,10,2,1,95)
 q(10,16,8,12,80);r(12,18,3,8,49)
 let y=t?26:15;for(let i of [10,16]){r(i,16,2,12,80);r(i,17,1,9,115)}
 q(6,y,16,5,80);r(8,y+1,12,3,t?52:60);r(9,y+1,8,1,t?86:62)
 }else if(t==2){
 for(let i=1;i<27;i+=5)b(i,24,6,4,116,80)
 q(7,10,14,19,80);q(9,12,10,13,116);q(11,15,6,8,80)
 q(4,19,20,16,120);q(5,20,18,12,124);r(6,21,16,1,125)
 o(14,25,2,2,80);r(13,26,3,4,80);p(7,22,62)
 }else{
 b(2,28,25,8,113,80)
 for(let i=-2;i<=2;i++)l(14+i,30,(t==3?21:6)+i,12,i==-1?117:i?80:114)
 let x=t==3?21:6;o(x,11,6,6,80);o(x,11,5,5,123);o(x-1,10,3,3,125);r(x-3,8,3,2,127)
 }
})
frames('Gift',36,24,3,t=>{
 let at=[0,1,2][t]
 for(let i=0;i<32;i++){
 let x=i+2,y=9+(at==1?Math.floor((16-i)/3):at==2?Math.floor((i-16)/3):0)
 r(x,y,1,i<14?7:5,80);r(x,y+1,1,i<10?5:3,i<10?72:i<24?114:81)
 p(x,y+1,i<10?75:117)
 if(i>=17&&i<26)r(x,y+4,1,3,i%2?73:41)
 if(i>10&&i<14)r(x,y+6,1,4,80)
 }
})
frames('Lift',68,38,1,()=>{
 b(0,21,68,14,40,80)
 for(let x=3;x<65;x+=8){b(x,20,9,13,73,40);r(x+1,21,7,1,77);r(x+2,23,1,7,74);p(x+4,30,80)}
 for(let x of [1,62]){b(x,0,5,38,114,80);p(x+1,2,117);p(x+2,34,116)}
 b(1,5,66,4,114,80);r(6,6,56,1,115)
})
frames('Wagon',46,32,3,t=>{
 for(let x of [10,34]){
 o(x,26,6,6,80);o(x,26,4,4,114);o(x,26,3,3,81);o(x,26,1,1,116);p(x+[3,0,-3][t],26+[1,3,1][t],119)}
 b(1,21,44,5,49,80)
 for(let i=0;i<20;i++){let x=Math.floor(i/4);r(2+x,i+2,42-2*x,1,80);r(3+x,i+2,39-2*x,1,i<6?115:i<15?50:49)}
 b(0,0,46,6,114,80);r(2,1,41,1,117)
 for(let x of [9,33]){b(x,2,4,21,65,80);p(x+1,5,116);p(x+2,19,116)}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)l(15+i*5,10+j,19+i*5,15+j,61)
})
frames('Keepsake',22,20,4,t=>{
 if(t==0){q(6,1,10,10,80);q(8,3,6,6,49);q(1,6,20,14,80);q(2,7,18,11,83);r(3,8,16,1,85);r(2,11,18,2,81);b(9,10,4,5,62)}
 if(t==1){q(6,0,10,20,80);r(7,2,8,16,51);r(8,2,2,15,85);b(5,0,12,6,74);r(6,1,10,1,77);r(7,10,8,4,94)}
 if(t==2){q(1,5,20,15,80);r(2,7,18,10,73);b(3,4,16,5,76);r(9,9,5,6,62);r(10,8,3,7,80)}
 if(t==3){q(3,0,16,20,80);q(4,1,14,18,114);r(5,3,11,1,117);r(10,4,2,8,81);r(7,6,8,2,81);r(6,14,10,1,49);p(15,10,115)}
})
// Warming room. The only table in the village that's still laid.
start(240,160,80)
r(12,7,216,145,40)
for(let j=0;j<9;j++)for(let x=-10+(j%2)*22;x<225;x+=45){
 let u=Math.max(x,15),v=Math.min(x+44,225)-u
 if(v<1)continue
 r(u,70+j*9,v,8,j<1?41:72+rand(2));r(u,70+j*9,v,1,j<1?72:74);p(u+2,74+j*9,41)
}
for(let i=0;i<21;i++){r(16+i*10,11,9,52,65+rand(2));r(16+i*10,13,1,49,67)}
b(14,62,212,10,72);r(16,63,207,1,75)
for(let x of [16,209]){b(x,12,15,62,72);r(x+2,12,3,60,73)}
for(let x of [44,128]){
 b(x,17,41,42,72);b(x+3,20,35,34,82);r(x+5,23,29,20,83)
 for(let i=0;i<28;i++)r(x+6+i,29+rand(13),1,11,81)
 r(x+19,20,3,34,72);r(x+3,36,35,3,72);b(x-3,54,47,5,75)
 for(let j of [0,33]){r(x+j,15,8,40,106);r(x+j+2,16,2,35,108)}
}
r(177,11,8,55,80);r(178,11,2,46,114);b(166,47,36,37,49,80);b(169,55,30,22,80);r(172,67,24,6,105);r(174,70,19,3,61)
o(185,46,9,3,91);o(185,44,7,3,93)
b(53,66,77,24,72);b(48,55,88,23,75)
for(let x of [52,124])b(x,78,7,16,73)
r(54,56,77,17,108);r(57,57,71,13,93)
for(let x of [67,92,117]){o(x,64,8,4,68);o(x,63,8,4,95);o(x,63,5,2,69);r(x+10,60,1,8,114)}
b(85,139,70,11,106);r(88,141,64,1,62);r(88,146,64,1,62)
// Layer the warmth on the same boards. Light falls to the left of the
// grate and stops against the nearest table leg. The thermos is live art.
{
 const cold={41:40,72:41,73:72,74:14}
 const ember={41:72,72:73,73:74,74:75}
 const bright={41:73,72:74,73:75,74:76}
 for(let y=84;y<139;y++)for(let x=16;x<224;x++){
  const i=x+w*y,c=a[i],t=y-84
  let ramp
  if(x>44&&x<132&&y<96)ramp=cold
  else if(x>18&&x<43&&y<139)ramp=cold
  else if(t<40&&x>=162-((t*3)>>2)&&x<205+Math.floor(t/4))
   ramp=t<22&&x>169-(t>>1)&&x<198?bright:ember
  if(ramp&&ramp[c])a[i]=ramp[c]
 }
 for(const [x,y,n] of [[32,110,6],[73,100,8],[68,103,15],[57,129,14],[80,121,12],[141,117,9],[153,114,7],[170,105,8],[190,96,5],[197,122,10],[90,136,9]]){
  r(x,y,n,1,a[x+y*w]===74?75:72)
  r(x+4,y+1,n>>1,1,a[x+y*w]===75?76:73)
 }
 // Two views of one blue ridgeline through the mullions. Gather the
 // curtains at their ties so the lit panes keep an open silhouette.
 for(const x of [44,128]){
  for(let i=5;i<36;i++){
   let z=x+i,k=26+Math.round(3*Math.sin(z/10)+Math.cos(z/4))
   r(z,21,1,k-21,83);r(z,k,1,12,82)
   let t=36-Math.abs((i+4)%7-3)-(i%3)
   r(z,t,1,50-t,81)
  }
  r(x+8,24,10,1,84);r(x+15,23,6,1,84)
  if(x===44){
   o(72,28,4,4,85);o(73,27,3,3,86);o(74,26,3,3,83)
  }
  for(let i=9;i<=32;i+=9){r(x+i,22,1,30,48);p(x+i+1,34,84)}
  r(x+18,20,3,34,40);r(x+19,21,1,31,64)
  r(x+3,36,35,3,40);r(x+3,36,35,1,115)
  for(let side of [0,1]){
   const at=i=>x+(side?40-i:i)
   for(let y=15;y<54;y++){
    let n=2+Math.floor(Math.abs(y-39)/3)
    for(let t=0;t<=n+3;t++)p(at(t),y,[105,106,107,108,106,105,107,108,106,105,106,107,105,106][t])
   }
   for(let t=0;t<7;t++){p(at(t),38,105);p(at(t),39,75);p(at(t),40,45)}
  }
  r(x-2,14,46,2,40);r(x-3,14,2,3,75);r(x+43,14,2,3,75)
 }
 // Peg shelf, enamel mugs and the recipe in one careful hand.
 b(91,19,31,4,72);r(92,19,29,1,68)
 for(let x of [95,106,117]){r(x,23,1,5,40);p(x,25,71)}
 const mug={'#':40,c:50,s:83,l:116,w:118,y:61,d:65}
 stamp(92,26,'..###.. .#llw#. #cwwl#. #csll## .#ccl## .#####.',mug)
 stamp(113,26,'..###.. .#lyy#. #yyyy#. #dyyd## .#ddy## .#####.',mug)
 b(188,19,17,20,69,72);r(189,20,12,17,71);r(194,19,4,2,73);p(195,19,61)
 for(const [i,n] of [[23,8],[26,10],[28,8],[30,11],[35,6]])r(191,i,n,1,i===35?107:67)
 r(190,32,12,1,44)
 // Brass firebox, separate tongues of flame and twin log ends.
 r(167,48,34,2,115);r(168,50,32,2,114)
 for(let u of [168,194]){b(u,81,6,6,113,1);r(u+1,82,2,1,115)}
 for(let x of [168,197])r(x,55,2,21,114)
 for(let x of [171,195])for(let y of [53,78]){p(x,y,45);p(x+1,y,74)}
 stamp(171,56,`
   .............t.............
   ............tt.............
   .......t....tto......t.....
   .......t....ott......t.....
   ...t...to..oottt....ot.....
   ...ot..ooo.oyott..toot.....
   ...oot.ooooyyoot.toooo.t...
   ..tooooyyyoyyyoo.oyyoo.t...
   ..tooyoyyyyYyyoooyyyooott..
   .tooyyyyyyyYYyoooyyyyoottt.
   .tooyyYyyyYYYyyoyyYyyyoott.
   .toyyYYYyYWWYYyyyYYYYyyoot.
   ttoyyYYYYWWWWYyyYYWWYyyoot.
   tooyYYWWWWWWWYYYYWWWYYyoott
   ooyyYWWWWWWWWWWWWWWWYYyyoot`,{t:106,o:59,y:60,Y:61,W:62})
 for(let j of [173,186]){q(j,70,11,5,72);r(j+2,70,7,1,75);o(j+2,72,2,2,98);p(j+2,72,60)}
 for(let u=175;u<198;u+=6)r(u,70,1,6,40)
 r(170,73,28,1,40)
 // Cloth hem, cutlery and three empty places. The fourth plate is
 // upside down on the range, just as the table text says.
 r(50,74,84,2,98);r(50,76,84,1,75)
 for(let x=55;x<132;x+=5)r(x,72,2,3,109)
 for(let x of [67,92,117]){
  r(x-9,60,1,8,65);r(x-9,60,1,5,116)
  r(x+9,59,2,5,115);r(x+10,59,1,3,118)
  r(x-6,67,12,1,67);r(x-5,60,7,1,119)
 }
 o(184,45,9,2,115);o(184,44,9,2,117);o(184,43,7,2,118)
 r(180,41,9,1,94);r(177,44,14,1,86);r(188,44,5,1,117)
 for(let i=0;i<28;i++){r(86+2*i,149,1,2,69);p(86+i*2,143+i%2,110)}
}
emit('kkKitchen13')
// A view out of the mine, into ocean light.
start(240,160,85)
for(let y=0;y<74;y++)r(0,y,240,1,y<25?84:y<56?85:86)
o(176,48,19,19,95)
for(let j=0;j<16;j++){let x=rand(225),y=rand(46);r(x,y,17+rand(14),1,86);r(x+4,y-1,13,1,86)}
for(let x=0;x<240;x+=6){let y=57+rand(9);r(x,y,7,24,52);r(x,y+6,7,20,51)}
r(0,78,240,82,49)
for(let j=0;j<1100;j++)r(rand(240),78+rand(82),1+rand(6),1,50+rand(2))
for(let y=0;y<82;y++){let d=Math.floor(y*.97);r(129-d,79+y,2*d+1,1,65);if(y%6==0)r(129-d,79+y,2*d+2,2,40)}
for(let side of [-1,1])for(let k=-2;k<2;k++)l(129+k,77,129+k+side*65,159,k==-1?94:49)
for(let x of [10,56,85]){
 let y=x==10?15:x==56?38:51
 b(x,y,5,105-y,41,80);r(x-5,y+5,16,3,40)
}
cable(10,19,56,42,12,80);cable(56,42,85,55,7,80)
b(1,47,66,60,105,80);for(let x=4;x<64;x+=6)r(x,51,3,52,106)
r(1,47,65,2,110);r(0,90,65,3,40)
for(let s of [-1,1])for(let i=0;i<48;i++){
 let u=i+Math.floor(7*Math.sin(i/9));r(s==1?240-u:0,47-i,u,1,80)
}
// The valley opens onto the sea. Keep the original rail vanishing point
// and leave the lower 44 rows clear of anything needed to read the view.
{
 // A warm sky beneath the roof of the mine, veiled in salt haze.
 for(let y=0;y<78;y++)r(0,y,240,1,y<11?83:y<23?84:y<33?85:y<41?86:y<55?94:y<67?7:68)
 for(const [x,y,n] of [[6,25,62],[32,32,34],[85,21,46],[93,18,16],[127,27,27],[192,25,44],[115,35,26],[30,39,29]]){
  r(x,y,n,2,117);r(x+6,y-2,n-15,3,117);r(x-6,y+1,n+2,1,71);r(x+6,y+2,n-4,1,94)
 }
 for(const [radii,c] of [[21,111],[19,79],[17,47],[15,119]])o(176,50,radii,radii,c)
 r(140,48,26,1,79);r(137,49,19,1,79);r(167,56,38,1,79)
 r(175,57,29,1,79);r(196,58,17,1,79)
 for(let x=0;x<240;x++){
  let j=52+Math.round(4*Math.sin(x/15)+Math.cos((x+2)/4)+12*Math.exp(-((x-177)**2)/1300))
  r(x,j,1,74-j,116)
  let k=60+Math.round(Math.sin(x/15)*3+Math.cos((x+13)/7)+7*Math.exp(-((x-173)**2)/750))
  r(x,k,1,77-k,115)
 }
 for(let x of [38,51,60,62,88,96,99,103,115,213,224,230]){
  let h=7+x%5
  r(x,67-h,1,h,115);r(x-1,70-h,3,h-3,115)
 }
 r(0,68,w,10,83);r(0,68,w,1,117)
 for(let i=0;i<9;i++){
  const x=165+i%4*3
  r(x,69+i,19-i%3,1,71);r(x+6,69+i,6+(i%3),1,63)
  r(192-i%3,69+i,7,1,85)
  r(108+(i*23)%41,69+i,11,1,84)
 }
 for(const [x,y] of [[132,42],[143,38],[148,43]]){l(x-3,y-1,x,y,50);l(x,y,x+2,y-2,50);p(x+3,y-2,50)}
 // Teased-out silhouettes, overhead conductors and an old freight wagon.
 for(const [x,y,z] of [[10,15,51],[56,38,55],[85,51,101],[103,60,94],[114,66,87]]){
  const d=x<60?2:1
  r(x,y,d+2,z-y,48);r(x+1,y,1,z-y,65);r(x-3*d,y+4,7*d,2,48)
  for(let j of [-2,2]){r(x+j*d,y+2,d,2,49);p(x+j*d,y+2,70)}
 }
 for(let j of [0,4]){
  cable(10,19+j,56,42+j,12,48);cable(56,42+j,85,55+j,6,48)
  cable(85,55+j,103,64+j,3,48);cable(103,64+j,114,70+j,2,48)
 }
 // Sleepers grow longer and further apart toward the observer.
 for(let y=78;y<160;y++){
  const d=y-78,t=Math.floor(d*1.04)
  r(129-t,y,2*t+1,1,d<9?66:64)
  for(let s of [-1,1])r(129+s*t,y,3,1,114)
 }
 for(let y of [80,83,87,92,99,108,119,133,149]){
  const n=y-78
  r(129-n,y,2*n,Math.max(1,n>>4),41)
  r(130-n,y,2*n-2,1,72);r(134-n,y,n-3,1,66)
 }
 for(let s of [-1,1])for(let i=-2;i<=2;i++)l(129,77,129+s*65+i,159,[48,115,94,67,48][i+2])
 for(let y=78;y<116;y++)for(let x=0;x<240;x++){
  const k=x+y*w
  if(Math.abs(129-x)<(y-78)*1.04+4)continue
  if(a[k]===49)a[k]=50
  else if(a[k]===50)a[k]=51
  else if(a[k]===51)a[k]=52
 }
 r(0,110,69,3,48);r(0,110,68,1,115);l(68,110,106,78,49)
 for(let j=0;j<4;j++)r(2+j*17,112,8,3,113)
 for(let x of [10,50]){o(x,104,7,7,80);o(x,104,5,5,49);o(x,104,2,2,114)}
 r(0,99,69,5,48);r(0,100,65,1,115)
 b(-9,47,76,53,105,80);r(0,48,66,2,109);r(0,51,66,2,57)
 for(let x=2;x<65;x+=7){r(x,54,5,40,106);r(x+4,55,1,39,108)}
 b(21,55,32,40,105,80);r(24,58,26,33,106)
 for(let i=61;i<91;i+=5)r(24,i,26,1,105)
 l(24,58,49,91,72);l(25,58,50,91,65);r(47,71,3,7,40)
 r(0,94,65,2,40);r(0,96,63,1,108);r(56,57,6,5,68)
 // Cracked stone at the portal picks up a narrow reflected edge.
 for(let s of [-1,1])for(let y=0;y<70;y++){
  const n=2+Math.floor(49*Math.pow((70-y)/70,2))+(y%17<8?1:4)
  for(let j=0;j<n;j++)p(s<0?j:239-j,y,j===n-1?65:j>n-5?89:j>n-10?114:j>n-14?113:80)
 }
 for(let x of [205,212,222,236]){
  const k=x%11
  q(x-6,95+k,18,10,48);q(x-5,94+k,15,8,115);r(x-2,94+k,9,1,116)
  for(let j=0;j<4;j++)l(x,96+k,x-6+j*3,88+k+(j%2)*3,50)
 }
}
emit('kkDawn13')
// Three weaving patterns. Each row has room for a full window plus a 64px shift.
frames('Knot',304,64,3,t=>{
 for(let y=0;y<64;y++)for(let x=0;x<304;x++){
 let u=Math.abs((x%64)-32),v=Math.abs(y-32),f=t==0?Math.abs(u-2*v):t==1?(x+Math.abs(16-(y%32))*2)%32:Math.abs((u-16)**2+(v-16)**2-125)/6
 p(x,y,[[40,56,57,104,105],[80,81,82,83,114],[80,48,49,50,52]][t][f<1?4:f<4?3:f<8?2:f<15?1:0])
 }
})
}
