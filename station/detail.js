// Secondary forms for the platform, maintenance bay and the scanner.
function model(){
 start(64,20,0)
 for(let i=0;i<64;i+=16){
 b(i,3,16,17,48);b(i+1,4,14,13,50);r(i+2,6,12,2,49)
 for(let j=0;j<3;j++)r(i+3+j*4,10,2,5,48)
 r(i+1,4,14,1,52);r(i+3,17,10,1,51)
 }
 b(0,0,64,6,42);r(1,1,62,1,91)
 for(let i=1;i<60;i+=8)for(let j=0;j<3;j++)r(i+2-j,2+j,4,1,61)
 emit('barrier')
 start(16,24,0)
 stamp(0,20,legs[0],hair);stamp(0,14,jacket,{...hair,a:48,b:50,c:92,k:80})
 stamp(0,1,`
....########....
...#hhhhhhht#...
..#httHHtttth#..
.#hhhtttttthhh#.
.#hhhffffffshh#.
.#hhfffffffssh#.
.#h#hhffffhh#h#.
.#ssf#ffff#fss#.
.#ssf#ffff#fss#.
..#sfffffsffs#..
...#ffshhhssf#..
...#ssffffss#...
....#dsffsd#....
.....######.....`,hair)
 emit('buddy')
 start(240,160,86)
 for(let y=0;y<100;y++)r(0,y,240,1,y<21?84:y<48?85:y<73?86:94)
 for(let x=0;x<240;x+=5){let y=62+rand(20);r(x,y,7,100-y,53);r(x+2,y-4,2,6,53)}
 for(let y=0;y<120;y++){let i=Math.floor(y/12);r(145-i,y,20+i*2,1,49);r(148-i,y,6+i,1,51);if(y%10<2)r(143-i,y,24+i*2,1,48)}
 for(let i=0;i<5;i++){r(158+i,0,1,48+i*3,48);r(158+i*2,32+i,4,19,48)}
 for(let x of [-8,39,84,170,214]){
 let y=x<0?34:x<80?48:x<140?67:x<200?62:44
 r(x,y,47,145-y,42);r(x+2,y+2,43,141-y,43)
 for(let i=0;i<3;i++){
 let u=x+8+14*i
 for(let j=y+13;j<129;j+=25){
 o(u,j,5,6,45);r(u-5,j,11,12,45);o(u,j,4,5,49);r(u-4,j,9,11,49)
 r(u-3,j,7,10,rand(3)?50:46);r(u-4,j,9,1,48);r(u,j-4,1,15,48);r(u-6,j+11,13,2,44)
 }}
 for(let z of [0,4])r(x-1,y+z,49,2,40)
 r(x+4,y-8,4,8,42)
 }
 for(let x of [62,193]){r(x,18,4,120,40);r(x-6,22,16,3,40);r(x-3,28,13,2,40)}
 for(let i of [0,6]){cable(0,7+i,62,23+i,6,40);cable(62,23+i,194,23+i,15+i,40);cable(194,23+i,240,i,4,40)}
 r(0,112,240,32,66);r(0,109,240,5,48)
 r(0,92,240,4,48);r(0,93,240,1,91)
 for(let y=96;y<160;y++)for(let x=0;x<240;x++){
 let c=(x+(y-96)*2)%157>50?69:67
 if((x+Math.floor(y/12)*17)%36==0||y%12==0)c--
 if(y>=144)c=49
 p(x,y,c)}
 for(let i=0;i<8;i++){b(i*32,144,32,17,49);r(i*32+1,145,30,1,90);for(let j=0;j<7;j++)r(i*32+3+j*4,148,2,11,48)}
 for(let x of [7,81,161,229]){q(x-3,85,7,13,48);r(x-2,86,5,3,90);r(x-2,91,5,2,61)}
 for(let x of [6,10,215]){r(x,132,15,1,68);r(x+2,133,11,1,68)}
 emit('vista')
}
model()
