// Four redraws of a hatch turning in the beam. Contact cel sits on the
// soles' y plane. The chalk stripe stays attached to the port-side cleat.
'use strict'
module.exports=emit=>{
 const ink={'.':0,X:40,k:96,b:97,s:98,r:99,w:100,h:102,Y:62,W:63,G:50,g:85,o:60,a:58,p:86,l:117,n:115,u:113,f:41,i:49}
 function cel(rows,w=16,h=14){
   if(rows.length>h)throw Error(rows)
   const art=Buffer.alloc(w*h)
   rows.forEach((line,j)=>{
    if(line.length>w)throw Error('wide '+line)
    const x=(w-line.length)>>1
    for(let i=0;i<line.length;i++){
     if(ink[line[i]]===undefined)throw Error('ink '+line[i])
     art[(j+h-rows.length)*w+i+x]=ink[line[i]]
    }
   })
   return art
 }
 const hatch=[
 ['.XXXXXXXXXXXXXX.','XhhYhhhhhhhhhwhX','XwGoswwwrrwwbGrX','XrsabrrssrssssbX','XbbkbbbbbbbbbbbX','XwhYhwhhhhhhhhhX','XrrosrrwwwwwrrsX','XbbabssssssrrsbX','XbbkbbbbbbbbbbbX','XhwYhhhhwhhhhwhX','XwGorrrrwwrrrGrX','XbsabsssrsrsssbX','XkbbbbkkkbbbbkkX','.XXXXXXXXXXXXXX.'],
 ['...XXXXXXXXXXX..','..XhYhhhwhhwhhX.','..XGorwwwrrrGsX.','.XbbabbbbbbbbbX.','.XhhYhhhwhrhwwX.','.XrsasrrwwrrbsX.','XbbbbbbbbbbbbX..','XwhYhhwhhhhhwX..','XrGossrrwwwGrX..','XbbabsbssssbbX..','XkkkbbbbbbkkkX..','.XXXXXXXXXXXX...','................'],
 ['................','.XXXXXXXXXXXXX..','XhhYwhwhhhwhhhX.','XwGorrrsrwwrrGX.','XbbabbbbbbbbbbsX','XrrohhrrrhhhrrbX','XkkbbsbssbbsbbkX','.XkkkbbbbbbkkkX.','..XXXXXXXXXXXX..','................','................'],
 ['..XXXXXXXXXXX...','.XwhhhhhhhhYhX..','.XGswrwwrrroGX..','.XbbbbbbbbbaabX.','.XhwhhhhhhwhYhX.','.XrsrrwwrrrrosX.','..XbbbbbbbbbbbbX','..XwhhhhhhhhYhhX','..XrGrwwrrrsoGrX','..XbbsssssbsabbX','..XkkkbbbbbbkkkX','...XXXXXXXXXXXX.','................']
 ]
 emit('kkHatch15',Buffer.concat(hatch.map(x=>cel(x))))
 let bells=['..XXXX..','.XgffgX.','XGfXXfGX','XGXXXXGX','XfXWWXXfX','.XXYYooXX.','XGYWooaaaGX','XGYooaaabGX','XGaoaaabbGX','XfbbbbbbbfX','.XGggGGGfX.','..XXffXX..','..XGgGfX..','.XXGgGfXX.','XnllllnnufX','XuuuuuuuffX','.XXXXXXXX.']
 let gate=['.XXXXX.','.XggGfX.','XglWWoXX','XnYooaaX','XubaaabX','XfbbbbfX','.XGGGfX.','.XgGfX.','.XgGfX.','XXXXXXXXXXXXXX','XhYhwhhwhhhwhhX','XroooobbbXXrrsX','XraaaabbbbXXrsX','XrrrsXXXXXXXrsX','XrsrrrbbbbXXrsX','XssrrrsbbXXrsX','XbbbbbbbbbbbkX','XXXXXXXXXXXXXX','.XgGfX.','.XgGfX.','.XggGX.','XGggGGX','XnllnnfX','XufffffX','XXXXXXXX']
 for(const [name,rows,h] of [['Bell',bells,18],['Gate',gate,26]]){
  const lit=rows.map(s=>s.replace(/[Yoab]/g,c=>({Y:'W',o:'p',a:'g',b:'G'})[c]))
  emit('kk'+name+'15',Buffer.concat([cel(rows,16,h),cel(lit,16,h)]))
 }
 emit('kkShell15',cel(['.....XXXXXX.....','...XXYYwwwwXX...','..XWhhxXXwwwrX..','.XhYoXggGXwrrsX.','.XhoXGGffGXwrsX.','XhoXGGgfGGfXrsbX','XoXGgfGfrXGfrsbX','XoGgGfXwwXfGfssX','.XgGfXrrrsXfGbX.','.XGfXrsbbbsXfbX.','..XXrsbbkbbbXX..','...XXbkkkkbXX...','.....XXXXXX.....'].map(s=>s.replace('x','X'))))
 emit('kkTin15',cel(['.XXXXXX.','XWggllGX','XGXXXXfX','.XXXXXXXXXX.','XgWllggggnnX','XngGGGGGGGfX','XufXXXXXffuX','XGlffWWffnfX','XgnngWWnnnfX','XGnnWWWWnnfX','XGnnnWWnnnfX','XfuuuWWuuufX','XuuufffuuufX','.XXXXXXXXXX.']))
}
