// The parish. All anchors are authored in LCD coordinates. Zero is a cutout.
// Field art faces right except the undead, which lead with the left shoulder.
;(()=>{
const ink={
 '#':1,z:112,k:113,n:114,g:115,G:116,m:117,w:118,W:119,
 u:40,v:41,V:42,b:97,B:72,t:43,T:44,f:45,F:46,h:47,
 d:120,D:121,r:122,R:123,o:60,O:61,y:62,Y:63,a:74,A:75,
 s:65,S:66,j:67,J:68,e:69,E:70,i:50,I:51,c:52,C:53,L:54,
 x:81,X:82,Z:83,p:107,P:108,M:109,l:110,q:111
}
const draw=(x,y,s,flip=false)=>stamp(x,y,s,ink,flip)
const series=(name,X,Y,N,paint,bg=0)=>{
 let atlas=[]
 for(let f=0;f<N;f++){start(X,Y,bg);paint(f);atlas.push(a)}
 emit(name,Buffer.concat(atlas))
}
function mirror(){for(let i=0;i<h;i++)a.subarray(i*w,i*w+w).reverse()}
const saint=`
......######......
....#bTffffTb#....
...#tffffffffT#...
..#tfffFFfffffT#..
..#TffFfffffffT#..
..#VffTTffTTffV#..
..#ufbbuTfubbTu#..
.#TufffTfffffTuT#.
.#fTuf#ffff#fuTf#.
.#tTuf#fFFf#fuTT#.
..##uTTfllfTTu##..
...#uvvubbuuvu#...
...#vuuFhhFuuu#...
....#vuuuuuuu#....
.....#vVuuvu#.....
......##uu##......
........##........`
const profile=`
......######.....
....#bTffffTb#...
...#tffffffffT#..
..#tfffffFhfffT#.
..#TffffFfffffT#.
..#VvTfffffffff#.
..#vuvTffffbuuT#.
..#uuTTuffffffT#.
..#uTftuffff#ff#.
..#uTTtuffff#flf#
...##buuTfTffTTt#
....#uuuvuuuuu##.
....#uvuuuFhhFu#.
.....#uVvuuuuu#..
......#uuuvvuu#..
.......##uuuu#...
.........####....`
const soutane=`
..##########..
.#gn#bnnnb#gn#.
#nnkbnyynkbkkn#
#nkkkbyyubkkkz#
#knkkkyykkknkz#
#knkkyyyykknkz#
#zkkkkOykkkkzz#
#uBBBBByBBBBuu#
#uBB#BB#BB#Buu#
#knkknnkkknkkz#
#knkznnkkznkkz#
#knkzkkkzzkkzz#
#kkzzkkzzzkzzz#
.############.`
const shoes=`
.xx#.xx#.
#kk#.#kk#
#gg#.#ng#
#nn#.#nn#
####.####`
series('kkPriest13',32,32,15,f=>{
 const stride=f>=4&&f<12,aim=f===12||f===13,wave=f===14,toss=f===3,i=f%4,
 dy=stride&&i%2?-1:f===13?1:0,dx=aim?(f===13?-4:-2):0
 if(stride){
   let [left,right,ly,ry]=[[-4,5,0,0],[-3,1,-2,0],[5,-4,0,0],[1,-3,0,-2]][i]
   draw(13+right,26+ry,`.###.. #zz##. #kkkn# #zzzz# .####.`)
   draw(13+left,26+ly,`.###.. #nk##. #ggnn# #knnk# .####.`)
 }else draw(12+dx,26,shoes)
 if(aim||stride)draw(17+dx,15+dy,`###.. #n##. #nn#.. #kn#.. #kkT#. .#ff# .###.`)
 if(wave||toss){
  draw(21, (wave?5:10),wave?`
 .....#..
 ...##f#.
 ..#TffT#
 ..#fffT#
 ...#TT#.
 ..#ugk#.
 ..#nnk#.
 .#knn#..
 #knnk#..
 knnk#...
 knk#....
 kk#.....`:`
 .......##..
 ......#ff##
 .....#ffFf#
 ....#gTffT#
 ...#ngkTT#.
 ..#nnnk##..
 .#knnk#....
 #knkk#.....
 nkk##......
 kk#........`)
 }
 draw(9+dx,14+dy,soutane)
 if(stride||aim){
   r(11+dx,16+dy,8,5,113)
   draw(14+dx,17+dy,'nkkkby nkkkOy kkkkby kkkkky')
   draw(10+dx,1+dy,profile)
   if(!aim){
    let sx=[-1,0,1,0][i]
    draw(9+sx,16+dy,`..###. .#gnn# .#nnk# #gnnk# #nnkk# #nkk#. #kkk#. #fft#. #TfT#. .###..`)
    draw(5+sx,19+dy,`##......................
    #AB##..................
    #AaBB########.....#..#.
    .##aaBBGmGgnn##########
    ...##TfTkkkknnngnnnngn#
    ....#TfT#.##TffT######.
    .....###....###........`)
   }else{
    draw(6+dx,15+dy,`....###. ...#nng# ...#knn# ..#nnnk# ..#kkkk# ...####.`)
    draw(7+dx,14+dy,`.......#.........#....#...
 .......##################
 .######gmGGnnnggngggngnmk#
 #AaABBiggnnkkiiiiinkkkkk#
 #aaBBBuukk#BaaaaBB#######
 ######ff##.##Tff##.......
 .....#TT#...#fTT#........
 ......##.....###.........`)
    if(f===13)draw(24,11,`y.....O. .y..oy.. .yOyY... ..YYhyOy ..YhYY.. .OYhyO.. y.yO.y.. ..o...O.`)
   }
   if(f>=8&&f<12)mirror()
 }else{
   if(!wave&&!toss)draw(21,16,`.##.. #gn#. #nn#. #nnk# #nkk# #kkk# #TfT# .#t#. ..#..`)
   draw(6,16,`..##. .#gn# .#nn# #gnn# #nnk# #kkk# #ffT# .#T#. ..#..`)
   draw(5,12,`##.. #g#. #n#. #n#. #n#. #n#. #n#. #n#. #k#. #k#. #ff# #Tf# #A## #a#. #B#. #B#. ##..`)
   draw(7,1,saint)
   if(f===1)draw(12,9,'ff....ff uu....uu')
   if(f===2||f===14||f===3)draw(13,13,'uFhhFu udrrdu .uPPu.')
   if(f===14)draw(12,9,'bu....ub ff....ff')
 }
})
series('kkPriestPortrait13',44,44,3,f=>{
 // Priest looks into the text. Warm bounce under a cold skylight.
 for(let i=0;i<44;i++)r(0,i,44,1,i<13?48:i<31?49:50)
 draw(0,30,`
 ............###################.............
 .........###gggnkkkkkkkknnnnnng###..........
 .......##mggggknnBBnnnkkknnnnnnnng##........
 .....##GgggggnkkkknBkkkkkBBknnnnnnnn##......
 ....#GggnnnngnkkkkknBkkkBkkknnnggggnn#......
 ...#gnnnnnnnnnkkkkkknBkBkkkknnnnnnnnnn#.....
 ..#gnnnnnnknnkkkkkkkkkykkkkkkkkknnnnnnn#....
 ..#gnnnnnnknkkkkkkkkkyYykkkkkkkknnnnnnn#....
 .#gnnnnnnknkkkkkkkkkkyYykkkkkkkkknnnnnnn#...
 .#gnnnnnnknkkkkkkkkyYYYYYykkkkkkknnnnnnn#...
 #gnnnnnnnknkkkkkkkkOOOYYOOkkkkkkkknnnnnnn#..
 #gnnnnnnknkkkkkkkkkkkyYOkkkkkkkkkknnnnnnn#..
 #nnnnnnnknkkkkkkkkkkkyYOkkkkkkkkkknnnnnnnn#.
 #nnnnnnnknkkkkkkkkkkkOYOkkkkkkkkkkknnnnnnn#.`)
 draw(4,1,`
 ............############............
 .........###tTffffffffTT###.........
 .......##tTfffffffffffffffT##.......
 ......#tTfffffffffffffffffffT#......
 .....#tTffffffffFFFFfffffffffT#.....
 ....#tTffffffffFFhhFFfffffffffT#....
 ...#tTffffffffFFhhFFFFfffffffffT#...
 ..#bTfffffffffFFFFFFFffffffffffft#..
 ..#tTfffffffffffffffffffffffffffT#..
 .#btTffffffffffTTTTTTTTffffffffffT#.
 .#BtTfffffffTTTffffffffTTTfffffffT#.
 .#vvVtTfffffffffffffffffffffffffTV#.
 .#VvuvtTfffffTTffffffffffTTfffffTv#.
 .#vuuuVTffbbuuubTffffffTbuubbTfftv#.
 .#uuuuvTtuuuuuuvbTffffTbvuuuuuTfbv#.
 .#uuuvvTuubfTTTTTfTfffTTTTTfbuuTuv#.
 #btuuvvTfffffffffffffffffffffffTuuT#
 #TftuuutffffFhhFffffffffffhhFffTufT#
 #ffTuuutfffFhhhffFffffFfffhhhffTufT#
 #ftbvuutfTfFhhhfFffffffFffhhhffTuTt#
 #fTbvuuTfTfFhhhfFffFFffFffhhhffTuTt#
 .#TtvuutfTfFhhhfFffFFffFffhhhffTvt#.
 .#TtvuutfffFhhhFffFFFFffFfhhFffTvT#.
 ..##vuuvTfffffffTffFFfffTfffffTTu#..
 ...#uuuuvTTffTTTflMlllMMfTTfTTvu#...
 ...#uuvuvvtTffTbbtTTTTTbbTffTvu#....
 ...#uvuuuuvvbbuuuvvbbvvuuubbvuu#....
 ...#uvuuuvvVVvvuuuuvvuuuuvvVvuu#....
 ....#vuuuvvvuubbTTTTTTTTbbuuvuu#....
 ....#vuuuuvvuTTffffffffffTuvvuu#....
 ....#uvvuuvuuuuubbbbbbbuuuuvuuu#....
 .....#uvvuuuuuuuvvuuuvvuuuuuuv#.....
 ......#uvuuvvuuuuuuuuuuuuuuvu#......
 .......#uvuVVvuuuvvuuuuuvvuu#.......
 ........#uuvvuuuuuuvuuuvVuu#........
 .........##uuuvuuvVvuuvuu##.........
 ...........##uuuuuvuuuu##...........
 .............###uuuu###.............
 ................####................`)
 for(const x of [16,29]){
  if(f===2)draw(x-1,19,'fFFFFf ffffff buuuub .TTTT. .ffff.')
  else draw(x,19,'u##u #W## #### #### .uu.')
 }
 if(f===1)draw(15,29,`uuubbbbbbbbu uFWhhhhhhWFu .uddddddddu. ..udrPPrdu.. ...uuppuu...`)
 else draw(15,29,`uubbbbbbbbuu uFWhhhhhhFuu .uuubbbbuuu.`)
},49)
const shell=`
.....#####.....
...##TffTT##...
..#FfFFFfffT#..
.#fFhffTffTfT#.
.#FfffTTfffTt#.
#fTfTTTtTTtttb#
#fTttbubttbbtt#
#TtbbuduubABbB#
#btubDdrduAbbu#
#buB#dRRd#Bt#u#
#ub#.#rd#.#b#.#
#u#.......#b#..
.#.........##..
`
const spider=`
.....#####.....
.####ffTfT####.
#Bt#TfffTT#Ttb#
#t#TTfTTtTt##b#
#b#tTtbbbtt#.#b#
#.#bbbduubb#..#
..#ubRdRdbu#..#
.#b#dRRdd#b#...
#t#.#dd#..#b#..
##.........##..`
const widow=`
.....####....
...##CIik##..
..#cCInknkk#.
.#Cgiinnnknk#
.#Iinnknnkzk#
#cgkzzzznknz#
#Igz#rd#zknz#
#ik#.#d#.#nz#
#z#.......#z#
##.........##`
const ribcage=`
...#########..
..#LmDddrLww#.
.#wwmDddRwwLm#
.#wmERdDLwCmC#
.#mCDddRREwCg#
.#CLERddREmg#.
..#mCDdRECSC#.
..#gLDdDCCSg#.
..#gSDdgCggg#.
..#gggggggSg#.
..#bbBybBBBb#.
...#xxxxxxx#..
....#######...`
const ribs=`
....######...
..##RPrrPD#..
.#PrdDddrPr#.
#rEDdddrERrd#
#rPrdDdrRrD#.
.#rEdDrErD#..
..#rdRrrd#...
..#rddrD#....
..#drddD#....
...#bBbB##...
...#xxxxxx#..
....######...`
const mass=`
.....########...
...##Sssiiin##..
..#JSrDiiIginn#.
.#SggkkiISggiik#
#iIknkkngiiiSkk#
#ginnniggSikzzk#
#nikSSkkSSikkkn#
#izkSSrDkiiggik#
#izkdrDrDiiikkk#
.#kkkdrRdnkkink#
.#kinkDrkkknnn#.
.#ininnkkiikZn#.
.#zzzknknkzzzk#.
..#kkzkkzkiizz#.
..#zzzzzzzkkzz#.
...###########..`
// Overlap limbs by one pixel, with intentional changes of width at joints.
// Every bend is keyed by hand in the pose tables, including recovery keys.
function bone(x,y,X,Y,d,s,m,h,edge=1){
 const run=(rad,c)=>{for(let a=-rad;a<=rad;a++)
   for(let b=-rad;b<=rad;b++)if(a*a+b*b<=rad*rad+1)l(x+a,y+b,X+a,Y+b,c)}
 run(d,edge);run(d-1,s)
 if(d>1)l(x,y,X,Y,m)
 if(d>2)l(x-1,y-1,X-1,Y-1,h)
}
const armTones=[[115,117,54],[121,123,108],[113,50,51]]
// A bent forearm passes in front of the sternum. The cyan edge of a
// carrier and the pale tendon on a runner stay on the leading limb.
const nearArm=[[115,118,54],[122,108,109],[114,51,52]]
function shamble(k,pose){
 const fast=k===1,poison=k===2,attack=pose===4,hurt=pose===5
 let X=(fast?14:poison?12:15)+(attack?-1:hurt?(poison?1:2):0),
     Y=(fast?14:poison?11:12)+[0,-1,1,0,-2,1][pose],
     anchorY=Y+(poison?12:9)
 const foot=[
 [[9,29],[14,27],[21,29],[16,29],[8,29],[12,29]],
 [[21,29],[17,29],[10,29],[14,27],[20,29],[22,29]]]
 function shin(i){
  let [x,y]=foot[i][pose],u=14+i*5
  if(fast&&pose<4){x+=Math.sign(x-15)*3;if(y===27)y=25}
  let mid=fast?x-3:Math.round((x+u)/2)-1
  bone(u,anchorY,mid,fast?24:26,2,81,poison?50:82)
  bone(mid,fast?24:26,x,y-1,2,81,82)
  draw(x-4,y-1,i?`.####. #Vvvk# #ukkz# .####.`:`.####. #nnkk# #kkzz# .####.`)
 }
 shin(1);shin(0)
 const near=[[20,22],[17,21],[15,22],[18,23],[19,7],[25,19]],
       far=[[4,18],[4,17],[5,19],[6,19],[4,11],[12,21]]
 const nails=`..###. .#rRR# #PrrD# #rd#D# #d#.#. .#....`
 function hand(fg){
  let [x,y]=(fg?near:far)[pose],s=X+(fg?6:-4),t=Y+2
  if(fast&&!attack&&!hurt){y+=3;x-=fg?4:0}
  if(poison&&!attack&&!hurt){y+=fg?1:2;x++}
  if(fg&&hurt){x+=2;y-=6}
  let e=fg?s+(attack?3:2):s-3,j=attack?t+2:t+4
  const colors=fg?nearArm[k]:armTones[k]
  bone(s,t,e,j,2,...colors)
  bone(e,j,x,y,2,...colors)
  draw(x-3,y-1,poison?`..###. .#Cgi# #Iink# #inkk# #nk#k# ##..#.`:nails)
 }
 hand(false)
 draw(X-6,Y,[ribcage,ribs,mass][k])
 if(poison){
  draw(X+3,Y-7+(pose===1?-1:0),widow)
  draw(X+5,Y-3+(pose===2?-1:0),widow,true)
 }
 hand(true)
 const dx=hurt?1:attack?-1:(pose===1?-1:0),
   dy=attack?0:hurt?-1:[0,1,-1,0][pose]
 const sx=X-(fast?11:poison?8:10)+dx,sy=Y-(fast?4:poison?6:9)+dy
 draw(sx,sy,[shell,spider,widow][k])
 if(poison)draw(sx+5,sy+6,attack?'yO .R':'oR .D')
 if(fast){
  // Bone hooks flank the low head. The travel keys arch the spine.
  draw(X+3,Y-3,'###.. #Pr## .#dr# ..#R# ...#.')
 }
}
series('kkDead13',32,32,30,f=>{
 let j=f%10;shamble(Math.floor(f/10),j<8?j%4:j-4)
 if(j>=4&&j<8)mirror()
})
series('kkCrab13',16,16,4,f=>{
 if(f===2)draw(0,1,`
 ...#.......#....
 ..#t#..##.#t#...
 ..#b###ff##b#...
 .#t#FFffTfT#t#..
 .#t#ffTTTTf#t#..
 #b#TttbbbtTt#b#.
 ##TtbuddubbTt##.
 .#bburdRrDubb#..
 .#budRDDRRdub#..
 .#bdDrRRrDdub#..
 .#b#udRRdu#b#...
 #b#..#dd#..#b#..
 #b#........#b#..
 ##..........##..`)
 else if(f===3)draw(0,6,`
 .....#####.....
 ...##fFffT##...
 ..#fFFffTTTT#..
 .#fTTTTTttttt#.
 #Ttbtbbbubbttb#
 #tbbuudrduubbt#
 #b#u##Rrd##u#b#
 #b#..#dd#...#b#
 ##..........##.`)
 else draw(0,f===0?3:2,shell,!!f)
})
// The large figures use their own silhouettes and palette ramps. The crab
// lives on a separate set of keys so that its grip follows the shoulders.
const hood=`
..........########...........
.......###TffFFffT###........
.....##TfffFFFFFFfffT##......
....#TfFFFhhhhFFFFfffTT#.....
...#TfFFhhFFFFFFFFffffTT#....
..#TffFFfffffFFFfffffffTt#...
..#ffFFFfffTfffffffTfffTT#...
.#tffFfffTTffffTfffffffTTt#..
.#TffTfffTffffTTffTTffTTTt#..
#tTfTTffTTTfTTTffTTTTTTTttb#.
#ffTTttTTTttttTTtttttTTTTtb#.
#FfTttbbttttbbbttbbtttttttb#.
#ffTtbbbbbbuuubbbbbbbtTtttb#.
#fTtbbuubuddddubbuubbtTTttb#.
#TttbubudrRddrRddubuubTttbb#.
#TtbuubudRrdddrRduubbTfttbu#.
#tbuubbbdEdrddrdEduubTftbu#..
#bu#ububdddRPPRdddu#ubftbb#..
#bu#ubub#drPPPRdd#u.ubTtb#...
#u#.ubu#.#dRrrDd#....ubtb#...
#u#.#u#...#dddd#.....#bb#....
.#...#.....####......#ub#....
......................#u#....
.......................#.....`
const behemoth=`
..........########.......
.......###CcIiinnk##.....
.....##CgGCIIiiinnnk#....
....#cCGgIgiiniiiinnk#...
...#gCCgIiiiiinniiinkk#..
..#cIgiiiniiinknkkinzk#..
..#gIiniiiiiinkkknnkkzk#.
.#gIinnknninnkkkzznnkzz#.
.#gIinzzzzkkzzzzzzknknz#.
#Iginzz##drdrD##zzkknkz#.
#ginkz#dRrdrdrRd#zkiknz#.
#inkz#udrdRdRddu#zzinkz#.
#ink#.#drdrdrDd#.#zkikz#.
#ikz#..#drdrDd#..#znink#.
#kz#....#dddD#....#kiik#.
#kz#.....####.....#zinz#.
#zz#..............#zkz#..
#z#...............#zkz#..
##.................#z#...
....................#....`
const bonehood=`
........########........
......##FhfffTTT##......
....##FFffTfffTTtt##....
...#FffTTfTTTffTTttb#...
..#TfffTTTttTTTTTTttb#..
..#TfTTTtTbbbtTTttttb#..
.#TtTttbbbuubbbbttbbuu#.
.#Tttbbuddduudduubbbbu#.
#TttbuddRdrddrduubbbtu#.
#TtbuddRRdRRdRRdubbtTu#.
#tbuddRddRddRddRdubtbu#.
#buudrdddRRRRddrduubbu#.
#uu#udEdrRrrRdEduu#ubu#.
#u#.#uddrddrdDduu#.#uu#.
.#...#uuuddddduu#...#u#.
......#uuuuuuuu#.....#..
.......########.........`
const claw=`
....####...
..##PrRr##.
.#PPrrDrrD#
#PrDrdDrRd#
#RdrddrdDd#
#rd#rdrd#d#
#d#rD#dd#.#
#d#d#.#d#..
.##d#..#...
...#.......`
const hook=`
......####....
....##PrPr##..
...#PPrrrDrd#.
..#rDrrDDdrRd#
.#rd#rd#rddrd#
.#d#rD#rd#.rd#
#d#.rd#rd#.#d#
#d#rd#rd#..#d#
#d#rd#rd#...#.
##.rd#d#......
.#.d#d#.......
..#d##........
..##..........`
const swipe=`
........####.....
.....###PPPr##...
...##MPRrRrdrR#..
..#PPRrrDRrDdrR#.
.#PrDrRPPRrrdPrD#
.#rd#rRrDDdRrRrD#
#rd#rRrddDrdrDrD#
#d##rrdd#rdDrD#d#
#d#rRd#rd#rDdD#d#
#d#rd#rd#rddD#.##
##rd#rd#rdd#d#...
.#rd#d#rdd###....
.#d#rd#dd#.......
.#d#d#rd#........
.##.##d#.........
.....##..........`
const vest=`
.....#################.....
...##LwLggSDrddDmmLwLm##...
..#WwwwLmDrRrddddSLwwwLL#..
.#wwWLwLDrdrdDRdrRmwLwwmm#.
#CwwwwwmRDdddRRdddSLwwmLLm#
#mmwLmLDrrEdddRdrDDmmwmLLC#
#mCwLLSPERrdddrRERDmmwmmCg#
#gmwLLSDdRrddrrDrRDSmmmCCg#
.#CLmLSDrrdrdRREPrDSmLCgg#.
.#CLmCSDPERRdRrDrrDgmCggg#.
..#LmCDRrdrddRrDRRSmCCgS#..
..#CLCSRrddrRrrPESLmCSgg#..
...#LCmSRERrDrrDSSmmCSg#...
...#CCgSRrrdrRdRSCmCSgg#...
...#gCSmSdrdrrESmmCSSgg#...
...#gSSgCSRRrDSmmCgSCSg#...
...#gSgCCgSDDSCGCgSCggg#...
...#gggggggSSgggggggggk#...
...#kkBBBBBBByyyBBkBBBk#...
...#kBBbBBBBByByBBBBBBk#...
...#kkkkkkkkkyyykkkkkkk#...
....#nkxxXXxxxXXxxxxnk#....
.....#xXXxxkkxxXXxxkx#.....
......################.....`
const sinew=`
......#############......
....##rlPrdddrrrDDr##....
..##rPrRrDdRdrDDDrrrR##..
.#rPRrDdddRrrdddddrrPrD#.
#rPRRrrrddRrdddrPrrrDDrD#
#RrDrPllMrdrdRllMPrDddrD#
#rrrDdrrRdRrdrrDddDrrDdd#
.#rdRrdddRrrddddrPrRrdD#.
.#drrRPPRdrdrPPRRrDdrdD#.
..#rdDddRPRrrDrDddrrDD#..
...#rRrddRrrdddRPPrdD#...
....#dRPMRrrRRPRDddd#....
.....#rrdrRrdddrrdD#.....
.....#drddrrddDrrDD#.....
......#rdRdddrdrDD#......
......#RdRrdrddrdD#......
.....#rrddrrrdddrDD#.....
....#uBBubBBBBBBBbbu#....
....#BBBBByyBBBBBbbu#....
...#kkBBbbyyBBbkkkkku#...
...#xXXXXxxxXXXXxxxxk#...
....#xxxkkxkkkxxxkkk#....
.....###############.....`
const swell=`
.......##################......
.....##giiiIIIgiininiiiik##....
...##IIIiigigiiiiniiIiiiink##..
..#cIgiIIIgiinniiniiiiinkknnz#.
.#Iiiininiiininnkkknniiinnnniz#
.#giiinkkiiniinnkkknnkiiIiniiz#
#Iiiinkinkikkkkkznnnnnnnniinnz#
#Iinikkkinzzzkzzznnnnninkniinz#
#iinknnnkkkrdrzzkknnnnnnkkknnz#
#nkkkznnkkrRddDkkknnnninknnnkz#
#iknkzzkkrRdrRrdDkzzknniknkzzz#
#innkzkDdrRrrrRdDzzkknniinkkzz#
#iinkkSdrDdddrRrdDkknnninknzkz#
#iinkkiSdDrdrdrDkknnnninkknkkz#
#iinnnnikSrrRdrDkknnnninnkknkz#
.#inknnikkrRdrdkknknniinnkknz#.
.#iinknnikDrrDkkknnniginnnkkz#.
..#iknnikknkknknnnniginnnnzz#..
..#innninknnnknnnniginnnnknz#..
...#nknnnnniiinnngginnknzzz#...
...#knnnniigiiiiignnknkkzzz#...
...#kknkkkknnnnnnnnnknzzknz#...
...#zzkknkknnkknnknkkzzzzzz#...
...#nkkkzzzzkkzzkzzzzkkknnz#...
....#kknkkkzkkkknnkknnnkkz#....
.....#####################.....`
function horde(k,f){
 const fast=k===1,poison=k===2,prep=f===2,jump=f===3,hurt=f===4
 const X=[40,41,44,37,45][f],
 Y=[[23,24,22,29,24],[31,29,34,21,28],[22,22,20,26,24]][k][f]
 const legs=(near)=>{
  let x=X+(near?7:-6),y=Y+18
  let u=near?55:25,v=near?69:66
  if(fast){u+=near?9:-7;v-=near?1:0}
  if(poison){u+=near?3:-4}
  if(jump){v-=near?6:-1;u+=near?-4:1}
  let jx=near?u-5:u+1,jy=Math.round((y+v)*.5)-(fast?5:1)
  if(fast&&jump){jx=near?52:17;jy=44;u=near?58:29;v=near?56:54}
  if(poison)jx+=near?5:-4
  if(hurt&&near){jx=54;jy=51}
  let palette=poison?[112,113,50]:near?[81,82,83]:[112,81,82]
  bone(x,y,jx,jy,fast?4:5,...palette)
  bone(jx,jy,u,v-4,fast?3:4,...palette)
  draw(jx-4,jy-2,fast?'xXXxxXXk xxrrDkxk .xDrDxx. ..xkkk..':
   poison?'kninknkk kknnnnkk zzzkkkkn kkknnnnk':'xZZXXXxx .XXxxxkk kkxxXXxk .xxkkkx.')
  if(fast)draw(u-9,v-5,`......######. ....##nnnkk#. ..##ngnknkk#. .#rPDnknnnkk# #rdrrkkknnnk# #d#d#dkkzzz#. ##.#####.##..`)
  else draw(u-9,v-5,`......######. ....##nnnkk#. ..##ngnknkk#. .#ggnnknnnkk# #nnnnkkknnnk# #kkkzzkkkzzz# .###########.`)
 }
 const arm=(near)=>{
  // Shoulder, elbow and grip. Both zombies wind up before reaching.
  let [u,v,x,y]=near?
  [[60,39,51,46],[60,37,49,44],[66,30,62,11],[59,45,51,41],[66,40,66,26]][f]:
  [[20,37,11,29],[20,36,10,31],[24,34,15,19],[15,39,10,33],[22,40,21,48]][f]
  if(fast&&f<2){v+=8;y+=near?8:7;x+=near?-1:0}
  if(poison&&f<2){v+=3;y+=near?1:14;x+=near?8:1}
  if(poison&&prep){u=near?65:21;v=35;x=near?59:10;y=near?15:23}
  if(fast&&jump){u=near?59:15;v=27;x=near?65:10;y=near?30:25}
  const pal=poison?(near?[114,51,52]:[113,50,51]):fast?(near?[121,123,109]:[121,122,108]):near?[115,117,118]:[50,115,117]
  bone(X+(near?10:-10),Y+4,u,v,poison?6:fast?3:5,...pal)
  bone(u,v,x,y,fast?3:4,...pal)
  if(!fast)draw(u-4,v-2,poison?'inkkkkiii niiinknnk .kiiinkkk':'mLLmCCCgg .CgggCmCg ..LLmmCg.')
  else draw(u-2,v-1,'MPRRr RrrrD .ddrD')
  if(k===0){
    let ex=Math.round((x+u)*.5),ey=Math.round((y+v)*.5)
    draw(ex-2,ey-2,'.S..g. Cg.gCg .DrDC. .SDg. ..g..')
    draw(Math.round((X+(near?10:-10)+u)*.5)-2,
         Math.round((Y+4+v)*.5)-2,'wwmLC ..Cmg .CSCC ..gc.')
  }
  if(k===1){
    draw(Math.round((x+u)*.5)-2,Math.round((y+v)*.5)-2,'..M. .MR. PrRr .Rd. .d..',near)
  }
  if(jump&&near&&!poison) draw(x-8,y-3,swipe)
  else draw(x-6,y-1,poison?`...######... .##CgIIin##. #ccIikninzz# #CIikiikink# #gikiiikikz# #Ik#Ink#ikz# #i##ikz##kz# ##.#iz#..##. ...###......`:fast||jump?hook:claw,near)
 }
 legs(false);legs(true);arm(false)
 draw(X-[13,12,15][k],Y,[vest,sinew,swell][k])
 if(poison){
  draw(X-13,Y-16+(f===1?-2:0),behemoth)
  draw(X+6,Y-12+(prep?-4:0),behemoth,true)
  draw(X+8,Y-1+(f===1?2:0),behemoth)
 }
 arm(true)
 let i=X+[-4,-6,-1,-8,4][f],j=Y+[-17,-16,-19,-12,-19][f]+(fast?6:poison?6:0)
 if(fast){
  for(let s of [-1,1]){
   let x=i+14*s,y=j+(prep?-4:jump?7:3)
   bone(i+8*s,j+7,x,y,2,74,44)
   bone(x,y,x+3*s,y+10,2,97,74)
   l(x+3*s,y+10,x+1*s,y+14,1)
  }
 }
 draw(i-(k===0?14:12),j,[hood,bonehood,behemoth][k])
 if(k===0&&jump){
   draw(i-6,j+15,'buddrrddrrrdu. uddrRrdRRRrdu. udRhdRRdRhddu. uddrddddRdrdu. .uddRdddrrdu.. .uddRrrRRrdu.. ..udddRRddu... ...uuudduu....')
 }
 if(poison){
   draw(i-6,j+10,'..dRrddRd.. ..dYrdOYd.. .drrdRrrd.. .#ddRrdd#.. ..#DddD#...')
   if(jump){
     draw(i-7,j+14,'.#yrddrdO# #yyoRRoyy# #OdrOOryO# .#OOOOOO#. ..######..')
   }
 }
}
series('kkHorde13',80,72,15,f=>horde(Math.floor(f/5),f%5))
})()
