// The Citadel aperture. 96 x 80, anchored on the gap between columns 47 and 48.
// Two suspended vanes slide on each side. The core stays on the same bearings.
const steel = {
    '#':112, k:113,d:114,s:115,g:116,a:117,w:119, t:39,b:38,c:37,'!':9,
    u:48,m:49,A:50, x:120,q:121,z:122,v:123,r:124,o:125,h:126,y:127,
    W:63, p:34,l:35,L:36
};
const crown = `
....................####........
...............#####gsdg#.......
...........####sssdd##ds#.......
.........##sgggaassdkk#d#.......
.......##sgsdkkkddssskk##.......
......#gask#kkddkkkkkkk#########
......#ddk#dsagggggggagaaaaaaaaa
.....#dkk#sdddddddddddssssssgggg
.....#kk#dk#####################
.....#kk#k#AmuuuuuuuAmuuuuuuuuuu
......##kk#uktbcccbkkkkttbbbbbbb
........##k###kkk###############
..........#dksssddddddddddddddss
...........##kdk###############k
.............###s#.....#sk#...##
...............#d#.....#kk#.....
...............##.......##......`;
const foot = `
..............###.........##....
............##ds#......##kss##..
...........#ddk#......#gakkkk###
..........#ddk#########kk#sgagaa
.........#sd#sasssssssssskddddds
........#gs#dk##################
.......#sd#k#uuuuuummmmAmmuuuuuu
.......#dk#k#tttkkkkktttttbbbbbb
.......#kk#k####################
........#kk#ddkkkkkkkdddsddddddd
.........##kksggssssssddkkkkkkkk
...........##kdsddkkkkkkk#######
.............###kkk#######mmmAmm
................###..#d#kk######
.....................###k#dsssss
.........................##kkddd
...........................#####`;
// Left vane faces the lamp. Right vane uses the same casting in shade.
const wing = `
.............###.........
............#ga#.........
............#sg#..##.....
...........#dsd#.#sd#....
...........#ddk#.#dk#....
.........###dk###kd#.....
........#sagkk#sdk#......
.......#sggg#ksdk#.......
......#sgsd#kkdk#........
.....#gssd#dddk#.....###.
....#sddd#dsdk#...###sw#.
....#dkk#dssk#.###gagso#.
...#skk#dssk###gsgsdkr#..
...#kk#dssk#ggassdkkzo#..
..#dk#ddsk#sdsdk#kkxo#...
..#sk#dsk#sdk###dkxqh#...
..#sk#ds#sdk#sgdk#xvh#...
.#gd#ds#dsk#sgdk#kxoh#...
.#sk#ds#sk#sgdk#ukqoh#...
.#dk#ds#dk#ddk#ut#xrh#...
.#dk#dk#kk#dk#utc#xvh#...
.#kk#dk####k#utbc#xrh#...
.#kk#kkkdk#k#utbc#xoh#...
#sd#kkk###kk#utbc#xoh#...
#sd#k#kdskkk#utbc#xvh#...
#dk#k#dssk#k#utbc#xrh#...
#kk#k#sdk#kk#utbc#xoh#...
#kk#k#dk#kkk#utbc#xoh#...
#kk#k#kk##kk#utbc#xrh#...
.#kk#kk#d#kk#utbc#xvh#...
.#dk#kk#d#kk#utbc#xrh#...
.#dk#kk#dskk#utbc#xoh#...
.#sk#kk#dsdk#utbc#xoh#...
..#d#kkk#dsk#utbc#xrh#...
..#d#kkk#dsk#utbc#xvh#...
..#k#kkk#ddk#utbc#xrh#...
...#k#kk#kdk#utbc#xoh#...
...#k#kkk#dk#utbc#xoh#...
....#kkdk#kk#utbc#xrh#...
....#kkdk#kkk#utc#xvh#...
.....#kdsk#kk#kut#xrh#...
......#kdsk#kk#ku#xoh#...
.......#kddk#kk##kxoh#...
........#kddk#kkk#xvr#...
.........#kkdk###k#xvh#..
..........#kkdk#kkk#qr#..
...........#kkdk##kk#r#..
............#kkdk###k##..
.............#kkdk#..#...
..............#kkd#......
...............##k#......
.................##......`;
const dent = `
.#####
#dssdd##
#as#kdkk#
#dk##kkk##
#k#.#dk###
.##.#dk#..
....###...`;
const leftFracture = `
.......#kk#krhh#.....
.......#kk#xrx#......
......#sdk#zz#.......
.....#skk########....
.....#kkk#dhzzkkk#...
.....##k##xr#kk#k#...
.......#k#xx#kk#k#...
.......##.##.##.#....
................#....`;
const aperture = [
    [5,8,10,12,13,14,15,16,17,18,18,19,19,20,20,20,21,21,21,21,21],
    [5,8,10,12,13,14,15,16,17,18,18,19,20,20,21,21,21,22,22,22,22,22],
    [5,8,11,13,14,15,16,17,18,19,20,20,21,21,22,22,23,23,23,23,23,23,23]
];
const vein = [
  [[17,25],[27,26],[32,33],[34,32],[41,37]],
  [[16,25],[20,29],[25,28],[29,37],[33,35],[38,41]],
  [[14,13],[19,20],[25,18],[28,26],[34,26],[41,37]]
];
const flame = `
..........ooohy.........
.......orhhyyyo.........
.....vrhhyyyyh...o......
...zvhohhhyyh..vh.......
..zrrooohhhyhhhy..ro....
..vvvrrohyyyyyyhhhy.....
.vvvrohhyyyyyyyyyyyh....
zvrrhyyyyWWWWWyyyyhhho..
vohyyyyWW!!!!!WWyyhhhoo.
hyyyyWW!!!!!!!!Wyyyhhho.
yyWWW!!!!!!!!!!WWyyyyyyh
hyyyWW!!!!!!!!!!WWyyyyyo
oohhyyyW!!!!!!!WWyyyyhh.
.roohhyyWW!!!!Wyyyhhoov.
..vvrohhyyWWWWyyyhhhov..
...vvvohhyyyyyyyhhoorv..
......roooohyhhhhoorv...
....v..vrrrohhoooorv....
......vv...vroorrv......
.............vrvv.......`;
function draw(f) {
    const b=Buffer.alloc(96*80);
    function p(x,y,k) {
        if(x<0||x>=96||y<5||y>76||!k||k>127) throw Error('Citadel pose '+[f,x,y,k]);
        b[y*96+x]=k;
    }
    function stamp(x,y,src,side=0,palette=steel) {
        src.trim().split('\n').forEach((line,j)=>{
            for(let i=0;i<line.length;i++) if(line[i]!=='.')
                p(side ? 95-x-i : x+i,y+j,palette[line[i]]);
        });
    }
    function arc(points,c) {
        for(let j=1;j<points.length;j++) {
            let [x,y]=points[j-1], [u,v]=points[j];
            const n=Math.max(Math.abs(u-x),Math.abs(v-y));
            for(let i=0;i<=n;i++) p(x+Math.round((u-x)*i/n),y+Math.round((v-y)*i/n),c);
        }
    }
    const dead=f===3;
    const shade={...steel,a:116,g:115,s:114,d:113};
    const ash={...steel,g:115,s:114,d:113,t:113,b:114,c:115,h:122,o:121,r:120,v:120};
    const ax=[9,7,1,4][f],ay=[13,12,12,19][f];
    for(let side=0;side<=1;side++) {
        let pal=dead ? ash : (side?shade:steel);
        stamp(16, [8,7,5,12][f],crown,side,pal);
        stamp(16, [57,58,60,60][f],foot,side,pal);
    }
    if(!dead){
        // A stepped shell lit by blue containment arcs, with a separate hot inner light.
        const curve=aperture[f];
        const disc=(spans,c,off=0)=>{
            spans.forEach((r,j)=>{
                for(let i=-r;i<r;i++){p(48+i,39-j+off,c);p(48+i,40+j+off,c);}
            });
        };
        const inset=(n)=>curve.slice(0,-n).map(r=>Math.max(1,r-n));
        disc(curve.slice().reverse(),112);
        disc(inset(1).reverse(),39);
        disc(inset(2).reverse(),17);
        disc(inset(3).reverse(),120);
        disc(inset(5).reverse(),121);
        disc(inset(7).reverse(),122);
        disc(inset(9).reverse(),123);
        disc(inset(11).reverse(),124);
        let left=48-curve.length;
        let top=40-curve.length;
        stamp(left+3,top+3,`
.......tbbbccccbbt
.....tbbcc
...tbb
..tb
.tb
.b
b`);
        stamp(left+2,top+6,`
....bcc
...bc
..bc
.b
b
b`,1);
        stamp(left+2,36,`
b
c
cc
bc
bc
b
t`);
        stamp(41,top+curve.length*2-6,`
.................c
...............ccb
.............bbc
..tttttttbbbbb
......tbt`);
        stamp(32,26,`
........vrrooooh
.....vrohyyhh
...vroWWhh
..voWWo
.vohho
.ohh
voo`);
        stamp([36,35,36][f],[31,30,29][f],flame,0,
              f===2?{...steel,y:63,h:127,o:126,W:9,r:125}:steel);
        if(f===1)stamp(39,27,`
.........oh..
.......vhh...o...
........hy..vh...
.......vyyroh....
......vhyyhh.....
.......hyyyy.....
.......hyyyyy....`);
        if(f===2){
            stamp(31,31,`
..........h......y
........hy.......y
......hy.........W...
.....hy...y......W....
...ooyh...y.....WW...
..hhyWWyyWWyyyyyWWyy
.yWWWWWWWWWWWWWWWWW!
..yyyyyyyyyyyyWWWW...
.....y......y..WWW...
..............y.W....
................W`);
        }
        for(let s=0;s<=1;s++){
            const path=vein[f].map(([x,y])=>s?[95-x,79-y]:[x,y]);
            arc(path.map(([x,y])=>[x,y+1]),38);
            arc(path,f===2 ? 9:37);
        }
    }else{
        stamp(33,32,`
......................qq
...........zv.......qzo
......xq....rv.....qrh
......qzv....r.oo.vrh.v
.......zorr..hrhyoho.v
.......qrhhorhyyhhrrq
.....qzzvroyyyyWhorrvzzq
...qzvrrrrohyWWyoovvvzzq
..qqzzvvroohyyhhorvq
..........rvhyyhor..
..........v.ohhrv...
.........v..rovqv...
............ov..q...
...........vq.......`);
        stamp(28,24,leftFracture);
        stamp(31,44,leftFracture,1);
    }
    for(let side=0;side<=1;side++){
        const x=ax+((dead&&side)?3:0),y=ay-((dead&&side)?9:0);
        const paint=dead ? ash : {...(side?shade:steel),
            ...(f===1?{t:38,b:37,c:9,r:125,o:126,h:127}:{}),
            ...(f===2?{r:38,o:37,h:9,v:39}:{}),
        };
        stamp(x,y,wing,side,paint);
        if(dead){
            stamp(x+6,y+22,dent,side);
            stamp(x+9,y+16,`
.....qro.#
....qr.##
....q.##
....##
...##
.###
#`,side);
        }else{
            stamp(x+4,y+20,`
...#
..#ht
..#yb
..#ht
..##
...#
`,side);
            stamp(x+11,y+[24,26,28][f],`
....cc
...c!!
....cc`,side);
        }
    }
    if(f===2){
        for(let side=0;side<2;side++) stamp(20,32,`
.................y...
.................W...
.................W....
.........yy......W.......
.....hyyWWWWWWWyyWyy.....
...hhyyyyyyyWWWWWWWWWWW...
hhyyyyWWWWWWWWWWWWWWWWWWWWWW
......hhyyyyyyyyyWyy.......
.............yy..W.
.................y`,side);
    }
    // A secondary glint follows the lower curve as the charge rises.
    if(!dead){
        stamp([33,32,31][f],[45,46,47][f],`
v....
rr....
.vro....
..vrrro....
....vrrooo.
......zvrrroooo
..........zzvvrrr`);
        if(f===2){
            stamp(29,46,`
..b.
..b.
...c
...!c
....c
.....b
......b
.......bt
.........bb`);
            stamp(65,28,`
.....c
...bc!c
..b..c...
.b...b`);
            arc([[21,29],[17,22],[19,18],[16,15],[20,9]],37);
            arc([[75,49],[79,57],[76,58],[80,64],[81,70]],37);
            arc([[21,28],[23,24],[30,24],[32,21]],9);
        }
    }else{
        stamp(33,46,`
.....o
..qvo.............qh
..#...............vo
.................vr.........
..rr...v..............
..#.....r..............r
........o............
..............v
..............q.
...........v.
`);
        stamp(54,25,`
.......v..
......rhq..
.........r
...r......
.oh..
.r....r
.q`);
        stamp(22,34,`
.....c
...tb!b
.....c
.....t
....b
....b
.....t`);
    }
    return b;
}
module.exports=()=>Buffer.concat([draw(0), draw(1), draw(2), draw(3)]);
