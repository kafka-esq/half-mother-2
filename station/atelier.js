// Indexed pixel drawing tool. Coordinates are in LCD pixels.
const fs=require('fs')
let src=fs.readFileSync('base.h','utf8')
let hex=`302438 504052 705568 93716c ba9078 dcb788 f0d8a2 fff1bd
233447 32485a 44616c 5b8081 79a096 9dbca5 cad7ac eae8bc
564358 80505c a44646 cb5941 e77d43 f6ad54 ffdb79 fff8d8
564c59 716268 897776 a18d80 b59f8b cab297 dcc5a7 eed7b3
564239 803e2e a75634 c57b41 eaa561 f2a075 ffc78c ffe4ab
242138 303551 40567a 547ca1 74afc3 96d5d1 c6e6cb fff9db
393349 58596a 838489 a5a7a2 c4c6ac dedbb6 f7e6be fffff0
33233a 542f32 793b2c a95431 cb7541 ed9552 ffba72 ffd092
46374b 634254 844654 a54e53 c56556 e08462 f1aa74 ffdb93 141a2b 293444 394959 627889 93adba bcced1 dfe7dc fffae2 360f28 661536 971a33 c32035 e73b36 fd6551 ffaf53 ffe692`.split(/\s+/)
const pal=hex.map(s=>{let v=parseInt(s,16);return (v>>19)+32*(v>>11&31)+1024*(v>>3&31)})
src=src.replace(/(colors\[\]=\{[^}]+)/,(_,s)=>s+pal.join(',')+',\n')
let a,w,h,seed=17
function rand(n){seed=seed*16807%2147483647;return seed%n}
function start(W=240,H=160,c=40){w=W;h=H;a=Buffer.alloc(w*h,c)}
function emit(k,b=a){src=src.replace(new RegExp('alignas[(]4[)] const unsigned char '+k+'\\[\\]=\\{[^}]*\\};','g'),'');src+='\nalignas(4) const unsigned char '+k+'[]={\n'+b.join(',').replace(/((?:\d+,){80})/g,'$1\n')+'};\n'}
function p(x,y,c){if(x>=0&&y>=0&&x<w&&y<h)a[x+y*w]=c}
function r(x,y,u,v,c){for(let j=y;j<y+v;j++)for(let i=x;i<x+u;i++)p(i,j,c)}
function l(x,y,X,Y,c){let n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);for(let i=0;i<=n;i++)p(Math.round(x+i*(X-x)/n),Math.round(y+i*(Y-y)/n),c)}
function o(x,y,u,v,c){for(let i=-u;i<=u;i++)for(let j=-v;j<=v;j++)if(i*i*v*v+j*j*u*u<=(u+.25)**2*(v+.25)**2)p(x+i,y+j,c)}
function b(x,y,u,v,c,k=40){r(x,y,u,v,k);r(x+1,y+1,u-2,v-2,c)}
function q(x,y,u,v,c){r(x+2,y,u-4,v,c);r(x+1,y+1,u-2,v-2,c);r(x,y+2,u,v-4,c)}
function stamp(x,y,s,m,flip=false){s.trim().split(/\s+/).forEach((row,j)=>[...row].forEach((k,i)=>{if(k!='.')p(x+(flip?row.length-i-1:i),y+j,m[k]??1)}))}
let letters=src.match(/letters\[\]=\{([^}]+)/)[1].trim().split(',').map(Number)
function word(x,y,s,c){for(let ch of s){for(let i=0;i<5;i++)for(let j=0;j<7;j++)if(letters[ch.charCodeAt(0)*5+i]>>j&1)p(x+i,y+j,c);x+=6}}
function cable(x,y,X,Y,drop,c){for(let i=x;i<=X;i++){let t=(i-x)/(X-x);p(i,Math.round(y+(Y-y)*t+4*drop*t*(1-t)),c)}}
function bag(x,y,t=98){
 q(x+4,y-3,8,6,40);r(x+6,y-1,4,2,68);q(x,y,17,12,40);q(x+1,y+1,15,10,t);r(x+1,y+3,15,1,t+1);r(x+2,y+1,12,1,t+2);r(x+2,y+9,13,2,t-1)
 for(let i of [3,12]){r(x+i,y+1,2,10,41);r(x+i,y+5,2,2,61)}r(x+7,y+5,3,2,94)
}
function seat(x,y,u){
 q(x,y,u,18,40);q(x+1,y+1,u-2,16,105);q(x+2,y+1,u-4,8,107);r(x+3,y+2,u-6,1,109);r(x+1,y+8,u-2,2,106)
 for(let i=x+9;i<x+u-5;i+=11){r(i,y+3,1,5,106);p(i,y+7,105)}
 r(x+1,y+10,u-2,4,108);r(x+2,y+10,u-4,1,110);r(x+2,y+14,u-4,1,106)
 for(let i of [x,x+u-4]){b(i,y+8,4,8,50);r(i+1,y+9,2,2,92)}
}
function floor(train=false){
 for(let y=46;y<160;y++)for(let x=0;x<240;x++){
 let s=(x+Math.floor(y*.6)+12)%101,lit=s<49&&s>5&&s!=27
 let c=lit?70:68
 if(train)c--
 if(train?y%12==0:(y%19==0||(x+19*Math.floor(y/19))%38==0))c--
 if(y<51)c-=2
 if(x<15||x>224)c-=1
 p(x,y,c)}
 for(let i=0;i<53;i++){let x=rand(236),y=53+rand(89);r(x,y,2+rand(4),1,a[y*240+x]-1)}
 for(let x of [0,225])for(let y of [47,112]){r(x,y,15,y==47?49:35,49);r(x+2,y,10,y==47?49:35,50);r(x+3,y,1,y==47?49:35,52)}
 for(let y of [94,110])r(224,y,16,2,45)
 r(224,96,16,14,66);for(let x=225;x<240;x+=4)r(x,96,1,14,67)
}
// Scene-specific accents
function ref(t){
 if(t==-1){
 for(let y=51;y<143;y++)for(let x=15;x<225;x++){
 let edge=Math.min(y-51,142-y)
 let c=edge<4?49:edge==4?91:edge<9?51:edge==9?48:edge==10?92:89
 if(edge>=11){c=(a[y*240+x]>68?90:89);if((x+Math.floor(y*.6)+12)%101==21)c=89}
 p(x,y,c)
 }
 for(let i=0;i<25;i++){let x=rand(192)+21,y=65+rand(65);r(x,y,1+rand(3),1,rand(2)?91:88)}
 for(let [x,y] of [[179,119],[183,113],[47,75],[134,66],[63,129]]){
 r(x,y,7,4,88);r(x+1,y-1,6,4,92);r(x+2,y,3,1,90);p(x+2,y+1,90)}
 // Paired steel stanchions
 for(let x of [58,118,178]){r(x-1,46,6,11,48);r(x,45,3,11,90);r(x,45,1,11,94);r(x-2,56,8,2,48);r(x-1,56,6,1,91)}
 return
 }
 if(t==0){
 // Monitor suspended in front of the facade
 for(let x of [109,129])b(x,0,4,10,51)
 q(100,1,41,44,40);b(102,3,37,39,49);b(104,5,33,34,48);r(105,6,31,32,83)
 for(let y=6;y<=37;y+=3)r(105,y,31,1,82)
 for(let i=0;i<8;i++)r(115-i,30+i,11+2*i,1,48)
 stamp(110,7,`
.......#######.......
.....##wwwgggg##.....
....#wwwgggggggg#....
...#wwggfffffgggg#...
...#wggffffffffgg#...
..#wggffffffffffgg#..
..#wggffffffffffgg#..
..#wgfffffffffffsg#..
..#ggffssffffssffg#..
...#sggggssssgggg#...
..#fsffeeffffeeffs#..
..#fsffefffffeffss#..
..#ssfffffsfffffss#..
...#sfffffsfffffs#...
...#gfffsfffssffg#...
...#ggffgggggffgg#...
....#gggwgggwggg#....
....#ggg#####ggg#....
.....#ggggwgggg#.....
......#ggwwwgg#......
.......#######.......`,{w:87,g:86,f:92,s:90,e:48,'#':49})
 r(119,28,3,9,85);r(120,30,1,7,82)
 r(106,40,9,1,51);r(133,40,3,1,20)
 for(let x of [43,157]){b(x,7,41,34,48);r(x+1,8,39,31,81);r(x+2,9,37,1,83);word(x+15,20,'17',94);r(x+12,30,17,1,60);r(x+13,33,10,1,60)}
 for(let x of [43,157]){r(x+3,12,35,1,82);r(x+3,36,35,1,82);for(let j=0;j<5;j++){r(x+6,15+j*4,4,1,83);r(x+31,15+j*4,4,1,83)}}
 clock(26,16)
 b(183,6,54,15,48);word(187,10,'ARRIVALS',63)
 // Painted platform stripe
 for(let x=18;x<224;x+=9)r(x,137,6,1,45)
 }
 if(t==1){
 for(let x of [98,169]){
 r(x-2,18,4,10,42);o(x,18,6,6,45);o(x,18,5,5,61);o(x,18,3,4,63);r(x-5,13,11,2,48);r(x-4,22,9,1,48)}
 for(let i=0;i<4;i++){r(194+i*2,38,1,1,61);r(205+i*3,38,2,2,49)}
 r(119,50,35,2,68)
 }
 if(t==2){
 for(let x=71;x<160;x+=12){
 for(let y=16;y<43;y+=14){l(x,y,x+12,y+13,48);l(x+12,y,x,y+13,48);l(x+1,y,x+13,y+13,51)}
 }
 for(let [x,y] of [[165,87],[146,80],[195,125],[191,127],[75,71],[87,130],[68,126],[202,64],[42,61]]){
 r(x,y,7,4,67);r(x+1,y-1,6,4,93);r(x+2,y,3,1,90);p(x+2,y+1,90)}
 for(let x of [62,174]){b(x-1,9,10,10,48);o(x+3,13,3,3,58);o(x+2,12,1,1,61)}
 }
}
eval(fs.readFileSync("glass.js","utf8").replace("function enamel(t)","enamel=function(t)"))
function plates(t){
 // Split steel shell. The camera aperture moves independently of the fins.
 for(let side of [-1,1]){
 for(let j=0;j<2;j++){
 let sign=j?1:-1
 let offset=t==3?2:0
 for(let i=0;i<17;i++){
 let x=32+side*(i+3+offset),end=16+Math.floor(i/3),begin=i<11?Math.floor(Math.sqrt(121-i*i))+1:2
 if(j)end-=2
 for(let v=begin;v<=end;v++){
 let c=v==end||i==0||i==16||v==begin?40:v==end-1?j?89:92:v==begin+1?48:i<6?89:i<13?90:89
 if(!j&&v==end-2&&i>9&&i<14)c=117
 p(x,24+sign*v,c)
 }
 }
 }
 let x=32+side*16
 r(x-1,20,3,2,48);p(x-1,20,91);r(x-1,27,3,2,48);p(x-1,27,91)
 }
 r(30,2,5,5,48);r(31,2,3,3,91);p(32,3,9)
}
function train(){
 start();floor(true);r(0,0,240,46,51)
 for(let x=0;x<240;x+=60){
 q(x+4,2,52,32,48);q(x+5,3,50,30,92);q(x+6,4,48,28,49);q(x+7,5,46,26,85)
 r(x+7,14,46,15,86)
 for(let i=x+7;i<x+50;i+=6){let y=15+rand(9);r(i,y,6,29-y,52);r(i+2,y-2,2,3,52);r(i+1,y+2,2,2,55)}
 for(let i of [14,17,34])l(x+i,8,x+i-6,19,87)
 r(x+7,27,46,4,50);r(x+7,28,46,1,53);r(x+29,5,2,26,49);r(x+7,12,46,1,50)
 seat(x+1,31,58);seat(x+1,143,58)
 }
 r(0,0,240,3,48);r(0,3,240,1,91)
 for(let x of [20,42,81,159,197,219]){
 r(x,1,2,7,42);q(x-3,6,8,7,40);q(x-2,7,6,5,94);r(x-1,8,4,2,50)}
 for(let x of [58,118,178]){
 r(x-1,0,6,50,48);r(x,0,3,49,90);r(x,0,1,48,94)
 for(let y of [7,29,45])b(x-2,y,7,4,51)}
 for(let y of [54,134]){r(15,y,210,2,66);for(let x=16;x<220;x+=7)r(x,y,4,1,61)}
 for(let x of [0,225])for(let y of [55,76,114]){b(x,y,15,18,48);q(x+1,y,13,14,106);q(x+2,y+1,11,10,108);r(x+3,y+2,8,1,109)}
 bag(23,35);bag(198,34,82);bag(4,125,73)
 b(103,2,34,13,48);word(109,5,'C 17',62)
 ref(-1)
 wear(-1)
 emit('carriage')
}
function pane(x){
 for(let i=-24;i<=24;i++){
 let top=24-Math.round(Math.sqrt(576-i*i))
 r(x+i,top,1,45-top,42);r(x+i,top+2,1,42-top,45);r(x+i,top+4,1,40-top,49)
 if(Math.abs(i)<21){r(x+i,top+6,1,36-top,85);r(x+i,top+10,1,32-top,86)}
 }
 for(let i of [-16,-8,0,8,16])l(x,23,x+i,Math.round(24-Math.sqrt(400-i*i))+6,50)
 r(x-20,23,41,2,49);for(let i=-15;i<20;i+=10)r(x+i,25,2,18,50)
 r(x-23,32,47,13,49);for(let i=-21;i<20;i+=7)b(x+i,33,7,11,50,48)
 r(x-24,30,49,2,45)
}
function pillar(x){
 for(let [i,c] of [48,50,52,53,51,50,49,48,41].entries())r(x+i-4,0,1,49,c)
 for(let y of [0,8,34,44]){b(x-6,y,13,5,50);r(x-5,y+1,11,1,53)}
 r(x-7,47,15,3,48);r(x-6,47,13,1,51)
}
function clock(x,y){
 for(let [i,c] of [40,61,98,48,49,94,63].entries())o(x,y,15-i,15-i,c)
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)p(x+i*6,y+j*6,43)
 r(x-1,y-9,3,2,43);r(x-1,y+8,3,2,43);r(x-9,y,2,1,43);r(x+8,y,2,1,43)
 l(x,y,x-5,y-3,40);l(x,y,x+3,y-6,40);o(x,y,1,1,59)
}
function banner(x){
 r(x-10,0,21,36,48);r(x-9,0,19,34,58);r(x-8,0,15,33,59);r(x-6,0,1,32,60)
 word(x-5,14,'17',63);r(x-6,25,13,1,61);r(x-6,27,9,1,61)
 for(let i=-8;i<=8;i++)r(x+i,33,1,8-Math.abs(i),58)
}
function station(t){
 start();floor();r(0,0,240,46,44)
 for(let y=0;y<44;y+=5)for(let x=-rand(11);x<240;x+=13)r(x,y,12,4,rand(4)?44:43)
 for(let x of [30,90,150,210])pane(x)
 cable(-1,1,113,-3,12,40);cable(120,-5,248,1,16,40)
 for(let x=0;x<=240;x+=60)pillar(x)
 if(t==0){
 banner(60);banner(180);clock(120,18)
 b(93,33,55,14,48);word(97,36,'ARRIVALS',63)
 seat(7,36,45);seat(188,36,45);bag(20,40);bag(198,39,73)
 }else if(t==1){
 r(0,0,240,46,50);for(let x=0;x<240;x+=20){b(x,0,20,31,51,50);r(x+3,3,1,24,52);r(x+2,32,16,11,49)}
 for(let x of [0,90,179,228])pillar(x)
 for(let x of [18,41,64]){b(x,7,22,39,49);b(x+1,8,19,35,50);r(x+2,9,17,1,52);for(let y of [12,15,18,36,39])r(x+5,y,11,1,48);r(x+4,24,2,5,92);r(x+7,12,3,1,44)}
 b(111,0,51,47,48);b(114,2,45,43,85);r(115,17,43,27,86)
 for(let x=115;x<157;x+=6){let y=23+rand(9);r(x,y,6,44-y,52)}
 for(let x of [123,136,149])r(x,3,2,28,49)
 r(114,13,45,2,49);r(108,43,56,4,48);r(109,43,54,1,93)
 for(let x of [108,160]){r(x,1,2,41,61);r(x,15,2,14,48)}
 b(188,11,34,25,49);b(191,14,28,18,18);word(199,19,'17',21);b(183,36,45,12,42);r(184,37,43,2,45)
 }else{
 banner(180);b(63,4,112,42,48);b(68,8,102,37,49)
 for(let x=69;x<168;x+=8){r(x,10,6,33,50);r(x,10,1,33,51)}
 b(93,0,54,15,48);word(97,4,'CONTROL',62)
 for(let x of [60,175])for(let y=22;y<46;y+=6){r(x,y,8,6,40);for(let j=0;j<4;j++)l(x,y+j,x+7,y+j-3,61)}
 seat(8,35,43);bag(18,40);clock(210,17)
 }
 for(let x of [1,225])for(let y of [54,77,117]){b(x,y,14,18,48);b(x+1,y,12,14,50);r(x+3,y+2,7,1,52);r(x+3,y+5,7,6,49)}
 if(t==0){bag(1,70,73);bag(222,123);for(let [x,y] of [[37,129],[188,69],[178,73]]){r(x,y,8,4,67);r(x+1,y-1,6,4,94);r(x+2,y,3,1,90);p(x+2,y+1,90)}}
 ref(t)
 wear(t)
 emit('terminal'+t)
}
// The same head stamps and palette follow the character into prop actions.
const {front,side,back,garb12}=eval(fs.readFileSync('hero12.js','utf8'))
const hair={...garb12.faceInk,h:97,t:98,H:99,f:78,s:77,d:76,w:87,g:84,e:40,m:96,a:82,b:83,c:84,k:81,n:80,j:50,y:61,z:59}
const jacket=`
....#bckkcb#....
...#bbaaabbk#...
..#bbabcaakak#..
..#baabkaakak#..
..#ffabkaaass#..
..#sskkkkkkds#..
...##nnnnnn##...`
const arm=`
.....#bckk#.....
....#bbaaaak#...
...#abbbkaak#...
...#abbaaaak#...
...#kbbkaank#...
...#kasfskkk#...
....#nssnnn#....`
const legs=[`....#ak##ak#....
....#kk##kk#....
...#hhh##hhh#...
...#####.####...`,
`....#ak##kk#....
...#kkk##hh#....
...#thh#####....
...#####........`,
`....#kk##ak#....
....#hh##kkk#...
....#####hht#...
........#####...`]
const shoe=[`.....#kkaa#.....
.....#kkak#.....
.....#hhhhhh#...
.....########...`,
`...#kka##akk#...
..#akk#..#kk#...
..#hh#...#hthh#.
...##....######.`,
`....#ak##kka#...
...#kk#..#ka#...
..#hh#...#hhhh#.
..###....######.`]
let poses=[]
for(let f=0;f<4;f++)for(let i=0;i<8;i++){
 start(16,24,0)
 let sideOn=f>=2,flip=f==3,step=i%4==1?1:i%4==3?2:0,run=i>=4
 stamp(0,20,(sideOn?shoe:legs)[step],hair,flip)
 let y=step?0:1
 stamp(0,13+y,sideOn?arm:jacket,hair,flip)
 if(step&&sideOn){
 let x=step==1?3:8
 r(6,17,4,3,82);q(x-1,15,6,6,80);r(x,16,4,3,83);r(x+1,19,3,2,78)
 if(run){r(x,15,4,2,84);r(x+1,17,3,2,78)}}
 if(run&&!sideOn&&step){r(step==1?1:11,16,4,4,80);r(step==1?1:12,16,3,2,78)}
 if(!sideOn&&step){let x=step==1?11:2;r(x,16,3,3,83);r(x,18,3,2,77)}
 stamp(run&&sideOn?(flip?-1:1):0,y,[front,back,side,side][f],hair,flip)
 if(i%4==2){for(let dy=20;dy<24;dy++){let row=a.slice(dy*16,dy*16+16);let m=Buffer.from(row);row.fill(0);m.copy(row,1,0,7);m.copy(row,7,8,16)}}
 poses.push(a)
}
emit('walkNew',Buffer.concat(poses))
function person(k,head,m){
 start(16,24,0);stamp(0,20,legs[0],m);stamp(0,14,jacket,m);stamp(0,1,head,m);emit(k)
}
person('elder',`
.....######.....
...##ssssss##...
..#sffffffffs#..
.#wsfffffffssw#.
.#ggsffffffsgg#.
.#gwsssffssswg#.
.#gg##ffff##gg#.
.#sgfeffffefgs#.
.#ssfeffffefss#.
..#sffssssffs#..
..#sfggwwggfs#..
...#sgghhggs#...
....#ssssss#....
.....######.....`,{...hair,a:50,b:51,c:94,k:48,g:91})
person('woman',`
......#####.....
....##HHttt##...
...#HHHHttttt#..
..#HHHHtttthth#.
.#HHHttffttthh#.
.#HHttffffftth#.
.#httfffffffth#.
.#htfeffffefth#.
.#htfeffffefth#.
.#hssfffsffssh#.
.#hyfffffffsyh#.
.#hh#sshhss#hh#.
.##hh#ssss#hh##.
...##z####zz#...`,{...hair,H:76,t:75,h:98,a:105,b:108,c:61,k:104})
person('cp',`
.....######.....
...##wwwwwg##...
..#wwwwwwwwgg#..
..#wwwwwwwwgg#..
.#gwwwwwwwgggg#.
.#gg###gg###gg#.
.#g#yyz##yyz#g#.
.#j#zzh##zzh#j#.
.#jgg##gg##ggj#.
..#kgghhhgggk#..
..#kk#gjjg#kk#..
...##gj##jg##...
....#gjjjjg#....
.....######.....`,{...hair,w:94,g:91,a:48,b:50,c:92,k:80,j:49,h:40})
start(16,16,0);q(4,2,8,13,40);r(5,3,6,11,58);r(5,3,6,2,94);r(6,5,2,7,60);r(5,8,6,2,63);r(5,13,6,1,91);emit('soda')
start(16,20,0);b(1,4,14,16,49);for(let x of [3,6,9,12])r(x,6,1,12,51);o(7,4,7,4,40);o(7,4,6,3,92);o(7,4,5,2,48);r(6,10,4,3,61);emit('trash')
for(let i=0;i<2;i++){start(16,18,0);b(0,1,16,17,73);b(1,2,14,11,74,76);r(2,3,12,1,77);for(let x=3;x<13;x++){r(x,x+1,2,1,76);r(x,15-x,2,1,76)}r(1,14,14,1,76);for(let x of [2,12])r(x,14,2,3,49);if(i){r(2,2,12,1,101);r(3,2,6,1,103);p(13,3,102)}emit(i?'boxB':'boxA')}
for(let t=0;t<4;t++){
 start()
 for(let y=0;y<160;y++)for(let x=0;x<240;x++){let d=Math.hypot(x-120,(y-47)*1.5),m=Math.floor(d/9+Math.sin(y*.14+t*1.57)+Math.sin(x*.12)*.6);p(x,y,[48,49,50,49,49,48][(m+6)%6])}
 emit('pulse'+t)
}
for(let t=0;t<4;t++){
 start(64,56,0)
 for(let i of [-1,1]){
 let x=32+i*21
 l(x,22,x+i*4,10,40);r(x+i*4-1,9,3,4,40);p(x+i*4,10,61)
 l(x,36,x+i*5,48,40);l(x+1,36,x+i*5+1,48,90)
 r(x+i*5-1,46,4,4,40)
 q(x-6,16,13,24,1);q(x-5,17,11,20,89);q(x-4,17,9,10,91)
 r(x-3,18,4,1,117);b(x-5,23,11,9,48);r(x-3,25,7,2,84);r(x-3,28,5,1,50)
 for(let j=0;j<3;j++)r(x-3,33+j*2,7,1,48)
 }
 for(let [i,c] of [40,48,51,90,92].entries())o(32,26,22-i,19-i,c)
 o(33,29,18,14,89);o(32,31,16,12,48)
 for(let x=22;x<44;x+=4)r(x,36,2,6,40)
 q(23,40,18,6,40);r(25,41,14,2,90);r(28,43,8,2,49)
 l(32,11,41,1,40);r(40,0,3,3,59)
 q(17,13,31,22,40);q(18,14,29,19,49);r(20,15,23,1,53)
 for(let [i,c] of [40,90,48,1,58,59,t==1?63:60,t==1?63:62].entries())o(32,24,12-i,12-i,c)
 o(30,22,2,2,9);p(34,26,9);r(23,10,10,2,94);r(35,11,3,1,94)
 for(let x of [18,44]){r(x,20,3,3,40);p(x,20,93);r(x,27,2,3,61)}
 plates(t)
 enamel(t)
//insert
 // Tiny two-joint manipulator and a larger counterweight give the drone a stance.
 let u=t==3?6:t==2?12:10,v=t==3?31:t==2?42:46
 for(let i of [0,1,2,3]){l(17+i,35,u+i,v,40);l(u+i,v,u+6+i,v+4,40)}
 l(18,35,u+1,v,91);l(u+1,v,u+7,v+4,91)
 o(u+1,v,3,3,40);o(u+1,v,2,2,74);p(u,v-1,61)
 l(u+6,v+4,u+12,v+3,40);l(u+6,v+5,u+10,v+8,40)
 q(43,33,10,11,40);q(44,34,8,8,73);r(45,35,6,1,77);r(46,39,4,2,48)
 if(t==2||t==3){
 for(let x=22;x<=42;x++){
 let y=t==2?20+Math.floor((x-22)/4):26-Math.abs(32-x)
 for(let j=16;j<=y;j++)if((x-32)**2+(j-24)**2<109)p(x,j,j==y?40:j==y-1?92:50)
 }
 if(t==3){for(let i of [-1,1]){l(32+4*i,23,32-4*i,31,40);l(32+4*i,22,32-4*i,30,40)}}
 }
 emit('eye'+t)
}
eval(fs.readFileSync("detail.js","utf8"))
let ink,police,steps
eval(fs.readFileSync("cast.js","utf8"))
eval(fs.readFileSync("places.js","utf8")+"\ntrain();for(let t=0;t<3;t++)station(t);birds()")
eval(fs.readFileSync("type.js","utf8"))
eval(fs.readFileSync("castclose.js","utf8"))
eval(fs.readFileSync("places.js","utf8")+"\n"+fs.readFileSync("terminal.js","utf8"))
eval(fs.readFileSync('baton.js','utf8'))
eval(fs.readFileSync('projection.js','utf8'))
const ir=fs.readFileSync('include/iris.h','utf8').match(/irisArt\[\]=\{([^}]+)/)[1]
emit('eyePlate',Buffer.from(ir.trim().split(',').map(v=>Number(v)+192)))
eval(fs.readFileSync("square.js","utf8"))
for(const scene of ["block","roof","rescuer","lift","lab","dash","pry","tractor","windwalk","hev","fieldscanner","red_streets","lab_red","ceremony","gloves","misfire","hevswing","battlescanner","retreat","locker","grasp","brace","privacy","haul","kkrail","kksluice","kkdock","kkstrike","spillway","sideways","river","hazard","hunter10","havens10","hero10","kkgrip","east11","cast11","dog11","yard11"])eval(fs.readFileSync(scene+".js","utf8"))
eval(fs.readFileSync('places12.js','utf8'))
eval(fs.readFileSync('folio12.js','utf8'))
for(const name of ['ravencast13','village13','church13','raven13','seaside14','trestle14','roadcast14','highway14'])eval(fs.readFileSync(name+'.js','utf8'))
// Legacy tool, boat and crate poses sample the old cut lines. Finish those
// composites before installing the field and battle sheets at their ROM slots.
require('./art15')(src,emit)
require('./art15/acting')(emit)
require('./art15/hall')(src,emit)
emit('kkLookout15',require('./lookout15')())
emit('kkTide15',require('./shoals15')())
require('./tideprops15')(emit)
require("./rings16")(emit)
require("./dawn16")(emit)
for(const asset of ['prison17','uprising17','tower17','shore17','guardian17','core17','props17'])emit(asset,require('./'+asset)())
fs.writeFileSync('include/art.h',src)
