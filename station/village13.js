// Ravenholm, from the street to the belfry. All three strips meet the
// player's feet at y=91..146. Foreground silhouettes stop below that line.
// Keep the loose blade, barricade, breaker and live wire on the prop layer.
;(()=>{
 let key=9347
 const pick=n=>(key=key*16807%2147483647)%n
 const rows=(x,y,u,...colors)=>colors.forEach((c,i)=>r(x,y+i,u,1,c))
 const cols=(x,y,v,...colors)=>colors.forEach((c,i)=>r(x+i,y,1,v,c))
 const pen=(c,...xy)=>{for(let i=2;i<xy.length;i+=2)l(xy[i-2],xy[i-1],xy[i],xy[i+1],c)}
 const night=112
 const sky=(moon=0)=>{
  start(480,160,81)
  for(let [y,c] of [[11,82],[27,83],[38,115],[50,90],[64,5]])r(0,y,w,89-y,c)
  // Clouds of smoke. Light from the far bank comes up underneath.
  for(let i=0;i<26;i++){
   let y=5+pick(39),x=pick(500)-20,u=14+pick(46),c=y<22?81:82
   r(x,y,u,2,c);r(x+8,y-2,u>>1,2,c);r(x-9,y+1,8,1,c)
   r(x+12,y+2,u,1,y<20?82:83)
  }
  if(moon){
   for(let [d,c] of [[18,83],[14,116],[11,117],[10,118]])o(moon,21,d,d,c)
   r(moon-13,26,29,1,116);r(moon+9,25,27,1,83);r(moon-17,28,16,1,83)
  }
  for(let x=-14;x<480;){
   let u=8+pick(12),y=42+pick(15),c=pick(2)?82:27
   r(x,y,u,80-y,c);r(x+2,y-3,2,3,c)
   if(pick(2))for(let j=0;j<5;j++)r(x+j,y-j,u-2*j,1,c)
   if(!pick(4))r(x+u-3,y-11,2,11,c)
   for(let k=x+2;k<x+u-2;k+=4)r(k,y+2,2,3,pick(8)?81:44)
   x+=u
  }
  for(let x=-13;x<480;){
   let u=14+pick(18),y=54+pick(14)
   r(x,y,u,88-y,81);r(x+2,y-5,4,5,81)
   for(let j=0;j<8;j++)r(x+j,y-j,u-j*2,1,81)
   for(let k=x+3;k<x+u-3;k+=5)r(k,y+5,3,5,pick(12)?113:75)
   x+=u
  }
  r(0,75,w,12,night)
 }
 function birds(...flock){
  for(let [x,y,d] of flock){r(x,y,d,1,80);r(x+d,y+1,2,1,80);r(x+d+2,y,d,1,80)}
 }
 function twig(x,y,flip=1){
  // Split trunks and taper each branch by hand to a single pixel.
  for(let i=0;i<9;i++){
   const u=x+i*flip
   pen(night,u,y,u-3*flip,y-18,u-3*flip,y-27,u+flip,y-39)
  }
  const path=(count,...xy)=>{
   for(let u=0;u<count;u++)pen(night,...xy.map((d,i)=>i%2?y-d:x+flip*(d+u)))
  }
  path(4,4,35,2,48,-1,55,-1,71)
  path(2,2,47,6,53,10,65,14,69)
  path(2,0,26,-7,39,-19,46,-21,52)
  path(2,-5,37,-7,48,-12,54)
  path(2,1,23,11,34,18,38,22,46)
  path(1,-1,58,-10,64,-13,69)
  path(1,0,54,4,66,1,76)
  path(1,10,63,10,72,15,80)
  path(1,-11,55,-15,56,-17,61)
  path(1,-15,44,-20,44,-27,48)
  path(1,13,35,13,41,10,46)
  path(1,20,42,27,46,29,50)
  path(1,2,20,6,22,10,28)
  path(1,-1,68,-4,76,-11,81)
  path(1,-2,16,-4,29,-4,38)
  path(1,11,70,9,77)
  path(1,29,50,32,53)
  path(1,-13,69,-13,75)
  path(1,22,46,22,54)
  path(1,3,1,-1,14,-1,23,2,31)
  pen(81,x,y,x-3*flip,y-18,x-3*flip,y-26)
 }
 function cross(x,y,c){
  r(x,y,1,9,c);r(x-2,y+3,5,1,c)
 }
 function spire(x,y){
  cross(x,y,80)
  for(let j=0;j<20;j++){let d=1+(j>>2)+(j>16?j-16:0);r(x-d,y+8+j,2*d+1,1,80)}
  r(x-6,y+28,13,31,81);r(x-4,y+31,3,7,44);r(x+1,y+31,3,7,45)
  rows(x-7,y+39,15,80,27,80);r(x+4,y+28,3,31,80)
 }
 function chimney(x,y){
  cols(x,y,25,night,65,56,56,56,41,40,40,night)
  rows(x-2,y-1,13,night,89,41,night)
  r(x,y-4,4,4,night);r(x-1,y-4,6,1,night)
 }
 function gable(x,y,u,d){
  let half=u>>1,peak=x+half
  for(let j=0;j<=half;j++){
   let z=y+Math.floor((half-j)*d/half)
   for(let i of [x+j,x+u-j]){
    r(i,z,1,y+d-z+1,3);r(i,z+4,1,4,41)
    rows(i,z,1,night,89,81,80,night)
   }
  }
  return peak
 }
 // A rub of brick showing through lime wash, clustered around a corner.
 function flake(x,y,span,flip=false){
  for(let j=0;j<span;j++){
   let n=1+pick(2)+Math.min(j,span-j),u=7*n+pick(3)
   let xx=flip?x-u:x,z=y+j*4
   r(xx,z,u,4,40)
   for(let i=(j&1)*3;i<u-3;i+=8){
    r(xx+i,z+1,Math.min(u-i,7),3,pick(3)?105:41)
    if(!pick(3))r(xx+i,z+1,3,1,57)
   }
   r(flip?xx-3:xx+u,z+1,3,1,41)
  }
 }
 function window(x,y,hot=0,bars=0){
  q(x-2,y-3,20,25,41);q(x-2,y-4,20,24,65)
  q(x-1,y-3,18,23,night);r(x,y,16,21,night)
  r(x+1,y,14,18,hot?100:113);r(x+2,y-1,12,2,hot?75:113)
  r(x+1,y+2,13,15,hot?61:114);r(x+1,y+8,13,9,hot?62:81)
  if(hot){
   r(x+2,y+12,10,5,111);r(x+1,y+13,4,4,62);r(x+10,y+14,4,3,61)
   l(x+1,y,x+2,y+7,74);l(x+14,y,x+13,y+10,74)
  }else{
   r(x+2,y+2,4,1,50);r(x+11,y+6,2,5,113);r(x+9,y+12,4,1,113)
  }
  r(x+7,y-1,2,20,hot?97:night);r(x,y+5,16,2,hot?97:night)
  rows(x-2,y+18,20,hot?44:89,56,night);r(x,y+21,15,2,41)
  if(bars)for(let j=0;j<2;j++){
   let n=y+8+j*6
   for(let i=0;i<4;i++)l(x-1,n+i,x+17,n+i+(j?2:-3),[40,43,65,40][i])
   p(x+1,n+1,40);p(x+14,n+(j?3:-1),40)
  }
 }
 function hearth(x,y){
  // The soup room is the one unlocked door. A steamed transom, warm
  // patch of light on the cobbles and swinging pot sign lead the eye in.
  q(x-4,y-4,30,37,105)
  q(x-3,y-3,28,36,43)
  q(x-2,y-2,26,35,44)
  q(x-1,y-1,24,32,97)
  r(x+1,y,20,29,74)
  r(x+2,y+1,16,25,75)
  b(x+2,y+1,18,8,62,97);r(x+4,y+2,14,3,111)
  for(let dx of [8,13])r(x+dx,y+2,1,6,97)
  for(let dx of [3,11]){
   b(x+dx,y+10,8,14,100,97);r(x+dx+1,y+11,6,1,76)
   r(x+dx+6,y+12,1,10,74)
  }
  r(x+1,y+9,1,18,61)
  r(x+15,y+18,5,3,97);r(x+16,y+18,3,2,61);p(x+16,y+18,63)
  rows(x,y+27,22,97,61,97)
  rows(x-3,y+30,28,44,43,72)
  for(let j=0;j<27;j++){
   let k=j>>2
   r(x-k,y+33+j,22+2*k,1,j<15?65:64)
   if(j<20)r(x+2-k,y+33+j,18+2*k,1,j<11?43:65)
   if(j%6===3)r(x+2-k,y+33+j,12+2*k,1,j<11?65:64)
   if(j%5===1)r(x+12-k,y+33+j,5,1,j<11?44:43)
  }
  // Worn welcome mat. Its dark red stripes recur at the kitchen exit.
  rows(x-1,y+34,24,72,106,109,106,106,109,106,40)
  for(let i=0;i<4;i++){
   p(x-2,y+34+2*i,57);p(x+23,y+34+2*i,57)
  }
  r(x+22,y,16,2,40);r(x+23,y,14,1,43)
  r(x+27,y+1,1,4,40);r(x+35,y+1,1,4,40)
  q(x+24,y+4,15,14,40);q(x+25,y+5,13,12,43);q(x+26,y+6,11,10,104)
  stamp(x+26,y+7,`
   ....y..y...
   ...y..y....
   ....y..y...
   ...........
   .yyyyyyyyy.
   ..ygggggy..
   ...ygggy...
   ....yyy....`,{y:62,g:100})
 }
 function pipe(x,y,v){
  cols(x,y,v,night,114,115,113,night)
  for(let z=y+7;z<y+v-3;z+=27)rows(x-1,z,7,night,89,night)
 }
 function door(x,y){
  q(x-3,y-3,27,36,41);q(x-2,y-4,26,35,65)
  q(x,y-2,22,34,night);r(x+2,y,18,28,104)
  r(x+2,y,18,6,49);r(x+10,y,2,6,night);r(x+2,y+6,18,2,night)
  b(x+3,y+9,8,14,41);b(x+11,y+9,8,14,41)
  r(x+4,y+10,5,1,64);r(x+12,y+10,5,1,64)
  r(x+16,y+19,4,2,night);r(x+17,y+19,2,1,76)
  rows(x-3,y+28,28,night,89,41,night)
 }
 function slates(x,y,u,d,c=81){
  r(x,y,u,d,c);r(x,y,u,1,night)
  for(let z=y+3;z<y+d;z+=4){
   r(x,z,u,1,80)
   for(let i=x+pick(5);i<x+u-5;i+=7)if(pick(3))r(i,z-1,4,1,pick(4)?114:27)
  }
  rows(x-2,y+d-1,u+4,night,89,113,night)
 }
 function plaster(x,y,u,c){
  r(x,y,u,85-y,40);r(x+1,y,u-3,83-y,c)
  r(x+1,y,u-2,4,41);r(x+u-7,y,5,82-y,41)
  rows(x,y+26,u,41,65,40,41)
  rows(x,79,u,41,88,88,80,night,night)
  for(let i=0;i<20;i++)r(x+pick(u-5),y+pick(72-y)+4,pick(5)+1,1,41)
 }
 function stone(x,y,u){
  r(x,y,u,85-y,80)
  for(let j=y;j<82;j+=6){
   for(let i=x;i<x+u;i+=13){
    r(i,j,12,5,pick(2)?41:88);r(i,j,7,1,64)
   }
  }
  rows(x-1,y-2,u+2,89,41,night)
 }
 function foliage(x,y,size,fg=false){
  for(let i=0;i<size;i++){
   let xx=x+pick(17),d=2+pick(7),u=pick(9)-4
   l(xx,y,xx+u,y-d,night);p(xx+u,y-d,fg?81:50)
   if(i%3===0){r(xx,y-1,5,2,night);r(xx+1,y-2,2,1,fg?81:114)}
  }
 }
 function lamp(x,z){
  // Cut the fog into two planes of light below the hood. Preserve the
  // masonry courses and silhouette of the bent branches behind it.
  const outer={80:88,81:3,48:64,49:64,50:89,114:89,27:89,88:56,113:64,3:64,64:65}
  const inner={80:56,81:64,48:56,49:65,50:66,114:65,27:65,88:65,113:64,3:65,64:66}
  for(let j=z-5;j<86;j++){
   let gap=j-z,spread=gap<2?6+gap:gap<11?9:6+Math.floor((gap-10)/2)
   for(let i=x-spread;i<=x+spread&&i<w;i++){
    let k=i+j*w,table=Math.abs(i-x)<spread*0.54?inner:outer
    a[k]=table[a[k]]??a[k]
   }
  }
  for(let [u,v] of [[-6,12],[8,16],[-11,31],[10,34],[-5,32],[3,18]])p(x+u,z+v,67)
  cols(x-1,z+5,84-z-5,night,114,night)
  q(x-2,75,5,10,night);r(x-2,76,5,1,89)
  stamp(x-5,z-3,`
  .....k.....
  ....kkk....
  ..kkkkkkk..
  .kaaaaaaak.
  kkkkkkkkkkk
  .ksyyyyysk.
  .kywwwwwyk.
  .kywwwwwyk.
  .kywwwwwyk.
  ..kywwwyk..
  ..kyyyyyk..
  ...kkkkk...
  ....aka....`,{k:night,s:75,y:62,a:43,w:63})
 }
 function street(mill){
  // Broad worn flagstones, broken seams, room to read moving silhouettes.
  r(0,85,w,75,mill?50:89)
  let dark=mill?114:27,mid=mill?50:89,tint=mill?51:65
  for(let j=0;j<7;j++){
   let y=85+j*10
   for(let x=-pick(30);x<480;x+=mill?46:26){
    let u=mill?46:26
    if(pick(3))r(x,y,pick(u-4)+4,1,dark)
    if(!pick(4))r(x+1,y+1,pick(8)+3,1,tint)
    if(pick(2)){r(x,y+1,1,4+pick(6),dark);p(x-1,y+1,dark)}
   }
  }
  for(let [x,u] of [[-10,82],[142,50],[204,110],[367,53],[449,79]]){
   for(let k=0;k<12;k++){
    let xx=x+(k>>1)
    r(xx,85+k,u,1,dark)
    if(k%4===0)r(xx+8+pick(u),85+k,10,1,mid)
   }
  }
  rows(0,85,480,113,81,dark,dark)
  for(let i=0;i<62;i++){
   let x=pick(474),y=91+pick(55)
   r(x,y,pick(4)+1,1,dark);p(x+5,y-1,dark)
  }
  // Slate gutter in the foreground. The bundled leaves catch rim light.
  rows(0,148,w,81,114,115,114,81,night);r(0,154,w,6,night)
  for(let x=12;x<480;x+=25){r(x,149,1,4,81);p(x+1,150,81)}
  for(let x of [0,17,86,171,284,303,422,458])foliage(x,156,19,true)
  for(let x of [13,97,121,225,272,298,413,452]){
   for(let j=0;j<6;j++){
    let xx=x+pick(19),y=(x&1)?90+pick(9):141+pick(7)
    r(xx,y,3,1,41);p(xx+1,y-1,pick(2)?43:57)
   }
  }
 }
 function glow(x,y,u){
  // Fragment reflected light into ripples. Avoid a concentric halo
  // that could be misread as a target marker for the gravity gun.
  for(let j=0;j<20;j++){
   let n=[8,13,11,12,15,22,25,22,24,28,24,22,26,21,19,14,18,14,12,6][j]
   let d=x-n+pick(7),z=y+j-11
   r(d,z,2*n-pick(6),1,64)
   if(j<17)r(d+(n>>2),z,n+pick(6),1,65)
   if(j<14)r(x-pick(8),z,pick(14)+5,1,43)
   if(j%5===0)r(d-3,z,11,1,65)
  }
  for(let j=0;j<16;j++){
   let z=y+pick(11)-4,i=x+pick(u)-Math.floor(u/2)
   r(i,z,1+pick(6),1,pick(4)?65:44)
  }
  rows(x-5,y,9,44,65,44);r(x-2,y+4,5,1,6)
 }
 function lane(){
  sky()
  spire(225,3)
  birds([186,11,2],[194,15,1],[239,10,2],[201,13,2])
  street(false);glow(256,101,21);glow(456,102,16)
  // Two houses, two lit windows. The cat waits for the door to open.
  plaster(-7,23,92,64);flake(-5,48,7);flake(77,33,4,true)
  chimney(58,1);gable(-11,-9,98,31)
  window(7,28);window(30,28,1);window(53,28)
  window(58,56,0,1);hearth(21,52)
  stamp(32,36,`
   #...#....
   ##.##....
   #####....
   #y#y#....
   .###...#.
   .####..#.
   .####..#.
   .######..`,{'#':80,y:62})
  pipe(78,25,58)
  plaster(285,17,83,89);flake(361,42,9,true);flake(287,61,4)
  slates(284,-3,85,19)
  for(let x of [294,318,342])window(x,23,x===342)
  window(294,54,0,1);door(320,53);pipe(358,18,66)
  plaster(375,23,115,64);flake(379,36,9);flake(472,60,5,true)
  gable(372,-12,117,34)
  for(let x of [399,424,449])window(x,29,x===399)
  window(400,57,0,1);door(424,53);window(456,56)
  pipe(381,25,59)
  // A mill with a high sawtooth gable, pine mark, and stacked firewood.
  r(83,37,96,48,night);r(84,39,94,43,88)
  for(let i=85;i<176;i+=5)cols(i,40,42,41,64,41,41,80)
  gable(80,9,101,31)
  stamp(126,18,`
    ....k....
    ...kak...
    ..kaakk..
    .kaaaakk.
    ...kak...
    ..kaakk..
    .kaaabkk.
    kaaaabbbk
    ...kbk...
    ...kbk...`,{k:80,a:44,b:43})
  rows(87,43,86,night,89,night)
  r(100,46,48,36,80)
  for(let j=0;j<2;j++){
   let x=102+j*23
   r(x,47,21,34,41)
   for(let k=1;k<20;k+=5)r(x+k,48,1,30,104)
   rows(x,48,21,65,64,40);rows(x,74,21,65,64,40)
   for(let i=0;i<4;i++)l(x,51+i,x+20,70+i,[40,65,64,40][i])
   b(x+4,54,13,7,113,night);r(x+10,54,1,7,night)
  }
  window(154,49,1,1)
  stone(177,71,110)
  for(let x=181;x<285;x+=6){r(x,59,1,11,night);r(x-1,60,3,2,night);p(x,58,night)}
  r(179,64,108,1,night)
  for(let x of [177,274])stone(x,56,13)
  for(let x of [87,151]){
   let count=x===87?3:4
   for(let j=0;j<3;j++){
    for(let k=0;k<count-j;k++){
     let xx=x+j*3+k*6,y=81-j*5
     o(xx,y,3,3,night);o(xx,y,2,2,43);o(xx,y,1,1,72);r(xx-1,y-2,3,1,65)
    }
   }
  }
  cable(64,10,183,16,17,night);cable(62,7,181,14,11,night)
  r(181,8,2,51,night);r(178,13,8,2,night);r(180,10,4,2,night)
  cable(283,9,384,22,9,night);cable(383,22,479,3,10,night)
  twig(204,85,-1);lamp(255,40);lamp(456,42)
  // Clusters of cobbles stand proud where the road has worn thin.
  for(let [x,y] of [[0,117],[103,137],[186,121],[251,136],[327,96],[394,122]]){
   for(let j=0;j<3;j++){
    let u=[2,4,3][j]
    for(let i=0;i<u;i++){
     let xx=x+i*9+(j===1?0:5),z=y+j*4
     r(xx,z,8,3,27);r(xx+1,z,6,2,89);r(xx+1,z,2+pick(4),1,65)
    }
   }
  }
  for(let x of [3,62,157,179,190,214,247,269,334,384,460])foliage(x,86,15)
  // Thin standing water picks up the two window grids. Leave the road
  // open between them so the edges of rolling objects remain legible.
  for(let x of [162,349,408]){
   for(let j=0;j<17;j++){
    let u=(j<8?j+2:16-j),left=x-u+((j*7)%5)
    r(left,90+j,2*u+3,1,64)
    if(j<12&&j!==5&&j!==6){
     r(left+1,90+j,u,1,j%4?43:44)
     r(left+u+3,90+j,Math.max(1,u-1),1,j%3?65:44)
    }
   }
  }
  for(let [x,y] of [[96,115],[180,114],[209,98],[370,134],[427,119]]){
   for(let i=0;i<3;i++){
    let u=x+i*5,v=y+i%2*2
    r(u,v,4,1,41);p(u+1,v-1,i?57:65);p(u+2,v-1,43);p(u+3,v-2,65)
   }
  }
  emit('kkLane13')
 }
 function stack(x,y,cap){
  r(x,y,12,66-y,80)
  cols(x+1,y+3,59-y,81,27,27,27,81,81,81,81,80,80)
  for(let j=1;j<3;j++)rows(x,y+j*13,12,80,27,81)
  rows(x-1,y,14,80,27,80,80);p(x+1,y,cap)
 }
 function brace(x,y,v){
  for(let j=y;j<v-10;j+=12){
   l(x,j,x+10,j+12,night);l(x+10,j,x,j+12,night)
   r(x,j,11,1,night);r(x+4,j+5,3,3,night)
  }
  for(let i of [x-1,x+10])cols(i,y,v-y,night,114,night)
  rows(x-4,y-2,20,night,114,night)
  for(let i of [-3,1,9,13])q(x+i,y-6,3,5,night)
 }
 // Arc made of three lengths of step, later repeated in the bell openings.
 function arch(x,y,w,h,c){
  r(x,y+6,w,h-6,c);r(x+1,y+4,w-2,3,c)
  r(x+2,y+3,w-4,1,c);r(x+3,y+2,w-6,1,c)
  r(x+4,y+1,w-8,1,c);r(x+6,y,w-12,1,c)
 }
 function bricks(x,y,u,v){
  r(x,y,u,v,88)
  for(let i=0;i<v-3;i+=4){
   let k=(i%8)?-4:0
   for(;k<u;k+=9){
    let xx=Math.max(k,0),d=Math.min(u,k+8)-xx
    r(x+xx,y+i,d,3,[41,41,41,104,56][pick(5)])
    if(!pick(7))r(x+xx,y+i,Math.min(4,d),1,64)
   }
  }
 }
 function factoryWindow(x,y,hot){
  arch(x-2,y-2,23,39,64)
  arch(x-1,y-1,22,39,80)
  arch(x,y,19,36,night)
  arch(x+2,y+2,15,31,hot?43:49)
  for(let k=0;k<5;k++)for(let j=0;j<3;j++){
   let xx=x+3+j*5,yy=y+7+k*5
   r(xx,yy,4,4,hot?[76,75,44,43,44][k]:pick(3)?50:114)
   if(pick(5)===0){
    r(xx,yy,4,3,81)
    if(pick(2)){r(xx,yy+1,2,3,night);p(xx+2,yy+3,night)}
   }
  }
  r(x+7,y+3,1,31,night);r(x+12,y+3,1,31,night)
  for(let i=y+6;i<y+34;i+=5)r(x+1,i,17,1,night)
  rows(x-2,y+35,23,89,3,night)
 }
 function pump(x,y){
  // Cold riveted pressure tank and the disappearing return elbow.
  let hi=[night,114,50,51,51,51,50,50,50,114,113,night]
  rows(x+43,y+7,49,...hi)
  cols(x+83,y+16,67-y,...hi)
  for(let i=0;i<8;i++)l(x+83+i,y+7+i,x+94-i,y+18-i,hi[i])
  q(x,y,60,86-y,night);q(x+1,y+2,58,80-y,113)
  for(let [dx,u,c] of [[3,52,114],[6,42,50],[12,14,51],[17,3,52],[28,3,49],[46,2,49]]){
   r(x+dx,y+4,u,78-y,c)
  }
  for(let yy of [y+2,y+20,y+39,77]){
   rows(x-1,yy,62,night,115,114,113,night)
   for(let dx=3;dx<60;dx+=8){
    p(x+dx,yy+2,113);p(x+dx-1,yy+1,116)
   }
  }
  for(let xx of [x+38,x+48])cols(xx,y-5,87-y,night,89,night)
  for(let yy=y-3;yy<80;yy+=5)rows(x+39,yy,11,114,night)
  stamp(x+7,y+26,`
   ......kkk......
   .....kyyyk.....
   .....kykyk.....
   ....kykkyyk....
   ....kykkyyk....
   ...kykyyykyk...
   ...kykkkykyk...
   ..kykkkykzkyk..
   ..kykkykkzkyk..
   .kyyyyyyyyyyyk.
   kkkkkkkkkkkkkkk`,{k:80,y:46,z:40})
 }
 function brokenMain(x,y){
  const coil=[night,113,114,50,51,52,51,50,50,50,50,114,114,113,113,night]
  rows(x,y,67,...coil)
  // A snapped fluted joint. Ends are stepped, and the next pipe length
  // sits lower, revealing its lip and gap.
  for(let j=0;j<16;j++){
   let u=[1,3,4,3,1,4,7,5,3,1,4,2,3,6,3,1][j]
   r(x+67,y+j,u,1,coil[j]);p(x+67+u,y+j,j<7?115:night)
  }
  rows(x+91,y+3,32,...coil)
  o(x+91,y+10,4,8,night);o(x+91,y+10,3,7,51);o(x+90,y+10,2,6,night)
  for(let i of [x+17,x+56,x+99]){
   let yy=i>x+90?y+1:y-2
   cols(i,yy,20,night,51,115,50,113,night)
   r(i,yy,6,1,night);r(i,yy+19,6,1,night)
   for(let j of [4,12]){r(i+2,yy+j,2,2,night);p(i+2,yy+j,116)}
  }
  r(x+69,y+16,1,3,84);p(x+69,y+19,51)
 }
 function court(){
  sky()
  stack(147,10,59);stack(230,-6,59);stack(360,26,43);stack(346,18,43)
  birds([109,13,2],[120,10,1],[128,16,1],[291,11,1])
  street(true)
  for(let [x,u] of [[17,56],[204,38],[322,43],[397,39]]){
   for(let i=0;i<43;i++){
    let xx=x+Math.floor(i*.7),n=u-(i>>1)
    r(xx,88+i,n,1,114)
    if(i%4===0)r(xx+pick(n),88+i,8,1,50)
   }
  }
  // Cool reflections under the broken pipe.
  for(let [x,y,u] of [[38,93,45],[62,97,35],[73,95,16],[39,105,35],[45,104,30],[43,101,43],[105,108,20]]){
   r(x,y,u,2,114);r(x+3,y+2,u-8,1,114);r(x+8,y,7,1,51);r(x-2,y+1,5,1,51)
  }
  for(let x of [12,117,234,312,436]){
   b(x,138,20,6,113,114)
   for(let i=2;i<19;i+=3)r(x+i,139,1,4,50)
   r(x,144,20,1,51)
  }
  // The arched mill windows have different missing panes. A single
  // remaining furnace lights the bay nearest the pressure line.
  bricks(-5,13,130,72)
  slates(-3,0,131,12)
  for(let x of [5,34,63,92])factoryWindow(x,22,x===34)
  for(let x of [-4,27,85,114]){
   r(x,15,6,70,80);r(x+1,15,3,67,64)
   rows(x-1,19,8,65,64,40)
  }
  rows(0,58,124,89,56,40)
  brokenMain(-5,63)
  stone(120,54,129)
  brace(195,8,85);brace(333,19,84)
  for(let x of [195,333]){
   let y=x===195?8:19
   cable(x-2,y-4,x+138,y+7,16,night)
   cable(x+10,y-3,x+148,y+4,10,night)
  }
  cable(83,1,195,4,21,night);cable(90,-4,205,4,26,night)
  // Brushes and a glazed relay panel sit behind the active breaker.
  cols(128,9,74,night,115,114,night)
  rows(131,23,40,night,115,114,night)
  cols(169,23,35,night,115,114,night)
  b(125,39,23,27,114,night);b(128,42,17,9,81,night)
  for(let x of [130,135,140]){r(x,44,3,4,50);r(x,44,3,1,51)}
  for(let y=54;y<64;y+=3)rows(130,y,13,113,115)
  pump(230,17)
  for(let x of [347,361,375,389,403]){
   r(x,58,13,26,81);r(x,59,2,25,113);r(x+6,60,1,20,114)
  }
  rows(345,56,65,114,113,night)
  bricks(404,20,81,65);slates(403,5,82,14)
  b(421,36,51,48,80,night);b(423,38,47,46,113,night)
  for(let i=40;i<83;i+=5)rows(425,i,43,114,50,114,114,113)
  for(let i of [429,441,453])b(i,45,10,7,81,night)
  pipe(408,23,62);pipe(474,23,62)
  lamp(311,42);glow(311,103,20)
  // Reflection under the missing piece of main. The exposed flange
  // still faces the source, with a cold break in the lit pavement.
  for(let j=0;j<19;j++){
   let n=[6,8,10,8,10,12,13,17,17,16,20,21,18,12,14,8,11,7,3][j]
   r(70-n,87+j,n*2,1,49)
   if(j%3!==2)r(66-n,87+j,n+5,1,51)
   if(j%5===1)r(60+(j%7),87+j,8,1,115)
  }
  for(let y of [85,87,90])p(68,y,116)
  for(let x of [0,12,82,117,153,221,232,278,320,391,407,465])foliage(x,86,15)
  emit('kkFence13')
 }
 function cupola(x,y){
  // Onion-shaped metal dome on a lit drum.
  cross(x,y,night)
  for(let j=0;j<17;j++){
   let n=[1,1,2,3,5,8,11,13,15,16,17,17,17,17,16,16,15][j]
   let z=y+7+j

   r(x-n,z,2*n+1,1,night)
   r(x-n+1,z,2*n-2,1,81)
   r(x-n+1,z,Math.floor(n*1.15),1,49)
   r(x-n+1,z,Math.floor(n*.5),1,50)
   if(n>4){
    p(x-Math.floor(n*.6),z,115);p(x+Math.floor(n*.5),z,80)
    p(x,z,80);p(x+1,z,114)
   }
  }
  let u=17
  rows(x-u,y+23,2*u+1,night,65,43,80,night)
 }
 function lancet(x,y,wide,bell=false){
  let width=wide?29:17,hh=wide?35:25
  arch(x-2,y-2,width+4,hh+2,44);arch(x-1,y-1,width+2,hh+1,40)
  arch(x,y,width,hh,97);arch(x+2,y+2,width-4,hh-2,75)
  arch(x+3,y+3,width-6,hh-3,61)
  for(let i=0;i<(wide?7:4);i++){
   let yy=y+hh-6-i*2
   r(x+3+i,yy,width-6-i*2,y+hh-yy,62)
  }
  if(bell){
   // Bronze bell in silhouette. Three thin horizontal steps roll the lip.
   stamp(x+2,y+2,`
    .....kkk.....
    .....kkk.....
    .....kkk.....
    ...kkkkkkk...
    ...ksannnk...
    ..ksannnnnk..
    ..ksannnnnk..
    ..ksnnnnnnk..
    ..kannnnnnk..
    ..kannnnnnk..
    .knaaaaaaank.
    knnnnnnnnnnnk
    kssssaaaaannk
    kkkkkkkkkkkkk
    .....kkk.....
    .....kkk.....
    .....kak.....
    ......k......`,{k:40,s:44,a:43,n:41})
  }else if(!wide){
   r(x+8,y+3,1,hh-3,97);r(x+2,y+10,width-4,1,97)
   for(let u=0;u<width-8;u+=4){
    r(x+3+u,y+3+pick(3),1,hh-7,100)
   }
  }
  rows(x-1,y+hh,width+2,44,72,40)
 }
 function buttress(x,y,h){
  cols(x,y,h,40,43,44,43,43,105,40)
  rows(x-1,y-1,9,40,44,65,40)
  rows(x-1,y+h-4,9,40,44,43,40)
  for(let yy=y+7;yy<y+h-4;yy+=8){
   r(x+1,yy,5,1,42);r(x+2,yy+1,3,1,43)
  }
 }
 function church(){
  // Side chapel behind the gallery. Arch heights answer those of the mill,
  // but every opening here is lit.
  bricks(157,43,156,40)
  slates(155,33,159,11)
  for(let x of [163,187,291])lancet(x,50,false)
  for(let x of [155,181,286,310])buttress(x,45,35)
  // North drum and two light wells under the eaves.
  bricks(248,22,42,63);cupola(269,0)
  for(let x of [248,283])buttress(x,27,34)
  lancet(261,30,false,true)
  rows(247,61,44,40,44,43,40,40)
  for(let x of [253,264,275]){
   q(x,68,9,12,40);r(x+2,69,5,10,81)
  }
  // A broad fanlight behind the priest separates the head from the sky.
  bricks(198,18,53,69)
  for(let j=0;j<14;j++){
   let dx=j*2
   r(224-dx,j+5,dx*2+1,1,105)
   r(223-dx,j+4,4,1,night);r(221+dx,j+4,4,1,night)
   if(j>1){r(224-dx,j+5,2,1,43);r(223+dx,j+5,2,1,65)}
  }
  cross(224,0,night)
  r(220,12,9,4,40);r(222,11,5,6,40)
  r(221,13,7,2,61);r(223,12,3,4,62)
  for(let x of [198,244])buttress(x,20,34)
  lancet(210,19,true)
  // Iron scrolls and two worn stone brackets, explicitly open in the
  // middle. Grigori's feet land on the top course at (224,55).
  for(let x of [195,241]){
   for(let j=0;j<=12;j+=3){
    r(x+j,45,1,10,night)
    p(x+j,45,44)
   }
   rows(x-1,46,15,night,65);r(x-1,52,15,1,night)
   for(let j of [0,11]){
    r(x+j-1,43,3,12,night);r(x+j,44,1,10,65)
    q(x+j-2,42,5,5,night);r(x+j-1,43,3,2,43)
   }
  }
  rows(193,54,63,43,44,65,42,40,97,40)
  r(205,54,38,1,102);r(212,54,24,1,111);r(207,55,34,1,78)
  for(let x of [199,242]){
   for(let j=0;j<12;j++)r(x+(j>>2),61+j,10-(j>>1),1,40)
   for(let j=0;j<10;j++)r(x+(j>>2)+1,61+j,5-(j>>1),1,41)
   rows(x-2,61,14,105,41,80)
  }
  arch(212,65,25,22,80);r(214,72,21,10,88)
  for(let j=0;j<5;j++)r(216+4*j,70,1,11,80)
 }
 function rooftops(){
  sky(143)
  birds([100,14,2],[111,20,2],[121,16,1],[135,21,1],[152,17,2],[162,14,1],[174,13,2],
        [366,27,2],[376,31,1],[389,26,2],[394,31,1])
  // Narrow slices of the roofs on the far side of the open street.
  for(let [x,y,u] of [[-8,29,64],[45,45,45],[109,56,58],[321,49,64],[389,38,55],[445,26,43]]){
   r(x,y,u,84-y,88);r(x+u-9,y,9,84-y,80)
   chimney(x+8,y-13);slates(x-1,y-2,u+2,10)
   for(let xx=x+5;xx<x+u-15;xx+=12){
    b(xx,y+11,8,13,pick(6)?114:43,night)
    r(xx+3,y+11,1,13,night);r(xx,y+15,8,1,night)
    r(xx-1,y+24,10,1,81)
   }
  }
  for(let [x,y] of [[26,14],[85,31],[333,34],[442,20]]){
   r(x,y,1,33,night);l(x-7,y,x+9,y+3,night)
   for(let j=-5;j<=7;j+=4)l(x+j,y-2+(j+8>>2),x+j-1,y+3+(j+8>>2),night)
   l(x,y+12,x+4,y+18,night)
  }
  cable(0,8,85,35,10,night);cable(26,18,112,55,8,night)
  cable(312,43,443,25,13,night);cable(333,43,443,31,14,night)
  cable(342,60,487,3,11,night)
  church()
  twig(67,82);twig(430,83,-1)
  // Deep eaves behind the clear walking surface. Keep the gutter distinct
  // from the row the player stands on.
  rows(0,79,480,80,80,night,night,night,night,night,114,115,81,80)
  for(let x of [5,74,118,310,380,454]){
   r(x,68,5,12,night);r(x-1,67,7,2,night)
   r(x+1,69,1,8,81)
   if(x<121)cable(x+2,70,x+59,81,5,night)
  }
  r(0,90,w,59,64)
  for(let j=0;j<7;j++){
   let y=90+j*9
   r(0,y,w,1,41)
   for(let x=(j%2)*7-14;x<480;x+=14){
    r(x,y,1,9,41)
    r(x+1,y+1,2,7,65)
    r(x+1,y+1,11,1,65)
    if(pick(4)===0)r(x+2,y+3,3,1,65)
    if(pick(5)===0)r(x+8,y+7,4,1,41)
   }
  }
  // Valley flashings. Slate in moonlight has a blue cast, under the
  // church it picks up the warm bronze of the open bell arch.
  for(let y=90;y<149;y++){
   let d=Math.floor((y-90)*.45)
   for(let x=0;x<480;x++){
    let k=x+y*480
    let warm=x>=177-d&&x<270-d
    let deep=(x>35+d&&x<69+d)||(x>314-d&&x<382-d)||x<6+d||x>425+d
    let table=warm?{41:56,64:65,65:43}:deep?{41:81,64:3,65:27}:{41:3,64:89,65:65}
    a[k]=table[a[k]]??a[k]
   }
  }
  for(let x of [15,157,280,414]){
   cols(x,90,59,81,114,115,114,81)
   for(let y of [94,141])rows(x-1,y,7,80,115,114,80)
  }
  rows(0,148,w,80,115,114,81,80,night,night,night,night,night,night,night)
  for(let x=-2;x<480;x+=31)cols(x,152,8,night,114,81,81,80)
  for(let x of [23,107,138,241,337,378,451]){
   rows(x,147,6,80,115,114,81,80)
   cols(x+1,149,6,80,115,114,80)
  }
  // Broken slates on the eaves, with a few colder chips on their lip.
  for(let [x,y] of [[44,99],[128,126],[215,99],[261,135],[355,108],[410,117],[439,135]]){
   let c=x>170&&x<270?56:81
   l(x,y,x+5,y+5,c);l(x+5,y+5,x+9,y+5,c)
   l(x+5,y+5,x+4,y+8,c);r(x+6,y+6,5,1,65)
   p(x+3,y+4,90)
  }
  emit('kkRoofs13')
 }
 lane()
 court()
 rooftops()
})()
