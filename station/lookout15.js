// Keeper of the light. Rest, speech, blink, all in the same 44 × 44 inset.
// A gull stitched to the rolled cuff and a yellow oilskin over a wool scarf.
'use strict'
module.exports=function lookout(){
 const ink={'#':1,k:112,i:113,d:114,s:115,g:116,G:117,w:118,W:119,
            D:16,b:17,c:18,C:19,L:20,B:85,
            m:97,r:105,v:106,u:107,p:108,P:109,
            a:14,t:75,h:76,f:77,F:78,H:79,o:100,O:101,y:61,Y:62,A:111}
 function draw(frame){
  const page=Buffer.alloc(44*44)
  function mark(x,y,key){
   if(!ink[key]||x<0||x>=44||y<0||y>=44)throw Error('Lookout pixel '+[x,y,key])
   page[y*44+x]=ink[key]
  }
  function stamp(x,y,picture){
   for(const [j,row] of picture.trim().split(/\s+/).entries()){
    for(let i=0;i<row.length;i++)if(row[i]!=='.')mark(x+i,y+j,row[i])
   }
  }
  function spans(y,key,ranges){
   for(const [j,row] of ranges.split(' ').entries()){
    for(const part of row.split(',')){
     const [x,end=x]=part.split('-').map(Number)
     for(let i=x;i<=end;i++)mark(i,y+j,key)
    }
   }
  }
  for(let j=0;j<44;j++)page.fill(j<13?48:j<31?49:50,44*j,44*j+44)
  // Waxed shoulders. The sea-facing side is in cool shadow.
  spans(29,'#','9-14,30-34 7-36 6-37 6-37 5-38 5-39 4-40 3-41 2-41 1-42 1-42 0-43 0-43 0-43 0-43')
  spans(30,'a','9-14,29-34 7-35 7-36 6-36 6-37 5-38 4-39 3-40 2-40 2-41 1-41 1-42 1-42 1-42')
  spans(31,'o','8-19,32-34 7-20,32-35 7-20,32-35 7-20,32-36 6-20,32-36 5-20,31-37 4-20,31-38 3-19,31-38 2-17,31-39 2-16,31-40 1-15,31-40 1-14,30-40 1-13,30-40')
  stamp(1,32,`
    ......YYyyyo
    .....Yyyyoyyy
    .....Yyyyooyyy
    .....yyooooyyy
    ....AYyooooyyyy
    ...AYyyoooyyyy
    ..AYyyooyyyyoo
    .AYyyoyyyyooo
    .Yyoyyyyyoooa
    Yyoyyyyooaao
    yyoyyooaaoo
    yoyyooaaoo`)
  stamp(32,34,`
    ....ao
    ....ayo
    .....ayo
    ....oyyo
    ...oyyooo
    ..ooyyaoo
    ..oyyaooo
    .oyyaoooa
    .oyyaoaaa
    oyyaaooaa`)
  spans(34,'#','10-36 11-36 11-36 11-36 12-36 13-36 14-35 15-35 16-34 17-34')
  spans(35,'v','12-35 12-35 12-35 13-35 14-35 15-34 16-34 17-33 18-33')
  stamp(13,37,'uuppuuu.. ...uuppu ...uuuupppuu ....uuuuppppuuu ......uuuuuuuuuuu .......mmvvvvvvv ........vvvvvvuuuuu')
  // The chin and whiskers follow an uneven contour, fuller under the
  // near cheek. Paint through the ear before placing the returned curls.
  spans(11,'#','11-32 8-35 7-36 6-37 6-37 6-38 6-38 6-38 6-38 5-38 4-38 4-38 4-39 4-39 4-39 5-39 5-39 6-39 8-39 9-38 10-38 10-38 11-38 12-37 13-37 14-36 15-35 17-34 18-33 20-31 22-29')
  spans(12,'d','11-32 8-35 7-36 7-36 7-37 7-37 7-37 7-37 6-37 5-37 5-37 5-38 5-38 5-38 6-38 6-38 7-38 9-38 10-37 11-37 11-37 12-37 13-36 14-36 15-35 16-34 18-33 19-32 21-30')
  spans(14,'s','9-18 8-15 8-14 8-14 8-13 8-13 8-13 7-13 7-13 9-13 10-13 10-15 11-17 11-37 11-37 11-37 12-37 12-37 13-36 14-35 15-35 16-34 17-33 18-33 21-31 23-28')
  spans(15,'g','9-13 9-12 9-12 9-12 8-12 8-12 9-12 10-13 11-13 11-13 11-14 11-14 11-16 11-37 12-37 12-37 13-37 13-37 14-36 15-35 16-35 17-34 18-33 20-31 22-29')
  stamp(12,28,`
    sggGGggGGGgggggggggggggggg
    gGGwGGGGGGGGGGGGGGGGGGGGG
    .gwGGGGGGGGGGGGGggGGGGGGg
    .gGGGGGGGGGGGGGGGggGGGGGg
    .sgGGGGGGGGGGGGGGGGGGGGGg
    ..sGGGgGGGGGGGGGGGGGGGggs
    ...gGGggGGGGGGGGGGggGggs
    ....ggGGGgGGGGGGGGggggs
    .....ggGGGggGGGGGggggs
    ......sggGGggGGggggss
    ........ggGggggggss
    .........ssggggss`)
  // Forehead, cheek planes, near ear and whitening sideburns.
  spans(12,'t','16-33 13-34 12-35 12-36 12-36 12-37 12-37 12-37 13-37 13-37 13-37 13-38 14-38 14-38 15-38 15-38 16-37 17-36 19-34')
  spans(13,'h','16-33 14-34 14-35 14-35 14-36 14-36 14-36 14-36 14-37 14-37 14-37 15-37 15-37 16-37 16-37 17-36 18-35 20-33')
  spans(14,'F','19-32 17-32 16-33 16-34 16-34 16-34 16-35 16-35 16-35 16-36 16-36 17-36 17-35 18-35 19-34')
  stamp(5,18,`
    ..sGggGg
    ..gsGGsg
    ..ssgsdg
    .aahsgdg
    ahffaGsg
    hfathgsg
    htpathgg
    hthhafgg
    .tffhgGg
    .atttggs
    ..aa.sgs`)
  stamp(10,24,'..gsg .ggGg .gGGg .sgGGs .sgGGG ...gGGg')
  stamp(22,15,'..hhhhhh .hhFFFFFf. ....hhh')
  // Salt-and-pepper brows, crinkled corners and a low, tired eyelid.
  stamp(13,17,`
    ....gGGGG.......ggGGg
    ..GGwwwwGg.....GwwwGGg
    .Gwwgggsss.....ggssggGg
    .ggsffFfff.....ffffffgg`)
  stamp(14,23,'hfffffffffff.......fffff .thhfffffff.......fffff .hftthhhhf.......fhhhhf')
  if(frame===2){
   stamp(16,20,'FFFFFFFF......FFFFFF. fffffffF......ffffffh hhhhhhff......fhhhhh. a#####aa......a####a. .hhttff.......fhhthf.')
  }else{
   stamp(16,20,'..aaaam.......aaaam. .aWikkki.....aWikkki .WWkWkkk.....WWkWkkk .fwikkki.....fWikkki ..ffhhh.......ffhhh.')
  }
  stamp(13,22,'hta .thh ht.f .fhh')
  // Reflected warmth at the nose and windburn gathered under each eye.
  stamp(14,25,'.hPPPPPf.........fPPPP. .PPphPPPf.......fPPhPPP .fPPPPPhf.......hPPPPPf ..fhPPPh.........hPPPf.')
  stamp(13,26,'s.g. gGg. .Gwg ..Gw')
  stamp(23,22,`
    ...fHHF
    ...fHHFf
    ..ffHHFFf
    ..fFHHHHFf
    .fPPFFHFFPf
    .hPppPPPPph
    ..htttttth`)
  stamp(16,28,`
    .hffhhfffthhhhffhhhfh
    ..hhgGGwwGGggGGwwGGgh
    ..gGwWWWwwwGGwwwWWwGGg
    .gGwwwGGGGggsggGGGwwGG
    gGwGgggsssssassssgggGG`)
  if(frame===1){
   stamp(20,32,'..aaammmmmma. .amWWWWWWWWma .am########ma ..m#uuuuuu#m. ...mrpppprm.. ....ammmma...')
   stamp(17,24,'fhhhhh.......fhhhhh .PPPf........fPPP')
   stamp(22,38,'sGGGGGGgg')
  }else{
   stamp(20,32,'amggsssgggggma .ammaaaaaamma. ...mmmmmmm.... ....ahhhha.... .....gggg....')
  }
  // A high fold of wool on the shadow side. The rolled brim wraps from
  // the near ear up to the far temple, crossing the first loose curl.
  spans(1,'#','14-26 11-29 9-31 8-32 7-33 6-34 5-35 5-36 5-37 4-37 4-38 4-38 4-38 4-38 4-34 5-20 6-13')
  spans(2,'D','14-26 11-29 9-31 8-32 7-33 6-34 6-35 6-36 5-36 5-37 5-37 5-37 5-37 5-26 6-18 7-12')
  spans(3,'b','13-26 10-28 9-30 8-31 7-32 7-31 7-27 6-20 6-16')
  stamp(7,3,'........CCCCcccc .....CCCcccccccc ..cccCccccccccb.. ..cCcccccbbccc... .cccccbbcbbcc... cccbbbcbb.c.... bcbbb.c....')
  stamp(5,8,`
    ..............bbbbbbbDDDDDbbbbD
    .........bbbbbcccccccccccbbbbbbD
    ......bbbccccCCccCccCccCccbbbbbbD
    ...bbbccCCcCcCccbccbccbccbcbbcbbD
    .bbccCCcCccbccbbccbccbcbbcbbcbbDD
    bccCCcCccbccbbccbbcbbbbbbDDDDDDDD
    bcCcCccbccbbccbbbbDDDDDDD
    cccbccbbbDDDDDDDDD
    .bbbDDDDD`)
  stamp(6,12,'..bbbbbb. bbbbbbYYb bYYbbYbbb bbbYYbbbD .bbbbDDD.')
  return page
 }
 return Buffer.concat([draw(0),draw(1),draw(2)])
}
