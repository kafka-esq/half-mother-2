{
 // The two playable outfits are generated together in hero12.js.
 const tones={'#':1,k:113,d:114,s:115,g:116,G:117,W:118,w:119,
  r:74,R:59,o:60,O:61,Y:62,y:63,F:79,f:78,p:77,e:75,a:41,A:89,b:83,h:40}
 // The lab coat hangs past the knees. The chromed rims and high dome
 // repeat the same silhouettes from the station video terminal.
 const scientist=[]
 const skull=[`
.....######.....
...##FFFFff##...
..#FFFffffffp#..
..#Ffffffffff#..
.#GffffppffffG#.
.#gssfffffssfg#.
.##############.
#p#wGkG##GkGw#p#
#f#ffkf##fkff#f#
#ep####ff####pe#
.##pfffppeffp##.
...#pffffffp#...
...#ppfhhfpp#...
....#ppffpp#....
.....######.....`,`
.....######.....
...##FFFFff##...
..#FFFffffffp#..
..#Gffffffffg#..
.#GGgffffffggg#.
.#sggggggggggs#.
.#ssssggggssss#.
#pssssssssssssp#
#fsssdssssdsssf#
#epdsddddddddpe#
.##dddddddddd##.
...#pppppppp#...
...#pppppppp#...
....#ppffpp#....
.....######.....`,`
.....######.....
...##FFFFff##...
..#FFFffffffp#..
.#Gffffffffff#..
.#GGgffffffff#..
.#sgggffffpps#..
.#ssg##########.
.#ssfpff#GwGkG#.
.#ssfeff#fffkf#.
..#dppfp######p#
..#dfffffffepp#.
...#pffffffff#..
....#ppffhhfp#..
.....#ppfppp#...
......######....`]
 for(let f=0;f<4;f++){
  start(28,28,0)
  const mirror=f==1
  stamp(6,16,f<2?`
.....#WGgg#.....
....#WWWWGG#....
....#WWGwwG#....
....#WGGwwG#....
....#GggwwG#....
....#ffpwwG#....
....#pppWWG#....
....##GGGGg#....
.....#skssk#....
.....#skssk#....
.....#kddkkd#...
.....########...`:f==2?`
....#WpkkpW#....
...#wGWdkWGw#...
..#wwGWbkGWWG#..
..#wWGWbkGssG#..
..#wGWGkkGWGG#..
..#fpWWdkWWfp#..
..#ppWWdgWWpp#..
...##GGggGG##...
....#ss##ss#....
....#ds##ds#....
...#kdk##kdk#...
...####..####...`:`
....#GWWWWG#....
...#wGGGGGGw#...
..#wwWWwwWWGG#..
..#wGGWWWWWGG#..
..#wGGWWWWWGG#..
..#fpGWWWWWfp#..
..#ppGWWWWWpp#..
...##GGggGG##...
....#ss##ss#....
....#ds##ds#....
...#kdk##kdk#...
...####..####...`,tones,mirror)
  stamp(6,2,skull[f<2?2:f-2],tones,mirror)
  scientist.push(a)
 }
 emit('kleinerWalk',Buffer.concat(scientist))
 // Folded hooks, alternate leading foreleg, spring with tucked rear legs.
 const critter=[]
 const shell={...tones,T:72,t:14,l:43,L:44,V:45,v:69,z:98}
 for(let [i,pose] of [`
........#######.....
......##VvvvLLL#....
.....#VvvLLLLLlt#...
....#vLLLlLLlllt#...
.##.#lLlttllttlt#...
#tT#TlltttttTttT#...
#T#TTttTzzTTTzTt###.
#T.#Tt##zzzz##TT#tT#
#..#tt#.#zz#..#tT#T#
...#TT#..##...#TT#.#
...#T#........#T#...
....#..........#....`,`
........#######.....
......##VvvvLLL#....
.....#VvvLLLLLlt#...
....#vLLLlLLlllt#...
....#lLlttllttlt###.
..##TlltttttTttT#tT#
.#tTTttTzzTTTzTtT#T#
.#T#Tt##zzzz##TT#..#
.#T#tt#.#zz#.#tT#...
..##TT#..##..#TT#...
..#T#.........#T#...
..##..........##....`,`
........#######.....
......##VvvvLLL#....
.....#VvvLLLLLlt#...
....#vLLLlLLlllt#...
....#lLlttllttlt#...
...#TlltttttTttT#...
.##TTttTzzTTTzTt###.
#tT#Tt##zzzz##TT#tT#
#T.#ttT##zz##TtT#.T#
.#..#TT#.##.#TT#..#.
.....##......##.....`].entries()){
  start(20,16,0)
  stamp(0,i==2?0:4,pose,shell)
  critter.push(a)
 }
 emit('lamarr',Buffer.concat(critter))
 const portraits=[]
 const face={...tones,'#':112,q:75,z:76}
 const span=(y,rows,c)=>rows.forEach(([x,X],i)=>r(x,y+i,X-x+1,1,face[c]))
 for(let frame=0;frame<3;frame++){
  start(44,44,50)
  span(31,[[12,30],[11,31],[9,33],[7,35],[5,37],[3,39],[2,41],[1,42],[0,43],[0,43],[0,43],[0,43],[0,43]],'#')
  span(33,[[13,29],[10,32],[8,34],[6,36],[4,38],[3,40],[2,41],[1,42],[1,43],[0,43],[0,43]],'G')
  span(34,[[14,28],[11,31],[9,33],[7,35],[5,37],[4,38],[3,39],[3,39],[3,39],[3,39]],'W')
  stamp(9,33,`
....ggWWWppppppppWWGgg....
...gWwwwWGbkkkkbGwwwWGg...
..gWwwwWWGbkkkkbGWwwwWGg..
.gWwwwWWGgbbkkbbgGWwwwWGg.
.GwwwWWGgGbkkkkbGgGWwwwWG.
.GwwWWGgWGbbkkbbGWgGWwwWG.
..gGwwgWWGbbkkbbGWWgwwGg..
...gwwwWWGbbkkbbGWWwwwg...
...gwWwwwGgbkkbgGwwWWwg...
...gWWWwwwGbkkbGwwwWWWg...
....gWWWwwGbkkbGwwWWWg....`,face)
  stamp(31,38,'..##.. .#dd#. gdodgG gGGGGg .gWWg. .gggg.',face)
  const edge=[[17,27],[14,30],[12,32],[10,34],[9,35],[8,36],[7,37],[7,37],[6,38],[6,38],[5,38],[5,38],[5,38],[5,38],[5,38],[5,38],[5,38],[5,38],[6,38],[6,38],[6,38],[7,38],[7,37],[8,37],[9,37],[10,36],[11,36],[12,35],[13,34],[14,33],[16,32],[17,31],[19,29],[21,27]]
  span(1,edge,'#')
  span(2,edge.slice(1,-1).map(([x,X])=>[x+1,X-1]),'p')
  span(2,edge.slice(1,-2).map(([x,X],i)=>[x+(i<8?3:6),X-1]),'f')
  span(3,[[16,25],[14,21],[13,17],[12,14]],'F')
  span(9,[[8,10],[7,11],[6,11],[6,11],[6,12],[6,12],[6,12],[6,11],[6,11],[6,11],[7,11],[7,11]],'s')
  span(9,[[8,10],[7,10],[7,10],[7,10],[7,10],[7,9],[7,8]],'G')
  span(10,[[35,37],[35,37],[35,37],[35,37],[36,37]],'s')
  stamp(4,18,`
..####g.
.#pffpp.
#pfzzfp.
#fpqzpp.
#fpqpzp.
#pppppp.
.#ppppp.
..###pp.`,face)
  r(18,10,10,1,77);r(26,12,5,1,77)
  stamp(13,frame==1?13:14,'..sssss.. .ssggggs. ss.......',face)
  stamp(29,14,'..ssss.. .sgggss. ......ss',face)
  stamp(7,17,`
...#############....##########..
###kgGGGGGGGGGgk####gGGGGGGGGg#.
...#gwwWFFFFFfg#ppppgwwWFFFFfg#.
...#gwwFFFFFFfg#ppppgwFFFFFFfg#.
...#gwFFFFFFFfg#ffffgFFFFFFFfg#.
...#gFFFFFFFffg#pfffgFFFFFFffg#.
...#gffffffpppg#pfffgfffffpppg#.
....#ggggggggg#ppfpf#gggggggg#..
.....#########pppppfp########...`,face)
  for(let x of [16,31]){
   if(frame==2)stamp(x-2,21,'#...# .###.',face)
   else stamp(x,19,'## s# ## ## ##',face)
  }
  stamp(22,21,`
..pF..
..pFF.
..pFFp
.pfFFp
pffppp
.ppqq.`,face)
  stamp(15,26,'pp............... .qp............p. ..pp..........pp.',face)
  if(frame==1)stamp(20,28,'hhFFFFFh .hhhhhh. ..qooq..',face)
  else stamp(21,28,'.......h hhhhhhh. ..pppp..',face)
  portraits.push(a)
 }
 emit('kleinerPortrait',Buffer.concat(portraits))
}
