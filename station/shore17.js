// At the end of the sand path. One calm band through the centre leaves
// moving actors legible. The same seam of red rock runs beneath both camps.
'use strict'
module.exports=function shore17(){
 const W=240,H=160,rooms=[]
 let a,seed=35903
 function next(n){seed=seed*16807%2147483647;return seed%n}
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
    if(!c)throw Error('Unmapped tide colour '+row[i])
    px(x+(reverse?row.length-i-1:i),y+j,c)
   }
  }
 }
 function skyline(n){
   box(0,8,W,9,108);box(0,17,W,10,109);box(0,27,W,12,110)
   for(let i=0;i<20;i++)box(next(W),6+next(18),8+next(26),1,109)
   const x=n?147:101
   disc(x,25,111,[3,6,7,8,9,10,10,11,11,11,11,11])
   disc(x,25,63,[3,5,6,7,8,9,9,10,10,10,10])
   rows(x-22,23,18,109);rows(x+4,29,25,110)
   plane(106,0,19,58,21,85,29,95,29,103,34,133,32,165,21,189,23,221,13,240,14,240,40,0,40)
   if(n){
    box(77,16,33,20,57);box(72,14,11,21,56);box(76,9,6,12,56)
    box(98,10,5,12,57);box(95,12,11,2,57);box(78,4,1,8,56)
    for(let i=81;i<109;i+=4)box(i,18,2,4,106)
    for(let i=88;i<138;i+=9)box(i,24,8,12,57)
    rows(105,25,29,106);rows(107,28,31,106)
    cols(115,16,15,57);cols(134,14,16,57)
    for(let i=0;i<19;i++)px(115+i,16+Math.round(i*(19-i)/23-i/10),57)
   }
   for(let i=0;i<4;i++){
     const u=x+17-i*9,v=6+i*2+(i%2)*3
     line(57,u,v,u+2,v+1,u+4,v)
   }
   box(0,36,W,30,42)
   rows(0,36,W,110,43)
   for(let i=0;i<37;i++)box(60+next(123),38+next(13),3+next(17),1,43)
   for(let i=0;i<16;i++)box(x-10+next(24),36+next(15),3+next(10),1,i%3?110:111)
 }
 function rock(x,y,w,h,g=1){
   const u=x+w,r=y-h,k=Math.floor(w*.54)
   plane(41,x-4,y,x,r+6,x+3,r+2,x+k,r-1,u-4,r+1,u,r+5,u+4,y-1,u-5,y+2,x+6,y+1)
   plane(64,x-1,y-2,x+1,r+7,x+k,r+1,x+k+3,r+4,x+k-1,r+12,x+k+1,r+15,x+k-4,y-5)
   plane(42,x+k-2,y-3,x+k+2,r+9,u-4,r+1,u,r+6,u-1,y-8)
   plane(66,x,r+10,x+4,r+3,x+k,r,x+k-1,r+7,x+6,r+11,x+3,r+17,x-1,y-5)
   plane(67,x+1,r+6,x+3,r+3,x+k,r-1,u-5,r+1,x+k+2,r+5,x+k-3,r+4,x+4,r+7)
   line(45,x+1,r+5,x+4,r+2,x+k,r-1,u-7,r+1)
   line(43,u-7,r+8,u-5,r+12,u-5,y-13)
   line(65,x+1,y-6,x+5,r+10,x+9,r+7)
   line(57,x+k-2,r+6,x+k+3,r+4,u-3,r+4)
   line(41,u-1,r+12,u-8,r+17,u-15,r+18)
   if(g&&r>1){
     box(x+5,r+1,k+1,2,22);line(23,x+3,r+2,x+k,r-1,u-4,r)
     for(let j=1;j<8;j++)box(x+4+next(k),r-next(4),1,4,22)
   }
   box(x+8,y-1,k+5,1,56)
 }
 function peb(x,y,s){
    box(x-s,y,s*2+4,1,43);box(x-s,y-1,s*2+1,1,64)
    box(x-s+1,y-2,s*2-1,1,66);box(x-s+1,y-2,s,1,69)
    if(s>3){box(x-s+2,y-3,s+2,1,67);box(x-s+3,y-4,s,1,69)}
 }
 function drain(x,y){
    const steel=[4,6,7,8,9,10,11,11,12,12,12,12,12]
    disc(x+4,y+6,40,steel);disc(x+3,y+1,56,steel);disc(x,y,67,steel)
    disc(x,y,72,[3,6,7,8,9,10,10,11,11,11,11,11])
    disc(x,y,112,[3,5,6,7,8,9,9,10,10,10,10])
    for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
     if(i*i+j*j<=96){
       if(j%5===0)px(x+i,y+j,64)
       if(i%4===0){px(x+i,y+j,65);px(x+i+1,y+j,41)}
     }
    }
    rows(x-5,y+11,11,65,67)
    for(let i=0;i<3;i++){box(x-5+4*i,y+13,2,5+i*2,43);box(x-5+4*i,y+13,1,3+i,75)}
    rows(x-3,y-12,7,70);line(69,x-10,y-7,x-7,y-10,x-4,y-11)
 }
 function fire(x,y){
   disc(x,y,44,[4,8,10,12,13])
   disc(x,y-2,43,[4,6,8,9])
   line(72,x-6,y-3,x+6,y);line(72,x-7,y,x+6,y-4)
   for(const p of [-9,-6,1,7])peb(x+p,y+2+(Math.abs(p)<7?1:0),2)
   stamp(x-6,y-19,`
   .......o....
   ...g....o...
   ............
   ......o...y.
   ......o.....
   ..o..go.....
   .....goo.oo.
   ...oogyooo..
   ..oooyyoo...
   ..ogyyyyog..
   ..ogyWWyogo.
   ..ogyWWyygo.
   .ogyyWWyygo.
   .ogWyyWWWgo.
   .ogyWWWWygo.
   ..oyWWWWygo.
   ...gyyyygo..
   ....ooooo...`,{o:60,g:61,y:62,W:63})
 }
 function beach(n){
   for(let i=0;i<W;i++){
     let h=Math.round(50+3*Math.sin((i-n*28)/23)+2*Math.cos(i/32))
     box(i,h,1,H-h,44);box(i,h+4,1,H-h-4,69)
     box(i,h+8,1,H-h-8,45)
     box(i,h+12+Math.round(6*Math.sin(i/27)),1,86,70)
   }
   for(let i=0;i<54;i++){
    let x=next(W),y=69+next(79)
    box(x,y,2+next(4),1,69)
    if(i&1)box(x+1,y+1,2,1,71)
    if(i%3===1)px(x+6,y-1,68)
   }
   for(let k=0;k<11;k++){
     let x=(k*73+next(18))%206+10,y=72+(k*17+next(5))%68
     line(69,x,y,x+5,y,x+11,y-2,x+19,y-2,x+23,y-3)
     box(x+5,y+1,4,1,71);box(x+10,y-1,8,1,71);box(x+17,y+2,4,1,69)
   }
   for(let i=0;i<240;i++){
    let b=146+Math.round(4*Math.sin((i-38*n)/17)+3*Math.cos(i/49))
    b=Math.max(145,b)
    box(i,b,1,22,69);box(i,b+3,1,22,44);box(i,b+7,1,22,43)
   }
   for(let i=0;i<22;i++)peb(next(W),151+next(10),1+next(5))
   for(const x of [0,6,16,84,97,160,199,202,222,237]){
    const y=155+next(6)
    line(22,x,y,x-3,y-4,x-5,y-5);line(22,x,y,x+1,y-6,x+3,y-8)
    line(23,x,y,x+4,y-4,x+6,y-4)
   }
 }
 for(let n=0;n<2;n++){
  a=Buffer.alloc(W*H,107);rooms.push(a);skyline(n);beach(n)
  if(!n){
   rock(50,50,28,30);rock(19,53,36,49);rock(-11,56,37,63);rock(30,57,19,25)
   rock(145,50,34,32);rock(168,56,38,40);rock(185,57,49,58);rock(213,51,39,64)
   drain(194,27)
   rock(146,54,15,22,0);rock(220,55,22,31,0)
   for(const x of [4,19,35,59,69,80,137,149,172,203,216,239])peb(x,55+next(7),2+next(4))
   // A hazard drum on its side, up against the cliff.
   rows(42,61,23,43,44);rows(41,51,17,41,58,59,60,59,58,58,98,97,41)
   cols(45,51,10,72,65);cols(55,51,10,72,65)
   disc(41,56,72,[1,2,3,4,4,4]);disc(41,56,73,[1,2,3,3,3])
   box(39,54,2,2,40);disc(51,55,71,[0,1,2,3]);box(51,53,1,3,58);px(51,57,58)
  }else{
   rock(-15,53,42,62);rock(11,55,33,49);rock(41,53,24,30)
   rock(177,53,29,32);rock(192,54,31,53);rock(208,53,40,64)
   // Workshop recessed into the cliff, three upright planks, open shutters.
   box(19,24,43,33,41);box(23,27,24,28,1)
   for(let j=0;j<6;j++)rows(49,27+j*5,12,72,98,73,74,72)
   cols(19,26,31,41,67,66,64);cols(45,26,31,41,67,66,64)
   rows(16,21,49,41,67,66,65,41);rows(18,53,45,72,66,67,65)
   cols(23,28,25,41,72,73,97);cols(39,26,26,97,72,74,72,97)
   rows(25,39,15,40,72,74);cols(32,34,5,72,71,61)
   box(31,33,4,1,64);line(72,33,32,33,30,36,28)
   for(const x of [6,15,62,69,87,162,178,211,219,237])peb(x,54+next(6),2+next(4))
   fire(76,58)
   for(let j=0;j<4;j++)cols(169+j*7,36-j,23+j,41,72,75,72)
   rows(166,42,32,72,75,74,72);rows(166,49,32,72,75,74,72)
   rows(180,39,6,56,71,69,69,69,64);box(181,41,4,1,74)
  }
  for(let k=0;k<18;k++){
    let x=(k%2===0?1:229)+next(9),y=64+next(85)
    if(y>79&&y<135&&k%3)continue
    peb(x,y,2+next(4))
   }
 }
 return Buffer.concat(rooms)
}
