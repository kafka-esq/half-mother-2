// Station and workshop cast. The first four strips share a contact chart.
// The last two strips are keyed to the character's individual business.
// All coordinates and pins are local LCD pixels. +Y points toward the soles.
'use strict'

// The visor and the passenger’s envelope keep independent material ramps.
const colors={
 '#':1,'!':112,';':104,':':2,'=':3,'+':4,
 E:112,e:114,k:113,v:115,V:116,i:117,I:118,W:119,
 y:62,Y:61,t:108,T:107,r:58,R:59,S:60,
 b:81,B:82,J:83,j:84,g:17,G:18,a:19,A:20,H:21,
 q:97,Q:98,w:99,u:100,U:101,O:102,
 h:40,c:41,C:42,L:43,m:14,
 z:113,Z:114,X:49,x:50,n:51,N:52,M:53,
 f:78,F:79,d:77,D:75,s:76,p:108
}
// The skin symbols F/f/d/D are light through shadow. s is a midtone,
// p denotes a warm reflected cheek, c/C are hair or local cloth.
const actors=[
 {
  id:'alyx',title:'Alyx',costume:'leather',headY:1,
  ink:{F:46,f:45,d:44,D:43,s:44,p:109},
  front:`
       ......;;;;;.....
       ....;;ccccc;;...
       ...;cCCccchcc#..
       ..;cccccchhhh;..
       .;hcTTttRRRThh#.
       .;TtRrDDDDDrTh#.
       .#rhcfFFFfffDh#.
       .#hcDdfFFFffdD#.
       #dhcfEffffEfdhd#
       #sddfEffffEffdD#
       .#yppffffffppy#.
       .#hDfffCCffd#...
       .#h#dffffffd#...
       .#hh##dddd#.....
       ..#...####......`,
  east:`
       ......;;;;;.....
       ....;;ccccc;;...
       ...;cCCccchcc;..
       ..;cccccchhhTh#.
       .;hcccchhTTtTR#.
       .;chhTTtTrDDDh#.
       .#TTrrhDhffffD#.
       .#hhhhdDhfFFfd#.
       .#hhhdfdhfffEf#.
       .#hhhddfffffEfd#
       #cchh#yfffppffd#
       #hhhchDfffffC#..
       #chh#hDfffffd#..
       #hh#..#ddddd#...
       .##....#####....`,
  north:`
       ......;;;;;.....
       ....;;ccccc;;...
       ...;cCCccchcc#..
       ..;ccccccchhch#.
       .;hccccchhhhhh#.
       .;chhhhhhchhhh#.
       .#ccchhhhchhhh#.
       .#hchhhhchhhhh#.
       #dhhhhrThhhhhd#.
       #sdhh;ccchhhhd#.
       .#yh;cccchhhhy#.
       ..##chcchhhhh#..
       ...#chhhh#hh#...
       ...#hhh#dd##....
       ..#hh#####......
       ...##...........`,
 },
 {
  id:'barney',title:'Barney',costume:'guard',headY:1,
  ink:{p:76,d:77,D:75},
  front:`
       .....####..##...
       ...##::::##:#...
       .##:==+==:::#...
       ..#:=:::::::##..
       .#:::hdddd:::h#.
       .#:hdfFFFFffdh#.
       .#hffFFFFFFffh#.
       .#hcccfFFFFcch#.
       #dhdffffffffdfd#
       #dfdfEffffEffdD#
       #ddffEffffEffdD#
       .##dsfffdfffs##.
       ...#sffdccfd#...
       ....#DssssD#....
       .....######.....`,
  east:`
       ......####...##.
       ....##::::###:#.
       ..##:=====:::#..
       .#::==:::::::#..
       .#::::::hddd:#..
       #::::::hdffFf#..
       #::::::dffFFf#..
       #:::h:hdffccc#..
       .#hhddhdfffff#..
       .#hdfdhffffEfd#.
       .#hdDdfffffEffd#
       ..#hddfffsfffd#.
       ...#hDsffsscm#..
       ....##DDssddD#..
       ......#######...`,
  north:`
       ....##.#####....
       ....#:##::::##..
       ....#:::=====##.
       ..##::==::::::#.
       .#:::::::=::::#.
       .#::::::::::::#.
       .#::::::::::::#.
       .#::h:::::::::#.
       #dhhhhhhhhhhhhd#
       #fdhhhhhhhhhhdD#
       #ddhhhhh#hhhhdD#
       .##hhh##hhh####.
       ...##h#ddhh##...
       ....##DddD##....
       .....######.....`,
 },
 {
  id:'metrocop',title:'Civil Protection',costume:'guard',headY:0,
  ink:{},
  front:`
       .....::::::.....
       ...:=IIIIii=:...
       ..:vIWWWIIiiv:..
       .:vIWWIIIIiiVv:.
       .:iIIIIIIiiVVv:.
       .:iiIiiiiiVVVv:.
       .:VVVvvvvvvvve:.
       :e!!!!eVVe!!!!e:
       :k!yyR!vv!RYY!k:
       :k!rR!!ii!!Rr!k:
       :ve!!vIIIIv!!ev:
       .:evVk!!!!kVve:.
       ..:ekvVvvVvke:..
       ..:ek!k!!k!ke:..
       ...:!eveeve!:...
       ....:!!!!!!:....`,
  east:`
       .....::::::.....
       ...:=iiiiii=:...
       ..:vIWWIIiiiV:..
       .:vIWWIIIIiiVV:.
       .:iIIIIIIiiVVv:.
       .:viiiiiiiVVvv:.
       .:vVVVvvvvvvee:.
       .:keeeevv!!!!e:.
       :zkevkeev!yYr!:.
       :vvkzkeev!Rr!!:.
       :eekkeievv!!vi:.
       .:kzeeivvVVVeek:
       ..:kzeeviivevve:
       ...:kzzevvve!k!:
       ....:!!kkkkeevv:
       ......:::!!!!!!:`,
  north:`
       .....::::::.....
       ...:=IIIIii=:...
       ..:vIWWWIIiiv:..
       .:vIWWIIIIiiVv:.
       .:iIIIIIIiiVVv:.
       .:iiIiiiiiVVVv:.
       .:VVVVVVVVVvve:.
       :evvvvvvvvveeee:
       :kekkeeeeeekkek:
       :ve!!kkkkkk!!ev:
       :eeekevvvvekkee:
       .:kke!eeee!ekk:.
       ..:ke!kkkk!ek:..
       ..:kz!evve!zk:..
       ...:ke!ee!ek:...
       ....:!!!!!!:....`,
 },
 {
  id:'passenger',title:'The letter',costume:'jade',headY:2,
  ink:{d:77,D:75,p:109},
  front:`
       ...:===:........
       ..:viiVv::::....
       ..:viVvViiVV:...
       ...:viIIIiiVV:..
       ..:VIWIiiiiiVv:.
       .:VIIiiiiiVVVv:.
       .:ViVvvvVvvvVv:.
       .:Vv==FFFf==vv:.
       .:VdffFFFFffdv:.
       .:vffEffffEfdv:.
       .#dffEffffEfdD#.
       ..#ppffffffpp#..
       ...#dffssffd#...
       ....#dddddd#....
       .....######.....`,
  east:`
       ..::::..........
       .:viiVv:::::....
       :vIiiVIiiiVV:...
       :ViivIIIiiiVV:..
       .:VvIWIiiiiiVv:.
       ..:VIIiiiiVVVv:.
       ..:ViVVVVvvvVv:.
       ..:VVvvVvd===v:.
       ..:VvvivdffFff:.
       ..:VvvvdfffEff#.
       ...:vvfdfdfEffd#
       ....:vdDffppfd#.
       ....#vDfffssd#..
       .....#dddddd#...
       ......######....`,
  north:`
       ........:===:...
       ....::::vViiV:..
       ...:vVVVvViiV:..
       ..:VIIIIIivv:...
       .:vIIWIIIIiVv:..
       .:ViiIiiiiiVv:..
       .:ViiiiiiVVVv:..
       .:vVVVVVVvvVv:..
       .:vvVvVvvvVvv:..
       .:vVvvvVvvvvv:..
       .#dvvvvvvvvvd#..
       ..#vvvvvvvvv#...
       ...#vvvvvvv#....
       ....#vvvvv#.....
       .....#####......`,
 },
 {
  id:'porter',title:'Platform porter',costume:'porter',headY:2,
  ink:{d:75,D:74,f:77,F:78,p:109},
  front:`
       .....::::::.....
       ...::nnNNnn::...
       ..:nNNNnnnxxx:..
       .:nNNnnnnnxxXX:.
       .:nxxnnxxxXXzz:.
       .:XzzzZYyZzzzX:.
       .:zzeeeeeeezzX:.
       .:z::zzzzzz::z:.
       #dhddddddddddhd#
       #fdffEffffEfffd#
       #ddffEffFFEffdD#
       .#dpppffffppdD#.
       .#hccccddcccch#.
       ..##hh#dd#hh##..
       ....########....`,
  east:`
       .....:::::::......
       ...::nnNNnnx:.....
       ..:nNNNnnnxxx:....
       .:nNNnnnnxxXXX:...
       .:nxxnnxxxXXzz:...
       .:XzzzzzzzzZYy:...
       .:zXXzzXeeeeeee::.
       .:hhhhhh:::::zzzz:
       .#hhhhhdhddddd#::.
       .#hhhdfdhfffEf#...
       .#hhhddfffffEFfd#.
       ..#hhdfffppphdd#..
       ...#hDfffhccccc#..
       ....#dddhhhhhhh#..
       .....##########...`,
  north:`
       .....::::::.....
       ...::nnNNnn::...
       ..:nNNNnnnxxx:..
       .:nNNnnnnnxxXX:.
       .:nxxnnxxxXXzz:.
       .:XzzzzzzzzzzX:.
       .:zXXxxxxxXXzz:.
       .:h::::::::::h:.
       #dhhhhhhhhhhhdD#
       #fdhhchhhhhhhdD#
       #ddhhhhhhhhhhDD#
       .##hhhhhhhhhh##.
       ..##hhhhhhhh##..
       ....#dddddd#....
       .....######.....`,
 }
]

// Torso local origin (9,14), overlaps through the pelvis.
// 0/1/2 = denim shadow to light. 3/4/5 = boot base, toe, underside.
// 6/7/8/9 = deep cuff, sleeve shadow, mid, light. ?/* = palm, knuckle.
const clothing={
 leather:{
  ink:[81,82,83,40,42,2,113,41,66,68,114,116],
  front:`
    .#iIWWIIi#
    #iIIddiIiv
    #vIekkyIve
    #88iKKei7#
    .#87ke87#.
    .#87ze87#.
    .#kkVvkq#.
    .#211100#.`,
  north:`
    .#viWWIiv#
    #vIiiiiiiv
    #8vIIIIiv#
    #99veeev8#
    .#897887#.
    .#877777#.
    .#kQQQwk#.
    .#211100#.`,
  east:`
    .#vIIiiiv#
    #vIiiiiie#
    #eVIiivkZ#
    #89eee7ne#
    #888877e7#
    #88777887#
    #kkqQwVkq#
    .#211100#.`
 },
 guard:{
  ink:[48,49,50,112,114,113,112,113,114,115,114,115],
  front:`
    .#VkzzkV#.
    #eevvvvve#
    #ykzkkzkk#
    #ZeiivveZ#
    #ZZeeeeeZ#
    #ZZkkkkkZ#
    #kkkvVkkk#
    #Zkzzzkkx#`,
  north:`
    .#VkzzkV#.
    #eevvvvve#
    #ekezzeke#
    #eZvvvvZe#
    #Zkeeeeek#
    #ZZkkkkkZ#
    #kZZzzZZk#
    #Zkkzzkkx#`,
  east:`
    .#VkzzkV#.
    #eevvvvve#
    #ekzkkkyk#
    #eZZZivve#
    #ZkZeeeee#
    #ZZkkkkkZ#
    #kZZzzZZk#
    #Zkkzzkkx#`
 },
 jade:{
  ink:[81,82,83,97,98,40,17,17,18,19,77,79],
  front:`
    .#yutTRu#.
    #utRttRuT#
    #TttTRrTr#
    #GGRuyR8g#
    #9gRuuR8g#
    #88RttR87#
    #98#RR#87#
    #887gg787#
    #77777777#`,
  north:`
    .#yutTRu#.
    #utRttRuT#
    #TttTRrtT#
    #8RttRRrg#
    #99RRR887#
    #88888887#
    #98887887#
    #88g88g87#
    #77777777#`,
  east:`
    .#yutTRu#.
    #utRttRuT#
    #TttTRrTr#
    #GGRrRrTr#
    #9888888T#
    #8888887R#
    #9888787r#
    #88g887rR#
    #77777777#`
 },
 porter:{
  ink:[48,49,50,113,114,40,48,49,51,53,75,77],
  front:`
    .#Vknnnk#.
    #9zINNiz9#
    #9zkIizk9#
    #8qnxnkq8#
    #8qGGxkq8#
    #7qxxXkq7#
    #kqqYVqqk#
    #xXzzzzXX#`,
  north:`
    .#Vknnnk#.
    #9zINNiz9#
    #9qnNnkq9#
    #8nqnkqn8#
    #8nxqqxx8#
    #7xqxxqx7#
    #kqzzzzqk#
    #xXzzzzXX#`,
  east:`
    .#Vknnnk#.
    #9zINNiz9#
    #9qnNnkq9#
    #8nqnnqk8#
    #8nqnxqk8#
    #7xqxxqk7#
    #kqQwyQqk#
    #xXzzzzXX#`
 }
}

// Plant and advance use a separate near and far shoe. A heel gaps the
// raised toe from the floor; the stance foot always reaches row 25.
const foot=[
  `.21100 .2110# .2100# #4430# #3333# #####.`,
  `.21100  #2110# #1100# #1110# #4333# #####.`,
  `.11100  .#110# .#110# .#333# .##### ......`,
  `.21100 .#210# .#110# .#430# .#333# .####.`,
  `.21100 .#110# .#110# .#330# .####. ......`
]
const boots=[
 `.....#11110#....
   .....#2100#.....
   .....#110#......
   .....#11###.....
   .....#43333#....
   .....#######....`,
 `.....#211100....
   ...##2110000#...
   ..#1110##000#...
   .#4300#..#30##..
   .#33##...#4333#.
   ..##.....######.`,
 `.....#11110#....
   ....#211000#....
   ....#110#33#....
   ....#110###.....
   ....#4333#......
   ....######......`,
 `.....#001110#...
   ...##0001111#...
   ..#0000##211#...
   .#3300#..#10##..
   .#33##...#4333#.
   ..##.....######.`,
 `.....#11110#....
   .....#001110#...
   .....#00#110#...
   .....#00#4333#..
   .....#333####...
   .....######.....`
]
// Grip pins follow the outer wrist around the elbow.
const down=[
 {x:7,y:1,hand:[8,20],a:'.## #98 #88 #87 #76 #*? #?? .##'},
 {x:7,y:1,hand:[8,20],a:'.## #98 #87 #77 #66 #?? #?? .##'},
 {x:6,y:1,hand:[8,19],a:'..## .#98 #887 #76# #*?# #??# .##.'},
 {x:8,y:1,hand:[9,20],a:'.## #98 #88 #77 #76 #*? #?? .##'}
]
const swing=[
 {x:11,y:1,hand:[13,20],a:'.###. #98V# #988# #887# #776# #6*?# .#??# ..##.'},
 {x:7,y:1,hand:[8,19],a:'....### ...#988# ..#88V7# .#8877#. #*?66#.. #??##... .##.....'},
 {x:10,y:1,hand:[11,20],a:'..###. .#988# .#8V7# #8877# #776#. #6*?#. .#??#. ..##..'},
 {x:11,y:1,hand:[17,18],a:'.###.... #988#... #98V7### #8876*?# .#776??# ..#####.'},
 {x:11,y:1,hand:[15,20],a:'.###.. #988#. #98V#. #8877# .#776# ..#*?# ..#??# ...##.'}
]

// Hand-painted statements for each action. Values use the local costume.
// Frame 20 is reserved for a blink or a mechanical status indication.
const beats=[
 [
  ['blink',3],['notice',5],['elbow',3],['hand up',2],['signal',7],
  ['wave',5],['smile',13],['turn',5],['extend',4],['point',19]
 ],
 [
  ['blink',3],['startled',6],['hand to chest',3],['index up',3],['hush',21],
  ['quiet',6],['wink',9],['lean',5],['palm out',5],['come in',12]
 ],
 [
  ['radio',8],['unclip',4],['draw',3],['guard',3],['cocked',16],
  ['flicker',2],['charge',3],['live',4],['arc',2],['settle',8]
 ],
 [
  ['blink',3],['reach',6],['unfold',3],['lift',4],['read',29],
  ['second line',18],['remember',26],['lower',5],['press',5],['hold close',29]
 ],
 [
  ['blink',3],['fob',4],['out of pocket',3],['check',8],['ticking',22],
  ['worry',18],['listen',12],['tip',4],['lift',5],['morning',13]
 ]
]
const dialogue=[
 {'Signal': [0,21,22,23,24,25,24,25,24,23,22,26], 'This way':[5,27,28,29,28,27]},
 {'Hush':[0,21,22,23,24,25,24,23,22,26], 'Come in':[5,27,28,29,28,29,27]},
 {'Baton':[0,20,21,22,23,24,25,26,27,28,27,26,28,27,29,24,23,22,21], 'Voltage':[24,25,26,27,28,27,26,28,27,29]},
 {'Letter':[0,21,22,23,24,25,26,25,27,28,29,28,27,22,21]},
 {'Pocket watch':[0,21,22,23,24,25,26,23,22,21], 'Greeting':[0,27,28,29,28,27]}
]
function act(id,key,P,pin,head){
 const shut=()=>{
  const y=head+(id===0?8:9)
  for(let x of [11,16])P(x-1,y,'fff cc.')
 }
 if(key===20&&id!==2){shut();return}
 if(id===0){
  if(key===21){
   P(11,9,'fE...fE fE...fE')
   P(13,12,'ffC')
  }
  if(key===22){
   P(13,12,'hC')
   P(17,15,'.###. .#98# #987# .#78# .##6## ..#*?# ...##.')
   pin('screenRightHand',20,20)
  }
  if(key>=23&&key<=25){
   P(12,12,'ChhC .tt.')
   if(key===23){
    P(17,13,'.....##. ....#*?# .###**?# #987666# #88777#. .#877#.. ..###...')
    pin('screenRightHand',22,15)
   }
   if(key===24||key===25){
    P(17,14,'....#66# .####87# #988887# #88777#. .#877#.. ..###...')
    if(key===24){
     P(22,9,'...## ..#*# .#**# .#*?# #??#. #6#..')
     pin('screenRightHand',24,12)
    }else{
     P(22,9,'.##. .#*# .#*# #**# #??# #6#.')
     pin('screenRightHand',23,12)
    }
   }
  }
  if(key===26){
   P(10,9,'.h....h. hfh..hfh')
   P(12,12,'ChhC .CC.')
  }
  if(key===27){P(17,9,'Ef Ef');P(17,12,'cC')}
  if(key===28||key===29){
   P(17,12,'cC')
   if(key===28){
    P(11,15,'.###.... #998###. #8876*?# #8776??# .######.')
    pin('hand',17,17)
   }else{
    P(11,14,'.###......... .#998######## #98888866***?# #87777766??##. .#######??#... ........##....')
    pin('hand',20,16);pin('finger',23,16)
   }
  }
 }
 if(id===1){
  if(key===21){
   P(9,7,'ccc.....cc fff.....ff')
   P(13,13,'chc .c.')
  }
  if(key===22){
   P(7,15,'.##... #iV#.. #886## #876f?# #776dd# .#####.')
   pin('screenLeftHand',12,18)
  }
  if(key>=23&&key<=25){
   if(key===25)shut()
   if(key===23){
    P(7,14,'.....;F; .##..;f; #iV##;d; #887fffd; #877ddd; .#77666# ..####..')
    pin('screenLeftHand',13,17)
   }else{
    P(7,12,'......;F; ......;f; .....;ffd; .##..;fdd; #iV##;ddd; #888666## .#8777#. ..####..')
    pin('screenLeftHand',14,15)
   }
  }
  if(key===26){
   P(15,10,'fff cc.')
   P(12,13,'cIIc .cc.')
  }
  if(key>=27){
   P(16,13,'fcI')
   if(key===27){
    P(11,15,'.###.... #98V#... #8876### #8776fd# .#776dd# ..#####.')
    pin('hand',17,18)
   }else if(key===28){
    P(11,15,'.###...... #98V###### #88876Fff# .#8776dd#.. ..######...')
    pin('hand',18,17)
   }else{
    P(11,14,'......##. .###.#Ff# #98V##dd# #88866dd# .#87766#. ..#####..')
    pin('hand',17,16)
   }
  }
 }
 if(id===2){
  if(key===20){P(10,16,'A');P(13,13,'yS')}
  if(key===21){
   P(6,17,'.#88# #887# #876# #*?6# #??## .##..')
   pin('screenLeftHand',7,20)
  }
  if(key===22){
   P(5,15,'...##. ..#iV# .#887# #*?77# #??##. .##...')
   pin('screenLeftHand',6,18)
  }
  if(key>=23){
   if(key===23){
    P(4,15,'....##. ..##iV# .#7888# #*?77#. #??##.. .##....')
    pin('screenLeftHand',5,18)
   }else{
    P(3,14,'.....## ..###iV# #*?6688# #??7777# .######.')
    pin('screenLeftHand',4,16)
   }
  }
 }
 if(id===3){
  if(key===21){
   P(7,16,'.#98 #888 #87# #76## #*?78 .#??# ..##.')
   pin('screenLeftHand',9,21)
  }
  if(key>=22&&key<=27){
   if(key>=24&&key<=26){
    if(key===24)P(10,11,'ffffffff .E....E.')
    if(key===25)P(10,11,'ffffffff ..E....E')
    if(key===26){shut();P(13,14,'cc')}
   }
   if(key===27)P(13,14,'cc')
   if(key===22||key===27){
    P(7,16,'.#9........9#. #88########88# #87#WWWWVi#78# #76#iVWWVi#67# #*?#ViTiiV#?*# .#??######??#. ..##......##..')
    pin('screenLeftHand',9,20);pin('screenRightHand',18,20);pin('letter',13,19)
   }else{
    const y=key===23?16:15
    P(7,y,'...########... .###WWWWWi###. #98#iVWWVi#89# #87#ViTiiV#78# #76*dVVVVd*67# .#7d######d7#. ..##......##..')
    pin('screenLeftHand',10,y+4);pin('screenRightHand',17,y+4);pin('letter',13,y+2)
   }
  }
  if(key>=28){
   const up=key===29?1:0
   if(up)shut()
   P(7,16-up,'....######.... .####WWWi####. #98#iWiVVi#89# #8876*ff67887# .#887dd7788#. ..##########..')
   pin('screenLeftHand',12,19-up);pin('screenRightHand',14,19-up);pin('letter',13,18-up)
  }
 }
 if(id===4){
  if(key===21){
   P(7,16,'.#9... #88##. #876## #876fD# .#76dD# ..####.')
   pin('screenLeftHand',12,19)
  }
  if(key>=22&&key<=26){
   const y=key===22?17:15
   if(key!==22)P(10,11,'ffffffff ..E...E.')
   if(key===25)P(9,10,'ccc....cc')
   if(key===26)shut()
   P(7,y,'.##...Y.. #98#qYYq. #878YWiyq #876Yivyq .#7dfYYq. ..##dd#.. ...###...')
   if(key===24)P(12,y+2,'vI Wi')
   if(key===25||key===26)P(12,y+2,'iv WI')
   pin('screenLeftHand',11,y+4);pin('watch',13,y+2)
  }
  if(key===27){
   P(6,15,'..##.. .#98# .#887# #*?87# #??76# .####.')
   pin('screenLeftHand',7,18)
  }
  if(key===28||key===29){
   if(key===29){shut();P(13,15,'CC')}
   const up=key===29?1:0
   P(4,10-up,'...##.. ..#ff#. ..#dd#. .#66#.. .#88#.. #988### #88889# .#7788# ..####.')
   pin('screenLeftHand',7,11-up)
  }
 }
}

const rows=a=>a.trim().split(/\s+/)
function draw(id,dir,t=0,key=0){
 const a=actors[id],garb=clothing[a.costume],cop=id===2
 const ink={...colors,...a.ink,K:114}
 for(let [j,n] of garb.ink.entries())ink['0123456789?*'[j]]=n
 if(id===1)Object.assign(ink,{'7':49,'8':50,'9':51,'?':77,'*':79})
 if(id===2)Object.assign(ink,{'2':114,'1':113,'0':112,'4':113})
 const px=Array.from({length:28},()=>Array(28).fill(0))
 const west=dir==='west',side=dir==='east'||west,rear=dir==='north'
 const view=side?'east':dir
 const place=(x,y,s,local=false,c=ink)=>{
  for(let [iy,line] of rows(s).entries())for(let [ix,ch] of [...line].entries())if(ch!=='.'){
   const q=x+(local?line.length-1-ix:ix),h=west?27-q:q
   if(!(ch in c)||h<0||h>=28||y+iy<0||y+iy>=28)throw Error([a.id,h,y+iy,ch,line].join(' '))
   px[y+iy][h]=c[ch]
  }
 }
 const sockets={}
 function pin(k,x,y){sockets[k]=[west?27-x:x,y]}
 const lift=t>0&&t%2===0?1:0
 const neck=14-lift
 const head=Math.max(0,a.headY-lift) - (key===29&&id===4?1:0)
 const acting=key>=21
 const armLeft=acting && (id===1&&key>=22&&key<=25||cop||id===3||id===4)
 const armRight=acting && (id===0&&key>=22&&key<=25||id===3&&key>=22)
 const armNear=acting&&side&&(id===0&&key>27||id===1)

 const farInk={...ink,'7':ink[6],'8':ink[7],'9':ink[8],'*':ink['?']}
 if(side){
  // When the visible heel leads, the visible wrist trails.
  place(6,20,boots[[0,3,2,1,4][t]])
  if(t===1)place(16,neck+2,'##.... #78##. #8776# .#6??# ..###.',false,farInk)
  if(t===3)place(8,neck+2,'..### .#78# #677# #?6#. .##..',false,farInk)
  place(9,neck,garb.east)
  const arm=swing[t]
  if(!armNear)place(arm.x,neck+arm.y,a.costume==='guard'?arm.a:arm.a.replace(/V/g,'8'))
  pin('hand',arm.hand[0],arm.hand[1]-lift)
 }else{
  const phases=[[0,0],[1,2],[3,4],[2,1],[4,3]][t]
  for(let j=0;j<2;j++){
   const s=phases[j]
   place(j?14:8,20,foot[s],!!j)
  }
  place(9,neck,garb[view])
  for(let j=0;j<2;j++){
   if(j===0&&armLeft||j===1&&armRight)continue
   const s=phases[j],arm=down[s===4?0:s]
   let m=arm.a
   if(a.costume==='guard')m=m.replace(/#98/,'#iV')
   const width=Math.max(...rows(m).map(l=>l.length))
   const pos=j?28-arm.x-width:arm.x
   place(pos,neck+arm.y,m,!!j,j?farInk:ink)
   pin(j?'screenRightHand':'screenLeftHand',j?27-arm.hand[0]:arm.hand[0],arm.hand[1]-lift)
  }
 }
 let face=a[view]
 // West-facing cels keep the key light on the upper left. The visor gleam,
 // hair and asymmetric fringe require local edits after the body turns.
 if(west){
  face=face
   .replace(';cCCccchcc;',';cccccCCcc;')
   .replace(';cccccchhhTh#',';cccchcchhTh#')
   .replace('##:=====:::#','##::::===+:#')
   .replace('::==:::::::#',':::::::::=:#')
   .replace(':=iiiiii=:',':viiiiii=:')
   .replace(':vIWWIIiiiV:',':viiiiiIWWI:')
   .replace(':vIWWIIIIiiVV:',':vViiiIIIWWII:')
   .replace(':iIIIIIIiiVVv:',':vVViiIIIIIII:')
   .replace(':viiiiiiiVVvv:',':evVViiiiiiiv:')
   .replace(':vVVVvvvvvvee:',':evvvvVVVVVvv:')
   .replace('!yYr!', '!rYy!')
   .replace(':VvIWIiiiiiVv:',':VviiiIIWIiVv:')
   .replace(':nNNNnnnxxx:',':xxxnnnNNNn:')
   .replace(':nNNnnnnxxXXX:',':XxxnnnnNNNnx:')
 }
 place(6,head,face)

 if(key)act(id,key,place,pin,head)
 if(cop)baton(dir,key,place,pin)
 // Foot coordinates are contact samples. The integrator should drive gait
 // from resolved ground distance, stopping the phase at an obstruction.
 const sole=side?[13,17,13,17,13][t]:[10,10,11,17,16][t]
 pin('sole',sole,25)
 pin('crown',id===3&&!rear?11:14,head)
 const events=[]
 if(t%2)events.push({tick:0,op:'step'})
 return {px,sockets,root:[14,26],events}
}
// Right-hand weapon, fixed to the belt until the draw. Neutral pose exposes
// the tip by the boot, then the shaft sweeps out and back to vertical.
function baton(dir,key,P,pin){
 if(key<=21){
  if(dir==='front'){
   P(5,17,'..# ..e .#k .#k .#e #vk #ek #k# .#.')
   pin('batonTip',5,24)
  }
  if(dir==='north'){
   P(20,17,'#.. e.. k#. k#. e#. kv# ke# #k# .#.')
   pin('batonTip',22,24)
  }
  if(dir==='east'){
   P(8,17,'.# .e #k #e #e #k .#')
   pin('batonTip',9,22)
  }
  return
 }
 if(key===22){
   P(1,17,'##..... #ee###. .#vvek ..###.')
   pin('batonTip',2,18)
 }else if(key===23){
   P(1,10,'.##.. #ve#. #vk# .#ek# .#vk# ..#ek# ..#k# ...#k# ...#*? ...#?? ....##')
   pin('batonTip',2,11)
 }else{
   P(1,6,'.##. #ve# #ek# #ve# #ve# #ek# #ve# #ek# #ve# .#k## .#*?? .#??? .#k#. .#k#. ..#..')
   if(key>=25)P(2,7,'Ai ej ej ej ev Ai ej ej')
   if(key===29)P(2,7,'je ve ve ve je ve ve ve')
   if(key===26||key===27||key===28)P(2,7,'WI ij jv jv WA ij jv jv')
   if(key===26)P(1,6,'... ... ... ..W ..j .j.')
   if(key===27)P(0,5,'...j. ....i ....W ...i. ..i.. ..j.. ...W. ....j ...A.')
   if(key===28)P(0,5,'....W ...j. ..W.. ..j.. .A... .i... .W... ..j.. .j... ..A..')
   pin('batonTip',2,7)
 }
}

const sheets=actors.map((a,id)=>{
 const frames=[],clips={}
 for(let dir of ['front','east','north','west']){
  const start=frames.length
  for(let t=0;t<5;t++){
   frames.push({name:dir+'-'+['stand','contact-a','pass-a','contact-b','pass-b'][t],ticks:t?[3,3,4,5,4][id]:[55,60,68,82,74][id],...draw(id,dir,t)})
  }
  clips[dir+' walk']=[start+1,start+2,start+3,start+4]
 }
 for(let [n,[name,ticks]]of beats[id].entries()){
   const k=20+n,view=id<=1&&k>=27?'east':'front'
   frames.push({name,ticks,...draw(id,view,0,k)})
 }
 if(id!==2)clips['standby']=[0,20]
 Object.assign(clips,dialogue[id])
 return {id:a.id,title:a.title,w:28,h:28,cols:5,frames,clips}
})
module.exports=sheets
