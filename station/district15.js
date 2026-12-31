// Evening route from the plaza to the rail siding. Work on the native
// index planes, after the architecture is complete and before the actors.
// All coordinates stay in the original plates, including the moving cuts.
module.exports=function districtLight({plate,emit,p,r,b,q,l,stamp,rows,cols,pen,cable,read}){
 function paint(name,draw,width=240,height=160){
  plate(name,width,height);draw();emit(name)
 }
 function area(x,y,w,h,shade){
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){
   const c=read(i,j),v=shade(c,i,j)
   if(v!==undefined&&v!==c)p(i,j,v)
  }
 }
 // Warm haze belongs behind the cool tower and wires. Thin cloud ledges
 // keep the horizon open, even behind the small rooftop aerials.
 function evening(wide){
  area(0,0,240,wide?60:39,(c,x,y)=>{
   if(wide&&x>=84&&x<=116)return
   if(c===116)return y<10?115:116
   if(c===117)return y<10?116:117
   if(c===118)return y<13?117:y<23?118:94
   if(c===94||c===119)return y<25?71:y<35?79:94
  })
 }
 function lamp(x,y){
  stamp(x,y,`
  ....###....
  ....#t#....
  ...#fyh#...
  ..#htthh#..
  .#tttthhh#.
  #fttttthhh#
  #hhhhhhhhh#
  .#tyyyyyh#.
  .#yWWWWWt#.
  .#yWWWWWt#.
  .#yWWWWWt#.
  .#tyWWWyt#.
  ..#tyyyh#..
  ..#hhhhhh#.
  ...#ttth...
  ....###....`,{'#':40,h:97,t:75,f:78,y:62,W:63})
 }
 function bracket(x,y,flip){
  const dx=flip?-1:1
  cols(x-1,y,13,40,75,40)
  for(let i=0;i<3;i++)l(x,y+i,x+dx*10,y+i,[40,76,40][i])
  pen(40,x,y+10,x+dx*6,y+4,x+dx*7,y+2)
  lamp(x+dx*10-5,y+2)
 }
 function roses(x,y){
  stamp(x,y,`
  ....g..........
  ...gG...T...gg.
  .T.Rr..Rr.gGg..
  .rRrg...hgTgT..
  .ghgh.gGgrRrrg.
  GggghggTghghhGg
  .ghhggRrghhhgg.
  ..gghhhghhggg..
  .#ffftttttttb#.
  .#ttbbbbbbbbh#.
  ..#bbbhhhhhh#..
  ...#########...`,{'#':40,h:48,g:22,G:24,R:108,r:58,T:110,f:78,t:75,b:74})
 }
 // Pavement is interrupted by shallow pools. Each has an index-colour
 // reflection of masonry, a narrow bright lip and a broken near edge.
 function pool(x,y,span,warm){
  const colors=warm?[68,91,71,94,79]:[49,115,116,117,85]
  const contour=[[4,14],[2,19],[0,25],[3,28],[7,24],[11,21]]
  for(let j=0;j<6;j++){
   let [lo,hi]=contour[j]
   for(let i=Math.floor(span*lo/28);i<Math.ceil(span*hi/28);i++){
    let d=(i+(j===2?2:0))%11
    p(x+i,y+j,j===5?colors[0]:d<3||j===3?colors[1]:colors[2])
   }
  }
  r(x+5,y,5,1,colors[3]);r(x+span-7,y+3,7,1,colors[3])
  r(x+7,y+4,3,1,colors[4]);r(x-3,y+3,2,1,colors[2]);p(x+span-2,y+5,colors[2])
 }
 function windowBars(x,y,u,v){
  r(x,y,u,1,48);r(x,y+v-1,u,1,68)
  for(let i=x+2;i<x+u-2;i+=4){
   r(i,y+1,1,v-2,84);p(i+1,y+1,115)
  }
 }
 // Short bands of reflected daylight retain the flagstone joints.
 function paving(inside,top,base){
  area(0,top,240,base-top,(c,x,y)=>{
   const d=x+(inside?y-top:Math.floor((y-top)*1.46))
   if(c===70){
    if(y<top+6)return 69
    if(y>=base-8)return 69
    return d%29<2?69:d%29<5?70:71
   }
   if(c===67&&y>base-9)return 66
   if(c===69&&y>base-9)return 68
   if(c===66&&y>=base-10)return 65
  })
 }
 paint('square',()=>{
  evening(true)
  // A setting disc peeks through the cable fan on the west side.
  area(57,17,25,25,(c,x,y)=>{
   if(![116,117,118,94,79,71].includes(c))return
   let d=(x-69)**2+(y-29)**2
   if(d<49)return y===32?79:63
   if(d<92)return 79
  })
  // Slate dome with copper ribs, a little gilt finial and warm windows.
  pen(51,188,23,191,17,196,12);pen(50,199,13,203,18,204,23)
  r(196,9,3,2,75);p(197,8,62);r(187,24,18,1,75)
  for(let x of [190,206,222]){
   windowBars(x+2,44,7,10)
   for(let u of [x+2,x+6]){
    r(u,45,3,7,x===206?76:67)
    r(u,45,2,5,x===206?79:91);r(u,45,2,1,x===206?63:117)
    p(u+1,47,x===206?62:71)
   }
   r(x-1,56,12,1,75);r(x+1,56,4,1,78)
   cols(x+2,69,16,50,49,48,112,48,49,48)
  }
  for(let x of [1,15,29]){
   r(x+1,41,2,8,76);r(x+2,41,2,6,79)
   r(x+7,41,2,8,77);r(x+8,41,1,6,94)
  }
  bracket(38,45,false);bracket(181,46,true)
  for(let x of [8,24])roses(x,51)
  paving(false,96,146)
  // Pair of narrow brass insets under the perimeter rail.
  rows(2,94,237,65,69,67)
  for(let x of [2,70,132,205]){
   for(let j=0;j<12;j++){
    let u=x-Math.floor(j*1.5)
    for(let i=0;i<3;i++)if(u+i>0&&read(u+i,96+j)>=65&&read(u+i,96+j)<=71)
     p(u+i,96+j,read(u+i,96+j)-2)
   }
  }
  pool(24,132,32,true);pool(152,104,21,true);pool(185,137,27,true)
  for(let x of [6,78,132,216])rows(x,146,16,71,67)
 })
 paint('courtyard',()=>{
  paving(true,69,146)
  // Clothes pegs and a patched undershirt. Leave a dry gap over the door.
  stamp(82,9,`
   ..b.....b....
   .hww...wwh...
   hawwwwwwwah..
   haaawwwaaah..
   .hhawwwahh...
   ...awwwa.....
   ...awwaa.....
   ...awaah.....
   ...aaaaa.....
   ...hhhhh.....`,{b:73,h:65,a:92,w:94})
  for(let x of [21,148,196])roses(x,x===196?10:42)
  // A warm stairwell behind the window over the empty bench.
  for(let x of [25,31]){
   r(x,37,4,12,67);r(x,37,3,10,77);r(x,37,2,8,79)
  }
  bracket(134,26,false)
  for(let [x,y] of [[8,94],[54,81],[191,107],[147,135],[41,142],[203,86],[221,126]]){
   stamp(x,y,'...t.. .obT.. tbbt.. ...b..',{o:61,t:75,b:74,T:77})
  }
  // Two separate suspended seats leave two broken shadows on the paving.
  for(let x of [107,121]){
   r(x-2,86,11,1,65);r(x-1,87,8,1,66)
  }
  r(21,76,18,1,65);r(23,77,12,1,66)
  pool(154,73,19,true)
 })
 function weave(x,y,width,height){
  for(let side of [x,x+width-1]){
   for(let j=1;j<height-1;j+=4){
    r(side+(side===x?-3:1),j+y,3,1,69)
    p(side,y+j,75);p(side,y+j+1,77)
   }
  }
  for(let i=3;i<width-3;i+=5){
   for(let j of [y+1,y+height-2]){
    p(x+i,j,75);p(x+i+1,j,77)
   }
  }
 }
 paint('flat',()=>{
  // The mullions cast a split amber stripe across the plank floor.
  area(0,67,78,47,(c,x,y)=>{
   let s=x+Math.floor((y-67)*.7)
   if(c===68||c===69||c===44)return s%16===0?68:y<93?71:69
   if(c===43&&s>76)return 42
  })
  area(18,10,62,11,(c,x,y)=>{
   if(c===94)return y<=13?79:y===15?71:94
  })
  for(let x of [12,76]){
   r(x,7,1,17,108);r(x+4,6,2,10,106)
   r(x+1,32,9,1,76);p(x+1,32,79)
  }
  // Embroidered cushions, a little family picture and a brass frame.
  stamp(101,57,'..rrrrrr.... .rTTttttr... .rTtffttr... .rtfTTftr... .rtTffttr... .rttttttr... ..rrrrrr....',
   {r:105,T:108,t:107,f:111})
  b(95,14,11,14,71,72);b(97,16,7,10,115,65)
  r(99,18,3,3,76);r(98,21,5,3,49);p(98,17,119)
  weave(39,99,67,34)
  for(let x of [54,75,95]){
   pen(76,x-5,115,x,110,x+5,115,x,120,x-5,115)
   r(x-1,114,3,3,107);p(x,115,79)
  }
  // A folded envelope just inside the front door.
  stamp(205,88,'........h. .wwwwwwwb. .agwwwaab. .aagagaab. .aaaaaaab. .bbbbbbbb.',
   {w:94,a:71,b:66,g:69,h:67})
 })
 paint('rooftops',()=>{
  evening(true)
  // Sun tracks along the west-facing edges. The cool chimney shadow
  // finishes well above the narrow three-plank bridge.
  area(0,61,240,67,(c,x,y)=>{
   if((x>=96&&x<=161&&y>=111)||(x>=189&&y<75))return
   const sun=(x-y+240)%76
   if(c===99)return sun<13?100:99
   if(c===100&&sun<21)return 101
   if(c===101&&sun<25)return 102
   if(c===57&&y>92)return 105
  })
  for(let [x,y] of [[48,53],[144,58]]){
   r(x,y-1,27,1,78);r(x+2,y-1,11,1,79)
   r(x+1,y+6,1,89-y,76)
   for(let j=y+9;j<88;j+=8)r(x+2,j,6,1,75)
   r(x+25,y+8,2,8,97)
   for(let j=0;j<11;j++)for(let i=2;i<31;i++){
    let u=x+i+j,v=98+j,c=read(u,v)
    if([57,98,99,100,101,105,107].includes(c))
     p(u,v,j<2?41:c===100||c===101||c===107?107:c===57||c===99?57:105)
   }
  }
  for(let x of [205,216]){
   r(x+1,27,9,2,79);r(x+1,29,8,1,77)
   l(x+1,34,x+8,27,119);r(x+7,33,2,1,78)
  }
  // One pigeon sits on the far pot, facing the open sash.
  stamp(59,23,`
   .......###..
   ......#ggw#.
   ......#gzk#t
   .....#gngg#.
   ....#gnnng#.
   ...#gkknng#.
   .##gnnnkk#..
   #kk#####k#..
   .....t..t...`,{'#':49,g:115,k:114,n:89,w:117,z:48,t:75})
  for(let [x,y] of [[43,31],[124,24],[135,19]])pen(89,x-2,y-1,x,y+1,x+2,y-1)
 })
 function cageBulb(x,y){
  cols(x+4,y-5,7,48,115,48)
  stamp(x,y,`
   ...####....
   ..#gggg#...
   .#gsddds#..
   #gggggggg#.
   ##########.
   .#tyyyyt#..
   .#yWWWWy#..
   .#yWWWWy#..
   .#tyyyyt#..
   ..#tttt#...
   ...####....`,{'#':112,d:49,s:114,g:115,t:75,y:62,W:63})
 }
 function machineGlass(x,y){
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
   const u=x+15*j+3*i
   rows(u,y,2,116,84,83)
   p(u,y,118);p(u+1,y+1,86)
  }
 }
 paint('warehouse',()=>{
  // The floor and the window share a set of three bars. Reflections
  // weaken at the foot of the beams and stop at the crate silhouettes.
  area(15,69,101,75,(c,x,y)=>{
   if(c!==67&&c!==66)return
   let d=x-Math.floor((y-69)*.76)
   if(d<10||d>56)return
   return c===66?67:y<110?70:69
  })
  area(16,17,40,13,(c,x,y)=>c===119?(y<21?94:79):c===117?78:undefined)
  cable(58,14,104,10,11,48);r(98,12,1,11,48)
  cageBulb(93,22)
  // Scuffed corner irons and an old freight stencil, never cues.
  for(let [x,y] of [[84,34],[64,65],[192,113]]){
   for(let i of [1,25]){r(x+i,y+1,5,2,49);r(x+i,y+1,4,1,116);p(x+i+1,y+2,114)}
   r(x+5,y+3,13,1,68);p(x+24,y+5,67)
  }
  machineGlass(148,37)
  for(let [x,y] of [[125,85],[144,101],[102,124]])r(x,y,10,1,50)
  pool(124,126,23,false)
 })
 paint('freightOpen',()=>{
  for(let x of [3,46])for(let y=6;y<45;y+=10){
   r(x,y,3,1,115);p(x+1,y,117)
  }
 },52,52)
 paint('liftCab',()=>{
  // The floor catches a pool of warm light, cut by the bars. Tread at
  // the corners leaves the middle of the car clear for both passengers.
  area(40,86,162,44,(c,x,y)=>{
   if(c!==68&&c!==67)return
   let d=Math.abs(x-120)
   if(d<27+(y-86)/2)return c===68?70:68
   if(d>66)return 66
  })
  for(let y=93;y<130;y+=7)for(let x=42;x<200;x+=9){
   const dx=Math.abs(x-120)
   if(dx<49||dx>65+(y-93)/3)continue
   const c=read(x,y)
   if(c>=65&&c<=68){r(x,y,3,1,c-1);r(x+1,y-1,2,1,c+1)}
  }
  for(let x of [39,191]){
   q(x,33,9,7,112);r(x+2,34,5,4,98);r(x+2,35,5,2,60);r(x+3,35,3,1,62)
   r(x,38,9,1,49)
  }
  rows(100,4,40,94,63,63,79)
  for(let x of [101,110,128,137])r(x,3,1,6,91)
 })
 paint('liftGate',()=>{
  for(let x=0;x<96;x+=12){
   for(let y of [11,47]){p(x+5,y,116);p(x+6,y,115)}
   r(x+1,21,1,11,114);p(x+1,20,115)
  }
 },96,60)
 function vend(x,y){
  rows(x+2,y+2,16,84,85,84)
  r(x+3,y+2,7,1,119)
  for(let j=0;j<3;j++){r(x+4,y+14+2*j,1+j,1,85);r(x+15-j,y+16+j,1+j,1,83)}
  r(x+8,y+34,6,1,85)
 }
 paint('passageRed',()=>{
  // Two local temperatures: tungsten over the poster, fluorescent over
  // the vending door. Keep the dark gaps between the fixtures.
  area(12,69,215,76,(c,x,y)=>{
   if(c===68)return x<95?(y<101?69:68):68
   if(c===91&&x>145)return y<94?117:116
   if(c===90&&x>145)return 115
   if(c===114&&y>124)return 49
  })
  vend(170,20)
  rows(175,67,16,114,115,116)
  for(let j=0;j<3;j++)r(175-j*2,72+j*3,9-j,1,117)
  pool(187,111,27,false)
  rows(73,15,12,97,74);r(74,16,9,1,77)
  cageBulb(74,8)
  for(let [x,y] of [[109,62],[120,65],[102,51]]){r(x,y,3,1,53);p(x+1,y,117)}
 })
 paint('vendingRed',()=>vend(0,0),28,44)
 paint('passageOpenRed',()=>{
  rows(8,7,11,79,94);rows(7,29,15,68,69,67)
  for(let j=0;j<3;j++)r(7-j,33+j*2,7,1,116)
 },28,44)
 paint('labRed',()=>{
  // A strip of warmth from the workbench catches the old woven rug.
  area(19,66,210,79,(c,x,y)=>{
   if(c!==67&&c!==68)return
   const d=x+Math.floor((y-67)*.64)
   if(d>99&&d<154&&d%21>2)return c===68?70:68
   if(y>135)return c-1
  })
  weave(55,76,117,56)
  for(let x of [79,114,149]){
   const n=x===114?12:5
   pen(75,x-n,104,x,104-n,x+n,104,x,104+n,x-n,104)
   for(let dx of [-1,1])r(x+dx*3,104,2,1,78)
  }
  rows(119,2,34,79,63,79)
  // A lamp lights a spill of notes beside the scientist's monitor.
  stamp(150,29,`
  .....bbb.....
  ....gttgb....
  ...gftttgb...
  ..gfttttggb..
  .gftttttgggb.
  bbbbbbbbbbbbb
  ...yWWWWWy...
  .....yyy.....`,{g:22,t:23,f:53,b:48,y:62,W:63})
  r(148,43,8,1,79);r(148,45,7,1,94)
 })
 for(let name of ['cabinetClosed','cabinetOpen','cabinetEmpty']){
  paint(name,()=>{
   // Aged hinges line up in all three phases of the doors.
   for(let x of [2,42])for(let y of [14,43]){
    b(x,y,4,7,114,48);r(x+1,y+1,2,1,116);p(x+1,y+3,75)
   }
   rows(9,3,30,50,52);r(12,4,10,1,85)
  },48,64)
 }
 function chamber(x,lit){
  // Matte lower columns flank polished coil faces. The spots in the
  // glass travel with the lit plate when the transmitter changes state.
  for(let k of [5,70]){
   r(x+k,38,1,13,lit?86:83);r(x+k+1,40,1,9,lit?119:85)
   for(let y of [8,30,55])r(x+k-2,y,5,1,lit?85:116)
  }
  for(let u of [20,50])r(x+u,76,8,1,lit?119:85)
  area(x+20,37,40,21,(c,i,j)=>{
   if(c!==51&&c!==50&&c!==83)return
   let d=i-x+Math.floor(j/2)
   if(d%19<3)return lit?85:52
  })
 }
 paint('teleportRoom',()=>{
  chamber(80,false)
  area(17,92,205,53,(c,x,y)=>{
   if(c!==115&&c!==90)return
   let dx=x-120
   if(dx*dx+(y-79)**2*2<1700)return 116
   if(Math.abs(dx)>78||y>132)return c===115?114:89
  })
  for(let x of [113,127])for(let i=0;i<3;i++)
   r(x+i,94+i*3,8-i*2,1,i?116:85)
  for(let [x,y] of [[20,24],[40,21],[58,49],[197,50]]){
   r(x,y,3,1,85);p(x,y,119)
  }
 })
 paint('teleportLit',()=>chamber(0,true),80,92)
 function yard(track){
  evening(false)
  // Raking sunlight picks out the aggregate but preserves the geometry
  // of the transformer shadows and the gate's two yellow arrows.
  area(12,67,212,80,(c,x,y)=>{
   if(c===69)return y<103?70:69
   if(c===114&&y>125)return 49
   if(c===114&&y<72)return 48
  })
  for(let [x,y] of [[32,109],[91,138],[61,89],[26,127],[172,115],[145,141],[210,123]]){
   let c=read(x,y)
   if(c===114||c===49){r(x,y,5,1,49);p(x+1,y-1,115)}
   if(c===69||c===70){r(x,y,4,1,68);r(x+3,y-1,2,1,71)}
  }
  for(let x of [184,209]){
   r(x,63,7,1,78);r(x,64,5,1,76)
  }
  // Wind has pressed the grass flat along the service fence.
  for(let x of track?[9,18,53,109,123,136]:[12,21,119,127,217]){
   stamp(x,60,'s....o.. .s.ht..o ..st..s. .htshs.. ...hhb..',{s:22,o:53,t:23,h:49,b:48})
  }
 }
 paint('substationRed',()=>{
  yard(false)
  for(let [x,n] of [[48,48],[144,32]]){
   rows(x+2,68,n-4,70,68)
   for(let i=x+2;i<x+n-2;i+=4){p(i+1,75,71);r(i+2,88,1,3,65)}
   r(x+2,92,7,1,78);r(x+4,93,4,1,75)
  }
  for(let x of [167,187,207,227])rows(x,26,7,76,78,79)
  pool(45,123,31,true)
  for(let x of [52,66])r(x,124,2,4,65)
 })
 paint('trackRed',()=>{
  yard(true)
  pool(27,106,37,false)
  // Blue wall plate on the siding, under the catwalk and clear of the
  // descending crowbar. Rivets are attached directly to the bracket.
  b(20,46,24,14,81,48);rows(21,47,22,115,82)
  for(let x of [22,41])p(x,53,117)
  stamp(26,49,'..y...yyyyy. .yy.......y. ..y......y.. ..y.....y... ..y....y.... .yyy...y....',{y:94})
  area(15,147,185,2,(c,x,y)=>c===114&&x%31<13?115:undefined)
  for(let i=0;i<6;i++){
   r(145+15*i,152,10,1,115);r(148+15*i,152,5,1,117)
  }
 })
}
