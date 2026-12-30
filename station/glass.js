// Orbital optic. Upper left window, soft hot spot, lower bounce, interrupted gold bezel.
function enamel(t){
 let colors={'#':112,k:113,d:114,s:115,g:116,a:117,w:118,W:119,x:120,q:121,z:122,v:123,r:124,o:125,h:126,y:127,Y:9}
 stamp(20,12,`
........#########........
......##ssgaaaaaas#......
.....#sggkk#####ksa#.....
....#agk#xxqqqqqx##g#....
...#ag#xqzvrrroovzx#g#...
..#ag#qzvrohhyyhorvx#g#..
..#skqzrohyWWYYyhovzxsk..
.#gkqvroyWYYYYYyhorvzxk#.
.#g#zroWWhhyyyhhorrvzxk#.
#skxvowWorrrrrrrrvvvzqxk#
#g#qrohorrrrvvvvvvowyq#d#
#g#zrrovrvvvzvvzvowyhq#d#
#g#zvvvzvvvvzzzzohhozz#d#
#s#zzzzzzzzzzzzvrrvzqq#d#
#skqzqzzzzzzzzzzqqqqxq#d#
.#dhqqqqzzzzqqqqqzqqxhk#.
.#kzoqxqqqqqqqxxxxxxosk#.
..#khhxxxxxxqxxxxxqohk#..
..#dzyohqxxxxxxxzohysk#..
...#kzoyyhhhhhhyyhokk#...
....#kkzrohhhhhorzkk#....
.....#dkkxxxxxxxxkd#.....
......##ddksssddk##......
........#########........`,colors)
 if(t==1){
  r(30,18,5,4,9);r(31,17,3,6,9);r(26,20,12,1,119);r(24,20,2,1,127);r(39,20,2,1,127)
  p(28,17,9);p(37,19,9)
 }
 if(t==0){p(31,19,119);p(33,18,127)}
}
