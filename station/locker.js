// Looking into the vacant suit rack. Its glass has swung clear of the
// centre. The hands enter at y=88 and the readout sits over the sill.
;(()=>{
 start(240,160,112)
 const rows=(x,y,u,C)=>C.forEach((c,j)=>r(x,y+j,u,1,c))
 const cols=(x,y,v,C)=>C.forEach((c,i)=>r(x+i,y,1,v,c))
 const screw=(x,y)=>{
  stamp(x-1,y-1,'.kk. kddk kssk .gg.',{k:48,d:113,s:50,g:52})
 }
 // Pressed steel shell. The cool footlight reflects in the lower curve.
 r(42,0,156,120,49)
 r(58,0,124,120,50)
 r(71,0,98,112,49)
 r(78,0,84,112,114)
 for(let [x,y,u,v,c] of [[52,61,136,53,50],[45,84,150,30,51],[69,61,101,50,49]])r(x,y,u,v,c)
 for(let j=0;j<41;j++){
  let dx=Math.min(51,15+j*3),dy=Math.min(51,8+j*2)
  r(120-dx,70+j,2*dx,1,50)
  if(j<30&&j>8)r(120-dy,70+j,2*dy,1,51)
 }
 rows(45,54,150,[48,112,112,48,49,51])
 for(let x of [67,171]){
  cols(x,0,54,[48,51]);cols(x,60,54,[49,52])
  for(let y of [47,66,105])screw(x+(x<120?6:-6),y)
 }
 for(let [x,y,u] of [[77,11,6],[82,10,5],[75,13,3],[161,47,5],[83,94,3],
    [88,95,4],[90,86,2],[72,100,3],[156,83,7],[152,84,2],[101,106,6]]){
  r(x,y,u,1,y<60?48:50);r(x,y+1,u-1,1,y<60?50:52)
 }
 // Louvres below the right shoulder. The openings narrow in shadow.
 q(121,81,32,38,49);q(122,79,30,39,48)
 rows(124,79,26,[53,52,51,50])
 r(123,81,1,30,51);r(150,81,1,32,50)
 for(let y=84;y<111;y+=5)rows(125,y,24,[112,48,48,50,51])
 // The round recessed coupling casts a long shadow under its lip.
 const disc=(y,R,c)=>o(120,y,R,R,c)
 disc(48,32,48);disc(45,32,112)
 disc(41,33,112);disc(41,32,49);disc(40,31,51)
 disc(41,30,48);disc(42,29,112)
 // Short teeth on the outer rim. Their top planes pick up the lamp.
 for(let dy=-29;dy<=29;dy++)for(let dx=-29;dx<=29;dx++){
  let d=dx*dx+dy*dy
  if(d>29*29||d<26*26||Math.cos(28*Math.atan2(dy,dx))<-.3)continue
  let c=dy<-7?50:dy<10?49:48
  p(120+dx,41+dy,c+(d>28*28?1:0))
 }
 disc(41,25,112);disc(42,23,48);disc(43,22,49)
 disc(42,21,112);disc(42,19,114);disc(43,18,113)
 disc(45,15,48);disc(43,13,49);disc(42,12,50);disc(44,10,48)
 disc(45,8,112);disc(45,5,113);disc(44,4,50);disc(45,3,112)
 r(119,44,3,2,113)
 for(let x=98;x<=124;x++)for(let y=8;y<25;y++){
  if(a[x+w*y]===51)p(x,y,x<106||x>119?52:53)
 }
 stamp(109,24,'........aaaa ...aaaaa.... aaa.........',{a:50})
 r(116,32,4,1,51)
 // Curved foot tray and heavy anti-slip bars converging on the rear ledge.
 for(let y=110;y<160;y++){
  let d=y-110,u=70+Math.floor(d*1.5)
  r(120-u,y,2*u,1,d<2?48:d<4?50:d<6?52:d<8?51:d<11?50:49)
  if(d<11)continue
  let span=62+d
  for(let i=-8;i<=8;i++){
   let x=120+Math.round(i*span/8),W=4+Math.floor(d/13)
   r(x,y,W,1,d>31?113:48);p(x+W,y,d>30?50:51)
  }
 }
 rows(29,127,182,[51,50,49,48])
 rows(13,140,214,[51,50,49,48,48])
 rows(0,156,240,[50,49,48,112])
 for(let side of [0,1]){
  const X=(x,u=1)=>side?240-x-u:x
  const S=(x,y,u,v,c)=>r(X(x,u),y,u,v,c)
  const Q=(x,y,u,v,c)=>q(X(x,u),y,u,v,c)
  const C=(x,y,v,C)=>C.forEach((c,i)=>S(x+i,y,1,v,c))
  // Splayed inner runner, white strip lights and the open sliding glass.
  for(let y=0;y<160;y++){
   let t=Math.max(0,y-82),x=50-Math.floor(t*t/115)
   S(0,y,x+1,1,48)
   C(x,y,1,[112,114,50,51,52,51,50,48,49])
   if(y>88)C(x+1,y,1,[51,52,53,52,51,51,50,51])
  }
  C(0,0,160,[112,113,113,112,48,49,49,50,51,51,50,48,112,112,48,49,50,51,51,50,48,112])
  S(22,0,20,115,49);S(24,0,14,115,50)
  C(26,0,115,[51,52,53,53,86,85,53,52,51,51,50])
  S(29,7,2,35,118);S(30,13,1,19,119)
  S(29,57,1,13,118);S(29,83,2,22,118)
  S(17,4,1,38,52);S(18,12,1,19,53)
  S(8,78,2,51,52);S(9,79,1,23,53);S(9,108,1,12,53)
  for(let y of [5,45,76,109]){
   S(21,y,21,7,48);S(22,y,19,3,50);S(26,y,10,1,53)
   S(25,y+3,13,1,49);S(27,y+5,9,1,112)
  }
  // The two upper catches are open. Copper wear at their ends echoes
  // the orange armour without competing with the illuminated chest cell.
  for(let y of [18,66]){
   Q(35,y+3,28,20,48);Q(37,y,21,20,112)
   Q(38,y+1,19,16,50);S(40,y+1,15,1,52)
   C(40,y+2,14,[51,49,48,112,112,48,48,49])
   Q(44,y+4,25,11,112);S(45,y+5,23,6,114)
   S(45,y+5,21,2,115);S(46,y+5,14,1,116)
   S(48,y+11,17,2,48);S(52,y+8,5,1,48)
   Q(59,y+2,12,14,112);Q(60,y+3,10,11,72)
   S(61,y+3,8,3,76);S(62,y+3,6,1,78)
   S(60,y+6,7,5,75);S(67,y+6,2,4,74)
   S(62,y+7,3,3,72);S(62,y+10,2,1,76)
   screw(X(42),y+10)
  }
 }
 // Slanted light through the glass. Remap the existing material colours
 // along a few broad bands, reserving white for tiny particles of dust.
 const glow={112:113,113:49,114:50,48:49,49:50,50:51,51:52,52:53,53:86}
 for(let y=0;y<122;y++)for(let x=0;x<240;x++){
  let u=x+Math.floor(y*0.55)
  if((u>138&&u<158)||(u>162&&u<166)||(u>175&&u<185)){
   let k=y*w+x
   a[k]=glow[a[k]]??a[k]
  }
 }
 for(let [x,y,c] of [[139,7,53],[155,14,52],[128,24,53],[160,31,86],[158,33,53],
    [151,48,52],[145,61,85],[109,65,52],[102,70,53],[128,76,53],[100,84,86],
    [93,89,53],[117,98,53],[87,112,53],[133,6,52],[72,35,52],[80,51,53],[164,15,53]]){
  p(x,y,c)
 }
 emit('hevInterior')
})()
