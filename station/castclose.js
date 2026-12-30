// 44 x 44 dialogue art. Span endpoints and stepped edges are adjusted on the final grid.
const ink0=112,K=113,D=114,S=115,G=116,A=117,W=118,I=119
function spans(y,rows,c){for(let [j,[x,X]] of rows.entries())r(x,y+j,X-x+1,1,c)}
function poly(c,...pts){
 for(let y=0;y<44;y++){
 let xs=[]
 for(let i=0;i<pts.length;i++){
 let [x1,y1]=pts[i],[x2,y2]=pts[(i+1)%pts.length]
 if((y>=y1&&y<y2)||(y>=y2&&y<y1))xs.push(Math.round(x1+(y-y1)*(x2-x1)/(y2-y1)))
 }
 xs.sort((a,b)=>a-b)
 for(let i=0;i+1<xs.length;i+=2)r(xs[i],y,xs[i+1]-xs[i]+1,1,c)
 }
}
function uniform(n){
 poly(ink0,[0,44],[1,39],[10,34],[12,29],[33,29],[36,35],[45,41],[44,45])
 poly(n==1?105:K,[0,45],[2,40],[12,34],[30,33],[44,42],[44,45])
 poly(n==1?108:D,[0,44],[3,40],[12,35],[21,44])
 poly(n==1?59:S,[1,43],[4,39],[12,35],[10,38])
 poly(ink0,[10,33],[16,31],[29,37],[25,45])
 poly(n==1?60:50,[8,34],[12,32],[23,40],[25,44],[20,44])
}
function mask(t){
 uniform(2)
 // A three-quarter respirator, with a low side canister and a raised nose bridge.
 let dome=[[15,29],[12,32],[10,34],[9,35],[8,36],[7,37],[6,38],[6,38],[5,39],[5,39],[5,39],[5,39],[4,39],[4,40],[4,40],[4,40],[4,40],[4,40],[5,40],[5,40],[5,39],[6,39],[6,39],[7,38],[7,38],[8,37],[9,37],[10,36],[10,36],[11,35],[12,34],[13,33],[14,32],[15,30],[17,28]]
 spans(1,dome,ink0);spans(2,dome.slice(1,-1).map(([x,X])=>[x+1,X-1]),D)
 spans(2,[[16,29],[13,32],[11,34],[10,35],[9,36],[8,37],[8,37],[7,38],[7,38],[7,38],[7,38],[7,38],[7,38],[8,38],[9,37],[11,37]],A)
 spans(2,[[17,27],[14,31],[12,32],[11,33],[10,34],[10,34],[9,34],[9,33],[9,32],[10,32],[12,31],[14,31],[18,30]],W)
 spans(3,[[16,24],[14,20],[13,17],[12,14]],I)
 poly(G,[6,13],[10,7],[10,12],[16,18],[13,27],[8,22])
 poly(S,[6,14],[9,12],[12,19],[11,27],[7,23])
 // Value ramps only at the ends of long steps
 for(let [x,y] of [[12,4],[10,6],[9,8],[27,2],[32,5],[33,8],[32,10],[29,13]])p(x,y,A)
 r(26,5,4,1,A);r(28,6,2,1,A)
 poly(A,[16,16],[28,13],[38,15],[38,22],[34,28],[31,33],[21,32],[16,28])
 poly(W,[24,16],[29,14],[34,21],[30,26],[25,22])
 poly(G,[14,19],[22,22],[28,28],[22,32],[15,28])
 poly(S,[14,22],[21,24],[24,31],[14,28])
 stamp(10,13,`
...sssgggssss.......
..gkkkkkkkkkds......
.sk##########ks.....
sk#qqzzzzqqx##k.....
dk#zvorrvvvqx#d.....
dk#rohhyhrvzq#k.....
dk#rWhhorrvzx#k.....
sk#ovrvvvzzx#kd.....
.gk#qzzzzqx#kd......
..sk######kds.......
...dkkkkddds........
.....ssss...........`,glassInk)
 stamp(30,13,`
..ssssss..
.dk####kd.
.k#qzzzq#k
.k#rvhor#k
.k#oyhvv#k
.k#hovzz#k
.dk#vzqx#d
..k#qqx#kd
..dk###kd.
...dkks...`,glassInk)
 if(t==1){r(14,18,3,1,127);r(33,17,2,1,127)}
 // Offset cheek vent, filter cap, lower return light
 stamp(2,19,`
...kkkkk.....
..kssggsk....
.ksgadkdsk...
#dsdk###kd#..
#sdk#dd#kk#..
#sdk#kk#kk#..
#ddk####kk#..
.kddkkkkd#...
..#kdddd#....
...#####.....`,glassInk)
 stamp(18,25,`
.....kkddsskk.....
...kdsggaaggskk...
..ksgssddddssgdk..
.ksgdkk####kkdssk.
#dgd#dssssssd#dsd#
#sgkk########kksd#
#sgk#dddddddd#ksd#
#sgk##########ksd#
#ssk#dddddddd#kdd#
#ddkk########kkdk#
.kddkkkkkkkkkkdk#.
..kkddddddddddk#..
....kkkkkkkkkk#...`,glassInk)
 for(let i of [0,3,6]){l(12+i,28+i,14+i,30+i,K);l(12+i,29+i,14+i,31+i,S)}
 r(26,39,6,1,S);r(27,40,4,1,K)
}
const glassInk={'#':112,k:113,d:114,s:115,g:116,a:117,w:118,W:119,x:120,q:121,z:122,v:123,r:124,o:125,h:126,y:127}
function human(n,t){
 uniform(n)
 let grey=n===0,girl=n===1,base=girl?77:78,sh=girl?75:77,deep=girl?74:75
 const dark=grey?S:girl?97:96,mid=grey?A:girl?99:97,hi=grey?W:girl?75:98
 // Jaw and temples, with a long cheek leading into the chin.
 let widths=[[16,28],[13,31],[11,33],[9,35],[8,36],[7,37],[6,37],[6,38],[5,38],[5,38],[5,38],[5,38],[5,38],[5,38],[5,38],[6,38],[6,38],[6,38],[6,38],[7,38],[7,38],[8,38],[9,38],[10,38],[10,37],[11,37],[12,36],[13,36],[14,35],[15,34],[16,32],[18,30],[20,28]]
 spans(2,widths,ink0)
 spans(3,widths.slice(1,-1).map(([x,X])=>[x+1,X-1]),sh)
 spans(4,widths.slice(2,-2).map(([x,X],i)=>[x+(i<14?5:6),X-1]),base)
 if(grey){
 spans(4,[[16,26],[14,23],[13,20],[13,17]],79)
 poly(mid,[6,13],[11,7],[10,13],[15,16],[13,24],[8,24])
 poly(hi,[7,13],[10,9],[10,14],[13,17],[9,17])
 r(20,11,8,1,77);r(24,13,7,1,77)
 }else{
 poly(dark,[3,20],[5,8],[12,3],[19,1],[29,1],[37,6],[40,15],[35,12],[32,9],[31,14],[22,10],[17,16],[17,12],[13,17],[12,24],[6,24])
 poly(mid,[6,16],[7,9],[12,5],[20,2],[29,2],[36,7],[37,11],[29,7],[29,11],[21,7],[15,12],[12,12],[10,18])
 poly(hi,[9,10],[14,5],[21,3],[25,4],[18,5],[15,8],[14,7])
 if(girl){
 poly(dark,[2,33],[4,17],[12,14],[15,30],[19,36],[10,34],[5,38],[7,32])
 poly(mid,[6,32],[7,18],[11,16],[12,29],[14,33],[9,30])
 poly(dark,[33,7],[39,11],[40,29],[43,34],[36,33],[34,28],[37,21])
 }
 }
 if(!girl){spans(19,[[8,11],[7,12],[7,12],[7,12],[8,12],[9,12]],sh);r(9,21,2,2,deep)}
 for(let x of [15,29]){
 let right=x>20
 let brow=grey?S:dark
 let y=grey?17:16
 if(t==1&&!right)y--
 l(x,y+(grey?1:0),x+5,y+(grey?0:1),brow)
 r(x+1,y,4,1,brow)
 r(x+1,20,4,4,girl?78:79)
 r(x+2,19,2,5,ink0);r(x+1,19,4,1,dark)
 p(x+2,20,G);r(x+1,24,3,1,sh)
 if(t==2){r(x,19,6,6,base);r(x,22,5,1,97);p(x+5,21,97)}
 }
 l(25,21,27,24,sh);r(25,25,3,1,deep);p(27,23,79)
 if(grey){
 poly(A,[13,29],[17,26],[23,25],[31,26],[34,30],[28,28],[22,27])
 poly(W,[15,28],[18,26],[24,26],[19,27])
 r(20,30,11,1,A);r(22,31,7,1,W)
 }else if(girl){r(11,24,2,3,62);r(16,26,3,1,76);r(32,26,3,1,76)}
 else {l(15,28,19,31,76);r(20,32,10,1,76);p(18,28,76)}
 let y=grey?28:29
 r(22,y,8,1,97)
 if(t==1){r(23,y,6,3,97);r(24,y+2,4,1,108)}
 else if(!grey){p(30,y-1,97);p(21,y+1,sh)}
 if(girl){poly(58,[9,34],[21,37],[34,34],[31,41],[20,43]);l(14,36,22,38,60)}
}
for(let n=0;n<4;n++){
 let frames=[]
 for(let t=0;t<3;t++){
  start(44,44,[49,104,88,50][n])
  if(n==2)mask(t);else human(n,t)
  frames.push(a)
 }
 emit('port'+n,Buffer.concat(frames))
}
