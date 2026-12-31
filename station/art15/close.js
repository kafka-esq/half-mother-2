// Portrait casts. All coordinates refer to a 44px dialogue inset. The left-hand
// corner is (0,0), right-facing listener. A dot never overwrites prior ink.
// Shapes use inclusive row endpoints, or literal stamps for delicate clusters.
'use strict'
let canvas, palette
const common = {
  '#':1, '@':112, '%':40, 'i':113,'j':114,'k':115,'l':116,'o':117,'w':118,'W':119,
  '!':63, 'Y':62,'J':61,'O':60,'R':59,'B':58,'r':57,
  'I':80,'K':81,'N':82,'V':83,'A':84,'U':85,'G':86,'X':8,
  'u':107,'v':108,'p':109,'P':110,'m':97,'e':106,'c':125,'a':126,'b':127,
  'z':104,'q':105,'g':14,'y':75, 'h':76,'s':77,'f':78,'F':79,
  '0':1, '1':97,'2':98,'3':99,'4':100,'5':101,'6':102,'7':103,
}
function init(colors={}){
  palette={...common,...colors}
  canvas=Array.from({length:44},()=>Array(44).fill(0))
}
function mark(x,y,k){
  if(k==='.')return
  if(palette[k]===undefined)throw Error('unknown '+k)
  if(x<0 || x>=44 || y<0 || y>=44)throw Error('cursor '+x+' '+y)
  canvas[y][x]=palette[k]
}
function stamp(x,y,rows){
  rows.trim().split(/\s+/).forEach((line,j)=>{for(let i=0;i<line.length;i++)mark(x+i,y+j,line[i])})
}
function coat(y,k,rows) {
  for(const line of rows.trim().split(/\s+/)){
    if(line!=='.')for(const piece of line.split(',')){
      const [a,b=a]=piece.split('-').map(Number)
      for(let i=a;i<=b;i++)mark(i,y,k)
    }
    y++
  }
}
// Gordon, mostly quiet eyes. Armor's high collar cups the shadow under his jaw.
function gordon(t){
  init()
  coat(27,'#',`9-13,32-34 8-15,31-35 8-35 8-36 8-36 8-36 7-37 5-39 3-41 2-42 1-42 1-43 0-43 0-43 0-43 0-43 0-43`)
  coat(28,'i',`9-13,32-34 9-34 9-35 9-35 9-35 8-36 6-38 4-40 3-41 2-41 2-42 1-42 1-42 1-42 1-42 1-42`)
  stamp(1,30,`
  ........lkkj.
  ........lwjij.
  ........jolkjj
  .......#ijolkji
  .....##2#ijllooi
  ...##O342#ijjkkllkjjiiiii
  ..#O!Y5342#iijjjkkkllookkjji....ijj
  .#!YJOO3442#Iiiijjjjjkkkkjji...ijkj2#
  #!YJOO33O54#K##iiiiiijjjiii###ijjii3O#
  #JOO3333OJ5#NKI##########iiijiiiii#3OJ#
  JO333333O5#kNKI#3111R3333#iijjjii#23OO#
  O3333RR3O5#kNKi#3O343JOOO########2333RO#
  33RR22R35#klNKi#3443J!YJOOOOOOO443333R2#
  RR22#2R35#kjii##233OJYJJJJJJJOOOO3333RR2#
  `)
  // Scalp, ear and cheek.
  coat(1,'#',`19-29 15-33 11-35 9-37 8-38 7-39 6-39 5-40 5-40 4-39 4-37 4-37 4-38 4-38 4-38 5-38 5-39 5-39 5-39 4-39 4-39 4-38 4-38 5-38 6-38 7-37 9-37 11-36 13-35 14-34 16-33 18-32 20-31 22-29`)
  coat(2,'1',`19-29 15-32 11-34 10-36 9-37 8-38 7-38 6-39 6-39 5-38 5-36 5-36 5-37 5-37 5-37 6-37 6-38 6-38 6-38 5-38 5-38 5-37 5-37 6-37 7-37 9-36 11-36 13-35 14-34 15-33 17-32 19-31 21-29`)
  coat(8,'y',`26-33 22-34 19-35 16-35 15-36 14-36 13-36 13-37 13-37 13-37 12-37 12-37 12-37 12-37 12-37 13-37 14-37 15-36 16-36 17-35 18-34 20-32`)
  coat(9,'s',`26-32 21-33 19-34 16-35 16-35 15-36 14-36 14-36 14-36 14-36 14-36 14-36 14-36 14-36 14-36 15-36 16-35 18-35 19-34`)
  coat(10,'f',`26-32 23-33 21-34 17-34 16-34 16-35 16-35 16-35 16-35 16-35 16-35 16-35 16-35 16-35 16-35 17-35 18-34 20-33`)
  coat(10,'F',`27-30 24-31 22-32 21-32 19-32 19-32`)
  // Two uneven masses. Taller left crown breaks above the fringe's low trough.
  coat(2,'2',`19-29 15-32 11-34 10-36 9-37 8-37 7-36 6-25 6-21 5-18 5-15 5-14 5-14 5-13 6-12 6-11`)
  stamp(6,2,`
  .............33333443333
  .........333344444443333222
  ......33344555665433322444332
  ....33445554433322222334444322
  ...3444333333222233444555433322
  ..332223332222333344443333222221
  .3223333222333333333322211111111#
  22333432222222222221111yyyyy111#
  2334332221111221111yysssssssy11
  3333222111111111yyssfffffffssy1
  332211111111yyssssff........ssy
  32211111#1yss................sy
  221112211yss.
  221122111ys.
  11122111ys.
  1122111ys.
  .1111#1ys.
  `)
  stamp(11,2,`
  ..%%#%......11111
  %%13331.11123332221
  12223332223334443221#
  .1223333333333332221
  ..11222222222222211
  ....1111111222111
  `)
  stamp(30,5,`
  334443221
  2223344321#
  .111123331#
  .111111221#
  ...111111#
  ....y1###
  `)
  // Seal the outside curve of the cowlick and turn in the far temple.
  stamp(30,4,'23 ......221# ........1#')
  stamp(37,9,'11## ## # #')
  // Sideburn, rims' earpiece and inner ear.
  stamp(5,18,`
  ..11111#
  .#yy111#
  #sffsy#1
  yfysfy11
  ys1yy121
  .yyfs121
  .#yssy11
  ..#y1y1
  `)
  // Jaw turns into a narrow tuft. Cheek pixels, not contour noise.
  stamp(11,23,`
  .1ys.....................s
  .1yspss..........ss...spss
  .1yysppsss........sssssss1
  .111yysss11111111111sssy1
  ..#11yy12332222222221sy1#
  ...#111221ssffffss11211#
  .....#1122yssssssy1211#
  .......#1122222222111#
  .........#1112221111#
  ...........#111111#
  .............#####
  `)
  stamp(34,9,'.1111## ..1### ..y## ..y# ..s#')
  stamp(10,16,'.11# 2jjj i##1')
  stamp(5,21,'yspsy# ysgyy# .yysfs .#ysy .#1y ..##')
  stamp(8,23,'.fs# yfs# .ys#')
  stamp(14,25,'yyssssfff ysssss yyyss')
  stamp(11,12,'11111yf 11111yf 2111ys 2111ys')
  stamp(15,13,'syf syf syf')
  if(t===0||t===1){
    stamp(16,13,'..12221......111221 s1122211...111111.. y1....1....1.......')
  }else if(t===2){
    stamp(16,12,'12211.. ...1121......12211 ......11...1122... ...........11')
  }else{
    stamp(16,12,'......111....111 ....111......11111 .1111............11')
  }
  // Open rim corners, pale blue at the top. One skin sample by each pupil.
  stamp(10,16,`
  .###ijjjjjjjjjj##...#iiijjjjj#
  #ijj#owwwwwwwwwl#####lwwwwwwl#
  ####iWFffffffffoi###ioffffFfo#
  ...#jWfffffffffo#ysy#offffffo#
  ...#iFfffffffffs#sfs#sffffffs#
  ...#ifffffffffss#sFfs#sffffsi#
  ....#isffffffssi#sfFfs#ssssj#
  .....###########sfffssy#####
  .....ysssssssssssfsyyssssss
  `)
  if(t===1){
    stamp(17,20,'.............. 1111111.......11111 .ssssss.......sssss')
  }else{
    const shift=t===2?-1:t===3?1:0
    stamp(19+shift,18,t===3?'j##j W#@# W@@# W@#I sss.':'fjjj W#W# W@@# W@#I .ss.')
    stamp(33+shift,18,t===3?'j## W#@ W@@ W@I ss':'fjj W#W W@@ W@I ss')
  }
  stamp(26,22,'..fFfs ..sfFfy .ssyyy')
  if(t===3){
    stamp(15,17,'wWWW WoW wW')
    stamp(31,17,'wWW Wo')
  }
  stamp(19,15,'ffffFFF')
  stamp(4,19,'...sf .#sFFy #sfsyy #syysf #yysff .#yssf ..#yys ...###')
  if(t===2)stamp(20,28,'yssssssy .######1 ..ssssy')
  else if(t===3) stamp(20,28,'..#####. .1ssffsy ..11111')
  else stamp(21,28,'..ffffy ####### .sssss')
}
let frames=[],clips={}
function series(name,draw,moods,ticks,anchor){
  const first=frames.length
  for(const [t,m] of moods.entries()){
    draw(t)
    const sockets={gaze:anchor}
    if(name==='metrocop')sockets.gaze=[27,[19,21,22,19][t]]
    if(name==='passenger'){
      const y=[36,36,33,34][t]
      sockets.letter=[26,y+4]
      sockets.nearHand=[17,y+5]
      sockets.farHand=[33,y+5]
    }
    frames.push({name:name+'-'+m,px:canvas,ticks:ticks[t],root:[22,43],sockets})
  }
  clips[name]=moods.map((m,i)=>first+i)
}
series('gordon',gordon,['watch','blink','glance','recognition'],[38,3,19,25],[27,20])

// Alyx. The clamp of her faded band redirects the hair above her temple.
// The loose lock over her ear and turned-down hood each break a long boundary.
function alyx(t){
  init({
    d:41,n:42,t:43,D:44,S:45,H:46,C:71,L:94,E:91,T:90,M:64,Z:66,
  })
  // Jacket, canvas hood, neck.
  coat(28,'#',`11-14,32-34 10-15,31-35 9-36 9-36 9-37 8-37 7-38 6-39 5-40 4-40 3-41 3-41 2-42 2-42 2-42 1-43`)
  coat(29,'d',`11-14,32-34 10-35 10-35 10-36 9-36 8-37 7-38 6-39 5-39 4-40 4-40 3-41 3-41 3-41 2-42`)
  stamp(9,30,`
  ..ECWWLLLLLL.......LCLLTEg
  .EWLLCEETTMM.......CCEWLTg#
  .WLLCEETTM##.......TTTECMg#
  .CEELLM##tnnttttttn#TECLMg##
  LLCCCEE#tDDDDDDDDDt#TCLCTggh#
  LLLLCCCCETtDSSSDDt#TCECLMggh#
  LLCCCCCCLL#####t##TECCLTnghgs#
  gTEEELLLLCCCCCCCCELLCLEMggghg#
  g#MTEEEEEELLLLLLLLLLLEMMg#gggg#
  gy#MTEEECCTTEECCCCELTMMg#gygggg#
  gy##dMTTEETTTECCLLTTM###gghyggr#
  ggg#Id#MMMMMTEEETTM##II#gggygrg#
  ggr#IKd##########ddNKI#ggggghgrg#
  ggr#IKd#ddIIIIIIIdd#KI#gggggggrg#
  `)
  stamp(2,36,`
  .....#yssy
  ....#yshhyy
  ...#ysygghg
  ..#sghgggyg
  ..#ysggggyg
  .#shy#ggggg
  .#yygg#rggr
  #hhgggg#rrr
  `)
  // Hair mass. A small flyaway frames the far cheek, the tied tail sits behind.
  coat(1,'#',`16-28 13-31 11-33 9-34 8-35 7-36 6-37 5-37 4-38 4-38 3-38 3-39 3-39 3-39 3-39 3-39 3-39 4-39 4-39 4-39 4-39 5-39 5-39 6-39 7-39 7-38 9-37 11-37 12-36 14-35 16-33 18-32 20-30 22-28`)
  coat(2,'%',`16-28 13-31 11-33 10-33 9-34 8-35 7-36 6-36 5-37 5-37 4-37 4-38 4-38 4-38 4-38 4-38 4-38 5-38 5-38 5-38 5-38 6-38 6-38 7-38 8-38 8-37 10-36 12-36 13-35 15-34 17-32 19-31 21-29`)
  stamp(1,20,`
  ....###%%#
  ...#%dd%dd#
  ..#%ddddd%#
  ..#dnddd%##.
  .#%ndd%%#
  .#dnd%#d#
  .#ddd%#d#
  #ddd%%#%#
  #dd%%#%#.
  #dd%#%%#
  #d%%%#%#
  #d%%#%#
  #%#%#%#
  #%##.#.
  #.#...
  `)
  // Jaw, far temple, and bevels in reflected copper.
  coat(10,'t',`20-32 17-34 15-35 14-36 13-36 13-37 13-37 13-37 13-37 12-37 12-37 12-38 12-38 12-38 12-38 12-38 13-37 14-36 15-35 16-34 17-33 19-32 21-30 23-28`)
  coat(11,'D',`21-31 19-34 17-35 16-35 16-36 15-36 15-36 15-36 15-36 14-36 14-37 13-37 13-37 13-37 13-37 14-36 15-36 16-35 17-34 18-33 20-32 22-30`)
  coat(12,'S',`20-32 18-34 17-34 17-35 16-35 16-35 16-35 16-35 16-35 16-36 15-36 15-36 15-36 15-36 16-35 17-35 18-34 19-33 21-32 23-30`)
  coat(13,'H',`22-30 19-31 20-31 24-30 24-28`)
  // Reflections cluster below the tie and in one long arc along the crown.
  coat(2,'d',`16-28 13-31 11-32 10-33 9-32 8-31 7-29 6-24 5-17 5-12 4-10 4-8`)
  stamp(6,3,`
  ...........nnnnttnddd
  .......nnnttttnnnddddd
  .....nntttnnnnddddd%%d
  ....ntttnnndddd%%%dd
  ...nttnnndd%%%%dd
  ..nnnnddd%%%dd
  .nnndd%%%%d
  .ndd%%%%d
  .dd%%%d
  .d%%%d
  `)
  stamp(28,4,`
  ...d%
  ..dddn
  ..%ddnd#
  .%%ddddd#
  %%%ddndd%
  ..%%dddd%%
  ....%%ddd%
  .....%%dd%%
  ......%%d%%
  .......%%%%
  ........#%%
  `)
  // Band follows the brow's tilt.
  stamp(4,8,`
  ..................#%%%%%%#####..
  ..............#%%%eeuuuuueeee%#..
  ...........#%%euuuvvvvvvvvvuuue##
  .......##%%uuvvvvvuuuuuuuuuuuuuue#
  ....##%%euuvvvuueeetttttttttteeee#
  ..#%eeuuvvvuuettDDDDSSSSSSDDDDtt#
  #%eeuuuvvueettD
  #eeuuuueeetD
  #euuueetttD
  #eueett
  #%ett
  `)
  stamp(5,19,`
  ..#%%%%d
  .#tDDd%%d
  #DSHSDd%%
  #SDtSDd%D
  #DttDDd%D
  .#DSSDd%D
  .#ttDDd%t
  ..#aY#d%t
  ..#Wb#%#.
  ...#y#%#.
  ....##%#.
  ......#..
  `)
  stamp(6,30,'.## .#% .#% .##')
  stamp(38,11,'#')
  // Lock in front of the ear.
  stamp(10,11,`
  .....#%%d
  ...#%%%d
  ..#%ddd%
  ..#ddd%
  .#%ddd#
  .#ddd%#
  #ddnd%#
  #dnd%#
  #ddd%#
  #dd%#
  #dd%#
  .#d%#
  .#d%#
  ..#%#
  ..#%#
  ...##
  `)
  // Reactions: her left brow takes the lead as the gaze narrows.
  if(t===0)stamp(16,16,`.d%%d.........%%d. %....%d.....d%...% ......d.....d`)
  if(t===1)stamp(16,15,`.d%%%d........... .d...%d........... ............d%%%d .............d..%`)
  if(t===2)stamp(16,15,`..%%%d........%%d. .%...dd.....d%..d% %...........%`)
  if(t===3)stamp(16,15,"................. ..%%dd.........d% .....%%d.....d% .......%....%.")
  if(t===0 || t===3){
    stamp(15,t===0?19:20,`
    .##%%%%%.
    ..######%
    .#WW#W@#W
    ..WW@@@#W
    ..WW@@%dH
    ...D%dgDS
    ....DDDS.
    `)
    stamp(29,t===0?19:20,`
    .d%%%##.
    .#####.
    .W#W@#W
    .W@@@#W
    .W@@%dH
    .H%dgD
    ..DDS.
    `)
    if(t===3)stamp(16,19,'DDDDDSS.......SSDD. .d%%%%%D......%%##.')
    stamp(16,25,'DDDDD..........DDD ppp.............pp')
    stamp(21,28,t===0?'.........D D%%%%%%%d ..DDDDD':'..d%%%%d .dDDDDD%.')
  }else{
    stamp(15,20,`
    ....ddd.........dd
    ..%####%......%###%
    .#%....%.....%....#
    #D......D....D....D
    ..DDDDD.......DDDD.
    .ppppp........pppp.
    `)
    stamp(20,27,t===1?'d.........% .%WWWWWWW% ..%%%%%%% ...DDDDD':'d.........d .%WWWWWWW% .%mmmmmmm% ..%evvve% ...%vvv% ....%%%')
  }
  stamp(25,22,'..DS ..DHS ..DHHt ..ttD')
}
series('alyx',alyx,['listen','grin','laugh','resolve'],[28,9,12,25],[27,21])

// Barney. A high tuft over one eyebrow and the offset of the smile give away
// his identity even with most of the uniform cut off.
function barney(t){
  init({D:2,E:3,H:4,L:42,d:43,n:44,S:6, t:64,C:91})
  // Body armor, side of neck, partly obscured insignia.
  coat(27,'#',`9-16,32-36 8-16,31-37 7-37 7-37 7-37 7-37 6-37 4-39 3-40 2-41 1-42 1-42 0-43 0-43 0-43 0-43 0-43`)
  coat(28,'i',`9-16,32-36 8-36 8-36 8-36 8-36 7-36 5-38 4-39 3-40 2-41 2-41 1-42 1-42 1-42 1-42 1-42`)
  stamp(1,29,`
  .......#kkjjjj.................jjjjk
  .......#kklkkjjj..............iiijkk
  .......#jkkklkkjjj..........jjjjjkkk
  .......#ijjjjkkkllj........jjkkkklkj
  ......#KIIiiijjjjjkkjjjjjjjjkkkjjjjK
  ....##KKIIIiiiijjjjjjjjjjjjjjjjjiiKI##
  ...#jVkNKKIIIiiiiiiiiijjjiiiiiiiiiIINN#
  ..#NkkkKNKKIIIiiiiiiiiiiiiiiiiiiiiIKNKj#
  .#NNNkjN###KKIIIIiiiiiiiiiiiiiiIIIINKkji#
  .#NkkkkklkkjKKKIIIIiiiiiiiiiiiIIIIKKjkii#
  #IkklkkkkklkkjjKKIIIIIIIIIiiIIIIKKKkkjiii#
  #illkNNNNNNkklkK#KNNKKKKKKKKKKK##NjjjiIii#
  #ijNNNNKKNKNKkkK#IKNNNNNNNNNNNK#iNNjjiiiII
  #ijkNNNNNKNKNkkK#IIKNNNNNNNKKKII#ijNNjiIII
  #ijjNNNKKNNNNkkK#IIKKKKKKKKKKKII#ijjjjiIII
  `)
  stamp(3,39,`
  ##iiiiii#
  Kiiijjjjii#
  KkWWllkkiii#
  IWlliWWlkji#
  IWWkkkkkkji#
  `)
  // Broader jaw than Gordon's. Step down under the stubble, then curl the chin.
  coat(1,'#',`15-24,30-33 12-27,29-34 10-34 8-35 7-36 6-37 5-38 5-38 4-39 4-39 3-39 3-39 3-39 3-39 3-39 3-39 4-39 4-39 3-39 3-39 3-39 3-39 4-39 5-39 7-39 10-38 11-38 12-37 14-37 15-36 17-35 18-34 20-33 22-31`)
  coat(2,'D',`16-24,30-33 12-27,29-33 10-34 9-35 8-36 7-37 6-37 6-38 5-38 5-38 4-38 4-38 4-38 4-38 4-38 5-38 5-38 4-38 4-38 4-38 4-38 5-38 6-38 8-38 11-37 12-37 13-36 15-36 16-35 18-34 19-33 21-31`)
  coat(8,'y',`22-30 17-31 15-33 14-34 13-35 12-36 12-37 12-37 12-38 11-38 11-38 11-38 11-38 11-38 11-38 11-38 11-38 11-38 12-37 13-37 14-36 15-36 16-35 18-34 19-33 21-31`)
  coat(9,'s',`21-30 17-31 16-33 14-34 14-35 13-36 13-36 13-37 13-37 13-37 13-37 13-37 13-37 13-37 13-37 13-37 13-37 14-36 15-36 16-35 17-35 19-34 21-33 23-31`)
  coat(10,'f',`20-30 17-32 16-33 15-34 15-35 14-36 14-36 14-36 14-36 14-36 14-36 14-36 14-36 14-36 14-36 14-36 15-35 16-35 17-34 18-34 20-33 22-32`)
  coat(11,'F',`22-31 19-31 17-33 17-33 17-33 17-32 18-32 23-30 24-29 25-28`)
  stamp(11,2,`
  .......EEEEEEED......DD
  ....EEEEHHHHEEEDD..#DD#
  ..EEEHHHHEEEEEEEEDDDDE#
  .EEEHEEEEEEEDDDEEEEEEED#
  EEEEEEDDDDDDDDEEEEEEDD##
  EEEDDDDDDDDEEEEEDDDD##DD#
  DDDDDDDDEEEEDDDD####IDDDE#
  DDDDDDDDDDD####yyyyy##DDE#
  DDDDD####yyssssffsss.y#DDD
  DD###ysfffffffffffff..sy##
  D##yyssf.................y
  #yyssf
  `)
  stamp(4,6,`
  .....EEEEHHHHH
  ...EEEHHHHHEEE
  ..EEHHHEEEEDDD
  .DEEEEEEEDDDDD
  .DEEEEDDDDDD##
  DEEEDDDDD##yy
  DDEDDDD##yss
  DDDDD##yss
  DDDD##yss
  DDD#DDys
  DDD#DDys
  .DDD#Dys
  .DD##Dys
  `)
  stamp(4,18,`
  .#yy#D#.
  #sffsy#y
  sFFFsyD#
  sfyfs#D#
  sysfsyD#
  .ysfs#D#
  .#sffy##
  ..#yssyy
  ...###yy
  `)
  // Reflected blue in stubble, separated from mouth corners.
  stamp(11,24,`
  .dyyssfff.........ffffsssss
  .Hddyyssfff.........fffsynd
  ..Hddyssfff.........ffsynH
  ...Hdnyssfff.......fffsynd
  ....ddnyssff.......ffsynn
  .....dddnsss......ffssynH
  ......#dnnnnssssffssynnH
  ........#dnnnnnnnnnnnnH
  .........#ddndndnnnddd
  ...........##########
  `)
  if(t===0) {
    stamp(15,14,`
    .###DD........DDD##
    #DD####.....D###DDD#
    ......##....###....
    `)
  }else if(t===1||t===2){
    stamp(15,12,`
    ..###DD
    .#DD####.
    #......##.....DD###
    ............D#####DD#
    ............##.
    `)
  }else{
    stamp(14,14,`
    ........#....#.......
    ......###....###.....
    .######DD....D####DD.
    #DDD.............D##.
    `)
  }
  if(t===2){
    stamp(14,19,'..dD##D.........D#D. .#D...##......##...#. #.......#....#......# .s.....s.....s.....s ..sss..........ssss.')
  }else{
    stamp(15,18,t===3?'......d ....D###d ..#WW#W#W .WWW@#@#F .FWW@@DDF ...ssyyss':'..dDD## .D###@#D #WW#@W#W WWW@@@#F FWW@#IDF .ffsyys.')
    stamp(29,18,t===3?'.....d ...D### DWW#W#W WW#@##F WW@@DDF ..syys':'..dD## .D###@# #WW@W#W WW@@@#F FW@#IDF .fsyys.')
  }
  stamp(24,21,'..sff ..sFff ..sFFfs ..sfFFy ...yyy')
  if(t===0)stamp(19,26,'dy......... .#........y ..########. ...fssssff')
  if(t===1)stamp(18,26,'my......... .#FFFfffFFF## .#WWWWWWWW# ..#%%%%%%# ...#vvvv# .....##')
  if(t===2)stamp(18,26,'my......... .#FFFfffFFF## .#WWWWWWWW# ..#WWWWWW# ...######')
  if(t===3)stamp(20,27,'...######.. ..#fffsssy# ....sssss')
  stamp(31,3,'DDE DDE DDDDE. .D#DD .#DDDD ..#DDDD')
  stamp(34,12,'syyD syyD')
  stamp(11,14,'ys ys ys ys ys')
  stamp(10,23,'#y ysy')
  stamp(16,28,'d. .d. ..d. ...dd')
  stamp(4,18,'..ysy .#ffsy sfFfsy yfyhfy yfsyfy .ysyfs ..ysfs')
  stamp(12,14,'ss sf sf sf sf sf')
  stamp(24,2,'DD## EEDD# EEDDD EEDDE')
}
series('barney',barney,['watch','quip','grin','worry'],[30,12,9,30],[27,21])

// The mask cannot emote. The officer lowers his chin first, then a radio lamp
// illuminates one side of the housing. The lens glint drops below the rim.
function officer(t){
  init({d:120,n:121,t:122,T:123,L:124,S:125,F:126,H:127})
  coat(25,'#',`6-35 5-36 5-37 5-37 5-37 5-37 5-37 5-37 4-37 3-38 2-40 1-41 1-42 0-43 0-43 0-43 0-43 0-43 0-43`)
  coat(26,'i',`6-35 6-36 6-36 6-36 6-36 6-36 6-36 5-36 4-37 3-39 2-40 2-41 1-42 1-42 1-42 1-42 1-42 1-42`)
  stamp(1,30,`
  .....kllkj
  .....kkllkj
  ....#jjkkllkj
  ...#N#ijjkkllkj
  ..#NNN#iiijjjjji
  .#NVVVK#iiiiiiijji..................iij
  .#VVVVNK##iijjiiijjjii.............iijij
  #kkVVKKNNN##ijjiiiiiijjjj.....iijjjjjijjj
  #klllkkjNNNN##ijjjiiiiiiiiijjjjjjjjjijjkk#
  Nklokki#iNNNNN##ijjjjjiiiiiiiiiiiiiijjkkk##
  kllkki##ikNNNNNN##ijjjjjjjjjjjjjjjjjjkkkii
  kllkk####ikNNNNNNN##iijjjjjjjjjjjjiikkkiii
  kkkj#UWok#iNNNNNNNNN##iiiiiiiiiiiiikkkjiij
  kkji#olok#ijjNNNNNNNNN##########iikkkjjiij
  `)
  const drop=(t===1?1:t===2?2:0), tilt=t===1||t===2
  const C=(y,k,r)=>coat(y+drop,k,r)
  const S=(x,y,r)=>stamp(x,y+drop,r)
  // Outer shell and deep lining. Zero straight runs beyond the crown.
  C(1,'#',`15-27 12-30 10-32 8-34 7-35 6-36 5-37 5-38 4-38 4-39 3-39 3-40 3-40 3-40 3-40 3-40 3-40 3-40 3-40 4-40 4-40 4-40 5-39 5-39 6-38 6-38 7-37 8-36 9-35 10-34 11-33 12-32 14-31 16-30 18-29`)
  C(2,'j',`15-27 12-30 10-32 9-33 8-34 7-35 6-36 6-37 5-37 5-38 4-38 4-39 4-39 4-39 4-39 4-39 4-39 4-39 5-39 5-39 5-39 6-38 6-38 7-37 7-37 8-36 9-35 10-34 11-33 12-32 13-31 15-30 17-29`)
  C(2,'k',`15-27 12-30 10-31 9-33 8-34 7-35 6-36 6-36 5-37 5-37 4-37 4-37 4-36 4-33 4-24`)
  C(2,'l',`15-26 12-29 10-30 9-31 8-32 7-33 6-34 6-34 5-34 5-34 6-33 7-31 9-26`)
  C(2,'o',`16-25 13-27 11-29 10-30 9-31 8-32 7-32 7-32 7-31 8-30 9-27 11-22`)
  C(2,'w',`17-23 14-26 12-28 11-29 10-29 9-29 9-28 9-27 10-24 12-20`)
  C(3,'W',`16-21 13-18 12-15 11-14 10-12 10-11`)
  S(23,7,`
  ..wwow.....ol
  ..woow....ool
  ....w...ooo
  `)
  // Brow bevel and bridge. Both lens cavities recede behind this plate.
  S(6,12,`
  .kloooowwwwwwooooooooooooolllllk
  kklollllllllllllllllllloooooolllk
  jkklllllkkkkkkkkkkkkkkkklllllllkk
  ijkkkkjjjjjjjjjjjjjjjjjjkkkkkkkjji
  iijjjjiiiiiiiiiiiiiiiijjjjjjjjjiii
  `)
  if(!tilt)S(9,12,'lolloowwwwwwwwoooooooooooolllllk lllllllkkkkkkkkkkkkkkllllllkkkjj')
  S(20,16,`
  .......jki
  .......kli
  ......jklki
  .....ijllki
  .....ikolkki
  ....jkwwwlkj
  ...jkwooollk
  .jjklwoolllkji.
  jkkloookkllkki.
  `)
  S(9,19,`
  i........
  ji......i
  kji.....ijj
  lkjiiiiijjkk
  klllkjjjjkloollk
  jkklolkkkkllook
  ijkkllloooook
  iijjkklloolk
  iijjjkkkllk
  iiijjjkkk
  .iiijjjk
  ..iiijj
  ...iij
  `)
  S(31,21,`
  ......jki
  ....jjkki
  ...jkkkj
  ..klkkji
  jkklkji
  kkkjji
  `)
  // Near and far glass drawn separately. The two short reflected tracks split
  // at the curve. The red body of the lenses is held back by a dark base.
  const base=tilt?14:13
  S(9,base,`
  ...kkjjjjjjjjjj...
  ..ji@@@@@@@@@@@ij.
  .i@dddddddnnndd@@i
  i@dnnttTTTttnndd@i
  i@nTSFHFFFLTTtnd@i
  i@nF!HHFSSTLTTtn@i
  i@nHLFLTTTTTttnd@i
  .i@LTTtttttnnnd@ii
  .ji@tnnnnnnndd@ijj
  ..ki@@@@@@@@@@ijjk
  ...kjiijjjiiijjkk
  ....lkkkkkkkkkl
  `)
  S(31,base,`
  ..jjjjjk
  .i@@@@@@i
  i@ddnnnd@i
  i@ntTTtn@i
  i@TFHFTt@i
  i@H!FSLt@i
  i@FLTttn@i
  i@Ttnnn@i
  .i@ndd@ij
  .ji@@@ijk
  ..kjijjk
  ...kkk
  `)
  if(tilt){
    S(11,base+4,'nTLSSSSLTttn nTSFHFFLLTTt nSF!HFLSLLTT .LTFSLTTTTt .Tttttnnt')
    S(33,base+4,'tTTTtt TFHFTt H!FSSt LFTtn')
  }
  if(t===2){
    S(14,base+5,'H!WW!HF !HFFSSS')
    S(34,base+5,'H!WH !HSF')
  }
  // Ear pod catches warm uplight from the radio when transmitting.
  S(1,17,`
  ....###...
  ..##kkkk##
  .#jllkkkjj#
  #jkkkijjjji#
  #jlk#@@@#ii#
  #jlk#iji@ii#
  #jkk#i##@ii#
  #jjj#@@@#ii#
  .#jjjjjiij#
  ..#iiiiij#
  ...#####i
  `)
  S(7,26,`
  .#ijjjjiii
  #jllkkkjji
  #jljijjkjji
  #jkiiiijkkjj
  .#jjiiiiijjkkj
  ..##jjiiiiijjkk
  ....##jjiiiijjj
  ......##jjiiijj
  ........##iiiij
  ..........##iii
  `)
  S(17,25,`
  .....###ijjjjjjii##..
  ...##klllooooooolkk##
  ..#jllowwllllllkkkkkj#
  .#jkloolkjjjjjjjijjkkj#
  #jkloojji@@@@@@@#ijjkj#
  #jkllji@ijjjjjjii@ijkj#
  #jkllii@@@@@@@@@@@iijj#
  #jjlkii@jkkjjjjji@iijj#
  #jjkkii@@@@@@@@@@@iiji#
  #ikkjii@ijjjjjjii@iiji#
  .#jjjii@@@@@@@@@@@iii#
  ..#jjjiijjjjjjjjiiii#
  ...##jjjjiiiiiiiii##
  .....##ijjjjjjjj##
  .......#########
  `)
  if(t===1||t===2){
    S(6,21,t===1?'ndn tTn nnn':'nTn F!S tTn')
    S(25,30,t===1?'ntttttn ....... ntttttn':'TTSSSTT ....... tTSSSTT ....... ntttttn')
  }
  if(t===3)S(6,21,'ndn tLn nnn')
  // Rim returns, preserving a single dark contour against light dialogue panels.
  S(38,12,'jj# jj# .i# ..# ..# ..# ..# ..# ..# ..# ..# .#')
  S(36,8,'k kk kj kkj')
  S(12,12,'llllllooool')
  S(9,26,'..kk ..jk')
  S(18,32,'jk jk ik')
}
series('metrocop',officer,['observe','dip','transmit','release'],[35,4,16,8],[27,19])
clips.metrocop.splice(3,0,clips.metrocop[1])

// G-Man. His level stare is the deliberate exception to the rightward eyeline.
// Cool mint in both irises ties the face to his larger intro illustration.
function gman(t){
  init({D:2,E:3,H:4,C:91,S:6,t:43,d:44,n:45,h:46,F:79,L:45,Z:17,Q:18,M:19,T:20,P:21})
  // Narrow suit with high lapels, and the dark knot between collar points.
  coat(27,'#',`11-32 10-33 9-34 9-34 9-34 9-34 8-35 7-36 6-37 4-39 2-41 1-42 0-43 0-43 0-43 0-43 0-43`)
  coat(28,'K',`11-32 10-33 10-33 10-33 10-33 9-34 8-35 7-36 5-38 3-40 2-41 1-42 1-42 1-42 1-42 1-42`)
  stamp(4,31,`
  ......#iiijjttttttttttttjiii#
  .....#Nijii#gttttttttttg#iijN#
  ....#Nkjjiio#ggttttttgg#oiijjN#
  ...#Nkjjjiioo#gggggggg#ooijjjkN#
  ..#NkjjjjioWoo########ooWoiijjkN#
  .#NkjjjjjiowWWooooooooWWwoiijjjkN#
  #NkkjjjjjiowwWWWooooWWWwwoijjjjjkN#
  jjjjjjiiiKlowwWW@BB@WWwwolKiiijjjjjj
  jjiiiiNNNKkloow@BpvB@woolkKNNNiiiijj
  iiiNNNNNNKjkoW@BpvvuB@WokjKNNNNNNiii
  iNNNNNNNNKjkW@%BpvvB%@WlkjKNNNNNNNNi
  NNNNNNNNNKjiiwl%BuuB%lwiiKNNNNNNNNNN
  NNNNNNNNNKjiiio#BuuB#oiiiKNNNNNNNNNN
  `)
  // Watchful, angular jawline. Slight mismatch in brows and eyelids is deliberate.
  coat(1,'@',`16-27 13-30 11-32 10-33 9-34 8-35 7-36 7-36 6-37 6-37 6-37 6-37 6-37 7-36 7-36 7-36 7-36 6-37 5-38 5-38 5-38 5-38 6-37 6-37 7-36 8-35 10-33 11-32 11-32 12-31 13-30 14-29 15-28 16-27 18-25`)
  coat(2,'D',`16-27 13-30 12-31 11-32 10-33 9-34 8-35 8-35 7-36 7-36 7-36 7-36 8-35 8-35 8-35 8-35 7-36 6-37 6-37 6-37 6-37 7-36 7-36 8-35 9-34 11-32 12-31 12-31 13-30 14-29 15-28 16-27 17-26`)
  coat(3,'E',`15-26 12-29 11-29 10-27 9-24 9-21`)
  coat(4,'H',`15-20 13-17 11-13`)
  coat(5,'#',`29-31 26-32 24-33 19-34 15-35 12-35 11-35 10-35 9-35 9-35 8-35 8-35 8-35 8-35`)
  coat(6,'g',`17-22 14-23,26-28 13-30 12-31 11-32 11-32 11-32 11-32 11-32 11-32 11-32 11-32 11-32 11-32 11-32 11-32 11-32 11-32 11-32 11-32 12-31 12-31 12-31 13-30 14-29 15-28 16-27 17-26 18-25`)
  coat(7,'t',`16-22,26-27 14-29 13-30 12-31 12-31 12-31 12-31 12-31 12-31 12-31 12-31 12-31 12-31 12-31 12-31 12-31 12-31 12-31 13-30 13-30 13-30 13-30 14-29 15-28 16-27 17-26 18-25`)
  coat(7,'d',`17-20 15-22,26-28 14-29 13-30 13-30 13-30 13-30 13-30 13-30 13-30 13-30 13-30 13-30 13-30 13-30 13-30 13-30 13-30 14-29 14-29 14-29 14-29 15-28 16-27 17-26 18-25`)
  coat(8,'n',`17-20 15-22,26-28 14-29 14-29 14-29 14-29 14-29 15-28 15-28 18-25 18-25 18-25 17-26 15-29 14-29 15-28 16-27 17-26 17-26 17-26 17-26 18-25 19-24 19-24`)
  coat(9,'h',`16-20 15-23 14-24 14-23 14-20`)
  stamp(7,7,`
  .....kEEkkllkk
  ....kE##tdddnn
  ...kD#tdnnn
  ..kk#tdnn
  .kk#tdnhh
  .kE#tdn
  kE#kgnn
  EE#ktdn
  ED#kgnn
  ED#kgd
  D#klg
  `)
  stamp(6,18,`
  .iEE#
  dnHE#t
  thnt#t
  tgnd#t
  .dgt#t
  .tnd#t
  ..td#t
  ...t#t
  `)
  stamp(31,12,`
  .#kE#
  .tkED#
  .tkDD#
  .tkDE#
  .t#lE#
  .t#kD#
  .t#EEi
  .t#EHnd
  .t#tnhd
  .t#dngt
  .t#tgd
  .t#dnt
  .t#dd
  .t#t
  `)
  stamp(14,12,'..nnnnddddddd ..dddnnnnnnn ......ddnnd')
  if(t!==2)stamp(11,14,`
  .####D..........DD###.
  #D#D###D......D####DE#
  .....tD##....##Dtt....
  `)
  else stamp(11,13,`
  ..DD###DD
  .##D...##........DD##.
  #D......#......D###DE#
  .............##Dtt....
  `)
  // Almond eyes sit over shadow, separate from the eyebrows.
  if(t===3)stamp(11,17,`
  .tdddddt....tddddddt
  .#%%%%%%#..#%%%%%%%#
  ..tgtttt....tttttgt
  ...ddtdd....ddtddd
  `)
  else stamp(11,17,`
  .etggggt....tgggggte
  .##@@@@##..##@@@@@##
  .#wP@WTo#..#oP@WTow#
  .tdQ@Qoht..thQ@QTwdt
  ..dtQQdt....tdQQdt
  ...dttd......dttd
  `)
  stamp(17,18,`
  .....d
  ....nd
  ....hd
  ...nhnd
  ...nhnd
  ..dnhndd
  ..htggth
  ...nnnn
  `)
  stamp(13,23,'td............dt .td..........dt .dtd........dtd ..td........dt')
  if(t===0||t===3)stamp(16,27,'.teeeeeeeet. t##########t .ddttttttdd ...nnnnnn')
  if(t===1)stamp(16,27,'.teeeeeeeet. t#WWWWWWWW#t .#mmmmmmmm# ..#eeeeee# ...tttttt')
  if(t===2)stamp(16,27,'.eeeee....% t#######%#t .ddttttttd ...nnnnn')
}
series('g-man',gman,['wait','phrase','consider','blink'],[40,9,29,4],[22,19])

// Eli. Short, silver curls color the contour in broad groups.
// His laugh is a deliberate hold, the lids lift before the smile returns.
function eli(t){
  init({d:97,t:14,n:75,h:44,H:110,S:77,L:91,D:89,M:90,E:92,T:93,C:94,Q:68})
  coat(27,'#',`9-15,30-34 8-15,30-35 8-35 8-35 8-36 7-37 6-38 4-40 3-41 2-42 1-43 1-43 0-43 0-43 0-43 0-43 0-43`)
  coat(28,'D',`9-15,30-34 9-34 9-34 9-35 8-36 7-37 5-39 4-40 3-41 2-42 2-42 1-42 1-42 1-42 1-42 1-42`)
  stamp(0,30,`
  .........MCCECQ...................QQ
  .........QEEEQQQ.................QQQQ
  ........LEEEQoQtttttttttttttttttQQQQQ
  .......MCEQQQdttnnnnnnnnnnntttttdQQQQQ
  .....MMECQQQd#tttnnnnnnnnnnnnttd#QCEQQQQ
  ....LECCELQ#ij#tttnnnnnnnnnttd#ii#QEEQQQQ
  ...LECTELQ#iijk##ttttttttttd#ikjii#QTEQQQQ
  ..LETTEEQQ#ijjkk####ttttdd#iikjjii#QETQQQQ
  .MLETTELQ#jijjjkkklkiiiijjkkjjiiji#QETTQQQQ
  .MEEETELQ#iijjjjjjkkkkkkkjjjiijjji#QETELQQQ
  .MEETELQ#iijjjjjiiiiiiiiiiijjjjjjji#QEETQQQQ
  .MEEELQQ#ijiijjjjjjjjjjjjjjjjijjiij#QQEELQQQ
  .MEEELQ#iiiijjjjjjjjjjjjjjjjjjjjiij#QQQELQQQ
  .MEELQQ#iiiilwwwlwllwllwlwlwllwiiij#QQQELQQQ
  `)
  coat(1,'#',`14-28 11-31 9-33 8-34 7-35 6-36 5-37 5-37 4-38 4-38 4-38 3-38 3-39 3-39 4-39 4-39 4-39 3-39 3-39 3-39 3-39 3-39 4-39 5-39 7-39 9-39 10-38 11-38 12-37 13-36 14-35 15-34 17-33 19-32 21-30 23-28`)
  coat(2,'D',`14-28 11-31 9-33 9-33 8-34 7-35 6-36 6-36 5-37 5-37 5-37 4-37 4-38 4-38 5-38 5-38 5-38 4-38 4-38 4-38 4-38 4-38 5-38 6-38 8-38 10-38 11-37 12-37 13-36 14-35 15-34 16-33 18-32 20-31 22-29`)
  coat(2,'L',`14-28 11-31 10-32 9-32 8-33 7-34 6-35 6-35 5-35 5-35 5-33 4-30 4-24 4-18 5-16 5-14 5-13`)
  coat(2,'E',`14-27 12-29 10-30 9-30 8-30 7-31 7-32 6-31 6-30 5-25 5-19 5-16 5-14 5-11`)
  coat(2,'T',`15-26 13-28 11-29 10-29 9-27 8-23 7-18 7-15 6-14`)
  stamp(7,3,`
  .........WWWW.WTWWCCC
  ......WWWWCCCWTTTCCETT
  ....WWWCTCCWTCEETLLL
  ...WWTTCCECTTLLL
  ..WCCETTEETLMMD
  .WTCETLLLMDD
  TTELLLLMD
  TLLELMD
  `)
  coat(6,'t',`23-29 20-31 18-32 16-34 14-35 13-36 13-36 12-37 12-37 12-37 12-37 11-38 11-38 11-38 11-38 11-38 11-38 11-38 12-38 13-37 14-37 15-36 16-35 17-34 18-33 19-32 20-31`)
  coat(7,'n',`23-29 20-31 18-32 16-34 15-35 14-35 14-36 14-36 13-36 13-36 13-37 13-37 13-37 13-37 13-37 13-37 13-37 14-37 15-36 16-36 17-35 18-34 19-32`)
  coat(8,'h',`23-29 20-31 19-32 17-34 16-34 16-34 17-34 19-32 21-30 22-29 23-28 23-28 22-28 20-28 18-29,33-35 17-23,25-29,32-35 17-22,25-28,32-35 18-20,26-28,33-34`)
  stamp(5,10,'TTLLEEEL LEETELLMM ETLLLMLD LLELMMD LLLMMD LMMMD')
  stamp(4,15,'#')
  stamp(5,14,'LLLMMMD LLMMMDM LMMDMD')
  stamp(4,22,'thnnnt thnnnt .tnntt ..#tD')
  stamp(17,11,'.....nnnnnnnn .hnnnnhhhh ....nnnnnnn')
  stamp(4,17,`
  ..ttELMD
  .tnhtLMt
  tnhhntDt
  thtntnDt
  tntdtndt
  .tthnntD
  .tthhhtD
  ..ttnttM
  ...#ttDM
  ....#DLM
  `)
  // Whiskers build into a generous chin, with room for a speech opening.
  stamp(11,22,`
  DLMtnn....................nt
  DLLtnn....................nt
  DMELttn..................ntM
  .MLELttn...DMEETTTELMD..ntML
  .DMEELttnDLTTCCCCTTTELMDtMLD
  ..DMEELLTLTTEELLLLLEETTELLDD
  ...DMEETTTEdtttttttttDEEEEMD
  ....DMETTELdtttnnntttDETTLD
  .....DMETELMnnhhhhhnDLEELD
  ......DMEEELLTTTTTTLEELMD
  .......DMELLETCCCCTEELMD
  ........DMLLETTTTTEELMD
  .........#DMLLLEELLMD#
  ...........#DDDDDDD#
  `)
  stamp(24,20,'..hn ..hHn ..hHHn ..nHHnt ..dttt')
  if(t===0||t===1)stamp(14,14,`
  ..MMMMM...........MMM
  .METTTELM......MLETTEL
  LETELLETTM....MTEELLLEL
  MD.....DLM....MLD.....D
  `)
  if(t===2)stamp(14,13,`
  ..MMMMMM..........MMM
  .METTTTEL......MLETTEL
  LETELLLTEM....MTEELLLEL
  MD.....DLM....MLD.....D
  `)
  if(t===3)stamp(14,13,`
  ......MMM....MMM
  ....MLTET....TETLM
  ..METTELM....MLETTEL
  LETELMD........DMLLEL
  MMD.................DM
  `)
  if(t===2)stamp(14,18,`
  ....ddd..........ddd
  ..%####%.......%####%
  .#d....d#.....#d....d#
  t........t...t........t
  ..ttttt.........tttt
  `)
  else stamp(15,18,`
  .%#####d......d####d
  dWW#W@#W......W#W@#W
  .ww@@@#W......w@@@#W
  .hh@@EDh......h@@EDh
  ..ntttn........nttn
  `)
  if(t===0)stamp(21,28,'nt.......tn .d#######d ..ttnnntt')
  if(t===1)stamp(21,28,'#WWWWWWWWW# .######### ..#vvvvv# ...#ttt#')
  if(t===2)stamp(21,28,'#WWWWWWWWW# .#WWWWWWW# .#%%mmm%%# ..#vvvvv# ...#####')
  if(t===3)stamp(21,28,'..#######. .#ttttttt# ..nnnnnnn')
  stamp(30,26,'...TLLMD ...TTLLM# ..TEELMD# .DTELMD# .DEELM# .LLMM# MLLD#')
  stamp(20,33,'DDMLLLEELLMD .#DDDDDDDD# ...#####')
  stamp(41,37,'Q# Q# QQ# QQ# QQ# QQ# QQ#')
  stamp(1,38,'#')
  stamp(35,29,'.# #')
  stamp(6,22,'nnhh nhhh ntnh tttd')
  stamp(3,12,'# # # # #')
  stamp(3,23,'.# ..# ...##')
  stamp(32,30,'...D# ..D# .DDE# .DLEE# DELLELQQ# ELEELLQQQ# EEEELQQQQQ# EELLQQQQQQ#')
}
series('eli',eli,['kind','speak','laugh','concern'],[30,9,15,26],[27,20])

// Dr. Kleiner. The two warm pools in the spectacles have different widths,
// and each frame has its own free pixel of rim beyond the eye.
function kleiner(t){
  init({D:2,E:3,H:4,d:65,q:90,t:91,L:92,T:93,C:94,Z:17,M:18})
  coat(28,'#',`12-30 11-31 11-31 10-32 10-33 8-35 6-37 4-39 3-40 2-41 1-42 1-42 0-43 0-43 0-43 0-43`)
  coat(29,'k',`12-30 12-30 11-31 11-32 9-34 7-36 5-38 4-39 3-40 2-41 2-41 1-42 1-42 1-42 1-42`)
  coat(34,'o',`8-29 6-32 5-35 4-38 3-39 3-40 2-40 2-41 2-41 2-41`)
  coat(35,'w',`9-19 6-20 5-21 4-22 3-23 3-23 2-24 2-24 2-24`)
  stamp(6,31,`
  .....loowwwl.........lwool
  .....lowwwwwl.......lwwool
  ....lowwwwwwliiiiiijwwwwool
  ...lowWWwwwlwVjjjjVwlwwwool
  ..lowWWwwwlwwjVVVVjwllwwwool
  .lowWWwwwlwwWVi@iiVwwllwwwoo
  lowWWwwwlwwWjV@i@iVjwwllwwwok
  loowwwllwwwjN@jii@Njwwwllwwo
  llooolowwwjjN@@@@NNjjwwolooo
  ...klowwwwjjN@jii@Njjwwoollk
  ..klowwwwwjjN@@@@NNjjwwowol
  .klowwwwwwljN@jii@Njlowwoool
  klowwwwwwwljN@@@@NNjlowwwool
  `)
  stamp(34,37,'..i.j# .ji.k# .No.j# .No.e# jjjjjjj looooow')
  // Bald dome, cool gray tufts over both ears.
  coat(2,'#',`16-27 13-30 11-32 10-33 9-34 8-35 7-36 6-37 5-38 4-39 4-39 3-40 3-40 3-40 3-40 3-40 4-40 3-40 3-40 3-40 3-40 3-40 4-40 5-39 7-38 9-37 10-37 11-36 12-35 13-34 15-33 17-31 19-30 21-28`)
  coat(3,'y',`16-27 13-30 12-31 10-33 9-34 8-35 7-36 6-37 5-38 5-38 4-39 4-39 4-39 4-39 4-39 5-39 4-39 4-39 4-39 4-39 4-39 5-39 6-38 8-37 10-36 11-36 12-35 13-34 14-33 16-32 18-30 20-29`)
  coat(3,'s',`17-26 14-29 13-30 11-32 10-33 9-34 8-35 7-36 7-36 7-36 7-36 7-36 7-36 7-36 7-36 7-36 7-36 7-36 7-36 7-36 7-36 8-36 9-36 10-36 11-36 12-35 13-34 14-33 15-32 17-31 19-30 21-28`)
  coat(3,'f',`18-25 15-28 14-29 12-31 11-32 10-33 10-34 10-35 10-35 10-35 10-35 10-35 10-35 10-35 11-35 11-35 11-35 11-35 11-35 11-35 11-35 11-35 12-35 12-35 13-35 14-34 15-33 16-32 18-31 20-30 22-28`)
  coat(4,'F',`16-24 14-26 13-26 12-25 12-22 12-20 12-18 13-16`)
  stamp(14,5,'...WWW .WW WW')
  stamp(4,9,`
  ..#kkll
  .#loookk
  #lwwollkj
  #owolkkkj
  lwwollkkj
  owolkkkji
  lolkkjiji
  llkkjiiji
  lkkjjijj
  .kjjijj.
  `)
  stamp(34,9,`
  .kj#
  .klk#
  .jllk#
  .jkllk
  .jkllkj
  .ijkklj
  ..ijkkj
  ..ijkkj
  ..ijjkj
  `)
  stamp(4,18,`
  .##yy##.
  #sfffsji
  sFFsysyi
  yfyhysyi
  sfyyhfsy
  ysshfssy
  .syssffy
  ..yyyyys
  `)
  stamp(18,10,'...sssssssss ..fffffffffff ssssssss')
  if(t===0||t===2)stamp(14,13,'..kkllkk........kkllk. .ljjjjjkk......kkjjjjk kj.....jk......j....jj.')
  if(t===1)stamp(14,12,'..kkllkk. .ljjjjjkk.........kkk. kj.....jk......kkjjjjk ...............jjj')
  if(t===3)stamp(14,12,'.....kkllk....kllkk.. ..kkjjjjjj....jjjjjkk .kjj...............jjk')
  stamp(7,16,`
  .....jjjjjjjjj........jjjjjjjj
  ...#k#ooooooolk#....#k#oooooolk#
  ..#koWWWWWWWWwok####koWWWWWWWwok#
  ##ioWWFFFFFFFFwoiKKioWWFFFFFFFwok#
  k#iWWFFFFFFFFFwoi..ioWFFFFFFFFFok#
  ##iWFFFFFFFFFFwoi..ioWFFFFFFFFFok#
  ..iWFFFFFFFFFFwoi..ioWFFFFFFFFFok#
  ..ioFFFFFFfffflok..ioFfffffffloki#
  ...iowfffffffwokj...ilwfffffwokj#
  ....jklooooolkj......jklooolkj#
  .....ijjjjjji.........ijjjjji
  `)
  if(t===0||t===1){
    stamp(14,19,t===0?'..## ..#W ..@@ ..@# ..ii':'.### W#W# W@@@ W@@# .iii')
    stamp(30,19,t===0?'..## ..#W ..@@ ..@# ..ii':'.### W#W# W@@@ W@@# .iii')
  }
  if(t===2)stamp(13,20,'..ddd............ddd. .d###d..........d###d #.....#........#.....#')
  if(t===3)stamp(13,21,'..###...........### .%###............### .dsssd..........dsssd')
  stamp(22,21,'..sf ..sFf ..sFFs .sfFFf .sfFFfs .sysssy ..yyyy')
  stamp(14,26,'ss...................ss .ys................sy ..s................s')
  if(t===0)stamp(19,28,'y.........y .m######my ..ssfffss')
  if(t===1)stamp(20,28,'.m######m .#mmmmmm# .#eevvve# ..#eeee# ...####')
  if(t===2)stamp(18,28,'y..........y .#WWWWWWWW# ..#%%%%%%# ...sssss')
  if(t===3)stamp(19,28,'....mmmm ..m#ffff#m. .mffssssffm')
}
series('kleiner',kleiner,['listen','explain','beam','dismay'],[29,11,16,23],[26,21])

// The passenger. Her coat and folded scarf stay in place while she brings the
// letter a little closer. The crease in the paper always points at her thumb.
function passenger(t){
  init({D:2,E:3,M:17,T:18,H:19,L:20,S:21,d:65,n:69,C:94,Q:93,Z:92})
  coat(29,'#',`11-32 10-33 9-34 8-35 8-35 7-36 5-38 4-39 3-40 2-41 1-42 1-42 0-43 0-43 0-43`)
  coat(30,'M',`11-32 10-33 9-34 9-34 8-35 6-37 5-38 4-39 3-40 2-41 2-41 1-42 1-42 1-42`)
  stamp(1,31,`
  .........#RRORRR.##########RROOO#
  ........#ROOJJJRRBBBRRRBRRRJJJOOO#
  .......#ROJJJJJJOOBBRROOJJJJJJOOOR#
  .......#ROOOJJJJOOOORRROOJJJJOOOOO#
  ......#H#BROOOOOOOOORRRRRROOORRRBR#H#
  .....#HHT#BBOOOOOORRRRBBBBBBBBBBB#THH#
  ....#HHTT#eBRRROOOOORRRRRBBBBBBe#TTTHH#
  ...#HHTTTT#eBROOOOORRRRBBBeRRBe#TTTTTHH#
  ..#HHTTMMMT#BBBRRRRRRRBBBeeeBe#TTTTTTTTH#
  .#HHTTTTMMMT#eeBBBBBBeeeBBeee#TMTTTTTTTTH#
  .#HTTTTTTMMMT#eeeeeeeeeeeeee#TTMMTTTTTTTH#
  #HHTTMTTTMMMMT#RRRRReeeeeeR#TTTMMTTTMTTTHH
  #HTTTMMTTMMMMT#RRRRReeeeeeR#TTTMMTTMMTTTTH
  `)
  // Rear bun and mass of swept hair.
  stamp(3,0,`
  .....#####...
  ...##klllok##
  ..#llowwwwolk#
  .#lowWWwooollk#
  .#owWwollkkkkk#
  #lowwolkkjkkllk#
  #lowollkjjkllkk#
  #lloolkijkllkkj#
  .#lollkjjkkjji#
  .#kllkkjjjiij#
  ..#kkkjiiiii#
  ...##jjiii##
  .....#####
  `)
  coat(3,'#',`16-28 13-31 11-33 10-35 9-36 8-37 7-38 6-38 6-39 5-39 5-39 5-40 4-40 4-40 4-40 4-40 4-40 4-40 4-40 4-40 5-40 5-40 6-39 7-39 9-38 10-37 11-36 13-35 14-34 16-33 18-31 20-29 22-27`)
  coat(4,'j',`16-28 13-31 11-33 10-34 9-35 8-36 7-37 7-37 6-38 6-38 6-39 5-39 5-39 5-39 5-39 5-39 5-39 5-39 5-39 6-39 6-39 7-38 8-38 10-37 11-36 12-35 14-34 15-33 17-32 19-30 21-28`)
  coat(4,'k',`16-28 14-30 12-32 11-34 10-35 9-36 8-36 7-37 7-37 6-38 6-38 5-38 5-38 5-38 5-38 5-37 5-36 5-36 5-35`)
  coat(4,'l',`17-27 15-29 13-31 12-33 11-34 10-35 9-35 8-36 8-36 7-36 7-35 6-34 6-33 6-28 6-20 6-17 6-14`)
  coat(4,'o',`18-25 16-28 14-30 13-31 12-32 11-33 10-33 9-32 9-29 8-25 8-20 7-18 7-12`)
  coat(5,'w',`17-26 15-28 14-29 13-29 12-29 11-27 10-23 10-19`)
  stamp(10,5,`
  ........WWWWWW
  ......WWWWwwwww
  .....WWWwwww
  ....WWwwowWW
  ...WWwoowWw
  ..WWwoowww
  .WWoooww
  .wooowwoll
  llloollkk
  `)
  stamp(15,9,`
  .......wwwwwoooooll
  .....wwwwwwooooolll
  ..wwwwwwooooollllkk
  wwwwwwooooolllkkkjj
  wwwwooooolllkkkjjj
  woooolllkkkkjjjjj
  ooolllkkkjjkjjj
  llkkkkjjjjkk
  `)
  // Warm flesh against cool hair, her near cheek visible above the scarf.
  coat(13,'y',`25-30 20-32 16-34 14-35 13-36 12-37 12-37 11-38 11-38 11-38 11-38 11-38 12-38 12-38 13-37 14-36 15-35 16-34 17-33 19-32 21-30 23-28`)
  coat(14,'s',`24-30 20-32 16-34 15-35 14-36 13-36 13-37 12-37 12-37 12-37 12-37 13-37 13-37 14-36 15-35 16-34 17-33 18-32 20-31 22-29`)
  coat(15,'f',`23-30 19-32 17-34 16-35 15-35 14-36 14-36 14-36 13-36 13-36 14-36 14-36 15-35 16-34 17-33 18-32 20-31 22-29`)
  coat(16,'F',`23-30 20-31 19-32 21-30 22-28`)
  stamp(6,20,`
  .kjjkjy
  .liykys
  .lyfyss
  .kyysys
  .jyfsyy
  ..iysyy
  ...#Yb#
  ...#!Y#
  ....##
  `)
  stamp(28,12,`
  ..ooolll
  ..llloolkl
  ....kllolkk
  .....jkkllk
  ......jkkllk
  .......jkklk
  ........jkk
  `)
  stamp(8,15,`
  .looolllkk
  llolllkkj
  lolllkk
  lllkkj
  llkkj
  lkkj
  kkj
  kj
  `)
  if(t===0||t===1)stamp(14,17,'...jjjjk......kkjjj ..jkkkkjj....jjkkkjj .j..................j')
  if(t===2)stamp(14,17,'......jjk....kjj... ...jjjjj......jjjj. .jj...............jj')
  if(t===3)stamp(14,17,'....jjjj.....jjjj. ..jjkkk.......kkjj. .j................jj')
  if(t===0||t===1)stamp(14,21,`
  .D#####E......E###D
  ..W#W@#W......W#W@#W
  ..W@@@DW......W@@@DW
  ..f@@Dhs......f@@Dhs
  .ssssss........ssssss
  `)
  if(t===2)stamp(14,21,`
  .sysssss......ssssys
  .D#####E......E####D
  ..W#W@#W......W#W@#W
  ..W@@@DW......W@@@DW
  ..s@@Dhs......s@@Dhs
  `)
  if(t===3)stamp(14,21,`
  ...sss.........sss
  ..s###D.......D###s
  .#D....#.....#....D#
  .ssssss.......ssssss
  `)
  stamp(15,25,'pppp.............pppp ss.................ss')
  stamp(24,22,'..sf ..sF ..sFf ..sFfs .yyyy')
  if(t===0)stamp(19,28,'y.........y .m######my ..ssfffss')
  if(t===1)stamp(19,28,'ymWWWWWWWWy .m######my ..seeeees')
  if(t===2)stamp(19,28,'...mmmmm. ..mfffffmy ...ssssss')
  if(t===3)stamp(19,28,'y.........y .mWWWWWWmy ..mmmmmmm ...ssss')

  const y=t===2?33:t===3?34:36
  if(y<36){
    coat(y+8,'#',y===33?'17-34 17-34 17-34':'17-34 17-34')
    coat(y+8,'C',y===33?'18-33 18-33 18-33':'18-33 18-33')
  }
  // Paper is deliberately off-white so the contrast peaks in the face.
  stamp(17,y,`
  .............###.
  .......######CCC#
  .######CCCCCCCZn#
  #CCCQQCCCCCCQZQCC#
  #CCCQQQCCCQZQCCCC#
  .#CCCCQQQZQCCCCCC#
  .#CCCCCQQCCCCCQQC#
  .#CCCCCCCCCCQQQZZ#
  `)
  stamp(14,y+2,`
  .##.
  #sf#.
  #ffs#.
  #fsys#
  #sfys#
  .#ssh#
  `)
  stamp(32,y+2,`
  ..##.
  .#sf#
  #sff#
  #sys#
  #ysy#
  #yy#
  `)
}
series('passenger',passenger,['greet','offer','read','remember'],[31,10,26,22],[26,22])

module.exports=[{id:'portraits',title:'Dialogue portraits',w:44,h:44,cols:4,frames,clips}]
