// A broken tram street, tar roof and museum square, in travel order.
// Painted at 240 x 160. The usable paving runs from y=64 to y=143.
// All bases stay outside this strip. Light, tire stains and cracks sit
// underneath the engine's prop shadows and actors.
'use strict'
module.exports=function uprising17(){
 const plates=[]
 let a,seed=237
 const rng=n=>{seed=(seed*48271)%2147483647;return seed%n}
 function start(c){a=Buffer.alloc(38400,c);plates.push(a)}
 function p(x,y,c){if(x>=0&&x<240&&y>=0&&y<160)a[240*y+x]=c}
 function r(x,y,w,h,c){
  const x0=Math.max(0,x),x1=Math.min(240,x+w)
  if(x1>x0)for(let v=Math.max(y,0);v<Math.min(y+h,160);v++)a.fill(c,240*v+x0,240*v+x1)
 }
 function row(x,y,w,...inks){inks.forEach((c,j)=>r(x,y+j,w,1,c))}
 function col(x,y,h,...inks){inks.forEach((c,i)=>r(x+i,y,1,h,c))}
 function line(c,...v){
  for(let j=2;j<v.length;j+=2){
   let x=v[j-2],y=v[j-1],dx=v[j]-x,dy=v[j+1]-y,n=Math.max(Math.abs(dx),Math.abs(dy),1)
   for(let i=0;i<=n;i++)p(x+Math.round(i*dx/n),y+Math.round(i*dy/n),c)
  }
 }
 function poly(c,...v){
  let ys=v.filter((_,i)=>i%2!==0)
  for(let y=Math.min(...ys);y<Math.max(...ys);y++){
   let cross=[]
   for(let i=0,j=v.length-2;i<v.length;j=i,i+=2)if((v[i+1]>y)!==(v[j+1]>y))
    cross.push(Math.round(v[i]+(y-v[i+1])*(v[j]-v[i])/(v[j+1]-v[i+1])))
   cross.sort((u,t)=>u-t)
   for(let n=0;n<cross.length;n+=2)r(cross[n],y,cross[n+1]-cross[n],1,c)
  }
 }
 function cable(x,y,w,v,drop,c){
  for(let i=0;i<=w;i++){let t=i/w;p(x+i,Math.round(y+t*(v-y)+4*t*(1-t)*drop),c)}
 }
 function stamp(x,y,s,colors){
  s.trim().split(/\s+/).forEach((part,j)=>[...part].forEach((k,i)=>{
   if(k=='.')return
   if(!colors[k])throw Error('No colour for '+k)
   p(x+i,y+j,colors[k])
  }))
 }
 function disc(x,y,c,profile){
  profile.forEach((w,i)=>{r(x-w,y+i,2*w+1,1,c);if(i)r(x-w,y-i,2*w+1,1,c)})
 }
 function chip(x,y,hi,dark){
  r(x,y,4,1,hi);r(x+1,y+1,5,1,dark);p(x+5,y,hi)
 }
 function rock(x,y,w,h,top=69,front=65,side=64){
  const l=x+Math.floor(w/3),u=y-h
  poly(side,x-1,y-1,l,u,x+w-3,u,x+w,y-2,x+w-1,y+1,x+1,y+1)
  poly(front,x,y-1,l,u+1,x+w-3,u+2,x+w-4,y)
  poly(top,x+1,y-2,l,u,x+w-3,u,x+w-5,u+2,l,u+2)
  r(x,y,w,1,56)
 }
 function heap(x,y,w,h,lit){
  for(let i=0;i<3;i++){
   for(let k=0;k<w-5;k+=5+rng(5)){
    let reach=1-Math.abs(k-w/2)/(w/2)
    let peak=y-Math.max(0,Math.floor((h-i*3)*reach))
    rock(x+k,peak,6+rng(8),3+rng(4),lit&&i===0?70:i===1?68:67,i===0?66:65,i===2?64:56)
   }
  }
  for(let i=0;i<w/4;i++)chip(x+rng(w),y+1+rng(3),lit?69:67,64)
 }
 function cracks(x,y,light,dark){
  line(light,x,y+1,x+8,y+2,x+11,y+4,x+19,y+4,x+22,y+7)
  line(dark,x,y,x+8,y+1,x+11,y+3,x+19,y+3,x+22,y+6,x+25,y+6)
  line(dark,x+13,y+3,x+16,y,x+19,y-1)
 }
 function streetBase(){
  // Old tram rails. Desaturation keeps their highlights below a pickup.
  r(0,61,240,99,90)
  for(let y=61;y<160;y+=14){
   for(let x=-rng(30);x<240;x+=32){
    r(x,y,31,1,89);r(x,y+1,1,13,89)
    r(x+4,y+1,12+rng(15),1,91)
    if(rng(4)===0)chip(x+10,y+9,91,89)
   }
  }
  r(0,80,240,57,90)
  for(let y=81;y<137;y+=5)for(let x=-rng(9);x<240;x+=11){
   let n=rng(8)
   if(n===0||n===2){
    r(x+1,y,8,1,89);r(x,y+1,1,2,89)
    if(n===0)r(x+1,y+1,5,1,91)
   }else if(n===1)r(x+3,y+3,6,1,89)
  }
  row(0,80,240,64,89,89,90)
  row(0,134,240,89,64,91,90)
  for(let y of [94,120])row(0,y,240,64,89,91,89,64)
  // Two rakes of afternoon sun. Reference geometry spans many ground tiles.
  for(let y=61;y<160;y++)for(let x=0;x<240;x++){
   let i=y*240+x,d=x+Math.floor((y-61)*.68),j=a[i]
   const lit=(d>68&&d<126)||(d>157&&d<263)
   if(lit&&y>65)a[i]=j===90?68:j===89?67:j===64?65:69
   else if(y<67||d<42||d>249)a[i]=j===90?89:j===89?64:j===64?56:90
  }
  for(const [x,y] of [[71,77],[149,105],[67,116],[169,140]])cracks(x,y,69,65)
  for(let i=0;i<39;i++){
   let x=rng(240),y=rng(143-69)+69
   if(x>33&&x<202&&y>83&&y<134)continue
   let warm=a[y*240+x]===68
   chip(x,y,warm?69:90,warm?67:89)
  }
 }
 function wall(x,w,base,edge){
  r(x,0,w,59,base)
  for(let j=1;j<55;j+=6){
   r(x,j,w,1,base-1)
   for(let k=0;k<w;k+=20)p(x+(k+j)%w,j-1,base-1)
  }
  for(let i=0;i<w/3;i++){
   let u=x+rng(w-5),v=rng(46);r(u,v,2+rng(5),1,base-1)
   if(i%4===2)r(u+3,v-1,2,1,base-1)
  }
  row(x,24,w,base-1,edge,base,65,64)
  r(x,51,w,7,65); row(x,51,w,edge,67,64);row(x,57,w,66,64,40,65)
 }
 function sash(x,y,kind){
  r(x-1,y-1,17,21,67);r(x,y,15,19,45)
  r(x+1,y+1,13,17,41);r(x+2,y+2,11,15,48)
  for(let i of [x+2,x+8]){
   r(i,y+3,5,4,kind===1?68:50);r(i,y+8,5,9,kind===1?45:114)
   r(i,y+8,4,6,kind===1?46:115)
   if(kind===2)poly(48,i,y+10,i+3,y+8,i+5,y+8,i+5,y+15,i+2,y+16)
   if(kind===0)line(116,i,y+13,i+3,y+10)
  }
  col(x+7,y+1,16,66);row(x+1,y+7,13,66)
  if(kind===3){
   for(let i=0;i<2;i++){line(14,x+1,y+13+i,x+14,y+8+i);line(14,x+1,y+10+i,x+12,y+16+i)}
   line(75,x+1,y+12,x+14,y+7)
  }
  row(x-2,y+18,19,71,68,65)
 }
 function car(x,y){
  // A split windscreen, peeled paint and the empty headlamp socket.
  r(x+2,y+21,49,2,64);r(x+4,y+20,44,2,40)
  stamp(x,y,`
  ...............##################....................
  ............###goooooooooooooooog##..................
  ...........#go#ddaaaaad#dgsdaaaddao#.................
  ..........#go#daaagaaad#adddkgkddkao#................
  .........#go#daadagaadk#kddkkdkddggao#...............
  .......##oo#daaddaagaak#kddddkkgdkdgao#..............
  .....##goa#ddaddddaaakk#kkddkddddgkdkao#.............
  ...##goo###############################oo########....
  ..#osooooorrrroooooooooo#oorrrrooooooooooosgooooo##..
  ..#rsrrrrrrrrooogggooooo#oorrrrrooooggooogossrrooos#.
  .#rkrkkkrrrrrrrrrrrrrrrr#rrrrrrrrosrrrrrrsrrksrrkks#.
  .#okrrkddkkrrk##kkrrroro#rrk##krrrrrrrrrrrrkssrkddk#.
  .#rrr#######rrrrrrrrrkkr#rrrrrrrrrr########rrrk######
  #gkr#kkkkkkk#rrrrrrkddkr#rrrrrrrkr#kkkkkkkk#rr#dgdg##
  #dk##kdgggdkk#rrrkkksddk#rrrrrkkk#kkdgggdkdk#r#ksks##
  .###kdgaaaadk#rkkkdddddkkdddkkkkk#kdgaaaadkk#k##ssss#
  ...#kdagdgadk#####################kdagsgagdk#..######
  ...#kdaagdadk#...................#kdagdgadk#........
  ...#kkdaaaadk#...................#kkdaaaadk#........
  ....#kkdgddk#.....................#kkdggdk#.........
  .....#######.......................#######..........`,
   {'#':112,k:113,d:114,a:89,s:67,g:91,o:75,r:98})
  r(x+43,y+8,6,1,76);r(x+2,y+9,2,2,108)
  p(x+17,y+1,68);p(x+19,y+2,116)
 }
 function street(){
  start(67);streetBase()
  wall(0,92,69,71);wall(92,71,68,70);wall(163,77,91,92)
  for(let x of [5,30,55,100,125,174,198,222])sash(x,1,x%4===2?2:x===5?1:0)
  for(let x of [5,30,55,100,174,198,222])sash(x,31,x%3===0?3:2)
  for(let x of [79,158]){
   col(x,0,58,64,67,70,69,68,65,64)
   for(let y of [19,41])row(x-1,y,9,64,67,41)
  }
  // The angled wartime repair ends against a preserved sash.
  for(let i=0;i<3;i++){r(197+5*i,17-i*2,5,1,65);r(197+5*i,16-i*2,5,1,90)}
  // A diagonal fault above the breach terminates in the old brick core.
  poly(66,96,0,138,0,131,10,148,15,144,27,161,35,163,55,99,57,103,34,114,27,109,16,116,8)
  poly(56,111,0,133,0,129,10,143,18,139,26,153,35,155,56,103,56,110,36,120,28,117,19,124,12)
  poly(112,119,1,130,0,126,11,139,19,134,24,145,32,151,39,149,59,104,59,110,45,125,29,121,21,126,12)
  for(let i=0;i<4;i++){
   let xx=115+i%2*5,yy=16+3*i
   row(xx,yy,6,74,57)
   row(145+i%2*4,yy+14,7,75,14)
  }
  line(41,111,44,146,39);line(41,117,44,147,40)
  for(let i=0;i<4;i++)line(i===0?69:43,92,22+i,124,34+i)
  for(let i=0;i<2;i++)line(26,106+i,26,120+i,49)
  line(65,136,15,156,8,166,8,169,5)
  for(let i=0;i<8;i++)r(109+rng(28),44+rng(10),2+rng(4),3,98)
  heap(88,57,62,12,true);heap(147,57,31,7,false)
  // Enamel house number above the shop and a hanging tram stop plate.
  r(18,28,15,10,40);r(19,29,13,8,17)
  stamp(21,30,`.W..WWWWW WW......W .W.....W. .W....W.. .W...W... WWW..W...`,{W:8})
  col(183,0,58,40,114,116,49,40)
  r(180,51,10,8,64);row(179,50,12,113,115,113)
  r(173,20,18,16,40);r(174,21,16,14,58)
  stamp(175,22,`..WWWWWWWWWW.. .W..........W. W..WWWWWWWW..W W.....WW.....W W.....WW.....W W.....WW.....W W.....WW.....W W.....WW.....W W.....WW.....W .W..........W. ..WWWWWWWWWW..`,{W:94})
  cable(-8,2,196,10,9,40);cable(184,10,78,-5,4,48);cable(-4,13,188,8,6,64)
  // A torn diagonal over the stairwell and the exposed steel rods.
  line(64,108,51,132,42,151,37);line(66,105,52,129,45,148,40)
  line(114,141,34,136,47,131,49)
  line(113,140,34,136,45,132,48)
  line(115,127,17,129,23,134,25,136,31)
  line(89,120,46,124,36,132,31,140,31)
  row(122,26,4,100,74);row(126,6,6,65,56);row(138,29,5,99,74)
  heap(105,57,22,4,true)
  car(23,39)
  // Soot across the body, chrome remaining on the leading edge.
  row(27,47,12,65,64);row(30,48,11,56,64);r(26,50,7,2,113)
  line(114,39,48,42,46,45,46);r(44,47,6,1,65)
  line(40,120,17,108,9,102,9,98,5);line(66,109,10,106,15,100,16)
  line(64,138,14,145,11,148,13,153,9);line(64,137,22,145,24,150,20)
  row(55,48,9,14,74);r(55,50,7,2,98);r(63,50,5,2,64)
  row(43,43,4,113,114)
  // A bent tram sign casts its shadow on the sunlit curb.
  for(let j=0;j<3;j++)line(66,181+j,64,173+j,77)
  line(66,160,77,173,77,177,72,165,72,160,77)
  for(let j=0;j<3;j++)line(67,162,76-j,172,76-j)
  r(0,145,240,15,65);row(0,144,240,69,66,64)
  for(let x=0;x<240;x+=28)col(x,144,4,64,67)
  heap(3,157,52,9,false);heap(149,158,27,9,true)
  r(67,147,46,15,64);row(68,148,44,89,90,65)
  for(let i=70;i<111;i+=4)col(i,151,7,56,64,89)
  for(let i=0;i<4;i++)line(i===0?68:i<2?64:66,204,154+i,240,147+i)
 }
 function sky(gold=false){
  const c=gold?[4,67,44,6,78,111,79]:[114,115,116,117,118,94,71]
  for(let i=0;i<c.length;i++)r(0,i*6,240,6,c[i])
  // Layers of tinted winter cloud, brighter below the smoke.
  for(let [x,y,w] of [[-4,9,42],[40,18,32],[79,11,49],[165,8,47],[203,21,44]]){
   const tint=gold?44:116,shade=gold?67:115
   poly(tint,x,y,x+9,y-1,x+15,y-3,x+25,y-4,x+w-9,y-2,x+w+9,y,x+w/2|0,y+1,x+7,y+1)
   r(x+10,y-2,13,1,shade)
   r(x+w-12,y+1,25,1,gold?78:117)
  }
  const sun=gold?65:144
  disc(sun,27,79,[13,13,13,13,12,12,12,11,10,9,8,7,5,3])
  disc(sun,27,47,[11,11,11,11,10,10,9,9,8,6,5,3])
  r(sun-20,24,18,1,94);r(sun+7,28,24,1,71)
  let x=-9
  const far=gold?67:116,near=gold?65:115
  while(x<240){
   let w=8+rng(15),y=21+rng(12)
   r(x,y,w,36,far);r(x+1,y-2,w-3,2,far)
   if(rng(3)===0)r(x+5,y-6,3,9,far)
   for(let u=x+1;u<x+w-2;u+=4)if(rng(3)===1)r(u,y+3,2,3,gold?44:117)
   x+=w
  }
  x=-6
  while(x<240){
   let w=12+rng(19),y=32+rng(8)
   r(x,y,w,31,near);r(x,y-1,w,1,near)
   poly(near,x,y,x+6,y-5,x+w-4,y-5,x+w,y)
   if(rng(3)===0)r(x+5,y-9,3,8,near)
   for(let u=x+2;u<x+w-3;u+=5)for(let v=y+2;v<49;v+=6)r(u,v,2,3,rng(5)===0?69:gold?64:114)
   x+=w
  }
  // The occupied tower cuts straight across the perspective of the old town.
  poly(114,89,47,93,0,115,0,119,47)
  poly(49,98,42,100,0,106,0,106,42)
  col(98,0,25,113,17,114);col(108,0,38,49,50,51)
  r(111,12,2,27,113);col(94,6,36,115,114)
  for(let y of [6,17,28]){r(90,y,8,2,114);p(97,y,85)}
  poly(48,88,39,90,16,92,22,92,39)
  line(115,115,7,120,42)
 }
 function dome(x,y,n){
  // Eastern copper cupola, capped by the broken lantern.
  r(x-9,y-4,20,12,114)
  for(let i=0;i<9;i++){
   let w=[2,4,6,7,8,9,9,10,10][i]
   r(x-w,y-12+i,2*w+1,1,49);r(x-w+1,y-12+i,w-1,1,51)
   p(x-(w>>1),y-12+i,52);p(x+(w>>1),y-12+i,50)
  }
  col(x-2,y-15,4,113,51,49,52,113)
  r(x-1,y-17,3,2,40);r(x,y-20,1,4,112)
  row(x-11,y-4,23,n,49)
  for(let i=-8;i<=8;i+=4){col(x+i,y-2,6,67,n,114,49);r(x+i+2,y-1,2,4,49)}
  row(x-12,y+4,25,114,n,114)
 }
 function grille(x,y,w){
  r(x,y,w,1,113);r(x,y+1,w,1,115);r(x,y+12,w,1,114)
  for(let i=x;i<x+w;i+=5){
   if((i-x)%20===0){col(i,y-1,20,113,115,114);row(i-1,y-2,5,114,113)}
   else r(i,y+1,1,17,114)
  }
 }
 function blower(x,y){
  r(x+2,y+17,37,3,64);r(x,y,36,18,113)
  r(x+1,y+1,33,15,115)
  row(x-1,y-1,38,113,117,116,114)
  r(x+3,y+4,22,11,48)
  for(let j=y+5;j<y+15;j+=2)row(x+4,j,20,115,114)
  col(x+26,y+4,12,114,116)
  r(x+29,y+5,4,3,91);r(x+29,y+11,4,1,114)
  p(x+30,y+6,69);p(x+31,y+6,69)
  row(x+1,y+16,34,114,113)
 }
 function roof(){
  start(116);sky()
  dome(38,32,69);dome(196,28,70)
  // Sloping slate, three tall glazed windows and a lit dormer.
  poly(113,-9,49,0,37,69,37,78,49)
  for(let x=0;x<73;x+=6)line(114,x,38,x+4,48)
  r(4,38,62,1,115);r(8,36,46,1,114)
  for(let x of [8,29,48]){
   r(x,39,10,9,64);r(x+1,40,8,7,113)
   r(x+2,41,6,6,x===29?45:115);col(x+5,40,7,114)
   poly(48,x-2,40,x+4,35,x+7,35,x+13,40)
   r(x,40,10,1,116)
  }
  // Old wind vane with three copper spoons, flutter of birds in its wake.
  line(113,63,38,63,22);line(113,58,24,67,24)
  r(57,23,3,2,114);r(66,24,3,2,114);p(57,23,117)
  line(113,63,22,63,19,60,19);r(61,18,3,2,114)
  for(let [x,y] of [[116,11],[125,8],[130,13]]){
   line(114,x,y,x+2,y+1,x+4,y-1,x+6,y-1);p(x+1,y,114)
  }
  grille(61,37,94)
  r(0,51,240,14,64);row(0,51,240,113,69,68,67,113,89)
  for(let x=6;x<240;x+=27){col(x,52,4,65,68);r(x+1,52,1,1,70)}
  // Access shack with slatted shutters and a small water tank.
  r(160,28,81,31,114);r(166,30,74,28,115)
  row(157,24,87,48,90,116,114,113,49)
  r(169,35,22,21,48);r(170,36,20,20,114)
  for(let j=36;j<=53;j+=3)row(171,j,18,115,49,113)
  r(197,30,41,29,67);r(197,31,42,4,65)
  r(201,32,30,26,64);r(202,33,28,25,113)
  for(let y=35;y<57;y+=3)row(203,y,26,90,89,64)
  col(231,30,28,113,115,114,113)
  for(let v of [34,54])r(230,v,6,2,113)
  r(198,58,38,3,64)
  r(212,9,3,16,113);r(229,9,3,16,113)
  r(206,7,30,13,113);r(207,7,28,12,114)
  poly(113,205,8,213,4,229,4,237,8)
  col(208,8,12,115,116,116,115)
  row(206,10,30,113,115);row(206,16,30,113,115)
  // Aerial cable runs glint on the high side of the cloud.
  for(let j=0;j<2;j++)cable(-12,1+7*j,209,10+3*j,11+j*2,j?64:113)
  col(195,3,22,48,115)
  line(113,185,12,206,12);line(114,188,8,202,8);r(195,4,2,1,111)
  col(17,14,40,113,115);row(7,19,23,49,114);r(20,16,5,1,113)
  blower(4,41)
  // Luminous work lamp, fixed to the far face of the vent housing.
  r(185,25,11,7,113);r(186,26,9,5,49)
  row(187,27,7,61,47,111);p(193,29,109)
  col(160,29,28,113,116,115,114);row(159,43,6,113,115,49)
  r(209,48,13,6,49);r(210,49,11,4,114);r(214,50,4,1,115)
  r(197,18,1,6,114);r(198,20,4,1,113)
  // Tar paper seams in the walking plane, folded flashing in the foreground.
  r(0,62,240,82,89)
  for(let k=0;k<46;k++){
   let x=(k*379)%231,y=(k*k*27)%75+64
   r(x,y,4+(k%4),1,90)
   if(k%5===0)r(x+3,y+1,8,1,90)
  }
  for(let y=68;y<144;y+=25){
   row(0,y,240,64,90)
   for(let x=4;x<240;x+=27){r(x,y+1,4,1,89);r(x+2,y,3,1,89)}
  }
  for(let [x,y,w] of [[12,67,43],[174,92,33],[41,117,61],[225,67,22]]){
   row(x,y-5,w,64,64,64,64,64,65,65,65,65,65)
   row(x+1,y-4,w-2,89,89,89,89,89,89,89,89)
   for(let i=x+2;i<x+w-2;i+=8){p(i,y-4,90);p(i,y+3,90)}
  }
  for(let y=63;y<=143;y++)for(let x=0;x<240;x++){
   let h=x+Math.floor((y-62)*.85),i=x+y*240
   if(h>=83&&h<190&&y>=67||h>268&&y>=73){
    a[i]=a[i]===89?90:a[i]===90?91:89
   }else if(y<68||h<36||h>202&&h<253)a[i]=a[i]===89?64:a[i]===90?89:56
  }
  // Long shadows of the railing and aerial mast.
  for(let i=65;i<159;i+=5)line(89,i,64,i-11,77)
  line(89,66,66,154,66);line(89,56,76,145,76)
  line(64,188,66,164,94);line(64,174,84,188,84)
  cracks(29,97,90,64);cracks(144,124,90,64)
  row(0,144,240,64,113,115,116,115,49,113)
  r(0,151,240,9,114)
  for(let x=0;x<240;x+=28){col(x,145,15,113,115);r(x+5,153,6,4,48)}
  for(let x of [7,145,170]){
   r(x,146,14,14,113);col(x+1,146,14,114,115,116,115,115,114,114,89,49,49,49,113)
   row(x-2,147,18,113,116,115,114,113)
   for(let j=0;j<4;j++)row(x+2,153+j*2,9,49)
  }
 }
 function stalker(){
  // Rear foot lands behind the shattered wall. Two bent outriggers frame
  // the lens. Keep the central negative shapes open between the ankles.
  poly(114,164,18,175,17,198,12,202,13,204,18,211,56,209,56,200,25,197,18,177,23)
  poly(113,174,19,197,13,201,15,203,19,196,17,179,22)
  line(65,203,23,210,52)
  // The nearer legs splay outward then turn in at the claws.
  poly(112,163,21,158,24,143,15,137,12,134,16,120,42,114,58,110,57,113,43,127,14,132,8,138,6,145,10,157,15)
  poly(41,158,17,152,17,137,10,132,13,123,28,127,15,133,9,138,7)
  line(44,125,19,131,10,136,7,141,8,155,15)
  poly(112,175,18,190,16,208,7,214,6,218,8,220,15,230,41,234,56,231,57,225,44,214,18,211,14,204,16,189,24,177,25)
  poly(41,183,19,210,7,215,7,217,10,222,25,214,12,209,12,189,21)
  line(68,191,16,211,7,215,7,218,12)
  for(let [x,y] of [[135,11],[213,11],[200,15]]){
   disc(x,y,113,[4,4,3,2])
   disc(x,y,112,[3,3,2,1]);disc(x-1,y-1,65,[2,1]);p(x-2,y-2,68)
  }
  line(113,117,36,113,45,112,51);line(68,125,19,118,36,116,46);line(67,221,22,228,39,230,49)
  // Dorsal unit, belly cables, hooked front plate and the long weapon.
  line(112,172,19,176,30,173,37,164,40,159,35)
  line(114,167,20,166,33,170,37)
  line(112,164,27,163,36,158,41,155,40,153,36)
  col(152,29,12,113,48);line(113,152,35,143,37,132,37)
  line(112,151,36,144,38,131,38);row(130,36,6,48,112,112,113)
  stamp(146,8,`
     .............########...........
     ..........###hhgggggg###........
     ........##hWgggggaaaddkk##......
     ......##hggoooogaaaddddkkk#.....
     .....#hggoooogaaaaddddkkkkk#....
     ....#hgoooogaaaaaddddkkkkkkd#...
     ...#hgoooogaaaaadddkk#kkkddgk#..
     ..#hgoooggadddddkk###kkdaa#dk#..
     ..#ggogggadddkk###ggdkkad##kk#..
     .#googgaddkk###kgadkk#kk#kddk#..
     .#aggaddkk##kdSkgkk##kk#kgdkk#..
     #aaaddkk##kaadkk###kkdkkadkk##..
     #ddddd##kadkkk##kk#kddkdk##k#...
     #ddkk#gkdk###k##kkdkkdk##kk#....
     #kk##ggdkk#kk#kgkdddk##kaa#.....
     .###gdddkkk##kdddk###k#dd#......
     ..#dkkk###kkddkk##kg#k###.......
     ..#kk###kkdddkk#kdgkk#..........
     ...##kkkddkk#kkddkk##...........
     ....##ddkk#kkddkk##.............
     ......####kkk####...............
     ..........###...................`,{'#':112,k:113,d:41,g:67,a:65,h:45,W:71,o:43,S:84})
  // A cool Fresnel fringe, a dark socket, the off-centre white point.
  disc(152,21,112,[5,5,5,4,3,2]);disc(152,21,49,[4,4,4,3,2])
  disc(152,21,17,[4,4,3,2]);disc(151,21,39,[3,3,2,1])
  disc(151,21,38,[3,3,2]);disc(151,21,37,[2,2,1])
  disc(151,20,119,[1,1]);p(149,22,85);p(153,23,39)
  r(140,21,6,1,85);r(157,21,4,1,38);p(137,21,86)
  line(112,161,25,166,31,170,32,175,30)
  for(let x of [177,182]){line(112,x,22,x-1,31,x-5,34);p(x-2,31,50)}
 }
 function colonnade(){
  // Shell damage exposes the pink undercoat and breaks the return
  // moulding. The gold pediment edge survives in the western bay.
  r(0,17,107,37,65);row(0,18,106,67,64,56,64,64)
  poly(41,-6,19,44,2,57,2,110,19)
  poly(69,-6,18,44,3,57,3,109,18)
  poly(66,12,17,47,6,54,6,90,17)
  line(71,0,17,45,3,56,3,103,17)
  line(43,13,16,49,5,55,5,91,16)
  for(let x=18;x<88;x+=4)r(x,16,2,2,68)
  disc(50,13,68,[5,5,4,4,3,2]);disc(50,13,65,[4,4,3,2]);disc(50,13,67,[3,3,2,1])
  line(71,47,13,50,10,53,13)
  row(0,18,108,71,69,65,43,68,64)
  for(let i=1;i<108;i+=5)r(i,21,2,2,69)
  for(let x=0;x<91;x+=20){
   r(x+8,27,11,23,56);r(x+9,29,9,21,113)
   for(let k of [x+9,x+14]){r(k,29,4,19,114);r(k,31,3,5,115)}
   row(x+8,37,11,56,64)
   if(x===40){r(x+8,28,13,21,112);r(x+8,27,13,1,67);r(x+18,30,1,9,114)}
  }
  for(let x of [0,20,40,60,80,100]){
   col(x,27,20,65,70,69,68,70,68,67,65)
   row(x-1,24,10,45,69,67,65,43);row(x,44,8,71,68,65);row(x-2,47,12,69,67,64)
   for(let u of [x-1,x+8]){r(u,25,2,2,70);p(u,26,43)}
  }
  // Hanging scarlet banner and a diagonal rent across two bays.
  r(10,20,7,21,97);r(10,20,6,19,58);col(12,22,15,59,58,107)
  r(9,19,9,2,74);r(11,33,4,1,75);r(12,39,2,2,65)
  poly(66,85,11,96,15,99,19,110,19,111,52,78,52,91,44,86,38,91,32,82,30,90,20)
  poly(56,94,16,99,19,110,19,109,53,86,49,97,39,92,35,94,29,88,27,93,22)
  poly(112,104,20,111,19,108,54,92,49,103,41,96,32,101,30,94,28)
  for(let [x,y] of [[87,29],[93,32],[94,21],[89,25],[92,36],[98,40]])row(x,y,5,75,99)
  line(64,69,8,75,16,81,16,84,21,82,25)
  row(0,50,105,71,68,65,69,67,65,68,66,64,65,64)
  for(let i=0;i<101;i+=15)r(i,51+i%3,1,2,66)
  heap(73,58,43,9,true)
 }
 function square(drop){
  start(65);sky(true);colonnade()
  // Behind the plaza, bare trees and a broken balustrade.
  for(let x of [116,200]){
   col(x,31,25,64,41,56)
   line(41,x,44,x-5,39,x-9,31,x-9,27)
   line(41,x-6,37,x-12,35,x-13,31)
   line(41,x+1,41,x+7,34,x+8,24)
   line(41,x+6,35,x+11,30,x+15,24)
   line(41,x,34,x-4,24,x-3,20)
   line(41,x,33,x+3,29,x+4,18)
   p(x+1,30,41)
  }
  // The articulated hull buckles behind the rail. Redraw the folding
  // supports and leave the far skyline intact when the dust clears.
  if(drop===0)stalker()
  else if(drop<4){
   const under=a
   a=Buffer.alloc(38400)
   stalker()
   const parts=a
   a=under
   const k=drop, l=135-5*k,h=9+7*k
   line(112,110,57,l-4,h,l+1,h-2,155,19+k*8)
   line(113,111,57,l-1,h+3,157,22+k*8)
   line(67,113,53,l-1,h+1,l+2,h+1)
   line(112,229,55,212+4*k,h,211+4*k,h-1,174,22+8*k)
   line(41,228,55,211+4*k,h+1,175,23+8*k)
   for(let j=4;j<=41;j++)for(let i=128;i<192;i++){
    const c=parts[i+240*j]
    if(c&&((j>=21&&i<183)||(i>145&&i<178)))p(i-3*k,j+8*k,c)
   }
   for(let i=0;i<14;i++){
    let x=146+i*23%43,y=40+k*3-(i*7)%21
    disc(x,y,i%2?113:67,[2,2,1]);p(x,y-1,61)
   }
  }
  r(109,53,131,11,64)
  for(let x=110;x<240;x+=8)col(x,48,8,65,67,66,64)
  row(109,47,131,69,67,64);row(109,54,131,68,65,64,65)
  for(let x of [114,162,218]){r(x,46,9,11,65);r(x,46,5,11,67);row(x-1,44,11,70,68,64)}
  heap(174,59,35,5,false)
  // Granite paving. A cracked inlaid roundel and the shadow of
  // the columns stop short of the brightest part of the path.
  r(0,61,240,84,68)
  for(let i=0;i<6;i++){
   let y=61+i*15
   r(0,y,240,1,67)
   for(let x=i%2===0?-14:0;x<240;x+=32){
    r(x,y,1,15,67);r(x+2,y+1,27,1,69)
    if(rng(5)===0)chip(x+9,y+9,69,67)
   }
  }
  for(let y=61;y<145;y++)for(let x=0;x<240;x++){
   let u=x-135,v=y-103,d=Math.floor(Math.sqrt(u*u+v*v*2)),i=x+y*240,k=a[i]
   if(d===42||d===47||d>=20&&d<22)k=66
   if(d===41||d===46||d===19)k=69
   if(d>=43&&d<46&&(Math.abs(v)<5||Math.abs(u)<6))k=66
   if(d<14&&(Math.abs(u)*2+Math.abs(v)<6||Math.abs(u)+Math.abs(v)*3<8))k=67
   let h=x+Math.floor((y-61)*.8)
   if(y<65||h<47||h<95&&y<86||h<129&&y<73||h>242)k=[64,89,90,91][k-66]
   else if(h<=164&&h%21<6&&y<93)k=[65,66,67,68][k-66]
   a[i]=k
  }
  for(let [x,y] of [[71,133],[105,118],[157,80],[186,113]])cracks(x,y,69,65)
  for(let [x,y] of [[17,98],[198,78],[125,141],[141,76],[45,84]])chip(x,y,68,66)
  r(0,144,240,16,65);row(0,144,240,69,67,64,66)
  heap(10,158,49,6,false);heap(158,158,71,9,true)
  for(let i=0;i<5;i++)line(i===0?68:i===4?56:65,79,148+i,117,154+i)
  line(56,112,157,139,150,163,154)
  line(64,110,156,127,147,141,148)
  for(let x of [82,88,105])p(x,151,41)
 }
 street();roof();let stableSeed=seed;for(let k=0;k<5;k++){seed=stableSeed;square(k)}
 const film=Buffer.concat(plates)
 if(film.length!==7*240*160||film.some(c=>c===0||c>127))throw Error('Uprising plate layout or palette')
 return film
}
