// Late sun along the canal. Work in screen pixels on the current indexed plate.
// Use a private seed so this pass never changes later scenery or actor poses.
module.exports=function print(scene,{a,w,h,p,r,l,o,b,q,cable,stamp},banks){
 let seed=3107
 function pick(n){seed=seed*16807%2147483647;return seed%n}
 function tint(x,y,u,v,m,inside=()=>true){
  for(let j=y;j<y+v;++j)for(let i=x;i<x+u;++i){
   let z=i+j*w
   if(m[a[z]]&&inside(i,j))a[z]=m[a[z]]
  }
 }
 const shade={64:88,65:64,66:65,67:66,68:67,69:68,70:69,89:114,90:89,91:90,92:91,114:113,115:114,116:115,49:48,50:49,51:50,52:51}
 const light={64:66,65:67,66:68,67:69,68:70,69:71,70:94,89:67,90:68,91:70,92:71,114:90,115:91,116:92,49:50,50:51,51:52,52:53}
 function shaft(x,y,dx,dy,slope,map=light,gaps=[]){
  tint(0,y,w,dy,map,(i,j)=>{
   const d=i-x-Math.floor((j-y)*slope)
   return d>=0&&d<dx&&!gaps.some(([k,m])=>d>=k&&d<k+m)
  })
 }
 function lines(x,y,u,...colors){colors.forEach((c,i)=>r(x,y+i,u,1,c))}
 function pipe(x,y,v){
  ;[40,74,77,75,74,73,40].forEach((c,i)=>r(x+i,y,1,v,c))
  for(let i=y+5;i<y+v-5;i+=27)lines(x-2,i,11,40,115,114,40)
 }
 function flags(x,y,X,Y){
  cable(x,y,X,Y,6,112)
  for(let i=x+6;i<X-3;i+=9){
   let z=(i-x)/(X-x),j=Math.round(y+(Y-y)*z+24*z*(1-z))
   let c=[107,83,68,75][pick(4)]
   for(let k=0;k<5;k++)r(i+k,j+1,1,7-k,c+(k===0?1:0))
  }
 }
 if(scene==='Channel'||scene==='Evening'){
  // Distant chimneys, sky breaks and bridge shadows reflected in choppy water.
  // These are the first layers, underneath all reeds, islands and moorings.
  const sunset=scene==='Evening'
  const cool=sunset?{50:49,51:50,52:51,53:52}:{49:48,50:49,51:50,52:51,84:51,86:52}
  const sun=sunset?{50:51,51:52,52:53,53:54}:{49:50,50:51,51:52,52:53,84:53,86:54}
  for(let y=64;y<448;y++){
   let d=pick(17)-8+Math.round(6*Math.sin(y/8))
   for(let x=0;x<w;x++){
    let t=x+d+Math.floor((y-64)*.47),k=(t+Math.floor(38*Math.sin(t/153)))%373
    let z=y*w+x,c=a[z]
    let m=y<100+d||y>421+d||k<59||(k>67&&k<74)?cool:k>254&&k<347?sun:null
    if(m&&m[c])a[z]=m[c]
   }
  }
  for(let [x,y,u,v,id] of banks)if(y+v<420){
   for(let j=0;j<92;j++){
    let d=pick(15),X=x+d-6+Math.floor(j*.18),Y=y+v+j
    if(j<44||pick(90)>j)tint(X,Y,u-pick(14),1,cool)
    if(id<7&&pick(3))r(X+(u>>1)+pick(17)-13,Y,3+pick(9),1,pick(3)?52:69)
   }
  }
  // Single low sun past the ship. Smaller, cooler pools guide the eye upriver.
  for(let [x,y,v,amber] of sunset?[[213,70,225,0],[689,71,250,0],[1344,90,298,0],[2300,71,371,1]]:[[100,68,267,0],[731,62,179,0],[1140,69,274,0]]){
   for(let j=0;j<v;j++){
    let X=x+pick(19)-9+Math.round(4*Math.sin(j/19)), span=8+pick(16)+Math.floor(j/22)
    let c=amber?[66,67,68,69,70,110,111]:[51,51,52,52,53,54,86]
    let k=pick(4)
    if(amber&&pick(4))r(X-span,y+j,2*span+pick(9),1,c[k])
    r(X-(span>>1),y+j,span,1,c[k+1])
    if(pick(3))r(X-pick(10),y+j,pick(11)+3,1,c[k+3])
    if(!pick(3))r(X+(pick(2)?1:-1)*(span+pick(14)),y+j,4+pick(6),1,c[4])
   }
  }
  return
 }
 if(scene==='River'){
  for(let x of [68,315,704,960,1287]){
   pipe(x,0,57);pipe(x+9,0,57)
   cable(x-48,-1,x+68,7,24,112);cable(x-48,0,x+68,8,31,112)
  }
  for(let x of [206,462,654,1168,1358]){
   // Half submerged storm drains. Rusted fan arch, bright broken outflow.
   o(x,47,24,25,40);o(x,47,22,23,69);o(x,47,21,22,66);o(x,47,18,19,40)
   for(let k=-14;k<=14;k+=4){
    let y=49-Math.floor(Math.sqrt(18*18-k*k))
    r(x+k,y,2,58-y,114);r(x+k,y,1,58-y,116)
   }
   lines(x-22,56,45,40,115,114,40)
   for(let j=0;j<27;j++){
    let X=x+pick(31)-15
    r(X,60,1,6+pick(5),pick(2)?51:52)
    r(X-4,68+pick(14),4+pick(10),1,pick(3)?52:86)
   }
  }
  for(let [x,y,u,v,id] of banks){
   if(id===4)continue
   tint(x+7,y+1,u-14,v-14,shade,(i,j)=>i-x+(j-y)*.45<u*.45)
   if(id===1)flags(x+4,y+4,x+u-5,y+5)
   if(id===2){pipe(x+8,y+1,44);pipe(x+u-21,y+1,44)}
  }
  flags(803,75,920,75);flags(1416,70,1497,72)
  return
 }
 if(scene==='Estuary'){
  // A wall of warehouses cut by the sun and dockside derricks.
  o(2300,25,21,21,111);o(2300,25,17,17,94)
  for(let j=0;j<5;j++)r(2270+pick(33),5+pick(22),12+pick(22),1,111)
  for(let x of [246,701,1048,1430,1760,2140,2491]){
   r(x,5,7,24,65);r(x,5,2,24,69);r(x-2,4,11,4,64)
   for(let i=0;i<8;i++){
    l(x+3+i*6,4,x+9+i*6,10,65);l(x+3+i*6,10,x+9+i*6,4,65)
   }
   r(x-10,4,64,1,65);r(x-10,10,64,2,65);l(x,26,x+29,10,65)
   r(x+51,11,1,12,64);r(x+49,21,4,3,64)
  }
  for(let x of [344,732,1140,1833,2190]){
   cable(x-45,19,x+83,20,17,64);pipe(x,24,36)
   r(x-2,16,3,44,64);r(x-4,15,8,3,64)
  }
  for(let [x,y,u,v,id] of banks){
   if(id===9){
    // Wild rushes break up the old rows of revetment blocks.
    for(let k=0;k<u*v/240;k++){
     let X=x+6+pick(u-12),Y=y+16+pick(v-22)
     o(X,Y,8,2,49)
     for(let j=-6;j<=6;j+=2){
      let t=4+pick(17)
      l(X+j,Y,X+2*j,Y-t,49);l(X+j,Y-1,X+2*j+1,Y-t,51+pick(3))
      if(t>17)r(X+2*j,Y-t-3,2,5,75)
     }
    }
   }else if(id>=7){
    for(let i of [x+6,x+u-12])pipe(i,y+(y===60?5:24),v-36)
    for(let j=y+(y===60?13:37);j<y+v-(y===60?80:12);j+=21)lines(x+13,j,u-26,64,69,66)
   }else{
    let X=x+u/2,Y=y+v
    if(id===3)flags(x+4,y+5,x+u-5,y+4)
    if(id===5)flags(X+15,Y-107,X+77,Y-62)
    for(let j=0;j<12;j++){
     let t=x+6+pick(u-12)
     if(Math.abs(t-X)>24)r(t,Y-27,1,3+pick(10),65)
    }
   }
  }
  return
 }
 // Local details sit against scenery or on the existing worktops. Keep their
 // colours distinct from valve red, collectible glints and hazard bands.
 function hurricane(x,y){
  r(x-1,0,2,y,112);r(x,0,1,y,65)
  stamp(x-6,y-3,`
   .....dd.....
   ....dmmd....
   ...dmtmmd...
   ..dmtmmmmr..
   .dddddddddd.
   ..dmmttmrd..
   ..dmwwawrd..
   ..dmwwwgrd..
   ..dmwwagrd..
   ..dmgaggrd..
   ..drrtmmrd..
   .dddddddddd.
   ...drmmrd...
   .....dd.....`,{d:112,m:75,t:78,r:73,a:62,w:95,g:61})
 }
 function vine(x,y,n){
  for(let j=0;j<n;j++){
   x+=pick(3)-1
   r(x,y+j,1,2,48)
   if(j%3)continue
   let d=pick(2)?1:-1
   l(x,y+j,x+3*d,y+j+3,49)
   r(x+(d<0?-4:0),y+j,4,2,pick(3)?51:52)
   p(x+2*d,y+j,53)
  }
 }
 function rope(x,y){
  for(let i=0;i<3;i++){
   let u=x+i*2
   for(let j=-9;j<=9;j++){
    let d=Math.round(Math.sqrt(81-j*j)*.58)
    for(let X of [u-d,u+d]){r(X-1,y+j,3,2,112);p(X,y+j,j%3?68:75)}
   }
  }
  b(x-2,y-11,8,5,114);r(x,y-10,4,1,116)
  l(x+6,y+4,x+11,y+13,72);l(x+7,y+4,x+12,y+13,68)
 }
 function flask(x,y){
  stamp(x,y,`
   ..ddddd........
   ..dssmd........
   ..ddddd........
   .dstmsmd.......
   .dsmsmmd.d.....
   .dsmsmmd.tttdd.
   .dmmmmmddtsmmd.
   .dsssmmd.dssmd.
   .ddddddd.dddd..`,{d:112,m:49,s:52,t:94})
 }
 function pool(x,y,u){
  for(let j=-5;j<=5;j++){
   let d=Math.floor(u*Math.sqrt(1-j*j/28)),X=x+pick(9)-4
   r(X-d,y+j,d*2,1,49)
   r(X-d+pick(6),y+j,Math.max(0,d*2-pick(10)),1,50)
   if(j!==5)for(let dx of [-6,4])r(x+dx-j+pick(4),y+j,4+pick(4),1,pick(3)?51:52)
  }
  r(x-6,y+6,9,1,51);r(x-u-1,y+4,4,1,51)
 }
 function birds(x,y){
  for(let [dx,dy] of [[0,0],[10,-4],[23,0]]){
   l(x+dx,y+dy,x+dx+3,y+dy+2,49);l(x+dx+3,y+dy+2,x+dx+6,y+dy,49)
   p(x+dx+4,y+dy+1,48)
  }
 }
 function notice(x,y){
  b(x,y,20,16,72);r(x+2,y+2,10,10,69)
  r(x+3,y+3,8,2,105);r(x+3,y+7,5,1,65);r(x+3,y+9,7,1,65)
  r(x+10,y+5,8,9,71);r(x+11,y+6,6,5,50);p(x+13,y+7,94)
 }
 switch(scene){
 case 'Yard':
  shaft(41,64,56,82,.77,light,[[9,3],[37,6]])
  shaft(188,67,18,79,.68,light,[[5,2]])
  vine(6,22,38);vine(18,32,17);vine(78,23,16)
  cable(123,3,238,3,19,112);birds(179,6)
  break
 case 'Car':
  tint(16,66,192,78,shade,(i,j)=>i<35||i>204||j>135)
  rope(19,37);flask(162,50)
  break
 case 'Drain':
  pipe(82,4,58);pipe(201,4,57);rope(184,43)
  vine(19,20,35);vine(28,20,16);vine(49,20,17)
  pool(51,128,19);pool(175,85,16)
  shaft(24,60,29,84,-.49,light,[[10,3]])
  hurricane(71,38)
  break
 case 'Sluice':
  pipe(82,2,57);pipe(182,1,55);vine(23,20,18)
  vine(111,18,20);vine(117,18,9);vine(154,18,13)
  pool(46,117,16);pool(199,87,10)
  hurricane(66,26)
  break
 case 'Shelter':
  // A meal by the bunks. The fire and the cold light from the grate meet here.
  flask(44,51);notice(64,22)
  pool(71,114,22)
  shaft(112,63,29,59,-.49,light,[[5,3],[18,3]])
  break
 case 'Dock':
  shaft(114,64,41,94,-.78,light,[[7,3],[31,2]])
  vine(56,1,21);birds(161,20)
  break
 case 'Reach':
  // Cable spools, dripping seams and a pair of work lamps flank both entries.
  for(let x of [16,178,325,453]){
   vine(x,7,16+pick(29));vine(x+7,7,8+pick(16))
  }
  notice(37,30);rope(350,35)
  hurricane(122,30);hurricane(395,30)
  shaft(79,65,43,159,-.68,light,[[5,4],[20,4],[35,4]])
  shaft(381,65,47,158,-.68,light,[[8,3],[22,5]])
  shaft(416,65,14,159,-.68,shade)
  break
 case 'Workshop':
  flask(75,51)
  shaft(103,65,57,70,.38,light,[[19,3],[39,3]])
  break
 case 'Nest':
  shaft(52,65,34,80,-.65,light,[[9,3]])
  vine(26,0,40);vine(34,0,23);birds(123,15)
  break
 case 'LockHouse':
  pipe(77,1,57);pipe(157,1,55);vine(48,1,30)
  shaft(66,70,30,71,-.69,light,[[9,3]])
  break
 case 'Loft10':
  hurricane(90,33)
  shaft(28,61,40,85,.53,light,[[11,3],[26,3]])
  shaft(181,61,32,84,.47,light,[[10,3],[22,3]])
  break
 case 'Depot10':
  notice(21,20);pipe(78,0,56)
  tint(17,64,204,80,shade,(x,y)=>y>123||x<37||x>202)
  break
 case 'Shop10':
  shaft(160,67,52,74,-.52,light,[[10,3],[25,3],[40,3]])
  rope(86,34)
  break
 case 'Power10':
  pipe(76,0,53);pipe(156,0,55);hurricane(19,29)
  shaft(99,64,40,81,.37,light,[[6,3],[16,3],[26,3]])
  pool(91,121,15)
  break
 case 'Pontoon10':
  shaft(56,61,73,79,.49,light,[[12,4],[25,3],[53,5]])
  rope(24,71)
  break
 case 'Lookout10':
  birds(144,19)
  shaft(33,62,56,73,-.5,light,[[14,4],[38,2]])
  flask(64,89)
  break
 case 'Wreck10':
  pipe(144,0,56);pool(89,122,19)
  shaft(29,59,18,80,.42,light,[[6,3]])
  shaft(192,59,17,80,.42,light,[[7,3]])
  break
 }
}
