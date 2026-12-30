// East workshop cast. Soles at y=26. Most motion comes from a change
// in weight, lifted eyebrows, elbow position and independent hand keys.
;(()=>{
 const base={'#':1,H:41,h:40,k:113,n:114,g:115,G:116,w:118,W:119,Y:62,u:64,
   t:97,T:14,R:58,d:14,s:44,f:45,F:46,B:81,j:82,J:83,a:43,b:72,c:67,
   v:89,V:90,L:91,P:93,i:49,I:51,y:69,p:68,m:66,o:74,e:106}
 const actors=[
 {name:'Alyx',ink:base,
 front:`
 .....######.....
 ...##HHHHhR##...
 ..#HHuHHHhHhh#..
 ..#uHHhtttttth#.
 .#HttTTTTTTTtt#.
 .#ttTtssssssst#.
 .#htsfffFFfffs#.
 .#ssfdfffffdfs#.
 .#ss#ffffff#ss#.
 .#ss#ffffff#ss#.
 ..#YfsffffffsY#.
 ...#sfffffff#...
 ....#ssssss#....
 .....######.....`,
 side:`
 ......######......
 ....##HHhHHH##....
 ...#HHuuHHHhht#...
 ..#HuHHHHhhttTT#..
 ..#HHHHhhttTTtt#..
 .#hHHhhhttTtsfs#..
 .#hhhhhhttdsfFF#..
 .#hhtttthfsffdff#.
 ..#htthfsfsff#ff#.
 ..#hhhhsssfff#ff#.
 .#hHhhhdYffffffs#.
 .#hhhhtdsfffffs#..
 ..#h##wdssssss#...
 ..##.#ww######....`,
 back:`
 .....######.....
 ...##HHHHhH##...
 ..#HHuHHhHHhh#..
 ..#uHHHHhhHHHh#.
 .#HHHHhhHHHhht#.
 .#tHHhhhhhHhtt#.
 .#tthhHHHhhttH#.
 .#shttthhttthd#.
 .#sshhHHHhhhsf#.
 ..#shHHHhhHhs#..
 ..#YhHhHHhhhY#..
 ...#hhhHhhh##...
 ....##hhhh#h#...
 .....##hh###....`,
 vest:'#WssssW# #wGddGw# #bgwYgb# #abWgWa# #abbgba# #bbbbbb# #kkkcPk# #jjjBjj#',
 spine:'#gwwwwg# #WggggW# #gwwwwg# #agggga# #aaaaaa# #bbbbbb# #kkkkck# #jjjjBj#',
 coat:'#gWWgwg# #gwwwgb# #cabbaa# #aaabba# #baabba# #bbbbbk# #kkkcoo# #jjjBBj#',
 arm:['c','a','b','G','k','n'], legs:['J','j','B','b']},
 {name:'Eli',ink:{...base,d:97,s:14,f:75,F:44,p:67,m:65,y:69},
 front:`
 .....######.....
 ...##PPwwwG##...
 ..#wWPPPPPLLG#..
 .#wPLVfFFFFfVG#.
 .#PLsFFFFFFFsL#.
 .#LVfFFFFFFFFV#.
 .#LfLLLFFFFLLL#.
 #sVfFFFFFFFFffV#
 #fsf#ffFFff#fsf#
 #ssf#fFffFf#fss#
 .##ffsfFFfsff##.
 ..#sVLLwwLLVs#..
 ...#GVsddsVG#...
 ....#GLwwLG#....
 .....######.....`,
 side:`
 ......######......
 ....##PPwwwG##....
 ...#wWPPPPPLLG#...
 ..#wPPPPPLVfFFs#..
 ..#PPPPPLVFFFFf#..
 .#PLLLLLVFFFFFf#..
 .#LLLLLVffLLVVV#..
 .#VGVVVVfsfffff#..
 .#VGVVsffVff#ff#..
 ..#VGVsdfVff#ff#..
 ..#VVVsffVsfssf#..
 ...#GVsffVLLGLV#..
 ....##sssfVfdd#...
 ......#ssVGLwL#...
 .......#######....`,
 back:`
 .....######.....
 ...##PPwwwG##...
 ..#wWPPPPPPLG#..
 .#wPPPPPPPPPLG#.
 .#PPPPPPPPPLLL#.
 .#PLPLLLLLLLLL#.
 .#LLLLLLLLLGGV#.
 #sVLLLLLLLGGGVs#
 #fVGGGGGGGGGGVf#
 #sdVGGGGGGGGVds#
 .##sVVGGGGVVs##.
 ...#ffssssff#...
 ....#ssssss#....
 .....######.....`,
 vest:'#pViIVp# #yLvIvL# #ppWwpp# #mLiimp# #ppiipp# #mmiimm# #kknckk# #ccVVcc#',
 spine:'#mppppm# #yyyypp# #pppppp# #mppppm# #pppppp# #mppppm# #kkkkkk# #ccVVcc#',
 coat:'#mpyppm# #ppyppm# #pyypmp# #pmmpmp# #pppmmm# #mmmpmm# #kkoock# #cVVVcc#',
 arm:['P','L','V','c','f','s'],legs:['L','c','u','o']},
 {name:'Moss',ink:{...base,d:74,s:77,f:78,F:79,p:76,m:75},
 front:`
 .....######.....
 ...##ootttt##...
 ..#otppmoootH#..
 .#otpmmoHHmoHH#.
 .#tmmooHsffoHH#.
 .#mooHsfFFFFfH#.
 .#oHsfFFFFFFFf#.
 .#HfddfFFFFddf#.
 .#sf#ffFFFF#fs#.
 .#sf#ffFFFF#fs#.
 ..#sffffFFffs#..
 ..#HfsffffsfH#..
 ...##sffffs##...
 .....######.....`,
 side:`
 ......######......
 ....##ttttto##....
 ...#otppmmmotH#...
 ..#otmmmoHsmmo#...
 .#otmooHHsfFFfo#..
 #ooHoHHHsfFFFFf#..
 #moHHHHofFFFFFf#..
 #ooHHHofsfFFddf#..
 .#HHHofssfFF#ff#..
 ..#HHHfsdfFF#ff#..
 ...#HHoosfffffs#..
 ....#HHoofffffs#..
 .....##Hssfsss#...
 .......#######....`,
 back:`
 .....######.....
 ...##ootttt##...
 ..#otppmmootH#..
 .#otmmoooootHH#.
 .#mooooHoHHHHH#.
 .#ooH##HH##HHH#.
 .#oH#ppmmmH#HH#.
 .#HH#moooHH#HH#.
 .#sH#otmmoH#Hs#.
 .#sH#HHooHH#Hs#.
 ..#HH######HH#..
 ...#HHHHHHHH#...
 ....#ssssss#....
 .....######.....`,
 vest:'#LPPPPP# #wPPPPw# #WWWWPw# #wPPPPw# .#PPPL#. .#PPPL#. #PPPPPL# #VVVVVV#',
 spine:'#LPwwwP# #wPPPPw# #WWWWPw# #wPPPPw# .#PPPL#. .#PPPL#. #PPPPPL# #VVVVVV#',
 coat:'#LPwwPw# #PPPPPW# #PPWWWW# #LPPPPw# .#LPPP#. .#LPPP#. #LPPPPL# #VVVVVV#',
 arm:['W','P','L','s','f','s'],legs:['c','V','u','t']}
 ]
 const feet=[
 ['...#bbb#..','...#abb#..','...#bbb#..','...#bbc#..','...#kdddk#','...#######'],
 ['..#bbbbb#.....','..#cccbab#....','.#ccc##bbb#...','#ccc#..#bbbk#.', '#dk#...#kdddk#','.##....#######'],
 ['..#bbbbb#..','..#abbcc#..','..#bbbcc#..','..#bbc#kk#.','..#kdddk#..','..#######..'],
 ['..#bbbbb#.....','..#abbccc#....','.#bbb##ccc#...','#bbb#..#ccck#.', '#dk#...#kdddk#','.##....#######']
 ]
 // Eli's left below-knee prosthesis. Keep the same leg in all views,
 // including the planted tip and the high toe on the passing frame.
 const spring=[
  '...#ccc#.. ...#ccc#.. ...#gk##.. ...#G#c#.. ...#n#ddk# ...#######',
  '..#bbbbb#..... ..#cccbab#.... .#ccc##nGn#... #ccc#..##g#... #dk#....#n###. .##.....#####.',
  '..#bbbbb#.. ..#abbcc#.. ..#bbbkk#.. ..#bbckg#.. ..#kdddk#.. ..#######..',
  '..#bbbbb#..... ..#bbbccc#.... .#gkk##ccc#... .#g#...#ccck#. #nk#...#kdddk# .##....#######'
 ]
 const sleeves=[
  '....###... ...#122#.. ...#223#.. ...#223#.. ...#334#.. ...#45#... ...#56#... ....##....',
  '.....###.. .....#12#. .....#223# ......#23# .......#4# .......#56# ........##.',
  '....###... ....#12#.. ....#22#.. ....#23#.. ....#34#.. .....#56#. ......##..',
  '....###.... ...#122#... ..#223#.... .#223#..... #443#...... #56#....... .##........'
 ]
 for(const [id,actor] of actors.entries()){
  const frames=[],eli=id===1,alyx=id===0
  const ink={...actor.ink}
  actor.arm.forEach((k,i)=>ink[i+1]=ink[k])
  ink.o=eli?89:alyx?90:98
  const denim={...ink,a:ink[actor.legs[0]],b:ink[actor.legs[1]],c:ink[actor.legs[2]],d:ink[actor.legs[3]]}
  for(let f=0;f<18;f++){
   start(28,28,0)
   const side=f>=6, flip=f>=6&&f<12,t=f%6,rest=t>=4?0:t,wide=rest%2
   const y=side?(wide?0:1):f===4&&id!==2?0:1
   const top=y+13,raised=side&&t===5,lean=raised?(eli?2:1):0
   const patch=(x,y,s,m=ink)=>stamp(x,y,s,m)
   if(!side){
    const rear=f===5
    const leg=eli?`
    #bbb##cc#. #abb##cc#. #bbb##gk#. #bbc#.#G#.
    #ddk#.#n## #####.####`:`
    .#bbbbbb#. .#ab##ba#. .#bb##bb#. .#bc##cb#. #ddk##kdd# ##########`
    stamp(9,21,leg,denim,rear)
    patch(10,top,rear?actor.spine:actor.vest)
    for(let i=0;i<2;i++){
     if(f===3&&(i||id===2))continue
     stamp(i?17:7,top+1,`
      ..## .#12 #123 #223 #23# #44# #56# .##.`,ink,!!i)
    }
    patch(6,y,rear?actor.back:actor.front)
    if(f===1||f===4){
     for(let i of [10,17]){
      r(i,y+8,1,2,ink.f)
      patch(i-1,y+(f===4?8:9),f===4&&id!==2?'.#. #.#': 'dd')
     }
    }
    if(f===2||f===4){
     if(eli)patch(12,y+12,f===2?'V##V .ee.':'VwwV')
     else if(f===2)patch(13,y+11,'hh')
     else if(alyx)patch(12,y+10,'#ww# .ee.')
     else {patch(12,y+11,'.dd.');patch(10,y+7,'.d....d.')}
    }
    if(f===3){
     if(alyx)patch(17,11,'.....##. ....#56# ....#45# ....#44# .###123# #12222#. #2233#.. .####...')
     else if(eli)patch(17,15,'.###..... #12#..##. #122##55# #2223456# .#3334##. ..####...')
     else patch(7,15,'..##......##.. .#12#....#21#. #123#.##.#321# #123##55##321# #122455664221# .#2234654322#. ..##########..')
    }
    if(f===4&&id===2)patch(8,17,'.##.....###. #12##.#5512# #1222#12222# #3355422333# .##########.')
   }else{
    const step=raised&&alyx?1:rest
    let boot=feet[step].join(' ')
    if(eli)boot=(step===0&&!flip)?feet[0].join(' '):spring[flip&&step===1?3:flip&&step===3?1:step]
    patch(step%2?7:9,21,boot,denim)
    if(eli&&step===0&&!flip)patch(16,23,'#g# #n# #k# ###')
    if(eli&&raised)p(17,22,1)
    if(id===2&&rest===3)p(17,18,1)
    if(wide&&!raised){
     if(rest===3)patch(17,top+2,'###.. #23#. #445# .#56# ..##.')
     else patch(7,top+3,'.#### #333# #54## .##..')
    }
    patch(10+Math.min(lean,1),top,actor.coat)
    if(!raised&&t!==4)patch(7,top+1,sleeves[rest])
    if(alyx&&!flip&&!raised&&t!==4)patch(11,top+2,rest===1?'.Gg':'Gg')
    patch(5+lean,y,actor.side)
    if(t===4){
      patch(18,y+(eli?12:11),'hh')
      patch(11,top+1,alyx?'.##...... #12#..... #22#..##. #223##55# .#224456# ..######.':
           eli?'.##...... #12#..... #22#.##.. #23##55#. .#23456#. ..#####..':
           '.##...... #12#.##.. #22##55#. #223455#. .#223##.. ..###....')
    }
    if(raised){
     if(alyx)patch(11,top+1,'.###........... #122######..##. #122222233##56# .#333333444555# ..#########6##. ...........#...')
     else if(eli)patch(12,top+1,'.##....... #12#...... #122#..... .#223####. ..#34556k# ...###ng#. ......#g#. ......#g#. ......#g#. ......#g#. .....#kn#. .....####.')
     else {patch(11,top+2,'.###..##.. #122##55#. #1222325#. #2233322#. .#222233#. ..######..');patch(18,y+8,'ff. dd.')}
    }
    if(flip)for(let j=0;j<28;j++)a.subarray(j*28,j*28+28).reverse()
   }
   frames.push(a)
  }
  emit('kk'+actor.name+'11',Buffer.concat(frames))
 }
})()

// Dialogue cameos. The face line sits at the same height as rescuePortrait.
// Separate brows, eyelids and mouths permit a held reaction between lines.
;(()=>{
 for(let eli of [true,false]){
  const ink={'#':112,h:97,H:98,b:99,a:100,c:101,t:102,u:103,
   k:113,K:114,j:50,n:115,G:117,W:119,w:118,
   L:91,l:90,v:89,V:88,Z:93,P:94,
   s:eli?73:76,d:eli?14:77,f:eli?75:78,F:eli?44:79,
   e:106,m:108,q:72,Q:67,y:69,Y:77}
  const block=(x,y,W,H,c)=>r(x,y,W,H,ink[c])

  const spans=(y,rows,k)=>rows.forEach(([x,X],j)=>{if(X>=x)block(x,y+j,X-x+1,1,k)})
  const fill=(y,rows,o,i)=>{
   spans(y,rows,o)
   spans(y+1,rows.slice(1,-1).map(([x,X])=>[x+1,X-1]),i)
  }
  const draw=(x,y,s)=>stamp(x,y,s,ink)
  const pic=[]
  for(let f=0;f<3;f++){
   start(44,44,49)
   if(eli){
    // Canvas vest, charcoal shirt, uneven collar and rolled sleeve.
    fill(30,[[10,34],[9,35],[8,36],[7,36],[6,37],[4,39],[3,40],[2,41],[1,42],[1,43],[0,43],[0,43],[0,43],[0,43],[-1,44]],'#','l')
    spans(35,[[5,35],[4,36],[3,36],[2,37],[2,37],[1,38],[1,38],[1,39],[0,40]],'Z')
    spans(33,[[9,35],[8,35],[8,36],[7,36],[7,37],[6,37],[6,38],[6,38],[5,38],[5,39],[5,39]],'q')
    spans(34,[[10,33],[10,34],[9,34],[9,35],[8,36],[8,36],[7,37],[7,37],[7,37],[7,38]],'Q')
    draw(10,34,`
     yyyyyqqssssssssssssssqqyy
     yyyyqQQssssssssssssssQqyy
     yyqqyyqsffffffffffffsqQqy
     qqyyyyqkssffffffffsskqyyq
     yyyQQQqjkkssssssskkjKqyyy
     yyQQQQqjjjkkkkkkkjjjkqQQy
     yQQqQQqjjjjjjjjjjjjjkqQQQ
     QQqQQQqjWjWjWWWjjWWjkqQQQ
     QqQyQQqjWWWjWjWjWjjjkqQQQ
     qQQyQQqjWjWjWWWjjWWjkqQQQ`)
   }else{
    // High knit collar. The shadow under the chin runs into a fold.
    fill(31,[[12,30],[11,31],[10,32],[10,32],[9,33],[8,34],[6,36],[4,38],[3,39],[2,40],[2,40],[1,41],[1,41],[0,42]],'#','L')
    spans(36,[[10,31],[8,32],[6,33],[5,35],[4,36],[3,37],[3,37],[2,37]],'P')
    spans(39,[[7,11],[6,13],[5,13],[4,13],[4,12]],'W')
    draw(10,33,`
      .lLLLLLLLLLLLLLLLLLLLL.
      .LlllvvvvvvvvvvvvvlllL.
      .PLLLllllllvvvvvvvllLP.
      .WPPPPPLLLLLLLLLLLLPPW.
      .WPPPPPZZZZZZZZZZZZPPW.
      ..WZLLLLLLLLLLLLLLLLP..
      ...WWPPPPZZZZZZZZPPW...
      .....WWPPPPPPPPPPW.....`)
    fill(7,[[6,11],[4,12],[3,12],[2,13],[2,13],[1,13],[1,13],[1,13],[1,13],[1,13],[1,13],[2,13],[2,12],[3,11],[4,10],[6,8]],'#','h')
    draw(2,9,'....HHH. ..HHbbHH .HbabHHh .HbbhHhh HbbhHHhH HbhHHhhH HhhHhhhH hhHHhhHh hHhhhHhh hHhhHhhh .hhHhhhh ..Hhhhhh')
   }
   const head=[[16,27],[13,30],[11,32],[10,33],[9,34],[8,35],[7,36],[6,36],[6,37],[5,37],[5,37],[5,38],[5,38],[5,38],[5,38],[5,38],[5,38],[6,38],[6,38],[6,38],[7,38],[8,38],[8,38],[8,37],[9,37],[10,37],[11,36],[12,35],[13,34],[14,33],[15,32],[17,31],[19,29],[21,27]]
   fill(1,head,'#','d')
   spans(6,[[18,30],[16,32],[15,33],[14,34],[14,35],[14,35],[13,36],[13,36],[13,36],[13,36],[13,37],[13,37],[13,37],[13,37],[13,37],[13,37],[13,37],[13,37],[13,36],[14,36],[14,35],[14,35],[15,34],[16,33],[17,32],[18,31],[20,29],[22,27]],'f')
   spans(9,[[22,32],[20,33],[19,34],[18,34],[18,34],[18,34],[20,34],[21,33],[22,32]],'F')
   spans(2,head.slice(1,18).map(([x,X])=>[x+1,X-1]),eli?'l':'h')
   if(eli){
    spans(2,[[17,27],[14,30],[12,32],[11,33],[10,34],[9,35],[8,35],[7,34],[7,34],[6,33],[6,32],[6,14],[6,13],[6,12],[6,12],[6,12],[6,11],[7,11]],'L')
    spans(2,[[18,25],[15,28],[13,29],[11,32],[10,32],[9,31],[9,20],[8,17],[8,15],[7,13],[7,12],[7,11],[7,10]],'Z')
    draw(10,3,'.......WWWWW ....WWWPPPPP ..WPPPPZPZZZ .WPPZPZZZZZP WPZZZZZZZPZZ ZZPZZZZZZZZZ')
    spans(6,[[24,29],[21,32],[18,34],[16,35],[15,36],[15,36],[14,36],[14,36],[13,36],[13,36],[13,37],[13,37],[13,37],[13,37]],'d')
    spans(7,[[24,29],[21,32],[19,33],[17,34],[16,35],[15,35],[15,35],[14,36],[14,36],[14,36],[13,37],[13,37],[13,37]],'f')
    spans(8,[[24,29],[21,31],[20,32],[19,33],[18,33],[18,33],[21,32]],'F')
    draw(9,12,'ZLLlv. LLLlv. LLllv. Lllv.. llv... lv....')
    draw(10,21,`
    vllv......................v
    vlllv....................lv
    .vllv....................lv
    .vlLLv..................vl.
    ..vLLlv....vllvvllv....vlL.
    ..vlLLlv.vlLZZLLZZLlv.vlLl.
    ...vlLLllLLZZZLLLZZLLllLl..
    ....vlLLLlvssssssssvlLLl...
    .....vlLLlvssssssssvlLl....
    ......vlLLlvfddddfvlLl.....
    .......vlLLLlLLLLLLLl......
    ........vllLLLZZLLLl.......
    ..........vllLZZLll........
    ............vvvvv..........`)
   }else{
    // Off-centre parting with only two clusters of lit strands.
    spans(2,[[17,27],[14,30],[12,32],[11,33],[10,34],[9,35],[8,35],[7,34],[7,32],[6,27],[6,25],[6,18],[6,16],[6,15],[6,14],[6,13],[6,12]],'H')
    spans(3,[[17,26],[14,24],[12,23],[11,22],[10,20],[9,18],[9,16],[8,15],[8,14],[7,12],[7,11]],'b')
    draw(9,3,'........aaaaaa .....aaacccaa ...aacccaaaa ..accaaa... .acaa..... aaa......')
    spans(8,[[25,26],[24,27],[22,28],[21,30],[19,32],[17,34],[15,35],[14,36],[13,36],[13,37],[13,37],[13,37]],'d')
    spans(9,[[25,26],[24,27],[23,28],[21,30],[19,32],[17,33],[15,35],[14,36],[14,36],[13,37],[13,37]],'f')
    draw(8,9,'...bbbabbbbbHHhh ........HHHhhh .......Hhhh.. .....HHhh... ...HHhh..... ..Hh........')
    draw(28,4,'HHbbb.. .HbbbbH ..HabbHH ...HbbHHH ....HbHHH .....HHHH ......HHH')
   }
   draw(5,17,`
   .####hh.
   #ddffhd.
   #ffdffd.
   #fsdsfd.
   #dsdfdd.
   .#dfffd.
   ..#ddd..
   ...##...`)
   if(eli){
    draw(15,f===1?13:14,'..vvv... .vLLLvvv vlLLLLLv ....vvlv')
    draw(29,14,'....vvv.. .vvvLLLv. vLLLLLLlv vlvv.....')
   }else{
    draw(15,15,'..hHHhh .h....hh H......')
    draw(29,f===1?14:15,'...hhHHh .hh....H h.......')
   }
   for(let x of [16,30]){
    if(f===2)draw(x,21,'h....h .hhhh. .dddd.')
    else draw(x,19,eli?'shhhhs .F#GF. .F##F. .F##F. ..dd.. .d....':
                      'hhhhh. .F#nF. .F##F. .F##F. .F##F. ..dd..')
   }
   draw(24,21,'.d... .dF.. ..dF. ...d. .ssd.')
   if(eli)draw(18,11,'..ffffffffffff. .fffFFFFFFFFfff')
   if(eli)draw(21,28,f===1?'hPPPPPh .hhhhh. ..fmm..':'h.....h .hhhhh.')
   else draw(21,27,f===1?'..eeee. .eFFFFe ..hhhe. ...mm..':'...eee.. .hhhhhh. ..mmm...')
   pic.push(a)
  }
  emit(eli?'kkEliPortrait11':'kkMossPortrait11',Buffer.concat(pic))
 }
})()
