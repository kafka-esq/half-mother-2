// Black Mesa East. Static room plates, in LCD pixels. Dynamic light, props,
// dialogue and actors occupy a separate layer. Keep [16,224)x[64,144) clear.
;(()=>{
 let seed=7453
 function pick(n){seed=seed*16807%2147483647;return seed%n}
 const rows=(x,y,N,f)=>f.forEach((c,i)=>r(x,y+i,N,1,c))
 const cols=(x,y,N,f)=>f.forEach((c,i)=>r(x+i,y,1,N,c))
 function pen(c,...xy){for(let i=0;i<xy.length-2;i+=2)l(xy[i],xy[i+1],xy[i+2],xy[i+3],c)}
 function rim(x,y,W,H,C=114){
  q(x,y,W,H,112);q(x+1,y+1,W-2,H-2,C);r(x+2,y+1,W-4,1,C+2);r(x+1,y+2,1,H-4,C+1)
  r(x+2,y+H-2,W-4,1,C-1);r(x+W-2,y+2,1,H-4,C-1)
 }
 function bolt(x,y){r(x,y,2,2,112);p(x,y,116)}
 function grain(x,y,W,H,N,C){
  for(let i=0;i<N;i++){let X=x+pick(W),Y=y+pick(H);r(X,Y,pick(5)+1,1,C);if(pick(3)==0)p(X-2,Y,C)}
 }
 function pipe(x,Y=62,C=114){
  cols(x,0,Y,[112,C,C+1,C+2,C+1,C+1,C,C,C-1,112])
  for(let y of [8,Y-12]){b(x-2,y,14,5,C,112);r(x,y+1,10,1,C+2);bolt(x+1,y+2);bolt(x+7,y+2)}
 }
 function wheel(x,y){
  o(x,y,9,9,112);o(x,y,8,8,99);o(x,y,6,6,112);o(x,y,5,5,113)
  for(let i of [-1,1]){l(x-5,y+5*i,x+5,y-5*i,97);l(x-5,y+5*i-1,x+5,y-5*i-1,75)}
  o(x,y,3,3,97);o(x,y,2,2,74);bolt(x-1,y-1);r(x-3,y-8,7,1,101);r(x-2,y-8,3,1,103);r(x-8,y-3,1,4,101)
 }
 function plaster(t,shade){
  start(240,160,t)
  for(let y=-7;y<60;y+=19){
   r(0,y,240,1,shade);r(0,y+1,240,1,t+1)
   for(let x=10;x<240;x+=43){r(x,y,1,19,shade);for(let i of [3,40]){p(x+i,y+4,shade);p(x+i,y+15,shade)}}
   grain(0,y+2,240,16,16,shade)
  }
  rows(0,54,240,[112,115,114,113,113,112])
 }
 function floor(t,D,L){
  r(0,60,240,100,t)
  for(let j=0;j<=6;j++){
   let y=60+j*15
   r(0,y,240,1,D)
   for(let x=(j%2?0:-22);x<240;x+=44){
    r(x,y,1,15,D);r(x+1,y+1,30+pick(12),1,L)
    if(pick(2))p(x+3,y+3,D)
    if(!pick(4)){l(x+29,y,x+26,y+2,D);p(x+25,y+2,D)}
   }
   grain(12,y+3,212,11,9,D)
  }
  r(0,60,240,5,D);r(0,60,240,2,113)
  for(let x of [0,221])r(x,62,19,83,D)
 }
 // Project a window across the existing slab seams, without flattening them.
 function shaft(x,y,W,H,slant,colors){
  for(let j=0;j<H;j++){
   let X=x+Math.floor(slant*j/H)
   for(let i=0;i<W;i++){
    if(X+i<0||X+i>=240)continue
    let k=X+i+240*(y+j)
    if(colors[a[k]]!=null)a[k]=colors[a[k]]
   }
  }
 }
 function edge(side,exit=false){
  let x=side?224:0
  r(x,57,16,93,112)
  cols(x+2,60,87,[113,114,114,113,113,113,113,113,114,115,114,113])
  for(let y of [61,78,125,141]){rim(x,y,16,7);bolt(x+3,y+2);bolt(x+11,y+2)}
  if(!exit)return
  r(x,85,16,40,112)
  for(let j=0;j<3;j++)cols(x+2+j*4,86,23,[113,114,113,112])
  rows(x,109,16,[113,115,114,113,114,114,114,113,115,114,114,114,113,114,113,112])
  for(let j=0;j<4;j++)for(let i=0;i<3;i++)l(x+j*4+i,119,x+j*4+i+2,116,101)
  rim(x,83,16,6);r(x+3,85,10,2,85);r(x+5,85,6,1,119)
 }
 function rail(){
  rows(0,145,240,[112,114,113,112]);r(0,149,240,11,112)
  for(let x=-3;x<240;x+=32){b(x,147,30,16,113,112);r(x+2,148,26,1,114);rim(x-2,143,5,18)}
 }
 function gauge(x,y){
  o(x,y,10,10,112);o(x,y-1,9,9,114);o(x,y-1,8,8,112);o(x,y-1,7,7,71)
  for(let i of [-1,1]){p(x+i*6,y,114);l(x+i*4,y-5,x+i*3,y-4,i>0?58:114)}
  p(x,y-7,114);r(x-3,y+2,7,1,67);l(x,y,x+2,y-6,58);o(x,y,1,1,112)
 }
 function bell(x,y,hot){
  q(x,y,13,7,112);q(x+1,y+1,11,5,hot?74:50);r(x+2,y+2,9,3,hot?61:84);r(x+3,y+2,7,2,hot?63:86)
 }
 // Airlock. Slatted viewing windows, decontamination manifolds, and the
 // single eye of the operator watching over the speaking grille.
 // Recessed wash deck. The rolled lip is flush with the walking surface.
 // One pair of damp boots has already passed from the shower to the lab.
 function washDeck(){
  for(let y=62;y<145;y++)for(let x=16;x<224;x++){
   const sx=Math.abs(x-120),sy=Math.abs(y-104)
   let c=a[x+y*w]
   if(c<89||c>91)continue
   if(sx>95||y<68||y>140)c--
   if(sx<68&&sy<34){
    const d=Math.max(sx-59,sy-27,sx+sy-77)
    if(d<6)c=d>=4?89:d===3?88:d===2?115:d===1?89:d===0?88:
              (x===91||x===149||y===81||y===128)?89:90
   }
   p(x,y,c)
  }
  for(let x of [63,172])for(let y of [85,121]){
   r(x,y,4,2,89);p(x+1,y,88);r(x+1,y+1,2,1,91)
  }
  for(let x of [74,138])for(let y of [74,133]){
   for(let j=0;j<6;j++)for(let k=0;k<3;k++)
    r(x+j*6-k,y+k,3,1,j===3&&k===2?89:67)
  }
  for(let x of [41,181])for(let y of [86,124])r(x,y,19,1,91)
  // Soft reflection of the blue camera housing in the water.
  for(const [x,y,len] of [[108,86,17],[102,87,30],[104,88,28],[95,89,40],[99,90,30],
     [109,91,28],[112,92,15],[122,93,15],[119,94,14],[99,96,8],[130,95,6],
     [86,115,9],[78,116,21],[81,117,11],[84,118,11],[72,119,9],[151,112,9],[154,113,11]]){
   r(x,y,len,1,115);r(x+2,y,Math.floor(len*.45),1,90)
  }
  for(const [x,y,n] of [[110,86,16],[91,89,10],[113,89,5],[134,93,6],[78,116,5],[155,112,4]])
   r(x,y,n,1,116)
  // A worn boot heel followed by two separated tread blocks.
  for(const [x,y] of [[121,110],[137,104],[151,111],[169,105],[189,112]]){
   const c=x<170?89:90
   r(x,y,2,3,c);r(x+3,y-1,3,4,c);r(x+6,y,1,2,c)
   p(x+4,y,90);p(x-2,y+2,c)
  }
  for(let x of [16,180])for(let j=0;j<4;j++){
   const xx=x+3+j*11
   const light={88:65,89:66,90:68,91:69,115:67,116:69}
   shaft(xx,62,9,20,-10,light)
   shaft(xx-12,86,9,38,-19,light)
   shaft(xx-33,128,9,14,-7,light)
  }
 }
 function washStation(){
  // A loop of orange wash hose left on the rail with the nozzle tucked in.
  for(let i=0;i<3;i++){
   const x=56+i*3
   for(const [j,c] of [[0,112],[1,97],[2,99],[3,112]])
    pen(c,x+j,159,x+j,146,x+3+j,142,x+10+j,142,x+14+j,146,x+14+j,159)
   r(x+3,143,8,1,101)
  }
  pen(112,78,159,85,152,95,152,99,147)
  pen(99,78,158,85,151,95,151,99,146)
  for(let j=0;j<4;j++)l(97,147+j,105,141+j,[112,116,114,112][j])
  r(104,140,5,4,112);r(105,141,3,1,116)
  // Bracket of filter cylinders and the bent copper feed line.
  for(let x of [171,184]){
   q(x+3,138,7,8,112);r(x+4,139,5,2,76)
   q(x,143,13,22,112);q(x+1,144,11,20,49)
   cols(x+2,146,14,[50,52,53,52,51,50,50,50,49])
   rows(x+1,148,11,[49,67,66,65,49])
   rows(x+1,155,11,[112,115,114,112])
  }
  pen(112,177,138,177,135,186,135,190,138)
  pen(75,178,138,178,136,186,136,189,138)
  // Maintenance card clipped over the grille.
  b(47,39,14,17,72,112);r(49,41,10,13,69);r(51,39,6,3,114);r(52,40,4,1,116)
  for(let j=0;j<3;j++){r(52,44+j*3,5,1,66);p(50,44+j*3,j===2?58:50)}
  // Chimneys silhouetted in the high windows, beyond the slats.
  for(let [x,y] of [[22,20],[49,22],[196,12],[200,19],[218,24]]){
   r(x,y,3,30-y,105);r(x-1,y,5,1,104);r(x,y+2,3,1,108)
   if(x===196){r(197,9,3,2,108);r(199,7,7,2,109);r(204,6,7,1,109)}
  }
  for(let x of [16,180]){
   rows(x,15,44,[112,113]);rows(x,30,44,[112,113])
   for(let i=0;i<3;i++)cols(x+9+i*10,6,29,[112,114])
  }
  for(let x of [18,51,182,212]){l(x+3,7,x,12,110);l(x+5,7,x+4,9,110)}
 }
 function airlock(){
  plaster(89,88);floor(90,89,91)
  washDeck()
  for(let x of [16,180]){
   b(x-3,2,50,37,114,112);b(x,5,44,31,78,112)
   r(x+1,6,42,9,109);r(x+1,15,42,4,110);r(x+1,26,42,9,79)
   for(let i=1;i<43;i++){
    let f=3+Math.floor((Math.sin((i+x)/9)+1)*2)+pick(3)
    r(x+i,35-f,1,f,107);r(x+i,34-pick(3),1,3,105)
   }
   for(let j=0;j<3;j++)cols(x+9+j*10,6,29,[112,114])
   rows(x,15,44,[112,113]);rows(x,30,44,[112,113]);rows(x-4,36,52,[91,114,113,112])
   for(let i=0;i<3;i++){
    rim(x+2+i*14,40,12,18);r(x+4+i*14,43,8,9,112)
    for(let y=44;y<52;y+=3)r(x+5+i*14,y,6,1,115)
    r(x+6+i*14,54,4,1,85)
   }
  }
  for(let x of [0,66,164,230])pipe(x,62,82)
  rim(77,-3,86,62,114)
  for(let x of [80,140]){
   rim(x,2,20,53,113)
   for(let j=0;j<5;j++)r(x+4,5+3*j,12,1,112)
   for(let j=0;j<3;j++)cols(x+4+j*4,21,29,[112,114,115])
  }
  gauge(89,27)
  for(let j=0;j<3;j++){o(150,22+j*10,5,5,112);o(150,22+j*10,3,3,[58,64,53][j]);p(149,21+j*10,[125,67,87][j])}
  b(101,1,38,53,113,112);rim(105,4,30,21);r(108,7,24,15,112)
  q(111,9,18,11,81);o(120,14,6,6,82);o(120,14,5,5,112);o(120,14,3,3,83);o(120,14,2,2,81)
  r(118,12,2,2,119);p(122,16,85);r(128,8,2,2,124)
  rim(107,27,26,23,66);for(let y=31;y<=41;y+=2)r(111,y,18,1,112)
  b(112,44,16,4,52,112);r(114,45,12,1,86)
  for(let x of [75,157])bell(x,51,false)
  // Recessed drain and side jets
  for(let x of [50,160]){
   b(x,65,30,7,114,113);for(let j=0;j<8;j++)r(x+3+j*3,67,2,3,112)
  }
  for(let x of [31,202]){b(x,78,7,56,114,89);for(let y=80;y<133;y+=4)r(x+2,y,3,2,113)}
  edge(false,true);edge(true,true);rail()
  for(let x of [18,198]){rim(x,142,23,24,82);r(x+4,146,15,8,112);for(let y=147;y<154;y+=2)r(x+5,y,13,1,114)}
  washStation()
  emit('kkAirlock11')
 }
 airlock()
 function bench(x,y,W){
  for(let X of [x+2,x+W-6])cols(X,y+4,9,[112,66,72,112])
  rows(x,y,W,[112,78,75,72,112])
  b(x+7,y+4,W-14,7,73,112);r(x+8,y+5,W-16,1,75)
  for(let i=0;i<2;i++)r(x+W/2-8+12*i,y+6,5,2,112)
 }
 function paper(x,y,W,H,C=70){
  r(x+1,y+1,W,H,72);r(x,y,W,H,C);r(x,y,W,1,C+1)
  for(let j=2;j<H-1;j+=2)r(x+1,y+j,W-2-pick(3),1,C-3)
  p(x+3,y,58)
 }
 function books(x,y){
  for(let j=0;j<5;j++){
   let h=6+pick(6)
   b(x+j*3,y-h,4,h,[106,51,66,75,82][j]);r(x+j*3+1,y-h+2,2,1,71)
  }
 }
 function mug(x,y){
  b(x+5,y+2,4,4,72,112);b(x,y,7,8,92,112);r(x+1,y+1,5,1,119);p(x+2,y+3,106);p(x+3,y+4,106)
 }
 function plant(x,y){
  q(x-4,y-6,9,7,72);r(x-3,y-4,7,4,74);r(x-5,y-6,11,2,75)
  for(let [a,b] of [[-4,-7],[3,-8],[0,-12],[-6,-11],[5,-12]]){
   l(x,y-6,x+a,y+b,22);o(x+a,y+b,3,2,22);r(x+a-2,y+b-1,4,1,23);p(x+a-2,y+b,24)
  }
 }
 function lab(){
  plaster(65,64);floor(66,65,67)
  for(let x of [26,79,132]){
   b(x,-5,52,42,43,112);r(x+2,0,48,34,108)
   r(x+2,6,48,28,109);r(x+2,11,48,23,110);r(x+2,19,48,15,78)
   for(let i=2;i<50;i++){let h=10+Math.round(4*Math.cos((x+i)/18))+pick(2);r(x+i,34-h,1,h,106);r(x+i,29-pick(3),1,7,105)}
   for(let i=0;i<3;i++){
    cols(x+12+12*i,0,34,[112,65]);shaft(x-3+12*i,62,10,47,-26,{65:67,66:68,67:69})
   }
   rows(x,8,52,[112,64]);rows(x,20,52,[112,64]);rows(x,34,52,[69,65,72,112])
  }
  for(let x of [4,16,218,230])pipe(x,62,50)
  cable(24,-3,94,-1,9,112);cable(24,-3,94,-1,12,72);cable(122,0,222,-6,12,112)
  b(160,8,52,34,75,112);b(162,10,48,30,72,73)
  for(let [x,y,w,h] of [[164,13,12,10],[179,14,17,19],[168,24,14,13],[196,18,10,15],[190,12,11,8]])paper(x,y,w,h)
  r(181,17,12,2,58);r(182,20,6,5,64);l(178,28,188,21,58);l(188,21,200,27,58)
  for(let x of [17,79,151])bench(x,50,x==79?72:62)
  books(21,50);plant(39,48);books(192,50);mug(176,42);paper(156,45,17,5)
  // The little family portrait has its own pool of amber light.
  b(46,29,21,21,75,112);b(48,31,17,17,84,72)
  for(let [x,y,c,h,t] of [[51,36,44,41,50],[58,36,43,40,106],[55,40,44,40,76]]){
   q(x-1,y-2,6,7,h);r(x,y,4,4,c);p(x,y+1,40);p(x+3,y+1,40);r(x-1,y+4,6,47-y-4,t)
  }
  r(49,32,3,1,86);p(49,33,86)
  rim(107,27,27,21,68);q(110,29,21,15,112);q(111,30,19,13,48)
  pen(85,112,37,115,37,117,32,120,40,122,34,125,37,128,37);p(112,31,86)
  r(127,45,3,1,24);b(106,47,29,4,91,112);r(109,48,18,1,64)
  rim(87,34,17,16);gauge(95,37);mug(138,42)
  for(let x of [56,146]){
   r(x,0,2,15,112);q(x-3,12,8,7,112)
   for(let i=0;i<6;i++)r(x-4-i,16+i,10+i*2,1,i==5?72:74)
   r(x-7,20,16,1,101);r(x-5,21,12,2,62);r(x-3,22,8,2,63)
  }
  edge(false);edge(true,true);rail()
  // A second bench crops the near edge.
  bench(16,151,64);books(28,151);paper(50,144,19,8);mug(18,143)
  bench(164,151,58);plant(208,151);rim(171,139,23,12);r(174,142,17,6,112);r(176,144,8,1,85);r(176,146,5,1,52)
  // Low sun breaks at the lower sash. The last patch runs up to the
  // worktop. Fade the far end by a step before it hits the sill.
  for(let x of [26,79,132])for(let i=0;i<3;i++){
   shaft(x-31+i*12,113,10,20,-11,{65:66,66:67,67:68})
  }
  // Mats worn smooth where the crew stand at the bench. The central
  // insert has a nick at the right corner and one missing brass tack.
  for(let x of [49,98,169]){
   const width=x===98?47:36
   for(let j=0;j<23;j++){
    let off=j===0||j===22?2:0
    for(let i=off;i<width-off;i++){
     const u=x+i,v=66+j,lit=a[u+240*v]>=68
     const edge=!j||j===22||i===off||i===width-off-1
     const rib=j%3===1&&i>3&&i<width-4&&(j<7||j>16)
     if(j>19&&i>width-4&&x===98)continue
     p(u,v,edge?(lit?66:64):lit?(rib?66:67):(rib?64:65))
    }
   }
   for(let u of [x+2,x+width-4])for(let v of [68,86])if(x!==98||u<140||v===68)p(u,v,68)
  }
  // Survey clock clipped to the intake. The mains lead dips behind
  // the bench, emerging at the chair before returning to the conduit.
  o(13,22,11,11,112);o(13,21,10,10,66);o(13,21,9,9,48);o(13,21,8,8,93)
  for(let n=0;n<12;n++)p(13+Math.round(7*Math.cos(n*Math.PI/6)),21+Math.round(7*Math.sin(n*Math.PI/6)),65)
  pen(49,9,19,13,21,16,15);r(12,20,2,2,97)
  pen(64,27,60,27,70,34,76,39,76,43,72,43,66,39,64,35,68,35,73,40,79,49,79,51,76)
  pen(65,28,61,28,70,34,75,39,75)
  b(48,75,6,4,114,64);r(49,75,3,1,91)
  // An open receiver under repair on the near worktop. Its tuning
  // dial and the spring of loose solder catch the last window light.
  bench(81,151,81)
  b(92,139,23,13,66,112);b(94,141,19,9,49,112)
  for(let u of [96,100,104])cols(u,142,6,[74,76,73])
  r(108,143,3,4,85);r(95,149,11,1,115)
  pen(98,90,141,85,137,81,141,84,145,91,145,94,148)
  o(134,147,7,3,112);q(128,139,13,9,74)
  for(let y of [139,142,145])rows(128,y,13,[98,100,97])
  o(134,138,7,2,114);o(134,137,6,1,116);r(132,137,5,1,48)
  pen(116,134,138,136,135,143,135,146,138,146,144,151,147,157,147)
  emit('kkLab11')
 }
 lab()
 function hall(){
  plaster(114,113);floor(89,88,90)
  for(let x of [6,22,205,221])pipe(x,61,x==6||x==221?98:114)
  for(let x of [36,148]){
   b(x,14,57,19,49,112);b(x+2,16,53,15,48,112)
   for(let i=0;i<3;i++){
    r(x+4+i*17,18,15,10,50);r(x+4+i*17,18,15,3,51);r(x+5+i*17,18,10,1,52)
    for(let j=0;j<3;j++)l(x+5+i*17+j*5,23,x+8+i*17+j*5,20,51)
   }
   for(let j=0;j<2;j++)rows(x,39+j*8,55,[112,115,114,113,112])
  }
  cable(30,0,98,1,9,112);cable(30,0,98,1,11,113);cable(138,0,214,0,14,112)
  rim(86,1,68,62,65);b(91,8,58,53,113,112)
  for(let x of [93,121]){
   b(x,11,27,49,114,112);r(x+2,12,23,1,115)
   b(x+4,15,19,39,113,112)
   for(let i=0;i<3;i++)cols(x+6+5*i,17,36,[115,114,114,113])
   for(let y of [16,50]){rim(x==93?88:139,y,13,7);bolt(x==93?91:146,y+2)}
   rows(x+1,32,25,[112,115,114,114,113,112])
  }
  for(let x of [85,149])cols(x,6,54,[112,91,65,64,112])
  for(let y of [8,57])for(let x of [86,150])bolt(x,y)
  wheel(120,35);bell(114,2,true)
  rows(89,60,63,[112,114,113,112]);for(let j=0;j<8;j++){r(91+j*8,61,4,1,101);r(90+j*8,62,4,1,75)}
  rim(39,26,23,33,114);b(42,29,17,12,112,112)
  for(let j=0;j<3;j++)r(44,31+j*3,12,1,51)
  for(let j=0;j<3;j++){r(44+j*5,45,3,6,112);r(44+j*5,45+(j?0:3),3,3,j?91:58)}
  rim(168,36,24,24,65);r(172,40,16,16,113)
  for(let i=0;i<5;i++)r(173,41+3*i,14,1,115)
  for(let x of [35,194])bell(x,6,false)
  edge(false,true);edge(true,true);rail();rows(0,149,240,[112,52,50,49,48,112])
  for(let x of [10,57,176,224])rim(x,146,6,11)
  // Old yellow no-storage hatching along the swing of the service
  // doors. Keep both the moving panels and the debris footprint clear.
  for(let j=0;j<31;j++){
   const off=Math.floor(j/3)
   for(let i=0;i<56+2*off;i++){
    let u=92+i-off,v=65+j,k=u+240*v,c=a[k]
    if(i<2||i>=54+2*off||j>=29)c=65
    else if((i-off*2+Math.floor(j*.8)+64)%14<4)c=c===88?64:65
    else if(c===89)c=114
    if((i*37+j*13)%43>1)a[k]=c
   }
  }
  // Wall-hung shop coat, its sleeves left folded over a peg.
  b(166,28,27,3,73,112);r(178,26,3,6,112)
  stamp(169,29,`
      .......#rr#........
      .......#rs#........
      ......#ssss#.......
      ....##shhhhs##.....
      ..##mmswwssmmm##...
      .#hhhmmswsmmmms#...
      .#hmmmswsmmmsmms#..
      #hmmsmmsmmhhsmmms#.
      #hmmsmmsmmmmssmmms#
      #hmssmmsmmmms.smm#.
      #hmssmmsmmmms.mms#.
      #hms#hmsmmmmsmms#..
      #hmshhmsmssshms#...
      #hmsmhhsmshhmss#...
      #smsmhhsmmhhmms#...
      #sssmmmsmmmmms#....
      .#s#mmmsmmhmms#....
      ...#hmmsmmhmms#....
      ...#hmmsmmhmms#....
      ...#hmmsmmhmms#....
      ...#hmmsmmhmms#....
      ...#hmmssmhmms#....
      ...#hmmssmhmmm#....
      ...#hmmssmmhmm#....
      ...#ssssssssss#....
      ....##########.....
  `,{'#':112,m:82,h:83,s:81,w:116,r:75})
  // Hasty grease-pencil diagram on the left service window.
  for(let u of [61,66,71,76])l(u,26,u+3,23,52)
  pen(53,63,21,69,21,73,25,82,21);p(82,22,53)
  // A spliced power lead runs back to the west wall. A channel
  // under the raised pipe catches one last stripe of reflected light.
  for(let j=0;j<5;j++)pen([88,112,115,114,112][j],22,159-j,39,142-j,57,142-j,64,148-j,80,148-j,93,159-j)
  cols(46,137,6,[112,75,74,112,98,100,98,112])
  rows(148,139,61,[88,114,89])
  for(let i=0;i<7;i++)r(153+8*i,140,4,1,115)
  emit('kkHall11')
 }
 hall()
 function fence(x,y,N,H){
  for(let i=0;i<N;i++)for(let j=0;j<H;j++)if(!(i+j&7)||!(i-j&7))p(x+i,y+j,113)
  rows(x,y,N,[112,115,113,112]);rows(x,y+H-3,N,[112,114,112])
  for(let i=0;i<N;i+=26)cols(x+i,y-5,H+6,[112,114,113,112])
 }
 function way(){
  start(240,160,112)
  for(let j=0;j<7;j++)for(let x=j%2?-9:3;x<240;x+=23){
   let y=j*9,C=[48,49,49,114,48][pick(5)]
   q(x,y,22,8,C);r(x+2,y,17,1,50);r(x+1,y+1,1,5,114)
   grain(x+3,y+2,13,5,4,113)
  }
  floor(49,48,50)
  for(let x of [8,51,182,222])pipe(x,60,113)
  // A cut through the old masonry. Distant mist and leafless trees.
  b(75,-5,90,63,113,112);b(80,-2,80,60,110,112)
  for(let j=0;j<6;j++)r(81,j*6,78,6,[108,109,110,78,71,93][j])
  r(81,36,78,21,53)
  for(let i=0;i<18;i++){
   let x=81+pick(77),h=5+pick(10);r(x,36-h,1,h,67)
   l(x,32,x-3,27,67);l(x,29,x+3,25,67)
  }
  for(let [x,k] of [[88,1],[153,-1],[101,1],[135,-1]]){
   for(let j=0;j<3;j++)pen(105,x+j,42,x+j,27,x+3*k+j,18,x+2*k+j,6)
   pen(105,x+2,26,x+11*k,15,x+12*k,9,x+15*k,5)
   pen(105,x+4*k,18,x-5*k,12,x-6*k,8)
   pen(105,x+10*k,16,x+14*k,14,x+17*k,10)
   pen(105,x+2*k,7,x+5*k,4,x+5*k,0)
  }
  for(let j=0;j<13;j++)r(81,j*2+31,78,3,[93,53,53,52,52,51,51,50,50,49,49,48,48][j])
  rows(78,57,84,[112,51,50,48])
  for(let x of [69,159]){
   for(let i=0;i<5;i++){rim(x,i*12,12,12,49);grain(x+3,i*12+3,4,6,3,48)}
  }
  for(let j=0;j<63;j+=7)rows(110,j,21,[112,76,74,112])
  for(let x of [107,128]){
   cols(x,0,63,[112,76,75,73,112])
   for(let y=2;y<62;y+=14)bolt(x+2,y)
   shaft(x,65,5,38,-16,{50:49,49:48,48:113})
  }
  shaft(78,62,80,68,-27,{48:49,49:50,50:51});shaft(83,62,70,42,-17,{49:50,50:51,51:52})
  fence(4,30,64,31);fence(173,30,64,31)
  cable(7,-2,71,-2,18,112);cable(158,-1,239,-4,16,112)
  b(29,30,18,18,71,112);q(31,32,14,14,58);r(33,38,10,2,71)
  edge(false);edge(true);fence(0,146,240,19)
  for(let i=0;i<52;i++){
   let x=pick(2)?17+pick(36):175+pick(43),y=64+pick(75)
   o(x,y,3,1,48);r(x-2,y-1,4,1,pick(2)?50:114)
  }
  // Cast the ladder rungs through the low mist. Boot scuffs and
  // rainwater pick out the exit without adding another usable prop.
  for(let j=0;j<6;j++){
   const y=65+j*8,x=108-Math.floor(j*3.3)
   for(let i=0;i<18;i++)for(let k=0;k<2;k++){
    let c=a[x+i+(y+k)*240];if(c>=50&&c<=52)p(x+i,y+k,c-1)
   }
  }
  for(const [x,y,n] of [[82,118,14],[91,119,19],[93,120,12],[108,117,5],[115,119,5],[127,123,4],[110,90,7],[112,91,12]]){
   p(x-1,y+1,50);r(x,y,n,1,51);r(x+1,y,n>>2,1,52)
  }
  emit('kkWay11')
 }
 way()
 // Debris is a separate plate, not a permanent change to the service hall.
 // Draw at (40,60), with index zero transparent. The broken duct follows
 // the column of the panel above, then spills onto the walkable floor.
 function debris(){
  start(54,86,0)
  function stone(x,y,W,H,C){
   q(x+1,y+2,W+1,H,88);q(x,y,W,H,112);q(x+1,y+1,W-2,H-2,C-1)
   r(x+2,y+1,W-5,Math.floor(H*.45),C)
   r(x+2,y+1,W-6,1,C+1);l(x+W-5,y+1,x+W-2,y+4,C)
   if(W>=12){r(x+3,y+2,4,1,C+2);p(x+5,y+4,C-1);p(x+6,y+4,C-1)}
   if(H>=10){
    pen(C-2,x+3,y+H-2,x+6,y+H-5,x+6,y+H-8)
    for(let i=0;i<4;i++)r(x+i,y+H-1-i,2,i+1,113)
   }
   if(W>14)l(x+2,y+4,x+W-5,y+2,C+1)
  }
  r(10,2,29,76,112)
  for(let j=0;j<9;j++){
   for(let i=0;i<3;i++)stone(4+i*12+pick(5),j*8+pick(4),10+pick(11),8+pick(7),pick(2)?66:90)
  }
  for(let [x,y] of [[1,3],[40,52],[36,25],[8,30],[26,71],[1,58],[28,36]])stone(x,y,13,9,67)
  // Torn pipe, two timber splinters and a diagonal girder.
  for(let i=0;i<10;i++)l(19+i,0,20+i,23,[112,49,51,52,51,51,50,49,48,112][i])
  o(24,23,6,4,112);o(24,23,5,3,51);o(24,24,4,2,112)
  for(let i=0;i<4;i++)l(4+i,47,27+i,66,[112,75,73,72][i])
  for(let i=0;i<7;i++)l(36+i,11,8+i,64,[112,116,114,113,114,114,112][i])
  for(let j=0;j<4;j++)bolt(35-j*7,17+j*13)
  for(let [x,y,W,H,C] of [[11,49,14,12,90],[21,55,20,14,66],[8,62,20,13,90],[23,72,12,8,66],[37,65,12,9,90],[32,4,10,7,67]])stone(x,y,W,H,C)
  for(let i=0;i<11;i++){let x=pick(2)?1+pick(6):46+pick(6),y=2+pick(80);r(x,y,3,2,88);r(x,y,2,1,91)}
  emit('kkBreak11')
 }
 debris()
 // Ravenholm reveal. The one lit window is the vanishing point. Keep the
 // names and chapter title off the painting for the engine's dialogue box.
 function beyond(){
  start(240,160,81)
  for(let [x,y,W,H,C] of [[101,47,96,41,82],[126,50,56,26,83],[126,54,42,20,115],[126,63,37,17,90]])o(x,y,W,H,C)
  for(let i=0;i<26;i++){
   let x=pick(243),y=pick(44),W=7+pick(40)
   r(x,y,W,1,81);r(x-8,y+1,W,1,81)
  }
  // More distant roofs, church tower and smoke stacks.
  for(let x=28;x<213;x+=13){
   let y=48+pick(13);r(x,y,15,40,81);l(x-3,y+1,x+6,y-5,81);l(x+6,y-5,x+16,y+1,81)
   for(let i=0;i<5;i++)r(x+i,y-i,14-2*i,2,81)
   if(!pick(3))r(x+11,y-13,3,12,81)
  }
  r(122,37,9,24,81)
  for(let j=0;j<7;j++)r(126-j,22+j*2,1+j*2,3,81)
  r(126,17,1,7,81);r(124,19,5,1,81)
  r(0,66,240,94,113)
  // Path. Foreshortened cobbles, a faint reflection from the courtyard lamp.
  for(let j=0;j<92;j++){
   let x=126-Math.floor(j*1.16)+pick(4),W=6+2*j
   r(x,j+68,W,1,114);r(x+3,j+68,Math.floor(W*.6),1,89)
   for(let k=0;k<5;k++)r(x+pick(W),68+j,1+pick(2+Math.floor(j/8)),1,k==1?65:114)
   if(j<26)r(125+pick(9)-5,j+69,1+pick(7),1,j<9?44:66)
  }
  b(109,56,35,13,80,112);r(121,57,11,13,73);r(124,58,6,11,75);o(127,58,3,3,101);o(127,58,1,1,63)
  rows(106,55,38,[112,88,112]);r(124,64,1,6,72);r(125,64,4,1,72)
  function houses(x,y,k,W,C){
   for(let i=0;i<W;i++){
    let Y=y+Math.floor(i*.3),B=108-Math.floor(i*.26),u=x+i*k
    r(u,Y,1,B-Y,C);r(u,B-17,1,17,114)
    r(u,Y-2,1,2,C+1);r(u,Y,1,3,112);r(u,Y+20-Math.floor(i*.11),1,2,112)
    r(u,B-19,1,2,112);r(u,B-17,1,1,115);r(u,B-4,1,4,113)
    for(let j=0;j<3;j++)if(pick(3)==0)r(u,B-16+pick(10),1,1+pick(4),113)
   }
   for(let i=6;i<W-3;i+=18){
    let X=x+i*k,Y=y+Math.floor(i*.3)+5,H=12-Math.floor(i*.14)
    if(H<4)break
    b(X-4,Y,8,H,112,80);r(X-1,Y+1,1,H-1,113);r(X-3,Y+3,6,1,113)
    r(X-4,Y+H,8,1,114)
    if(i<63){b(X-5,Y+22,10,H,112,80);r(X-1,Y+22,1,H,113)}
   }
  }
  houses(0,12,1,110,88);houses(239,-3,-1,93,80)
  for(let x of [168,212]){
   let y=Math.floor(108-(239-x)*.26)
   cols(x,0,y-3,[112,114,113,112]);r(x-1,40,6,3,112)
  }
  // Cast-iron window sashes diminish towards the gate.
  for(let i=0;i<5;i++){
   let x=83+i*6, y=50+i,W=i<2?5:3
   b(x,y,W,9-i,112,113);r(x,y+9-i,W,1,89)
  }
  for(let i=0;i<5;i++){
   let x=146+i*8,y=39-2*i
   b(x,y,5,9+i,112,113);r(x,y+9+i,5,1,114)
  }
  b(216,40,19,39,112,113);r(219,43,12,32,113);cols(222,43,31,[112,113,112,113,112]);r(218,51,15,1,112);r(218,62,15,1,112)
  rows(215,78,21,[114,112]);r(195,51,6,8,65);r(198,51,1,9,112);r(195,54,6,1,112)
  for(let j=0;j<6;j++)l(104+j,64,104+j,80,113);r(105,62,4,1,114)
  // Narrow shed and its single cold caged lamp.
  r(19,57,43,42,112);r(20,58,28,40,113)
  for(let i=0;i<7;i++)cols(20+i*4,61,34,[49,50,49,48])
  for(let i=0;i<31;i++)r(17+i,59-Math.floor(i*.4),1,7,112)
  for(let j=0;j<9;j++)l(19+j,59+j,48+j,48+j,112)
  for(let i=0;i<32;i++)r(15+i,53-Math.floor(i*.12),1,10,[51,50,49,49][i%4])
  pen(113,14,63,46,59,65,61);l(15,53,47,49,53);r(28,62,9,2,86);r(30,62,5,1,95)
  r(24,75,15,23,48);r(26,77,11,21,113);r(34,86,2,1,53)
  cable(0,8,166,26,17,112);cable(0,8,166,28,22,112)
  // The leafless tree is intentionally crooked and uneven.
  for(let i=0;i<6;i++)pen(112,187+i,100,186+i,74,181+i,60,178+i,36,172+i,19)
  for(let i=0;i<3;i++){
   pen(112,181+i,54,169+i,39,150+i,34,139+i,24)
   pen(112,182+i,44,192+i,31,193+i,21,203+i,5)
  }
  for(let pts of [[172,21,159,11,156,2],[175,20,178,13,174,4],[160,36,151,23,151,17],[146,30,135,27,130,21],[193,24,188,14,191,4],[198,14,209,11,214,5],[188,34,202,28,206,21],[140,25,139,16,135,12],[181,51,170,46,166,42]])pen(112,...pts)
  for(let [x,y] of [[39,9],[57,14],[91,19],[96,15]])pen(112,x-3,y-2,x-1,y-1,x,y+1,x+2,y-1,x+4,y-1)
  // Broken fence and windblown weeds in the near silhouette.
  for(let i=0;i<2;i++)l(0,105+i,83,84+i,112)
  for(let i=0;i<8;i++)r(4+i*11,98-i*3,3,20,112)
  for(let j=0;j<135;j++){
   let x=pick(2)?pick(84):161+pick(79),y=84+pick(41)
   l(x,y,x+pick(7)-3,y-1-pick(8),y>100?112:48)
  }
  for(let i=0;i<75;i++){
   let x=pick(2)?pick(83):162+pick(78),y=99+pick(23)
   if(x<50||x>195)y-=pick(8)
   r(x,y,2+pick(5),1,pick(2)?49:48)
  }
  for(let i=0;i<8;i++){
   let x=67+pick(16),y=79+pick(12)
   l(x,y,x-1-pick(3),y-2-pick(3),114)
  }
  for(let i=0;i<3;i++)pen(112,78+i,93,81+i,80,80+i,68)
  pen(112,81,68,87,60,90,48);pen(112,81,69,77,62,72,57,71,53)
  pen(112,80,72,89,67,93,61,97,59)
  for(let j=0;j<10;j++)l(184-j,85+j,216,80+j,112)
  for(let i=0;i<10;i++)r(185+3*i,80+pick(4),1,6,113)
  r(0,123,240,37,112)
  emit('kkBeyond11')
 }
 beyond()
})()
