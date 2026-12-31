'use strict'
const {canvas}=require('./pixel')
// Hair winds back in two locks. Skin forms a break above both pupils.
// Symbols for the frame and beard are intentionally separate.
const M={'#':1,K:112,W:119,E:17,k:112,d:97,a:98,b:99,c:100,t:101,h:79,f:78,s:77,u:109,r:105,g:113,w:119,i:117,o:106}
const heads=[
`.....#######....
...##aabbbba##..
..#abccbaabbad#.
.#bbaaaadabbad#.
.#aaadadsfsaad#.
.#addsfsffhhud#.
.##daasfffsaad#.
.dgggggssgggggd.
#ugihhhgghhhigu#
#fghWKffshKWfgf#
#sgfhEfssfEhfgs#
.##ruusffsuur##.
..#dsdaa aadsd#..
...#daffsfad#...
....#ddaddd#....
.....######.....`.replaceAll(' ',''),
`.....#######....
...##aabbbba##..
..#abccbaabbad#.
.#bbaaaadabbad#.
.#bbbaaabaabad#.
.#aabaabaaaaaa#.
.#aaabaaaaaaad#.
.daaaaaaadaaad#.
#udaaaaaaaadadu#
#fsddaaadaadds f#
#ssddadadddddss#
.##ddaddddd dd##.
..#dddddddddd#..
...##ddddd##....
.....#usuu#.....
......####......`.replaceAll(' ',''),
`......######....
....##aabbbaa##.
..#abccbaabbad#.
.#abbaaabbabaa#.
.#bbbaaaadfsa#..
.#aabaaaushff#..
.#aaaadd sffhf#..
.#daddgggggggg#.
.#ddusdgihhhig#.
.#dfssfgfhWKhg#.
.#dssuugffWEfgf#
..#dddfurrsurs#.
...#ddsfsddda#..
....##suudffd#..
......##ddadd#..
........#####...`.replaceAll(' ',''),
`.....#######....
...##aabbbba##..
..#abccbaabbad#.
.#abbaaabbabaa#.
.#bbaaadadsfa#..
.#aaaadfsfffs#..
.#aaddssfffhsd#.
.#ddgggggggfggg#
#usdgihhhigghhg#
#ffsghfWKhsfWKg#
#ssugsfWEfsfWEg#
.##dfurrusffur#.
..#dsfsdaa aads#.
...##ssdffsa d#..
.....#dddadd#...
......######....`.replaceAll(' ',''),
`......######....
....##aabbbaa##.
..#abccbaabbad#.
.#abcbaaaaabaa#.
.#bbbaaaaba aad#.
.#aabaabaaaaad#.
.#aaabaaaad aad#.
.#aaaaaaaddadg#.
.#daaaaaadukkk#.
.#daddaa dsfsfg#.
.#ddadaddssus#..
..#dddddddus#...
...#ddddddd#....
....##dddu#.....
......#ss#......
.......##.......`.replaceAll(' ','')]
function drawHead(C,view,x,y,rev,blink=false,braced=false){
 const id=[0,1,2,2,3,3,4,4][view]
 let rows=heads[id].split('\n')
 if(rev){
   rows[2]='..#aaaaabbccbd#.'
   if(id===2||id===4)rows[1]='....##aaaabaa##.'
   rows[3]='.#aaabaaabcbba#.'
   rows[4]=rows[4].replace('bbb','aaa').replace('bba','aaa')
   rows=rows.map((s,i)=>i>7?s.replaceAll('w','f'):s)
 }
 if(blink||braced){
  if(id===0){rows[9]='#fghhhffshhhfgf#'.replace(' ','');rows[10]='#sg##rfssf r##gs#'.replace(' ','')}
  if(id===2){rows[9]='.#dfssfgfffffg#.';rows[10]='.#dssuugf###fgf#'}
 }
 C.stamp(x,y,rows,M,rev)
 if(braced&&id===0){C.p(x+5,y+7,104);C.p(x+10,y+7,104)}
 if(rev&&id===2){C.p(x+3,y+8,119);C.p(x+7,y+8,79)}
 if(rev&&id===3)C.p(x+2,y+8,119)
}
const names=['south','north','east','west','southeast','southwest','northeast','northwest']
const coat={'#':1,x:112,a:81,b:82,c:83,d:84,e:85,f:78,g:109,h:79,i:98,j:97,k:100,o:83,t:84,u:85,v:82,y:81,z:38,r:115}
const armor={...coat,a:113,b:114,c:115,d:116,e:117,f:115,g:114,h:117,i:114,j:113,k:115,o:12,t:61,u:62,v:74,y:58,z:38}
const jacket=[
`..########..
 .#dcbxxbcd#.
 #cdbcaacbbc#
 #bbccabcdeb#
 .#bccabccba#
 .#bbbabbba#.
 .#aaaxxaaa#.
 .#xxxaaxxx#.`,
`..########..
 .#dccbbccd#.
 #ecbbbbbbbc#
 #cddccccbbb#
 .#bcccccbba#
 .#bbbbbbba#.
 .#babbbbaa#.
 .#xxxxxxxx#.`,
`..######..
 .#cdbbcc#.
 #cccbabcc#
 #bbbbaadc#
 #bbbbbacc#
 #abbbbac#.
 .#aabbba#.
 .#xxxxxx#.`,
`..########..
 .#dcbxxbbc#.
 #cdcccbaabc#
 #bbcccbaced#
 .#bbccbabcb#
 .#bbbbbabb#.
 .#aaabaxaa#.
 .#xxxxxaax#.`,
`..########..
 .#dcccccbc#.
 #ecbbbbbbcc#
 #cddcccbbbc#
 .#bccccbbba#
 .#bbbbbbba#.
 .#aabbbaaa#.
 .#xxxxxxxx#.`]
const plated=[
`..########..
 .#ecbxxbcd#.
 #cdvtuutovc#
 #cbouootovb#
 #aboottoovb#
 .#byvoovyb#.
 .#xxczzcxx#.
 .#abxxxxba#.`,
`..########..
 .#dcbbbbcd#.
 #cdbxxxxbbc#
 #cbacrrcabb#
 #abaxzzxaba#
 .#baxbbxab#.
 .#yvoooovy#.
 .#xxxxxxxx#.`,
`..######..
 .#cdbbcd#.
 #ccbaabuo#
 #abrxbott#
 #abzzboov#
 #abxavoo#.
 .#bvvvya#.
 .#xxxxxx#.`,
`..########..
 .#dcbbxxbc#.
 #cdbbvtuotc#
 #cbbxouootb#
 #abaavoootb#
 .#bbayvooy#.
 .#xxxabzzb#.
 .#abxxxxxx#.`,
`..########..
 .#dcbbccbc#.
 #cdxxxxbbcc#
 #cbazrbabbc#
 #abxzzxabbc#
 .#bxbbxabv#.
 .#vooovvya#.
 .#xxxxxxxx#.`]
// Front and back, bearing leg, heel and airborne shoe.
const shoes=[
 ` .#bbb# .#bab# .#aaa# .#xii# #kijj# ######`,
 ` .#aca# .#bab# .#aab# #xjii# #kijj# ######`,
 ` .#aab# .#baa# .#iij# .#ijj# ..###. ......`,
 ` .#aca# .#bab# .#xii# #kijj# #jjjj# .####.`,
 ` .#aaa# .#iia# .#xjj# ..###. ...... ......`,
 ` .#aab# .#abb# .#bba# .#xjj# .#iij# .#####`,
 ` .#abb# .#bba# .#iji# .#xxx# .####. ......`]
const arm=[
 ` .###. #dcb# #cbb# #bba# #aax# #hfg# #fgg# .###.`,
 ` ..##. .#cb# #cba# #baa# #fx#. #gg#. .##..`,
 ` .###. #dcb# #ccb# #bba# #ax## #hff# #ffg# .###.`,
 ` .###. #dcb# #cca# #ba## #ax#. #fg#. .##..`,
 ` ..###. .#cccb #dca## #aax#. #hff#. #ffg#. .###..`,
 ` .###.. #dcb#. #bca#. #bahf# .#xff# ..#gg# ...##.`]
// Profiles. The widest spaces between boots occur on the flight frames.
const boots=[
`.....#bbbb#.....
 .....#abbba#....
 .....#aabbba#...
 .....#jxiij##...
 .....#ijkiijj#..
 .....#########..`,
`....#bbbbbb#....
 ...#baabbaab#...
 ..#aab####bab#..
 .#xaj#....#ij##.
 .#jjji#...#kijj#
 ..#####...######`,
`.....#baabb#....
 .....#bbaaa#....
 ....#iib#ba#....
 ....#jjj#xij##..
 .....###kiijj#..
 ........#####...`,
`....#baabcb#....
 ...#ba#abbab#...
 ..#aa#..##bab#..
 .#aj#.....#ij##.
 .#jjj#....#kijj#
 ..####....######`,
`.....#babbb#....
 .....#abbaa#....
 .....#aa#ba#....
 .....#ax#ijj#...
 .....#kiiji#....
 .....######.....`,
`...#aabbbaab#...
 .##ba####bbab#..
 #ii#.....##ba#..
 #j#.......#xi##.
 .#........#kijj#
 ...........####.`,
`...#abbbbb#.....
 ..#iij#baaa#....
 ...###.#bab#....
 .......#xij##...
 .......#kijjj#..
 .......#######..`,
`...#bcbbaaaa#...
 .##bb####aaba#..
 #ik#.....##aa#..
 #j#.......#xi##.
 .#........#iijj#
 ...........####.`,
`....#ababb#.....
 ...#ij#bbba#....
 ....##.#bba#....
 .......#ai##....
 .......#kijjj#..
 .......#######..`]
const profile=[
 [6,`.###. #dcb# #ccb# #bba# #aax# #hfg# #ffg# .###.`,2,6],
 [3,` ...###. ..#dcb# .#cca#. #baa#.. #xx#... #ff#... #gg#... .##....`,1,5],
 [5,` .###. #dcb# #ccb# #bba# #bax# #hfg# #ffg# .###.`,2,6],
 [7,`.###.... #dcb#... #ccb#... .#bax##. ..#xhff# ...#ffg# ....###.`,5,5],
 [6,`.###. #dcb# #ccb# #bba# #bax# #hfg# #fgg# .###.`,2,6],
 [1,` .....### ..###ccb .#bcccba #xxbaa## #hf#xx.. #fg#.... .##.....`,1,5],
 [4,` ..###. .#dcb# #ccb#. #baa#. #ax#.. #hf#.. #fg#.. .##...`,1,6],
 [8,`.###..... #dcb#.##. #ccb##hf# .#bbxffg# ..#aagg#. ...####..`,6,3],
 [7,`.###... #dcb#.. #ccb#.. .#bahf# .#bxff# ..#xgg# ....##.`,5,4]]
const phase=['rest','heel-a','pass-a','heel-b','pass-b','bound-a','push-a','bound-b','push-b','blink','brace','ready']
function paint(suit,view,k,legsOnly=false){
 const C=canvas(20,28),m=suit?armor:coat,rev=view>=2&&!!(view%2),id=[0,1,2,2,3,3,4,4][view],side=id>=2,diag=id>=3
 const walk=k>0&&k<=4,run=k>4&&k<=8,brace=k>=10,lean=run?1:brace?k-9:0,step=walk||run?k:0,t=step?(step-1)%4+1:0
 let ty=(brace?k-9:step&&t%2===0?-1:0),hy=ty+1+(brace?1:0)
 let hand,far
 function draw(x,y,art,mm=m){
  const width=art.trim().split(/\s+/)[0].length
  C.stamp(rev?20-x-width:x,y,art,mm,rev)
 }
 const shoulder=suit?{...m,d:62,c:12,b:74}:m
 const lit=rev?{...m,d:m.c,e:m.d}:m
 if(!side){
   for(let i=0;i<2;i++){
    const ahead=(t===1)===(i===0),long=t%2
    const shoeID=long?(view?(ahead?6:5):ahead?run?3:1:run?4:2):view?5:0
    const x=4-(brace?2:run&&long?1:0)
    let art=shoes[shoeID]
    if(t&&!(t%2)&&((t===2)===(i===0)))art=shoes[run?4:view?6:2]
    if(view&&brace)art=`.##bbb .#bba# .#ba## .#ij#. #jjj#. #####.`;else if(brace)art=`.##bbb .#bba# .#ba## #ijj#. #kii#. #####.`
    C.stamp(i?14-x:x,20,art,m,!!i)
   }
   if(legsOnly)return C.px
   draw(4,14+ty,(suit?plated:jacket)[id])
   for(let i=0;i<2;i++){
    const ahead=(t===1)===(i===1)
    let n=brace?(view?4:5):t%2===1?ahead?run?4:2:run?3:1:t===0?0:(t===2)===(i===0)?0:3
    let x=brace?2:run&&t%2===1?1:2, y=15+ty-(n===2||n===4?1:0)
    if(run&&!(t%2)){n=((t===2)===(i===0))?5:1;x=2;y=14}
    const origin=i?20-x-arm[n].trim().split(/\s+/)[0].length:x
    C.stamp(origin,y,arm[n],i?{...shoulder,d:shoulder.c,h:m.f}:shoulder,!!i)
    const xx=x+(n===5?4:n===1||n===3?1:2)
    const q=[i?19-xx:xx,y+[6,5,6,5,5,4][n]]
    if(i)far=q;else hand=q
   }
 }else{
   const stride=brace?1:step
   draw(2,20,boots[stride])
   if(legsOnly)return C.px
   const forward=t===1||brace, farMap={...m,h:m.f,f:m.g,d:m.b,c:m.b}
   let fx=forward?12:t===3?3:11,fy=15+ty
   draw(fx,fy,forward?` .##... #bc#.. #cb### .#ahf# ..#fg# ...##.`:`.##. #bc# #ba# #ax# #fg# .##.`,farMap)
   far=[fx+(forward?4:1),fy+4]
   draw((diag?4:5)+Number(lean>0),14+ty,(suit?plated:jacket)[id],lit)
   let [x,art,gx,gy]=profile[brace?5:stride]
   let y=15+ty-(run||brace?1:0)
   if(diag&&x>=7)x-=1
   if(id===4&&stride===7){art=`.###.... #dcb#... #ccb##.. .#baxff# ..#axfg# ...####.`;gx=5;gy=4;y++}
   draw(x,y,art,suit?{...shoulder,d:rev?61:62}:lit);hand=[x+gx,y+gy]
 }
 const left=2+(side?(rev?-1:1)*lean:0)
 drawHead(C,view,left,hy,rev,k===9,brace)
 if(suit&&view===0&&!brace){C.p(8,17+ty,62);C.p(9,17+ty,12);C.p(10,18+ty,61);C.p(11,18+ty,74)}
 let reflect=([x,y])=>[rev?19-x:x,y]
 let sockets={handA:reflect(hand),handB:reflect(far),crown:[left+8,hy]}
 let soles=[]
 for(let x=0;x<20;x++)if(C.px[25][x])soles.push(x)
 let floorY=25;while(!soles.length){floorY--;for(let x=0;x<20;x++)if(C.px[floorY][x])soles.push(x)}
 if(!run||!(t%2))sockets.sole=[soles[Math.floor(soles.length/2)],floorY]
 let events=[]
 if(walk&&t%2)events.push({tick:0,op:'step'})
 if(run&&!(t%2))events.push({tick:0,op:'step'})
 return {name:names[view]+'-'+phase[k],px:C.px,ticks:[52,2,2,2,2,2,1,2,1,3,6,12][k],root:[10,26],sockets,events}
}
const result=[]
for(const s of [0,1]){
 const id=s?'gordon-hev':'gordon-transit',title=s?'Gordon / hazard suit':'Gordon / transit coat'
 let frames=[],clips={}
 for(let d=0;d<8;d++){
  let n=frames.length
  for(let i=0;i<9;i++)frames.push(paint(s,d,i))
  clips[names[d]+' walk']=[n+1,n+2,n+3,n+4]
  clips[names[d]+' dash']=[n+5,n+6,n+7,n+8]
 }
 result.push({id,title,w:20,h:28,cols:9,frames,clips})
 frames=[];clips={}
 for(let d=0;d<4;d++){
   let n=frames.length
   for(let i of [0,9,10,11])frames.push(paint(s,d,i))
   clips[names[d]+' standby']=[n,n+1]
   clips[names[d]+' wind-up']=[n,n+2,n+3,n+2]
 }
 result.push({id:id+'-cues',title:title+' / charge',w:20,h:28,cols:4,frames,clips})
}
module.exports=result
// Looking happens before turning. Keep this strip independent of the step clock.
for(const suit of [0,1]){
 const frames=[],clips={}
 for(const [index,name] of ['notice','peek-left','track-left','shut','peek-right','track-right','glare','surprised'].entries()){
   let view=index===2?5:index===5?4:0
   let C=canvas(20,28)
   C.blit(paint(suit,0,0).px,0,0)
   if(view){
    C.r(0,1,20,15,0);C.r(6,16,8,1,1);drawHead(C,view,2,1,view===5)
   }
   if(index===1||index===4){
     C.stamp(2,10,index===1?'#fgWKhsffWKhfgf# #sgfEhsffWEffgs#':'#fghfWKssfhKWgf# #sgfhfEssffEhgs#',M)
   }
   if(index===3)drawHead(C,0,2,1,false,true)
   if(index===6)C.stamp(2,9,'#ughhhiggihhhgu# #fgrrggffggrrgf# #sgfEKfssfKEfgs#',M)
   if(index===7){
    C.stamp(2,9,'#ugWWhhggWWhhgu# #fghWKffshKWfgf# #sgfWEfssfEWfgs#',M)
    C.stamp(8,14,'f##s addd',M)
   }
   frames.push({name,px:C.px,ticks:[21,5,18,3,4,21,8,19][index],root:[10,26],sockets:{crown:[10,1],sole:[7,25]}})
 }
 clips.Scan=[0,1,2,1,3,4,5,4,0,6,7]
 clips['Double take']=[0,4,5,3,7,4,5]
 result.push({id:'looks-'+(suit?'hev':'transit'),title:'Glances / '+(suit?'HEV':'transit'),w:20,h:28,cols:4,frames,clips})
}
// Export drawing primitives for action sheets. These are not more entries in the strip.
Object.assign(module.exports,{drawHead,coat,armor,paint})
