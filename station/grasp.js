// Can handling. Walk order is the same as stepsArt. Lift index is
// 3*face + (0: empty reach, 1: close the grip, 2: straighten the knees).
// tinSpin at frame zero is also the floor object. All pivots are pixels.
;(()=>{
 const m={...hair,c:85,b:83,h:97,W:119,G:117,S:115,D:114,
          Q:106,R:58,O:59,P:109,F:119,Y:62}
 const draw=(x,y,art,flip=false)=>stamp(x,y,art,m,flip)
 // Top ring, pull tab, slanted cream stripe, recessed aluminium base.
 // The label follows the cylinder. The specular strip stays toward the
 // light, so the far half of the turn has its own six-o'clock highlights.
 const upright=`
 .######.
 #WGDSGG#
 #SGGGSS#
 #OPRRRQ#
 #OPRRRQ#
 #ORRFFQ#
 #RFFFRQ#
 #FFRRRQ#
 #ORRRQQ#
 #RRRQQQ#
 #SGGGSS#
 .######.`
 const spins=[]
 for(let [x,y,art] of [[4,2,upright],[1,2,`
 ........###...
 ......##PGW#..
 ....##OPRSGG#.
 ..##PORFRRSD#.
 .#WOPRRFRQSD#.
 #GWORRRFFRQGS#
 #SGQRRRRFRQG#.
 .#GGRRRRFF##..
 .#SSQQRR##....
 ..#SGQ##......
 ...###........`],[1,2,`
 ...###........
 ..#WWG##......
 .#GGROOP##....
 .#SGROOFOR##..
 #DSRRRFFRRRG#.
 #SGQRRFRRRSGW#
 .#QQRFFRRSGGS#
 ..##RFRRQGGD#.
 ....##QQQSSD#.
 ......##QS##..
 ........##....`],[4,2,`
 .######.
 #WGGGSS#
 #PRRRRQ#
 #ORRRRQ#
 #ORRRFF#
 #ORFFFR#
 #RFFRRQ#
 #RRRRQQ#
 #RRRQQQ#
 #SGGGSS#
 #SGGDSG#
 .######.`],[1,2,`
 ........###...
 ......##RWG#..
 ....##OFRSGG#.
 ..##PORFFRSG#.
 .#WORRRFRRQS#.
 #GGRRRRFFRQSG#
 #DSQRRRRFRQG#.
 .#SGQRRRRQ##..
 .#SDQQRR##....
 ..#GSQ##......
 ...###........`],[1,2,`
 ...###........
 ..#GGW##......
 .#DGROOP##....
 .#DSROFFRR##..
 #SSRORFRRRRG#.
 #GGQRFFRRRSGG#
 .#GQQFRRRRSGS#
 ..##QFRRQQGG#.
 ....##QQQSSG#.
 ......##QS##..
 ........##....`]]){
  start(16,16,0);draw(x,y,art);spins.push(a)
 }
 emit('tinSpin',Buffer.concat(spins))
 const shoes=Buffer.from(src.match(/stepsArt\[\]=\{([^}]+)/)[1].trim().split(',').map(Number))
 const jacketFront=`
 ....###..###....
 ...#bcc##ccb#...
 ..#bbbbabbbbb#..
 .#bbaaaaaaaabb#.
 .#baaakkaaaabb#.
 .#kkaakkkkaakk#.
 ..###kkkkkk###..
 .....######.....`
 const jacketBack=`
 ....##ssds#....
 ...#bccbbbc#...
 ..#bbbaaaabb#..
 .#bbaaaaaaabk#.
 .#babbbbbaakk#.
 .#kaaaaaaaak#..
 ..#kkkkkkkk#...
 ...#nnnnnn#....`
 const jacketProfile=`
 ....#ssdd#.......
 ...#bbbbaak###...
 ..#bbcbbbakkbb#..
 ..#bbaabbbbaak##.
 ..#baaaabbbbaaff#
 ..#kaaaaakkkksss#
 ...#kkkkkkk#####.
 ...#nnnnnn#......`
 // Fingers wrap opposite sides of the stripe, with a stepped bunch of
 // knuckles in front of the can. Leave the upper lid and lower rim visible.
 const frontGrip=`
 .###......###.
 #bb#......#bb#
 #ba##....##ab#
 #akff....ffka#
 .#ksff..ffsk#.
 ..#ds....sd#..
 ...##....##...`
 const profileGrip=`
 .###..........
 #bcb##........
 #bbbb##..##...
 .#abbbb##ff#..
 ..#aabbafffs#.
 ...#kaassssd#.
 ....########..`
 const backGrip=`
 .....##.
 ....#ff#
 ...#ffs#
 .##bss#.
 #bbba#..
 #aaa#...
 .###....`
 function faceAt(f,x,y,bent){
  const profile=f>=2
  let head=[front,back,side,side][f]
  if(bent&&profile)head=`
 .....#######....
 ...##hhhhhhh##..
 ..#httHHttttth#.
 .#hthhttthhhhth#
 .#htthhhhhhhht#.
 #hhhhhhhhffssh#.
 #hhhhhhfffffh#..
 #hhhhhh######...
 .#hhh##hss#wge#.
 .#hhfsfffs#ffe#.
 ..#hdsssffsh##s#
 ...#hfffffffhh#.
 ....#sshhtthh#..
 .....##hhhhh#...
 .......#####....`
  if(bent&&f===0)head=`
 .....######.....
 ...##hhhhhh##...
 ..#htHHtttthh#..
 .#httthtthhthh#.
 .#hthhttththhh#.
 .#hhthfffffthh#.
 .#hhfffffffshh#.
 .#h####ff####h#.
 .#s#wge##wge#s#.
 .#d#ffe##ffe#d#.
 ..#s##ssfs##s#..
 ...#htffffth#...
 ....#hhffhh#....
 .....######.....`
  draw(x,y,head,f===3)
 }
 function loaded(f,bob,run,low){
  const flip=f===3,profile=f>=2
  let headY=low===2?5:low===1?4:1+bob
  let shoulder=low===2?18:low===1?16:14+bob
  if(f===0){
   draw(2,shoulder,jacketFront)
   faceAt(f,2,headY,low===2)
   let y=low===2?16:low===1?15:13+bob
   draw(6,y,upright)
   draw(3,y+2,frontGrip)
  }else if(f===1){
   let y=low===2?13:low===1?11:9+bob
   draw(12,y,upright)
   draw(2,shoulder,jacketBack)
   faceAt(f,low?1:2,headY,false)
   draw(11,y+6,backGrip)
  }else{
   let y=low===2?16:low===1?14:11+bob
   draw(flip?1:2,shoulder,jacketProfile,flip)
   faceAt(f,2+(flip?-1:1)*(low===2?2:run||low?1:0),headY,low===2)
   draw(flip?0:12,y,upright)
   draw(flip?0:18,y+4,'.# f# f# s# .#',flip)
   draw(flip?2:4,y+4,profileGrip,flip)
  }
 }
 const walking=[],lifting=[]
 for(let f=0;f<4;f++){
  for(let k=0;k<9;k++){
   start(20,28,0)
   let i=k?1+(k-1)%4:0,bob=i===1||i===3?0:1
   const feet=f>=2?21:22,pos=(9*f+k)*560
   shoes.copy(a,20*feet,pos+feet*20,pos+560)
   if(f>=2&&i===1&&k<5)r(f===3?14:0,21,6,2,0)
   loaded(f,bob,k>=5,0)
   walking.push(a)
  }
  for(let i=0;i<3;i++){
   start(20,28,0)
   let flip=f===3,profile=f>=2
   if(profile)draw(2,20,`
 ...#kkkaaak#....
 ..#akk###ka#....
 .#akk#...#kk#...
 .#kk#....#kk#...
 #hhh#....#hhh#..
 #hhth#...#hhth#.
 ######...######.`,flip)
   else draw(2,20,`
 ....#aaaaaa#....
 ...#aakkkkaa#...
 ..#aak####kaa#..
 ..#kkk#..#kkk#..
 .#hhh#....#hhh#.
 .#hth#....#hth#.
 .#####....#####.`)
   if(i>0)loaded(f,0,false,i===1?2:1)
   else if(f===0){
    draw(2,17,jacketFront)
    faceAt(f,2,5,true)
    draw(3,19,'###........### #bb#......#bb# #ab#......#ba# #ff#......#ff# #sf#......#fs# .##........##.')
   }else if(f===1){
    draw(2,17,jacketBack)
    draw(12,17,'..##.. .#bb#. #bbaf# #baas# #kk##.')
    faceAt(f,1,5,false)
   }else{
    draw(flip?1:2,17,jacketProfile,flip)
    faceAt(f,flip?0:4,5,true)
    draw(flip?2:7,18,'###........ #bb##...... #bbbb##.... .#aabbb###. ..#kaabfff# ...###kssf# ......####.',flip)
   }
   lifting.push(a)
  }
 }
 emit('tinCarry',Buffer.concat(walking))
 emit('tinLift',Buffer.concat(lifting))
})()
