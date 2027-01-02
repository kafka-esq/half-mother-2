// Hand-lettered small proportional UI set. Each hex pair is a scanline.
let alphabet=`0e1111111f1111 1e11111e11111e 0e11101010110e 1e11111111111e 1f10101e10101f 1f10101e101010 0e11101311110f 1111111f111111 07020202020207 07010101010906 11121418141211 1010101010101f 111b1515111111 11191513111111 0e11111111110e 1e11111e101010 0e11111115120d 1e11111e141211 0f10100e01011e 1f040404040404 1111111111110e 111111110a0a04 1111111515150a 11110a040a1111 11110a04040404 1f01020408101f
00000e010f110f 10101e1111111e 00000708080807 01010f1111110f 00000e111f100e 0304050e040404 00000f11110f010e 10101e11111111 01000101010101 0100010101010106 0808090a0c0a09 02020202020201 00001e15151515 00001e11111111 00000e1111110e 00001e11111e1010 00000f11110f0101 00000704040404 0000070806010e 04040e04040403 0000111111110f 00001111110a04 0000111115150a 0000110a040a11 00001111110f010e 00000f0102040f
0e11111111110e 040c040404040e 0e11010204081f 1e01010601110e 02060a121f0202 1f101e0101110e 0608101e11110e 1f010204040808 0e11110e11110e 0e11110f01020c
00000000000303 0000000000030302 01010101010001 0e110102040004 0000000f000000 00030300030300 0000041f040000 01010204081010 01020408040201 08040201020408 01010100000000 01020404040201 04020101010204`
let chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,!?-:+/<>'()"
let bits=Buffer.alloc(128*6),adv=Buffer.alloc(128,4)
alphabet.trim().split(/\s+/).forEach((str,i)=>{
 let n=chars.charCodeAt(i),rows=Buffer.from(str,'hex'),width=32-Math.clz32(Math.max(...rows))
 adv[n]=width+1
 rows.forEach((value,y)=>{for(let x=0;x<width;x++)if(value&(1<<(width-1-x)))bits[6*n+x]|=1<<y})
})
emit('printBits',bits);emit('advanceBy',adv)
let micro={S:'321061',T:'72222',A:'25755',R:'65655',E:'74647',L:'44447',C:'34443',B:'65656'}
micro.S='34616';micro.A='25755'
let icons=[]
for(let key of ['A','B','L','R','START','SELECT']){
 let n=key.length>1?key.length*4+6:12
 start(n,12,0)
 let c=key=='A'?62:key=='B'?85:94
 q(0,1,n,11,49);q(0,0,n,10,c);r(3,0,n-6,1,95)
 if(key.length==1){
 for(let i=0;i<5;i++)for(let j=0;j<7;j++)if(bits[key.charCodeAt(0)*6+i]>>j&1)p(3+i,2+j,80)
 }else [...key].forEach((k,z)=>[...micro[k]].forEach((v,j)=>{for(let i=0;i<3;i++)if(v>>(2-i)&1)p(3+z*4+i,3+j,80)}))
 icons.push(a)
}
emit('buttons',Buffer.concat(icons))
// Convert the supplied lines to sentence case and wrap to measured glyph widths.
let lines=fs.readFileSync('script.txt','utf8').trim().split('\n')
const roles=[];for(const line of fs.readFileSync("red.txt","utf8").trim().split("\n")){let [role,phrase]=line.split("|");roles.push(role);lines.push(phrase)}
for(const line of fs.readFileSync("kanal.txt","utf8").trim().split("\n")){let [role,phrase]=line.split("|");roles.push(role);lines.push(phrase)}
for(const line of fs.readFileSync("delta.txt","utf8").trim().split("\n")){let [role,phrase]=line.split("|");roles.push(role);lines.push(phrase)}
for(const line of fs.readFileSync("hazard.txt","utf8").trim().split("\n")){let [role,phrase]=line.split("|");roles.push(role);lines.push(phrase)}
for(const line of fs.readFileSync("east.txt","utf8").trim().split("\n")){let [role,phrase]=line.split("|");roles.push(role);lines.push(phrase)}
const detailTitles=[]
for(const line of ["details.txt","raven.txt","highway.txt","tide.txt","end17.txt"].flatMap(k=>fs.readFileSync(k,"utf8").trim().split("\n"))){
 const [title,phrase]=line.split('|')
 if(!title||!phrase||[...title+phrase].some(c=>!chars.includes(c)&&c!==" "))throw Error('Check glyphs '+line)
 detailTitles.push(title);lines.push(phrase)
}
let out=lines.map((s,i)=>{
 let max=(i>=323&&(i<=380||i>=387))||detailTitles[i-272]==="Father Grigori"||(i>=223&&i<272&&"AME".includes(roles[i-83]))||(i>=83&&i<132)||[3,4,5,9,10,11,12,13,14,15,16,17,18,19,20,21,22,24,27,47,48,49,51,53,54,55,57,58,60,61,62,28,29,30,31,66,73,74,75].includes(i)?151:200
 let line='',rows=[]
 for(let word of s.split(' ')){
 let trial=line?line+' '+word:word
 if([...trial].reduce((v,c)=>v+adv[c.charCodeAt(0)],0)>max){rows.push(line);line=word}else line=trial
 }
 rows.push(line);return JSON.stringify(rows.join('\n'))
})
fs.writeFileSync('include/lines.h','const unsigned char detailSizes[]={'+out.slice(272).map(t=>JSON.parse(t).length).join(',')+'};\nconst char* detailTitles[]={'+detailTitles.map(t=>JSON.stringify(t)).join(',')+'};\n'+'const char* lines[]={\n'+out.join(',\n')+'};\nconst char redRoles[]="'+roles.join("")+'";\n')
