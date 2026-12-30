// Barricade interaction. North only, with the same anchor, crowbar arc
// and contact spark as the warehouse swing. Evaluate after windwalk and hev.
;(()=>{
 const read=name=>Buffer.from(src.match(new RegExp(' '+name+'\\[\\]=\\{([^}]+)'))[1].trim().split(',').map(Number))
 const walk=read('pryWalk'),north=read('pryNorth'),suited=read('hevSteps')
 const paint={'#':1,n:112,k:113,d:114,s:115,g:116,G:117,W:118,o:60,r:74}
 // Right gauntlet, rolled wrist and curved shoulder cap.
 const grip=`
 ...sdd.
 ...dkk.
 ..kkdk.
 ..Wggg.
 .dsoor.
 .gGgr..
 .dsk...`
 start(20,32,0)
 // Base the torso, boots and unoccupied left arm on the relaxed HEV pose.
 const standing=9*560
 suited.copy(a,80,standing,standing+560)
 const hold=5*640
 walk.copy(a,0,hold,hold+19*20)
 for(let y=19;y<23;y++)for(let x=11;x<18;x++){
  const i=x+20*y
  if(walk[hold+i])a[i]=walk[hold+i]
 }
 stamp(11,15,grip,paint)
 stamp(11,22,'g###.',paint)
 emit('hevPryWalk')
 const frames=[]
 const head=back.trim().split(/\s+/)
 for(let i=0;i<4;i++){
  start(32,48,0)
  const offset=i*1536
  north.copy(a,0,offset,offset+1536)
  // Plate against the bent upper back. It recedes under the collar as
  // his head tips forward. Boots stay planted at their original contacts.
  stamp(8,35,`
 ....gGddGg......
 ....GssssG......
 ...sdkkkdds.....
 ...ddgsggdd.....
 ...okkddkko.....
 ....ksggsk......
 .....nnnnnn.....
 ...ork....kro...
 ...rkk....kkr...
 ..kkk......kkk..
 .kskk......kksk.`,paint)
  // Fill any visible margins of the undersuit on the original contour.
  for(let y=34;y<47;y++)for(let x=0;x<32;x++){
   const ix=y*32+x,v=a[ix]
   if(v>=80&&v<=85)a[ix]=[112,113,114,116,116,118][v-80]
   if(y>=44&&(v===97||v===98))a[ix]=v===97?113:115
  }
  if(i===0)stamp(21,30,grip,paint)
  if(i===1){
   stamp(20,21,`
    sdd.
    dks.
    dks.
    dsgo
    dsdr
    dkks
    dkdg
    dkds
    dkds
    dkks
    sddg
    sgGs
    sgGs
    .dd.`,paint)
  }
  // Only the clothing changes. Leave every hair, ear, air gap, and
  // outline pixel on its source scanline, even during the deep lean.
  for(let y=0;y<48;y++)for(let x=0;x<32;x++){
   const ix=x+y*32,v=north[offset+ix],j=y-21-[1,0,2,3][i]
   if(v<=1||(head[j]&&x>=8&&x<24&&head[j][x-8]!=='.'))a[ix]=v
  }
  frames.push(a)
 }
 emit('hevPryNorth',Buffer.concat(frames))
})()
