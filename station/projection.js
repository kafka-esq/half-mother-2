// Three optical plates. Redraw fixed architecture once, keep the projection and
// light displacement live on the console. Zero leaves the face unobscured.
{
start(240,160,0)
emit('blackPlate')
for(let side of [-1,1]){
 const X=i=>120+i*side
 const box=(x,y,length,height,c)=>r(X(x)-(side<0?length-1:0),y,length,height,c)
 for(let j=0;j<5;j++){
   let k=39+18*j
   box(k,0,17,120,j&1?40:1)
   box(k,4,2,116,41)
   box(k+6,0,2,120,97)
   for(let n=11;n<106;n+=25){
    box(k,n,15,4,96);box(k,n,9,1,99);box(k+7,n,2,1,101)
   }
 }
 for(let j=0;j<3;j++){
   let k=46+27*j
   l(X(k),0,X(21+14*j),26,98);l(X(k+1),0,X(22+14*j),26,96)
   l(X(k),120,X(21+14*j),94,98);l(X(k+2),120,X(23+14*j),94,41)
 }
 for(let i=70;i<100;i+=7){
   l(X(30),i,X(85),i+15,96)
 }
 for(let y of [7,8,81,82])box(41,y,74,1,y&1?41:98)
 for(let [x,y] of [[82,64],[102,61],[93,92],[54,50]]){
   box(x,y,13,9,40);box(x+1,y+1,11,6,16)
   box(x+2,y+2,5,1,20);box(x+2,y+4,8,1,18)
 }
}
for(let y of [0,1,2,3,4,5,6,7,8]){
 const k=41-3*y
 r(120-k,y,2*k,1,y%3==0?98:96)
 r(120-k,115-y,2*k,1,y%3==0?99:96)
}
for(let y of [11,13,14,97,98,101])r(103,y,34,1,99)
for(let y of [15,16,17,18,19,20,21])r(110,y,20,1,y%3==0?60:98)
emit('chamber')
}
