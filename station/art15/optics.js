// CITY SCANNER   |   native 64 x 56 and 28 x 24
// Sleepy beetle in folded armour. Brass tips stand up when the shutter cocks.
// World light is high screen left. The window reflection is drawn last onto
// each separate piece of glass, independent of the handedness of the machine.
'use strict'
const swatches = {
  '#':112, k:113, d:114, s:115, g:116, a:117, w:118, W:119, // lacquered steel
  n:16, t:17, u:18, b:83, c:84, C:85, L:86, B:37, D:38,    // enamel and charge
  m:97, f:98, F:99, O:60, A:61, Y:62, H:63,               // brass
  x:120, q:121, z:122, v:123, r:124, o:125, h:126, y:127  // glass
}
const shade={w:'g',a:'s',g:'s',s:'d',C:'c',L:'C',c:'u',b:'t',u:'t',H:'Y',Y:'A',A:'O',O:'F',F:'f'}
const shellMaps=[{},shade]
function pad(w,h){
  const px=Array.from({length:h},()=>Array(w).fill(0))
  const put=(x,y,s)=>{
    if(x<0||x>=w||y<0||y>=h)throw Error('Outside '+[w,h,x,y,s])
    const ink=swatches[s]
    if(!ink)throw Error('Bad metal '+s)
    px[y][x]=ink
  }
  const stamp=(x,y,art,flip=false,map={})=>{
    let rows=art.trim().split(/\s+/)
    rows.forEach((row,j)=>{
      if(row.length!==rows[0].length)throw Error('Unregistered '+row+' expected '+rows[0])
      for(let i=0;i<row.length;i++)if(row[i]!=='.')put(x+(flip?row.length-i-1:i),y+j,map[row[i]]||row[i])
    })
  }
  return {px,put,stamp}
}

// Three panes painted from scratch. The skylight, red caustic and bright
// centre move relative to one another through a turn.
const glass=[
`
........zvrrvz........
.....qvrrroorrrvq.....
....zrohhoooooorrz....
...zoYWWhooooooorvz...
..zoWWWHoohhhoorrvvq..
.qohWWYrohyhhoorrrvzq.
.voyYorrrhohhoorrrrvz.
.vrrrvrrrooooorrrrvvz.
zorrvvvrrrrrrrrrrvvvzz
vrvvzzvvrrrrrrrrvvvzzq
rvvzzzzvvvrrrrvvvvzzqv
rvzzqqzzvvvvvvvvzzzhYz
vzqqqqqqzzvvvzzzqqvYrq
zzqqqqqqqqqqqqqqqqvrqq
.qqqxxqqqqqqqqqqqqqzq.
.qqqqxxxxqqqqxxxxqqzq.
.qrzqqxxxxxxxxxxqqvvq.
..zrvqqxxxxxxxqqvrrz..
...zvvvzzqqqqzrvrov...
....zzvrrroohyorvz....
.....qzvrhyyhrrzq.....
........qvrrvz........
`,`
......zvrrvz......
....qvrrooorvq....
...vroyhoooorvz...
..voWWHoooorrvvq..
.zhWWHoohhorrvvzq.
.voWYrohhoorrvvvz.
.vrrvrrooorrvvvvz.
zorrvvrrrrovvvvzzq
vrvvzvvrrrrvvvzzzq
rvvzzvvvrrvvvzzzqz
rvzqqzzvvvvvzzzzhz
vzqqqqzzvvvzzqqhYz
zzqqqqqzzzzqqqqrvq
qqqqxqqqqqqqqqqqqq
.qqqxxqqqqqqxxxqq.
.qvqxxxxxxxxxxqzq.
.qrzqxxxxxxxxqzvq.
..zrvqqxxxxqqzvz..
...voovzqqqzvrz...
...qzrooorvovzq...
....qzrhyyhrzq....
......zvrrvz......
`,`
...zv...
..vroq..
.zohovq.
.vWHrvq.
.oWHrvq.
.oorrrz.
zrrvvrzq
orvvvzzq
rrvzvzqq
rvzzzqqq
vvzzqqqv
vzzqqqqz
zzqqqxqq
zqqqxxqq
qqqxxxqq
.zqxxqz.
.vzqqvv.
.zvzzrq.
.zrohrq.
..vhoq..
..qrzq..
...qq...
`]
// Upper and lower half-widths of the stepped metal surround.
const arcs=[
  [[6,9,11,13,14,15,16,16,17,17,18,18,18,18,18,18,18],
   [5,8,10,11,12,13,14,14,15,15,16,16,16,16,16],
   [4,7,8,10,11,11,12,12,13,13,13,13,13]],
  [[5,8,10,11,12,13,14,15,15,15,16,16,16,16,16,16,16],
   [5,7,9,10,11,12,12,13,13,14,14,14,14,14,14],
   [4,7,8,9,10,10,11,11,11,11,11,11,11]],
  [[3,5,6,7,8,9,9,10,10,10,10,10,10,10,10,10,10],
   [3,4,5,6,7,7,7,8,8,8,8,8,8,8,8],
   [2,3,4,5,5,6,6,6,6,6,6,6,6]]
]
function dial({put,stamp},x,y,angle,light,blink){
  // Shoulder, machined silver ring, recessed iris.
  const [coat,band,lip]=arcs[angle]
  function oval(rows,dy,ink){
    const r=rows.length
    for(let j=-r;j<r;j++){
      const n=rows[Math.min(r+j,r-1-j)]
      for(let i=-n;i<n;i++)put(x+i,y+j+dy,ink(i,j,n))
    }
  }
  oval(coat,0,(i,j,n)=>{
    const ext=i===-n||i===n-1
    if(ext||j===-17||j===16)return '#'
    if(j===-16)return i<1?'C':'s'
    if(j< -13)return i<3?'c':'u'
    if(j< -7)return i<0?'u':'t'
    if(j<=2)return i<0?'t':'n'
    return j>13&&i>1?'n':'k'
  })
  oval(band,0,(i,j,n)=>{
    if(j===-15||j>=14||i===-n||i===n-1)return '#'
    if(j===-14)return i<-1?'a':'s'
    if(j<-11)return i<0?'s':'d'
    if(j<-7)return i<0?'w':'s'
    if(j<-2)return i<0?'g':'d'
    if(j<3)return i<0?'s':'k'
    if(j<9)return i<0?'d':'k'
    return i>0?'s':'d'
  })
  oval(lip,0,(i,j,n)=>{
    if(j>9&&light>0)return i<0?'F':'A'
    if(j>8&&i>3)return j===12?'s':'g'
    if(i<0&&j>3&&j<9)return 'k'
    return '#'
  })
  if(!angle){
    // Tick marks cut into the black lens hood. These remain outside the pane.
    stamp(x-15,y-4,'dd. gsd gdd gs. d..')
    stamp(x+13,y-4,'dk kd kd kk')
    stamp(x-10,y-12,'..ggg .wgdd wwddk')
    stamp(x+7,y-12,'sss.. kdss. .kdds')
    stamp(x-9,y+10,'ddds.. .dssdd ..dkdd')
    stamp(x+7,y+8,'..ds. .dss. ssg.. gsa..')
    stamp(x-5,y+13,'ddkkkkddss. .kkkddkkk.. ..suuudd...')
    stamp(x-17,y+7,'kk# .kk ..d')
    stamp(x+14,y+7,'#kk kk. d..')
  }
  if(angle===1){
    stamp(x-12,y-10,'...aag ..gwws .sgsdd gdsk.. ssk...')
    stamp(x-13,y-5,'gd. gsd gd. dd.')
    stamp(x+4,y+9,'....dk ...ss. .dgg.. ssg... dd....')
    stamp(x+8,y-12,'s... dds. .kdd')
    stamp(x-5,y+13,'ddkkkkddss. .kkkddkkk.. ..suuudd...')
  }
  if(angle===2){
    stamp(x-7,y-11,'..ag. .gwg. .wsd. sdd.. sd...')
    stamp(x+3,y+9,'..sk .dg. .ss. sd..')
  }
  const lens=glass[angle].trim().split(/\s+/)
  const half=lens[0].length/2
  for(let j=0;j<22;j++){
    const row=lens[j]
    if(row.length!==half*2)throw Error(row)
    for(let i=0;i<row.length;i++){
      let colour=row[i]
      if(colour==='.')continue
      const dx=i-half,dy=j-11
      if(light>0){
        colour=({x:'q',q:'z',z:'v',v:'r',r:'o',o:'h',h:'y'})[colour]||colour
        const hot=[2,4,5,6,6,6,6,6,5,4,2]
        if(j>=5&&j<=15&&Math.abs(dx)<hot[j-5])colour=Math.abs(dx)<hot[j-5]-1&&j>6&&j<14?'W':'y'
        if(light===2)colour=Math.abs(dx)+Math.abs(dy)>12?'y':'W'
      }else if(light===-1){
        colour=({h:'z',o:'z',r:'q',v:'q',z:'x',y:'s',Y:'s',H:'g',W:'a'})[colour]||colour
      }
      // Keep the pane intact under two blades. Angle of the cut is visible
      // only on actual shutter poses.
      if(blink){
        let j1=dy-Math.floor((dx+1)/4)
        let edge=blink===1?6:0
        if(j1<-edge)colour=j1===-edge-1?'#':j1===-edge-2?'d':dy<-8?'d':dy<-5?'s':dx<1?'g':'s'
        if(j1>=edge)colour=j1===edge?'k':j1===edge+1?'s':dy>7?'k':'d'
      }
      put(x+dx,y+dy,colour)
    }
  }
}
const mantle=[`
..####..............
.#wwwa###...........
.mAYYACCC###........
.mAAYOgaaccc##......
.mOOFFsgggcccu##....
.#Ffsdsssssbuuu##...
.#fdkkkkdsssstttk#..
.#kkdutkkddddnnnn#..
.#kdgggu#kkkktkkk#..
.#kgsguskddk##ddkk#.
.kssuuknkkkkk#sddk#.
.#dukkn#...#kkddkk#.
..###.......#kkkk#..
.............####...
`,`
......###...........
.....#wwa#..........
.....mAYYC#.........
.....mOAYAa#........
.....mOOFsgg##......
.....#Ffsdssgc##....
.....#fdkdsdssbu#...
.....#kkdukkdsstt#..
....#kdaggu#kkdtnn#.
....#kgsguskddkkkk#.
....#ssuuknk#ksddk#.
....#dukkn##.#ddkk#.
.....###......#kk#..
...............##...
`,`
.##########.........
#HwwwagCCcc####.....
mYYAOaacccccccu###..
mAAOFssgggcbuuuttt#.
mOOFdkkddsssuunnnnk#
#Ffkdgdkkkdddkttkkk#
.#kgguk#kkkkkkkdskk#
.#dguukkk#..#kkddkk#
..#ukk##.....#kkkk#.
...###........####..
`]
const claws=[`
.......#####
.....##gccuk
....#acuuund
...#scuuunkk
..#scuutkk##
.#gcuutk##..
.#guutk#....
#scutk#.....
#sgdkk#.....
#sggsk#.....
#duutk#.....
#dutk#......
#dtk#.......
#dk#........
#k#.........
##..........
`,`
......####..
.....#acuu#.
....#sccuu#.
....#guuut#.
...#gcuutk#.
...#guutkk#.
...#cuutk#..
...#cuutk#..
...#sutuk#..
...#dutk#...
...#duk#....
...#dtk#....
...#dk#.....
...#k#......
...##.......
............
`,`
.......#####
....###accuk
..##accuuutk
.#gcguutukk#
#gcuutkkk##.
#cuuk###....
#utk#.......
#tk#........
#k#.........
##..........
`]
const hinge=`
...####...
.##sggs##.
#gsddkksk#
#sd#tt#dk#
#dk#uc#kd#
#dk#tt#kd#
#kdk##kdsk
.#ddkdssk.
..#kkkk#..
...####...
`
const tab=[`
..########..
.#ggawwwag#.
#asdddddddk#
#sd#cCCbc#k#
#dd#bbttt#k#
#kkdk###dk##
.##kkddkk##.
...######...
`,`
..########..
.#ggawwwag#.
#asdddddddk#
#sd#WWWWB#k#
#dd#BBBBc#k#
#kkdk###dk##
.##kkddkk##.
...######...
`]
const loop=[`
.####..........####.
#sgsk##########uddk#
#gdkk#uttttttt#cukn#
#skk############kkk#
#dk#............#sk#
#dk#............#dk#
.#sk#..........#dk#.
.#dsk#........#skk#.
..#ddk##....##dkd#..
...##ddk####kdd##...
.....##ddddds##.....
.......######.......
`,`
..###.............###.
.#ggsk###########udd#.
#sgkk#uttttttttt#cukn#
#dkk##############kkk#
#dk#..............#sk#
#dk#..............#dk#
.#sk#............#dk#.
.#dsk#..........#skk#.
..#ddks#......#dkdd#..
...####........####...
`,`
..#####............#####..
.#gggsk############udddk#.
#sgkkk#uttttttttttt#cuknk#
#dkk##################kkk#
#dk#..................#sk#
#dk#..................#dk#
.#sk#................#dk#.
..##..................##..
`]
function front(grid,stance=0,light=0,blink=0){
  const {stamp}=grid
  const y=[6,2,9][stance]
  stamp([22,21,19][stance],40,loop[stance])
  for(let r of [0,1]){
    const draw=(x,y,art)=>stamp(r?64-x-art.trim().split(/\s+/)[0].length:x,y,art,r,shellMaps[r])
    draw(7,14,`....########## ..##gsssdtttt# .#sgccccuuttk# #sgduuuutnnkk# #skkkkkkkkkkk# #kdgggggggskk# #kttttttttndk# #kkkkkkkkkkdk# #sguuuutttksk# #sdtntnunnksk# #kkknnnnnkkdk# .#kkkdddddskk# ..##kkkddkkkk# ....##########`)
    // Connecting struts expose a little sky at the fold.
    draw(6,11,'..####. .#ggsd# #gsgdk# #dsddk# #kkdkk# .#dkdd# .#gssdk .#dkkdd .#ttkkk .######')
    draw(1,y,mantle[stance])
    draw(1,23,claws[stance])
    draw(5,19,hinge)
  }
  dial(grid,32,26,0,light,blink)
  stamp(26,5,tab[light>0?1:0])
  if(stance===2){
    const lights=light>0?'#rrz #yWv #hhr':'#ffk #ofk #ffk'
    stamp(8,22,lights)
    stamp(52,22,lights,true)
  }
}
// A turn is a separate construction. The projecting barrel progressively
// obscures the far mounting. The near vanes overlap the ridged engine block.
const canopy=`
..........#########...........
......####ggggaaggg####.......
....##CCCCcccccgggccccc##.....
...#ggggcuuuuuuuuuuuuuubc##...
..#asddsttttttuuuuttuuuubbu#..
.#gdk##ktttdddtttuuuttttuutk#.
.#sd#kkkdddsssdddkttttttttnk#.
#gd#ksskkdsggssssddktttttnnnk#
#sd#dsddkkkkkkkkkkddkkttnnnnk#
#dk#dkddkdssssssddkkkknnnnndk#
#dk#dkddkddddddskkdddkkkkkddk#
#dk#dkddkkkkkkkkk#kkdddkkkkdk#
#dk#dkkkddssggsssdkkkdddkkkdk#
#dk#dkknkddddkkkddkkkdddkkkdk#
#dk#dkknkkkksddkkkskkddkkkkdk#
#dk#dkkkddddkddkkkskkddkkkkdk#
#dk#dkkkddkkkkkkkkkkkddkkksdk#
#dk#dkkkddkkttkkkkkdddkkkdsgk#
#dk#dkkkddkkttkkkkkdddkkkkgsk#
#dk#dkkkddkkttkkkkkdddkkkkskk#
#dk#dkkkddkkttkkkkkdddkkkkkkn#
#dk#dkkkddkkttkkkkkdddkkkkkkn#
#dk#dkkkddkkttkkkkkdddkkkkkn#.
#dk#dkkkddkkttkkkkkddkkkkkn#..
.#k#dkkkddkkttkkkkddkkkknn#...
.#kkdkdddkkkttkkkdddkkkdn#....
..#kkdgggdddddddsssdddkn#.....
...#kkddddssssssddddkkk#......
....##kkkkdddddddkkk###.......
......###kkkkkkkk###..........
.........########.............
`
const barrel=`
.....########...
....#gsssddd##..
...#gdddddgssd#.
..#asdk##dgggs#.
..#sdd#..#dsssd#
.#gsdk#..#ddddd#
.#sdk#...#kkkdk#
#gsdk#..#dddkkk#
#gsdk#..#ddskdk#
#gsdk#..#gggkdk#
#gsdk#..#gggkdk#
#gsdk#..#gsskdk#
#sdk#..#dsdkkdk#
#sdk#..#dddkkdk#
#ddk#..#dddkkdk#
#ddk#..#dddkkdk#
#ddk#..#dddkkdk#
#ddk#..#ddkkkdk#
#ddk#..#ddkkkdk#
#ddk#..#dkkdkdk#
#ddk#..#dkkdkdk#
#ddk#..#dkkdkdk#
#ddk#..#dkkdkdk#
#ddk#..#dkkdkdk#
#ddk#..#dkkdkdk#
#ddk#..#dkkdkdk#
.#dk#..#dkkdkdk#
.#dk#..#dkkkdd#.
..#dk#..#dkkkd#.
..#dkk#..#kkdk#.
...#ddk###ddkk#.
....#kkddkkkk#..
.....########...
`
const wing=`
...............######
...........####CCCCw#
.........##aggggaAYY#
.......##accccccgOAA#
.....##ggcbuubbbsFOO#
....#ggcbutttuuudfFF#
...#scbuukkddkttksf#.
..#sguutk#kkksgggsk#.
..#gbutk#....#sddk#..
.#scutk#......####...
.#cutk#..............
#ggudk#..............
#suddk#..............
#dkksk#..............
#kkkk#...............
.###.................
`
const fin=`
..######..........
.#sgcggs##........
#scutttugcc##.....
#sutkkktuuugcc##..
#dkk###kkttuuubg#.
.###...##kkttttug#
.........##kttttb#
...........##kttu#
.............#ktu#
..............#ku#
...............#k#
................##
`
const bigHub=`
....######....
..##ggggaa##..
.#gaassssssdk.
#sgddkkkkkksk#
#sdkkutukkkdk#
#dk#ucCcut#kd#
#dk#tuuuuk#kd#
#dk#nntttt#kd#
#dd#kntntk#ks#
#sdk#kkkk#kds#
.kkdk#####ddk.
..#ddkkkkdsk#.
...##ddssd##..
.....#####....
`
const cord=`
..###.......###.
.#ggk#######sdk#
#sgdk#tttut#sdk#
#sdk#########dk#
#dk#........#dk#
#dk#........#dk#
#dk#........#dk#
.#dk#......#dk#.
.#dsk#....#sdk#.
..#dsk####sdk#..
...##dssssd##...
.....######.....
`
const wire=`
.####....###..
#gssk####ddk#.
#sdkk#tt#sdk#.
#dk#######dk#.
#dk#.....#dk#.
.#sk#....#dk#.
.#dk#....#dk#.
..#sk#..#dk#..
...#dk##dk#...
....#dssk#....
.....####.....
`
function side(g,profile,right,active=false){
  const hx=profile?13:23, x=right?64-hx:hx
  const draw=(a,b,art,map=shellMaps[+!right])=>{
    const n=art.trim().split(/\s+/)[0].length
    g.stamp(right?64-n-a:a,b,art,right,map)
  }
  if(!profile){
    draw(0,7,mantle[1],shellMaps[+right])
    draw(0,22,claws[1],shellMaps[+right])
    draw(3,19,hinge,shellMaps[+right])
  }
  draw(profile?16:20,40,profile?wire:cord,{})
  draw(profile?21:24,10,canopy)
  draw(profile?17:26,9,barrel)
  if(profile)draw(11,9,barrel)
  draw(profile?19:27,6,tab[active?1:0],{})
  if(profile){
    draw(26,11,`
...######...
..#agsssg#..
.#gsdddkks#.
.#sdkkkdddk#
#gdkkkkssdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#gdknnntsdk#
#sdkkkddkdk#
.#sgsssdkk#.
.#kdddddkk#.
..#kkkkkk#..
...######...`)
    draw(46,15,`..####. .#dsgs# #dsskk# #dkkkk# #dsskk# #dsskk# #dkkkk# #dsskk# #dsskk# #dkkkk# #dsskk# #dsskk# #dkkkk# #dsskk# #dsskk# #dkkkk# #dsskk# #dsskk# #dkkkk# .#####.`)
  }
  dial(g,x,26,profile?2:1,active?1:0,0)
  const pivot=profile?33:40
  if(profile){
    draw(pivot+9,8,`..............#####. ...........###aaaY#. ......#####cccbgAO#. ...###ccbbuuussFOF#. .##sbuuttkkkddkff#.. #sstnnnkk####kkkk#.. #ddkkkk#.....####... #######.............`)
    draw(pivot+9,24,`..######.......... .#gdssgc###....... #skttuutgcc##..... #dkknntttugcc##... .##kkknnttttubg#.. ...####kknnnttug#. .......##kkntttu#.`)
  }
  draw(pivot+2,active?3:6,wing)
  draw(pivot+3,active?24:27,fin)
  draw(pivot+1,active?17:18,'#ssuu# #uutt# #tttk# #dddd# #tkkk#')
  draw(pivot-3,19,bigHub)
  if(profile){
    draw(26,16,`#dd#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #kk#.`)
  }
  if(active)draw(pivot+2,24,'rrz yWv hhr',{})
  if(!profile){
    draw(40,34,'...kkk ..kdsk .kdss# .dsk#. ddk#.. kk#...',{})
    draw(38,11,'kkkk. ssgk# tttk# uttk# ttk#. ttk#. tk#..',{})
  }
  return [x,26]
}

// Field model. The amber corners, hanging loop and ruby lens survive.
// Built in native rows. The upper and lower claws hinge independently.
const fDial=`
.....######.....
...##gCCCCc##...
..#gssddddsss#..
.#gs########dd#.
.#s##########d#.
#u############k#
#s############k#
#s############k#
#d############k#
#d############k#
#k############d#
.#k##########d#.
.#kd########sd#.
..#ddddddsssd#..
...##kkttkk##...
.....######.....
`
const fEyes=[`
...voor...
.zoYYorrq.
.oWWorroq.
voYorrrvvz
rrrvvrrvvz
vvzzvvzzhz
zqqqqqqvqz
.zqxxqqzq.
.qvrohrvz.
...zhyv...
`,`
...rhyr...
.voYYohrv.
.oWWYhhor.
voYhyyhorv
rohyWWYhor
vroyYWhrov
zvrroorhrz
.vrrvvvrr.
.zvrrohvv.
...zhyv...
`,`
...ddss...
..sgsssdd.
.gsssddsk.
sd#####kdk
k#roor##dk
kdzzvvvq##
dk#qqqqzkd
.dk###qdd.
.kdsskksk.
...dddk...
`,`
...gggs...
..sgsssdd.
.gsssddsk.
ssddsgdddk
dskkddkddk
k##kdkksdk
dddk##kkdk
.ddddk##d.
.kkddskkd.
...dddk...
`]
const fFlaps=[`
.##......
.mYA##...
.mOggc##.
.#fssuu#.
.#ggkdtt#
.#sd#kkk#
..##.###.
`,`
..##.....
..mY#....
..mOa#...
..#fgc##.
..#ssuu#.
..#gdkkt#
..#sd###.
...##....
`,`
.#####...
mYAacc##.
mOsssuut#
#fga#kkk#
.#dd#.##.
..##.....
`]
const fClaw=[`
...####
..#gcut
.#cuuk#
.#cg#..
#sgk#..
#ut#...
#kk#...
.##....
`,`
..####.
.#ggcu#
.#utk##
.#ddk#.
.#cuk#.
.#ut#..
.#kk#..
.###...
`,`
....###
..##gcu
.#cguk#
#uuk#..
#dk#...
###....
`]
const fHinge=`
.###.
#gsdk
#kuck
#kdk#
.###.
`
const fTails=[`
.###....###.
#sgd####sdk#
#dk######kk#
.#s#....#d#.
..#s#..#d#..
...#dddd#...
....####....
`,`
.###....###.
#sgd####sdk#
#dk######kk#
#d#......#d#
.#d#....#d#.
..##....##..
`,`
..###....###..
.#sgd####sdk#.
#dk########kk#
#d#........#d#
.#k#......#k#.
..##......##..
`]
const fTab=['.####. #gCCg# #dtuk# .####.', '.####. #gWWg# #cCBc# .####.']
function fieldFront(g,stance,glass){
  const {stamp}=g
  stamp(stance===2?7:8,16,fTails[stance])
  for(let r of [0,1]){
    const draw=(x,y,art)=>stamp(r?28-x-art.trim().split(/\s+/)[0].length:x,y,art,r,shellMaps[r])
    draw(3,6,'.###### #sgcctk #dutkk# #dkkk## #kkkkkk .######')
    draw(0,[3,1,4][stance],fFlaps[stance])
    draw(0,11,fClaw[stance])
    draw(2,9,fHinge)
  }
  stamp(6,3,fDial)
  stamp(7,5,'...gss ..gaad .aa... gg.... s.....')
  stamp(16,12,'...dk ..sd. .gd.. gs...')
  if(glass!==5)stamp(9,6,fEyes[glass])
  stamp(11,1,fTab[+(glass===1)])
  if(glass===5){
    stamp(8,5,`
...######...
..#gsssgg#..
.#gdkssddk#.
#sd#sdk#dkd#
#dk#sdk#dkd#
#dk#sdk#dkd#
#dk#sdk#dkd#
#dk#sdk#dkd#
#dk#sdk#dkd#
.#sdssdsdk#.
..#dddddk#..
...######...
`)
    stamp(9,16,'#cc####cc# #tt#..#tt#')
  }
  return [14,11]
}
const fTilt=`
....######....
..##gaCCcs##..
.#asssdkkkds#.
.gs########kd.
#s##########d#
#s##########k#
#d##########k#
#d##########k#
#d##########k#
#k##########k#
#k##########d#
.kd########sd.
.#kd######sd#.
..#ddddssdd#..
...##kkdk##...
.....####.....
`
const fEdge=`
...####...
..#agsu#..
.#gs##td#.
.#s####d#.
#s######k#
#s######k#
#s######k#
#d######k#
#d######k#
#k######k#
#k######k#
.kd####d#.
.#d####d#.
..#dssd#..
...#kk#...
....##....
`
const fAngleEye=[`
..roor..
.zhYorv.
.oWYrrr.
vYorrrvz
vrvvrrvz
vzqvvzoz
zqqqqqrq
.qqxxqz.
.vrorov.
..vhyv..
`,`
..ohor..
.voYYov.
.oWYhho.
oyhyyhor
rhyWYhor
vryyhrov
zvrorrvz
.rrvvvr.
.zvohov.
..ohyq..
`]
const fSideEye=`
.rz.
.ho.
oWrq
rYrz
rrvz
vzqz
zqqz
.qq.
.vo.
.yr.
`
const fEngine=`
.....########......
...##sggggccc##....
..#gsuuuuuubbuu##..
.#gduutttttttttdk#.
#sdknnnkksggssssdk#
#dkdkssdkddkkkksdk#
#dkdksskddkddkkdkd#
#dkdkddkddkkkdkdkd#
#dkdkddkddkddkkdkd#
#dkdkkdkddkkkkkdkd#
#dkdkkddkdkkddkdkk#
#dkdkkddkdkkddkdkk#
.#kdkksdkddksskdk#.
..#dkkdkddsskkdk#..
...##kkkdddkdd##...
.....#########.....
`
function fieldSide(g,profile,right,lock=false){
  const hx=profile?6:10,x=right?28-hx:hx
  const draw=(a,b,art,map=shellMaps[+!right])=>{
    const n=art.trim().split(/\s+/)[0].length
    g.stamp(right?28-n-a:a,b,art,right,map)
  }
  if(!profile){
    draw(0,lock?1:3,'.##.... .mY##.. .mOAa#. .#Fsut# .#gdddk .#sk#k# ..##...',shellMaps[+right])
    draw(1,10,'..###. .#gcu# #sguk# #ddk#. #cuk#. #uk#.. #kk#.. .##...',shellMaps[+right])
    draw(1,7,'..###. .#gdd# #ssdd# #kskd# .#ddk# .#kk#.',shellMaps[+right])
  }
  draw(profile?6:8,16,`.##...##. #sd###sd# #d#####d# .#d#.#k#. ..#dkd#.. ...###...`,{})
  draw(profile?5:4,3,fEngine)
  draw(profile?7:10,1,fTab[+lock],{})
  if(profile){
    draw(7,4,`.##.. #gs#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. #dk#. .#k#. ..##.`)
    draw(18,2,`.....#### ..###scYm ##cccstFm #uttkkkf# ####..##.`)
    draw(21,10,`####.. #cguk# ##uuk# ..#uk# ...##.`)
  }
  g.stamp(x-(profile?5:7),3,profile?fEdge:fTilt)
  g.stamp(x-(profile?2:4),6,profile?fSideEye:fAngleEye[+lock])
  const wrist=profile?13:16
  draw(wrist+1,lock?1:2,'.......###. .....##aYm. ...##gcaAm. ..#ccusOF#. .#guutkkd#. #sut##gd#.. #dk#..##... ###........',right?{}:{...shade,A:'A',Y:'Y'})
  draw(wrist+1,lock?11:12,lock?'...#####... ..#gsgcu##. .#dkksutug# .##..#kttu# ......##tu# ........#k# ........###':'..#####.... .#gsccu#... #dkksstt#.. ##..#kttg#. .....#ktu#. ......#gtk# .......#dk# ........##.')
  draw(wrist-1,8,'.####.. #sggs#. #dkkdk# #kcckk# #dttdk# .#kkk#. ..###..')
  if(profile)draw(19,9,'..#####. .#ggcgk# .#ttttk# .#ggssk# .#kkkdk# .#kdk#.. .###....')

  if(!profile){
    draw(wrist,9,'gsdd kkkd kcus ktuk dkdk')
    g.stamp(x-6,5,'..gga .aas. gs...')
    g.stamp(x+3,13,'.ss ssd gk.')
  }else{
    draw(9,5,'..#gs#. ..#ddk# .#d#k#k .#d#k#k .#d#k#k .#d#k#k .#d#k#k .#d#k#k .#d#k#k .#d#k#k ..#ddk# ...###.',{})
    draw(17,15,'kdsk ##dk ..##')
  }
  return [x,11]
}

// Exposure, kickback and progressive failure. None of these effects are
// used in the field. The glare stays local to the lens for one game tick.
function expose(g){
  front(g,2,2)
  const {stamp}=g
  stamp(30,0,'..W. ..W. ..W. ..W. .WW. .WW. .WW. .WW. .WW. .WW. .WWy .WWy yWWy yWWW WWWW WWWW')
  stamp(29,36,'WWWWWW yWWWWy .WWWy. .WWWy. .WWWy. ..WW.. ..WW.. ..WW.. ..WW.. ..WW.. ..WW.. ..WW.. ..W... ..W... ..W... ..W...')
  stamp(0,24,'................yyyyWWWW .........yyWWWWWWWWWWWWW WWWWWWWWWWWWWWWWWWWWWWWW ...................yyyyW')
  stamp(40,24,'Wyyyy................... WWWWWWWWWWWWWWWWWWWWWWWW WWWWWWWWWWWWyyy......... Wyy.....................')
  for(const r of [false,true]){
    const mark=(x,y,a)=>stamp(r?64-x-a.split(' ')[0].length:x,y,a,r)
    mark(14,8,'W...... .W..... ..W.... ...y... ....W.. .....Wy ......W')
    mark(17,34,'.....WW ....WW. ...Wy.. ..W.... .W..... W......')
    mark(17,16,'..yyy. ..yWWy .yWWWW .yWWWW yWWWWW yWWWWW yWWWWW yWWWWW yWWWWW')
    mark(17,28,'yWWWWW yWWWWW .yWWWW .yWWWW ..yWWW ...yWW')
    mark(10,36,'..W.. ..W.. yWWWy ..W.. ..W..')
  }
}
function translate(g,dx,dy){
  const offset=fn=>(x,y,...args)=>fn(x+dx,y+dy,...args)
  return {stamp:offset(g.stamp),put:offset(g.put)}
}
function spark(g,x,y,c=0){
  const arts=['..y.. ..W.. yWWWy ..W.. ..y..','.A. AYA .A.','YA Oh','o']
  g.stamp(x,y,arts[c])
}
// Heat haze first, flame outside the damaged mount, smoke drifting off.
const puff=[`
...###...
..#YyY#..
.#YWyyY#.
#yhWWWyY#
#hoYYWWY#
.#roYYho#
..#zooz#.
...#zz#..
....##...
`,`
......###.....
...###rrv##...
..#hroohhor#..
.#OYyyWWhoo#..
.#hWWWWyhroo#.
#hYWWWyhohrr#.
#hoyYyyrohorv#
#rvozroohhrrv#
.#vvrhyyyhoov#
..#vroyWyyhor#
..#zzrohhoorz#
...#zrovrrrz#.
....##vvz###..
......###.....
`,`
......####....
....##aagg#...
..##gsagsss#..
.#agggssddd#..
#sgssssdkkdd#.
#ggsskkssddsk#
#dsskkdsdsddk#
.#dkggggsssdk#
.#kksssdsskdk#
..#kdksdddkk#.
...##ddkkk##..
.....####.....
`,`
......##.
..##.#sg#
.#sggssg#
#ggddssk#
#sddkgdk#
.#kkdsk#.
..#####..
`]
const loose=[
`
.##gCag###...
#YAcccuuu##..
#AOssddttttu#
.#Fd#kkkkkkk#
.#f##...####.
..#..........
`,`
..###.
.#gYY#
#scaA#
#ucOF#
#utk#.
#ut#..
#tk#..
#k#...
##....
`,`
......####..
.....#wgag#.
..###gcaAY#.
.#cuussOOF#.
#kkkkdkff#..
.####..##...
`,`
...#########.
.##ggaaCCCYH#
#uutddddddAY#
#kkk######F#.
.###......#..
`]
function damage(g,key){
  const {stamp}=g
  const y=[-3,-1,0,2,7,9,10,10][key]
  const off=translate(g,0,y)
  if(!key){
    front(off,0,0,1)
    spark(g,3,14);spark(g,11,5,1);spark(g,5,22,2)
    stamp(9,9,'...yW.y ..yWWy. ..WWWy. .yWWy.. .yWy... yWy.... Wy.....')
    return [32,26+y]
  }
  if(key===1){
    front(off,1,-1,0)
    stamp(5,6,puff[0]);spark(g,1,4,1);spark(g,16,3,2)
    return [32,26+y]
  }
  if(key===2){
    front(off,0,0,0)
    stamp(4,6,puff[1])
    stamp(1,1,'oo .y')
    spark(g,20,4,1);spark(g,13,23,1)
    return [32,26+y]
  }
  // The canopy breaks free of the mount. The left half of the glass is
  // visibly cracked only once the machine actually loses power.
  const fallen=key>=5
  if(!fallen)off.stamp(key===4?19:22,40,loop[key===4?2:0])
  if(key===3){
    off.stamp(1,22,claws[0])
    off.stamp(6,18,hinge)
    off.stamp(43,5,mantle[1],true,shade)
    off.stamp(51,20,claws[1],true,shade)
    off.stamp(49,19,hinge,true,shade)
  }
  if(key===4){
    stamp(5,36,claws[0])
    stamp(6,32,hinge)
    stamp(42,8,mantle[1],true,shade)
    stamp(50,31,claws[2],true,shade)
    stamp(49,27,hinge,true,shade)
    stamp(44,23,'#du#..#d# #ss#.#dk# .#sk#dk#. ..#kkk#..')
  }
  if(fallen){
    stamp(9,47,'..####..........##############################.. ##dsdg###...#####kkkkdddddddddkkkkkkkkkdddddkk## #ggddkkkk###kkkddkkkkkkkkkkkkkkkkkkkkkkddddddkk# .#dkkkkdssddssdkddkkkkkkkkkkkkkkkkkkkkkkkkkddkk# ..##kkdddddkkdkkdkkdsssssddddddddddddddddddkkk#. ....##kkkkkkdk##kdkkdkkkkkkkkkkkkkkkkkkkkkkkk#.. ......########..#############################...')
    stamp(3,42,hinge)
    stamp(46,44,hinge,true,shade)
    stamp(49,key===5?23:key===6?31:42,loose[key===5?1:key===6?2:3],true,shade)
  }
  dial(off,32,26,0,key===3?0:-1,0)
  if(key<6)off.stamp(26,5,tab[0],false,shade)
  off.stamp(21,20,`
#..........
n#.........
.k##.......
...##...#..
....####...
....#..##..
...#.....#.
...#......#
..#........
.#.........
`)
  if(key===3){
    stamp(1,1,loose[0]);stamp(5,12,puff[2]);stamp(4,21,puff[0])
    spark(g,14,4,2);spark(g,4,10,1)
    stamp(14,19,'#k# #s# #k#')
  }
  if(key===4){
    stamp(1,12,loose[1]);stamp(9,7,puff[3]);stamp(6,21,puff[2])
    stamp(48,24,puff[1])
    spark(g,18,17,1);spark(g,59,17,1);spark(g,5,26,2)
  }
  if(key===5){
    stamp(2,27,loose[2]);stamp(6,15,puff[3])
    stamp(46,16,puff[2]);stamp(44,31,puff[1])
    spark(g,4,45,1);spark(g,56,38,2);spark(g,55,10,2)
  }
  if(key===6){
    stamp(1,46,loose[3]);stamp(34,21,tab[0],true,shade)
    stamp(14,40,puff[2]);stamp(46,33,puff[2]);stamp(50,19,puff[3])
    spark(g,8,32,2);spark(g,16,33,3);spark(g,55,27,3)
  }
  if(key===7){
    stamp(1,48,loose[3]);stamp(37,46,tab[0],false,shade)
    stamp(16,42,'..##. .#gs# #dk#. .##..')
    stamp(24,45,'....# ...#s .###k #dkd#')
    stamp(15,48,'...###... ..#sdd#.. .#asggs## #ssdkddk# #kkkkkk#. .######..')
    stamp(44,40,'#gd#.#d# #sd#.#d# .#dk#dk# ..#ksdk# ...####.')
  }
  return [32,26+y]
}

// Rear quarter, looking *away* to screen left or right. Its grille
// displaces the red lens, and blue jets replace the orange tracking cue.
function retreat(g,right){
  const draw=(a,b,art,map=shellMaps[+right])=>{
    const n=art.trim().split(/\s+/)[0].length
    g.stamp(right?28-n-a:a,b,art,right,map)
  }
  draw(18,3,fFlaps[1],shellMaps[+!right])
  draw(18,10,fClaw[1],shellMaps[+!right])
  draw(10,15,'.##...##. #sd###sd# #d#####d# .#d#.#k#. .#s#.#k#. ..#dkd#.. ...###...',{})
  draw(3,3,fEngine)
  draw(12,3,fTilt,shellMaps[+!right])
  draw(14,5,'...####... .##gggs##. #ssdkdsdk# #dk#dsdkd# #dk#dsdkd# #dk#dsdkd# #dk#dsdkd# #dk#dsdkd# #dk#dsdkd# #dskdsddk# .#dddddk#. ..######..',{})
  draw(15,16,'#cC##cc# #tt##tt#',{})
  draw(10,1,fTab[0],{})
  draw(1,3,'####....... mYac###.... mAOsgcc##.. mOkskttuug# #kgs##kktu# .###..#ktg# .......####')
  draw(1,12,'..####### .#scggck# #guukkk## #dk##.... #uk#..... #kk#..... .##......')
  draw(7,8,'.####.. #sggs#. #dkkdk# #kcckk# #dttdk# .#kkk#. ..###..')
  return [right?23:5,11]
}
function create(large=true){
  let w=large?64:28,h=large?56:24
  let sheet={id:large?'scanner-battle':'scanner-field',title:large?'City scanner · battle':'City scanner · field',w,h,cols:large?4:6,frames:[],clips:{}}
  function add(name,ticks,paint){
    const grid=pad(w,h),optic=paint(grid)||[32,26]
    // The rear poses expose exhaust ports. Suppress the forward lens socket
    // so no effect can be fired through the rear grille.
    const sockets=name==='Away'?{jetL:[11,16],jetR:[16,16]}:
      name==='Veer left'?{jetL:[17,16],jetR:[20,16]}:
      name==='Veer right'?{jetL:[7,16],jetR:[10,16]}:{lens:optic}
    sheet.frames.push({name,ticks,px:grid.px,root:[w/2,h/2],sockets})
  }
  if(large){
    add('Observe',18,g=>front(g))
    add('Alert',6,g=>front(g,1))
    add('Lock',7,g=>front(g,2,1))
    add('Angle left',7,g=>side(g,false,false))
    add('Angle right',7,g=>side(g,false,true))
    add('Fly left',16,g=>side(g,true,false))
    add('Fly right',16,g=>side(g,true,true))
    add('Blink',1,g=>front(g,0,0,1))
    add('Reset',2,g=>front(g,0,0,2))
    add('Mark left',7,g=>side(g,false,false,true))
    add('Mark right',7,g=>side(g,false,true,true))
    add('Shutter cocked',3,g=>front(g,2,0))
    add('Exposure',1,g=>expose(g))
    add('Recoil',2,g=>{front(translate(g,0,-3),2,0,1);return [32,23]})
    add('Impact',2,g=>damage(g,0))
    add('Short',2,g=>damage(g,1))
    add('Ignition',2,g=>damage(g,2))
    add('Shear',3,g=>damage(g,3))
    add('Drop',2,g=>damage(g,4))
    add('Contact',2,g=>damage(g,5))
    add('Bounce',3,g=>damage(g,6))
    add('Remnant',24,g=>damage(g,7))
    add('Reopen',2,g=>front(g,1,0,1))
    add('Shielded',3,g=>front(g,1,0,2))
    // The ROM holds a separate, fully lit glass pose before the burst.
    // Use the same first pass as expose(), without the rays.
    add('Charge',1,g=>front(g,2,2))
    sheet.clips={
      'Watch':[0,0,7,8,7,0,3,0,4],
      'Sweep':[5,3,0,4,6,4,0,3],
      'Photograph':[0,3,9,1,11,2,12,13,8,7,0],
      'Track':[4,10,1,0,3,9,1,0],
      'Hit':[0,14,23,22,1,0],
      'Disabled':[0,14,15,16,17,18,19,20,21]
    }
  }
  if(!large){
    add('Observe',21,g=>fieldFront(g,0,0))
    add('Spot',6,g=>fieldFront(g,1,0))
    add('Track left',7,g=>fieldSide(g,false,false))
    add('Track right',7,g=>fieldSide(g,false,true))
    add('Fly left',15,g=>fieldSide(g,true,false))
    add('Fly right',15,g=>fieldSide(g,true,true))
    add('Mark left',7,g=>fieldSide(g,false,false,true))
    add('Mark right',7,g=>fieldSide(g,false,true,true))
    add('Half blink',1,g=>fieldFront(g,0,2))
    add('Shut',2,g=>fieldFront(g,0,3))
    add('Away',19,g=>fieldFront(g,0,5))
    add('Open',6,g=>fieldFront(g,2,1))
    add('Veer left',4,g=>retreat(g,false))
    add('Veer right',4,g=>retreat(g,true))
    add('Fold',2,g=>fieldFront(g,1,2))
    add('Guard',3,g=>fieldFront(g,1,3))
    add('Unlatch',3,g=>fieldFront(g,2,0))
    add('Stand down',2,g=>fieldFront(g,2,2))
    sheet.clips={
      'Watch':[0,0,8,9,8,0,2,0,3],
      'Patrol':[4,2,0,3,5,13,10,12],
      'Alert':[2,6,1,16,11,17,15,14,1,0,3,7,1,16,11,17,15,14,1,0],
      'Leave':[0,8,9,8,0,2,4,12,10,13,5,3]
    }
  }
  return sheet
}
module.exports=[create(true),create(false)]
