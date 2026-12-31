// Cut the shelves from exactly the same layout as the game. The exposed
// faces, cast shadows and tufts are decoration. Only the upper planes are
// landing surfaces. Each room occupies one 240 × 160 byte plane.
'use strict'
const fs=require('node:fs')
const path=require('node:path')
const tide=require('./lowtide15')
const W=240,H=160,size=W*H
module.exports=function shoals(){
 const source=fs.readFileSync(path.join(__dirname,'include/tide_layout.h'),'utf8')
 const rows=[...source.matchAll(/"([.#o*SEF]{15})"/g)].map(m=>m[1])
 if(rows.length!==15)throw Error('Expected three 15 × 5 layouts in tide_layout.h')
 const pages=tide()
 if(pages.length!==size*3)throw Error('Tide scene count')
 for(let i=0;i<3;i++)paint(pages.subarray(i*size,(i+1)*size),rows.slice(5*i,5*i+5),i)
 return pages
}
function paint(page,rows,room){
 let seed=307+997*room
 function pick(n){seed=seed*16807%2147483647;return seed%n}
 const rock=(u,v)=>u>=0&&u<15&&v>=0&&v<5&&'#SEF'.includes(rows[v][u])
 const onGrid=(x,y)=>x>=0&&x<W&&y>=0&&y<H
 const mask=Buffer.alloc(size)
 function high(x,y){return onGrid(x,y)&&mask[y*W+x]!==0}
 function put(x,y,c){if(onGrid(x,y))page[y*W+x]=c}
 function dab(x,y,c){if(high(x,y))page[y*W+x]=c}
 function stamp(x,y,s,m,paint=put,flip=false){
  const grid=s.trim().split(/\s+/)
  grid.forEach((row,j)=>{
   for(let i=0;i<row.length;i++)if(row[i]!=='.'){
    const c=m[row[i]]
    if(!c)throw Error('Unknown shoal ink '+row[i])
    paint(x+(flip?row.length-1-i:i),y+j,c)
   }
  })
 }
 // Long sheared planes interspersed with short chips. A continuous run
 // crosses cell borders, so a shared edge never acquires a dark seam.
 const run=[0,0,0,1,1,1,1,0,0,0,0,0,-1,-1,-1,-1,-1,0,0,0,0,1,1,0,0,0,0,0,0,0,-1,-1,-1,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0]
 const cut=(v,phase)=>run[(v+phase+room*13+run.length)%run.length]
 const cells=[]
 for(let j=0;j<5;j++)for(let i=0;i<15;i++)if(rock(i,j)){
  const x=16*i,y=16*j+64
  const n=!rock(i,j-1),s=!rock(i,j+1),w=!rock(i-1,j),e=!rock(i+1,j)
  const chisel=()=>[3,4,4,5,6][pick(5)]
  const nw=chisel(),ne=chisel(),sw=chisel(),se=chisel()
  cells.push({x,y,n,s,w,e})
  for(let u=-1;u<=16;u++)for(let v=-2;v<=17;v++){
   if(!onGrid(x+u,y+v))continue
   const west=w?cut(y+v,3*i):0,east=e?15+cut(y+v,3*i+23):15
   const top=n?-1+cut(x+u,j*9):0
   const base=s?16+Math.min(cut(x+u,j*7+19),0):15
   if(u<west||u>east||v<top||v>base)continue
   if((n&&w&&u+v<nw-1)||(n&&e&&15-u+v<ne-1))continue
   if((s&&w&&u+16-v<sw)||(s&&e&&15-u+16-v<se))continue
   mask[x+u+(y+v)*W]=1
  }
 }
 // Recesses at right angles have a tiny fillet. Diagonal contacts stay
 // open, even where two isolated shelves meet across a sandy corner.
 for(let j=0;j<5;j++)for(let i=0;i<15;i++)if(!rock(i,j)){
  for(const a of [-1,1])for(const b of [-1,1]){
   if(!rock(i+a,j)||!rock(i,j+b)||!rock(i+a,j+b))continue
   const x=i*16+(a>0?15:0),y=j*16+64+(b>0?15:0)
   for(let k=0;k<4;k++)for(let t=0;t<4-k;t++)mask[x-a*k+(y-b*t)*W]=1
  }
 }
 const [ink,split,side,stone,flat,light,edge,sun,cast,contact]=[
  [48,49,50,115,116,117,118,119,67,65],
  [48,114,50,90,91,117,118,94,67,65],
  [26,27,89,28,90,116,117,71,66,64]
 ][room]
 const front=[]
 for(let y=60;y<148;y++)for(let x=0;x<W;x++)if(high(x,y)){
  // Shadows lie on the beach. The darker contact stays at the base
  // even when the sun lowers and the cast shadow gets longer.
  if(!high(x,y+1)||!high(x+1,y)){
   for(let h=1;h<=4+(room>>1);h++){
    const d=Math.min(4,h)
    put(x+h,y+d+1,cast);put(x+h,y+d+2,cast)
   }
  }
  if(!high(x,y+1))front.push([x,y])
 }
 // Strata vary in width more slowly than the top edge. The reflected
 // blue band at their feet is broken where the stone is split.
 const facets=[0,0,1,1,1,1,1,2,2,2,2,1,1,1,0,0,1,1,2,2,2,2,2,3,3,2,1,1,1,1,1,1,0,0,0,0,1,1,1,1]
 for(const [x,y] of front){
  const depth=4+Number(cut(x,6*(y>>4))>0)
  const k=(x+room*11)%facets.length
  const dim=!high(x+1,y-1)
  const face=dim?split:[split,side,stone,split][facets[k]]
  put(x,y+depth+2,contact);put(x,y+depth+1,ink)
  put(x,y+depth,split)
  for(let h=1;h<depth;h++)put(x,y+h,h===1&&face===stone?side:face)
  if(facets[k]===0)put(x,y+depth-1,ink)
  if(k===7||k===18||k===34)put(x,y+2,light)
 }
 // Large, quiet sunward facets survive across a join. The short chips
 // only show up within the shelves, never out on the sand.
 for(let y=60;y<148;y++)for(let x=0;x<W;x++)dab(x,y,flat)
 for(const {x,y} of cells){
  const a=x+pick(11)-5,b=y+pick(12)-1
  const type=pick(5)
  if(type===0){
   stamp(a,b,`
    .......llllll....
    .....lllllllll...
    ..llllllllllll...
    .lllllllll..ddddd
    llllll.....dd....
    lll......dd......
    .......l.........`,{d:stone,l:light},dab)
  }else if(type===1){
   stamp(a,b,`
    ......lll.....
    ...llllllllll.
    .lllllllllllll
    .lllldd....ll.
    llddd.........
    .d.......dd...
    .......dd.....`,{d:stone,l:light},dab)
  }else if(type===2){
   stamp(a,b,`
    .....lllll..
    ...lllldll..
    ..llddd..dd.
    .lld.....l..
    ............
    ....dd......
    ..dd.l......`,{d:stone,l:light},dab)
  }else if(type===3){
   stamp(a,b,`
    ....lllllllllll
    ..lllllllllll..
    llllll.....dd..
    .......dddd....
    ....dd.........
    ...d...........`,{d:stone,l:light},dab)
  }
  if(pick(3)!==0){
   const u=x+pick(15),v=y+pick(14)
   stamp(u,v,'....dd. .ddd... d..ll.. .ll....',{d:stone,l:light},dab)
  }
 }
 // Sunlit facets sit behind a pale chalk lip. Keep the southern edge
 // continuous where a sole comes down, even on a single-cell ledge.
 for(let y=60;y<148;y++)for(let x=0;x<W;x++)if(high(x,y)){
  const n=!high(x,y-1),s=!high(x,y+1),w=!high(x-1,y),e=!high(x+1,y)
  if(n||s||w||e){
   const rim=n?edge:w?edge:s?light:stone
   put(x,y,rim)
   if(n&&cut(x,27)>0)put(x,y,sun)
  }else if(!high(x,y-2)||!high(x-2,y)){
   put(x,y,light)
  }else if(!high(x+2,y)||!high(x,y+2)){
   put(x,y,stone)
  }
 }
 // Branching cracks start at an exposed rim. The finest branches fade
 // into the local midtone a few pixels before the actor's feet.
 const fissures=[
  '.d....... .dd...... ..ddl.... ...dl.... .ddd..... d...d.... .....ddd. ......lll',
  '...d... ..ddl.. .ddl... .d..dd. ddl...d .dl.... ..d.... ...dd..',
  '..d..... ..dl.... ..dd.... ...d.... ...dddl. ..d..ddd .dl..... d.......'
 ]
 const crack={d:stone,l:light}
 const grass={d:room===2?48:22,g:room===2?50:52,y:room===2?45:54,k:49}
 const shells={o:ink,g:stone,h:edge,l:light}
 const tufts=[]
 for(const {x,y,n,s,w,e} of cells){
  const u=x+4+pick(9)
  if((n||s)&&pick(4)){
   const fromNorth=n&&(!s||pick(2))
   let v=fromNorth?y-2:y+17
   while(!high(u,v))v+=fromNorth?1:-1
   let art=fissures[pick(fissures.length)]
   if(!fromNorth)art=art.split(' ').reverse().join(' ')
   stamp(u-4,fromNorth?v:v-7,art,crack,dab,!!pick(2))
  }
  if((w||e)&&!n&&((x>>4)+(y>>4)+room)%3===1){
   const west=w&&!e||w&&((y>>4)&1)
   stamp(west?x:x+4,y+4,`
    ......d.....
    .....dd.....
    ...ddd......
    .kk...ddd...
    kk.ll....ddd
    .l.......ll.`,{...crack,k:side},dab,!west)
  }
  if(n&&pick(3)===0&&!tufts.some(([u,v])=>Math.abs(x-u)<32&&Math.abs(y-v)<24)){
   tufts.push([x,y])
   const col=x+(w?5:e?11:3+pick(11))
   stamp(col-4,y-5,pick(2)?`
    ....g....
    d..yg..g.
    .dygd.gd.
    .gggdgg..
    ..dgdd.gd
    ...dkkd..
    ..gggg...`:`
    .........
    .y...gy..
    ..g..d.g.
    g.gdgdg..
    gdgddg..g
    ..ddkkgg.
    ...ggg...`,grass,put,!!pick(2))
  }
  if(s&&pick(3)===0){
   const col=x+(w?6:e?10:4+pick(9))
   let v=y+17
   while(!high(col,v))v--
   stamp(col-3,v+2,'.hh.... hlgo.hl .ggo.lg .oo..oo',shells)
  }
 }
 // Chipped shale and shell clusters gather beside cuts, sparing the
 // open centres and avoiding deliberate circles or single bright dots.
 for(const {x,y,n,w,e} of cells){
  if(!(w||e)||pick(3))continue
  const col=w?x+1:x+9
  const v=y+(n?6:3)+pick(3)
  stamp(col,v,'..l... .hkd.. .dd..l l...hd kd...d',{...shells,d:stone,k:side},dab,e)
 }
 for(const {x,y} of cells){
  if(!high(x+8,y+14))throw Error('Lost stone footing at '+[room,x,y])
 }
 if(page.some(c=>!c||c>=128))throw Error('Invalid shoal palette index')
}
