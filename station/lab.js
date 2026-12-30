// The fixture room uses the same 16 px foot grid as the field.
{
 start(240,160,65)
 r(0,0,240,25,50);r(0,3,240,1,51);r(0,21,240,2,48)
 for(let i=0;i<240;i+=16){
  r(i,3,1,18,49);r(i+1,4,1,14,51)
  for(let j=24;j<160;j+=16){
   r(i,j,15,15,((i+j)&16)?68:67)
   r(i,j,15,1,69);r(i,j+1,1,14,68)
  }
 }
 for(let j of [0,228]){r(j,22,12,122,49);r(j+2,22,8,122,50)}
 for(let y of [97,111])for(let x=17;x<224;x+=12)r(x,y,7,1,93)
 for(let x of [48,68,88,108,128,148,168,188]){
  for(let k=-2;k<=2;k++)p(x-Math.abs(k),104+k,70)
 }
 r(0,144,240,16,48);r(0,144,240,1,51)
 emit('testFloor')
}
