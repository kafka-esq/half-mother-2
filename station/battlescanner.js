// 64 × 56 scanner. Frames 0–5 are front, left 3/4, lock, charge,
// exposure, shutter. 6–8 are right 3/4 and the left and right profiles.
// The lamps, hinge plates, jaw and glass are drawn on the LCD grid.
;(()=>{
 const steel={'#':112,k:113,d:114,s:115,g:116,a:117,w:118,W:119,
  x:120,q:121,z:122,v:123,r:124,o:125,h:126,y:127,O:60,A:61,Y:62,F:63,
  b:83,c:84,C:85,L:86}
 function ink(x,y,art,flip=false){
  const lines=art.trim().split(/\s+/)
  if(lines.some(row=>row.length!==lines[0].length))
   throw Error('Scanner row width changed near '+lines[0])
  stamp(x,y,art,steel,flip)
 }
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
 ..#k#ggg###kkk##kdd#
 ..##sgssdk###gg##dk#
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
 const beacon=`
 ..####..
 .#gaag#.
 #gwWWag#
 #gCWWCg#
 #sggggs#
 .#sddk#.
 .#kkkk#.
 .#dkkd#.
 .#kkkk#.`
 const keeper=`
 ...####...
 ..#gddsg#.
 .#sk##ks#.
 .#dk##kd#.
 ..#sdds#..
 ...####...`
 // One complete painted surface per lens. Each row is centred on the
 // axis. The bright patches are part of the glass, never a second pass.
 const ruby=`
 zrooorz
 vrohhhhoorv
 vrohyyyyyhorrvz
 vrohyFFFyyhoorrvz
 vrohyFWWWFyhoorrrvz
 roohyFWWWFyhoorrrvz
 voFohhyFFyhhoorrrrvvz
 oFWyrohhhhhoorrrrrvvz
 vFWhorrrroorrrrrrrrvvzq
 vohorrrrrrrrrrrroorvvzq
 rorrrrrrrrvvvvvoFyorvzq
 rrrrvvvvvvvvvvrhWForvzq
 vrvvvvvvvzzzzzrohorvzzq
 vvvvvvzzzzzzzzzrrrvzzqq
 ovvzzzzzzzzzzzzzzzzqqqx
 hozqqqqqqqqqqqqqqqqzx
 zhovqqqqqqqqqqqqqqqvx
 zrorzqqqqqqqqqqqzvz
 qzvzqqqqqqqzzvorhoq
 qzzzzzzvvroohhyhq
 qzvrrroohyyYyhz
 qzzroohhorq
 xqqzzqx`
 const aim=`
 zvvrrvz
 vrohhhoorrv
 vrohyyyhhhoorvz
 vrohyFWWFyhoorrvz
 vrohhFWWWhhoorrrvvz
 roohyFFyhhhhorrrovz
 vrohhoohhyyyhhoooorvz
 roFWyohyyyyyyyhoohovz
 voFWyohyyFFFFFyyhohhovz
 rohhohyyFWWWWWFyhoyFyvz
 roooohyyFWWWWWFyhoyhozz
 rrrrohhyyFFFFFyhhooorvz
 rvrroohhyyyyyyhhoorrvvz
 vvvrrrohhyyyyhhoorrvvzz
 vvvvvrrroohhhhoorvvzzqq
 vvvzzvvrrroooorvvzzrq
 zovzzzzzvvvvvvzzzzhoq
 zhhvzzzzzzzzzzvrooz
 qroorvzzzzzzvrohhvq
 qrohooorrrroohhvq
 qvohyYYYYYYyhoq
 qzrohyyyhro
 xqqzzqx`
 const warming=`
 vrrhrrv
 rohhyyyhhro
 ohyyYFFFFFFyyho
 oyyYFFFFFFFFYYhho
 ohyYFFFWWWWFFFFFYYo
 hyYFFWWWWWWWWFFFYYh
 oyYFFFWWWWWWWWWFFFYyo
 hyYFFWWWWWWWWWWFFFYyh
 oyYFFFWWWWWWWWWWWWFFYyo
 hyYFFFWWWWWWWWWWWWFFYyh
 hyYFFWWWWWWWWWWWWWFFFYh
 hyYFFWWWWWWWWWWWWWFFYyh
 hyYFFFWWWWWWWWWWWWFFYyh
 oyYFFFWWWWWWWWWWWFFFYyo
 ohYYFFFWWWWWWWWWFFFYYho
 ohYYFFFWWWWWWWWFFFYho
 rohYYFFFFWWWWFFFFYyhr
 rohYYFFFFFFFFFFYyho
 vrohYYYYYYYYYYyhhor
 vroohyyyyyyyyhhor
 zvrrooohhhoorvz
 qzvrroorrzq
 qzzvzzq`
 // At a three-quarter angle, the surface foreshortens horizontally.
 // Keep the bright point on the lit side when the camera reverses.
 const angled=`
 zroov
 rohhhoorv
 rohyyyhhoov
 ohyFFFyhooorr
 ohyWWFyhoorrr
 rohWWFyhhoorrvz
 rhhhyyhhooorvvz
 oFYoohhooorrrvvzq
 hWFroooorrrrvvvzq
 roorrroorrrovvvzq
 rrrrvvvvvrhYhovzq
 vvvvzzzzvrhFyvzzq
 vvvzzzzzzvroovzzq
 vzzzzzzzzzvvvvzqq
 vzqqqqqqqqqqzzqqx
 hozqqqqqqqqqqqq
 zrvqqqqqqqqqqvq
 zovqqqqqqqqzrzq
 qzzqqqqzzrohq
 qzzzzvroohhoq
 qzvrroyYYoq
 qzroohhzq
 xqqqx`
 const edge=`
 zvz
 vrooz
 rohyr
 ohFyo
 rohWyov
 roFhoov
 rhooorv
 roorrrz
 rorrrvz
 rrrrvvz
 rrvvvvz
 vvvvzzz
 vvvzzzz
 vvvzzzq
 vzzzzqq
 vzzqqqq
 zzqqqzq
 zoqqqrz
 zrvqorz
 qrohv
 qohvq
 qrvzq
 xqq`
 function glass(x,y,art){
  const rows=art.trim().split(/\s+/)
  rows.forEach((row,j)=>{
   if(!(row.length&1))throw Error('Uneven lens at '+row)
   for(let i=0;i<row.length;i++)p(x+i-(row.length>>1),y+j-(rows.length>>1),steel[row[i]])
  })
 }
 function rim(x,y,u){
  // Machined collar. One sweep of light from the roof, two flecks on
  // the lower lip. Centre and radius differ for each angle.
  o(x,y,u+3,15,112)
  o(x,y-1,u+2,13,114)
  o(x,y,u+1,13,112)
  const rimLeft=[-3,-2,-1,0,1,2,3]
  for(let i of rimLeft)p(x+i,y-14,116)
  for(let j of [-4,-3,-2])p(x-u-2,y+j,115)
  if(u>3){
   const right=x+u+1
   for(let i=1;i<=4;i++)p(x+i,y+13,114)
   p(right-1,y+7,114);p(right-2,y+8,114);p(right-2,y+9,114)
   r(x-3,y+13,4,1,115)
   r(x-u-1,y+2,1,4,114)
  }
  p(x-2,y-14,118);p(x-1,y-14,118)
  r(x+1,y+13,3,1,114)
 }
 // The blades fold together around a brass hub. There is no drawn
 // stripe or red light behind the closed shutter.
 const iris=`
 .......gggggsss........
 .....ggggggggssss......
 ....gagggggssssdkk.....
 ...gggggssssddkkddd....
 ..gssgsssssddkkddddd...
 .gssddssssddkkddssssd..
 .ssdddddssdkddsssssssd.
 sssddkkdddkksssssssddd.
 ssddkkkkdkkssssssddddd.
 sddkkdddkksssssddddddd.
 dkkdddsdkkkssdddddkkdk.
 dddssssdkkskkddkkkdddk.
 ddsssssddkkkkkkdddddsk.
 dssssdddkkddkkdddsssdk.
 dssddddkkddddkddssdddk.
 .dddddkdddddddkdsdddk..
 .ddkdkddddsssdkddddkk..
 ..kkkddsssssddkkddkk...
 ...kkdssssddddkkkkk....
 ....ksssddddddkkkk.....
 .....kddddddkkkkk......
 ......kkdkkkkkkk.......
 ........kkkkkk.........`
 function frontView(t){
  const expose=t===3||t===4,x=32,y=t===5?23:24
  ink(x-(expose?14:t===2?11:10),y+15,clamp[expose?2:t===2?1:0])
  for(let side of [0,1]){
   let flip=!!side,spread=expose?2:t===5?1:0,lift=expose?-1:0
   ink(flip?42:1,6+lift,vanes[spread],flip)
   ink(flip?51:1,19+lift,fins[expose?1:t===5?2:0],flip)
   if(t===2||expose)ink(flip?57:3,22+lift,t===2?'#or# #hr#':'#YY# #FY# #ho#')
  }
  o(x,y,18,16,112)
  ink(x-4,y-23,beacon)
  ink(x-21,y-17,shell)
  ink(x-1,y-17,shell,true)
  // The blades on the shaded side are one value quieter.
  for(let j=y-17;j<y+14;j++)for(let i=x+1;i<=x+20;i++){
   let c=a[i+j*64]
   if(c>=115&&c<=118)p(i,j,c-1)
  }
  ink(x-5,y+13,keeper)
  rim(x,y,11)
  if(t===5)ink(x-11,y-11,iris)
  else glass(x,y,t===0?ruby:t===2?aim:warming)
  if(expose){
   ink(x-2,y-21,'gWWg WWWW')
   for(let side of [-1,1]){
    let X=x+side*13
    r(X,y-3,1,5,62);r(X-side,y-6,1,3,126)
    r(X-side,y+2,1,4,126)
   }
  }
  if(t===4){
   // A short photographic glare centered on the flash.
   o(x,y,15,14,126);o(x,y,14,13,127);o(x,y,13,12,63);o(x,y,12,11,119)
   r(x-2,4,5,41,63);r(x-1,2,3,47,119);r(x,0,1,55,119)
   r(3,y-1,58,3,63);r(0,y,64,1,119)
   for(let [xx,yy] of [[13,39],[51,11]]){r(xx-3,yy,7,1,119);r(xx,yy-3,1,7,119)}
   for(let dir of [-1,1])for(let i=6;i<=18;i++){
    let radius=i<10?3:i<13?2:i<15?1:0
    r(x+dir*i-radius,y+dir*i,radius*2+1,1,119)
   }
  }
 }
 // Side hardware. Left and right share the construction and registration
 // points, but the light on the glass stays above and to screen left.
 function turned(profile,right){
  const x=profile?12:21
  const ox=profile?29:31
  // Retreating vane peeks past the rim until the turn is complete.
  if(!profile){
   ink(-1,7,vanes[1])
   ink(1,21,fins[2])
  }
  // The loop swings away from the barrel as the yaw increases.
  const wire=(pts,c)=>{for(let j=2;j<pts.length;j+=2)l(...pts.slice(j-2,j+2),c)}
  const k=profile?2:0
  for(let i=0;i<4;i++){
   wire([23-k+i,35,23-k+i,42,25+i,46,30+k+i,49,35+k+i,49,38+k+i,46,38+k+i,38],[112,115,114,112][i])
  }
  wire([23-k,42,26,46,31+k,49,36+k,49,40+k,45],114)
  wire([25,47,30+k,50,36+k,50,40+k,46],112)
  r(30+k,48,7,1,114);r(32+k,48,3,1,115)
  // Rear housing and lamp. A dark strip underneath the pale upper plane
  // separates the concentric barrel from its square motor block.
  ink(ox-5,2,beacon)
  o(35,24,18,17,112);o(35,23,17,15,114)
  o(39,23,12,14,113)
  q(37,12,15,23,112);q(39,13,12,20,114)
  r(40,14,10,2,115);r(44,18,5,12,113)
  for(let j=18;j<30;j+=4)r(43,j,6,2,112)
  // Barrel tapers to a thin projecting front ring in profile.
  for(let u=0;u<ox-x+1;u++){
   let top=9-Math.floor(u*3/(ox-x+1)),bottom=38+Math.floor(u*3/(ox-x+1))
   r(x+u,top,1,bottom-top+1,112)
   r(x+u,top+1,1,bottom-top-3,113)
   r(x+u,top+1,1,3,115);r(x+u,top+4,1,6,114)
   r(x+u,top+6,1,2,115);r(x+u,top+15,1,4,114)
  }
  for(let u of [ox-5,ox-1,ox+3]){
   o(u,24,6,17,112);o(u+1,23,5,15,114);o(u+1,24,4,13,113)
   r(u-2,10,3,2,116);r(u-3,33,2,3,115)
  }
  // A small vent and stepped return appear as the optic rotates.
  const hub=ox+1
  ink(hub-3,13,`
   ...###..
   ..#gss#.
   .#sgsdk#
   .#sdk#k#
   #sdk#dk#
   #sdk#dk#
   #ddk#dk#
   #ddk#dk#
   #skk#dk#
   #skk#dk#
   #ddk#dk#
   #ddk#dk#
   #ddk#dk#
   #ddk#dk#
   .#dk#kk#
   .#sdk#k#
   ..#dddk#
   ...####.`)
  // Back fin extends, front fin folds back onto the pivot.
  ink(profile?41:43,profile?7:6,vanes[0],true)
  ink(profile?48:50,20,fins[0],true)
  ink(profile?32:37,13,`
 ..............####...
 ...........###sggs#..
 .........##aaaagss#..
 .......##gggsssdk#...
 .....##ggssdddkk#....
 ...##sgssddkk#kd#....
 ..#gsdddkk#dkdk#.....
 .#gsdk##k#dkdk#......
 .#dd#sgs#kddk#.......
 #sdk#gdsk#kk#........
 #gdk#dddk#kk##.......
 #sdk#kkk#kddsd#......
 .#sdk###kkkdssd##....
 ..#ddkkkk#kkddssg##..
 ...#kkdkk##kkddsggs#.
 ....#####..#kkddsdsk#
 ............##kddsdk#
 ..............##kddk#
 ................####.`)
  ink(profile?33:38,20,`
 ...#####...
 ..#ggggs#..
 .#gsdddks#.
 #gdk###kdk#
 #sd#sgs#dk#
 #dd#sdd#dk#
 #kd#ddk#dk#
 #kkd###ddk#
 .#kdkkkks#.
 ..#dssdd#..
 ...#####...`)
  if(!profile){
   ink(33,31,`
    sddk#######....
    ddkk#ddddsd#...
    kdk#sssdddg#...
    kk#ddkkk##k#...
    k#ddksgd##k#...
    #dk#dkddk##....
    #kk#kkk##......
    .###k##........`)
  }
  if(profile){
   ink(20,33,`
 ..#ddkkkddg#....
 ...#dddkkkdk#...
 ....#dddddddk#..
 .....#kkddddd#..
 ......##kkkkkk#.
 ........######..`)
   r(22,22,2,6,112);r(23,23,1,4,115)
  }
  // Broad horizon accents from the skylight continue onto the rear shell.
  r(39,9,4,1,115);r(40,10,5,1,114);r(40,11,2,1,114)
  if(profile){
   r(22,14,1,4,116);p(22,13,117);p(23,12,116)
   ink(15,10,'..gss. .sgg.. .sg... sk....')
  }
  // Mirror only the stamped machinery. Paint the glass in screen space.
  if(right)for(let y=0;y<56;y++)a.subarray(64*y,64*y+64).reverse()
  const cx=right?63-x:x
  rim(cx,24,profile?3:8)
  glass(cx,24,profile?edge:angled)
 }
 const frames=[]
 for(let t=0;t<9;t++){
  start(64,56,0)
  if(t===1||t>=6)turned(t>6,t===6||t===8)
  else frontView(t)
  frames.push(a)
 }
 emit('battleDrone',Buffer.concat(frames))
})()
