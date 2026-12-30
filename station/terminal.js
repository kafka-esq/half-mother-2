// A 45 x 16 tile concourse. Paint the back wall, floor and tracks once.
// Things that can obscure a walking person are emitted separately.
function layer(name){return Buffer.from(src.match(new RegExp(' '+name+'\\[\\]=\\{([^}]+)'))[1].trim().replace(/,$/,'').split(',').map(Number))}
function patch(data,width,x,y,X,Y,u,v){
 for(let j=0;j<v;j++)data.copy(a,(Y+j)*w+X,(y+j)*width+x,(y+j)*width+x+u)
}
const trainOld=layer('carriage'),hallOld=layer('terminal0')
start(432,160)
patch(trainOld,240,0,0,0,0,216,160)
patch(trainOld,240,14,0,216,0,192,160)
patch(trainOld,240,216,0,408,0,24,160)
for(let x of [209,398]){
 r(x,0,9,52,48);r(x+1,0,7,51,50);r(x+2,1,2,50,92)
 for(let y of [10,34,47])b(x-2,y,13,4,51)
}
for(let y=51;y<138;y++)for(let x=192;x<259;x++)p(x,y,a[y*w+175])
b(231,0,46,49,48);b(233,1,42,44,51);b(238,3,32,39,49)
for(let x of [241,255]){b(x,5,12,24,85);r(x+1,21,10,6,52);r(x+1,16,10,2,49);r(x,32,10,1,91)}
b(240,6,28,13,48);word(243,9,'EAST',62)
for(let x of [197,243,273,312]){r(x,135,7,2,67);r(x+1,134,6,2,92)}
bag(327,37,73);bag(346,37,50);bag(356,40,99)
emit('longCar')
start(720,256,68)
for(let y=72;y<224;y++)for(let x=0;x<720;x++){
 let u=(x*2+y*3)%320,v=(y-72)%16,z=(x+Math.floor((y-72)/16)*16)%32
 let light=u>46&&u<172&&Math.abs(u-109)>4&&y%53>3
 let c=(light?70:68)-(v==0||z==0?1:0)-(y<80||y>214?1:0)
 if(y>=134&&y<147)c=(y==134||y==146)?66:light?69:67
 if(y==137||y==143)c=45
 if(y>=184&&x>244&&x<439)c-=1
 p(x,y,c)
}
for(let i=0;i<180;i++){
 let x=rand(708),y=80+rand(140)
 r(x,y,2+rand(5),1,a[y*w+x]-1)
}
r(0,0,720,72,43)
for(let x=0;x<720;x+=60){
 // Glass vaults above the platform doors
 for(let i=-26;i<=26;i++){
 let top=32-Math.round(Math.sqrt(26*26-i*i)),X=x+i+30
 r(X,top,1,61-top,45);r(X,top+2,1,61-top,48)
 if(Math.abs(i)<24){r(X,top+5,1,60-top,85);r(X,top+10,1,53-top,86);r(X,43,1,16,94)}
 }
 for(let i=-20;i<=20;i+=10)l(x+30,33,x+30+i,37-Math.round(Math.sqrt(24*24-i*i)),50)
 for(let i=x+7;i<x+53;i+=6){let y=44+rand(9);r(i,y,6,61-y,52);r(i+1,y+2,2,2,55)}
 for(let i=10;i<=50;i+=10)r(x+i,32,2,30,49)
 for(let i of [32,41,57])r(x+5,i,50,2,49)
 b(x,60,60,12,49);for(let j=3;j<60;j+=9)b(x+j,62,8,9,50,48)
 r(x,59,60,1,93);r(x,72,60,2,48)
 for(let [i,c] of [48,50,52,53,51,50,49,48,41].entries())r(x+i-4,0,1,75,c)
 for(let y of [8,26,55,70]){b(x-6,y,13,5,50);r(x-5,y+1,11,1,53)}
}
for(let i=0;i<720;i+=120){cable(i,4,i+120,4,16,48);cable(i,-3,i+120,1,13,49)}
// Incoming track. A train is parked with open doors, baggage and a platform clock.
b(0,6,177,67,48);r(0,9,175,58,50);r(0,49,174,6,105);r(0,50,174,1,109)
for(let x of [3,29,111,138]){
 q(x,21,24,24,48);q(x+2,23,20,20,84);r(x+2,31,20,11,82);r(x+2,29,20,2,49);l(x+12,23,x+5,30,85)
}
for(let x of [7,137])for(let y of [58,61,64])r(x,y,28,1,49)
b(57,13,50,60,49);r(65,16,34,50,80);r(66,34,32,13,106);r(66,35,32,2,109)
for(let i=0;i<3;i++){r(62-i*2,62+i*4,40+4*i,4,48);r(62-i*2,62+i*4,40+4*i,1,91)}
for(let x of [59,100]){r(x,15,5,46,49);r(x+1,15,2,44,52)}
b(62,8,39,12,48);word(70,10,'C 17',63)
r(0,76,171,1,61);for(let x=1;x<172;x+=6)r(x,79,3,1,45)
bag(129,66,50);bag(143,67,75)
function sign(x,y,s,c=63){let u=s.length*6+10;b(x,y,u,16,48);r(x+2,y+1,u-4,1,51);word(x+5,y+5,s,c)}
function screenAt(x){for(let i of [x+9,x+30])b(i,0,4,26,50);patch(hallOld,240,100,1,x,20,41,44)}
screenAt(179);clock(30,19);sign(110,5,'ARRIVALS')
for(let i=0;i<2;i++){
 let x=251+i*75
 b(x,22,71,51,42);b(x+2,24,67,47,44);b(x+6,30,59,26,48);r(x+8,32,55,22,49)
 for(let j=x+10;j<x+59;j+=12){r(j,33,9,13,51);r(j,45,8,2,50)}
 for(let j=0;j<6;j++)r(x+12+j*9,31,1,23,90)
 b(x+2,54,67,6,43);r(x+3,55,65,2,46);for(let k=0;k<7;k++)r(x+7+k*9,61,1,8,42)
 sign(x+8,15,i?'BAGGAGE':'TICKETS',62)
}
sign(410,10,'DEPARTURES')
patch(hallOld,240,41,4,420,27,53,38)
clock(510,25);screenAt(548)
for(let x of [230,397,493,594]){foliage(x,80);bill(x-6,36,93)}
for(let x of [204,448,560]){r(x,116,34,2,67);for(let k=0;k<3;k++)l(x+29,111+k,x+34,116+k,45);for(let k=0;k<3;k++)l(x+29,121+k,x+34,116+k,45)}
// Fenced entrance narrows to one gate.
for(let y of [47,123]){
 b(621,y,99,53,48);r(623,y+2,97,48,50)
 for(let x=624;x<718;x+=11)for(let j=0;j<4;j++){l(x,y+2+j*12,x+10,y+13+j*12,49);l(x+10,y+2+j*12,x,y+13+j*12,52)}
 for(let x of [621,654,686,715])b(x,y,5,53,49)
}
sign(629,32,'INSPECTION',62);r(694,100,26,23,49)
for(let x=696;x<720;x+=5)r(x,100,2,23,51)
for(let x of [621,708])for(let y of [91,122]){b(x,y,9,11,48);o(x+4,y+4,3,3,58);p(x+3,y+3,63)}
// Lower walk, news kiosk and platform safety line.
for(let x of [85,380,527]){seat(x,170,51);bag(x+28,175,74);foliage(x-8,189)}
for(let y of [209,213])r(0,y,720,1,45)
for(let i=0;i<720;i+=12)r(i,216,7,2,61)
for(let i=0;i<720;i+=20){b(i,224,20,32,48);r(i+1,225,18,2,90);r(i+2,233,16,6,42)}
for(let y of [230,244]){r(0,y,720,3,89);r(0,y,720,1,92)}
for(let i=0;i<10;i++)bag(281+rand(38),180+rand(10),[99,50,82][i%3])
for(let x of [16,231,469,601]){for(let j=0;j<5;j++){let y=163+rand(39);r(x+j*2,y,7,3,93);r(x+j*2+1,y,4,1,90)}}
// Foreground column shadows and the reflected clerestory panes.
for(let x of [200,440,584]){
 for(let j=0;j<16;j++)for(let k=-8;k<10;k++){
 let X=x-j*2+k,Y=159+j
 p(X,Y,Math.max(65,a[Y*w+X]-2))
 }}
for(let x of [248,470,612])for(let j=0;j<15;j++)for(let k=0;k<26;k++)if(k%9!=0&&j%8!=0){
 let X=x+k-j,Y=77+j
 p(X,Y,Math.min(71,a[Y*w+X]+1))}
emit('concourse')
// Cast iron posts, elevated station kiosk and luggage carts, sorted at their foot line.
start(24,76,0)
for(let i=-6;i<=6;i++)r(12+i,0,1,70,[40,48,49,51,52,51,50,49,50,49,48,48,40][i+6])
for(let y of [2,7,42,57,62,68]){b(3,y,19,5,49);r(4,y+1,17,1,52)}
b(1,0,22,5,50);b(1,67,22,6,49);r(3,68,18,1,91);bill(7,30,93)
emit('column')
start(68,62,0)
b(3,20,62,41,43);b(5,21,58,23,48)
for(let i=0;i<5;i++){bill(7+i*11,26+i%2*3,i%2?93:110);b(i*11+6,47,11,11,44)}
b(1,41,66,6,43);r(2,42,64,2,46)
for(let i=0;i<8;i++){let c=i%2?58:93;r(2+i*8,11,8,10,c);o(6+i*8,20,4,3,c);r(2+i*8,13,8,2,c+1)}
sign(10,0,'PAPERS');emit('kiosk')
start(44,31,0)
for(let x of [8,35]){o(x,26,4,4,40);o(x,26,2,2,90)}
b(0,20,44,6,50);r(1,21,42,1,92);r(41,4,2,17,48);r(35,4,7,2,49)
bag(3,9,75);bag(20,10,49);bag(11,1,99);emit('trolley')
// Each station regular has four 5-cel directional strips.
const coats=[ [51,50,49,48], [108,106,105,104], [83,82,81,80], [45,44,43,42], [50,49,48,80] ]
const noggins=[`
....########....
...#GGWWWWGG#...
..#GWWWWWWWWG#..
.#GGGWWWWWGGGG#.
.#GGGWWWWGGGGA#.
.#GAAGGAGGAAAG#.
.#GGGAssssffG#..
..#GGGssffff#...
..#GGsssfff#s#..
...#Gsffssf#s#..
...#Gsdffsssf#..
....#Gssfffss#..
.....##sssss#...
.......#####....`,`
......#####.....
....##HHHHt##...
...#HHtHtttth#..
..#HtHHtHHttth#.
..#HHHHftffthh#.
.##Httfffffff#..
#tHhttfffffff#..
#hthtfsffff#f#..
#thhttfsfff#f#..
.##hthdsfffsf#..
..#hhhtssfff#...
..###hhhsss#....
....#RooRRR#....
....########....`,`
....########....
...#JJCCCCCB#...
..#JCCCBBBBBB#..
..#CBBBBBBBUU#..
.#BBBBBBBBBUU#..
.#UBBBBUUUUUUU#.
..#UUUU#######..
..#hhhsssffff#..
..#hsfsffff#f#..
..#hdssffff#f#..
...#hhssfffss#..
....#hhssfffs#..
.....#hsssss#...
......######....`,`
.....######.....
...##hhhhhth#...
..#hhttttttth#..
..#httttthhhh#..
.#hhthhhfffsf#..
.#hhhhfffffff#..
..#hhhsfffffs#..
..#hshsfff###...
..#hffsff#W#W#..
..#hdssssf###s#.
...#hsfsffffs#..
....#sssfssfs#..
.....#ssssss#...
......######....`,police]
eval(fs.readFileSync("commuters.js","utf8"))
// Pigeon takes off, beating its wings, then glides.
let flight=[]
for(let wings of [`..##.......##...
..#G#.....#G#...
..#WG#...#WG#...
..#GGW#.#WGG#...
...#AAUBUAA#....
....#UGGGU###...
.....#BBB#G#Y#..
...##GGAAB###...
..#GGAAA##......
..######........`,`................
................
................
....####..###...
.###WWWG##G#Y#..
#GAAGGGGGB###...
.####BAAAU#.....
...#AGA###......
..#GGG#.........
..####..........`,`................
................
..........###...
....######G#Y#..
.###WWGGGB###...
#GGAAUAAAUB#....
.####GGAAB##....
....#AGG#.......
....#GG#........
....#W#.........
.....#..........`]){
 start(16,12,0);stamp(0,0,wings,ink);flight.push(a)
}
emit('takeoff',Buffer.concat(flight))
// Packed two-layer texture. The low four bits are lens rings. The next two select the overlay.
let wave=Array.from({length:256},(_,i)=>Math.round(127+Math.sin(i*Math.PI/128)*126))
emit('sineLut',wave)
for(let layer=0;layer<2;layer++){
 start(512,128,0)
 for(let y=0;y<128;y++)for(let x=0;x<512;x++){
 let u=(x%256)-128,v=y-64
 let orbit=Math.hypot(u*.8,v),j=Math.floor(orbit*.42+Math.sin(Math.atan2(v,u)*6)*.72)&15
 let g=(x+2*y)&63,h=(x-2*y)&63
 p(x,y,layer?(g<2||h<2?32:g<8||h<8?16:0):128+j)
 }
 let other=Buffer.from(a);for(let k=0;k<128;k++)a.copy(other,k*512,k*512+2,k*512+512);emit(layer?'graticule':'optics',Buffer.concat([a,other]))
}
let rings=[]
for(let i=0;i<32;i++)for(let j=0;j<3;j++)for(let x=0;x<16;x++){
 let f=(1+Math.cos((x-i/2)*Math.PI/8))/2
 let value=(.7*f+Math.pow(f,12)*.3)+j*.14
 let tint=(x*2-i+32)%32
 let cr=27+value*38,cg=30+value*72,cb=59+value*68
 if(tint<3){cr+=30;cb+=18}
 rings.push((cr>>3)+32*(cg>>3)+1024*(cb>>3))
}
src+='\nalignas(4) const unsigned short lensPalette[]={'+rings.join(',')+'};\n'
let splinters=[]
for(let f=0;f<6;f++){
 start(88,64,0)
 for(let i=0;i<13;i++){
 let angle=i*2.4,R=7+f*4+(i%3)*4
 let xx=Math.cos(angle),yy=Math.sin(angle)*.76
 for(let j=0;j<10-f;j++){
 let x=44+Math.round((R+j)*xx),y=32+Math.round((R+j)*yy)
 r(x,y,f<3?3:1,f<4?2:1,j<5?63:60)
 }
 }
 if(f<3)for(let j=-20;j<=20;j++){let x=44+j,y=32-j;r(x,y,2,3,60);p(x,y,9)}
 splinters.push(a)
}
emit('shatter',Buffer.concat(splinters))
// Separate cast shadows from opaque sprites. Sort these in the ground pass only.
start(16,4,0);r(3,0,10,1,65);r(1,1,14,2,65);r(4,3,8,1,65);emit('groundContact')
start(12,4,0);r(2,1,8,2,66);r(4,0,4,1,66);emit('smallContact')
start(24,8,0);o(12,4,11,3,65);emit('postContact')
