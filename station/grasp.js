// Can handling. Walk order is the same as stepsArt. Lift index is
// 3*face + (0: empty reach, 1: close the grip, 2: straighten the knees).
// tinSpin at frame zero is also the floor object. All pivots are pixels.
;(()=>{
 const m={...hair,c:85,b:83,h:97,W:119,G:117,S:115,D:114,
          Q:106,R:58,O:59,P:109,F:119,Y:62}
 const draw=(x,y,art,flip=false)=>stamp(x,y,art,m,flip)
 // Every upright rendering uses the same enamel sprite. The compact grip
 // covers only the near face. Free spins use six separately inked angles
 // around (8,10), leaving one row for the contact shadow.
 const can=require('./art15/station')[0].frames[4].px.slice(12,22).map(row=>row.slice(9,15))
 function upright(x,y){can.forEach((row,j)=>row.forEach((v,i)=>{if(v)p(x+i,y+j,v)}))}
 const metal={'#':40,w:119,q:65,y:116,B:117,S:68,p:70,u:71,v:115,P:110,L:109,H:108,R:107,M:106}
 const spins=[]
 start(16,16,0);upright(5,5);spins.push(a)
 for(const art of [`
 ......###.
 ....##Byy#
 ..##PHRyy#
 .#wpLRMvv#
 #BppHHMM#.
 #yuLLM##..
 #vHR##....
 .###......`,`
 .###......
 #Byy##....
 #wqvPL##..
 #yPHuHMR#.
 .#LpuLRMB#
 ..##HHRvy#
 ....##MvB#
 ......###.`,`
 ...####...
 ..#yBBv#..
 ..#PpMM#..
 ..#LRHM#..
 ..#wPHR#..
 ..#puyM#..
 ..#LHHM#..
 ..#HSqS#..
 ..#Byvy#..
 ...####...`,`
 ......###.
 ....##yyv#
 ..##PpRvB#
 .#ByHupMM#
 #yPLHLRR#.
 #wPHMM##..
 #yMR##....
 .###......`,`
 .###......
 #yBB##....
 #ByRLH##..
 #vPLLHMp#.
 .#HuuRMwB#
 ..##pHHvy#
 ....##SBy#
 ......###.`]){
   const rows=art.trim().split(/\s+/)
   start(16,16,0);stamp(3,10-rows.length/2,art,metal);spins.push(a)
 }
 emit('tinSpin',Buffer.concat(spins))
 const jacketFront=`
 ....###..###....
 ...#bcc##ccb#...
 ..#bbbbabbbbb#..
 .#bbaaaaaaaabb#.
 .#baaakkaaaabb#.
 .#kkaakkkkaakk#.
 ..###kkkkkk###..
 .....######.....`
 const jacketBack=`
 ....##ssds#....
 ...#bccbbbc#...
 ..#bbbaaaabb#..
 .#bbaaaaaaabk#.
 .#babbbbbaakk#.
 .#kaaaaaaaak#..
 ..#kkkkkkkk#...
 ...#nnnnnn#....`
 const jacketProfile=`
 ....#ssdd#.......
 ...#bbbbaak###...
 ..#bbcbbbakkbb#..
 ..#bbaabbbbaak##.
 ..#baaaabbbbaaff#
 ..#kaaaaakkkksss#
 ...#kkkkkkk#####.
 ...#nnnnnn#......`
 // Fingers wrap opposite sides of the stripe, with a stepped bunch of
 // knuckles in front of the can. Leave the upper lid and lower rim visible.
 const frontGrip=`
 .###......###.
 #bb#......#bb#
 #ba##....##ab#
 #akff....ffka#
 .#ksff..ffsk#.
 ..#ds....sd#..
 ...##....##...`
 const profileGrip=`
 .###..........
 #bcb##........
 #bbbb##..##...
 .#abbbb##ff#..
 ..#aabbafffs#.
 ...#kaassssd#.
 ....########..`
 const backGrip=`
 .....##.
 ....#ff#
 ...#ffs#
 .##bss#.
 #bbba#..
 #aaa#...
 .###....`
 // Preserve the four grip positions. The grip and the rim still pass in
 // front of the coat, and the far hand still passes behind the head.
 const {drawHead,paint}=require('./art15/hero')
 const headInk={p,stamp:(x,y,rows,m,rev)=>stamp(x,y,rows.join(' '),m,rev)}
 function faceAt(f,x,y,bent){
  drawHead(headInk,f,x,y,f===3,false,bent)
 }
 function loaded(f,bob,run,low){
  const flip=f===3,profile=f>=2
  let headY=low===2?5:low===1?4:1+bob
  let shoulder=low===2?18:low===1?16:14+bob
  if(f===0){
   draw(2,shoulder,jacketFront)
   faceAt(f,2,headY,low===2)
   let y=low===2?16:low===1?15:13+bob
   upright(7,y+1)
   draw(3,y+2,frontGrip)
  }else if(f===1){
   let y=low===2?13:low===1?11:9+bob
   upright(13,y+1)
   draw(2,shoulder,jacketBack)
   faceAt(f,low?1:2,headY,false)
   draw(11,y+6,backGrip)
  }else{
   let y=low===2?16:low===1?14:11+bob
   draw(flip?1:2,shoulder,jacketProfile,flip)
   faceAt(f,2+(flip?-1:1)*(low===2?2:run||low?1:0),headY,low===2)
   upright(flip?0:14,y+1)
   draw(flip?0:18,y+4,'.# f# f# s# .#',flip)
   draw(flip?2:4,y+4,profileGrip,flip)
  }
 }
 const walking=[],lifting=[]
 for(let f=0;f<4;f++){
  for(let k=0;k<9;k++){
   start(20,28,0)
   let i=k?1+(k-1)%4:0,bob=i===1||i===3?0:1
   // Sample the isolated boots. Cutting the finished walk at the waist
   // would leave fragments of the swinging hands next to the grip.
   const legs=paint(0,f,k,true)
   for(let y=20;y<26;y++)a.set(legs[y],(y+1)*20)
   loaded(f,bob,k>=5,0)
   walking.push(a)
  }
  for(let i=0;i<3;i++){
   start(20,28,0)
   let flip=f===3,profile=f>=2
   if(profile)draw(2,20,`
 ...#kkkaaak#....
 ..#akk###ka#....
 .#akk#...#kk#...
 .#kk#....#kk#...
 #hhh#....#hhh#..
 #hhth#...#hhth#.
 ######...######.`,flip)
   else draw(2,20,`
 ....#aaaaaa#....
 ...#aakkkkaa#...
 ..#aak####kaa#..
 ..#kkk#..#kkk#..
 .#hhh#....#hhh#.
 .#hth#....#hth#.
 .#####....#####.`)
   if(i>0)loaded(f,0,false,i===1?2:1)
   else if(f===0){
    draw(2,17,jacketFront)
    faceAt(f,2,5,true)
    draw(3,19,'###........### #bb#......#bb# #ab#......#ba# #ff#......#ff# #sf#......#fs# .##........##.')
   }else if(f===1){
    draw(2,17,jacketBack)
    draw(12,17,'..##.. .#bb#. #bbaf# #baas# #kk##.')
    faceAt(f,1,5,false)
   }else{
    draw(flip?1:2,17,jacketProfile,flip)
    faceAt(f,flip?0:4,5,true)
    draw(flip?2:7,18,'###........ #bb##...... #bbbb##.... .#aabbb###. ..#kaabfff# ...###kssf# ......####.',flip)
   }
   lifting.push(a)
  }
 }
 emit('tinCarry',Buffer.concat(walking))
 emit('tinLift',Buffer.concat(lifting))
})()
