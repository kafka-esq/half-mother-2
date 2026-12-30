// Gordon carrying an empty flotation drum. 40×40; feet (20,32).
// Faces S N E W. First 20 poses = 5*face + walking pose (0 is at rest).
// Last 12 = 20 + 3*face + lift phase, from crouched to almost upright.
// The drum is the one on the ground. Keep the specular strip on its left
// side even when the carrier turns, and the fingers outside the blue ribs.
;(()=>{
 const read=k=>Buffer.from(src.match(new RegExp(" "+k+"\\[\\]=\\{([^}]+)"))[1].trim().split(',').map(Number))
 const walk=read('hevSteps'),drum=read('kkDrum')
 if(walk.length!==560*36||drum.length!==16*22)throw Error('Load kkgrip after hev and kksluice')
 const m={'#':1,k:113,d:114,s:115,g:116,G:117,n:112,o:60,O:61,r:74}
 const detail=(x,y,art,mirror=false)=>{
  let lines=art.trim().split(/\s+/)
  lines.forEach((row,j)=>stamp(mirror?40-x-row.length:x,y+j,row,m,mirror))
 }
 function barrel(x,y){
  for(let j=0;j<22;j++)for(let i=0;i<16;i++){
   let c=drum[i+16*j]
   if(c)p(x+i,y+j,c)
  }
 }
 // Hand on top of the rolled bead, thumb over the lip. The wrist straightens
 // as the legs do, the fingers close, then the barrel rises a little.
 const glove=[
  `..###..
   .#sgs#.
   #ggdd#.
   #sdkk#.
   #d#ds#.
   .##kk#.
   ...#k#.
   ....#..`,
  `..###..
   .#sgg#.
   #ggdd#.
   #sdkds#
   #dkkdk#
   .#ddd#.
   ..###..`,
  `..###..
   .#sgg#.
   #gdkkd#
   #ssddk#
   #dkkdk#
   .#ddk#.
   ..###..`]
 const armSouth=`
   ....###..
   ...#Ggg##
   ..#Ggsdkk
   .#gsdokkk
   .#sdoorkk
   #ddorkkk#
   #ooo#....
   #ork#....
   #dk#.....
   .##......`
 const armNorth=`
   ..####..
   .#sggs#.
   .#sgdkk#
   .#ddkk#.
   #Oorkk#.
   #ooork#.
   #dkdkk#.
   #dsdkk#.
   .#sgsdk#
   .#gGgdd#
   ..#sgsk#
   ...#dk#.
   ....##..`
 const shoulder=[
  `..#####..............
   .#gGGgs##............
   .#Gggsdkk##..........
   #sgsddoddkk#.........
   #dddoooorkdk#........
   .#korkkddoork#.......
   ..#kkkkkkdoork#......
   ...####..#dddk#......
   ..........####.......`,
  `..#####.............
   .#gGGgs##...........
   .#Gggsdkk####.......
   #sgsddoddkkdk#......
   #dddoooorkkork#.....
   .#korkkddoorkk#.....
   ..#kkkkkkddkk#......
   ...##########.......`,
  `..#####............
   .#gGGgs##..........
   .#Gggsdkk####......
   #sgsddoodkOork#....
   #dddoooorkoork#....
   .#korkkddkdkk#.....
   ..#kkkkkk####......
   ...######..........`]
 const frames=[]
 for(let lift of [false,true])for(let face=0;face<4;face++)for(let i=0;i<(lift?3:5);i++){
  start(40,40,0)
  const step=lift?0:i,up=step%2,sink=lift?[2,3,1][i]:0
  const west=face===3,phase=lift?i:2
  const pos=560*(face*9+step)
  function slice(y0,y1,dx,dy,cut=0){
   for(let y=y0;y<y1;y++)for(let x=cut;x<20-cut;x++){
    let c=walk[pos+y*20+x]
    if(c)p(10+dx+x,4+dy+y,c)
   }
  }
  if(face===0){
   // The down-facing view needs a wide stance for the boot tips to
   // remain visible behind the drum. Exchange their depth on each stride.
   for(let rev of [false,true]){
    const back=step===(rev?1:3),push=step===(rev?3:1)
    detail(push?7:back?10:(lift||step===0||rev===(step===4)?8:10),back?24:26,`
      ....####.
      ...#orkk#
      ..#orkkk#
      ..#kkk##.
      .#sdkk#..
      .#####...`,rev)
    detail(9,15-up+sink,armSouth,rev)
   }
   slice(0,16-up,0,-3+Math.min(2,sink))
   barrel(12,lift?18:17-up)
   for(let rev of [false,true])detail(lift&&i===0?7:9,21-up+sink,glove[phase],rev)
  }else if(face===1){
   // Looking away, the body hides most of the barrel. The top rim and
   // the two hands are visible separately, above and outside the hair.
   barrel(12,0)
   if(step===2||step===4){
    // On the passing step one heel comes off the floor behind the other.
    detail(15,26,`
      #nnnnnnnn#
      .#or##kr#.
      .#rk##dd#.
      #kkk#ksk#.
      #dsk####..
      .###......`,step===4)
   }else slice(22,28,0,0)
   slice(15,23,0,Math.min(1,sink),6)
   for(let rev of [false,true]){
    detail(12,18-up+sink,'..#### .#oodk #rokkk .#dkkk ..####',rev)
    detail(9,10-up+sink,armNorth,rev)
    detail(9,8-up+sink,glove[phase],rev)
   }
   slice(0,15-up,0,1+sink)
  }else{
   // Brace the shoulders toward the rear, with one hand reaching around
   // the far edge and one locking under the moulded centre rib.
   let bend=lift?[2,2,1][i]:0,mir=west?-1:1
   slice(22,28,0,0)
   detail(13,16-up+sink,`
    ..########...
    .#sGgddkOOk#.
    #sgdkkdoook#.
    #gsdkkkoork#.
    #sdkddkkdkk#.
    .#dkkkkkdk#..
    .#kdkddkkk#..
    ..#dsggskk#..
    ..#kkkkkk#...
    ...#nnnnn#...
    ...######....`,west)
   slice(0,16-up,mir*(-3+Math.min(1,sink)),sink-1)
   barrel(west?0:24,8-up+bend)
   detail(11,17-up+sink,shoulder[phase],west)
   detail(23,18-up+sink+(lift&&i===0?1:0),glove[phase],west)
   detail(0,14-up+bend,glove[phase],!west)
  }
  frames.push(a)
 }
 emit('kkCarry',Buffer.concat(frames))
})()
