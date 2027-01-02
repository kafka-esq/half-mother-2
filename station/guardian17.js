// Four anchored poses. An armored wedge and two deep thigh plates make
// the guard read as a much heavier relative of the small green antlion.
'use strict'
module.exports=function guardian17(){
 const W=64,H=56,sheet=[]
 let a
 function px(x,y,c){
  if(x>=0&&x<W&&y>=0&&y<H)a[x+W*y]=c
 }
 function box(x,y,w,h,c){
  const u=Math.max(x,0),v=Math.min(x+w,W)
  if(u>=v)return
  for(let j=Math.max(y,0);j<Math.min(y+h,H);j++)a.fill(c,u+W*j,v+W*j)
 }
 function rows(x,y,w,...colors){colors.forEach((c,i)=>box(x,y+i,w,1,c))}
 function cols(x,y,h,...colors){colors.forEach((c,i)=>box(x+i,y,1,h,c))}
 function line(c,...v){
  for(let j=2;j<v.length;j+=2){
   const x=v[j-2],y=v[j-1],u=v[j]-x,t=v[j+1]-y,n=Math.max(Math.abs(u),Math.abs(t),1)
   for(let i=0;i<=n;i++)px(x+Math.round(i*u/n),y+Math.round(i*t/n),c)
  }
 }
 function plane(c,...v){
  const levels=v.filter((_,i)=>i&1)
  for(let y=Math.min(...levels);y<Math.max(...levels);y++){
   const hits=[]
   for(let i=0,j=v.length-2;i<v.length;j=i,i+=2){
    if((v[i+1]>y)===(v[j+1]>y))continue
    hits.push(Math.round(v[i]+(v[j]-v[i])*(y-v[i+1])/(v[j+1]-v[i+1])))
   }
   hits.sort((x,X)=>x-X)
   for(let i=0;i<hits.length;i+=2)box(hits[i],y,hits[i+1]-hits[i],1,c)
  }
 }
 function disc(x,y,c,profile){
  profile.forEach((w,i)=>{
   box(x-w,y-profile.length+1+i,w*2+1,1,c)
   box(x-w,y+profile.length-1-i,w*2+1,1,c)
  })
 }
 function stamp(x,y,art,ink,reverse=false){
  for(const [j,row] of art.trim().split(/\s+/).entries()){
   for(let i=0;i<row.length;i++)if(row[i]!=='.'){
    const c=ink[row[i]]
    if(!c)throw Error('Unmapped guard colour '+row[i])
    px(x+(reverse?row.length-i-1:i),y+j,c)
   }
  }
 }
 const ink={x:1,b:97,d:98,r:99,o:100,l:101,h:62,t:110,y:111,w:95,a:48,g:22,G:23,j:24,k:54,s:72,q:44,p:67,m:68}
 const shell=`
 ...........x............
 ..........xqx...x.......
 ..........xqpx.xqx......
 .........xqsppxqpx......
 .......xxpqmqpqspxx.....
 ......xqmqpppqsqppxx....
 .....xqympsppssspqpsx...
 ....xqyhqpssssbssqssx...
 ...xqyhqpqpssbsqppssx...
 ...xyhqppqpssbqsppsbxx..
 ..xqhqqssqppssqspsbssx..
 ..xqqqssbqspssqpssbxsbx.
 .xqmqssbsqspsppsbbxxbsx.
 .xqqpssbspsqpssbbxbxbx..
 xqqqssbspsqssbbxxbxbx...
 xqqpsbspssbbxxxbrxbx....
 xpqssbssbxxxbdooxbx.....
 xqssbsbxxbwylorxbxx.....
 xpsbxxxbdrolrdxbsx......
 xsxxbbxxdddbbxbxx.......
 .xxxdbbxxxxbxbx.........
 ..xbbdydbxxbxx..........
 ..xbxdooxbxxx...........
 ..xxbxlyxbx.............
 ...xbxyxbx..............
 ....xxxxx...............`
 const thorax=`
 ................xx.........x....
 ..............xxGgx.......xjx...
 ............xxjjGGgxx..xxxGGx...
 ...........xjkjGGggggxxjjGggxx..
 ..........xjjGGGggggaxjGGgggaax.
 ........xxjGGgggaaaaxjGGggaaaxx.
 .......xojGGgggaaaxxGGggaaaxbdx.
 ......xrojGgggaaxbbxxaaaaaxbrdx.
 .....xdohjgggaaxborbdxxxbbxyox..
 ....xboloxgaaxbrhhlobbddbxyrx...
 ...xbroddoxxxbrloorrdbbbxorbxx..
 ..xdlorddrddbroorrddbbdxrrbrdx..
 .xdrrrbdllordrdddbbrldxddxdodx..
 xddrdbblhyloobbbbdolobxdbxrdx...
 xbdbrdbrllorbdxxbbooobxbxbdx....
 .xxbrrdbrddbbbdrrxbbbbxxbxx.....
 ...xroobbbdbdbbooxbxxxxxx.......
 ....xrrolbxbbbrddbxx............
 .....xbbxxbxxxxxxx..............
 ......xxxx......................`
 const legPlate=`
 ....xxx........
 ...xlyoxx......
 ..xlhhloox.....
 .xlhlooorrx....
 .xhloorrddbx...
 xhlorrdrrbbx...
 xloorrdooobx...
 xorrrdollrdbx..
 xrrddoolordbx..
 xdrdorlrrddbx..
 xbddoolrddbx...
 .xbrorrdddbx...
 .xxbrddbbbbx...
 ...xbbbbxxx....`
 function poly(c,...pts){plane(c,...pts);line(1,...pts,pts[0],pts[1])}
 function rear(x,y,u,v,m,n){
   poly(98,x-1,y-2,u,v-2,u+3,v+1,x+2,y+3)
   line(100,x+1,y-2,u,v-1)
   poly(72,u-2,v,u+3,v-1,u+3,v+5,m,n,u-2,v+6)
   line(67,u,v+1,u,v+5,Math.round((u+m)*.5),Math.round((v+5+n)*.5))
   disc(u,v,1,[1,2,3,3]);disc(u,v,98,[1,2,2])
   rows(u-1,v-1,3,100,99)
 }
 function arm(x,y,k,j,m,n,flipped=false){
   poly(98,x-1,y-2,x+1,y+3,k+3,j+1,k,j-5)
   line(100,x,y-1,k,j-4)
   
   poly(72,k-3,j+1,k+3,j+2,k+2,j+9,m,n,k-3,j+7)
   line(44,k-1,j+7,k+Math.round((m-k)*.5),Math.round((n+j+7)*.5));line(1,m,n-2,m,n)
   stamp(k-7,j-6,legPlate,ink,flipped)
   rows(k-2,j+6,4,1,72,74)
 }
 for(let pose=0;pose<4;pose++){
   a=Buffer.alloc(W*H);sheet.push(a)
   const [x,y,h,v,s,t]=[[22,13,14,5,16,34],[25,17,16,11,18,38],[17,8,7,1,8,22],[22,31,7,26,12,41]][pose]
   const dead=pose===3,jump=pose===2
   if(dead){
     rear(38,43,55,26,62,42);rear(26,44,18,25,5,34)
   }else{
     rear(x+20,y+10,jump?50:55,y+7,jump?62:59,jump?34:44)
     rear(x+11,y+8,jump?22:28,y+12,jump?21:29,jump?41:44)
   }
   stamp(x,y,thorax,ink)
   if(dead){
     arm(34,42,48,43,59,52,true)
     arm(28,44,14,41,4,48,false)
   }else{
     arm(x+11,y+14,s,t,jump?4:12,jump?49:54)
     arm(x+17,y+14,jump?49:43,jump?28:31+pose*4,jump?55:40,jump?54:53,true)
   }
   stamp(h,v,shell,ink)
   if(jump){
     poly(98,h+5,v+19,h+6,v+24,h+15,v+26,h+10,v+29,h+4,v+28)
     line(62,h+6,v+23,h+10,v+25,h+13,v+25)
     poly(74,h+3,v+20,h+2,v+28,h+6,v+32,h+5,v+28,h+6,v+24)
     line(111,h+4,v+24,h+4,v+27)
   }
   if(dead){
     line(97,h+9,v+17,h+12,v+17,h+13,v+16)
     for(let i=0;i<6;i++){box(6+i*8,51+i%3,5,1,67);box(8+i*8,52+i%3,4,1,44)}
   }
 }
 return Buffer.concat(sheet)
}
