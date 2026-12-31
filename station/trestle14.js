// Highway 17. The shore, the maintenance walk, and finally the rails.
// Keep y92..145 traversable apart from the raised drawbridge. Magnet,
// switch and train are rendered by the scene over the background strips.
;(()=>{
 let key=817
 const pick=n=>(key=key*16807%2147483647)%n
 const rows=(x,y,u,...cs)=>cs.forEach((c,i)=>r(x,y+i,u,1,c))
 const cols=(x,y,v,...cs)=>cs.forEach((c,i)=>r(x+i,y,1,v,c))
 const pen=(c,...pts)=>{for(let i=2;i<pts.length;i+=2)l(pts[i-2],pts[i-1],pts[i],pts[i+1],c)}
 const bolt=(x,y,c=90,d=40)=>{p(x,y,c);p(x,y+1,d)}
 function gull(x,y,c,d=2){
  r(x,y,d,1,c);r(x+d,y+1,2,1,c);r(x+d+2,y-1,d,1,c);p(x+d+2,y,c)
 }
 function sky(u,sun){
  start(u,160,sun?82:84)
  const bands=sun?[[8,90],[15,68],[22,110],[29,78],[37,103],[44,79]]:[[13,85],[27,86],[39,55],[47,94]]
  for(let [y,c] of bands)r(0,y,w,54-y,c)
  for(let i=0;i<30;i++){
   const x=pick(w+50)-40,y=pick(36)+1,n=8+pick(38),c=sun?(y<15?89:109):(y<12?85:86)
   r(x,y,n,2,c);r(x+3,y-1,n>>1,1,c);r(x-7,y+1,5,1,c)
   r(x+7,y+2,n-6,1,sun?(y<15?110:111):94)
  }
  if(sun){
   for(let [v,c] of [[15,111],[12,79],[10,47],[9,63]])o(sun,39,v,v,c)
   r(sun-27,39,19,1,111);r(sun-24,40,14,1,79)
   r(sun+2,43,22,1,79);r(sun-20,46,29,1,111)
  }
  // Sea stacks, ragged cliffs and pockets of haze.
  for(let x=-30;x<w;){
   const n=20+pick(68),y=44+pick(8)
   for(let k=0;k<n;k++){
    const top=y+Math.max(0,3-(k>>1),5-((n-k)>>2))+pick(2)
    r(x+k,top,1,54-top,sun?44:53)
   }
   x+=n+pick(50)
  }
  r(0,53,w,37,sun?83:84);rows(0,53,w,sun?68:53,sun?90:85)
  for(let i=0;i<w;i++){
   const x=pick(w),y=55+pick(33)
   r(x,y,2+pick(16),1,sun?[90,82,115,90][pick(4)]:[52,85,51][pick(3)])
  }
  if(sun)for(let y=53;y<86;y++){
   const v=8+pick(13)+(y-53>>1)
   r(sun-v,y,v+pick(20),1,[110,78,111,44][pick(4)])
   r(sun-10+pick(15),y,2+pick(10),1,pick(4)?79:63)
   r(sun+v,y,2+pick(9),1,110);r(sun-v-8,y,3+pick(9),1,78)
  }
 }
 function trawler(x,y,c,deck){
  for(let i=0;i<5;i++)r(x+i,y+i,31-3*i,1,c)
  r(x+3,y-4,10,4,c);r(x+5,y-3,3,2,deck);r(x+9,y-3,2,2,deck)
  r(x+7,y-10,1,6,c);r(x+17,y-17,1,18,c);r(x+14,y-13,7,1,c)
  l(x+17,y-15,x+29,y-1,c);l(x+7,y-9,x+17,y-16,c)
  p(x+17,y-18,60);r(x+1,y+5,25,1,50);r(x+4,y+7,16,1,51)
 }
 function fence(x,y,u,c=88,lip=67){
  for(let i=0;i<u;i+=19){
   r(x+i,y,2,12,c);r(x+i,y,1,11,lip)
  }
  rows(x,y,u,lip,c);r(x,y+6,u,1,c)
 }
 function container(x,y,u,t){
  b(x,y,u,19,t[1],40);rows(x+1,y+1,u-2,t[3],t[2])
  for(let j=x+3;j<x+u-10;j+=4)cols(j,y+3,13,t[0],t[2])
  rows(x+1,y+16,u-2,t[0],t[2]);r(x+u-10,y+2,9,16,t[0])
  for(let j of [x+u-8,x+u-4])cols(j,y+3,14,40,90)
  r(x+u-18,y+5,6,4,93);r(x+u-17,y+6,4,1,89);p(x+u-17,y+7,89)
  r(x+2,y+18,u+4,2,64)
 }
 function warehouse(x,y){
  // Old slipway. Two stepped gables, a broken skylight, chipped lettering.
  for(let [i,j,u,v] of [[x+29,y-15,117,67],[x,y,92,52]]){
   b(i,j+12,u,v-12,70,64)
   for(let k=i+3;k<i+u-2;k+=5)cols(k,j+12,v-13,69,71)
   const mid=i+(u>>1)
   for(let k=0;k<14;k++){
    const dx=Math.round((13-k)*u/26)
    r(i+dx,j+k,u-2*dx,1,k===13?68:70)
   }
   for(let k=0;k<4;k++)pen([44,64,64,68][k],i-2,j+12+k,mid,j-2+k,i+u+1,j+12+k)
   b(mid-6,j+6,13,7,89,68);rows(mid-5,j+8,11,67,89,67)
   if(i!==x){
    b(i+57,j+20,55,18,89,65)
    for(let z=i+59;z<i+111;z+=6){
     r(z,j+22,5,13,50);r(z,j+23,4,7,pick(3)?52:49)
     p(z+3,j+24,85);r(z,j+28,5,1,89)
    }
    r(i+59,j+34,52,1,44);r(i+62,j+41,46,25,67)
   }else{
    b(i+13,j+25,65,27,48,65);r(i+15,j+27,60,24,88)
    for(let z=i+16;z<i+73;z+=9)r(z,j+29,2,21,40)
    r(i+17,j+41,56,10,40)
    for(let t=0;t<9;t+=2)rows(i+14,j+26+t,63,91,67)
    rows(i+10,j+24,70,44,64);word(i+25,j+17,"SALVAGE",58)
    for(let s of [i+5,i+83]){cols(s,j+17,35,68,67,65);r(s-1,j+24,5,2,64)}
    r(i+3,j+49,9,2,66);r(i+79,j+47,12,4,65)
   }
  }
 }
 function crane(){
  // Four splayed legs, caged ladder and turntable.
  for(let i of [114,159]){
   cols(i,59,26,40,73,75,73,41,40);b(i-4,81,14,5,65)
   rows(i-3,82,12,68,66,65)
  }
  for(let i=0;i<3;i++)pen([40,74,72][i],119,62+i,158,81+i,158,62+i,119,81+i)
  for(let j=59;j<84;j+=3)rows(139,j,13,68,40)
  for(let i of [138,151])cols(i,57,28,40,61,74,40)
  b(108,54,62,8,73);rows(109,55,60,61,75,74,98)
  for(let i=111;i<168;i+=9)bolt(i,56,62)
  b(115,50,46,5,64);rows(116,51,44,40,64,41)
  // Load lines and the main lattice jib, last pulley at (310,24).
  pen(41,98,34,126,3,309,21);pen(73,105,35,126,7,279,22)
  l(125,7,155,34,40);l(127,8,157,35,74)
  for(let i=0;i<4;i++)pen([40,76,74,40][i],106+i,33,124+i,4,144+i,32)
  o(126,5,5,5,40);o(126,5,4,4,75);o(126,5,2,2,40);p(125,4,62)
  const top=x=>18+Math.round((310-x)*.06),bottom=x=>24+Math.round((310-x)*.15)
  for(let x=154;x<305;x+=16){
   const mid=x+8,end=Math.min(308,x+16)
   for(let i=0;i<3;i++)pen([40,75,73][i],x,top(x)+1+i,mid,bottom(mid)-3+i,end,top(end)+1+i)
   l(x,top(x),x,bottom(x)-1,41);l(x+1,top(x),x+1,bottom(x)-1,74)
  }
  for(let x=154;x<=309;x++){
   rows(x,top(x),1,40,62,75,73);rows(x,bottom(x)-2,1,40,76,74,40)
   if(x%16===10)bolt(x,top(x)+1,46)
  }
  o(310,22,5,5,40);o(310,22,4,4,75);o(310,22,2,2,40);bolt(309,20,62)
  // Stubby counterweight, ribbed machinery housing, blue sloping cab.
  q(89,31,77,21,40);r(90,33,72,16,74);rows(92,32,69,76,61,75)
  b(94,36,19,12,73,72);for(let j=37;j<47;j+=2)rows(95,j,17,74,72)
  rows(91,49,74,73,40)
  q(85,37,11,14,40);rows(86,39,9,67,66,66,65,65,64,64,64,64,41)
  b(117,36,15,12,75,73);r(119,37,10,1,61);bolt(128,41,40)
  for(let i=0;i<3;i++)l(119+i,43,124+i,38,76)
  b(135,24,29,26,75);rows(134,23,32,40,62,76,73)
  b(137,27,25,15,49);r(138,28,23,8,51);r(138,28,23,3,53)
  pen(86,140,33,145,28,146,28,140,34);pen(84,152,35,158,29)
  cols(147,27,15,40,76,73);cols(157,27,15,40,73)
  rows(136,42,27,62,76,76,75,75,74,73)
  r(164,32,6,12,40);cols(164,33,9,74,61,73,74)
  b(138,19,6,5,60);r(140,20,2,2,62);p(140,20,63)
  r(131,16,1,14,40);r(129,16,4,1,40)
  for(let x of [102,115,130,163])cols(x,45,9,40,76)
  rows(101,44,64,61,73);rows(100,52,69,45,40)
  for(let x of [93,111,150,160])bolt(x,48,61,74)
  for(let x of [111,119,165])for(let k=0;k<3;k++)r(x-k,56+k,3,1,72)
  // A pair of work lamps just above the main ladder.
  for(let i of [133,155]){
   b(i,58,6,4,76);r(i+1,59,4,1,62);r(i+1,59,2,1,63)
  }
 }
 function pavement(y=85){
  r(0,y,w,155-y,67);rows(0,y,w,65,65,66,66)
  for(let k=y+17;k<152;k+=21){
   rows(0,k,w,66,68)
   for(let x=((k-102)/21*18)%46;x<w;x+=46){
    cols(x,k-19,19,66,68)
    if(pick(3)===0)pen(66,x,k-8,x+4,k-5,x+2,k-4,x+7,k)
   }
  }
  for(let i=0;i<293;i++){
   let x=pick(w),j=y+6+pick(60)
   r(x,j,1+pick(4),1,pick(4)?66:68)
  }
  for(let i=0;i<25;i++){
   let x=pick(w),j=y+4+pick(58)
   if(j>141)continue
   r(x,j,9,2,66);r(x-3,j+1,12,2,66);r(x+8,j+1,5,1,66)
   p(x+2,j+1,65);p(x+6,j+3,68);p(x-4,j+2,65)
  }
 }
 function bollard(x,y){
  q(x,y,14,5,40);r(x+1,y+1,12,2,65)
  b(x+3,y-5,8,7,74);cols(x+4,y-4,5,76,75,74,74,73)
  q(x+1,y-7,12,5,40);rows(x+2,y-6,10,76,75,73)
  r(x+4,y-6,3,1,62)
 }
 function mooring(x,y){
  // Old tyres keep boats clear of the concrete. The rope is pale only
  // on its upper turn, where it lies against the rubber.
  stamp(x,y,`
  ......RR......
  ....##RR##....
  ...#hhRRnn#...
  ..#hnnRRnnn#..
  .#hnn####nnn#.
  .#nn#....#nn#.
  #hn#......#nn#
  #hn#......#nn#
  #nn#......#nn#
  #nn#......#nn#
  .#nn#....#nn#.
  .#nnn####nnn#.
  ..#nnnnnnnn#..
  ...#nnnnnn#...
  ....######....`,{'#':112,h:89,n:48,R:45})
 }
 function opening(){
  // The lowered span covers x299..364. Tide marks and painted edges
  // line up with the two ends of the moving bridge.
  const x=306
  r(x,90,51,70,51)
  for(let j=0;j<70;j++){
   const n=11+Math.floor(4*Math.sin(j*.6)),t=50+(j>>4)%2
   r(x,90+j,n,1,50);r(x+51-n,90+j,n,1,t)
   if(j<8)r(x,90+j,51,1,49)
  }
  for(let i=0;i<98;i++){
   const X=x+7+pick(28),Y=99+pick(61)
   r(X,Y,2+pick(10),1,[84,51,52,50][pick(4)])
  }
  for(let i=0;i<9;i++)r(x+14+pick(16),100+pick(53),2+pick(5),1,85)
  rows(x,84,51,49,90,65,48,49,112)
  for(let X of [x+3,x+22,x+44])bolt(X,86,91,48)
  for(let X of [300,357]){
   cols(X,90,70,40,48,48,48,48,40)
   for(let j=92;j<150;j+=9)for(let k=0;k<4;k++)r(X+1+k,j+(X===300?k:3-k),1,4,k===1?61:76)
   for(let j of [90,146]){b(X-1,j,8,6,89);bolt(X+1,j+2,91);bolt(X+4,j+2,91)}
  }
 }
 function salvage(){
  sky(560,0)
  for(let x=-19;x<108;x+=40){
   rows(x,24,40,53,51,51,51)
   for(let j=0;j<13;j++){
    const dx=[19,13,10,8,7,6,5,4,4,4,3,3,3][j]
    r(x,28+j,dx,1,51);r(x+40-dx,28+j,dx,1,51)
   }
   r(x-3,41,6,14,51);r(x-3,44,2,11,53)
   for(let k=0;k<39;k+=8)r(x+k,21,1,3,51)
   r(x,21,40,1,51)
  }
  trawler(42,63,49,84);trawler(232,61,50,85)
  gull(26,9,49);gull(38,14,50,1);gull(195,23,49);gull(212,26,50,1)
  gull(328,11,49);gull(338,6,49,1)
  // Round riveted silo, and a sliver of coastal hill behind the roof.
  for(let x=398;x<w;x++){
   let y=27-Math.floor((x-398)/8)+pick(4)
   r(x,y,1,53-y,51)
   if(!pick(7))r(x,y-5,2,11,50)
  }
  for(let x of [350,369])cols(x,41,39,49,90,49)
  for(let i=0;i<2;i++)pen(49,352,43+i,369,62+i,369,43+i,352,62+i)
  b(346,24,30,23,91,49)
  for(let [x,n,c] of [[347,4,90],[351,3,91],[354,10,92],[357,3,93],[370,5,90]])r(x,25,n,21,c)
  for(let j=0;j<6;j++)r(345+j*2,24-j,32-j*4,1,j?89:48)
  rows(346,39,30,89,91);r(344,45,34,2,49);r(361,12,1,8,49);p(361,11,59)
  pavement()
  fence(0,72,560,49,91)
  warehouse(415,33)
  for(let [x,y] of [[42,34],[384,21],[535,8]]){
   cols(x,y,86-y,40,67,41);rows(x-7,y,17,40,64,40)
   for(let z=x-5;z<x+10;z+=5){b(z,y+1,4,4,79);r(z+1,y+3,2,1,63)}
   l(x-5,y+2,x+1,y+9,49);l(x+8,y+2,x+1,y+9,49)
   for(let j=0;j<3;j++)l(x+j,86,x+j+14,97,66)
   l(x+6,97,x+24,97,66);r(x+7,98,15,1,66)
  }
  cable(384,26,535,13,11,41);cable(384,28,535,14,15,41)
  cable(0,20,42,39,5,41);cable(42,39,100,43,6,41)
  container(9,66,50,[57,58,59,109]);container(184,65,54,[73,74,75,76])
  container(364,65,51,[57,58,59,109]);container(507,67,50,[49,64,90,91])
  // Winch shadow across the lip, well behind the player.
  for(let j=0;j<8;j++)r(107-j,85+j,62,1,j<5?64:66)
  crane()
  bollard(74,82);bollard(254,82);bollard(289,82)
  // Counterweighted ramp controls are interactive. A scuffed loading
  // stripe painted underfoot hints where the shipment came from.
  for(let x=262;x<356;x+=9)rows(x,91,6,45,68)
  for(let x=3;x<w;x+=22){
   rows(x,143,14,45,68)
   r(x+pick(11),143,pick(3),2,67)
  }
  rows(0,149,w,65,69,69,66,65,40,49,49,49,48,48)
  for(let i=0;i<w;i+=28){
   cols(i,150,4,65,68);r(i+4,155,5,5,40);bolt(i+6,156,89)
  }
  for(let i of [32,124,204,369,476,549])bollard(i,155)
  for(let [x,j] of [[32,124],[124,204],[369,476],[476,549]]){
   cable(x+7,152,j+7,152,11,40);cable(x+7,153,j+7,153,11,74)
  }
  for(let x of [3,89,155,262,427,510])mooring(x,149)
  opening()
  // The jaundiced reflection of the boom falls in broken slabs across
  // the apron. The raised ramp and striping keep their original edges.
  for(let u=0;u<143;u++){
   const x=u+143,y=115-Math.floor(u/11)
   for(let dy=0;dy<12;dy++){
    if(dy>1&&dy<10&&Math.abs((u%18)-9)!==dy-1)continue
    const k=x+(y+dy)*w
    if(a[k]>=66&&a[k]<=69)a[k]--
   }
  }
  for(const [x,t] of [[21,28],[186,51],[370,39],[520,33]]){
   for(let j=0;j<7;j++)for(let i=0;i<t;i++){
    const k=x+i+j+(87+j)*w
    if(a[k]>=66&&a[k]<=69)a[k]--
   }
  }
  emit('kkSalvage14')
 }
 salvage()
 function headland(x,y,dir,c){
  // Tapering needles and outcrops on the coast.
  for(let t=0;t<104;t++){
   const j=y+Math.floor(t/4)+Math.floor(t/23)*2+Math.floor(2*Math.sin(t/6)),u=x+dir*t
   if(j<53)r(u,j,1,54-j,c)
   if(!pick(6)&&j<48){
    let h=3+pick(6);r(u,j-h,1,h+3,c);r(u-1,j-h+3,3,h,c)
   }
  }
 }
 function lighthouse(x){
  for(let k=-30;k<37;k++){
   let floor=50+Math.floor(Math.abs(k)/5)-pick(3)
   r(x+k,floor,1,57-floor,89)
  }
  for(let k=0;k<17;k++){
   let rad=2+Math.floor(k/7)
   r(x-rad,34+k,rad*2+1,1,89)
   r(x-rad+1,34+k,rad,1,k>5&&k<10?108:93)
  }
  rows(x-5,33,11,89,89);b(x-3,29,7,5,62,89);r(x-2,30,3,2,63)
  rows(x-4,28,9,89,89);rows(x-2,27,5,89);p(x,26,89)
  r(x+5,45,9,6,89);r(x+7,43,6,2,89);r(x+7,47,2,2,111)
  r(x-29,57,54,1,83);r(x-7,59,17,1,90)
 }
 function diagonal(x,X,y,Y,cs){
  for(let j=0;j<cs.length;j++)l(x+j,y,X+j,Y,cs[j])
 }
 const iron=[112,49,88,48,48,88,65,112],sunIron=[48,64,89,65,45,40]
 function gusset(x,y,d){
  for(let k=0;k<9;k++){
   r(x-14+k,y+k*d,29-2*k,1,112);r(x-13+k,y+(k+1)*d,27-2*k,1,49)
  }
  for(let j of [-8,-3,3,8])bolt(x+j,y+3*d,90,48)
  bolt(x-2,y+6*d,90);bolt(x+2,y+6*d,90)
 }
 function column(x){
  for(let k=-3;k<85;k+=8){
   pen(48,x-4,k,x+5,k+8,x-4,k+16)
   pen(64,x-3,k,x+6,k+8,x-3,k+16)
  }
  cols(x-8,0,84,112,89,48,112,112)
  cols(x+5,0,84,112,89,48,112,112)
  for(let j=10;j<80;j+=22){
   rows(x-8,j,18,112,49,112)
   bolt(x-6,j+1,90,112);bolt(x+6,j+1,90,112)
  }
 }
 function troubleLight(x,y){
  cols(x-1,y,6,112,89,112);q(x-5,y+3,11,6,112)
  rows(x-3,y+5,7,67,45,61);rows(x-2,y+7,5,62,62,76)
  r(x-1,y+7,3,2,63);r(x-2,y+10,5,1,48)
 }
 function hut(x){
  // Copper rain sill, two different heights of brick, conduit coming
  // around to the live breaker. Keep the middle bay free for its sprite.
  b(x,32,97,54,41,112);r(x+1,36,95,48,57)
  for(let j=38;j<83;j+=4){
   for(let i=x+2+(j%8===2?4:0);i<x+91;i+=9){
    const c=[105,42,42,105,57,43][pick(6)]
    r(i,j,8,3,c);if(!pick(4))r(i,j,3,1,43)
   }
  }
  rows(x-3,29,103,112,89,90,64,48,112,112,41,41)
  for(let i=x;i<x+97;i+=16)bolt(i,32,68,48)
  for(let i of [x+7,x+28]){
   b(i-1,44,19,23,65,40);b(i,45,17,21,48,67)
   for(let k=0;k<2;k++)for(let t=0;t<3;t++){
    const X=i+2+k*7,Y=47+t*6
    r(X,Y,6,5,pick(3)?50:114);r(X,Y,6,2,49)
    if(!pick(3))l(X+1,Y+3,X+3,Y+1,52)
   }
   rows(i-2,66,21,67,65,40)
  }
  b(x+60,43,25,41,49,112);r(x+62,45,21,37,50)
  for(let i=x+63;i<x+83;i+=4)cols(i,46,36,49,51)
  b(x+64,48,17,11,48);r(x+65,49,15,3,50)
  for(let i=x+67;i<x+81;i+=4)cols(i,49,9,49,40)
  r(x+77,65,5,2,40);r(x+78,65,3,1,45)
  cols(x+89,35,48,40,65,90,89,40)
  for(let j of [39,58,78])rows(x+88,j,7,49,40)
  troubleLight(x+72,32)
  rows(x,82,97,89,64,48,112);rows(x+58,83,29,69,67,65)
 }
 function walk(){
  // Steel deck. Longitudinal joints and bolted end plates. Blocks of
  // brightness through the trusses point back toward the setting sun.
  r(0,83,w,68,89)
  function tint(x,y){
   let dx=x+Math.round((y-85)*(311-x)/216)
   dx=(dx+1000)%164
   return dx<20||dx>151?64:dx<42||dx>136?65:dx<108?66:65
  }
  for(let j=86;j<151;j++)for(let i=0;i<w;i++){
   let c=tint(i,j)
   if((j-85)%21===0||i%41===0)c=c===64?88:c-1
   else if((j-86)%21===0||i%41===1)c++
   p(i,j,c)
  }
  for(let j=90;j<148;j+=21)for(let i=4;i<w;i+=41){
   for(let k of [0,33]){
    bolt(i+k,j,67,64);bolt(i+k,j+12,67,64)
   }
   if(pick(2)){
    let x=i+6+pick(14),y=j+pick(12)
    r(x,y,4+pick(8),1,Math.max(64,tint(x,y)-1));r(x+4,y+1,3,1,Math.max(64,tint(x,y)-1))
   }
  }
  rows(0,82,w,112,90,49,48)
  for(let j of [87,144])for(let i=-3;i<w;i+=11){
   for(let d=0;d<3;d++)r(i-d,j+d,6,1,pick(6)?44:67)
  }
  rows(0,148,w,112,90,89,49,112,48,48,48,48,48,48,112)
  rows(0,154,w,74,45,75,74,73,40)
  for(let x=0;x<w;x+=41){
   cols(x,149,11,112,49,89,48,48,112);bolt(x+2,150,90,112)
   bolt(x+2,156,90,112)
  }
 }
 function span(){
  key=5501
  sky(720,294)
  headland(0,29,1,89);headland(564,28,-1,89);headland(632,31,1,89)
  lighthouse(213)
  trawler(387,65,48,110);trawler(65,62,49,111)
  gull(267,35,48);gull(278,31,49,1);gull(474,25,48);gull(464,31,49,1)
  gull(557,50,48);gull(102,37,49)
  // Near and far beams are offset like the two walls of a box girder.
  for(let x=-133;x<w;x+=164){
   diagonal(x-17,x+43,12,83,[49,49,89]);diagonal(x+101,x+44,12,83,[49,49,89])
   cols(x-20,8,79,49,89,49)
   cable(x-17,6,x+147,8,17,48);cable(x-17,8,x+147,9,21,89)
   diagonal(x-4,x+64,83,7,iron);diagonal(x-4,x-72,83,7,iron)
   column(x);gusset(x,78,-1)
  }
  r(0,0,w,10,112)
  for(let i=-8;i<w;i+=13){
   r(i,0,9,7,48);r(i,0,2,7,49)
  }
  rows(0,6,w,112,49,48,48,112,112,49,112)
  for(let x=31;x<w;x+=164){
   gusset(x,7,1);troubleLight(x+83,10)
  }
  // A dangling cluster of cut cables and a stranded ladder.
  for(let [x,y,d] of [[108,34,1],[113,39,-1],[505,53,1]]){
   pen(112,x,12,x,y-9,x+d*3,y-5,x+d*3,y)
   r(x+d*3-1,y,3,2,74);p(x+d*3,y+2,40)
  }
  for(let j=12;j<83;j+=6)rows(18,j,13,65,48)
  for(let i of [17,30])cols(i,10,75,112,75,73,112)
  fence(0,71,w,48,67)
  walk()
  hut(586)
  for(let i=31;i<w;i+=164){
   if(i>580&&i<685)continue
   b(i-13,77,27,9,49,112);rows(i-12,78,25,89,65,48,48)
   for(let x=i-9;x<=i+9;x+=6)bolt(x,81,90,112)
  }
  // A blue-rimmed enamel mug wired to a rivet.
  pen(40,356,60,349,62,346,68,348,73)
  pen(90,356,61,350,63,347,68,349,73)
  stamp(346,71,`
   ...#......
   .#########
   #bBBBBBBB#
   #WWWWWWw##
   .#WwWWwS##
   .#WwWWwS#W#
   .#WWwwSS#W#
   .#WwwSSS##
   ..#wwSS#..
   ..######..`,
   {'#':112,b:84,B:83,W:119,w:118,S:91})
  // Bits of lace tied to the rail. The darkest fold is the open mouth.
  cols(477,49,34,112,69,48);rows(476,49,5,48,89)
  pen(49,478,52,471,53,471,63,478,52)
  stamp(446,52,`
   ....................sssssss
   .................sssWWWWWws
   ..............sssWWwwwWWwss
   ...........sssWWwwWww.wwwss
   .........ssWWwww.wwwwwwwsss
   ......sssWWww.wssssswwWWwss
   ...sssWWwwwssssssswWWwwwsss
   .ssWWWwsssss..ssWWwwwssssss
   sWwssss....ssWWwwwssss...ss
   .ss......ssWwwwsss........s
   ........sssssss............
   .......ss..................`,
   {W:63,w:94,s:65})
  emit('kkSpan14')
 }
 span()
 function tunnel(x){
  // Cross-section of the eastern portal. Show the curve of its lintel
  // without putting anything in front of the train.
  for(let i=x-38;i<w;i++){
   const j=Math.max(0,57-Math.floor((i-x+38)*1.14)-pick(3))
   r(i,j,1,86-j,49)
   if(!pick(3)){r(i,j,1,pick(4)+2,89);r(i,j+25,1,8,48)}
  }
  for(let i=0;i<32;i++){
   const z=x-38+i,j=60-i
   r(z,j,1,86-j,89)
   r(z,j,1,6+Math.floor(i/5),65)
   r(z,76-Math.floor(i/2),1,11+Math.floor(i/2),48)
   if(i%10===3)r(z,j,1,17,49)
  }
  cols(x-23,22,64,48,65,48)
  cable(x-23,24,x+41,4,10,48);cable(x-23,25,x+41,5,15,48)
  rows(x-26,22,9,112,49)
  r(x,22,w-x,65,89)
  for(let j=24;j<86;j+=7){
   for(let i=x-8*(j%2);i<w;i+=16){
    let u=Math.max(x,i)
    r(u,j,i+15-u,6,pick(3)?66:65)
    r(u,j,i+15-u,1,67);p(u+1,j+2,68)
   }
  }
  rows(x-3,18,w-x+3,40,69,67,64,41,88);cols(x,23,62,40,67,89)
  rows(x+2,81,w-x,64,89,89,48,112)
  // Sun strikes the first edge, then falls off under the mountain.
  for(let [dx,dy,c] of [[0,0,48],[1,1,69],[2,2,65],[8,8,48],[10,10,88],[13,13,80],[18,16,112]]){
   for(let j=0;j<60-dy;j++){
    const R=38-dx,step=Math.max(0,R-j),curv=R-Math.round(Math.sqrt(R*R-step*step))
    r(x+9+dx+curv,27+dy+j,w-x,1,c)
   }
  }
  for(let [a,b,u,v] of [[10,54,17,56],[15,43,21,48],[25,34,29,40],[38,28,40,35]])l(x+a,b,x+u,v,48)
  for(let j=60;j<84;j+=8)r(x+10,j,7,1,48)
  rows(x+6,58,15,48,68,66,48);rows(x+6,81,15,48,68,66,48)
  for(let j=66;j<80;j++)r(x+11+(j>>2)%2,j,4,1,j%6<3?61:48)
  r(x+29,62,w-x,1,89);r(x+29,65,w-x,1,48)
  // Wires and the glow of the caged inspection lights are visible
  // between cars. Keep them behind the entire moving consist.
  for(let i=x+34;i<w;i+=22){
   for(let k=0;k<21;k++){
    const Y=55+k,n=k<5?5:3+(k>>1)
    for(let t=i-n;t<=i+n&&t<w;t++){
     if(a[t+Y*w]===112)p(t,Y,Math.abs(i-t)<(n>>1)?41:113)
    }
   }
   cable(i,51,i+22,51,4,114)
   rows(i-7,77,15,113,48);r(i-3,78,5,1,65)
  }
  for(let i=x+34;i<w;i+=22)troubleLight(i,55)
 }
 function roadway(){
  r(0,84,w,68,89)
  rows(0,83,w,112,90,65,48)
  for(let j=87;j<151;j++){
   const dx=Math.round((j-85)*.57)
   for(let i=0;i<w;i++){
    const v=(i+dx+129)%144
    let c=(v<29||i>=591)?89:(v<52||i>580)?65:66
    if(j>94&&j<126)c=c===66?65:64
    if(j===95||j===125)c=64
    if(j===126||j===149)c=67
    p(i,j,c)
   }
  }
  for(let t=0;t<900;t++){
   const x=pick(w),y=88+pick(61),u=1+pick(3)
   let c=a[x+y*w]
   if(c===89||c===64)c=pick(3)?64:65
   else c+=pick(2)?1:-1
   r(x,y,u,1,c)
  }
  for(let i=0;i<w;i+=11){
   const y=96+pick(2)
   let c=(i+3)%144<35||i>=583?64:65
   r(i+1,y+1,6,27,88);r(i,y,6,27,c)
   cols(i,y,27,c+1,c,c,c+1,c,c)
   for(let j of [100,116]){
    rows(i-1,j,8,88,49,49,49,88)
    bolt(i+1,j-1,90,48);bolt(i+4,j+4,90,48)
   }
  }
  for(let j of [101,117]){
   rows(0,j,w,90,91,64,88)
   for(let i=0;i<w;i+=11){
    let d=(i+6)%144
    if(d<35||i>=583)rows(i,j,11,89,90,64)
    if(i>238&&i<359)r(i,j+1,11,1,i>274&&i<319?47:45)
    if(!pick(5))r(i,j+1,3,1,90)
   }
   for(let i=23;i<w;i+=133){
    rows(i,j,12,64,90,64);bolt(i+3,j+1,91,88);bolt(i+8,j+1,91,88)
   }
  }
  for(let i=0;i<w;i+=24){
   rows(i,90,18,68,68);rows(i,137,13,45,68)
   r(i+pick(12),137,2,2,66)
  }
  rows(0,149,w,48,90,65,49,112,89,48,48,48,48,112)
  for(let x=8;x<w;x+=36){
   for(let j=0;j<5;j++)r(x-5+j,155+j,12-j*2,1,49)
   bolt(x-3,155,90);bolt(x+3,155,90)
  }
 }
 function railway(){
  key=5012
  sky(640,288)
  headland(0,24,1,89);headland(564,18,-1,89)
  lighthouse(226);trawler(390,65,48,110)
  gull(80,28,48);gull(91,34,48,1);gull(329,27,48)
  gull(341,23,49,1);gull(414,31,48);gull(424,28,48,1)
  // Open Warren trusses. Warm sky bounced along the iron's inner edge.
  for(let x=21;x<572;x+=144){
   cable(x-72,3,x+72,3,17,49)
   cable(x-72,6,x+72,6,21,49)
   cols(x+70,0,84,48,89,49,48)
   for(let d of [-1,1]){
    diagonal(x-4,x-4+72*d,83,1,d===1?iron:[112,65,88,48,48,49,89,112])
    diagonal(x+9*d-1,x+81*d-1,83,1,sunIron)
    for(let k=8;k<75;k+=8){
     const j=Math.round(k*72/82)
     l(x+d*(j-1),83-k,x+d*(j+11),83-k,48)
    }
   }
   gusset(x,81,-1)
   r(x-2,0,5,84,48);cols(x-1,0,84,89,48,64)
   gusset(x+72,3,1)
  }
  rows(0,0,549,48,48,112,89,48,112)
  for(let x=0;x<549;x+=11)bolt(x,1,90,48)
  fence(0,71,568,48,67)
  tunnel(563)
  for(let x=21;x<550;x+=144){
   b(x-15,76,31,10,48,112);rows(x-14,77,29,89,64,48,49,49)
   for(let i=-10;i<=10;i+=5)bolt(x+i,79,90,112)
  }
  roadway()
  // Open service access. Cold, nearly black steps lighten towards the
  // lip. Never cover the top rail of the track at y101.
  b(130,72,32,21,48,112)
  for(let i=0;i<5;i++)rows(132,77+3*i,28,[48,49,65,89,91][i],112,112)
  rows(130,92,32,112,89)
  for(let X of [129,159]){
   cols(X,61,32,112,76,74,112);rows(X-1,87,6,112,65,48)
   cols(X-3,67,18,112,61,73,112);rows(X-3,66,6,112,61,48)
  }
  rows(129,60,34,112,61,74,112)
  b(137,53,17,16,50)
  stamp(141,56,`
   ...WWW...
   ...WWW...
   ...WWW...
   ...WWW...
   W..WWW..W
   WWWWWWWWW
   .WWWWWWW.
   ..WWWWW..
   ...WWW...
   ....W....`,{W:47})
  emit('kkRailway14')
 }
 railway()
 function gap(){
  // The span rotates into the socket from offscreen below.
  start(66,70,65)
  for(let i=0;i<3;i++){
   const x=i*21+2
   r(x,7,20,49,89)
   r(x+1,7,19,49,65)
   for(let j=0;j<3;j++){
    const y=j*17+7
    rows(x,y,20,64,66)
    for(let k=0;k<3;k++)for(let t=0;t<2;t++){
     const u=x+4+5*k,v=y+5+4*t
     l(u,v+1,u+2,v,64);l(u,v+2,u+2,v+1,66)
    }
    for(let u of [x+2,x+17])bolt(u,y+13,90,64)
   }
  }
  for(let i of [0,64])cols(i,0,70,49,90)
  for(let y of [0,52]){
   rows(0,y,66,112,90,49,48,49,48,112)
   for(let x=0;x<63;x+=8)for(let k=0;k<4;k++)r(x+k,y+5-k,4,1,k===3?61:75)
   for(let x of [0,59]){b(x,y,7,7,89,48);bolt(x+2,y+2,91,48);bolt(x+4,y+2,91,48)}
  }
  rows(0,59,66,89,90,49,112,49,48,48,48,88,48,112)
  for(let x=0;x<66;x+=15){
   cols(x,60,10,48,89,49,48,112);bolt(x+1,62,91,48);bolt(x+1,66,90,48)
  }
  emit('kkGap14')
 }
 gap()
 function train(){
  const frames=[]
  function bogie(x){
   // Paired flanged wheels stop on the running surface at y=119.
   for(let i of [x+3,x+15]){
    o(i,33,4,4,112);o(i,33,3,3,89);o(i,33,2,2,48)
    r(i-1,32,2,2,64);p(i-1,32,90)
   }
   q(x-1,30,21,5,112);rows(x,31,19,65,48,49)
   for(let i of [x+3,x+15]){b(i-2,31,5,4,89,48);r(i-1,32,2,1,90)}
   for(let i of [x+6,x+9,x+12])cols(i,31,3,89,48)
  }
  function chassis(){
   r(0,28,80,3,112);r(1,28,78,1,65)
   b(4,26,72,6,48,112)
   rows(4,27,72,65,49,48)
   bogie(8);bogie(53)
   b(29,30,22,5,48,112)
   for(let i=31;i<49;i+=5)cols(i,31,3,49,112)
   for(let i=7;i<75;i+=8)bolt(i,28,90,48)
  }
  start(80,38,0)
  chassis()
  // Shovel nose, raked cab, long vents and blunt bumper. The asymmetric
  // eyebrow over the glass keeps the direction clear at speed.
  q(6,4,71,24,112);r(7,6,69,19,49)
  q(9,2,65,8,112);rows(11,3,61,90,89,49,48,49)
  for(let i=0;i<7;i++){
   let x=3+Math.max(0,5-i)
   r(x,6+i,21-x,1,112);r(x+1,6+i,20-x,1,50)
  }
  for(let i=0;i<6;i++){
   const x=5+Math.max(0,4-i)
   r(x,7+i,14-x,1,[48,114,51,52,51,50][i])
   p(x-1,7+i,112);p(14,7+i,112)
  }
  l(7,12,10,9,85);p(10,10,116)
  b(16,7,7,7,51,112);r(17,8,5,2,49);r(17,10,5,1,84)
  l(17,12,21,9,116)
  // Turquoise flank and a faded two-tone maintenance stripe.
  b(1,13,24,15,50,112);rows(2,14,73,52,50,50,50,50,50,50,50,50)
  rows(2,22,74,53,76,62,74,112)
  r(2,16,8,7,48);rows(2,16,8,89,49,48,48,112,48,89)
  for(let j=16;j<22;j+=2)rows(11,j,10,49,48)
  b(23,6,9,20,49,48);b(24,8,7,7,50,112)
  r(25,10,5,1,52);r(25,11,2,2,51);r(25,17,2,1,45)
  rows(24,22,7,53,76,62,74)
  for(let x of [34,48,62]){
   b(x,6,12,9,48,112)
   for(let j=7;j<14;j+=2)rows(x+1,j,10,49,48)
   b(x,16,12,6,50,49)
   r(x+1,17,10,1,51);bolt(x+2,19,53,49)
  }
  cols(75,9,17,112,65,48,112)
  rows(4,4,21,112,67,48)
  b(13,0,7,4,49,112);rows(6,2,8,112,89)
  for(let i of [36,52,63]){b(i,0,8,4,65,112);r(i+1,1,6,1,90)}
  // Cab lamp and lower pair. A short corolla of yellow around the cores.
  rows(3,5,5,112,75,62,63,75);r(3,7,3,2,63);r(2,7,1,2,62)
  q(0,15,8,7,112);rows(1,16,5,76,62,63,62,76)
  r(0,17,4,3,63);p(5,18,63)
  b(0,23,7,6,58,112);r(1,24,5,1,109)
  rows(2,29,7,112,89,48,112)
  r(1,33,8,2,112);r(1,33,6,1,65)
  for(let x of [12,35,56,73])bolt(x,25,61,73)
  frames.push(a)
  start(80,38,0)
  chassis()
  // A long rounded fuel tank, red lead paint dulled by salt and soot.
  for(let j=0;j<23;j++){
   const t=Math.min(j,22-j),dx=[8,5,3,2,1,1,0][Math.min(6,t)]
   r(3+dx,j+4,74-2*dx,1,112)
   if(j>0&&j<22)r(4+dx,j+4,72-2*dx,1,[112,73,74,75,100,100,74,74,74,74,74,74,74,74,98,98,98,73,73,72,72,97][j])
  }
  for(let x of [11,14,62,65]){
   let edge=x<20?-1:1
   for(let j=1;j<22;j++){
    const dx=Math.min(j,22-j),off=[0,4,3,2,1,1,0][Math.min(dx,6)]
    p(x-off*edge,j+4,j<5?76:73)
   }
  }
  rows(17,7,44,76,75);r(21,7,6,1,102);r(16,9,6,1,75)
  for(let [x,j,u] of [[24,12,4],[27,13,3],[30,15,1],[19,21,7],[51,18,5],[53,17,6],[58,24,4]]){
   r(x,j,u,1,98);p(x,j+1,73)
  }
  for(let x of [17,58]){cols(x,5,21,48,89,49,48);r(x+1,7,1,4,91);b(x-2,25,8,3,49,112)}
  b(33,2,14,4,65,112);r(35,1,10,2,48);r(36,1,8,1,89)
  for(let j=4;j<30;j+=4)rows(36,j,9,90,48)
  for(let x of [34,44])cols(x,2,28,112,65,48)
  stamp(23,12,`
   ....B....
   ...BWB...
   ..BWWWB..
   .BWWBWWB.
   BWWWBWWWB
   .BWWWWWB.
   ..BWBWB..
   ...BWB...
   ....B....`,{B:97,W:76})
  rows(49,12,7,69,68,69);r(49,16,5,1,68);r(49,18,3,1,68)
  frames.push(a)
  emit('kkTrain14',Buffer.concat(frames))
 }
 train()
})()
