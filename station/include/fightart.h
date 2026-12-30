// Two independent, wrapping maps. Each byte holds one contribution to an indexed colour.
FAST void interference(){
 screen=(volatile u16*)(0x6000000+page*0xa000);
 int t=frameNo;
 if(patrol){
  rect(0,0,240,160,80);
  for(int y=0;y<84;y++){
   int wave=(sineLut[(y*5+2*t)&255]-127)/16;
   int off=(2*y+t/2+wave+72)%64;
   for(int x=off-64;x<240;x+=64){
    int a=x<0?0:x,b=x+24>240?240:x+24;
    if(a<b)rect(a,y,b-a,1,((y+t/2)&31)<4?83:81);
    if(x>=0&&x<237)rect(x,y,3,1,((y+t)&31)<7?86:82);
   }
  }
  return;
 }
 auto pal=(volatile u16*)0x5000000+128;
 for(int i=0;i<48;i++)pal[i]=lensPalette[48*((t/3)&31)+i];
 auto dma=(volatile unsigned*)0x40000d4;
 dma[0]=(unsigned)optics;dma[1]=(unsigned)(screen+84*120);dma[2]=0x84000000+4560;
 asm volatile("nop; nop; nop":::"memory");
 for(int y=0;y<84;y++){
  int shift=(int(sineLut[(3*y+2*t)&255])-127)*(turn%3==2?18:8)/128;
  int bend=(int(sineLut[(2*y-t)&255])-127)/13;
  int x1=(8+shift+256)&254;
  int x2=(t/2+256+bend)&254;
  const unsigned* first=(const unsigned*)(optics+(x1&2)*32768+(((y+12+bend)&127)*512)+(x1&252));
  const unsigned* second=(const unsigned*)(graticule+(x2&2)*32768+(((y-t/3)&127)*512)+(x2&252));
  auto dest=(volatile unsigned*)(screen+y*120);
  for(int i=0;i<60;i+=4){
   dest[i]=first[i]+second[i];dest[i+1]=first[i+1]+second[i+1];
   dest[i+2]=first[i+2]+second[i+2];dest[i+3]=first[i+3]+second[i+3];
  }
 }
}
void scanner(){
 int age=(win?55:38)-delay;
 bool hit=mode==RESULT&&damage>0&&age<21;
 int wind=mode==RHYTHM&&beat%15>=9?3:0;
 int x=88+(hit?((20-age)/4)*(age%4<2?1:-1):0);
 int y=23+(frameNo/9%6<3?frameNo/9%6:5-frameNo/9%6)-wind;
 if(!(mode==RESULT&&win&&age>24))draw(x,y,hit?eye3:wind?eye2:frameNo%110<7?eye1:frameNo%110<23?eye2:eye0,64,56);
 if(hit)draw(76,18,shatter+(age*6/21)*5632,88,64);
 if(mode==RESULT&&win&&age>=21){
  for(int k=0;k<8;k++){
   int X=120+((sineLut[32*k]-127)*(age-16))/85,Y=50+((sineLut[(32*k+64)&255]-127)*(age-16))/155;
   rect(X,Y,3,2,k%2?62:85);
  }
 }
 if(mode==RESULT&&!win&&stun>0&&age>=21&&age<37){
  int dist=age-21;
  int X=120-5*dist,Y=47+2*dist;
  for(int k=0;k<6;k++)rect(X+4*k,Y-2*k,4,2,k<2?62:59);
  rect(X,Y,5,4,63);
 }
 if(mode==RHYTHM&&beat>=12&&beat<64){
  int i=(beat-12)/15;
  if((mask&(1<<i))&&((beat-12)%15)<7){
   int X=i%2?155:77;
   rect(X,40,2,17,62);rect(X-7,47,16,2,63);rect(X-2,45,6,6,9);
  }
 }
}
void batonEnemy(){
 int age=(win?55:38)-delay;
 bool hit=mode==RESULT&&damage>0&&age<21;
 int key=mode==RESULT&&!win&&age>=21?3:mode==RHYTHM||ran?2:(frameNo/7)%5==0?0:1;
 if(!(mode==RESULT&&win&&age>22)){
  int x=76+(hit?(age%4<2?2:-2):0);
  draw(x,18,patrolBattle+5632*key,88,64);
 }
 if(hit)draw(76,18,shatter+(age*6/21)*5632,88,64);
}
