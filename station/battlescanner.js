// Battle close-up of the field scanner. Lens (32,24). Poses are resting,
// tracking left, target lock, charge, exposure, and shutter recoil.
// Wings, hinge, loop and aperture all have separate changes of pose.
;(()=>{
 const steel={'#':112,k:113,d:114,s:115,g:116,a:117,w:118,W:119,
  x:120,q:121,z:122,v:123,r:124,o:125,h:126,y:127,O:60,A:61,Y:62,F:63,
  b:83,c:84,C:85,L:86}
 const ink=(x,y,art,flip=false)=>stamp(x,y,art,steel,flip)
 // Fixed hinge, three drawings of the upper plate and joint. The
 // leading edge catches the cold skylight above the train platform.
 const vanes=[`
 .####...............
 .#wwa##.............
 .#agggg##...........
 .#gsssgaa###........
 .#gddsssggsa##......
 .#sddddssggggg##....
 .#sddkkkddsssgss##..
 ..#dkk##kkkddsssgs#.
 ..#kk#sg##kkkddddss#
 ..#d#ggsdk###kkkddd#
 ..#k#dsdkdggg####kd#
 ..#kk#dk#kdssk###dk#
 .#gsdk##k#kdk#kksdk#
 #ggsdkdkk#ddkkkdss##
 #gddkkk##dsdkkddk#..
 #gdkk##..#kkkddd#...
 #sdd#.....##kkk#....
 #sdk#.......###.....
 #dk#................
 #kk#................
 .##.................`,`
 ........##..........
 .......#ww#.........
 .......#ga#.........
 ......#sgag#........
 ......#dsgg#........
 ......#ddssg#.......
 ......#dksgga#......
 ......#dkdssgg##....
 ......#dkksggggs##..
 .....#s##kkdsssgss#.
 ....#agdk##kkdssds#.
 ...#gsgsdkd##kkdds#.
 ..#ggddkkdgg###kdd#.
 ..#gsdk#k#sdkssk#k#.
 ..#gdkk##k#dkkk#dk#.
 ..#gdd#..#dkkkdkk#..
 ..#sdk#..#kkdddk#...
 ..#dk#....#kkkd#....
 ..#kk#.....####.....
 ...##...............`,`
 .########...........
 #Wwwaaggg####.......
 #gsgggsgaaaagg###...
 #gddssggggggggssa##.
 #sddkddsssssddssggs#
 .#dk###kdddddkkddds#
 ..#k#ggg###kkk##kkdd#
 ..##sgssdk####gg##dk#
 .#gsdkkkdksgggsskkd#
 #sgdk###kdkdsskkdkk#
 #gdd#...#kkddkkksd##
 #gdk#....##dkkddk#..
 #sdk#......#kkkd#...
 #dk#........####....
 #kk#................
 .##.................`]
 const fins=[`
 ....####....
 ...#agss#...
 ..#agdddk#..
 .#ggdkkkdk#.
 .#gsd#gsdk#.
 #sgdk#sgdk#.
 #gddk#ddkk#.
 #sdk#kdk##..
 #sdk#kkk#...
 #ddk#kk#....
 #sdk#d#.....
 #gdkk#......
 #sdk#.......
 #ddk#.......
 #kk#........
 .##.........`,`
 .......####.
 .....##ggds#
 ...##aasdkd#
 ..#ggsdkkdk#
 .#gsdk#kdkk#
 #ggdk#ddkk#.
 #gdd#kkk##..
 #sdk#k##....
 #ddk##......
 #kk#........
 .##.........`,`
 .....###....
 ....#ggg#...
 ...#ggsdd#..
 ..#gsdkddk#.
 .#agdk##kk#.
 .#gdkk#sdk#.
 .#sdk#kdk#..
 .#dd#kdkk#..
 .#dk#kkk#...
 .#kk#kk#....
 .#dk###.....
 .#dkk#......
 .#kdk#......
 .#kk#.......
 .#kk#.......
 ..##........`]
 // The tail cables release from the latch as soon as the coils energise.
 const clamp=[`
 ..####..........####
 .#gsdk#........#dsg#
 .#gddk##########ddk#
 #dsdk#kddddddkk#dsk#
 #sdk#..######..#sdk#
 #dk#............#dk#
 #dk#............#dk#
 .#dk#..........#dk#.
 .#sdk#........#dsk#.
 ..#dkk##....##kkd#..
 ...#dddd####ddkd#...
 ....##ddksddd##.....
 ......#######.......`,`
 .####............####
 #gsdk#..........#dsg#
 #gddk############ddk#
 #sdk#kddddddddkk#dsk#
 #dk#.##########..#dk#
 #dk#.............#dk#
 #dk#.............#dk#
 #sdk#...........#dsk#
 .#dkk##.......##kkd#.
 ..#ddd#.......#ddd#..
 ...###.........###...`,`
 ..###..................###..
 .#sgd#................#dgs#.
 #gsdk##################dsgd#
 #sdk#kddddddddddddddkkk#dsk#
 #dk######################dk#
 #dk#....................#dk#
 #dk#....................#dk#
 .#dk#..................#dk#.
 ..##....................##..`]
 // Each side of the cowling is stepped by hand; the four points of the
 // inner bevel are offset by a pixel. That keeps the steel ring from
 // appearing like identical concentric bands.
 const shell=`
 ............######...
 .........###gwwwag###
 .......##aaggggsssdk#
 ......#aggssddkkdddk#
 .....#agssddk##sgggak
 ....#agssdk##ggaaaass
 ...#ggsdk#gagsdkkkk##
 ..#sgsdk#agsk##......
 ..#gsdk#agdk#........
 .#ssdk#agdk#.........
 .#gdd#ggdk#..........
 .#sdk#ask#...........
 #ssdk#gs#............
 #ddkk#gk#............
 #gdd#ggk#............
 #gkd#gsk#............
 #dkd#dsk#............
 #dkd#ddk#............
 #dkd#ddk#............
 #dkk#dkk#............
 #ksdk#kk#............
 #kddk#kk#............
 .#dkk#ddk#...........
 .#dkdk#ddk#..........
 .#dkkd#sdk#..........
 ..#dkdk#sdk#.........
 ..#gdkdd#sdk#........
 ...#gskkd#sgd##......
 ....#gsdk##ssddkkk###
 ....#ddksdk##ddsssss#
 .....#kkddkdk##ddddk#
 ......#ddkkdk####kk##
 .......#ddkkkdk#sdkk#
 ........##kkksk#dkd##
 ..........####..###..`
 const glass=`
 ........#########........
 ......##sggssdddk##......
 .....#sgdkk#####kkd#.....
 ....#gsk#xxqqqqqxx#k#....
 ...#gg#xqzvrrrrovzqxk#...
 ..#sg#xqvrrooooorrvqk#...
 ..#dkqzrohhyyyhhoovzxk#..
 .#ggqvroyWFFYYYyhorvzxk#.
 .#g#zroWWYYyhhhoorrvzxk#.
 #skxvoWWorrrrrrvvvrvzqxk#
 #g#qrooorrvvvrvvvvooyq#d#
 #d#zrovrvvvzzzzvvoWWhz#d#
 #k#zvvvzzzqxxxxzvohhvz#d#
 #k#zzzzzzqqxxxxqzrrvzq#d#
 #k#qzqzzzqqqqqqqqqqqxq#d#
 .#khqqqqzzzzqqqqqzqqxhk#.
 .#kzoqxqqqqqqqxxxxxxosk#.
 ..#khhxxxxxxqxxxxxqohk#..
 ..#dzyohqxxxxxxxzohysk#..
 ...#kzoyyhhhhhhyyhokk#...
 ....#kkzrohhhhoorzkk#....
 .....#dkkxxxxxxxxkd#.....
 ......##ddksssddk##......
 ........#########........`
 const glance=`
 .......#######.......
 .....##sgggsdk##.....
 ....#sggk###kkdk#....
 ...#ggkxqqqqxxkkk#...
 ..#agkxqvrrrvzqxxk#..
 ..#skqrohhhorrvzxk#..
 .#skqroyYyhoovvzqkk#.
 .#g#zoyWWYhorvvzqxk#.
 #gkqoWWyorrvvzzqqxdk#
 #skvrhorrrvvzvhoqxdk#
 #kkzrvvvvzzzzvWyqxd##
 #kkzvzzqxxxqzohrqxdk#
 #kkzzqqxxxxqqrrzqxdk#
 #kkqzqqqqqqqqqqqxxdk#
 .#koqqzzzzqqqqqxxhk#.
 .#koxqqqqqqxxxxzoqk#.
 ..#khoxxxxxxxqohqk#..
 ..#kzyohhhhhhohkdk#..
 ...#krooyyyhoqkkk#...
 ....#kkqqxxxxxkk#....
 .....##kddsdkd##.....
 .......#######.......`
 const locked=`
 ......zzrrrz......
 ....zzrooooooz....
 ...zroyyyYYYyoz...
 ..zrYFFYYyyyAAoz..
 .zrYFYhOorvrohooz.
 .zoyhozzqqqzzrhoz.
 zrhhorqxxxxxqrohor
 zroorqx#####xqrorv
 rrorvqx##s##xqvror
 rrvvvqx#####xqvvrr
 zrvvvrqxxxxxqrrrvz
 zrvvzzrqqqqqzvvhvz
 .zvvzzzzrrrzzroYz.
 .qzvvvzzzzzvvoozq.
 ..qzzvvvvvvvrzzq..
 ...qzzooooohrzq...
 ....qqzzzzzqqq....
 ......qqqqq.......`
 const charged=`
 ......orrrro......
 ....rohhYYhhhr....
 ...ohYYYYYYYYhor..
 ..ohYFFFFFFFFYhor.
 .ohYFFFFFFFFFFYho.
 .oYFFFFWWWWFFFFYo.
 ohYFFFWWWWWWFFFYho
 rYFFFWWWWWWWWFFFYr
 rYFFFWWWWWWWWFFFYr
 oYFFFWWWWWWWWFFFYo
 ohYFFFWWWWWWFFFYho
 .oYFFFFWWWWFFFFYo.
 .ohYFFFFFFFFFFYho.
 ..ohYFFFFFFFFYho..
 ...ohYYYYYYYYho...
 ....rohhhhhhhr....
 ......orrrro......`
 const closed=`
 ........ggggg........
 .....gggassssggg.....
 ....sagggssssssds....
 ...gagsssssddddkdd...
 ..gggssdddkksddddkd..
 .sgssddkkkddsssdddkd.
 .ssddkkddkdddsssdddk.
 skkkkdssdddkdddssdddk
 dssddkkdddkkkdddddddk
 dkkkddkdkk#####kkkkkk
 #######xqoooqx#######
 kkkkkk#######kdddddss
 dssdddkdkdkddskkkdddk
 kddssddkdddddssssdkdk
 .kkddssdkkdddddssddk.
 .dkkdddsdkkddkkkdddk.
 ..dkkddsssskkddddkd..
 ...dkkkdddsssssddk...
 ....dkkkdddddssdk....
 .....ddkkkddddkd.....
 ........ddddd........`
 const frames=[]
 for(let t=0;t<6;t++){
  start(64,56,0)
  const tracking=t===1,expose=t===3||t===4,recoil=t===5
  const x=tracking?30:32,y=recoil?23:24
  // Linkages are dark against the lower edges of the vanes.
  ink(x-(expose?14:t===2?11:10),y+15,clamp[expose?2:t===2?1:0])
  for(let side of [0,1]){
   let flip=!!side,spread=expose?2:recoil||tracking&&!flip?1:0
   let lift=expose?-1:recoil?0:tracking?flip?-2:2:0
   let bias=tracking?1:0
   ink((flip?42:1)+bias,6+lift,vanes[spread],flip)
   ink((flip?51:1)+bias,19+lift,fins[expose?1:recoil?2:0],flip)
   if(t===2||expose)ink(flip?57:3,22+lift,t===2?'#or# #hr#':'#YY# #FY# #ho#')
  }
  // Round central chassis. One thin lamp and exposed support above it.
  o(x,y,18,16,112)
  ink(x-4,y-23,`
 ..####..
 .#gaag#.
 #gwWWag#
 #gCWWCg#
 #sggggs#
 .#sddk#.
 .#kkkk#.
 .#dkkd#.
 .#kkkk#.`)
  ink(x-21,y-17,shell)
  ink(x-1,y-17,shell,true)
  // Break up bilateral reflections. Right-side armour faces away from light.
  for(let j=y-17;j<y+14;j++)for(let i=x+1;i<=x+20;i++){
   let c=a[i+j*64]
   if(c>=115&&c<=118)p(i,j,c-1)
  }
  ink(x-5,y+13,`
 ...####...
 ..#gddsg#..
 .#sk##ks#.
 .#dk##kd#.
 ..#sdds#..
 ...####...`)
  if(tracking){
   ink(x-13,y-11,glance)
   // A crescent of the far-side iris plate is visible as the lens pivots.
   ink(x+5,y-10,`
   dk.....
   kdk....
   .kd#...
   .kdd#..
   ..kss#.
   ..kdgs#
   ...ddg#
   ...kds#
   ...kds#
   ...kds#
   ...kdd#
   ...kdd#
   ..kkdd#
   ..kkdk.
   .kkdk..
   .kkd#..
   kkd#...
   ddk....`)
   ink(x-11,y-8,'..ga. .gW.. .w...');p(x+7,y+3,113);p(x+6,y+3,114)
  }else ink(x-12,y-12,glass)
  if(t===0){
   ink(x-11,y-9,'..sgg. .gag.. .a.... g.....')
   ink(x-8,y-7,'..or.. .hWYo. oWWYo. hWo...')
   ink(x-6,y-5,'hWy WYh');ink(x+4,y-3,'..Wh. .hYo. ..o..')
   ink(x-6,y+6,'..xq... .qzvoo. .zohhYh')
   r(x-1,y+7,4,1,127);r(x-1,y+8,2,1,63)
  }
  if(t===2)ink(x-9,y-9,locked)
  if(t===3)ink(x-9,y-9,charged)
  if(recoil)ink(x-10,y-10,closed)
  if(expose){
   ink(x-2,y-21,'gWWg WWWW')
   for(let side of [-1,1]){
    let X=x+side*13
    r(X,y-3,1,5,62);r(X-side,y-6,1,3,126)
    r(X-side,y+2,1,4,126)
   }
  }
  if(t===4){
   // Hard-edged photographic glare. No screen-wide white frame.
   o(x,y,15,14,126);o(x,y,14,13,127);o(x,y,13,12,63);o(x,y,12,11,119)
   r(x-2,4,5,41,63);r(x-1,2,3,47,119);r(x,0,1,55,119)
   r(3,y-1,58,3,63);r(0,y,64,1,119)
   for(let [xx,yy] of [[12,5],[47,39]])l(xx,yy,xx+6,yy+6,119)
   for(let [xx,yy] of [[13,39],[51,11]]){r(xx-3,yy,7,1,119);r(xx,yy-3,1,7,119)}
   for(let dir of [-1,1]){
    for(let i=6;i<=16;i++){
     let radius=i<10?3:i<13?2:i<15?1:0
     r(x+dir*i-radius,y+dir*i,radius*2+1,1,119)
    }
   }
  }
  frames.push(a)
 }
 emit('battleDrone',Buffer.concat(frames))
})()
