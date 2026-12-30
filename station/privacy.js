// Back room. The centre locker has been converted into a switch cabinet.
// 30 x 40 at (36,0). The hinge stays at (10,10) in each new drawing.
;(()=>{
 const tones={'#':112,k:113,d:114,s:115,g:116,a:117,w:118,
    b:97,r:122,R:124,y:61,Y:62,W:119}
 const rig=[]
 for(let phase=0;phase<3;phase++){
  start(30,40,0)
  r(6,8,19,32,49);r(7,9,17,30,50)
  r(8,11,1,26,51);r(21,11,1,23,49)
  // Bracket, mounting plate, and the short run of conduit to the lever.
  b(4,0,13,5,114,112);r(5,1,10,1,116)
  b(7,3,7,12,114,112);r(8,3,1,8,116)
  r(6,15,2,15,48);r(7,16,1,13,51);r(6,28,9,2,48)
  r(7,28,9,1,51);r(6,20,3,2,48)
  q(10,26,14,14,48);q(10,25,13,14,112)
  r(11,26,11,11,114);r(12,26,9,1,116)
  r(12,28,9,8,112);r(13,29,7,6,113)
  r(15,37,3,1,phase?49:124)
  stamp(12,phase?31:27,phase?
   '..#####.. ..#sss#.. .#ggggg#. #ggggggg# #ddddddd# .#######.':
   '.#######. #aaaaaaa# #RRyyyRR# .#rrrrr#. ..#bbb#.. ..#####..',tones)
  if(!phase){
   // Raised, with a red recording lens peering down past the metal hood.
   stamp(6,3,`
   .....#########.........
   ...##wwwwwwwww##.......
   ..#aagggggggggga##.....
   ..#sgggsssssssggaa##...
   .##dssdsdsdsssssgaaa##.
   .#kdssdssss###########.
   .#kkddsssd#gggggggggg#.
   ..##kddssd#g########s#.
   ....##kddd##kbrrrrbk##.
   ......##kd##bRYYRRrb##.
   ........###krYWWYRRrk#.
   ..........#krRYYRRRrk#.
   ..........##bRRRRRrb##.
   ..........##kbrrrrbk##.
   ...........#d######d#..
   ............########...`,tones)
  }else if(phase===1){
   stamp(6,4,`
   ...#######.............
   ..#wwwwwww##...........
   .#agggggggga#..........
   .#sgggssssgga#.........
   .#dsssssssssga#........
   .#dsssdssdssgga#.......
   ..#dssdssdsssgga#......
   ..#kddsssssssggga#.....
   ...#kddss##########....
   ....#kdd#agggggggg#....
   .....#kd#g########s#...
   ......#d##kkkkkkkk##...
   .......###kbrrrrbk##...
   ........#kbrRrrRrbk#...
   ........#kbrrrrrrbk#...
   ........##kbrrrrbk##...
   .........#d######d#....
   ..........########.....`,tones)
  }else{
   // No power. The hanging camera's glass is now almost edge-on.
   stamp(5,5,`
   ....########....
   ...#wwwwwwwa#...
   ..#agggggggga#..
   ..#gsssssssss#..
   ..#gsssssssssd#.
   ..#gsssssssssd#.
   ..#gsddddddssd#.
   ..#gsssssssssd#.
   ..#gsddddddssd#.
   ..#gsssssssssd#.
   ..#gsssssssssd#.
   ..#gsssssssssd#.
   .##############.
   .#gggggggggggs#.
   .#dddddddddddk#.
   ..############..
   ...#kkkkkkkk#...
   ....#dddddd#....
   .....######.....`,tones)
  }
  stamp(6,6,'..####.. .#gggs#. #gdddds# #gdkkds# #sdkksd# #sddddk# .#dddk#. ..####..',tones)
  rig.push(a)
 }
 emit('privacyRig',Buffer.concat(rig))

 // The desk goes dark apart from a reflection in the glass. Use instead
 // of the idle frame at (180,2) until a private call is in progress.
 start(52,30,0)
 require('./callscreen.js').frames[0].copy(a)
 for(let x=0;x<52;x++)for(let y=0;y<30;y++){
  if(x>=10&&x<42)continue
  let i=y*w+x
  if(a[i]&&a[i]!==112)a[i]=a[i]===50?113:48
 }
 r(33,2,2,1,114);r(12,4,28,22,112)
 r(13,5,26,20,113)
 for(let y=5;y<25;y++){
  let x=30-Math.floor((y-5)*.6)
  r(x,y,3,1,114);r(x+5,y,1,1,114)
 }
 r(13,22,26,3,112);r(13,5,1,20,112)
 emit('privacyDark')

 // Back-room clerestory at (111,0). Fixed pane at left, clear span
 // x=128..159. The high sill lines up with either upper crate.
 start(51,47,48)
 r(1,0,49,26,49);r(2,0,47,25,112)
 // Fixed pane and the top of a raised sash. Open air below.
 r(3,0,12,24,84);r(4,0,10,19,85)
 r(4,8,10,11,86);r(4,13,10,7,52)
 for(let x of [9,12])l(x,0,x-4,7,86)
 r(3,6,12,2,49);r(3,18,12,2,49)
 r(4,20,10,4,51);r(5,21,8,1,52)
 r(15,0,1,27,51);r(16,0,1,27,48)
 r(17,0,32,24,85);r(17,7,32,17,86)
 r(17,12,32,12,94);r(17,16,32,8,71)
 // Rooftops and a narrow smokestack beyond the loading yard.
 r(17,19,32,6,52);r(38,13,3,8,51);r(37,12,5,2,51)
 r(40,14,1,7,52);r(42,16,7,8,51);r(45,14,2,3,51)
 r(17,15,5,9,51);r(18,13,2,4,51)
 for(let k=0;k<5;k++)r(21+k,20-k,15-k*2,1,51)
 r(21,20,15,4,51);r(24,21,2,2,94);r(28,21,2,2,52)
 r(37,23,12,1,50);r(17,23,5,1,50)
 for(let x of [17,33]){
  r(x,0,1,7,49);r(x+1,0,14,1,84)
  l(x+8,1,x+5,5,86);l(x+9,1,x+6,5,86)
  r(x+5,5,6,2,48);r(x+6,5,4,1,53)
  r(x+1,8,14,1,53)
 }
 r(16,6,34,1,49);r(16,7,34,1,48);r(48,0,1,6,49)
 // Old painted steel and the shadow cast by the overhanging sill.
 // The scarred wall below it stays visible until the crates are stacked.
 r(0,29,51,16,49);r(0,31,51,11,50)
 r(1,32,48,1,51);r(1,42,49,1,51);r(50,31,1,12,48)
 for(let x of [1,15,49]){
  r(x,29,1,14,48);if(x!=49)r(x+1,31,1,11,51)
 }
 r(3,32,11,10,49);r(4,33,9,8,50)
 for(let y of [34,36,38])r(5,y,7,1,49)
 for(let x of [17,33]){
  // Worn paint under a pair of grab rails, polished by boots.
  r(x+2,31,10,2,50);r(x+12,31,2,1,49)
  stamp(x+3,x==17?33:34,`
.....sss....
.ss.ds...s..
...d...d....
..d...d.....
....dd......
...sd.......
..dd........`,{s:51,d:49},x==33)
  r(x+4,32,1,2,49);r(x+9,32,1,1,49)
 }
 r(1,24,49,1,52);r(0,25,51,2,93)
 for(let x of [17,33]){
  r(x,24,16,2,54);r(x,24,15,1,94)
  r(x,26,16,2,69);r(x+1,26,14,1,71)
  r(x,28,16,1,67);r(x+1,28,14,1,68)
  stamp(x+3,26,`
###....###
#Y#....#Y#
#yYYYYYYy#
#RooooooR#
.########.`,{...tones,o:60,A:61,R:59,r:58})
 }
 emit('privacyWindow')
 // On the crate the far and near top rails are separated by two
 // boards. The lower left strap passes behind the longer brace.
 const boards=`
.##############.
#AGGGhhGGGGhhGA#
#DgggdtgggdtggD#
#DgggdtggggtggD#
#WaaHHHHGHHHaaW#
#sDgttttgtttDsS#
#kkhGdmmmdmGgkk#
#gddhGddmdGgdtb#
#gmdmhGdmGgmmtb#
#gdtdmhGGgdmmtb#
#gmdmdhGGtdmmtb#
#gtmmGgmhGtmdtb#
#gtmGgdmmhGdmtb#
#wwGgdmmddhGgws#
#sDgttgttttgDsS#
#kkdmmmmmmmdkkk#
#dd##########dd#
.##..........##.`
 const lumber=[]
 for(let phase=0;phase<3;phase++){
  start(16,18,0)
  const wood=[
   {d:73,m:74,t:75,g:76,G:76,h:77,H:77},
   {d:73,m:74,t:75,g:76,G:77,h:78,H:79},
   {d:72,m:73,t:74,g:75,G:75,h:76,H:76}
  ][phase]
  const iron=[
   {A:116,D:112,W:118,w:117,a:116,s:115,S:114},
   {A:117,D:112,W:119,w:118,a:117,s:116,S:115},
   {A:114,D:112,W:116,w:115,a:114,s:114,S:113}
  ][phase]
  stamp(0,0,boards,{'#':40,b:72,k:113,...wood,...iron})
  if(phase===2){
   r(0,0,16,1,40);r(1,1,14,2,72)
   r(3,3,10,1,73)
  }
  lumber.push(a)
 }
 emit('stairCrate',Buffer.concat(lumber))
})()
// The desk foot holds up the live monitor. Its volume stops the loose crate
// being pushed left from the wall, while still leaving room to pull it.
;(()=>{
 start(16,19,0)
 b(0,0,16,18,66,40);r(1,1,14,1,69)
 for(let y of [3,10]){
  b(2,y,12,6,65,41);r(3,y+1,10,1,67)
  r(6,y+2,4,1,71);r(6,y+3,4,1,40)
 }
 emit('cabinetFoot')
 // Four distinct views of the iron test weight, drawn on the same grid.
 const frames=[]
 for(let tilt of [0,-1,0,1]){
  start(20,22,0)
  const k=frames.length
  function point(x,y,c){
   p(2+x-(y<5?tilt:y>12?-tilt:0),2+y+(x<4?tilt:x>11?-tilt:0),c)
  }
  for(let y=0;y<18;y++)for(let x=0;x<16;x++){
   let shade=(x==0||x==15||y==0||y==17)?112:y==1?118:y<4?116:y==4?113:y>14?113:x==1?116:x==14?114:115
   if(y>4&&y<15&&x>3&&x<12)shade=114
   if((x==2||x==12)&&y>0&&y<17)shade=113
   if((x==3||x==13)&&y>0&&y<17)shade=y<4?62:60
   if(x>4&&x<11&&y>=8&&y<=11)shade=y==9&&x>5&&x<10?(k==0?84:86):112
   if(y==1&&x>=4+k*2&&x<7+k*2)shade=119
   point(x,y,shade)
  }
  frames.push(a)
 }
 emit('ironWeight',Buffer.concat(frames))
})()
