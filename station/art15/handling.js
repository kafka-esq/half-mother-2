// Side-on can study. Frames through "send" include the prop. It is free on "release".
// Link points and projection remain integer throughout the transaction.
const {canvas}=require('./pixel'),{drawHead,coat,paint}=require('./hero')
const goods=require('./station')[0]
const can=goods.frames[4].px.slice(12,22).map(r=>r.slice(8,16))
// tick count, shoulder pivot, head origin, wrist, ground/hand/released, can top left, leg, gaze
const beats=[
 ['watch',  19,12,20, 4,5, 12,25,0,24,20,0,0],
 ['spot',    6,12,20, 4,5, 12,25,0,24,20,0,1],
 ['hinge',   4,13,21, 5,6, 15,26,0,22,20,1,1],
 ['reach',   3,14,23, 7,8, 18,27,0,21,20,2,1],
 ['close',   4,14,23, 7,8, 21,26,1,20,20,2,1],
 ['load',    4,13,22, 6,7, 20,24,1,19,18,1,1],
 ['lift',    3,12,20, 5,5, 20,21,1,19,15,0,0],
 ['settle', 13,12,20, 4,5, 20,22,1,19,16,0,0],
 ['check',  12,12,20, 4,5, 20,22,1,19,16,0,1],
 ['gather',  5,11,21, 3,6, 18,23,1,17,17,1,0],
 ['coil',    4,10,21, 2,6, 16,23,1,15,17,3,2],
 ['drive',   2,13,21, 5,6, 21,22,1,20,16,3,0],
 ['send',    2,15,20, 7,5, 24,19,1,23,13,4,0],
 ['release', 3,16,20, 8,5, 26,17,2,26,10,4,0],
 ['extend',  4,16,21, 8,6, 25,19,2, 0, 0,4,0],
 ['drop',    5,14,21, 6,6, 20,23,2, 0, 0,3,0],
 ['recover', 9,12,20, 5,5, 15,25,2, 0, 0,0,0],
 ['rest',   22,12,20, 4,5, 12,25,2, 0, 0,0,0]
]
// Scanlines use a local origin and leading transparent dots. Each row ends at
// the final coloured pixel. Nothing is auto-traced, rotated or interpolated.
const cloth={...coat,w:77,s:109,n:113}
function patch(C,x,y,picture){
 const rows=picture.trim().split(/\s+/),w=Math.max(...rows.map(r=>r.length))
 C.stamp(x,y,rows.map(r=>r.padEnd(w,'.')),cloth)
}
// Back arm moves away from the ribs while the lead elbow extends. The
// narrow cuff and one subdued skin cluster disappear behind the returning hip.
const far={
 11:[6,19,8,21,`
   .....###
   ..###aab#
   .#wsnaaab#
   .#ggnaaa#
   ...####`],
 12:[4,18,6,20,`
   .......####
   ..#####aba#
   .#wwnaabbaa#
   .#sgnaaaa#
   ..######`],
 13:[3,18,5,20,`
   ..###...
   .#wwn######
   .#fsnaabbbaa#
   ..##naabbbba#
   ....######`],
 14:[3,19,5,21,`
   ..###
   .#wwn######
   .#fsnaabbbaa#
   ..##naabbba#
   ....######`],
 15:[4,19,6,21,`
   .....####
   ..###aaba#
   .#wwnaabaa#
   .#sgnaa##
   ..####`],
 16:[6,20,8,22,`
   ....###
   ..##na#
   .#wsna#
   .#sgn#
   ..###`]
}
// Profiles from the collar to the belt. A single top light on the sleeve
// continues the field jacket palette. The lower edge rolls into the waistband.
const backs={
 2:[7,19,`
   ....#####
   ...#cbbaa#
   ..#bccbbba#
   .#bccbbbaa#
   #bcbbaaaaa#
   #bbbaaaaa#
   .#nxxxxxx#
   ..######`],
 3:[7,21,`
   .....#####
   ...##bcbaa#
   ..#bcbbbbaa#
   .#bcbbbaaab#
   #bbbaaaaa##
   #baaxxxx#
   .###`],
 4:3,
 5:[7,20,`
   .....#####
   ...##bcbaa#
   ..#ccbbbba#
   .#ccbbaaba#
   #bbbaaaab#
   #aaxxxxx#
   .#######`],
 6:[8,18,`
   ...#####
   ..#bcbaa#
   .#ccbbbba#
   #bcbbbbaa#
   #cbbbaaba#
   #bbbbabaa#
   .#aaaaaa#
   .#xxxxxx#`],
 7:6,8:6,
 9:[7,19,`
   ...#####
   ..#bcbaa#
   .#ccbbbba#
   #bcbbbbaa#
   #cbbbaaba#
   #bbbbaba#
   .#axxxxa#
   ..#####`],
 10:[6,19,`
   ...#####
   ..#bcbaa#
   .#ccbbbba#
   #bcbbbbaa#
   #cbbbaaba#
   .#bbbaba#
   .#xxxxxx#
   ..#####`],
 11:[7,19,`
   .....#####
   ....#bcbaa#
   ...#bcbbbba#
   ..#bcbbbbaa#
   .#bbbbbbaaa#
   #bbbbaaaaa#
   .#xxxxxxx#
   ..#####`],
 12:[7,18,`
   ......######
   .....#bccbaa#
   ....#bccbbbba#
   ...#ccbbbaaba#
   ..#bcbbbaaaa#
   .#cbbbbaaa##
   #bbbbbaaa#
   .#xxxxxx#`],
 13:[7,18,`
   .......######
   ......#bccbaa#
   .....#bccbbbba#
   ....#ccbbbaaa#
   ...#ccbbbaaa#
   ..#cbbbaaaa#
   .#bbbbbaa##
   .#xxxxxx#`],
 14:[7,19,`
   .......######
   ......#bccbba#
   .....#bcbbbbaa#
   ....#cbbbbaaa#
   ..##bbbbaaaa#
   .#bbbbaaaa##
   .#xxxxxx#`],
 15:[7,19,`
   ......#####
   .....#bcbaa#
   ....#ccbbbba#
   ...#ccbbbaaa#
   ..#ccbbbaaa#
   .#bbbbaaaa#
   .#xxxxxx#
   ..#####`],
 16:[8,18,`
   ...######
   ..#bcbaaa#
   .#ccbbbba#
   .#cbbbaac#
   .#bbbaacc#
   .#bbbaac#
   .#abbaa#
   .#xxxxx#`]
}
// Near sleeve. The top of each cap is offset below the face. A few frames
// foreshorten the forearm over the chest while the can leaves the hand.
const sleeve={
 2:[10,20,`
    ..###
    .#dcb#
    #dccb#
    #ccba#
    #cbba#
    #bbban#
    .#aaan#
    ..####`],
 3:[11,22,`
    ..###
    .#dcb#
    #dccb#
    #ccbba#
    #cbbba###
    .#bcbban#
    ..#aaan##
    ...####`],
 4:[11,22,`
    ..###
    .#dcb#
    #dccb#
    #ccbba#####
    .#ccbcbbban#
    .#bbbbbban#
    ..#aaaa###
    ...####`],
 5:[11,21,`
    .####
    #dccb#..##
    #dcccb##ban#
    .#ccbcbbban#
    .#bbbbbaa##
    ..#aaaa##
    ...####`],
 6:[10,20,`
    .#dcb#..####
    .#dccb###bn#
    ..#ccbcccban#
    ...#bbbbba##
    ....#aaa##
    .....###`],
 7:[10,20,`
    .#dcb#...##
    .#dccb###bn#
    ..#ccbcccban#
    ..#bcbcbbba#
    ...#bbbbba#
    ....#aaa##
    .....###`],
 8:7,
 9:[9,21,`
    .#dcb#..##
    #dccb###bn#
    #ccbcccban#
    .#bbbbbaa#
    ..#bbbaa#
    ...#####`],
 10:[8,21,`
    .#dcb#..#
    #dccb###n#
    #ccbcbbbn#
    #cbbbbba#
    .#bbaa##
    ..####`],
 11:[11,21,`
    .#dcb#..###
    .#dccb##cbn#
    ..#cccccban#
    ...#bbbbaa#
    ....#aaa##
    .....###`],
 12:[13,18,`
    .........###
    ........#cbn#
    ..######ccbn#
    .#dcccccbbba#
    .#ccbbbbbaa#
    ..#aaaa###
    ...####`],
 13:[14,16,`
    ...........##
    .........##bn#
    ........#ccbn#
    ......##ccbb#
    ..####cccbaa#
    .#ddcccbaa##
    .#ccbbbaa#
    ..#aaaa##
    ...####`],
 14:[14,18,`
    ..........##
    ........##bn#
    .......#ccbn#
    ..#####cccba#
    .#ddccccbba#
    .#ccbbbbaa#
    ..#aaaa##
    ...####`],
 15:[12,21,`
    ..###..###
    .#dcb##cbn#
    .#dcccbbbn#
    ..#cbbbba#
    ...#aaaa#
    ....####`],
 16:[10,20,`
    .###
    #dcb#
    #dccb#
    #ccba#
    .#bban#
    .#aban#
    ..###`]
}
function key(table,t){return typeof table[t]==='number'?table[table[t]]:table[t]}

function make(t){
 let C=canvas(36,32),{stamp,blit}=C
 let [name,ticks,sx,sy,hx,hy,x,y,phase,tx,ty,k,look]=beats[t]
 const events=[]
 // Set the stance before drawing the far sleeve. Preserve the sole line.
 let sole=[10,29]
 if(k===0)blit(paint(0,2,0).px.slice(20,26),2,24)
 else if(k===1||k===2){
   stamp(5,24,k===1?
   '.#bbbbbbb#.. .#abbbabbb#. .#bab##abb#. .#xxj##xij## #kiij##kiij# #####.######':
   '..#bbbbbb#... .#baabbbab#.. #bab###bbab#. #jxj#..#ii##. #kiij#.#kiij# #####..######',coat)
   sole=[7,29]
 }else{
   stamp(3,24,k===3?
   '...#baabbb#...... ..#bba##bba#..... .#baa#..#bbb#.... .#ji#....#ij##... #kiij#...#kiij#.. #####....######..':
   '....#bbbbbab#.... ...#bab##baab#... ..#aba#..#bab#... .#xjj#....#ji##.. #iiij#....#kiijj# #####.....#######',coat)
    sole=[6,29]
 }
 if(t===0||t===1||t===17)blit(paint(0,2,0).px,2,4)
 else{
  if(far[t]){
    const [u,v,,,art]=far[t]
    patch(C,u,v,art)
  }
  patch(C,...key(backs,t))
  patch(C,...key(sleeve,t))
 }
 // The beard covers the sleeve. Only the fingers cross the can.
 drawHead(C,2,hx,hy,false,look===2)
 if(look===1){
   stamp(hx+8,hy+8,'ihhhig fhWhhg fhW#fg .rsgr.',{i:117,h:79,g:113,f:78,W:119,'#':112,s:77,r:105})
 }
 if(phase<2)blit(can,tx,ty)
 if(t!==0&&t!==1&&t!==17){
   patch(C,x-1,y-2,t===13||t===14?'.## #hh## #fff# #gg# .##':'.## #hf# #ff# #gg# .##')
 }
 let sockets={hand:[x,y],crown:[hx+8,hy],sole}
 if(far[t])sockets.freeHand=far[t].slice(2,4)
 if(phase===1||t===13)sockets.prop=[tx+4,ty+5]
 if(t===4)events.push({tick:0,op:'attach',socket:'prop'})
 if(t===13)events.push({tick:0,op:'release',socket:'prop'})
 return {name,ticks,px:C.px,root:[12,30],sockets,events,canOwner:['ground','hand','free'][phase]}
}
const frames=beats.map((_,i)=>make(i))
module.exports=[{id:'gordon-can',title:'Gordon / the can',w:36,h:32,cols:6,frames,clips:{'Lift and throw':frames.map((_,i)=>i),'Pick up':[0,1,2,3,4,5,6,7,8],'Throw':[7,9,10,11,12,13,14,15,16,17]}}]
