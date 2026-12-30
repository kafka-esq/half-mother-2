{
 // Field scanner. Lens axis (14,11), 28 x 24. No baked shadow.
 // 0 idle, 1 exposure, 2 flash, 3/4 tracking, 5 shutter closed,
 // 6/7 lateral flight, 8 retreat, 9/10 locked on. Paired frames are L then R.
 // Scope the replacement to the previous declaration emitted by baton.js.
 src=src.replace(/alignas\(4\) const unsigned char overheadDrone\[\]=\{[^}]*\};/g,'')
 const steel={'#':112,k:113,d:114,s:115,g:116,a:117,w:118,W:119,
             x:120,q:121,z:122,v:123,r:124,o:125,h:126,y:127,O:60,A:61,Y:62,F:63,
             b:83,c:84,C:85,L:86}
 // The two cheek vanes turn out at their hinges to expose the lamp.
 const vane=[`
..##......
..#w##....
..#gag##..
..#sgdsg##
..#dkddkks
...#kkk#sd
.##ggk##dd
#sdkdk#dk#
#gskkdkdk#
#sdk#kdkk#
#dk#.##sd#
#dk#..#dk#
.##....##.`,`
..#.......
..##......
..#g#.....
..#ws#....
..#ggs##..
..#sdkkg##
..#kk##sdk
.##gk#kdkk
.#gs##kgd#
.#dk#.kdk#
.#dk#.#kk#
.#kk#..##.
..##......`,`
.###......
.#ww###...
.#agggs##.
.#gdkdksg#
..#kkk##ks
...#k##dsg
.##gs##dkk
#sgdk#sgk#
#ggk#dkdk#
#dd#.#kkk#
#dk#..#sd#
.##....#k#
........#.`]
 const shell=`
.....###..###.....
...##gWg##gas##...
..#sgggskdssssd#..
.#gsdk#gggg#kdsd#.
.#gdkagk##kdgkdd#.
#sdkgk######kgkdd#
#dkak########kskk#
#dkak########kgdk#
#dkdk########kdkk#
#kkdk########kdkk#
#kdkk########kdks#
#dkkdk######kdkds#
.#gkkdk####kdkkg#.
.#sdkkddddddkkds#.
..#kkdk#kk#kdkk#..
...##kkd##dkk##...
.....###..###.....`
 // The glass and the shade surrounding it are separate pieces: the
 // bezel never runs over the lens. The key light stays at upper left.
 const rim=`
....kddddk....
..kdgassssdk..
.kgs######dk#.
.dsk######kdk.
kg##########kk
da##########kd
ds##########kd
ds##########kd
dk##########kd
kk##########dk
.kk########sk.
.#kd######dk#.
..kkdssssdk#..
....kkkkkk....`
 const cherry=`
...voor...
..oWWhrr..
.oyWWorvv.
rhrorrvvzv
rorrrvvzWr
vrrrvvzzrz
zvvvzzqqqz
.zzzqqqqz.
..qqvzvr..
...vorv...`
 const charge=`
...rhoo...
..oyWWyo..
.hWWWWYYo.
oYWWWWYYAh
hYWWWWWYAh
oAYWWWYAAo
rAAYYYAAhr
.oAAhhhor.
..rorohh..
...ohyr...`
 const angled=`
..roor..
.oyWhrr.
.oyWorv.
orrorrvv
orrrvvWz
vrrvvzrz
zvvzzqqz
.zqqqqz.
.qvzvrv.
..vohv..`
 const lock=`
..rohr..
.hWWhhr.
.hyYYho.
ohAAhoro
oAYAAhYr
rhAAhoro
vorrvvzv
.zvvzzr.
.zrvorr.
..rhyo..`
 const profile=`
.rh.
.hWv
ohWv
rorv
rrvz
rvvz
vzqz
.zqr
.rv.
.oh.`
 const hook=`
..##....##..
.#dk####ks#.
.#kk....#k#.
..#d#..#d#..
...#kkkk#...
....####....`
 const shutter=`
...dgss...
..sggsssd.
.ssdkkkdd.
dsdkddkkkd
kkddsskkdd
#dkkkdddkk
kssdkkkksd
.ddksssdk.
..kddkkd..
...dkkd...`
 // In three-quarter view one vane peeks over the aperture. The other
 // extends past the drive case. A sliver of far cheek is visible.
 const angleBody=`
......#####...###.....
....##agggg###gsd##...
...#gssskddgsssddkk#..
..#ss######kddddkkkk#.
.#ds#kkkkkk#kkkggsdk#.
.#sk########kssdkdkdk#
#sd##########kdksggdk#
#gd##########kdkdssdk#
#sk##########kkdkddkk#
#dk##########kkk#kkdk#
#kk##########kdkdsskk#
#dk##########kdkkddk#.
.#dk########kdkkdkk#..
.#kdk######kdkkdk##...
..#kkdssssdkssdk#.....
...##kkkkkkkkk##......
.....#########........`
 const angleHook=`
.##...##..
#sk###dk#.
#kk...#d#.
.#dk..#k#.
..#kkkk#..
...####...`
 const plate=`
..........######.
......####wgggd#.
....##agggssdk#..
..##gssdkdddk#...
.#sadkkksggk#....
#gdkkggsddk#.....
#skssddkkk#......
#dkkkdkk##.......
#kdkddk#.........
.######..........`
 const sideBody=`
........########........
......##agssgggs##......
....##ssdkddkdddss##....
...#gskkkdddkdksdddk##..
..#gdkdkkkddkksdddkdk#..
.#sk#skdddkdkdkddkkkdk#.
##k#kskksgddkkk#kd#kdk#.
#kk#kskksgdkdks#kd#kdk#.
#kk#kskkdkkkdkd#kk#kkk#.
#kk#kdkksddkkdkkkkkkk#..
#kk#kdkksdkkkkkkkddk#...
##k#kkkdkdkksssdkdk#....
.#dk#dkkskdddkkkd##.....
..#dk#dk#kkkkkd##.......
...#kk#kk#kk##..........
....##k#####............
......#.................`
 const sideHook=`
.##..##...
#sk##dk#..
#dk..#dk#.
.#kk..#d#.
..##kkk#..
....###...`
 const sideVane=`
..####......
.#aggs###...
#sddkdsgs##.
#dk##kddsds#
.##..#kkdds#
......##kds#
........#kk#
.........##.`
 const fan=`
....####....
..##gags##..
.#sdkkkkds#.
.#d#d#dd#d#.
#dk#d#sskkd#
#skd##kkdkd#
#dkdkd##dks#
#dkksd#d#kd#
.#d#dd#d#d#.
.#sdkkkkdd#.
..##dssd##..
....####....`
 const frames=[]
 for(let t=0;t<11;t++){
  start(28,24,0)
  const flip=t==4||t==7||t==10
  const draw=(x,y,rows,mirror=false,gloss=false)=>{
   const width=rows.trim().split(/\s+/)[0].length
   for(let row of rows.trim().split(/\s+/))if(row.length!=width||[...row].some(c=>c!='.'&&steel[c]==null))throw Error('row '+width+': '+row)
   stamp(flip?28-x-width:x,y,rows,steel,gloss?false:flip!=mirror)
  }
  const lamp=(x,on=false)=>draw(x,0,on?'#### #WW# #sd# #kk#':'#### #LW# #dd# #kk#')
  if(t==6||t==7){
   draw(8,17,sideHook)
   draw(2,3,sideBody)
   draw(0,7,'.### .#kk #kkk #kkk #kkk #kkk #kkk #kkk #kkk #kkk .#kk ..##')
   draw(1,8,"#..# .... .... .... .... .... .... #... #..# #..#",false,true)
   draw(1,8,profile,false,true)
   draw(11,1,plate)
   draw(12,12,sideVane)
   lamp(8)
  }else if(t==3||t==4||t>=9){
   const alert=t>=9
   draw(0,alert?2:3,vane[alert?2:1])
   draw(8,18,angleHook)
   draw(2,3,angleBody)
   draw(18,alert?1:3,vane[alert?2:0],true)
   draw(5,6,'..dsgggd.. .g######k. g########k a########k s########k s########k k########k k########k k########k k########k .k######k. ..ksdssk..')
   draw(6,7,alert?lock:angled,false,true)
   lamp(8,alert)
   if(!alert)draw(0,11,'#sd #gk #dk #kk .##')
   if(alert){draw(1,10,'Yh Oq');draw(25,9,'hY qO')}
  }else{
   const active=t==1||t==2,away=t==8
   const spread=active?2:t==5?1:0
   for(const mirror of [false,true])draw(mirror?18:0,2,vane[spread],mirror)
   draw(8,18,active?'.#k#....#k#. #dk#....#kd# #k#......#k# .##......##.':hook)
   draw(5,3,shell)
   if(away){
    draw(8,5,fan)
    draw(9,17,'kkk####kkk #cL####Lc# #dk####kd#')
    draw(2,4,'kdd# .kdk',false)
    draw(22,4,'kdd# .kdk',true)
   }else{
    draw(7,5,rim)
    draw(9,7,t==5?shutter:active?charge:cherry)
   }
   lamp(12,active)
   if(active){
    draw(1,10,'Yh Oq')
    draw(25,10,'hY qO')
   }
   if(t==2){
    draw(7,5,`
.....yhyy.....
...hyFFFFyh...
..hYFFFFFFYh..
.hYFFFFFFFFYh.
.hFFFFFFFFFFh.
yFFFFFFFFFFFFy
yFFFFFFFFFFFFy
yFFFFFFFFFFFFy
hFFFFFFFFFFFFh
.hFFFFFFFFFFh.
.hYFFFFFFFFYh.
..hYFFFFFFYh..
...hyFFFFyh...
.....yhyy.....`)
    draw(13,0,'FW WF FW FW FF')
    draw(13,19,'FF WF FW W. W.')
    draw(0,11,'WWFFFWF')
    draw(21,11,'FWFFWWW')
    for(const [x,y] of [[3,3],[22,17]])draw(x,y,'W.. .W. ..W')
    for(const [x,y] of [[4,18],[24,5]])draw(x,y,'.W. WWW .W.')
   }
  }
  frames.push(a)
 }
 emit('overheadDrone',Buffer.concat(frames))
}
