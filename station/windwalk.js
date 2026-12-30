// Preserve the feet and the moving head of each native walking cel.
// The held iron is grafted to the shoulder, so its bob matches the stride.
;(()=>{
 const walk=Buffer.from(src.match(/stepsArt\[\]=\{([^}]+)/)[1].trim().split(',').map(Number))
 const m={...hair,c:85,b:83,h:97,R:124,D:58,o:125,S:115,G:116,W:119,E:62,Y:61}
 const raised=`
 .####..
 #GWGG#.
 #G##SG#
 #S#.#R#
 .#..#o#
 ....#R#
 ....#R#
 ....#R#
 ....#o#
 ....#R#
 ....#R#
 ....#R#
 ....#D#
 ....#S#
 ....#G#
 ....###`
 const hand=`
 ..###....
 .#fff#...
 .#fss#...
 .#ssdk#..
 .#bbbc#..
 .#abbba#.
 ..#abba#.
 ...#aka#.
 ....###..`
 let cels=[]
 for(let f=0;f<4;f++)for(let i=0;i<5;i++){
  start(20,32,0)
  const pos=560*(9*f+i),bob=i===1||i===3?0:1
  walk.copy(a,80,pos,pos+560)
  // Replace only the arm-swing band. The cuffs of the longest strides
  // can extend as low as the waist, so mask those outermost pixels too.
  if(f<2){
   const mirror=f===1
   r(0,18,20,8,0)
   stamp(2,19+bob,`....#bckkcb#.... ...#bbaaabbk#... ..#bbabcaakak#.. ..#baabkaakak#.. ..#aaabkaaakk#.. ...#kkkkkkkk#... ...#nnnnnn##....`,m,mirror)
   stamp(mirror?3:12,20+bob,'.##.. .#bb# .#ab# .#aa# .#ff# .#ss# ..##.',m,mirror)
   stamp(2,5+bob,mirror?back:front,m)
   stamp(mirror?13:0,bob,raised,m,mirror)
   stamp(mirror?10:1,13+bob,hand,m,mirror)
  }else{
   let mirror=f===3
   r(0,19,20,7,0)
   stamp(1,19,steps[0],m,mirror)
   // Restore each boot below the belt instead of reusing the rest pose.
   walk.copy(a,26*20,pos+22*20,pos+560)
   stamp(2,5+bob,side,m,mirror)
   stamp(mirror?13:0,bob,raised,m,mirror)
   stamp(mirror?9:2,13+bob,hand,m,mirror)
   stamp(mirror?9:6,21,'#bbba #aaak .kaa# .kaa# .nnn#',m,mirror)
  }
  cels.push(a)
 }
 emit('pryWalk',Buffer.concat(cels))
 // Rear view. At contact, the hook is hidden by the target and the
 // player's hair. The impact star remains above the upper silhouette.
 const north=[]
 for(let i=0;i<4;i++){
  start(32,48,0)
  const cel=(x,y,s)=>stamp(x,y,s,m)
  cel(8,39,`
 ...#kknnnnkk#...
 ...#nnnnnnnn#...
 ...#akk##kka#...
 ..#akk#..#kka#..
 ..#kkk#..#kkk#..
 .#hhh#....#hhh#.
 #hthh#....#hhth#
 #####......#####`)
  if(i===1){
   cel(12,7,`
 .....####....
 ....#WGGG#...
 ...#GS##SG#..
 ...#S#..#o#..
 ....#...#R#..
 ........#R#..
 ........#o#..
 ........#R#..
 ........#R#..
 ........#o#..
 ........#R#..
 ........#R#..
 ........#D#..
 ........#S#..
 ........#G#..
 ........###..`)
   cel(18,20,`..###.. .#fff#. .#fss#. .#bba#. .#bbba# ..#bba# ..#baa# ..#baa# ..#baa# ..#aaa# ..#aak# ..#aak# ..#aak# ...###.`)
   cel(25,10,`E..... .E.... ..E... ...E.. ...E.. ....Y.`)
  }else if(i===2){
   cel(6,9,`
 ...........Y........
 ....Y.....EY.....Y..
 ....EE....EW....EE..
 .....WE..EWWE..WE...
 ......WE.EWWE.EW....
 ...Y..EWWWWWWWE.....
 ...EEEWWWWWWWWEE....
 ......WWWWWWWWWWEEE.
 ....EWWWWWWWWE......
 ...EWE..EWWWEWE.....
 ..EY....EWWWE.EY....
 ........EWE.E..Y....
 ........EW..E.......
 .......YE....Y......`)
   cel(15,15,`.####.. #GWGG#. #G##SG# .#..#R# ....#o# ....#R# ....#R# ....#o# ....#R# ....#R# ....#o# ....#R# ....#R# ....#o# ....#R# ....#R# ....#D#`)
   cel(6,17,`E..................E E..................E WE................EW .W................W. .WE..............EW. ..WE............EW.. ...E............E... ....E..........E....`)
  }else if(i===3){
   cel(7,20,`.####.... #GWGG#... #G##SG#.. .#..#R#.. .....#R#. .....#o#. ......#R# ......#R# ......#R#`)
  }
  cel(8,35,`
 ....#bccbcb#....
 ...#bbaaaabb#...
 ..#bbaaaaaabb#..
 ..#baaaaaaaab#..
 ..#akaaaaaaka#..
 ...#kkkkkkkk#...
 ....#nnnnnn#....`)
  stamp(8,21+[1,0,2,3][i],back,m)
  if(i===0){
   stamp(25,16,raised,m,true)
   stamp(20,29,hand,m,true)
  }
  if(i===1)r(20,34,3,2,81)
  north.push(a)
 }
 emit('pryNorth',Buffer.concat(north))
})()
