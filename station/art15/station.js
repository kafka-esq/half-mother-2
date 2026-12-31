// Grand Hall • all scenery is cut on the same 1px grid as the figures.
'use strict'
const {canvas}=require('./pixel')
const ink={'#':40,K:1,w:119,W:47,A:62,a:61,b:75,c:74,e:97,d:15,g:49,G:52,f:50,m:51,l:53,j:48,o:54,s:43,S:68,p:70,u:71,q:65,r:41,t:90,F:86,x:112,n:113,h:114,v:115,y:116,B:117,z:118,R:107,H:108,P:110,M:106,L:109,D:105,I:104,T:84,U:85,V:83,Y:81}
function box(C,x,y,w,h,c,rad=1){for(let i=0;i<h;i++){let a=Math.max(0,rad-Math.min(i,h-i-1));C.r(x+a,y+i,w-2*a,1,c)}}
function create(id,title,w,h,cols,base=[w>>1,h-1]){
 const frames=[],clips={}
 const place=(name,fn,opts={})=>{
  const C=canvas(w,h);fn(C)
  frames.push({name,root:base,ticks:24,sockets:{},...opts,px:C.px})
 }
 return [{id,title,w,h,cols,frames,clips},place]
}
const [goods,prop]=create('concourse-small','Lost and found',24,24,4,[12,22])
prop('leather-case',C=>C.stamp(2,6,`
......#dddddd#......
.....#baccccbb#.....
.....#c#....#c#.....
.##eee#eeeeee#eee##.
#abdccdebbbbddccdad#
#dcebcdeccccedbcdec#
#abbabedaabbddababd#
#bedbbdebbbbdebbbde#
#becbbdebbbbdebbbed#
#deaaa#baWWba#aaaed#
#dddde#ddabd#dddeed#
#bedccdebbcbdebbbde#
#bedppceccccdecbcee#
#dcbuuSeddddeddbcdK#
#ceeddddeeeeeddeeec#
.##################.`,ink),{sockets:{handle:[11,6]}})
prop('satchel',C=>C.stamp(3,7,`
........####......
......##mmff#.....
.....#g#...#g#....
....#####jjjj##...
..##llGGmmGGmfg#..
.#GmmmlGmmmGGmgg#.
.#mgffmmffmmfffg#.
#mgjgggmgffffgfgj#
#Gffgfffggggggggj#
#mgWajjjjjjjaajjg#
#fjbajmffmffbbjff#
#gjjjgggggggjjgjj#
#gjggfgffmfgggjjg#
.jjjfggggggggjjjj.
..##############..`,ink),{sockets:{handle:[12,7]}})
prop('paper-stack',C=>C.stamp(2,12,`
.....#SSSSr.........
....#qpppppqqr......
..rqpuuuuuuuppqqr...
.#pppuuSSpSSSSpprr..
.rSuSSpppupuuuppS#..
#SurpppuSSppqSSpq#r.
#SqSuSSSppuuuppSqr#.
.#pqSppppqSSSqqqpr..
..rrqqqqqSppppSr#...
......rrrqqqrr#.....`,ink))
prop('portable-radio',C=>C.stamp(4,4,`
............K...
............K...
...........K....
...........K....
....KKKKKKKK....
...KvhYYYhYKK...
...KY......hK...
..KKKKKKKKKKKK..
.KyvvvhhvyvvvhK.
.KhhhhhhhnAAanK.
.KnvvvvyynnnnnK.
.KhnnnnnhnvvYnK.
.KnvvvvvvnKKKhK.
.KhnnnnnhnyVKnK.
.KnhhhhhnnYnnnK.
.KnnnnnnnnhnhnK.
.KhYnnnnnYnnhnK.
..KKKKKKKKKKKK..`,ink),{sockets:{handle:[11,8]}})
prop('enamel-can',C=>C.stamp(8,12,`
..####..
.#Bwyy#.
.#SqpS#.
.#PLHR#.
.#wPHR#.
.#puuM#.
.#LHHM#.
.#LRMM#.
.#yBBv#.
..####..`,ink),{sockets:{centre:[12,17]}})
prop('can-tipped',C=>C.stamp(6,14,`
......####..
....##Hhyy#.
..##pLRyhhv#
.#yHpRRhvhv#
#ByPpHRMhh#.
#yBppLMH##..
.#vvLR##....
..####......`,ink),{sockets:{centre:[12,18]}})
prop('can-side',C=>C.stamp(6,15,`
.#########..
#BPHWLLHyBh.
#yHLPHHRyhy#
#vHpuHHMhhv#
#vRSpRRMvhv#
#hMMMDDDhVh.
.#########..`,ink),{sockets:{centre:[12,18]}})
prop('can-crumpled',C=>C.stamp(7,16,`
..##..##..
.#yPHHBy#.
.#vwPMhv#.
..#HRHvy#.
.#yMMMv#..
..#####...`,ink),{sockets:{centre:[12,19]}})
goods.clips['tin / tumble']=[4,5,6,5]
for(let j=4;j<=6;j++)goods.frames[j].ticks=3
prop('scarf',C=>C.stamp(3,6,`
.....#####........
..###RMHRM##......
.#HPPLHRRRRM#.....
#LPHHHRRMMHR##....
#PHHHRRMMLRRRM#...
#HMLLRMMRHMPPHM#..
#MRRMM#MHHHLLRR#..
.#####.#LHMRRMM#..
.......#HHHRRHM#..
.......#HHMPuPM#..
......#HPHPpHLM#..
......#RuppHRMM#..
.....#LRHHRRM##...
.....#HM#RM##.....
......#.#M#.......
.........#........`,ink))
prop('wilted-bouquet',C=>C.stamp(5,7,`
........RRR...
....LP.RPLH#..
..RRHLH#LHMD..
.LPHHRM#RM#gg.
.HHHMMgmffmlg.
..RR#gfGGmg#..
.gmGfmmfgf#...
...gfggm#.....
..#ufmfS#.....
..#puSpur.....
...#pupS#.....
...#Supr......
....#pq#......
....#s#.......
.....#........`,ink))
prop('green-bottle',C=>C.stamp(8,9,`
...###..
...#a#..
...#m#..
...#l#..
..#lmm#.
.#Gfmfg#
.#lmgfg#
.#luaag#
.#pSpbg#
.#mffgg#
.#Ggfgg#
.#gjggj#
..#####.`,ink))
prop('rolled-blanket',C=>C.stamp(1,11,`
...######.########....
..#mmmffggmmggggff##..
.#lGGmgjgffmmffgjgmf#.
#lmmmggfgjgggmmmjggmf#
#mmgfmjffjmmggggfgggf#
#Ggggmjgmgggfffgggfgf#
#mgjmgjgfjaaggfgjgggg#
#fgmgjgggjbbggggjgffg#
.#fggggfggjjjfggfgfg#.
..#gjjjjjggjjjjjjjg#..
...################...`,ink))
const bird=[
`..........###..
.........#vBh#.
........#vwwx#.
........#yvvhg#
........#gmmg#.
...####hVfgmj#.
..#vByyVhgggh#.
.#vvvhhhvvvv#..
#hhhnnhhyyyv#..
.##nnnnnhh##...
...#######.....
.....c...c.....
.....cb..cb....`,
`...............
...............
...............
....####.......
..##vyyv##.....
.#yBBvvhhv###..
#vvyvhhvghyBh#.
#hhhnnhvmfvwK#.
.#nnnhhhggvvv#.
..###hhhj#hh#a.
.....###....b..
.....c...c.....
.....cb..cb....`,
`.........###...
........#vBh#..
.......#vwwx#..
.......#yvvhg#.
.......#gmmg#..
..#####Vfgmj#..
.#vByyVhgggh#..
#vvvhhhvvvv#...
#hhhnnhhyyv#...
.##nnnnnhh#....
...#######.....
....c....cb....
....cb.........`,
`....##....###..
...#zy#..#vBh#.
...#Byy##vwwx#.
...#yvvh#yvvhg#
....#vvhhgmmg#.
..###hvhVfgmj#.
.#yvvhnhhggvh#.
#vhhhhnnvvyy#..
#hhnnhhhhvv#...
.####nnhh##....
.....####......
......c..c.....
......cb.cb....`]
for(let i=0;i<4;i++)prop(['pigeon-watch','pigeon-peck','pigeon-step','pigeon-ruffle'][i],C=>C.stamp(4,9,bird[i],ink),{ticks:[25,5,4,4][i],sockets:{beak:[[18,12],[17,18],[17,12],[18,12]][i]}})
goods.clips['pigeon / crumb']=[12,14,13,14,13,12,15]
// Loose furniture and wall pieces share a 48x40 cell. Middle bench unit repeats.
const [fixtures,add]=create('concourse-fixtures','Enamel, brass and leather',48,40,4,[24,38])
function seat(C,part){
 const {p,r,stamp}=C
 let a=part===0?4:0,b=part===2?44:48,w=b-a
 for(let [y,h,c]of [[13,22,40],[14,12,105],[15,6,108],[16,7,107],[21,4,106],[25,2,97],[27,3,108],[30,2,107],[32,2,97],[34,1,1]])r(a,y,w,h,c)
 for(let x=a+1;x<b-1;x++){
  const t=x%12
  if(t===0){r(x,15,1,9,105);r(x,27,1,4,106);p(x,27,109)}
  if(t===1||t===11){p(x,15,107);p(x,20,106);p(x,22,105);p(x,28,107)}
  if(t===6){p(x,19,105);p(x,20,109)}
  if(t>2&&t<10)p(x,15,109)
  if(t>=3&&t<10) p(x,27,110)
 }
 if(part!==1){
  const flip=part===2
  stamp(flip?40:0,13,`
....####
...#Abdd
...#aRHb
...#bHRc
...#bMRd
...#bRMd
...#cMRd
...#cRMe
...#cRMe
...#cDMe
..###DMe
.#Aabbbd
#Abbcca#
#bcddde#
#b#AAA##
#c#ab#..
#c#bb#..
#c#cc#..
#c#cb###
###edbdd
..#ac###
..#bb#..
..#cb#..
..#cd#..
..####..`,ink,flip)
 }else{
  for(let i of [5,41]){r(i,35,3,3,40);r(i+1,35,1,2,75)}
  p(27,18,110);p(28,17,106);p(29,17,105);p(29,18,110)
 }
}
for(let i=0;i<3;i++)add(['bench-west','bench-repeat','bench-east'][i],C=>seat(C,i),{sockets:{seat:[24,27]}})
add('station-clock',C=>{
 const {p,r,l}=C
 // Hand-cut quadrant, squared-off side bearings. Steel rim, brass fillet, porcelain dial.
 for(let j=-15;j<=15;j++)for(let i=-15;i<=15;i++){
  let h=Math.max(Math.abs(i),Math.abs(j)),v=Math.min(Math.abs(i),Math.abs(j))
  if(v>[0,1,2,3,4,5,6,7,8,9,10,10,9,8,6,3][h])continue
  let d=i*i+j*j,lit=i+j<-3
  let c=d>207?1:d>177?lit?61:74:d>151?97:d>138?lit?71:46:d>6?8:75
  p(24+i,22+j,c)
 }
 for(let [i,j]of [[0,10],[5,9],[9,5]])for(let sign of [-1,1])for(let sign2 of [-1,1]){p(24+sign*i,22+sign2*j,41);p(24+sign*j,22+sign2*i,41)}
 for(let i of [-1,1]){p(24+i*9,22,41);p(24,22+i*9,41)}
 l(24,22,17,27,40);l(24,22,28,25,40);l(24,23,28,26,40);p(24,22,61)
 for(let x of [8,38]){r(x,0,3,22,40);r(x+1,0,1,21,75);r(x-1,20,5,5,40);r(x,21,3,3,75);r(x,21,2,1,62)}
 r(22,1,5,6,40);r(23,0,3,6,75);r(21,4,7,3,40);r(22,5,5,1,61)
 r(22,8,5,1,47);r(15,11,2,1,47);p(14,12,47)
},{sockets:{pivot:[24,22]}})
add('platform-17',C=>{
 box(C,2,20,44,17,1,3);box(C,3,21,42,15,75,3);box(C,4,22,40,13,81,3);box(C,6,23,36,11,80,2)
 C.r(7,21,34,1,61);C.stamp(17,24,`
..WW...WWWWWWW
.WWW...W....WW
..WW.......WW.
..WW.......WW.
..WW......WW..
..WW......WW..
..WW.....WW...
..WW.....WW...
.WWWW....WW...`,ink)
 for(let i of [0,1])C.stamp(i?32:7,25,`
...a.....
.a.ba....
..ab.b...
.b..b.a..
..bb.ab..
....b.ba.
......bba`,ink,i)
})
add('caged-lamp',C=>{
 C.r(23,0,3,20,1);C.r(24,0,1,20,75)
 C.stamp(16,16,`
......####......
.....#abba#.....
.....#cbbd#.....
....#bbbbbc#....
...#AAaaabbc#...
..#aabbbbbccc#..
.#bbcccccccccd#.
#cddddddddddddc#
.###aaaabba####.
..#bAWwwWAbb#...
..#aWwWwwWab#...
..#bAWwwWAbb#...
..#bAAWWAAbb#...
..#caaAAaabc#...
...#bacabcb#....
...#cababbc#....
....#bbcbc#.....
.....#cdc#......
......###.......`,ink)
})
add('enamel-bin',C=>{
 C.stamp(15,16,`
....##########....
..##zBBByyvvvh##..
.#Byvvvvvvvvvhnh#.
#Bvhhhhhhhnnnnnnh#
#yhnnnnnnnnnnnnnh#
#yhhhhhhhhhhhhvhh#
.#Byyvvvhhhhhvhg#.
.#yvvhhhhhhhhhgY#.
.#yvvhhhhhhhghgY#.
.#yvvhnhhnnhghgY#.
.#yvvhBzByvhghgY#.
.#yvvhyBBvvhghgY#.
.#yvvhyyvvvhghgY#.
.#yvvhnnnhnhghgY#.
.#yvvhhhhhhhghgY#.
.#yvvhhvhghhghgY#.
.#yvvhnhhghhghgY#.
.#vvvhhhhhhhghgY#.
.#yvvvvvvvvvhvhY#.
.#vvhhhhhhhhghgY#.
.#hhnnnnnnnnnnnY#.
..##############..`,ink)
},{sockets:{mouth:[24,20]}})
add('brass-barrier',C=>{
 for(let i of [3,41]){
  C.r(i,12,4,24,40);C.r(i+1,15,2,20,75);C.r(i+1,16,1,13,61)
  box(C,i-1,10,6,6,1);box(C,i,11,4,4,75);C.r(i+1,11,2,1,62)
  C.r(i-2,35,8,3,1);C.r(i-1,35,6,1,61)
 }
 for(let i=0;i<34;i++){let y=17+Math.round(7*(1-((i-16.5)/16.5)**2));C.r(i+7,y,1,4,97);C.p(i+7,y+1,108)}
})
add('radiator',C=>{
 C.r(3,21,42,5,40);C.r(4,22,40,1,75);C.r(6,29,35,3,40)
 for(let x=7;x<42;x+=5){
  box(C,x,15,6,20,40);box(C,x+1,16,3,17,65);C.r(x+1,18,1,12,68);C.r(x+2,16,2,1,70)
 }
 for(let x of [9,37])C.r(x,35,2,3,40)
})
add('propaganda',C=>{
 const {p,r,l}=C
 r(11,3,26,25,40);r(12,3,24,25,106);r(14,3,20,25,105)
 for(let x=11;x<37;x++){let y=37-Math.floor(Math.abs(x-23.5)*.74);r(x,27,1,y-26,105);p(x,y,40);p(x,y-2,75);p(x,y-3,61)}
 for(let [y,x,w,c]of [[0,10,28,1],[1,10,28,75],[2,10,28,61],[3,10,28,97]])r(x,y,w,1,c)
 C.stamp(17,9,`
......aa......
......aa......
....aaAAaa....
...aa.AA.aa...
..aa..AA..aa..
..a..AAAA..a..
..a..AAAA..a..
..aa..AA..aa..
...aa.AA.aa...
....a.AA.a....
......AA......
......AA......
......aa......
......aa......
.a....aa....a.
..aa......aa..
....aaaaaa....`,ink)
})
add('watch-camera',C=>{
 const {r,p}=C
 r(16,0,4,22,1);r(17,0,1,21,114);r(17,16,10,4,1);r(17,17,9,1,115)
 C.stamp(9,18,`
.................########....
.............####Byyyyyvv#...
.........####BBBByyyyvvvh#...
......###zzzzByyyvvvvhhhh#...
.....#BBBBByyyvvvvhhhhhhv#...
.....#yyyyyvvvvhhhhnnnnh#....
.....#vyyyyvvvhnnnn####h#....
......#ynnnnnyn####...##.....
......#hnhhnhy##.............
.......#nRHnhv#..............
.......#nhnhh#...............
........#####................`,ink)
},{sockets:{lens:[18,27]}})
add('notices',C=>{
 const {p,r}=C
 box(C,3,5,42,32,40);r(4,6,40,29,75);r(5,7,38,27,15)
 for(let [x,y,w,h,c]of [[7,10,12,18,71],[22,8,10,13,68],[16,21,12,11,70],[30,13,10,16,71]]){
  r(x+1,y+1,w,h,40);r(x,y,w,h,c);r(x+2,y+3,w-4,2,66);p(x+4,y,107)
  for(let i=6;i<h-1;i+=2)r(x+2,y+i,w-(i%3?4:6),1,c-3)
 }
})
// Each 48px bay carries a half-pier on both sides. The view beyond
// the arch changes, while the sill, pilaster and floor base register.
const [bays,bay]=create('concourse-bays','The old terminus',48,80,4,[24,79])
function window(C,index){
 const {r,l,p,px}=C
 
 r(0,0,48,80,49)
 for(let y=1;y<76;y+=8){r(0,y,48,1,50);for(let x=0;x<48;x++)if((x+y*2)%17===1)p(x,y,49)}
 r(0,0,48,3,48);r(0,3,48,2,50);r(0,5,48,1,51)
 for(let x=4;x<44;x++){
  for(let y=5;y<56;y++){
   const k=Math.max(0,Math.abs(x-23.5)-.5),d=k*k+(y<26?(26-y)**2:0)
   if(d>475)continue
   let c=d>410?48:d>381?52:d>337?50:d>300?48:y<22?84:y<33?85:y<39?86:y<48?79:110
   p(x,y,c)
  }
 }
 let k=index*43
 for(let x=7;x<41;x++){
  let a=Math.floor((x+k+2)/6)
  let Y=41-[2,1,4,3,6,3,1,4,2,3,7,5,0,5,3][a%15]
  for(let y=Y;y<=54;y++)p(x,y,y===Y?84:116)
 }
 if(index===1){
   r(24,19,4,27,83);r(22,25,8,20,83);r(21,34,10,12,83);r(27,15,1,26,82);r(24,18,1,15,84);r(25,21,1,13,84);r(26,18,1,16,83);r(27,12,1,14,83);r(23,29,1,6,84)
   r(28,30,1,14,82)
 }else if(index===3){
   r(10,30,5,16,66);r(12,23,1,9,66);r(11,26,3,5,66);r(9,32,7,2,66);p(12,31,79)
 }else if(index===0){l(9,29,22,37,83);r(11,20,1,16,83);l(10,27,22,29,83)}
 for(let i=0;i<4;i++){
  let x=7+i*9,y=41+(i+index*2)%3*2
  let c=[109,75,108,66][(index+i)%4]
  r(x,y,9,15-(y-41),69)
  r(x,y,9,2,c);r(x+2,y-1,6,1,c);r(x+7,y+2,2,13-(y-41),67)
  for(let j=y+3;j<54;j+=4)for(let a=1;a<7;a+=3)r(x+a,j,2,2,(j+x+a)%5?66:79)
  if(i===0||i===2)r(x+3,y-3,1,3,c)
 }
 for(let x=7;x<=40;x++)for(let y=9;y<=53;y++){
    let d=(x-23.5)**2+(y<26?(26-y)**2:0)
    if(d>292)continue
    if((x+y*2+index*8)%31<2&&y<35)p(x,y,86)
    if(y===25||y===39||x===17||x===30||(y<25&&(x===23||x===24)))p(x,y,50)
    if(y===26||y===40)p(x,y,51)
    if(y<25&&Math.abs(Math.hypot(x-23.5,25-y)-9)<.6)p(x,y,50)
 }
 r(0,54,48,1,48);r(0,55,48,3,52);r(0,55,48,1,54);r(0,58,48,2,49);r(0,60,48,17,50)
 for(let x=5;x<43;x+=10){
   r(x,61,9,12,49);r(x+1,62,7,11,50);r(x+1,72,7,1,51)
 }
 r(0,74,48,2,49);r(0,76,48,4,48);r(0,76,48,1,51)
 for(let i of [0,1]){
  function band(y,colors,n=1){for(let a=0;a<n;a++)colors.forEach((c,t)=>p(i?47-t:t,y+a,c))}
  band(0,[49,49,50,49,48],80)
  band(6,i?[51,51,52,51,49,48]:[51,50,49,48,48,48],55)
  band(0,[48,49,49,50,49,48,48],5)
  for(let y of [4,8,51,58,74]){
   band(y,[52,52,52,52,52,52,51,48])
   band(y+1,[50,51,51,50,50,50,49,48])
   band(y+2,[49,49,49,49,49,49,48])
  }
  band(61,i?[51,52,51,50,50,49,48]:[51,50,50,50,49,49,48],13)
  band(77,[49,49,49,49,49,49,49,48,48],2)
  band(79,[48,48,48,48,48,48,48,48,48])
 }
}
for(let i=0;i<4;i++)bay(['roofs','citadel','courtyard','steeple'][i],C=>window(C,i))
const [booth,kiosk]=create('concourse-kiosk','Tickets and departures',64,72,2,[32,70])
function ticket(C,shut){
 const {r,p,l}=C
 box(C,4,18,56,52,1,3);r(5,23,54,43,97)
 for(let x of [7,19,43]){
  let w=x===19?22:13
  r(x,26,w,36,105);r(x+1,27,w-2,34,15)
  r(x+1,53,w-2,9,106);r(x+1,54,w-2,1,107)
  r(x+2,56,w-4,5,105)
 }
 for(let x of [5,17,44,56]){
  r(x,24,3,43,40);r(x+1,25,1,40,75);r(x,46,3,1,62);r(x,63,3,3,75);r(x,63,2,1,61)
 }
 for(let [x,y,w,h,c] of [[8,30,7,11,69],[9,43,7,8,70],[46,29,9,14,68],[45,44,7,11,71],[50,39,7,9,70]]){
   r(x,y,w,h,c);for(let t=2;t<h-1;t+=2)r(x+1,y+t,w-2-t%3,1,66)
 }
 box(C,20,25,24,27,40,5);box(C,21,26,22,24,75,5);box(C,22,27,20,23,1,5)
 for(let i=0;i<5;i++)r(23+4*i,31,1,17,75)
 r(22,35,20,1,61);r(22,36,20,1,74)
 if(shut){for(let y=31;y<50;y+=3){r(22,y,20,2,50);r(22,y,20,1,51)}r(22,48,20,2,49)}
 else{
  box(C,26,41,12,10,61,3);box(C,27,42,10,10,1,3)
  C.stamp(27,24,'....##.... ....#b.... ...#bc#... ..#abaa#.. .#aaAAab#. #abAWWbbc# ###AWwa### ...aAAa... ....ab....',ink)
  r(24,48,5,3,69);p(24,48,78);r(36,49,4,1,71)
 }
 r(18,51,28,3,1);r(17,50,30,1,75);r(19,50,24,1,61);r(19,51,24,1,74)
 r(6,66,52,2,40);r(7,66,50,1,74)
 const ends=[22,18,15,13,11,9,7,6,5,4,3,3,2,2]
 ends.forEach((v,i)=>{
  let y=7+i
  for(let x=v;x<64-v;x++){
   const rib=Math.round((x-31.5)/(i+11)*4)
   let c=i===0||x===v||x===63-v?40:i===1?52:i>11?49:x<26?51:50
   if(x>v+1&&x<62-v&&i>2&&i<13){
    if(rib%3===0)c=49
    if(x===Math.round((i+11)*Math.round((x-32)/(i+11)*1.3)/1.3+31))c=52
   }
   p(x,y,c)
  }
 })
 r(0,20,64,4,1);r(1,20,62,1,52);r(2,21,60,1,50);r(4,23,56,1,75)
 C.stamp(28,0,'...##... ..#Aa#.. ..#ab#.. ...##... ..#ba#.. .#aabb#. #Aceecc# #abbbcc#',ink)
 box(C,26,14,12,12,1,4);box(C,27,15,10,10,75,3);box(C,28,16,8,8,97,2)
 C.stamp(29,17,'..A... ..Aa.. .AaA.. aA.Aa. A..Aa. ....A.',ink)
}
for(let i=0;i<2;i++)kiosk(i?'after-hours':'open',C=>ticket(C,i),{sockets:{counter:[32,50]}})
module.exports=[goods,fixtures,bays,booth]
