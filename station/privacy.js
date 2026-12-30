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

 // The fixed side pane takes up the left end. Both sections of the
 // raised sash align directly with the crates at x=128 and x=144.
 // All the daylight catches the sill itself. Leave the floor alone.
 start(51,47,48)
 r(1,0,49,43,49);r(2,1,47,40,112)
 r(3,2,12,39,84);r(4,3,10,32,85)
 r(4,13,10,21,86);r(4,21,10,13,52)
 for(let x of [9,12])l(x,4,x-5,13,86)
 r(3,11,12,2,49);r(3,30,12,2,49)
 r(4,32,10,9,51);r(5,33,8,1,52)
 r(15,0,1,43,51);r(16,0,1,43,48)
 r(17,2,32,37,85);r(17,12,32,22,86)
 r(17,20,32,13,94);r(17,26,32,9,71)
 // Rooftops and a narrow smokestack beyond the loading yard.
 r(17,32,32,10,52);r(38,23,3,11,51);r(37,22,5,2,51)
 r(40,24,1,8,52);r(42,27,7,11,51);r(45,25,2,3,51)
 r(17,25,5,9,51);r(18,23,2,4,51)
 for(let k=0;k<5;k++)r(20+k,31-k,15-k*2,1,51)
 r(20,32,15,8,51);r(23,34,2,2,94);r(26,34,2,2,52)
 r(37,36,12,4,50);r(17,37,32,5,50)
 r(17,0,32,3,49);r(18,2,30,1,51)
 for(let x of [17,33]){
  r(x,3,1,12,49);r(x+1,3,14,1,84)
  l(x+8,4,x+4,11,86);l(x+9,4,x+5,11,86)
  r(x+4,12,8,3,48);r(x+6,12,4,1,53)
  r(x+1,15,14,1,53)
 }
 r(16,13,34,1,49);r(16,14,34,1,48);r(48,3,1,10,49)
 r(1,42,49,1,52);r(0,43,51,1,93)
 for(let x of [17,33]){
  r(x,40,16,2,54);r(x,40,15,1,94)
  r(x,42,16,2,69);r(x+1,42,14,1,71)
  r(x,44,16,1,67);r(x+1,44,14,1,68)
 }
 emit('privacyWindow')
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
