// Freight elevator, seen from the high front corner. Still image includes
// the gate. Blit 96x60 at (72,18) from liftShaft + 96*(travel & 127),
// then draw liftGate at the same point before drawing the actors.
// The shaft has 60 rows of wraparound to avoid any seam during descent.
;(()=>{
 let seed=937
 const pick=n=>{seed=seed*16807%2147483647;return seed%n}
 const rows=(x,y,u,colors)=>colors.forEach((c,j)=>r(x,y+j,u,1,c))
 const cols=(x,y,v,colors)=>colors.forEach((c,i)=>r(x+i,y,1,v,c))
 function hazard(x,y,u,v,lit){
  for(let j=0;j<v;j++)for(let i=0;i<u;i++){
   let stripe=((i+j)%14)<7
   p(x+i,y+j,stripe?(j===0?62:j===v-1?75:lit?61:75):(j===0?49:48))
  }
 }
 function rivet(x,y,c=114){
  r(x,y,2,2,48);p(x,y,c)
 }
 // A landing, the concrete slab below it, and a bolted steel diagonal
 // between floors. The shaft is deliberately lower contrast than the cage.
 start(96,188,48)
 r(0,0,96,57,22)
 rows(0,0,96,[48,49,50,22,22,22,22,22,22,22,22,22,22,22,22,22,22,50,48,49])
 for(let [x,y,u] of [[3,6,9],[11,7,4],[28,21,7],[36,22,2],[76,14,6],[82,13,3],[37,40,10],[12,44,5],[65,41,4],[89,26,6]])r(x,y,u,1,49)
 for(let x of [7,36,65]){
  b(x,25,23,12,48,49);r(x+1,26,21,8,90);r(x+1,26,21,5,91)
  for(let i=5;i<22;i+=6)r(x+i,26,1,10,49)
  r(x+1,31,21,1,49);r(x+2,34,4,1,114)
 }
 for(let y of [45,50])rows(0,y,96,[50,48,49])
 rows(0,56,96,[48,114,49,48,112,48,48,49,49,49,48,112])
 r(0,68,96,56,114);r(0,68,96,9,49)
 r(0,77,96,2,48)
 for(let i=0;i<65;i++){
  let x=pick(96),y=81+pick(43)
  r(x,y,2+pick(7),1,49);if(i%3===0)r(x+2,y-1,3,1,49)
 }
 for(let x of [1,81]){
  cols(x,68,60,[48,114,49,49,48,48,49,48,112])
  for(let y of [73,103])rows(x-1,y,11,[48,114,49,48])
 }
 for(let d=0;d<9;d++)l(0,114+d,96,70+d,[48,115,49,49,49,48,48,112,48][d])
 for(let x=6;x<96;x+=18)rivet(x,117-Math.round(.46*x))
 rows(0,121,96,[112,48,114,49,49,48,112])
 for(let y=0;y<60;y++)for(let x=0;x<96;x++)p(x,128+y,a[x+y*w])
 emit('liftShaft')
 const shaft=a
 // Collapsible lattice. Leave the middle clear between the paired hinges,
 // just as the gate in the reference opens up between two rows of Xs.
 start(96,60,0)
 rows(0,0,96,[112,48,48]);rows(0,57,96,[48,112,112])
 for(let i=0;i<8;i++){
  let x=i*12
  for(let y of [4,40]){
   l(x,y,x+12,y+15,48);l(x,y+15,x+12,y,48)
   l(x,y+1,x+12,y+16,112);l(x,y+16,x+12,y+1,112)
   rivet(x+5,y+7,90)
  }
  r(x,0,1,60,112);r(x+1,3,1,54,48)
  for(let y of [4,19,40,55])rivet(x,y,65)
 }
 cols(46,0,60,[112,49,112,112])
 b(46,26,4,9,90,48);r(47,28,1,5,65)
 rows(0,58,96,[112,115])
 emit('liftGate')
 const gate=a
 start(240,160,112)
 // Counterweights, deep behind the cab. These edges remain dark enough
 // to carry the silhouette of the moving cage and its foreground uprights.
 for(let side of [0,1]){
  let X=x=>side?239-x:x
  for(let i=0;i<9;i++)l(X(0),64+i,X(45),99+i,[48,114,49,49,48,48,48,112,112][i])
  for(let [x,y,v] of [[4,0,147],[14,0,122],[28,0,88]]){
   r(X(x),y,1,v,49);r(X(x+1),y,1,v,48)
   for(let j=6;j<126;j+=44){
    for(let i=0;i<5;i++)r(X(x-2+i),j,1,3,i===1?114:48)
   }
  }
  r(X(9),0,1,159,48);r(X(11),0,1,159,48)
 }
 // Deck, kept quiet in the centre. The small diamond tread clusters thin
 // out underfoot where thousands of shoes have worn the steel smooth.
 for(let y=75;y<=137;y++){
  let inset=48-Math.floor((y-75)/2)
  for(let x=inset;x<240-inset;x++){
   let dx=Math.abs(x-120),dy=Math.abs(y-95)
   let tone=dx+Math.floor(dy*.60)
   let c=tone<42?68:tone<68?67:tone<77?65:64
   if(y<82)c=tone<70?66:64
   if(y<79||y>133)c=48
   if(y===120||y===90)c=c===68?67:c===67?66:64
   if(Math.abs(dx-(45+Math.floor((y-75)/4)))===0)c=65
   p(x,y,c)
  }
 }
 for(let j=0;j<13;j++)for(let i=0;i<33;i++){
  let x=24+i*6+(j%2)*3,y=83+j*4,c=a[x+y*w]
  if(c<65||c>68||c===68&&pick(6)>0||c===67&&pick(4)>0||y===119)continue
  let d=(i+j)%2===0?1:-1
  p(x,y,c-1);p(x+d,y+1,c-1)
  if(c<67)p(x+d,y,c+1)
 }
 for(let [x,y,u] of [[53,114,8],[50,112,4],[78,101,6],[83,100,3],[143,87,5],[148,88,3],[133,117,7],[130,118,4],[155,115,5],[151,114,7],[176,92,3],[66,127,7]]){
  let c=a[x+w*y];r(x,y,u,1,Math.max(64,c-1));p(x+u,y-1,c)
 }
 // Back wall. Grey-green enamel around the doors, a little exposed
 // primer, boxed guides, and a broad steel lintel.
 r(45,6,150,76,48);r(48,8,144,70,50)
 for(let x of [50,171]){
  b(x,16,19,59,51,49)
  r(x+2,18,15,54,50);r(x+2,18,15,1,49)
  rows(x+1,59,17,[49,51,50])
  for(let j=0;j<10;j++){
   let xx=x+2+pick(10),yy=21+pick(48)
   r(xx,yy,2+pick(4),1,49);p(xx,yy+1,51)
  }
  rows(x,74,19,[51,49,48,112])
 }
 for(let x of [68,168])cols(x,14,66,[48,114,49,112])
 r(72,18,96,60,112)
 for(let y=0;y<60;y++)for(let x=0;x<96;x++)p(72+x,18+y,gate[x+y*96]||shaft[x+y*96])
 rows(68,76,104,[112,115,49,48,112]);rows(69,80,102,[49,90,65,64])
 for(let i=71;i<171;i+=5)r(i,81,3,1,114)
 // Right-side controls match the signal button outside the elevator.
 cols(178,11,34,[48,67,65,48])
 for(let y of [24,31])rows(176,y,8,[48,115,49])
 b(173,39,14,22,49,48);b(174,38,12,21,115,112);r(175,40,10,17,114)
 for(let y of [44,52]){
  q(177,y-3,6,6,48);q(178,y-2,4,4,y===52?60:58)
  r(179,y-2,2,2,y===52?127:108)
 }
 for(let i of [175,183]){p(i,40,91);p(i,56,48)}
 stamp(52,29,`
 ......##......
 ......##......
 .....#yy#.....
 .....#yy#.....
 ....#yyyy#....
 ....#y##y#....
 ...#yy##yy#...
 ...#yy##yy#...
 ..#yyy##yyy#..
 ..#yyyyyyyy#..
 .#yyyy##yyyy#.
 .#yyyyyyyyyy#.
 ##############`,{'#':48,y:61})
 r(53,46,12,1,49);r(55,48,8,1,49);r(54,50,10,1,49)
 // Oblique side walls: dim open windows, steel sills, diagonal bracing,
 // lower painted panels, and split handrails anchored to the uprights.
 for(let right of [false,true]){
  function X(x){return right?239-x:x}
  for(let i=0;i<30;i++){
   let x=X(48-i),top=9+i,low=78+2*i
   r(x,top,1,low-top,48)
   r(x,top+6,1,low-top-12,49)
   r(x,top+11,1,24+Math.floor(i*.34),112)
   let sill=top+36+Math.floor(i*.34)
   r(x,sill,1,low-sill-5,50);r(x,sill,1,2,51);p(x,sill+2,49)
   r(x,low-6,1,3,49);r(x,low-3,1,3,112)
   if(i>4&&i<26){
    r(x,sill+6,1,low-sill-15,49);r(x,sill+7,1,low-sill-17,114)
    r(x,sill-4,1,4,48);p(x,sill-4,65);p(x,sill-3,49)
    if(i%5===0)p(x,sill+8,65)
   }
  }
  for(let j=0;j<5;j++)l(X(23),65+j,X(45),27+j,[48,114,49,48,48][j])
  for(let x of [22,34,46]){
   let top=13+48-x,bottom=78+2*(48-x)
   for(let i=0;i<4;i++)r(X(x+i),top-i,1,bottom-top-i,[112,114,49,48][i])
   if(x===34)for(let i=0;i<4;i++)r(X(x+i),63-i,1,4,[48,115,114,48][i])
  }
  for(let j=0;j<37;j++){
   const x=46-Math.round(j*2/3)
   for(let z=0;z<5;z++)p(X(x+z-2),55+j,[48,115,114,49,48][z])
  }
  for(let j=0;j<7;j++)l(X(18),39+j,X(46),11+j,[112,49,114,49,48,48,112][j])
 }
 // Hood at the top of the cage. The large tube light has a brass guard.
 for(let i=0;i<17;i++)r(31+i,i,178-i*2,1,i<12?49:48)
 for(let i=0;i<5;i++)for(let dx of [0,92])l(44+dx,0+i,99+dx,11+i,[48,114,49,48,112][i])
 rows(45,11,150,[112,49,114,49,48,112,112])
 hazard(70,12,100,5,true)
 for(let x of [48,62,174,188])rivet(x,13,115)
 q(92,0,56,12,48);q(94,1,52,10,50);q(97,2,46,8,52)
 q(99,3,42,6,93);q(100,4,40,4,119)
 for(let x of [101,110,128,137])r(x,3,1,6,91)
 // Front sill casts a dark edge. Tread and warning paint give a strong
 // foreground read without covering either character or the game text.
 rows(18,131,204,[112,115,114,49,48,112,112,48,48,48,48,48,48,112,48,48,112])
 hazard(25,137,190,6,true)
 for(let x of [32,61,101,134,173,202]){
  b(x,144,5,9,49,112);rivet(x+1,146);rivet(x+1,150)
 }
 for(let x of [15,211]){
  b(x,31,14,116,48,112)
  cols(x+1,32,112,[48,49,114,49,49,48,48,48,49,49,48])
  for(let y of [40,90,128]){
   rows(x,y,14,[112,114,49,49,48,112])
   rivet(x+3,y+2,115);rivet(x+9,y+2,115)
  }
 }
 emit('liftCab')
})()
