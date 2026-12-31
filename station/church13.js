// Three continuous 480 x 160 plates. The lift and every interactive object
// live in the field renderer. Leave the strip from y=91 through 146 open.
;(()=>{
 let s=13087
 const roll=n=>(s=s*16807%2147483647)%n
 const rows=(x,y,n,...cs)=>cs.forEach((c,i)=>r(x,y+i,n,1,c))
 const cols=(x,y,n,...cs)=>cs.forEach((c,i)=>r(x+i,y,1,n,c))
 const pen=(c,...pts)=>{for(let i=2;i<pts.length;i+=2)l(pts[i-2],pts[i-1],pts[i],pts[i+1],c)}
 function wedge(x,y,u,h,c,d){
  for(let i=0;i<h;i++){
   let j=Math.round(u*i/h)
   r(x-j,y+i,j+1,1,c);r(x+1,y+i,j,1,d)
  }
 }
 function night(burning){
  start(480,160,81)
  for(const [y,c] of [[9,82],[28,burning?35:83],[38,burning?42:84],[46,burning?108:85]])r(0,y,480,60,c)
  for(let i=0;i<56;i++)p(roll(480),roll(23),roll(4)?83:116)
  if(!burning){
   for(let [rad,c] of [[25,83],[18,84],[13,86],[12,119]])o(288,23,rad,rad,c)
   o(282,18,2,2,86);r(283,19,3,2,86);p(287,22,86);r(292,30,4,1,86)
  }
  for(let [x,y] of [[-17,10],[50,21],[156,12],[238,30],[319,6],[386,16],[430,26]]){
   let c=y<16?81:82
   for(let j=0;j<6;j++)o(x+j*12,y-roll(3),12+roll(6),1+roll(5),c)
   r(x-24,y+1,64,1,c);r(x+25,y+6,50,1,c)
   r(x+42,y+8,11,1,c)
  }
  for(let i=0;i<2;i++)for(let x=0;x<480;x++){
   let y=42+i*9+Math.round(4*Math.sin(x*.053+i)+5*Math.sin(x*.021))+roll(2)
   r(x,y,1,48,burning?(i?81:56):(i?82:83))
  }
 }
 function arch(x,y,c){
  r(x-2,y+1,5,9,c);r(x-1,y,3,1,c)
 }
 // Same onion dome in both views. The bell becomes visible on approach.
 function chapel(x,y,near){
  let light=near?115:89, wall=near?82:56, shadow=81
  r(x-9,y+9,19,46,shadow);r(x-8,y+9,14,46,wall)
  r(x-7,y+11,1,46,light)
  r(x,y-12,1,10,80);r(x-2,y-10,5,1,80)
  o(x,y+3,9,6,80);wedge(x,y-6,9,8,81,80);o(x-2,y+3,6,6,81)
  pen(near?84:89,x-7,y+4,x-7,y+1,x-5,y-1,x-3,y-2)
  rows(x-11,y+8,23,80,light,80)
  for(let d of [-3,3]){
   arch(x+d,y+13,80)
   if(d<0){
    r(x+d-1,y+15,3,4,near?61:108);r(x+d-2,y+19,5,1,near?78:109);p(x+d,y+20,60)
   }
  }
  rows(x-10,y+24,21,light,81,80)
  let L=x-52
  r(L,y+39,72,23,wall)
  for(let j=0;j<13;j++)r(L+10-j,y+27+j,41+j*2,1,81)
  wedge(x,y+21,24,19,80,80);wedge(x,y+25,22,16,wall,wall)
  r(L-2,y+40,35,2,80)
  o(x,y+34,3,3,80);o(x,y+34,2,2,near?78:108);r(x,y+32,1,5,80);r(x-2,y+34,5,1,80)
  for(let i of [-46,-38,-30,-14,-7,7,14]){
   arch(x+i,y+44,81);r(x+i-1,y+46,3,6,i==-38?78:80)
  }
 }
 function twig(x,y,d){
  const branch=(c,...pts)=>pen(c,...pts.map((v,i)=>i%2?y-v:x+d*v))
  for(let j=-2;j<=2;j++)branch(j==-2?114:112,j*2,0,j,15,j+2,25,j-1,31,j-1,40)
  for(let k=0;k<2;k++){
   branch(112,k,20,k+7,26,k+12,34,k+19,36,k+26,43)
   branch(112,k,26,k-6,33,k-14,38,k-18,46)
   branch(112,k-1,40,k-5,47,k-4,57)
  }
  for(let path of [[20,37,27,37,32,40],[24,41,24,46,26,49],[11,32,11,40,15,47,15,54],[11,40,8,44],[14,46,19,49,21,52],[-4,49,1,57,1,61,6,66],[-4,55,-11,62,-12,66],[-9,60,-15,60,-19,63],[-15,41,-15,50,-12,55],[-18,45,-25,49,-27,54],[-23,48,-30,48,-33,50],[-6,34,-7,39,-10,43],[-4,46,-9,50]])branch(112,...path)
 }
 function crossing(){
  night(true)
  // Wind carries four smoke plumes across the ridge at different heights.
  for(const [x,y] of [[9,29],[127,44],[320,48],[446,19]]){
   for(let [i,j,rx,ry,c] of [[0,1,6,9,56],[-5,-5,5,4,56],[3,-9,7,10,56],
       [4,-11,6,8,81],[10,-18,9,8,81],[4,-22,13,6,81],[11,-29,12,11,81],
       [20,-21,9,9,81],[22,-32,15,11,81],[7,-39,10,12,81],[33,-41,16,14,81],
       [7,-20,5,7,26],[15,-25,8,7,26],[10,-30,9,5,26],[28,-33,15,9,26],
       [23,-40,12,12,26],[40,-38,15,7,26],[37,-46,13,13,26]]){
    o(x+i,y+j,rx,ry,c)
   }
   for(let [i,j] of [[-7,-12],[-12,-18],[3,-5],[8,-9],[2,-22],[-10,-4]]){
    p(x+i,y+j,j>-13?61:108)
   }
  }
  for(let x=-6;x<480;){
   let W=12+roll(19),y=40+roll(14)
   r(x,y,W,33,81);wedge(x+(W>>1),y-7,W>>1,8,81,81)
   r(x+3,y-11,3,13,81);r(x+2,y-11,5,1,81)
   for(let i=x+3;i<x+W-2;i+=5)r(i,y+3,2,3,roll(6)?26:108)
   x+=W-1
  }
  chapel(255,15,false)
  for(const [x,y,W,lit] of [[-17,36,81,1],[56,46,52,0],[91,54,73,1],[153,67,53,0],[204,78,82,0],[280,58,58,1],[335,42,92,0],[411,30,72,1]]){
   let X=x+W-16
   r(X-1,y-21,8,23,80);r(X,y-20,3,18,56);rows(X-3,y-21,12,80,89,80)
   r(x,y,W,100,26)
   for(let i=0;i<14;i++){
    r(x+9-i,y-12+i,W-17+2*i,1,80)
    if(i%4==0)r(x+10-i,y-12+i,W-19+2*i,1,81)
   }
   rows(x-4,y+2,W+8,89,80,80)
   r(x+W-10,y+5,11,90,80)
   for(let j=y+9;j<110;j+=16)for(let i=x+6;i<x+W-16;i+=13){
    let hot=lit&&roll(4),col=hot?108:80
    b(i,j,8,11,col,80);r(i,j+10,9,1,hot?57:81)
    if(hot){
     r(i+1,j+4,6,5,60);r(i+2,j+6,4,3,61)
     if(hot==1){r(i+1,j+2,2,6,61);r(i+2,j+6,2,3,62);p(i+1,j+1,60)}
     if(hot==3){r(i+5,j+5,2,3,97);r(i+1,j+7,1,2,97)}
     p(i+2,j+5,62);r(i+4,j+1,1,8,97);r(i,j+4,8,1,97)
     if(hot==2){l(i,j+9,i+7,j+6,80);l(i,j+8,i+7,j+5,80)}
    }
   }
  }
  // The street narrows and loses contrast beneath the car.
  for(let x=145;x<351;x++){
   let y=83+Math.round(17*Math.sin((x-145)*Math.PI/205))
   r(x,y,1,65,80);r(x,y+26,1,60,112)
  }
  // Seen edge on, two lower roof ridges and a few gutter heads give
  // the car a sense of altitude even when the camera stops moving.
  for(let [x,y,W] of [[180,95,41],[252,102,61]]){
   for(let i=0;i<10;i++)r(x+9-i,y+i,W-18+2*i,1,80)
   r(x,y+10,W,66,80);r(x+5,y-6,4,12,80);r(x+4,y-6,6,1,80)
   for(let X=x+6;X<x+W-4;X+=9){
    r(X,y+15,4,8,112);r(X,y+25,4,8,112);r(X,y+35,4,8,112);r(X,y+45,4,8,112)
   }
   r(x,y+10,W,1,112)
  }
  for(let x of [159,303]){
   let y=x==159?95:103
   r(x,y,31,68,113);wedge(x+15,y-11,20,12,112,112)
   r(x-3,y,37,2,80)
   for(let j=0;j<3;j++)r(x+5+j*9,y+7,4,7,j==2?56:112)
   cols(x+2,y+3,55,112,114,112)
  }
  for(let i=0;i<96;i++){
   let x=147+roll(200),y=92+roll(69);if(a[x+y*w]==112)r(x,y,2+roll(6),1,80)
  }
  for(let [x,N] of [[0,147],[348,132]]){
   r(x,86,N,74,89)
   for(let y=86;y<147;y+=15){
    rows(x,y,N,114,90)
    for(let j=x+roll(31);j<x+N-4;j+=39){
     r(j,y,1,15,114);r(j+1,y+1,1,8,90);p(j+3,y+3,114);p(j+3,y+12,114)
    }
   }
   for(let i=0;i<66;i++){
    let X=x+3+roll(N-9),y=92+roll(51);r(X,y,1+roll(4),1,roll(2)?114:90)
   }
   // Alloy joints underfoot. The slanted reflection repeats the rail spacing.
   for(let X=x+4;X<x+N-18;X+=23)for(let Y=90;Y<=99;Y++)r(X+Math.floor((Y-90)/2),Y,3,1,114)
   rows(x,94,N,114,114)
   for(let X of [x+11,x+N-47]){
    b(X,137,23,6,114,113);r(X,137,20,1,115)
    for(let i=0;i<7;i++)r(X+2+i*3,138,1,4,113)
   }
   for(let i=x+2;i<x+N-5;i+=23){
    cols(i,68,21,112,115,114,112);b(i-1,85,6,4,114,112)
   }
   rows(x,69,N,112,115,112);rows(x,78,N,114,112);rows(x,87,N,114,114,114)
   rows(x,147,N,113,115,114,113,112,112,114,113,113,113,112,112,112)
   for(let j=x+8;j<x+N-8;j+=35){b(j,148,6,11,114,112);p(j+2,149,116);p(j+2,156,112)}
   let X=x?x:x+N-6
   cols(X,86,63,112,115,114,114,113,112)
   for(let Y of [89,131])for(let j=0;j<3;j++)for(let u=0;u<4;u++)r(X+1+u,Y+5*j+3-u,1,2,j==1?61:75)
  }
  for(let x of [6,449]){
   for(let i=0;i<14;i++)r(x+Math.floor(i*.72),88+i,23,1,114)
   b(x,29,25,59,41,112);rows(x-2,27,29,112,90,64,40,112)
   for(let y=36;y<83;y+=6){
    r(x+1,y,23,1,40);r(x+2+roll(8),y-1,8,1,65)
    for(let i=x+3+y%9;i<x+23;i+=11)r(i,y,1,6,40)
   }
   for(let X of [x+3,x+14]){cols(X,12,15,112,65,64,41,40,112);rows(X-1,10,8,112,90,41,112)}
   cols(x+20,28,60,112,115,114,113,112);for(let y of [33,71])rows(x+19,y,7,112,115,112)
  }
  // Light under the lift. A second street runs away from the viewer,
  // small enough to keep a clear break in the traversable platforms.
  for(const [x,y] of [[186,137],[215,113],[268,118],[286,138],[334,126]]){
   for(let j=0;j<2;j++){
    let u=x+j*7,v=y+j%2
    if(a[u+v*w]!==112&&a[u+v*w]!==80)continue
    rows(u,v,3,56,105,108,57)
    p(u+1,v+2,110)
   }
  }
  for(const [x,y] of [[158,109],[177,122],[314,108],[333,115]]){
   pen(81,x,y,x+5,y+7,x+24,y+12,x+38,y+10)
   r(x+8,y+8,2,5,80);r(x+24,y+12,2,3,80)
  }
  for(const [x,y] of [[40,49],[110,74],[424,49]]){
   for(let j=0;j<19;j++){
    const n=j<8?j+4:21-j
    for(let i=-n;i<=n;i++){
     const k=x+i+(y+j)*w
     if(a[k]===26)a[k]=Math.abs(i)<n/2?42:56
    }
   }
  }
  emit('kkCrossing13')
 }
 crossing()
 function cypress(x,y,H){
  const W=Math.round(H*.16)
  let bend=roll(3)-1
  cols(x-2,y-H,H,112,113,113,113,112)
  for(let i=0;i<H-7;i++){
   let z=i/H,X=x+Math.round(bend*(1-z)*4)
   let shape=Math.pow(z,.72)*(1-Math.max(0,z-.63)*2.6)
   let u=Math.floor(W*1.38*shape),j=i+1+y-H
   r(X-u,j,2*u+1,1,112)
   if(i>1)r(X-u,j,u+Math.floor(u*.47),1,48)
   if(i>3&&i<.75*H){
    let v=Math.floor(u*.57)
    r(X-u,j,v,1,49)
    if(i%5<3)p(X-u,j,50)
    if(i%6==5){p(X-u-1,j,49);p(X+u+1,j,112)}
    if(i%8>4)r(X-v,j,v,1,49)
   }
  }
 }
 function tuft(x,y,col=48){
  stamp(x-3,y-4,'...b... a..b..a .abbaaa .kbbak. .kkkaa.',{b:col+1,a:col,k:col==48?112:col-1})
 }
 function stone(x,y,H,dx,style,dim=false){
  const D=dim?81:113,C=dim?114:89,M=dim?82:115,L=dim?115:116,S=dim?113:112
  let u=style==0?2:style==1?6:5
  function line(i,x0,width,col){
   let off=Math.round(dx*i/H)
   r(x+x0+off,y-i,width,1,col)
  }
  o(x+1,y,u+5,2,S)
  for(let i=0;i<=H;i++){
   let n=H-i
   let width=style==0?(n>=4&&n<9?7:2):style==1?u-[4,2,1,1,0][Math.min(n,4)]:style==2?u-(n<2?2:0):u-(n<=2?3-n:0)
   let j=width
   if(style==1&&n==5)j--
   line(i,-j,2*j+1,S)
   if(!n)continue
   line(i,1-j,2*j-1,i<4?D:C)
   line(i,1-j,1,L)
   if(j>=4)line(i,j-2,2,D)
   if(n==1||n==2&&style==1||style==0&&n==4)line(i,1-j,j,M)
  }
  if(style>0){
   if(style==1||style==3){
    for(let i=5;i<=10;i++)line(H-i,i==7?-2:0,i==7?5:1,D)
   }
   for(let i=5;i<=H-(style==2?6:12);i+=3)line(i,-2,3+roll(3),D)
   if(style==2)line(H-4,-3,7,1+M)
  }else line(H-8,-6,13,D)
  if(style==0||style==3){
   rows(x-7,y-3,15,S,M,D,S);r(x-6,y-2,5,1,L)
  }
  tuft(x-5,y+1);tuft(x+u+1,y+2)
 }
 function iron(x,x2,y){
  for(let j=x;j<x2;j+=6){
   r(j,y-13,1,16,112);p(j-1,y-11,112);p(j+1,y-11,112)
   p(j,y-13,115)
  }
  rows(x,y-8,x2-x,114,112);rows(x,y-1,x2-x,49,112)
  for(let j=x;j<x2;j+=36){
   cols(j-1,y-15,17,112,114,112);o(j,y-16,2,2,112);p(j-1,y-17,115)
  }
 }
 function votive(x,y){
  o(x,y,4,1,113);r(x-1,y-4,3,4,66);r(x-1,y-4,2,4,78)
  r(x,y-7,1,3,62);p(x+1,y-6,60);p(x,y-5,119)
 }
 function graves(){
  night(false)
  // A stone parapet climbs towards the little church in the middle distance.
  chapel(241,16,true)
  for(let x=0;x<480;x+=4+roll(6)){
   let y=48+roll(12)
   if(x>181&&x<263)continue
   wedge(x,y-8,7,16,81,81);r(x-3,y+4,7,18,81)
  }
  r(0,61,480,25,49)
  for(let y of [60,68]){
   for(let i=0;i<480;i+=22){
    let x=i-(y==68?12:0)
    r(x,y,21,7,114);r(x,y,21,1,115);r(x+roll(12),y+3,5,1,49)
   }
  }
  for(const [x,W] of [[0,171],[319,161]])iron(x,x+W,58)
  for(let x of [10,33,61,114,134,186,313,330,391,433,449,472])cypress(x,67+roll(6),28+roll(31))
  for(let [x,dir] of [[87,1],[365,-1]])twig(x,73,dir)
  for(let i=0;i<170;i++)tuft(roll(480),69+roll(7))
  for(let i=0;i<2;i++){
   let y=i?85:75
   for(let x=i?6:21;x<480;x+=21+roll(12)){
    if(x>208&&x<270||x<26&&i==0)continue
    let Y=y-roll(3),H=i?16+roll(7):12+roll(6),lean=roll(7)-3,t=roll(4)
    stone(x,Y,H,lean,i&&x>300&&x<343?3:t,!i)
   }
  }
  r(0,87,480,73,50)
  for(let i=0;i<40;i++){
   let x=roll(480),y=87+roll(70)
   o(x,y,7+roll(12),2+roll(2),49)
  }
  // Wear in the path leaves cool flagstones poking through the moss.
  for(let y=88;y<=143;y+=11){
   let X=(y/11)%2?-11:-5
   for(let x=X;x<480;){
    let W=15+roll(17)
    if(roll(7) && (y>89&&y<138||roll(2))){
     let C=roll(6)?89:50
     q(x,y,W,10,114);q(x+1,y,W-2,9,C)
     r(x+2,y,W-6-roll(4),1,C==50?51:115)
     if(roll(3)==0)pen(114,x+6,y+8,x+9,y+5,x+8,y+4)
     if(roll(2))r(x+5+roll(W-10),y+5,2,1,C==50?49:114)
    }
    x+=W+roll(3)
   }
  }
  // Broken shafts of moonlight reach the flags between the cypresses.
  // Keep the grass at normal value so the path still has a clear lip.
  for(let y=90;y<145;y++){
   const drift=Math.floor((y-87)*.68)
   for(const [from,n] of [[72,13],[93,10],[281,35],[320,8],[390,16],[417,13]]){
    for(let x=from-drift;x<from+n-drift;x++){
     const k=x+y*w
     const c=({114:89,89:115,115:116,50:51,51:52})[a[k]]
     if(c)a[k]=c
    }
   }
  }
  for(const x of [225,242,256]){
   for(let j=0;j<9;j++){
    let u=x-j%3,y=88+j
    r(u-Math.floor(j/2),y,4+j,1,65)
    if(j<7)r(u-1,y,4+j%3,1,j%3===2?44:43)
   }
  }
  // Candles and a sprig of flowers mark the only pair of tended graves.
  for(let x of [213,266]){
   b(x-7,56,15,30,114,112);r(x-6,57,3,26,115)
   for(let y of [61,67,73,79])rows(x-6,y,13,113,114)
   rows(x-9,54,19,112,116,115,113,112)
   rows(x-9,81,19,112,115,114,113,112)
   o(x,50,5,5,112);o(x,50,4,4,114);o(x-1,49,3,3,115);r(x-2,47,3,1,116)
  }
  for(let i=0;i<4;i++){
   let x=222-i*2
   rows(x,70+i*4,35+i*4,115,89,114,113)
  }
  stone(233,83,21,-1,1);stone(248,83,19,0,2)
  for(let x of [225,241,244,256])votive(x,85+roll(3))
  for(let [x,y] of [[231,83],[236,85],[250,83]]){
   r(x,y-2,1,4,52);r(x-1,y-3,3,2,107);r(x,y-4,1,2,110)
   p(x-1,y-4,109);p(x+1,y-3,32);p(x-1,y-1,52);p(x+1,y,51)
  }
  for(let x=0;x<480;x++){
   let H=4+Math.round(1.6*Math.sin(x*.046))+roll(2)
   if(x<210||x>269)r(x,85,1,H,49)
   r(x,151-H,1,H+12,49)
  }
  for(let i=0;i<160;i++){
   let x=roll(480)
   if(x<206||x>270)tuft(x,87+roll(6))
   tuft(roll(480),150+roll(5))
  }
  iron(-5,94,159);iron(292,369,159)
  for(let [x,t] of [[22,1],[56,2],[111,0],[147,1],[178,2],[222,0],[254,3],[310,2],[351,0],[406,1],[458,3]])
   stone(x,166+roll(6),21+roll(4),roll(7)-3,t,true)
  for(let x of [31,152,186,281,327,424,469])votive(x,87+roll(3))
  emit('kkGraves13')
 }
 graves()
 function chain(x,y,H){
  r(x+1,y,1,H,112)
  for(let i=y;i<y+H-3;i+=6){
   b(x,i,3,4,48,112);r(x,i,1,3,114);r(x+1,i+3,1,2,115)
  }
 }
 function bolt(x,y,C=90){
  r(x,y,3,3,112);r(x,y,2,2,114);r(x,y,2,1,C)
 }
 function beam(x,y,H){
  cols(x,y,H,112,65,105,41,41,41,40,40,112)
  for(let j=0;j<10;j++)r(x+2+roll(4),y+roll(H-10),1,2+roll(8),40)
  for(let j of [y+3,y+H-13]){
   b(x-1,j,11,9,114,112);r(x,j+1,9,1,115)
   bolt(x+1,j+3);bolt(x+6,j+3)
  }
 }
 function block(x,y,W){
  rows(x,y,W,112,65,41,41,105,41,40,40,112)
  for(let j=0;j<Math.floor(W*.21);j++)r(x+roll(W-7),y+2+roll(4),2+roll(5),1,40)
 }
 function lantern(x,y){
  chain(x-1,6,y-7)
  for(let Y=y-17;Y<y+22;Y++)for(let X=x-19;X<x+19;X++){
   const k=X+Y*w,d=(X-x)**2+Math.round((Y-y-2)**2*.76)
   if(d>=338)continue
   const ramp={112:[40,105,74],113:[41,57,75],114:[65,66,76]}
   if(ramp[a[k]])a[k]=ramp[a[k]][d<74?2:d<174?1:0]
  }
  q(x-3,y-8,7,4,112);rows(x-6,y-5,13,112,75,112)
  b(x-5,y-3,11,12,61,40);r(x-3,y-2,6,8,62);r(x-2,y-1,4,6,119)
  r(x+2,y-2,1,10,75);r(x-4,y+5,9,1,75)
  rows(x-6,y+7,13,112,75,40,112)
 }
 function wheel(x,y,R){
  o(x,y,R+2,R+2,112);o(x,y,R,R,89);o(x+1,y+1,R-1,R-1,114);o(x,y,R-3,R-3,112)
  for(let [i,j] of [[0,1],[1,0],[.7,.7],[.7,-.7]]){
   let X=Math.round(i*(R-2)),Y=Math.round(j*(R-2))
   for(let n=0;n<=1;n++)l(x-X+n,y-Y,x+X+n,y+Y,114)
  }
  o(x,y,5,5,112);o(x,y,4,4,89);o(x,y,3,3,114);bolt(x-1,y-1,116)
 }
 function shaft(){
  start(480,160,112)
  // Seams and shale under the joists. Expose the depth of the pit through
  // the open central bay, behind the wrecked hoist and the main catwalk.
  for(let y=0;y<90;y+=12)for(let x=-roll(18);x<475;){
   let u=15+roll(17),Y=y+roll(4)
   q(x,Y,u,14,113);r(x+4,Y,u-8,2,114);r(x+3,Y+2,3,2,114)
   l(x+5,Y+2,x+2,Y+6,114)
   r(x+u-7,Y+9,4,2,112);r(x+u-4,Y+7,2,3,112);x+=u-2
  }
  r(98,0,216,90,48)
  for(let x=108;x<304;x+=22){
   cols(x,0,90,112,113,113,112)
   for(let y of [6,36,66]){
    l(x,y,x+21,y+27,113);l(x+1,y,x+22,y+27,113);l(x+21,y,x,y+27,113)
   }
  }
  for(let y of [7,36,64])rows(98,y,216,114,113,113,112)
  for(let j=0;j<2;j++){
   let x=j?243:109,y=j?51:28
   for(let i=x;i<x+62;i+=15)r(i,y-11,2,12,112)
   rows(x,y-11,65,50,112);rows(x,y,65,50,113,112,112)
   for(let i=0;i<3;i++)l(x+3+i,y+3,x+25+i,y+27,112)
  }
  for(let x of [121,133,225,234,295])chain(x,5,80)
  chain(170,0,54);r(164,43,13,9,112);r(168,44,5,5,114)
  pen(112,170,50,170,56,167,59,167,62,170,64,174,63,176,60,176,58)
  pen(112,171,51,171,56,168,59,168,62,171,63,174,62,175,59)
  for(let x of [147,269]){
   cols(x-3,0,77,112,49,48,113,113,113,112)
   wheel(x,21,12)
  }
  cable(4,4,194,5,15,112);cable(194,8,421,4,19,112);cable(157,-4,412,7,12,112)
  for(let x of [12,90,192,307,391]){
   for(let side of [-1,1])for(let i=0;i<7;i++){
    l(x+4+side*i,36,x+4+side*(i+24),9,[112,40,41,41,41,65,112][i])
   }
   beam(x,7,80)
  }
  block(0,-1,440);block(0,2,440)
  for(let x of [12,90,192,307,391])bolt(x+3,4)
  // A final lit portal. The silhouette of a pine slope is already visible.
  for(let y=0;y<89;y++){
   let x=422+Math.floor(Math.pow((89-y)/89,3)*46)
   r(x,y,480-x,1,48);r(x+3,y,480-x,1,50)
   r(x+6,y,480-x,1,52);r(x+11,y,480-x,1,85)
   r(x+15,y,480-x,1,y<32?85:y<47?86:y<56?119:54)
  }
  for(let x=431;x<480;x++){
   let y=59+Math.floor(5*Math.sin(.12*x))+roll(3)
   r(x,y,1,32,52);r(x,y+8,1,25,51)
  }
  for(let x of [446,451,468,474,476]){
   let y=48+roll(14)
   r(x,y,1,21,50)
   for(let t=0;t<3;t++)wedge(x,y+t*4,t+3,t+7,51,50)
  }
  r(432,75,48,13,52)
  for(let x=432;x<480;x+=6){
   r(x,72+x%5,8,4,51)
   l(x+2,73,x+4,68+(x%7),50);r(x+2,75,8,1,53)
  }
  for(let x of [441,457,472])r(x,79+x%4,8,1,53)
  beam(420,0,84)
  // The two caged lamps have little pools of light on the ore below.
  for(let x of [51,352]){
   let y=x==51?45:50
   for(let Y=y;Y<88;Y++)for(let X=x-24;X<=x+24;X++){
    let dx=Math.abs(x-X),dy=Y-y
    if(dx>7+(dy>>1))continue
    const c=a[X+Y*w]
    if(c>=112&&c<=114)p(X,Y,[40,41,65][c-112])
   }
  }
  for(let x of [51,352])lantern(x,x==51?33:38)
  for(let x of [0,118,209,319])block(x,75,92)
  for(let x=0;x<430;x+=6){
   let y=78+roll(7),u=5+roll(7)
   q(x,y,u,9,112);q(x+1,y+1,u-2,7,114);r(x+3,y+1,Math.max(1,u-6),1,89)
  }
  // Horizontal floor. Transitions from rust and shale to sea green.
  r(0,87,480,73,64)
  for(let i=0;i<146;i++){
   let x=roll(480),y=88+roll(70)
   r(x,y,2+roll(7),1,roll(2)?89:41)
   if(i%2)r(x-2,y+2,2,1,41)
  }
  for(let x of [51,352]){
   o(x,91,37,7,65);o(x+2,89,23,4,66)
   for(let i=0;i<19;i++)r(x-30+roll(60),88+roll(8),1+roll(5),1,64)
  }
  for(let x=96;x<312;x+=25)cols(x,67,23,112,115,114,112)
  rows(96,67,216,112,115,114,112);rows(96,78,216,114,112)
  // Worn sleepers and two rail heads. No collision on the rails.
  for(let x=2;x<480;x+=16){
   let y=107+roll(4)
   b(x,y,8,29,41,40);r(x+1,y+1,4,27,64);r(x+1,y+1,1,25,65)
   r(x+4,y+2,1,7+roll(14),41)
   for(let Y of [112,133])p(x+3,Y,113)
  }
  for(let y of [114,129]){
   rows(0,y,480,113,115,114,113)
   for(let x=22;x<480;x+=78){
    r(x,y,2,3,113);r(x+2,y+1,9,1,90)
   }
  }
  for(const x of [51,352]){
   // Copper reflections on the continuous rails, even as a cart passes.
   for(const y of [115,130]){
    r(x-20,y,39,1,66);r(x-10,y,21,1,44);r(x-5,y,8,1,45)
    r(x-3,y,4,1,70)
   }
   for(let i=0;i<13;i++){
    let u=x-14+(i*17)%31,v=96+(i*11)%10
    r(u,v,1+i%4,1,65);if(i%3===0)p(u,v,67)
   }
  }
  const levels={40:[113,49,50],41:[49,50,51],64:[50,51,52],65:[51,52,53],89:[51,52,53],113:[48,49,49],114:[50,51,51],115:[84,85,86]}
  for(let y=87;y<160;y++)for(let x=416-Math.floor(.76*(y-87));x<480;x++){
   let i=x+y*w,dx=x-(416-Math.floor(.76*(y-87)))
   if(levels[a[i]])a[i]=levels[a[i]][dx<10?0:dx<31?1:2]
  }
  for(let i=0;i<42;i++){let x=roll(75);p(390+x,88+roll(58),x>45?86:52)}
  rows(0,148,480,114,113,112);r(0,151,480,10,112)
  for(let i=0;i<50;i++){
   let x=roll(473),y=146+roll(8)
   q(x,y,9,7,113);r(x+2,y,5,1,114)
  }
  for(let x of [25,207,335]){
   cols(x,141,20,112,114,113,112);b(x-1,140,6,4,114,112)
   cable(x+3,144,x+79,145,12,113);cable(x+3,145,x+79,146,12,112)
   cols(x+78,142,18,112,114,113,112);b(x+77,141,6,4,114,112)
  }
  emit('kkShaft13')
 }
 shaft()
})()
