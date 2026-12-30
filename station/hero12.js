// Shared civilian and suit model sheet. Face numbers have private palette
// meanings in every stamp, so local material symbols cannot change the skin
// during a pickup. The profile is 16 px, with one pixel between rim and eye.
;(()=>{
 const faceInk={0:1,1:97,2:98,3:99,4:100,5:79,6:78,7:77,8:75,9:119}
 const front=`
 .....000000.....
 ...00333222000..
 ..0343322222110.
 .03332211122110.
 .03221766672110.
 .02276555556710.
 .10000011000001.
 0709555009555070
 06055!5665!55060
 07065!5775!56070
 .00188866888100.
 ..076211112670..
 ...0117667110...
 ....01111110....
 .....000000.....`
 const side=`
 .....000000.....
 ...00333222000..
 ..0343322222110.
 .03332222112220.
 .03222221766710.
 .0222221755560..
 .02221000000000.
 .01117070955550.
 .0117678055!560.
 .0117877855!5760
 ..0112777111170.
 ...01177666110..
 ....007111110...
 ......011110....
 .......0000.....`
 const back=`
 .....000000.....
 ...0033322200...
 ..034332222210..
 .0333222222210..
 .03222222222110.
 .02222222221110.
 .02122222211110.
 0711122211111170
 0611111111111160
 0711111111111170
 .00111111111100.
 ...0111001110...
 ....07788770....
 .....000000.....`
 faceInk['!']=112
 const outward=`
 .....000000.....
 ...00333222000..
 ..0343322222110.
 .03332222111220.
 .03222217666710.
 .02222176555570.
 .02110000001000.
 0177709555509550
 01767055!5655!50
 01187065!5775!70
 .01177188668870.
 ..011767111110..
 ...0011766710...
 .....0111110....
 ......00000.....`
 const away=`
 .....000000.....
 ...0033322200...
 ..034332222210..
 .03332222222110.
 .03222222222110.
 .02222222111110.
 .02222221111000.
 .02111111178050.
 .01111111767660.
 .0111111178770..
 ..01111111710...
 ...011111110....
 ....0077760.....
 ......0000......`
 const masks=[front,back,side,side,outward,outward,away,away]
 const rows=art=>art.trim().split(/\s+/)
 function face(f,x,y,blink=false,frown=false){
   const lines=rows(masks[f])
   if(blink&&f===0){
     lines[8]='0605555665555060';lines[9]='0706!!5775!!6070'
   }
   if(blink&&f>=2){
     lines[8]='.01176780555560.';lines[9]='.011787785!!5760'
   }
   if(frown&&f===0)lines[5]='.02281255521810.'
   if(frown&&f>=2)lines[5]='.0222221712260..'
   const west=f>=2&&!!(f&1)
   // Replace the glint after reflection. The light comes from screen left.
   if(west){
     lines[2]='..0122222334310.'
     lines[3]=f===7?'.01222222222310.':'.01222222111220.'
     if(f===3)lines[7]='.01117070555950.'
     if(f===5)lines[7]='0177705559509590'
   }
   for(const row of lines)if(row.length!==16)throw Error('operator head width '+row)
   for(const row of lines)for(const c of row)if(c!=='.'&&!(c in faceInk))throw Error('face key '+c)
   stamp(x,y,lines.join(' '),faceInk,west)
 }
 // Folds and plates are different materials. Keep the broad directional
 // lights and compact hands readable in both outfits.
 const uniform={'#':1,h:85,g:84,b:83,m:82,d:81,k:113,j:97,s:76,p:78,q:79,
                 T:84,O:83,o:82,r:81,t:80,Z:97,z:98,l:100}
 const suit={...uniform,h:118,g:117,b:116,m:115,d:114,k:113,j:112,
             s:114,p:115,q:117,T:62,O:61,o:60,r:74,t:113,Z:113,z:115,l:116}
 const breast=[
 `..########..
  .#hggkkggh#.
  .#bbgkkgbb#.
  #mbbbkmbbbm#
  #mmbbkmhhmm#
  .#mmmkmmmm#.
  .#mmdkdmmm#.
  .#kkkggkkk#.
  ..########..`,
 `..########..
  .#gbkttkbg#.
  .#boOOOOob#.
  #moOoTTOoom#
  #doOoOOorod#
  .#rrooorrr#.
  .#kkkmmkkk#.
  .#ddmggmdd#.
  ..########..`]
 const spine=[
 `..########..
  .#hgggbbgg#.
  .#bbbbbbbb#.
  #bbmmmmmmmb#
  #mbbbbbbbmm#
  .#mmmmmmmd#.
  .#mmdmmmmd#.
  .#kkkkkkkk#.
  ..########..`,
 `..########..
  .#ggggbbbg#.
  .#mbddddbm#.
  #dbmkgmkbmd#
  #dbmkmmkbmd#
  .#bdkkkkdm#.
  .#roooooro#.
  .#dkddddkd#.
  ..########..`]
 const torso=[
 `..######..
  .#bgggbm#.
  #bgbbbbm#.
  #bmmbbbbm#
  #mmmmmbmm#
  #mdmmmmmd#
  .#dmmmdm#.
  .#kkkkkk#.
  ..######..`,
 `..######..
  .#bgggbo#.
  #bggbboOo#
  #mkbmoOOo#
  #dkdooOor#
  #ddkrror#.
  .#kdddk#..
  .#kmmkd#..
  ..#####...`]
 // Viewed along the middle of the walking lane. Solid shoe tips on the
 // near contact, foreshortened shoe and heel on the lifted leg.
 const legs=[
 `.##### .##ok# .#rkd# .#kkd# #zzZZ# #lzzZ# .#####`,
 `.#ook# .#ork# .#rkd# #zzzZ# #llzZ# #ZZZZ# ######`,
 `.#okk# .#rkk# .#ZZZ# .#zZZ# ..###. ...... ......`,
 `.#ook# .#rkk# #zzzz# #llzz# #ZZZZ# .####. ......`,
 `.#rkk# .#ZZZ# .#lzZ# ..###. ...... ...... ......`]
 const sleeves=[
 `..##. .#gb# #gbm# #bmd# #mdk# #ppp# #pss# .###.`,
 `..##. .#bg# #mbm# #mmk# #dpk# #ssk# .###.`,
 `.###. #ggb# #gbm# #mdk# #qpp# #pps# .#s#. ..#..`,
 `.###. #gbb# #bmm# #mdk# #dsk# .##..`,
 `..###. .#gbb# #bmdk# #pqqp# #ppss# .####.`]
 // Facing right. Rows 21 through 26 belong to the lower body. The forward
 // boot takes the load, passes under the belt and lifts into the rear arc.
 const boots=[
 `.....#rrkk#.....
  .....#orkdk#....
  .....#rkkdk#....
  .....#zzZZZ##...
  .....#zlzzzzZ#..
  .....#########..`,
 `....#dkkkkk#....
  ...#drkk#ook#...
  ..#dkk##.#rok##.
  .#zzZ#...#zzzZZ#
  #zzZ#....#llzzZ#
  .###.....#######`,
 `.....#ddkk#.....
  ....#kkrook#....
  ....#zZ#ork#....
  .....###zzZ#....
  .......#zlzzZ#..
  .......#######..`,
 `....#dkkkkk#....
  ...#ookk#ddk#...
  ..#rok##.#dkk##.
  .#zzz#...#ZZZZZ#
  #llz#....#zzzZZ#
  .###.....#######`,
 `.....#ddkk#.....
  ....#dkkrok#....
  .....#dk#ZzZ#...
  .....#ZZ####....
  .....#zzzzzZ#...
  .....#######....`,
 `...#ddkkkkk#....
  .##dkk###ook#...
  #zzZ##...#rok###
  #zZ#.....#zzzzZ#
  .##......#llzzZ#
  .........#######`,
 `.....#ddkkkk#...
  ....#rorkkZZ#...
  ....#ZZZ####....
  .....#zlzZ#.....
  .....#####......
  ................`,
 `...#ookkkkk#....
  .##rok###ddk#...
  #zzZ##...#dkk###
  #lz#.....#zZZZZ#
  .##......#zzzZZ#
  .........#######`,
 `.....#ddkkkk#...
  ....#ddkroZZ#...
  ....#zzz####....
  .....#zzzZ#.....
  .....#####......
  ................`]
 const arms=[
  `..###. .#ggb# #gbbm# #bbmd# #bmdk# #pppk# #pssk# .###..`,
  `...###. ..#ggb# .#gbbm# #mbbmd# #pmmk#. #pps#.. #ss#... .##....`,
  `..###. .#ggb# #gbbm# #bbmd# #bmdk# #pppk# #pssk# .###..`,
  `.###..... #ggb#.... #gbbm###. #bbmmkpp# .#bbmpps# ..#dmss#.
    ...####..`,
  `..###. .#ggb# #gbbm# #bbmd# .#bmd# .#ppp# .#pss# ..###.`,
  `.....###. ..###ggb# .#bggbbm# #pbbmmd#. #ppmd##.. #ss##.... .##......`,
  `..###.. .#ggb#. #gbbmm# #bbmmd# #bmdp#. #pps#.. .###...`,
  `.###...... #ggb#..##. #gbbm##pp# #bbbm#qpp# .#bmmppss# ..#dmss##. ...####...`,
  `..###.... .#ggb#... #gbbmm#.. #bbmmd##. .#bmdppp# ..#mmpps# ...#####.`]
 function paint(x,y,art,m,flip=false){
   let lines=rows(art),left=flip?20-x-lines[0].length:x
   for(let [j,line] of lines.entries()){
     if(line.length!==lines[0].length)throw Error('operator row '+line)
     for(let [i,v] of [...line].entries())if(v!=='.'){
        let u=left+(flip?line.length-i-1:i)
        if(m[v]===undefined||u<0||u>=20||y+j>=28)throw Error('operator pixel '+[u,y+j,v,line])
        p(u,y+j,m[v])
     }
   }
 }
 function walk(e,f,k,blink=false){
   const m=e?suit:uniform,profile=f>=2,mirror=f===3
   const t=k?1+((k-1)&3):0,lead=t===1||t===3,run=k>4,dy=lead?0:1
   start(20,28,0)
   if(!profile){
     for(let i=0;i<2;i++){
       const forward=(t===1)===(i===1)
       const pos=lead?(forward?1:2)+(run?2:0):0
       paint(3-(run&&lead?1:0),20,legs[pos],m,!!i)
     }
     paint(4,14+dy,(f?spine:breast)[e],m)
     for(let i=0;i<2;i++){
       const ahead=(t===1)===(i===0),id=lead?(ahead?2:1)+(run?2:0):0
       paint((run&&lead?1:2)+(t===4&&i?1:0),15+dy-(lead&&ahead?1:0),sleeves[id],m,!!i)
     }
   }else{
     const draw=(x,y,s)=>paint(x,y,s,m,mirror)
     draw(2,21,boots[k])
     if(t===1)draw(12,16,run?'..###. .#pps# #mmps# #dm##. .##...':'..###. .#pss# #dmps# .#m##. ..#...')
     if(t===3)draw(2,17,'...### .##md# #psd#. .###..')
     draw(5+Number(run),14+dy,torso[e])
     draw([6,3,5,7,6,1,4,8,6][k],15+dy-(run?1:0),arms[k])
   }
   face(f,2+(run&&profile?(mirror?-1:1):0),1+dy,blink)
   return a
 }
 function charge(e,f,k){
  const m=e?suit:uniform,mirror=f===3
  start(20,28,0)
  const draw=(x,y,s)=>paint(x,y,s,m,mirror)
  if(f<2){
    draw(2,21,k?
     '.##############. #oor#kkkkkk#roo# #rkk#..##..#kkr# #zzz#......#zzz# #lzz#......#zzl# ####........####':
     '..############.. .#ookkkkkkkkoo#. .#rkk#....#kkr#. .#zzZ#....#Zzz#. #lzzZ#....#Zzzl# #####......#####')
    draw(4,15+k,(f?spine:breast)[e])
    for(let j=0;j<2;j++)paint(2-k,16+k,sleeves[k?4:2],m,!!j)
  }else{
    draw(1,21,k?'.......#######... ....##ookk#oo#... ...#rrr###.#ro#.. ..#kz##....#kz#.. .#lz#......#zzz#. ####.......#####.':'....#########.... ....#orkk#ooo#... ...#rk###.#ro#... ...#zZ#...#zz#... ..#lzz#...#zlz#.. ..####....#####..')
    draw(6,15+k,torso[e])
    draw(2-k,16+k,arms[5])
    draw(13,18+k,'..#### .#qpp# #mmps# .####.')
  }
  face(f,2+(f>=2?(mirror?-1:1)*(1+k):0),3+k*2,false,!!k)
  return a
 }
 // Three-quarter stances use dedicated footprints, torso turns and facial
 // planes. Only the left-facing halves reflect. Elbows remain independent
 // of the short leg so the leading boot is never hidden by the near hand.
 const quarterBoots=[
 `.....##kkkk#....
  ....#dkkrkdk#...
  ....#rk#rkdk#...
  ....#dk##zzZZ#..
  ....#zZ##zzzZZ#.
  ....#llzzZ####..
  ....#######.....`,
 `.....#drrkk#....
  ....#dkkkrok#...
  ...#dk#.#rrk#...
  ..#zz#..#kkk##..
  ..#zZ#..#zzzzZ#.
  ...##...#llzzZ#.
  ........#######.`,
 `.....#dkkk#.....
  .....#kkork#....
  ....#zZ#rok#....
  ....#zZ#kkk#....
  .....###zzZ##...
  .......#zlzzZ#..
  .......#######..`,
 `.....#rrkkk#....
  .....#orkkdk#...
  .....#rk#ZZZ##..
  ....#dd#..####..
  ....#zzz###.....
  ....#llzzzZ#....
  ....#######.....`,
 `.....#ddkkk#....
  .....#kkrok#....
  .....#ZZ#rk#....
  .....##ZZ##.....
  ....#zzzz##.....
  ....#zlzzZ#.....
  ....#######.....`,
 `.....#drkkk#....
  ..###dkk#ro#....
  .#zzdk#.#rk#....
  .#zZ##..#kkk###.
  ..##....#zzzllZ#
  ........#ZZZZZZ#
  .........######.`,
 `.....#drkkk#....
  ....#okk#zz##...
  ....#rzZ#zzZ#...
  ....#zzzl###....
  .....#####......
  ................
  ................`,
 `.....#rkkk#.....
  ....#ork#dk#....
  ....#rk#.#ZZ##..
  ....#dk#.#####..
  .....#zzzz##....
  .....#llzzzZ#...
  ......#######...`,
 `.....#dkkk#.....
  .....#krrok#....
  .....#zZ###.....
  .....#zlzzZ#....
  .....#######....
  ................
  ................`]
 const awayBoots=[
 `.....##kkkk#....
  .....#kk#dk#....
  ....#ok##dk#....
  ....#rk##zzz#...
  ...#zzZ##zzZ#...
  ...#llz#.####...
  ...#####........`,
 `.....#rkk#d#....
  ....#ork##dk#...
  ...#dk#..#ZZ#...
  ..#zzz#..#zz#...
  ..#lzz#..####...
  ..#ZZZ#.........
  ..#####.........`,
 `.....#rkkk#.....
  ....#ork#dk#....
  ....#kk##dk#....
  ...#zzZ##ZZ##...
  ...#zzZ#.####...
  ...#lzz#........
  ...#####........`,
 `.....#dkkok#....
  .....#dkkork#...
  .....#dk##zzz#..
  ....#kk#..###...
  ...#zzz#........
  ..#lzzZ#........
  ..######........`,
 `.....#dkkk#.....
  .....#dkrok#....
  ....#zz#rrk#....
  ....####kkk#....
  .......#zzz#....
  ......#zzZZ#....
  ......######....`,
 `....#orkkk##....
  ...#rok##dk#....
  ..#zz#..#ZZ##...
  .#lzz#..#####...
  .#ZZZ#..........
  .####...........
  ................`,
 `....#rkkk##.....
  ....#ork#dk#....
  ....#zz##ZZ##...
  ....#ZZZ#####...
  ....#####.......
  ................
  ................`,
 `.....#dkkok#....
  .....#kkkrok#...
  ....#kk##zZZ#...
  ...#zZZ#..##....
  ..#lzz#.........
  ..#ZZZ#.........
  ..####..........`,
 `.....#dkkok#....
  .....#dkkok#....
  .....#ZZ#rk#....
  .....####zzZ#...
  ........####....
  ................
  ................`]
 function diagonal(e,f,k){
   start(20,28,0)
   const m=e?suit:uniform,rev=f>=2,mirror=!!(f&1)
   const draw=(x,y,s)=>paint(x,y,s,m,mirror)
   const t=k?1+(k-1)%4:0,lead=t===1||t===3,run=k>4,dy=lead?0:1
   const frontArm=rev?t===1:t===3,backArm=rev?t===3:t===1
   draw(2,20,(rev?awayBoots:quarterBoots)[k])
   if(backArm)draw(13,15+dy,run?'..###. .#ppp# #bpqs# #mpss# #dk##. .##...':'.###. #bbm# #bmd# #ppp# #pss# .###.')
   else draw(12,16+dy,'..##. .#bm# #bmd# #msk# .#ps# ..##.')
   draw(4,14+dy,(rev?spine:breast)[e])
   let pose=frontArm?run?7:3:backArm?run?5:1:k
   draw([4,2,3,5,4,1,3,6,4][pose],15+dy-(run?1:0),arms[pose])
   face(4+f,2+(run?(mirror?-1:1):0),1+dy)
   return a
 }
 function sheets(){
  let out={}
  for(const e of [0,1]){
   const all=[],shut=[],brace=[],angled=[]
   for(let f=0;f<4;f++){
     for(let k=0;k<9;k++)all.push(walk(e,f,k))
     for(let k=0;k<9;k++)angled.push(diagonal(e,f,k))
     shut.push(walk(e,f,0,true))
     for(let k=0;k<2;k++)brace.push(charge(e,f,k))
   }
   out[e?'hevSteps':'stepsArt']=Buffer.concat(all)
   out[e?'diagonalSuit':'diagonalCoat']=Buffer.concat(angled)
   out[e?'hevBlink':'stepsBlink']=Buffer.concat(shut)
   out[e?'hevWindup':'windup']=Buffer.concat(brace)
  }
  return out
 }
 return {front,side,back,garb12:{face,faceInk,sheets}}
})()
