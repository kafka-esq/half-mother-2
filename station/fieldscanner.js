{
 // Front-on city scanner. Lens axis (14,11), 28 x 24. No baked shadow.
 // 0 idle, 1 exposure, 2 flash, 3/4 tracking, 5 shutter closed.
 // Scope the replacement to the previous declaration emitted by baton.js.
 src=src.replace(/alignas\(4\) const unsigned char overheadDrone\[\]=\{[^}]*\};/g,'')
 const steel={'#':112,k:113,d:114,s:115,g:116,a:117,w:118,W:119,
             x:120,q:121,z:122,r:124,o:125,h:126,y:127,O:60,A:61,Y:62,F:63,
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
 const glass=`
...dkkkkd...
..k######k..
.k#gskkk##k.
d#gs######kd
k#g######dk#
k#k######dk#
k#########k#
k#########k#
d#k######k#d
.k#kk##kk#k.
..k#dssdk#..
...kkkkkk...`
 const open=`
..rAAOr..
.rAYYYAr.
oYYFFYYAo
AYFFFFYYA
AYFFFFYYA
oAYFFFYAr
.rAYYYAr.
..orzro..`
 const pupil=`
..zrrz..
.zOYAOz.
qOFYYOrq
rYAAOorr
rOorrYrz
qrrzzzqq
.qxxqrz.
..qOoz..`
 const tails=[`
..##...##...
.#dk###ks#..
.#kk...#k#..
..#d#.#d#...
...#kkk#....
....###.....`,`
.#k#....#k#.
#dk#....#kd#
#k#......#k#
.##......##.`,`
.#k#...#k#..
#dk#...#kd#.
#k#.....#kk#
##.......###`,`
..#k#...#k#.
.#dk###ks#..
.#kk...#k#..
.#d#..#d#...
..#kkk##....
...###......`,`
.#k#...#k#..
.#dk###ks#..
..#k#...#k#.
...#d#..#d#.
....##kkk#..
......###...`,`
...##..##...
...#d##s#...
...#kkkk#...
....####....`]
 const frames=[]
 for(let t=0;t<6;t++){
  start(28,24,0)
  const left=t==3,right=t==4,active=t==1||t==2
  const spread=active?2:t==5?1:0
  const made=(x,y,rows,mirror=false)=>stamp(x,y,rows,steel,mirror)
  made(0,left?3:2,vane[left?1:right?2:spread])
  made(18,right?3:2,vane[right?1:left?2:spread],true)
  made(8,18,tails[t])
  made(5,3,shell)
  made(8,5,glass)
  made(12,0,'#### #LW# #dd# #kk#',false)
  made(8,15,'gk........ks .ds......sd. ..kss..sdk.. ...kd..dk...')
  if(!active&&t!=5){
   made(10+(right?1:left?-1:0),7,pupil)
   made(10,7,'Wg g.')

  }
  if(t==5){
   made(9,6,`
..dgggsd..
.ssdkkkdd.
.sdddkkkd.
dkkddsskkd
####orr###
kssddkkksd
.dkksdddk.
.kddkkddk.
..ksdddk..`)
  }
  if(active){
   made(9,7,open)
   made(1,10,'Yh Oq')
   made(25,10,'hY qO')
   made(12,1,'#WW#')
  }
  if(t==2){
   made(7,5,`
....hhYYYh....
...hYYFFFYh...
..hYFFFFFFYh..
.hYFFFFFFFFYh.
hYFFFFFFFFFFYh
YFFFFFFFFFFFFY
YFFFFFFFFFFFFY
hYFFFFFFFFFFYh
.hYFFFFFFFFYh.
..hYFFFFFFYh..
...hYYFFFYh...
....hhYYYh....`)
   made(13,0,'FW WF FW FW FF')
   made(13,17,'FF WF FW W. W. W. W.')
   r(0,11,28,1,119)
   r(4,10,17,1,63)
   for(let [x,y] of [[3,3],[22,17]])made(x,y,'W.. .W. ..W')
   for(let [x,y] of [[4,18],[24,5]])made(x,y,'.W. WWW .W.')
  }
  frames.push(a)
 }
 emit('overheadDrone',Buffer.concat(frames))
}
