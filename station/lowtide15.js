// The tide line. Three opaque 240 × 160 LCD planes in west-to-east order.
// Keep everything solid north of the wet sand. The field renderer owns the
// platform outlines, contacts, actors and foreground cliffs from row 57 on.
'use strict'
module.exports=function lowTide(){
 const W=240,H=160,rooms=[]
 let a,seed,room
 function next(n){seed=seed*16807%2147483647;return seed%n}
 function px(x,y,c){
  if(x>=0&&x<W&&y>=0&&y<H)a[x+W*y]=c
 }
 function box(x,y,w,h,c){
  const u=Math.max(x,0),v=Math.min(x+w,W)
  if(u>=v)return
  for(let j=Math.max(y,0);j<Math.min(y+h,H);j++)a.fill(c,u+W*j,v+W*j)
 }
 function rows(x,y,w,...colors){colors.forEach((c,i)=>box(x,y+i,w,1,c))}
 function cols(x,y,h,...colors){colors.forEach((c,i)=>box(x+i,y,1,h,c))}
 function line(c,...v){
  for(let j=2;j<v.length;j+=2){
   const x=v[j-2],y=v[j-1],u=v[j]-x,t=v[j+1]-y,n=Math.max(Math.abs(u),Math.abs(t),1)
   for(let i=0;i<=n;i++)px(x+Math.round(i*u/n),y+Math.round(i*t/n),c)
  }
 }
 function plane(c,...v){
  const levels=v.filter((_,i)=>i&1)
  for(let y=Math.min(...levels);y<Math.max(...levels);y++){
   const hits=[]
   for(let i=0,j=v.length-2;i<v.length;j=i,i+=2){
    if((v[i+1]>y)===(v[j+1]>y))continue
    hits.push(Math.round(v[i]+(v[j]-v[i])*(y-v[i+1])/(v[j+1]-v[i+1])))
   }
   hits.sort((x,X)=>x-X)
   for(let i=0;i<hits.length;i+=2)box(hits[i],y,hits[i+1]-hits[i],1,c)
  }
 }
 function disc(x,y,c,profile){
  profile.forEach((w,i)=>{
   box(x-w,y-profile.length+1+i,w*2+1,1,c)
   box(x-w,y+profile.length-1-i,w*2+1,1,c)
  })
 }
 function stamp(x,y,art,ink,reverse=false){
  for(const [j,row] of art.trim().split(/\s+/).entries()){
   for(let i=0;i<row.length;i++)if(row[i]!=='.'){
    const c=ink[row[i]]
    if(!c)throw Error('Unmapped tide colour '+row[i])
    px(x+(reverse?row.length-i-1:i),y+j,c)
   }
  }
 }
 // A broken triangular crest, broad flat foot and a sunward hooked edge.
 function bank(x,y,s,lit,half,shade){
  const width=s*3
  plane(half,x-width-5,y,x-width+3,y-1,x-2*s,y-3,x-s-3,y-4,x-s,y-7,
        x-1,y-s-2,x+3,y-s-2,x+s,y-5,x+s+5,y-5,x+2*s,y-3,
        x+2*s+5,y-3,x+width-2,y-1,x+width+11,y,x+width-2,y+2,x-width+7,y+2)
  line(lit,x-2*s-3,y-3,x-2*s,y-3,x-s-3,y-4,x-s,y-7,x-1,y-s-2,x+3,y-s-2)
  box(x-s+1,y-6,4,1,lit)
  box(x-width-8,y,2*s+4,1,lit)
  box(x-2*s+4,y+1,3*s,1,shade)
  box(x+s+2,y+1,s*2+3,1,shade)
  box(x+width+5,y-1,9,1,half)
  box(x+width+17,y,4,1,half)
 }
 function bird(x,y,n,c){
  line(c,x-n-2,y-1,x-n,y-2,x-1,y-1,x,y+1,x+2,y-1,x+n+1,y-2)
  if(n>3){box(x-3,y-1,3,1,c);box(x+2,y-2,2,1,c);px(x+6,y-1,c)}
 }
 function headlands(y){
  const haze=[116,90,42][room],near=[115,115,56][room],tree=[50,27,26][room]
  // Keep a strip of open water between the distant capes.
  plane(haze,0,y-8,17,y-9,29,y-6,42,y-6,65,y-1,78,y,78,y+2,0,y+2)
  plane(haze,137,y,156,y-2,173,y-5,181,y-4,197,y-8,213,y-6,226,y-11,240,y-10,240,y+2,137,y+2)
  plane(near,0,y-4,13,y-6,23,y-3,39,y-2,48,y+1,0,y+1)
  plane(near,171,y+1,185,y-1,197,y-2,203,y-5,221,y-6,226,y-4,240,y-5,240,y+1)
  for(const [x,h] of [[1,4],[7,2],[10,4],[14,2],[205,1],[208,3],[210,4],[215,2],[216,5],[219,3],[227,3],[230,2],[237,4]]){
   box(x,y-4-h,1,h+2,near)
   if(h>2)box(x-1,y-2-h,3,h-2,near)
  }
  box(0,y,18,2,tree);box(18,y+1,12,1,tree)
  box(198,y+1,42,1,tree);box(212,y,28,1,tree)
 }
 function sky(){
  if(room===0){
   box(0,0,W,7,84);box(0,7,W,6,85);box(0,13,W,6,86);box(0,19,W,5,94)
   bank(7,12,8,119,118,117);bank(128,13,5,119,118,86)
   bank(215,10,9,63,94,117)
   box(134,15,39,1,94);box(115,16,14,1,94)
   box(165,7,19,1,118);box(183,6,9,1,118)
  }else if(room===1){
   box(0,0,W,6,116);box(0,6,W,5,117);box(0,11,W,5,71);box(0,16,W,8,7)
   bank(91,10,6,94,71,45);bank(197,13,8,94,71,45)
   bank(17,8,5,94,71,45)
   disc(46,16,63,[2,4,5,6,6,7,7,7])
   box(23,15,19,1,7);box(30,16,7,1,7);box(49,19,21,1,7)
   box(63,13,12,1,94);box(6,11,17,1,94)
  }else{
   box(0,0,W,5,27);box(0,5,W,5,4);box(0,10,W,5,67);box(0,15,W,5,109);box(0,20,W,6,110)
   plane(36,0,3,14,2,28,3,33,5,64,6,53,7,34,7,20,9,0,9)
   line(109,0,9,15,9,19,8,38,8,43,7)
   bank(121,10,6,42,4,109);bank(217,9,8,42,4,109)
   box(59,10,18,1,109);box(80,9,9,1,109);box(101,14,22,1,110)
   disc(66,23,62,[2,5,6,7,8,8,9,9,9,9])
   disc(66,23,79,[2,4,5,6,7,7,8,8,8])
   box(42,16,22,1,110);box(38,17,12,1,110);box(68,20,14,1,110)
   box(71,21,5,1,110);box(88,20,12,1,110)
   px(19,2,118);px(84,4,94);px(185,3,71);px(133,1,94)
  }
  headlands([22,22,24][room])
 }
 function water(){
  const y=room===2?26:24,sun=[168,46,66][room]
  const [glow,far,mid,near,edge,lip]=[[86,84,18,19,52,86],[94,116,51,18,51,94],[109,42,27,82,115,69]][room]
  box(0,y,W,28,far);box(0,y,W,1,glow)
  box(0,y+4,W,8,mid);box(0,y+12,W,13,near)
  box(0,y+18,W,10,edge)
  for(let j=2;j<24;j++){
   const base=j<4?far:j<12?mid:j<18?near:edge
   const light=j<4?glow:j<12?far:j<18?edge:lip
   let x=next(6)-5
   while(x<W){
    let n=2+next(5)+(j>>2)
    if(next(3)!==0)box(x,y+j,n,1,light)
    if(j===4||j===12||j===18)box(x-2,y+j-1,n-1,1,base)
    x+=n+4+next(13)
   }
  }
  const middle=[85,71,108][room],hot=[119,63,111][room]
  for(let i=0;i<22;i++){
   let d=10+(i>>1),x=sun+next(7)-3
   box(x-d+next(8),y+i,2*d-6-next(5),1,middle)
   if(i%3!==1)box(x-6+next(7),y+i,4+next(7),1,i%3?glow:hot)
   box(x-d-4-next(5),y+i,next(6),1,i<11?middle:glow)
   if(i%4===3)box(x+d-1,y+i,2+next(9),1,middle)
  }
  for(let j=0;j<3;j++){
   const x=[11,191,90][j]+room*5,b=y+10+j*3
   line(lip,x,b,x+4,b,x+6,b-1,x+13,b-1,x+15,b,x+22,b)
   box(x+4,b+1,10,1,near)
  }
 }
 // A hand-set irregular waterline. The two clear bands behind it break
 // into thin, lateral reflections in the low areas of the beach.
 function beach(){
  const steps=[[49,49,50,52,53,53,51,51,50,48,47,48,50,52,53,52,49],
               [51,50,49,48,49,51,52,53,52,53,54,53,51,51,48,47,49],
               [47,48,49,51,52,55,54,52,49,48,50,51,52,54,51,48,46]][room]
  const [wet,heel,damp,sand,lit,foam,hint]=[[66,67,68,69,70,119,86],[66,67,68,69,70,94,71],[65,66,67,68,69,71,45]][room]
  const belt=[]
  for(let x=0;x<W;x++){
   const k=Math.floor(x/15),r=x%15
   const y=steps[k]+Math.round((steps[k+1]-steps[k])*r/15)
   belt.push(y)
   const toe=Math.round(2*Math.sin(x/9+room)+Math.cos((x+3)/5))
   const walk=30+Math.round(7*Math.sin((x+room*64)/48)+2*Math.cos(x/15))
   box(x,y,1,H-y,sand)
   box(x,y,1,walk,damp)
   box(x,y,1,10+toe,heel)
   box(x,y,1,5+toe,wet)
   px(x,y-1,hint)
   if((x+13*room)%31<23)px(x,y-2,foam)
   if((x+room)%29<9)px(x,y,hint)
  }
  for(let x=1;x<W;x+=4+next(17)){
   const y=belt[x]
   box(x,y-4,2+next(5),1,hint)
   box(x+2,y-3,3+next(6),1,foam)
   box(x-1,y+3,3+next(9),1,heel)
   if(x%3!==0)box(x-3,y+1,1+next(5),1,hint)
  }
  for(let x=0;x<W;x+=8+next(13)){
   const y=belt[x]+7+next(6)
   box(x,y,3+next(9),1,damp)
   box(x+4,y+2,9+next(7),1,heel)
   if(x%2)box(x-4,y+2,4,1,heel)
   if(x%3)box(x+1,y+4,3+next(5),1,heel)
  }
  // Broken arcs of raked sand. Avoid repeating a texture across the
  // entire play lane or drawing anything that could read as a pickup.
  function drift(x,y,n,shade,light){
   line(shade,x,y,x+4,y,x+10,y-2,x+10+n,y-2,x+14+n,y-3)
   box(x+5,y,5,1,light);box(x+10,y-1,3+next(5),1,light)
   box(x+16+n,y-3,next(6),1,shade)
   box(x+9+n,y+2,3,1,shade)
  }
  for(const [x,y,n] of [[19,89,6],[47,93,13],[68,116,11],[83,140,6],[126,132,15],[153,90,12],[173,113,5],[134,103,5],[193,141,7],[23,145,9]]){
   const u=room===1?209-x:room===2?(x>160?x-8:x+11):x
   drift(u,y+next(6)-3,n,damp,lit)
  }
  for(let j=0;j<34;j++){
   const x=16+next(201),y=85+next(71)
   box(x,y,2+next(4),1,damp)
   if(j%2)px(x+6,y-1,damp)
   if(j%3)box(x+1,y+1,2,1,lit)
  }
  // Depressed toe and heel, with a rim of reflected light below them.
  const tracks=[[[25,77],[32,72],[39,74],[46,69],[53,71],[60,66],[67,68],[74,63]],
                [[148,66],[155,63],[162,69],[169,67],[176,74],[183,71],[190,78],[197,76]],
                [[27,66],[34,63],[41,69],[48,68],[55,75],[62,74],[69,82],[76,81]]][room]
  for(const [x,y] of tracks){
   const shade=y<72?wet:heel
   box(x,y,3,1,shade);box(x+1,y-1,2,1,shade);px(x-2,y+1,shade);box(x,y+1,3,1,y>75?sand:damp)
  }
  // Thin wrack and paired shells caught in the high-water mark. Keep
  // both the dark strands and the pale chips within the wet sand ramp.
  const tideDebris=[[[83,55],[96,57],[175,57],[192,58]],
                    [[32,53],[129,58],[193,55],[206,54]],
                    [[29,57],[90,58],[121,55],[173,55]]][room]
  for(const [x,y] of tideDebris){
   line(wet-1,x,y,x+3,y,x+4,y-1,x+8,y-1)
   px(x+5,y-2,wet-1);box(x+1,y+1,3,1,damp)
   box(x+11,y+1,3,1,wet-1);box(x+11,y,2,1,damp)
   px(x-3,y+1,wet-1)
  }
 }
 function rope(x,y,X,Y,drop,c){
  for(let i=x;i<=X;i++){
   const t=(i-x)/(X-x)
   px(i,Math.round(y+(Y-y)*t+4*drop*t*(1-t)),c)
  }
 }
 function perched(x,y,flip){
  stamp(x,y,`
   .......ww.
   ......wdwo
   wgg..wwww.
   .kggggww..
   ..kswwww..
   ....ggg...
   ....a.a...`,{w:119,g:117,s:115,k:49,d:48,o:61,a:75},flip)
 }
 function ring(x,y){
  stamp(x,y,`
   ..#####..
   .#abbcc#.
   #ab###dd#
   #b#...#d#
   #b#...#d#
   #c#...#d#
   #dc###dd#
   .#ddddd#.
   ..#####..`,{'#':112,a:116,b:115,c:114,d:113})
 }
 function pier(){
  // The older seaward pair have lost their decking. Their slack hawser
  // gives the bird something to stand above, clear of the white water.
  bird(144,10,4,50);bird(156,7,2,50);bird(124,16,2,115)
  for(const [u,v,h] of [[188,16,3],[208,18,6],[227,19,5]]){
   cols(u,32-h,v,48,68,65,49,48)
   rows(u-1,31-h,7,48,92,65)
   rows(u,34-h,5,49,90)
   box(u-3,31-h+v,10,1,18);box(u-1,32-h+v,7,1,86)
  }
  rope(191,32,210,29,5,48);rope(211,29,229,30,3,48)
  perched(205,18,true)
  // Riveted understructure. The paired braces pass behind each cap.
  const uprights=[-5,18,41,64,87,110]
  for(const x of uprights){
   box(x-5,45,22,2,18);box(x+2,47,12,2,51)
   box(x-3,46,13,1,17);box(x+7,47,9,1,84)
   if(x<110){
    for(let i=0;i<3;i++){
     line(i===0?115:49,x+4,43+i,x+23,29+i)
     line(i===0?50:48,x+4,29+i,x+23,43+i)
    }
    box(x+12,36,4,3,48);box(x+13,36,2,1,115)
   }
   cols(x,29,17,16,51,50,49,48,48,16)
   rows(x-1,32,9,48,114)
   rows(x-1,42,9,48,115,49)
   box(x,45,8,1,16)
   px(x+2,34,94);px(x+2,40,116)
   box(x-3,47,8,1,85);box(x+4,46,3,1,86)
  }
  // Rails and mooring pins.
  for(let x=2;x<116;x+=13)cols(x,19,9,49,115)
  rows(0,19,116,49,117);box(0,23,116,1,50)
  rows(0,26,120,48,69,68,49,114,48,16)
  for(let x=1;x<120;x+=8){
   box(x,27,1,2,65);box(x+2,28,3,1,70)
   px(x+2,30,116)
  }
  for(const x of [13,30,100,112]){
   cols(x,22,4,113,115,49,48)
   rows(x-1,21,6,113,116)
   rows(x-2,25,8,48,90)
  }
  rope(14,23,31,23,2,75);rope(32,23,55,22,4,74)
  // The old jib still hangs over the far side. Darken only one side
  // of the lattice to keep its bracing separate from the lifting cable.
  for(let n=0;n<6;n++)line([48,116,50,50,49,48][n],68,20+n,94,2+n)
  for(let i=0;i<6;i++)line(48,69+i*4,22-i*3,73+i*4,22-i*3)
  line(114,54,18,57,3,66,2,69,19)
  line(48,55,19,65,3,92,2)
  line(115,58,5,65,5)
  line(48,57,4,45,18)
  box(57,3,10,2,49);box(59,2,5,1,117)
  disc(94,5,113,[1,2,2]);disc(94,5,75,[0,1]);px(94,4,62)
  line(48,94,6,94,11);line(115,96,7,96,11)
  stamp(92,11,'.####. .#oa#. ..##.. ...#.. ..##.. .#..#. .###..',{'#':48,o:100,a:61})
  // Cockpit, glazed front corner, chipped sill and counterweight.
  box(43,14,30,11,48);rows(42,13,32,49,71,66)
  box(45,16,14,6,50);box(46,16,7,5,51);box(46,16,6,1,84)
  line(84,46,19,49,16);px(46,17,85);box(48,20,5,1,50)
  box(55,16,4,5,49);box(56,16,2,3,115)
  rows(43,22,22,114,75,61,48)
  box(44,23,3,1,100);box(51,24,5,1,110);box(58,23,1,2,100)
  box(60,16,11,6,74);box(61,16,9,5,100)
  box(63,17,6,1,110);box(64,19,6,2,73)
  box(39,18,6,7,48);rows(39,18,5,115,66,65,64,65)
  box(47,24,25,2,113);box(50,25,7,1,89)
  // Warping drum, rubber fenders, chain ladder.
  cols(6,20,6,48,115,48,75,61,75,61,48,115,48)
  rows(5,19,11,48,70)
  rope(7,24,14,25,3,74);rope(10,24,18,26,4,75)
  for(const x of [24,71,106]){
   box(x,28,1,6,49);box(x+3,29,1,5,48)
   ring(x-3,32)
  }
  cols(50,29,16,48,115);cols(57,29,16,48,115)
  for(let y=30;y<46;y+=4)rows(51,y,7,116,48)
  perched(15,12,false);perched(102,12,true)
 }
 function trawler(){
  bird(63,7,3,50);bird(71,5,2,115);bird(197,16,3,49)
  // Warm sand is visible under the raised bow and through the split
  // stern rail. The keel has dug a low crescent into the flats.
  plane(65,53,50,73,46,139,44,177,45,195,49,178,53,127,55,73,55)
  plane(64,58,49,165,44,179,48,156,51,82,54)
  line(67,59,53,84,54,106,53,146,53,156,52)
  line(45,110,54,124,54,133,53)
  // A-frame over the empty net hold. Planks missing from the stern.
  line(113,54,38,73,13,86,12,96,36)
  line(49,56,38,74,14,84,36)
  line(115,58,32,73,14,84,13)
  line(48,74,13,90,33);line(115,86,13,94,32)
  line(114,57,29,64,29,70,30,81,30,88,28,99,28)
  for(const [x,y] of [[57,29],[70,30],[78,30],[85,29],[99,28]])box(x,y,1,7,48)
  box(58,31,4,4,65);cols(93,28,8,49,66,69,65,48)
  // Torn net. A heavy folded hem changes direction around the beam.
  plane(50,73,16,68,30,74,33,81,30,78,25)
  line(49,72,19,67,30,73,33,81,30)
  line(51,74,21,69,30,77,28,74,24)
  line(51,76,24,79,30)
  line(52,73,26,72,29,76,30)
  line(115,69,29,74,32,79,30)
  // Cab, inclined stack and the sunlit face of the broken topmast.
  plane(113,101,16,110,15,114,32,104,34)
  line(105,102,17,105,30);line(73,105,17,107,27)
  line(100,103,17,105,27);line(49,101,19,110,18)
  line(48,100,16,110,15);line(69,101,15,109,14)
  line(48,101,31,107,4,140,16,164,25)
  line(113,111,33,107,2);line(68,110,31,106,3)
  line(48,101,10,115,9);box(102,8,1,4,49);box(110,8,3,1,71)
  line(48,103,13,117,12)
  rope(60,30,106,5,4,65)
  rope(107,3,157,23,2,115)
  rope(139,15,173,20,4,49)
  // The torn pennant hangs from one corner.
  stamp(97,3,'......dba# ...cbbba.# .abbba.... .aa.......',{'#':49,a:106,b:59,c:108,d:61})
  plane(48,105,27,146,21,150,35,108,39)
  plane(69,107,27,131,24,133,35,109,37)
  plane(66,132,24,145,22,147,34,134,36)
  line(71,106,27,145,21);line(64,107,28,145,22)
  // Two windows under the wheelhouse and a buckled door.
  plane(49,112,29,119,28,119,35,113,35)
  box(113,30,4,3,114);px(117,32,45)
  plane(51,122,29,128,27,128,31,122,32)
  line(48,122,28,128,27,129,31);px(124,28,84)
  // Sloped roof, uprights and haphazard glazing.
  plane(113,113,18,143,14,145,23,115,28)
  plane(70,115,19,140,16,141,23,116,26)
  plane(69,137,16,142,16,143,23,138,24)
  for(const [x,y] of [[117,20],[123,19],[129,18],[136,17]]){
   plane(48,x,y,x+5,y-1,x+6,y+3,x+1,y+5)
   box(x+1,y,3,3,50);box(x+1,y,2,1,84)
  }
  line(71,113,18,143,14);line(48,112,17,144,13,145,15)
  line(48,113,18,115,25);line(48,143,15,145,23)
  line(48,114,26,144,22);line(45,115,27,144,23)
  box(133,12,5,2,49);box(135,11,2,2,115)
  line(114,140,13,139,6);box(137,8,6,1,50)
  // Bent bow rail, with two short open gaps.
  line(48,150,30,149,24,161,21,165,18)
  line(115,165,18,173,17,184,12,186,16)
  line(49,159,22,160,28);line(49,170,18,172,26)
  // Deck, rust belt and broken plating. Keep one broad unbroken plane
  // below the wheelhouse, then let it disappear under the broken bow.
  plane(113,53,33,89,33,114,31,142,28,161,23,188,15,184,24,176,37,163,46,138,49,70,53,60,50)
  plane(49,55,35,112,33,145,29,177,20,185,17,179,29,162,40,111,45,63,45)
  plane(50,56,35,111,34,141,30,160,25,170,24,155,34,114,40,65,42)
  plane(51,56,35,92,34,109,34,88,37,63,38)
  plane(74,61,44,114,41,147,38,176,31,170,39,160,45,98,48,69,50)
  plane(99,84,45,146,40,166,36,161,43,116,46,90,48)
  plane(97,109,47,161,43,152,46,108,49,69,51,62,48)
  line(71,54,33,89,33,114,31,142,28,161,23,187,15)
  line(65,55,34,89,34,114,32,142,29,161,24,185,17)
  line(45,60,42,109,40,144,37,171,31)
  line(100,62,44,112,42,145,39,153,37)
  line(73,91,46,112,45,133,43)
  line(75,101,45,111,44,117,44)
  for(const [x,y,h] of [[63,35,4],[88,35,7],[113,33,6],[146,29,4],[177,21,6]]){
   box(x,y,1,h,65);box(x+1,y,1,h-2,74)
   px(x+2,y,75);px(x-1,y,69)
  }
  for(const [x,y] of [[96,35],[104,34],[119,33],[128,32],[136,31]]){
   rows(x,y,4,66,48,49);box(x+1,y+1,2,1,113)
  }
  // The impact peeled the plate back in two long flaps.
  plane(113,149,47,150,39,158,32,161,32,159,27,165,26,164,31,168,34,164,40,173,37,166,44)
  plane(48,149,44,155,37,159,38,154,45)
  line(67,150,40,154,35,159,32,157,29)
  line(100,165,30,169,33,166,38)
  line(65,159,39,165,38);box(161,32,2,7,112)
  line(75,152,44,155,40,158,38,154,42)
  box(150,44,8,1,113);box(162,34,3,1,49)
  box(158,42,9,1,49)
  ring(74,36);line(113,76,36,78,33,80,36)
  ring(91,35);line(48,92,35,93,32,96,35)
  stamp(168,23,`
   ..lll..
   .lkkkd.
   lk...kd
   lk...kd
   .dkkkd.
   ..ddd..`,{l:67,d:48,k:113})
  line(48,171,26,172,36,178,46);line(115,172,27,173,36,179,46)
  // Fragments lie below the exposed prop shaft. A seam of sand partly
  // hides the bottom plating at the stern.
  plane(49,174,47,186,42,197,45,194,47,186,46,182,48)
  line(68,176,46,186,42,193,44)
  box(187,48,12,1,65);box(182,50,9,1,67)
  plane(67,58,52,68,50,77,51,89,50,111,51,126,49,138,50,146,49,153,51,134,53,67,54)
  box(64,51,9,1,68);box(111,51,10,1,69);box(124,50,6,1,68)
 }
 function beacon(){
  bird(92,13,3,56);bird(104,9,2,56)
  // Drowned groynes on the western point.
  for(const [x,h] of [[1,5],[8,5],[15,3],[20,3],[27,5],[38,2],[47,2]]){
   cols(x,33-h,h+3,26,56,26);box(x-1,36,5,1,82);box(x,37,4,1,27)
  }
  box(0,30,28,1,56);box(0,31,28,1,26);box(0,29,20,1,42)
  // Lit mica and reflected sunset under the bluff.
  box(113,43,110,2,27);box(136,45,58,1,56)
  box(175,46,37,1,42);box(153,47,34,1,65)
  for(const [x,y,n,c] of [[105,43,12,69],[118,44,19,67],[115,46,13,115],[149,45,4,108],
      [158,46,18,109],[164,47,6,111],[159,48,8,45],[170,49,9,69],[192,46,12,115],[203,45,16,67]]){
   box(x,y,n,1,c)
  }
  // Windward trees, with a break in the wind line above the chimney.
  function pine(x,y,h){
   line(26,x,y,x+1,y-h)
   for(let k=2;k<h;k+=3){
    const u=1+Math.floor(k/4)
    plane(26,x+1,y-h+k-2,x+u+2,y-h+k+2,x-u,y-h+k+2)
    line(56,x+1,y-h+k-2,x-u,y-h+k+1)
   }
  }
  for(const [x,h] of [[181,8],[185,12],[191,17],[196,13],[199,16],[205,10],[209,7]])pine(x,36,h)
  plane(26,114,39,126,34,142,32,161,33,177,31,190,31,196,34,208,34,223,41,222,44,111,44)
  plane(56,117,39,130,34,161,33,171,36,188,32,202,36,222,42,192,40,166,43,150,41,137,42)
  plane(42,129,34,145,32,164,33,157,35,141,35,133,39,123,40)
  plane(27,144,38,148,36,173,35,167,38,159,40,149,40)
  plane(27,176,37,180,35,192,35,198,38,183,37,179,41)
  line(66,116,39,130,34,145,33,151,34)
  line(42,187,33,196,35,204,35)
  line(26,131,42,139,39,140,37,144,36)
  line(26,163,41,169,36,177,35)
  line(26,198,42,205,39,210,40)
  for(const [x,y] of [[108,41],[117,40],[143,41],[176,41],[201,42],[212,41],[222,42]]){
   stamp(x,y,'..sss.. .skkkk. skkkkdk kkkkddd',{s:56,k:26,d:80})
  }
  box(110,44,9,1,115);box(123,43,11,1,66)
  box(143,43,7,1,89);box(203,44,15,1,115)
  // Keeper's cottage and the lit window below the swept beam.
  box(143,18,3,9,80);box(142,18,5,1,56);box(143,19,1,3,108)
  box(129,27,24,7,80)
  plane(65,129,28,135,22,140,27,140,34,129,34)
  box(140,28,12,5,56)
  line(80,126,28,134,21,141,28,155,28)
  plane(105,134,21,148,21,155,28,140,28)
  line(108,135,22,148,22,152,26);line(57,140,25,149,25,151,27)
  box(131,28,3,4,41);box(132,29,2,2,110)
  box(136,29,2,5,26)
  rows(143,29,6,26,61,110,26);box(145,30,1,3,26)
  // Lantern's beam fades into the haze rather than cutting across the
  // distant birds. A warm rim on the balcony separates glass and sky.
  plane(67,113,7,166,8,166,11,110,14,127,12,134,10)
  plane(45,134,8,166,8,166,10,128,12,140,10)
  plane(7,150,9,167,8,167,10,148,10)
  box(114,13,13,1,109);box(119,7,10,1,65)
  // The band and windows follow the taper. Flat light, warm reflected
  // midtone, cool side-plane and narrow contact in the gallery shadow.
  plane(80,161,15,175,15,180,36,156,36)
  for(let j=0;j<19;j++){
   const radius=6+Math.floor((j+2)/5),y=j+16,band=j>=6&&j<12
   const [rim,light,mid,dark,shade]=band?[108,59,107,106,105]:[45,94,70,67,65]
   box(168-radius,y,2*radius+1,1,shade)
   box(168-radius,y,radius+4,1,dark)
   box(168-radius,y,radius+1,1,mid)
   box(168-radius,y,Math.floor(radius*.68),1,light)
   px(168-radius,y,rim)
  }
  box(162,18,11,1,65);box(166,19,6,1,67)
  rows(157,34,23,26,80);box(156,35,8,1,65)
  for(const [x,y,c] of [[165,19,61],[163,24,45],[166,30,26]]){
   box(x,y,3,3,26);box(x+1,y+1,1,2,c);px(x+2,y+2,56)
  }
  box(171,29,4,5,26);box(172,28,2,1,56);px(172,31,75)
  // Conical metal cap, mullions, Fresnel lens and open guard rail.
  stamp(158,1,`
   ..........#..........
   .........#s#.........
   .......##acck#.......
   .....##acccttt##.....
   ....#aaccctttttt#....
   ...###############...
   .....#YWYWYWYgk#.....
   .....#qYYWWYqlk#.....
   .....#YqWWWqYlk#.....
   .....#qYWWYYqgk#.....
   .....#YcYqYcclk#.....
   ....#############....
   ..##kdkkkkkkkkkd###..`,{'#':80,k:26,d:89,s:61,a:109,c:59,t:106,Y:62,W:119,q:79,g:75,l:74})
  rows(157,14,23,26,80,56)
  box(158,14,8,1,67);box(162,16,13,2,26)
  box(156,11,25,1,26)
  for(const u of [156,159,162,166,170,174,177,180])box(u,11,1,4,26)
  box(157,11,5,1,67)
  box(151,9,12,1,111);px(162,9,62)
  px(169,7,61);px(171,8,7);px(171,10,61)
 }
 for(room=0;room<3;room++){
  seed=551+room*69
  a=Buffer.alloc(W*H)
  sky();water();beach()
  ;[pier,trawler,beacon][room]()
  if(a.some(c=>!c||c>=128))throw Error('Unpainted or invalid tide pixel in room '+room)
  rooms.push(a)
 }
 return Buffer.concat(rooms)
}
