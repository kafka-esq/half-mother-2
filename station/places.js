function foliage(x,y){
 o(x,y,10,2,65);b(x-6,y-9,13,10,74);b(x-7,y-11,15,4,75);r(x-5,y-10,10,1,77);r(x-4,y-6,2,5,76)
 for(let [u,v] of [[-8,-14],[7,-17],[1,-21],[-5,-20],[6,-12],[-3,-13],[2,-16]]){
 l(x,y-9,x+u,y+v,48);o(x+u,y+v,4,4,48);o(x+u,y+v,3,3,22);o(x+u-1,y+v-1,2,2,23);p(x+u-2,y+v-2,24)
 }
}
function bill(x,y,c){
 r(x,y,10,13,42);r(x,y,9,12,c);r(x+1,y+1,7,3,58);r(x+1,y+5,5,1,43);r(x+1,y+7,7,1,43);r(x+1,y+9,4,1,43);p(x+8,y+11,44)
}
function wear(t){
 if(t<0){
 // Reflected evening sky, terraced rooftops and a bent blind.
 for(let x=0;x<240;x+=60){
 for(let j=0;j<2;j++){
 let left=x+7+j*24
 r(left,6,22,21,85);r(left,10,22,14,86);r(left,16,22,9,94);r(left,19,22,7,110)
 for(let i=0;i<22;i+=6){
 let z=left+i,v=15+rand(9),width=Math.min(6,22-i)
 r(z,v,width,27-v,51);r(z+1,v-1,2,2,51)
 if(width>4){r(z+1,v+2,2,2,62);r(z+4,v+2,1,2,52)}
 }
 r(left,13,22,1,50);l(left+9,6,left+2,18,86);l(left+10,6,left+4,16,87)
 }}
 b(103,1,34,14,48);r(105,2,30,1,51);word(109,5,"C 17",62)
 for(let x of [20,42,81,159,197,219]){
 r(x,1,2,7,42);q(x-3,6,8,7,40);q(x-2,7,6,5,94);r(x-1,8,4,2,50)}
 for(let x of [1,61,121,181]){
 r(x+2,45,54,2,105);r(x+3,46,50,1,104);for(let i=0;i<5;i++)r(x+rand(44)+5,35+rand(8),rand(3)+1,1,107)
 }
 // A coat draped over a seat
 stamp(135,31,`
...#######......
..#LLJJJBU##....
.#JJJBBBBUBB#...
.#JBBBBBUUUBB#..
.#BBBBUU#UBUB#..
.#JBBBU#.#UBU#..
.#JBBBU#..#UB#..
.#BBUBU#..#UU#..
.#BUBUU#...##...
#BBUUU#.........
#UUBBU#.........
.#####..........`,ink)
 bag(44,39,50);bag(188,40,73);bag(202,39,105)
 for(let x of [1,222]){r(x,1,17,29,48);b(x+1,1,15,28,50);bill(x+3,6,93)}
 // Bottom edge faces the player. Folded newspaper on the near seat.
 for(let x of [0,60,120,180])seat(x+1,138,58)
 r(23,140,20,12,42);r(23,139,19,11,94);r(32,139,1,11,91);r(24,140,7,3,49)
 for(let j=0;j<4;j++){r(34,140+j*2,6,1,90);if(j>1)r(24,140+j*2,7,1,90)}
 return
 }
 // Keep scuffs in small groups where people would change direction.
 for(let [x,y] of [[29,71],[208,124],[119,119],[185,58],[68,134]]){
 for(let i=0;i<4;i++){let X=x+rand(11),Y=y+rand(6);r(X,Y,rand(4)+1,1,a[Y*w+X]-1)}
 }
 if(t==0){
 // Replace matching banners with a timetable and a sagging wire.
 b(41,4,53,38,48);b(43,6,49,33,80,51);word(45,9,'PLATFORM',62)
 for(let y=20;y<36;y+=4){
 for(let i=0;i<5;i++){let x=47+i*6;r(x,y,rand(4)+1,1,y==28?61:91)}
 r(82,y,5,2,y==28?60:52)}
 r(95,0,2,44,49);cable(136,-3,181,2,11,40);cable(139,-3,181,1,15,49);b(183,6,56,15,48);word(187,10,'ARRIVALS',63)
 foliage(46,54);foliage(228,52);bag(5,44,50);bag(212,43,76)
 for(let x of [149,160,171])bill(x,23+(x%3)*2,x==160?110:93)
 // Soft foreground platform lip
 for(let x=0;x<240;x+=24){r(x,146,24,14,48);r(x+1,147,23,2,90);r(x+1,150,23,1,50);r(x+1,153,23,5,49)}
 for(let x of [3,214]){b(x,131,22,30,49);b(x+2,134,18,23,50);r(x+3,136,13,2,52)}
 }else if(t==1){
 bill(22,18,93);bill(28,21,110);bill(68,12,93)
 cable(0,1,91,2,7,40);cable(163,1,235,4,6,48)
 for(let x of [0,224])for(let y of [54,119]){b(x,y,16,26,41);for(let i=0;i<3;i++){b(x+1,y+i*8,14,8,44);r(x+5,y+i*8+2,6,2,42)}}
 b(184,34,45,14,41);b(184,33,45,4,44);b(189,5,33,26,49);b(191,7,29,20,50);b(193,9,25,16,18);r(195,11,13,1,21);r(195,14,8,1,20);r(195,17,15,1,20);r(195,20,4,1,21)
 r(200,30,9,3,48);r(197,32,16,2,48);b(178,26,7,8,94);r(184,28,3,4,94);r(184,29,2,2,50)
 for(let i=0;i<3;i++)r(215,30+i,10,1,i==1?67:94)
 for(let x=0;x<240;x+=40)b(x,145,40,18,49)
 }else{
 b(186,1,54,44,43);b(188,2,50,41,45)
 bill(191,9,93);bill(198,12,94);bill(215,6,110);bill(221,12,93)
 r(188,33,52,9,49);r(188,32,52,1,48)
 for(let i=0;i<6;i++)r(189+8*i,35,6,1,51)
 for(let x of [10,43]){b(x,0,4,31,50);r(x+1,1,1,29,92)}
 cable(0,2,60,0,11,40);bill(33,19,94)
 for(let i=0;i<10;i++){let x=150+rand(41),y=78+rand(8);r(x,y,rand(4)+1,1,67)}
 for(let x=0;x<240;x+=32){b(x,145,32,15,48);r(x+1,146,29,1,51)}
 }
}
function birds(){
 let frames=[]
 for(let pose of [`
........###...
.......#WWG#..
.......#G#GY#.
......#UBBG#..
##...#BBUUG#..
#G###WGGUU#...
.#AGGAAAU#....
..##UUUG#.....
....####......
.....D.D......`,`
..............
..............
..............
.###..###.....
.#GW##GGG##...
..#AGGAAAU###.
...#UUUUB#WG#.
....#GGUB#G#G#
.....####.##Y.
.....D.D......`,`
.........###..
........#WWG#.
........#G#GY#
.......#UBBG#.
##....#BBUU#..
#G####WGGUU#..
.#AGGAAAUG#...
..##UUUGG#....
....#####.....
....D...D.....`]){
 start(16,12,0);stamp(0,0,pose,ink);frames.push(a)
 }
 emit('bird',Buffer.concat(frames))
}
