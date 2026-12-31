// Odessa command post. Copper stove light, shadows between the rafters.
// All drawings use a single 240x160 pixel grid.
;(()=>{
start()
r(0,14,240,77,41)
for(let j=0;j<9;j++)for(let i=0;i<14;i++){
 let x=i*20-(j&1)*10, y=14+j*8,k=[49,49,49,41,49,64][rand(6)]
 r(x,y,19,7,k);if(k==49&&rand(2))r(x+2,y,11,1,65)
}
for(let x of [0,76,154,230]){
 b(x,0,12,90,64,1);r(x+2,8,2,72,65);r(x+10,8,1,74,49)
 for(let y of [20,67]){b(x,y,12,5,41);p(x+2,y+2,83);p(x+9,y+2,50)}
}
b(0,80,240,11,64);r(0,81,240,2,66)
for(let j=0;j<9;j++){
 let y=90+j*9;r(0,y,240,8,65)
 for(let x=(j%3-2)*39;x<240;x+=108){
  r(x,y,1,8,64);r(x+2,y,104,1,66)
  for(let i=0;i<7;i++)r(x+4+rand(83),y+2+rand(6),3+rand(18),1,rand(2)?64:66)
  p(x+3,y+3,49);p(x+105,y+3,49)
 }
}
r(64,101,110,42,40);r(66,101,106,41,105);b(68,102,102,38,106,110);b(71,104,96,34,105,67)
for(let i=0;i<9;i++)for(let y of [108,134]){o(79+10*i,y,4,2,107);o(79+10*i,y,2,1,109)}
r(80,143,80,17,40);r(82,144,76,16,49);r(83,145,74,1,66)
for(let i=0;i<6;i++)r(86+i*12,148,9,12,64)
b(18,21,54,45,65,40);b(20,22,50,42,68,66)
for(let y=0;y<36;y++){
 let t=34+Math.round(6*Math.cos(y/4))+rand(2)
 r(23,y+25,t-23,1,52);r(t,y+25,2,1,70)
}
for(let i=0;i<5;i++){let x=41+rand(20),y=32+rand(23);r(x,y,4,2,67);r(x,y+3,6,1,67)}
l(42,55,55,44,106);l(55,44,44,30,106)
for(let [x,y] of [[42,55],[55,44],[44,30]]){o(x,y,1,2,105);p(x,y-1,126)}
r(22,21,12,2,69);r(62,63,9,2,69)
// High windows with a view of boots at street level
for(let x of [93,124,168,197]){
 b(x,19,24,17,83);r(x+2,21,20,9,85);r(x+1,30,22,4,82);r(x+11,20,2,15,41)
 r(x-1,35,26,2,40);r(x,35,24,1,50)
}
r(99,21,5,7,41);r(96,27,8,3,40);r(108,22,4,8,40)
for(let x of [99,116]){
 b(x,46,15,32,49);r(x+2,47,2,29,50);r(x+1,51,13,2,40);r(x+1,70,13,2,40)
}
for(let x of [16,201,217]){
 b(x,78,15,15,66);l(x+1,79,x+13,91,64);l(x+1,80,x+12,91,68);r(x+1,79,13,1,69)
}
// Switchboard, field telephone and paperwork
b(166,71,40,21,64);r(167,73,38,2,67);r(169,78,34,12,65);r(171,82,9,1,40)
b(191,56,15,15,50);b(193,58,11,6,80);r(194,59,6,2,62);l(202,56,198,42,40)
q(172,62,16,10,40);q(174,63,12,7,42);o(180,66,3,2,52);o(180,66,1,1,40)
q(170,59,20,5,1);r(174,59,12,1,50);r(171,62,4,4,40);r(185,62,4,4,40)
cable(181,68,198,67,13,1)
for(let i=0;i<4;i++){r(0,3+i*3,240,2,i==2?65:64);r(0,4+i*3,240,1,40)}
cable(0,12,119,8,10,1);cable(120,10,239,13,5,1)
r(118,0,3,36,40);o(119,39,8,5,66);o(119,39,5,4,61);o(119,38,3,4,63)
r(116,32,7,4,40);r(114,34,11,4,57);r(111,36,17,2,40);r(112,38,15,1,60)
// Caged lamp. Two overlapping colour ramps keep the seams in the
// masonry and the relief of the old cylinders visible through the light.
{
 const spill={40:41,41:64,49:65,50:66,64:65,65:66,66:67}
 const core={40:56,41:65,49:66,50:67,64:66,65:67,66:68}
 for(let y=42;y<99;y++)for(let x=79;x<160;x++){
  const k=y*w+x,d=Math.abs(x-119),u=9+Math.floor((y-42)*.61)
  if(d>=u)continue
  const ramp=d<u*.63?core:spill
  a[k]=ramp[a[k]]??a[k]
 }
 r(112,39,1,4,73);r(126,39,1,4,73)
 r(114,44,11,1,72);r(116,44,7,1,75);r(118,45,3,1,76)
 r(116,39,1,5,75);r(122,39,1,5,75)
 // Perimeter of the working map, surveying ticks and the plotted route.
 for(let t=24;t<67;t+=5){
  r(t,24,1,t%2?3:2,43);r(t,60,1,2,43)
 }
 for(let j=31;j<59;j+=6)r(23,j,2,1,51)
 stamp(60,28,'..d.. .dhd. ddhdd .g.g. ..d.. ..d..',{d:49,g:50,h:93})
 stamp(24,52,'....... .h.h.h. .ddddd. .ddddd. .h.h.h.',{h:86,d:50})
 for(const [x,y] of [[42,55],[55,44],[44,30]]){
  o(x,y,2,2,105);o(x,y-1,1,1,59);p(x,y-2,62)
 }
 // Blown sky beyond the high windows, striped light on the floorboards.
 for(const x of [124,168,197]){
  r(x+2,21,9,3,86);r(x+13,21,9,3,86)
  l(x+2,28,x+7,23,84);l(x+4,28,x+9,23,84)
  r(x+13,28,9,2,84);r(x+17,27,5,1,84)
  r(x+2,36,19,1,115)
 }
 for(let y=96;y<149;y++){
  const start=183+Math.floor((y-96)*.38)
  for(let x=start;x<start+39&&x<w;x++){
   if((x-start)%21>16||y===122||y===123)continue
   const i=y*w+x
   a[i]=({64:89,65:90,66:91})[a[i]]??a[i]
  }
 }
 for(let t=0;t<49;t++){
  const x=65+t*2
  r(x,141,1,2,67);r(x,142,1,2,t%3?68:65)
 }
 // Recessed shelves and a row of field manuals.
 b(32,68,40,11,49,1);r(32,78,40,2,64)
 for(let n=0;n<7;n++){
  const x=34+n*5,y=68+n%3
  r(x,y,4,10-n%3,[73,50,107,49][n%4]);r(x,y+1,1,8-n%3,65)
  r(x+1,75,3,1,n%2?53:69)
 }
 // Ivory switch labels and the coiled receiver lead.
 r(195,65,9,1,115);r(195,67,3,1,84);r(201,67,3,1,45)
 for(let x=188;x<=195;x+=2){r(x,72-(x-188)/2,1,3,40);p(x,73-(x-188)/2,49)}
}
// Table as a foreground sprite so the Colonel can stand behind it
emit('kkCellar14')
start(74,24,0)
for(let x of [5,63])b(x,11,6,13,64)
b(2,7,70,11,64);r(4,12,66,3,65);b(0,1,74,11,67);r(1,10,72,1,69)
b(18,2,36,9,70,66);r(21,3,12,7,85);r(30,3,6,4,85);l(29,8,46,4,107);r(46,4,2,2,124)
b(58,0,6,8,86);r(59,1,4,2,40);b(63,2,4,4,67,85)
r(5,2,9,5,93);r(6,3,7,1,67);r(6,5,4,1,67)
emit('kkDesk14')
start(42,27,0)
b(0,0,42,27,82,112);b(2,2,38,23,83,80)
for(let i=4;i<39;i+=5){r(i,3,1,21,84);r(i+1,3,2,21,82);r(i+3,3,1,21,81)}
r(1,1,40,1,85);r(1,24,40,2,81);b(27,5,10,7,86,82);r(29,7,6,1,107);r(30,9,3,1,82)
emit('kkSteel14')
start(30,14,0)
q(11,0,8,6,40);r(13,1,4,3,51);q(4,4,22,6,112);q(6,4,18,5,100);r(8,4,12,1,102)
b(0,7,30,7,49);r(1,8,28,3,60);for(let i=2;i<28;i+=6){l(i,10,i+2,8,40);l(i+1,10,i+3,8,40)}
r(2,12,26,1,83)
emit('kkMag14')
start(30,48,0)
for(let x of [0,19]){b(x,41,11,7,81);r(x+1,42,9,1,84);r(x+4,27,3,16,40)}
b(7,2,16,37,80);b(9,0,12,37,82);r(10,2,2,30,83);b(12,4,6,30,40);r(14,7,2,26,50)
b(6,11,18,7,81);r(8,12,14,2,84);b(5,31,20,10,81);r(7,32,16,1,83)
emit('kkPound14')
start(18,13,0)
q(0,2,18,11,40);r(1,5,16,6,50);r(2,3,14,3,70);r(5,1,8,2,40);r(6,2,6,1,50)
b(6,5,6,6,94);r(8,6,2,4,108);r(7,7,4,2,108)
emit('kkLunch14')
// The chitin tessellation and the ship's interlocked radar waves wrap every 64 lines.
let strips=[]
for(let k of [0,1]){
 start(304,64)
 for(let y=0;y<64;y++)for(let x=0;x<304;x++){
  let u=(x+((y>>5)&1)*16)%32-16,v=y%32-16
  let d=Math.max(Math.abs(u)*2,Math.abs(v)*2,Math.abs(v)+Math.abs(u))
  let t=(Math.abs(u)*2+Math.abs(v)*3)&31
  if(k){
   const f=(y+Math.abs(x%64-32)/2)&31,g=(y+32-(Math.abs(x%64-32)>>1))&31
   p(x,y,[80,81,81,82,81,80,80,81][f>>2]);if(g<2)p(x,y,42);if(f==7&&g<=14)p(x,y,83)
  }else p(x,y,d>28?56:t<4?66:t<12?58:t<26?57:64)
 }
 strips.push(a)
}
emit('kkWake14',Buffer.concat(strips))
})()
