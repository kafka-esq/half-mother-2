// 16 x 20. Upright objects share a baseline. Two frames of the plasma ball
// share a centre (8, 10) and silhouette so the pulse never changes its size.
'use strict'
const ink = {
 '#':112, k:113, d:114, s:115, g:116, l:117, a:118, w:119,
 K:80, j:81, b:82, i:83, c:84, u:85, v:86, t:39, e:38, h:37,
 m:22, f:23, n:24, N:25, E:17, T:18, G:19, H:20, U:21,
 o:72, p:73, x:74, z:75, L:76, P:78, B:79, X:8,
 q:120, D:121, r:123, R:124, S:125, O:126, Y:127,
 A:64, C:65, I:66, F:67, J:68, W:69, V:70, Z:71
}
function cell(rows,x=0,y=20-rows.length){
 const out=Buffer.alloc(16*20)
 rows.forEach((line,j)=>{
  if(line.length+x>16||j+y<0||j+y>=20)throw Error('Outside prop '+line)
  for(let i=0;i<line.length;i++){
   const c=line[i]
   if(c==='.')continue
   if(!(c in ink))throw Error('Bad ink '+c)
   out[x+i+(j+y)*16]=ink[c]
  }
 })
 return out
}
// A training perch accepts a gland. Open leaves confirm a hit even in greyscale.
function lure(done){
 const flower=done?[
 '.......##.......',
 '....###HU###....',
 '...#HGTHHETH#...',
 '..#HU###GT#GH#..',
 '.#HT#HUwUH#TGH#.',
 '.#G#UwUHHGH#GT#.',
 '..#TGHGGGGT#TE#.',
 '...#TGGGTTE###..',
 '..#n##EEE##nf#..',
 '..#fnn###nff#...'
 ]:[
 '......####......',
 '.....#YOSR#.....',
 '....#SwYOSR#....',
 '...#RSOOOSRr#...',
 '...#RSRSRRrr#...',
 '...#rRRrrrDr#...',
 '...#DrDDDqDq#...',
 '..#z#qDDqq#z#...',
 '..#Lz#####Lx#...',
 '...#zLx#zxx#....'
 ]
 return cell([...flower,
 '....##Pzxo##....',
 '.....#Loox#.....',
 '....#zzPzx#.....',
 '....#Lzzpx#.....',
 '.....#ddk#......',
 '....##sgdk##....',
 '...#ggssdddk#...',
 '..#sdkk##kkdk#..',
 '..###......###..'])
}
// Toggle axis has two visible end stops and a moving handle.
function pylon(done){
 const cap=done?[
 '....#aGGGGTs#...',
 '....#gHUUHGd#...',
 '....#sGHHGTd#...',
 '....##skkdk##...',
 '....#sA##Akk#...',
 '...##dA##Adk#...'
 ]:[
 '....#aSRRRrs#...',
 '....#gOYYORd#...',
 '....#sSOSSrd#...',
 '....##skkdk##...',
 '....#sA##Akk#...',
 '...##dA##Adk#...'
 ]
 return cell([
 '.....#######....', '....#laggsdd#...', ...cap,
 ...(done?[
 '...#lgk##kdk#...',
 '...#gdk##ksk#...',
 '...#sdksskd##...',
 '..##gZZVVW##k#..',
 '..#dWLLzzxx#k#..',
 '..#k#######dk#..'
 ]:[
 '..###########...',
 '..#lZZVVWsdkk#..',
 '..#sLLzzxx#dk#..',
 '...#######sdk#..',
 '...#sdk##kskk#..',
 '...#sdk##kddk#..'
 ]),
 '...#dskkkkkkk#..',
 '...##kkddkkk##..',
 '..#slllggssdd#..',
 '..#dskkddkkdk#..',
 '..#kkk####kkk#..',
 '..####....####..'])
}
// Barrel visibly drops behind the sandbags after the perch is cleared.
function nest(done){
 const gun=done?[
 '.........####...',
 '......###gddk#..',
 '....##gskkkdk#..',
 '..##gssdk#dk##..',
 '.#gddkk##k##....',
 '.#kk####dk##....'
 ]:[
 '..........###...',
 '.........#sgdk#.',
 '.........#kksk#.',
 '.....######kd##.',
 '....#glddd##k#..',
 '....#OS#kk#ddk#.',
 '.##.####gsskdk#.',
 '#gd##ssddkkkdk#.',
 '#kkdkkk##kdkk#..',
 '.######dkssdk#..'
 ]
 return cell([...gun,
 '..######kk####..',
 '.#ZZZVWW##VJJF#.',
 '.#WJJJFFoFFIIA#.',
 '..#FFIo#####o##.',
 '.#####ZVVVVW##..',
 '#VWWWoJJFJJFIZW#',
 '#FFIo#IFFFIoFFI#',
 '.##############.'])
}
// Forked emitter. Inner energy crawls up between the two prongs.
function emitter(on){
 return cell([
 '....##....##....',
 '...#gs#..#lg#...',
 '...#sd#..#gd#...',
 on?'..#luu#hh#utk#..':'..#sgd#..#gdk#..',
 on?'..#ghw#we#hck#..':'..#gd##..##sk#..',
 on?'..#de#hwhh#tk#..':'..#dk#....#dk#..',
 on?'..#dt#ehwe#tk#..':'..#dk#....#dk#..',
 on?'..#guh#wh#uek#..':'..#sd##..##dk#..',
 on?'...#lgehehtd#...':'...#gss##ddk#...',
 on?'...#dcuhhtdk#...':'...#dggssddk#...',
 '....##dddd##....',
 '.....#gssk#.....',
 '....##dkdk##....',
 '...#aggsssdk#...',
 on?'..#ggthwwhtdk#..':'..#gskkkkkddk#..',
 on?'..#sdtuhhutkk#..':'..#ddkbbbbkkk#..',
 '..#gddkkkkdsk#..',
 '.#sgssdddddkkk#.',
 '.#dkkk####kkkd#.',
 '.#####....####.'])
}
function orb(pulse){
 const ball=pulse?[
 '....heee....',
 '..ehhhhwhe..',
 '.euwhettthe.',
 '.huetthwwuh.',
 'ehheuhwwwwhe',
 'euwwheuhwwht',
 'ehhwhthhwute',
 'teuwwhhheute',
 '.teeewwueut.',
 '.tteeetthee.',
 '..ttheeeet..',
 '....tett....'
 ]:[
 '....teet....',
 '..ehhuueet..',
 '.ehwwueette.',
 '.hwwwehhuee.',
 'ehuethwwhetb',
 'euetuhwwuetc',
 'thteuhwweett',
 'tceeuuhhettb',
 '.theteettei.',
 '.behettteit.',
 '..bieeeeit..',
 '....tttt....'
 ]
 return cell(ball,2,4)
}
function mine(safe){
 const top=safe?[
 '......####......',
 '....##gssdk#....',
 '...#lsdddkdk#...',
 '..#g#kkkkkk#s#..',
 '..#skGHHHGTkd#..',
 '..#d##GGT##kk#..',
 '...#dkkkkddk#...'
 ]:[
 '......####......',
 '....##gssdk#....',
 '..##lsdddkdk##..',
 '.#sg#RRRRrR#sg#.',
 '.#dkSOYwwOORkd#.',
 '..#krSOOOSRrk#..',
 '...#drrrrrdk#...'
 ]
 return cell([...top,
 '...#sgddkksd#...',
 '...##dkddkk##...',
 ...(safe?[
 '..#gdk####kdg#..',
 '..#skdsggsdks#..',
 '...##kkkkkk##...',
 '.....######.....'
 ]:[
 '..#lgk#gs#kgl#..',
 '.#sd##dskk##ds#.',
 '.#dk.#skk#..#dk#',
 '#dk#.#dk#...#kk#',
 '###..###.....###'
 ])])
}
function med(){
 return cell([
 '.....######.....',
 '....#WJJFFI#....',
 '....#I####I#....',
 '..############..',
 '.#XwwwwwwXXZVJ#.',
 '#XWZIZXXXXVIFJW#',
 '#ZJVIVVRRVVFAIF#',
 '#VFIoZVRRVVIoIF#',
 '#W#IoRRRRRR#oFI#',
 '#F#BIrRRRRrWIFI#',
 '#IoWoWVRRVWIoII#',
 '#FIIoWWrrWJoAIA#',
 '#IIFoJJJJJIoIAA#',
 '.#IIoIIIIIAoAA#.',
 '..############..'])
}
function rounds(){
 return cell([
 '..############..',
 '.#VVVVWWWJJIIF#.',
 '#VzoLzzzzzzoxIF#',
 '#JxooxxxxxxoxIA#',
 '#o############o#',
 '#L#LxxxxZxxL#xz#',
 '#z#xzzzZXzxx#xx#',
 '#x#xzzLLLzzx#xp#',
 '#x#xzzLXLzzx#xp#',
 '#p#xzzLXLzzx#xp#',
 '#p#xzLLXLLzx#xp#',
 '#x#opxzpzppo#po#',
 '#Lzzzzzzxxxxppo#',
 '.##############.'])
}
function radio(on){
 return cell([
 '...##...........',
 '...#s#..........',
 on?'...#s#......H...':'...#s#..........',
 on?'...#g#....U..H..':'...#s#..........',
 on?'...#s#.....H.H..':'...#s#..........',
 on?'...#d#....U..H..':'...#d#..........',
 on?'...#d#.##...H...':'...#d#.##.......',
 '...#k##gs#.###..',
 '..##s##dk##sdk#.',
 '..#llgggssdddk#.',
 on?'..#skHUHHG#Lxk#.':'..#skOOSRr#Lxk#.',
 on?'..#skGGGGT#xpk#.':'..#skRrrrD#xpk#.',
 '..#g######kkdk#.',
 '..#sdsggsdksdk#.',
 '..#skkkkkkkgdk#.',
 '..#sdssssdkskk#.',
 '..#dkkkkkkkddk#.',
 '..#ddssssdkkdk#.',
 '..#dkkkkkkkkkk#.',
 '...###########..'])
}
module.exports=()=>Buffer.concat([
 lure(false),lure(true),pylon(false),pylon(true),nest(false),nest(true),
 emitter(false),emitter(true),orb(false),orb(true),mine(false),mine(true),
 med(),rounds(),radio(false),radio(true)
])
