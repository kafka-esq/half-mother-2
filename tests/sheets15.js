// After building art.h, run: node tests/sheets15.js output-folder [other/art.h]
// Static pose audit in ROM order. One source pixel per output pixel. Compound
// poses, clipping, mirroring, height offsets and timing still need a playtest.
'use strict'
const fs=require('node:fs'), path=require('node:path'), zlib=require('node:zlib')
const assert=require('node:assert/strict')
const out=path.resolve(process.argv[2]||'sheets15')
const source=fs.readFileSync(process.argv[3]||path.join(__dirname,'../station/include/art.h'),'utf8')
const planes=new Map()
for(const [,name,data] of source.matchAll(/const unsigned (?:short|char) (\w+)\[\]=\{([^}]*)\}/g)){
 assert(!planes.has(name),'Duplicate '+name)
 planes.set(name,data)
}
function read(key,length,limit){
 assert(planes.has(key),'Missing '+key)
 const data=planes.get(key).trim().replace(/,$/,'').split(',')
 assert.equal(data.length,length,key+' length')
 return data.map((s,i)=>{
  const v=Number(s)
  assert(/^\s*\d+\s*$/.test(s)&&Number.isInteger(v)&&v>=0&&v<limit,key+' palette at '+i)
  return v
 })
}
const font=read('letters',640,256)
const palette=read('colors',128,32768).flatMap(c=>[0,5,10].map(i=>Math.round((c>>i&31)*255/31)))
// Board furniture lives outside the ROM palette. Zero in a sprite is transparent.
const ink=128,dim=129,gold=130,bg=131,cell=132,alt=133
palette.push(243,245,248,153,181,204,255,196,111,29,39,53,92,114,133,100,123,142)
function word(n){
 const b=Buffer.alloc(4);b.writeUInt32BE(n>>>0);return b
}
function chunk(type,payload){
 const bytes=Buffer.concat([Buffer.from(type),payload])
 let crc=-1
 for(const c of bytes){
  crc^=c
  for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
 }
 return Buffer.concat([word(payload.length),bytes,word(~crc)])
}
function png(width,height,pixels){
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),
  chunk('IHDR',Buffer.concat([word(width),word(height),Buffer.from([8,3,0,0,0])])),
  chunk('PLTE',Buffer.from(palette)),chunk('IDAT',zlib.deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))])
}
// Width, height, exact frame count, optional row break. Group poses using the
// runtime strides independently of the generator so wrong frame counts fail.
const groups={
 '01-field':[
  ['stepsArt',20,28,36,18],['diagonalCoat',20,28,36,18],['stepsBlink',20,28,4],['windup',20,28,8],
  ['hevSteps',20,28,36,18],['diagonalSuit',20,28,36,18],['hevBlink',20,28,4],['hevWindup',20,28,8]],
 '02-handling':[
  ['tinCarry',20,28,36,18],['tinLift',20,28,12],['tinSpin',16,16,6],['throwEast15',36,32,18,9],
  ['crateGrip',20,28,32,16],['tractor',32,28,2],['haulIron',40,32,10],['ironWeight',20,22,4],
  ['kkCarry',40,40,32,8],['kkHands11',44,30,16,8]],
 '03-crowbar':[
  ['pryWalk',20,32,20,10],['pryEast',40,32,4],['pryWest',40,32,4],['prySouth',32,48,4],['pryNorth',32,48,4],
  ['hevPryWalk',20,32,1],['hevPryNorth',32,48,4],['barFlight',24,24,8],['gloveLeft',72,72,2],['gloveRight',72,72,2]],
 '04-station':[
  ['commuters',28,28,100,10],['visitor15',28,28,20,10],['duty15',28,28,20,10],
  ['watch15',28,28,11],['letter15',28,28,11],['quiet15',28,28,11],['baton15',28,28,11],
  ['sleeper',24,28,3],['warden',28,28,4],['mate',28,28,4],['hallBird15',24,24,4],['takeoff',16,12,3]],
 '05-allies':[
  ['kleinerWalk',28,28,4],['lamarr',20,16,3],['kkVort',32,32,3],['kkAlyx11',28,28,18,9],
  ['kkEli11',28,28,18,9],['kkMoss11',28,28,18,9],['kkPriest13',32,32,15],['kkStaff14',20,28,4]],
 '06-dog':[['kkDog11',64,56,26,7],['kkDogRight11',64,56,6]],
 '07-radio':[
  ['port0',44,44,3],['port1',44,44,4],['port2',44,44,4],['port3',44,44,4],
  ['rescuePortrait',44,44,4],['kleinerPortrait',44,44,4],['kkEliPortrait11',44,44,4],['kkMossPortrait11',44,44,3],
  ['kkDogPortrait11',44,44,3],['kkPriestPortrait13',44,44,3],['kkColonelFace14',44,44,3],['kkLookout15',44,44,3]],
 '08-encounters':[
  ['overheadDrone',28,24,11],['battleDrone',64,56,9],['patrolBattle',88,64,4],['flyDrone',48,40,5],['flyGuard',48,40,5],
  ['kkBarnacle',24,24,5],['kkSaw',24,20,3],['kkBlade',64,56,4],['kkSwat',48,40,4],['kkShot',48,40,4]],
 '09-ravenholm':[
  ['kkDead13',32,32,30,10],['kkCrab13',16,16,4],['kkHorde13',80,72,15,5],
  ['kkSaw13',24,24,4],['kkTank13',20,28,3],['kkDevice13',28,36,5],['kkWagon13',46,32,3],
  ['kkGift13',36,24,3],['kkKeepsake13',22,20,4]],
 '10-coast':[
  ['kkAnt14',34,28,7],['kkAntEast14',34,28,7],['kkBugBattle14',72,62,5],['kkSky14',56,36,4],
  ['kkGunship14',100,64,8,4],['kkBuggy14',56,36,9],['kkBuggyWest14',56,36,9],['kkTrain14',80,38,2],
  ['kkHatch15',16,14,4],['kkBell15',16,18,2],['kkGate15',16,26,2],['kkShell15',16,14,1],['kkTin15',16,14,1]],
 '11-canal':[
  ['gunship',64,32,2],['kkBoat',64,56,3],['kkSkiff',40,32,12],['kkArmedSkiff',40,32,12],
  ['kkChopper',56,32,4],['kkHunter',96,64,8,4],['kkBuoyMine',20,20,4],['kkBeacon',20,24,4],
  ['kkBlasts',32,32,6],['kkSignal',12,16,2],['kkTrain',48,96,1]],
 '12-props':[
  ['trolley',44,31,1],['privacyRig',30,40,3],['vapour',8,8,3],['dust',12,8,3],['hallBin15',18,22,1],
  ['stairCrate',16,18,3],['pryCase',24,24,2],['pryChips',6,6,6],['kkValve',16,16,4],['kkCache',16,16,2],
  ['kkGate',48,16,2],['kkBall11',16,16,4],['kkFile11',22,32,1],['kkBox11',22,22,1],
  ['kkMag14',30,14,1],['kkSteel14',42,27,1],['kkPound14',30,48,1],['kkLunch14',18,13,1]]
}
const seen=new Set(),frozen=[]
let total=0
fs.mkdirSync(out,{recursive:true})
for(const [group,sheets] of Object.entries(groups)){
 const left=128
 let count=0,width=314,height=32
 const rows=[]
 for(const [key,w,h,n,span=n] of sheets){
  assert(!seen.has(key),'Repeated sheet '+key);seen.add(key)
  const data=Buffer.from(read(key,w*h*n,128))
  count+=n
  const poses=new Set()
  for(let i=0;i<n;i++){
   const frame=data.subarray(i*w*h,(i+1)*w*h)
   const first=frame.findIndex(Boolean),end=frame.findLastIndex(Boolean)
   const extent=Math.floor(end/w)-Math.floor(first/w)+1
   assert(first>=0&&extent>=3,key+' empty or collapsed frame '+i)
   poses.add(frame.toString('base64'))
   if(group==='01-field'){
    assert.equal(Math.floor(end/w),26,key+' soles '+i)
    assert(frame.includes(0)&&extent>=22&&frame.filter(Boolean).length>=200,key+' silhouette '+i)
   }
   if(group==='07-radio')assert(!frame.includes(0),key+' portrait hole '+i)
   if(['kkDead13','kkHorde13','kkAnt14','kkAntEast14','kkBugBattle14','kkDog11',
    'kkDogRight11','overheadDrone','battleDrone','patrolBattle','kkGunship14','kkHunter'].includes(key))
    assert(frame.includes(0)&&extent>=h/2&&frame.filter(Boolean).length>w*h/6,key+' silhouette '+i)
  }
  // Several actors deliberately share resting poses. Only flag an entire
  // animation that has collapsed to a single image.
  if(n>1&&poses.size===1)frozen.push(key)
  if(group==='01-field'||group==='07-radio')assert.equal(poses.size,n,key+' repeated pose')
  for(let i=0;i<n;i+=span){
   const size=Math.min(n-i,span)
   rows.push({key,w,h,data,i,size,y:height})
   height+=h+7
   width=Math.max(width,left+(w+5)*size+7)
  }
 }
 const stride=width+1,pixels=Buffer.alloc(stride*height,bg)
 for(let i=0;i<height;i++)pixels[i*stride]=0
 function label(x,y,text,c){
  for(const ch of text.toUpperCase()){
   const offset=5*ch.charCodeAt(0)
   for(let u=0;u<5;u++)for(let v=0;v<7;v++)if(font[offset+u]&(1<<v))pixels[(y+v)*stride+x+u+1]=c
   x+=6
  }
 }
 label(10,11,group.replace('-',' / '),gold)
 const caption=count+' FRAMES / 1X'
 label(width-caption.length*6-9,11,caption,ink)
 for(const {key,w,h,data,i,size,y} of rows){
  const mid=y+Math.floor(h/2)
  label(10,mid-(h>=16?8:3),key,ink)
  if(h>=16)label(10,mid+2,w+'X'+h+'  /  '+i+(size>1?'-'+(i+size-1):''),dim)
  for(let k=0;k<size;k++){
   const x=left+(w+5)*k
   for(let v=0;v<h;v++)for(let u=0;u<w;u++)
    pixels[(v+y)*stride+1+x+u]=data[((i+k)*h+v)*w+u]||(k%2?alt:cell)
  }
 }
 fs.writeFileSync(path.join(out,group+'.png'),png(width,height,pixels))
 console.log(group,sheets.length+' sheets, '+count+' frames')
 total+=count
}
if(frozen.length)console.warn('CHECK: identical frames throughout '+frozen.join(', '))
console.log('PASS',seen.size+' sheets, '+total+' frames, '+Object.keys(groups).length+' boards in '+out)
