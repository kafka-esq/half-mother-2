// The operator, on foot and afloat. One pixel per LCD pixel. All concrete
// parts on the hull are attached to fixed points, not a rotated sprite.
;(()=>{
 function replace(name,data){
  const start=src.indexOf("alignas(4) const unsigned char "+name+"[]")
  if(start<0)throw Error("Expected sheet "+name)
  src=src.slice(0,start)+src.slice(src.indexOf("};",start)+2)
  emit(name,data)
 }
 const ink={'#':1,h:97,H:98,t:99,T:100,a:74,m:75,p:77,f:78,F:79,w:119,
            k:113,d:114,s:115,g:116,G:117,W:118,v:49,V:50,L:86,n:112,
            r:59,o:60,O:61,Y:62,y:63,c:51,C:84,u:85,X:37}
 // A warm dark auburn mass, a cowlick, two thin pupils and a shadow of
 // beard. Keep skin in the glasses to leave the eyes room to move.
 const heads=[
 `
 .....######.....
 ...##HHttHH##...
 ..#HtTtHHHHHh#..
 .#HttHmmpphHh#..
 .#HHpfffffppHh#.
 .#HhffFFFFffph#.
 .##############.
 #p#wFFF##wFFF#p#
 #f#Ff#Ffff#Ff#f#
 #ph#f#fppf#f#hp#
 .##hhpfFFfphh##.
 ..#pHHhhhhHHp#..
 ...#hhpffphh#...
 ....#hhhhhh#....
 .....######.....`,
 `
 .....######.....
 ...##HHttHH##...
 ..#HtTtttHHHH#..
 .#HtTTttttHHHh#.
 .#HtttttHHHHHh#.
 .#HHHHHHHHHHhh#.
 .#HHHHHHHHHhhh#.
 #pHHHHHHHhhhhhp#
 #phhHHHHhhhhhhp#
 #mhhhhhHhhhhhhm#
 .##hhhhhhhhhh##.
 ...#hhh##hhh#...
 ....#mppppm#....
 .....#kkkk#.....
 ......####......`,
 `
 .....######.....
 ...##HtHHHH##...
 ..#HtTttHHHHt#..
 .#HtTTtHHppHH#..
 .#HttHHHpfffh#..
 #HHHHHHhffFFf#..
 #HHHH#########..
 #hhhHpph#wFFf#..
 #hhhpfph#ff#f#..
 .#hhpmpHpsf#fp#.
 .#hhhHHpphhhp#..
 ..#hhhpffffhh#..
 ...##phhhhpp#...
 .....#phhhh#....
 ......#####.....`]
 const rows=s=>s.trim().split(/\s+/)
 function art(x,y,s,mirror=false){
  for(let [j,line] of rows(s).entries()){
   if(mirror)line=[...line].reverse().join('')
   for(let i=0;i<line.length;i++)if(line[i]!='.'){
    const c=ink[line[i]]
    if(c===undefined||x+i<0||x+i>=w||y+j<0||y+j>=h)throw Error('hero pixel '+line+' '+[x+i,y+j,w,h])
    p(x+i,y+j,c)
   }
  }
 }
 function face(f,x,y,blink=false){
  let mask=rows(heads[Math.min(f,2)])
  if(blink&&f===0){mask[7]='#p#wFFF##wFFF#p#';mask[8]='#f#FhhFfffFhh#f#';mask[9]='#ph#FfFffffF#hp#'}
  if(blink&&f>=2){mask[7]='#hhhHpph#wFFf#..';mask[8]='#hhhpfph#fhhf#..';mask[9]='.#hhpmpHpsfffp#.'}
  art(x,y,mask.join(' '),f===3)
 }
 // Four support phases alternate the leading knee and opposite hand.
 const chest=`
 ...#ggdddgg#...
 ..#GGsOOOsgg#..
 .#gsskOYOksds#.
 .#dkkoOOorkkd#.
 .#sd#Ooor#kd#..
 .#kd#dkkd#dd#..
 ..##gksskks#...
 ...#rokkor#....
 ....######.....`
 const spine=`
 ...#ggdddgg#...
 ..#GGggggsgg#..
 .#gssdkdkdsds#.
 .#dkkdsssdkkd#.
 .#sd#dkkd#kd#..
 .#kd#orro#dd#..
 ..##gksskks#...
 ...#rokkor#....
 ....######.....`
 const foot=[
 ` .#oos# .#rkd# .#kkd# #sdkk# ######`,
 ` .#oos# .#rkk# #sdkk# #dkkk# ######`,
 ` .#rdd# .#dkk# .#kkk# ..###. ......`,
 ` .#ood# .#okk# #sgkk# #dkkk# ######`,
 ` .#rkk# .#kkk# ..###. ...... ......`]
 const arm=[
 ` ..##. .#Gs. #gsk. #ddk. #ksd# #dkd# .###.`,
 ` ..##. .#Gs. #gsk. #ddk. .#sd# .#dk# ..##.`,
 ` ..##. .#Gs. #gsk. #gdd# #skk# .###.`,
 ` ..##. .#gg. #sgd# #dsk# .##k. ..#..`]
 // Profile stride, contact then follow through. Keep the waist anchored
 // while the moving knee folds against the boot in the passing pose.
 const sideFeet=[
 ` ....#ddkk#..... ....#oor#k#.... ....#rkk#k#.... ....#dkk#k##... ....#dksdksd#.. ....#########..`,
 ` ...#ddkkkk#.... ...#ork##rd#... ..#rkk#.#oo#... .#dkk#...#kd##. #ddk#....#kdsd# .###.....######`,
 ` ....#ddkk#..... ...#dkoor#..... ..#kk#ork#..... ..#ks#dkk#..... ...###kksd#.... .....######....`,
 ` ...#ddkkk#..... ...#rkk#oo#.... ..#kkk#.#ro#... .#kkk#...#kd##. #dk##....#ddsd# .##......######`,
 ` ....#ddkk#..... ....#oorrd#.... ....#rkd#kk#... ....#dkk##d#... ....#dksd###... ....######.....`,
 ` ...#ddkkkk#.... #kk#ork##rd#... #skrrk#.#oo#... #dk###...#kd##. .##......#kdsd# .........######`,
 ` ....#ddkk#..... ....#k#oo##.... ...#kk#drr#.... ...#k##kk#..... ...###ksdd#.... .....######....`,
 ` ...#ddkkk#..... #kk#rkk#oo#.... #dkkk##.#ro#... #kk##....#kd##. .##......#ddsd# .........######`,
 ` ....#ddkk#..... ....#ookko#.... ....#ro#rr#.... ...#dk#kkk#.... ...#sd###...... ...####........`]
 const profile=`
 ...########...
 ..#sgGgggo#..
 ..#ssgskkO#..
 .#kkdskkoo#..
 .#dkdksOo#...
 ..#dkkrrk#...
 ..#gdkdsk#...
 ...#ddkk#....
 ....####.....`
 const near=[
 ` ..###. .#Ggs# .#gsd# .#sdk# .#kkk# .#sdk# .#dkk# ..###.`,
 ` ...###. ..#Ggs# .#sgsd# .#sdk#. #dkk#.. #sdk#.. .###...`,
 ` ..###. .#Ggs# .#gsd# .#sdk# .#kkk# .#sdk# .#kkk# ..###.`,
 ` .###..... #Ggs#.... #gsd#.... #ddk####. .#dkgdkk# ..#ksdkk# ...#####.`,
 ` .###.. #Ggs#. #gsd#. #sdk#. #kkk#. .#sdk# .#dkk# ..###.`,
 ` ....####. ...#sGgs# .##sggsd# #ddsdk##. #skdk#... #dkk#.... .###.....`,
 ` ..###.. .#Ggs#. #sgsd#. #sdk#.. #kkk#.. .#sdk#. ..#kk#. ...##..`,
 ` .###...###. #Ggs#.#sgd# #gsd##ddkk# #ddksdkk##. .#dkk###... ..###......`,
 ` .###... #Ggs#.. #gsd#.. #sdk#.. #kkk#.. .#sdk#. ..#dkk# ...###.`]
 function walking(f,k,blink=false){
  start(20,28,0)
  const t=k?1+((k-1)&3):0,lead=t==1||t==3,run=k>4
  const dy=lead?0:1,mirror=f===3
  if(f<2){
   for(let i=0;i<2;i++){
    const left=!!i,forward=lead&&left===(t==3),out=run&&lead?1:0
    art(i?9+out:4-out,22,foot[lead?(forward?1:2)+(run?2:0):0],left)
   }
   art(3,14+dy,f?spine:chest)
   for(let i=0;i<2;i++){
    const forward=lead&&(i?1:3)==t
    const stretch=forward&&run?1:0
    art(i?12+stretch:3-stretch,14+dy-stretch,arm[lead?(forward?2+stretch:1):0],!!i)
   }
  }else{
   const draw=(x,y,s)=>art(mirror?20-x-rows(s)[0].length:x,y,s,mirror)
   draw(2,21,sideFeet[k])
   if(t==1)draw(12,16+dy,run?'....### ...#gd# .##ddk# #kk###. ###....':'..###. .#ddd# #kkdk# .####.')
   if(t==3)draw(1,16+dy,'...### .##kk. #dk#. .##..')
   draw(4+Number(run),14+dy,profile)
   draw([6,3,5,7,6,1,4,8,6][k],14+dy-(k===7),near[k])
  }
  face(f,2+(run&&f>=2?(mirror?-1:1):0),1+dy,blink)
  return a
 }
 let all=[],shut=[]
 for(let f=0;f<4;f++){
  for(let k=0;k<9;k++)all.push(walking(f,k))
  shut.push(walking(f,0,true))
 }
 replace('hevSteps',Buffer.concat(all))
 emit('hevBlink',Buffer.concat(shut))
 const brace=[]
 for(let f=0;f<4;f++)for(let i=0;i<2;i++){
  start(20,28,0)
  if(f<2){
   art(2,21,i?
    '.##############. #oor#kkkkkk#roo# #rkk#..##..#kkr# #kkk#......#kkk# #dkk#......#kkd# ####........####':
    '..############.. .#ookkkkkkkkoo#. .#rkk#....#kkr#. .#kkk#....#kkk#. #ddkk#....#kkdd# #####......#####')
   art(3,16+i,f?spine:chest)
   for(let j=0;j<2;j++)art(j?13+i:2-i,16+i,'..### .#Gss #gssd #sddk #dkd# .###.',j)
  }else{
   const draw=(x,y,s)=>art(f===3?20-x-rows(s)[0].length:x,y,s,f===3)
   draw(1,21,i?'.......#######... ....##ookk#oo#... ...#rrr###.#ro#.. ..#kk##....#dk#.. .#dk#......#dsd#. ####.......#####.':'....#########.... ....#orkk#ooo#... ...#rk###.#ro#... ...#dk#...#dk#... ..#sdk#...#dsd#.. ..####....#####..')
   draw(6,16+i,profile)
   draw(3-i,16+i,near[5])
   draw(13,18+i,'...### ..#sgd #dkksd .####.')
  }
  face(f,2+(f>=2?(f===3?-1:1)*(1+i):0),3+i*2)
  brace.push(a)
 }
 replace('hevWindup',Buffer.concat(brace))

 // Rebuild the seat, throttle, pontoons and fan. The yellow starter cord
 // distinguishes the old two-stroke from the cyan pickup on the gun mount.
 const hull=[],armed=[]
 function chain(c,coords){
  for(let i=2;i<coords.length;i+=2)l(coords[i-2],coords[i-1],coords[i],coords[i+1],ink[c])
 }
 function ring(t,top,edge){
  // Deliberately three poses. Blades change their projected length when
  // they go behind the guard. The hub and housing stay rock steady.
  let outline=edge?[8,21,5,19,3,16,2,12,2,8,3,5,5,2,7,1,9,1,11,3,12,6,12,12,11,16,10,19,8,21]:
   [14,17,11,15,9,12,9,7,11,4,14,2,17,1,22,1,25,2,28,4,30,7,30,12,28,15,25,17,14,17]
  let cx=edge?7:19,cy=top+(edge?11:9)
  for(let [offset,c] of [[1,'n'],[0,'d'],[-1,'n']]){
   chain(c,outline.map((v,i)=>i%2?v+top+(edge?0:offset):v+(edge?offset:0)))
  }
  const blades=edge?[
   [[6,4,8,3],[4,13,4,16],[10,14,10,17]],
   [[10,5,10,8],[5,16,7,18],[4,7,4,10]],
   [[4,6,5,4],[10,10,10,12],[6,18,4,15]]
  ]:[
   [[17,3,21,3],[12,11,14,14],[25,14,28,11]],
   [[12,7,15,5],[17,14,21,15],[24,4,27,6]],
   [[14,4,17,3],[27,7,28,10],[13,14,17,15]]
  ]
  for(let [x,y,x2,y2] of blades[t]){
   l(cx,cy,x,y+top,112);l(cx,cy,x2,y2+top,114)
   l(x,y+top,x2,y2+top,115);p(x,y+top,116)
  }
  if(edge){
   chain('G',[2,7,3,4,5,2,7,1,9,1]);chain('s',[11,3,12,6,12,11])
   r(3,11,9,1,112);r(7,3,1,15,113)
   art(5,9,'.###. #gsd# #sdkn #ddk# .###.')
  }else{
   chain('G',[10,top+7,12,top+4,16,top+2,20,top+2])
   r(10,cy,20,1,112);r(19,top+2,1,14,113)
   art(17,cy-3,'.####. #sGgs# #gddk# #sdkd# #ddks# .####.')
  }
 }
 function pool(f,t){
  const ripple=t===0?0:t===1?1:2
  if(f<2){
   o(19,26,17,4,49);r(5,28,27,2,49)
   for(let x of [4,28]){
    r(x+ripple,30,8-ripple,1,51);r(x+3-ripple,31,4,1,86)
    r(x+(x===4?-2:8),24+ripple,2,2,86)
   }
  }else{
   r(3,26,35,4,49);r(6,30,29,1,49)
   for(let [x,y,len] of [[5,30,7],[9,31,3],[21,31,5],[29,30,5]]){
    r(x+ripple,y,len,1,y===30?86:51)
   }
   for(let [x,y] of [[2,22],[0,24],[1,26]])p(f===2?x:39-x,y-ripple,86)
  }
 }
 function seat(f,t){
  if(f<2){
   q(6,10,28,17,112);q(8,11,24,14,114);q(9,13,22,10,113)
   for(let x of [4,29]){
    let y=f===1?5:9
    q(x,y,7,21,112);q(x+1,y+1,5,19,114)
    r(x+2,y+1,3,16,117);r(x+4,y+1,1,16,115)
    r(x+2,y+2,1,6,118)
    for(let u of [5,13]){r(x+1,y+u,5,2,112);r(x+1,y+u,3,1,115)}
    r(x+1,y+15,5,2,99);r(x+1,y+15,2,1,61)
    r(x+2,y+18,3,1,113)
   }
   if(!f){
    ring(t,1,false)
    face(0,12,5)
    art(11,18,`
     .###dd......dd###.
     #gsdoooooooooosdg#
     #ddkoOOYYOOYYodkd#
     #kkd##########dkk#
     .##ksggggggggsk##.
     ..##kkroooorkk##..
     ...############...`)
    art(9,24,'###################### #Gggssddddddddddssssg# #ddkkkkooooooookkkddd# .####################.')
   }else{
    face(1,12,1)
    art(11,14,'..##sggggggggs##.. .#Gggggssssssggg#. #gssddkddddkdddss#')
    ring(t,11,false)
    art(13,24,`
     .############.
     #gYYOooooorrd#
     #kddddddddddk#
     #kskskskskskk#
     #kskskskskskk#
     #kdkdkdkdkdkk#
     .############.`)
   }
  }else{
   q(1,14,36,8,112);r(3,15,31,4,115);r(4,15,29,2,117)
   q(5,17,30,11,112);q(8,18,24,7,114)
   chain('n',[10,19,13,11,16,11,19,18]);chain('s',[11,19,14,12,16,12,18,18])
   ring(t,0,true)
   art(4,16,'.##########. #sGGGGGggss# #kddddkkokk# #kskskskork# #kskskskkkk# .##########.')
   face(2,13,2)
   art(15,16,`
    ..##kkkoo####....
    .#GssdooO#sgg#...
    #gssddkoosdkk#...
    #sdkkoookk###....
    #dkdkroord#......
    .##kkdddk#.......
    ...######........`)
   chain('n',[32,22,31,18,29,15,27,15]);chain('g',[32,23,30,18,29,16,27,16])
   chain('n',[10,23,15,20,21,21,23,22,31,22,36,18]);chain('s',[11,23,15,21,20,22,24,23,32,23,36,19])
   // Two broad specular breaks on the metal pontoon and one amber strap.
   art(1,22,`
    ................................##....
    ..##################################..
    .#gGGGGgggsOOgGGGGGggggsggGGGsOOgGGG#.
    #gGGWWWGGgsOOgGGGGGGGGGsggGGGsOOgggss#
    #sdggggggsdrrsgggggggggdgggggdrrdsss#.
    #dsdddddddkrrddddddddddkdddddkrrdkk#..
    .#kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk#...
    ..################################....`)
  }
 }
 function turret(f){
  if(f<2){
   // Raised three-quarter bow mount. Move the bracket starboard so that
   // the barrel stays clear of the pilot's face in both views.
   const x=f?29:2
   if(f){
    art(x,0,'...###... ..#XXC#.. ..#kkk#.. ..#gsk#.. .#dgsdk#. #sknkkdk# #gXCCXdd# #dkkkkkk# .#dssdk#. ..####...')
   }else{
    art(x,21,'..####... .#sGGgd#. #skkkkdk# #gXCCXdd# #dkkkkkk# .#dgsdk#. ..#gsk#.. ..#kkk#.. ..#XXC#.. ...###...')
   }
  }else{
   art(26,14,`
     .######.......
     #sggggd#..###.
     #dkkkks###gsg#
     #gXCCCXdddsXg#
     #dkkkks###dsk#
     .#dssdk#..###.
     ..#kkk#.......
     ...#sg#.......
     ...#sd#.......
     ..#dgds#......
     ..######......`)
  }
 }
 for(let f=0;f<4;f++)for(let t=0;t<3;t++)for(let gun=0;gun<2;gun++){
  start(40,32,0)
  pool(f,t);seat(f,t)
  if(gun)turret(f)
  if(f===3){
   for(let y=0;y<32;y++)a.subarray(y*40,y*40+40).reverse()
   // Keep highlights on the left face of the metal, whichever way the
   // bow points. The amber cord and little wake accents swap ends.
   r(8,24,4,1,118);r(33,24,2,1,117);r(2,25,3,1,117)
   r(29,4,1,2,116)
  }
  ;(gun?armed:hull).push(a)
 }
 replace('kkSkiff',Buffer.concat(hull))
 emit('kkArmedSkiff',Buffer.concat(armed))
})()
