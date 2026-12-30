#pragma once
// A single indexed sky with a broken reflection. The blades in the clouds
// bend slowly, the water flickers at a second frequency, and a hit tugs at
// both. Nothing here uses the palette slots reserved for the scanner.
namespace hunter_visual {
constexpr int top=23,bottom=105;
constexpr int dusk(int x,int y){
 const int z=y<78?y:155-y;
 int ray=(3*x+11*z+(78-z)*(78-z)/9)&255;
 int d=(x-200)*(x-200)+(z-68)*(z-68);
 constexpr int stripes[][6]={
  {49,50,51,43,108,109},{50,51,52,52,109,110},
  {51,52,53,53,110,111},{50,51,52,44,109,110}
 };
 int band=z<29?0:z<43?1:z<53?2:z<62?3:z<69?4:5;
 int c=stripes[ray<116?1:ray>136&&ray<152?2:ray>188&&ray<210?3:0][band];
 if(d<784)c=z<63?109:110;
 if(d<484){
  c=z<60?119:z<67?111:110;
  if(z==61||z==66||z==70||z==71)c=109;
 }
 if(z>=75)c=z==75?42:41;
 if(y>=78){
  int crest=(x*2+y*y/12)&127;
  if(crest<116||y==78||y==82||y==89||y==97)c=crest<7?52:crest<8?51:crest<56?50:49;
  int radius=34-y%8;
  if(d<radius*radius&&y%3)c=crest<80?109:110;
  if(x>186&&x<213&&crest>29&&y<96&&y%3)c=crest>50?110:109;
 }
 return c;
}
// Extra columns at both sides let each scanline shift independently. Each
// row is read once with DMA3, including during the crash and the splash.
struct Sky {
 alignas(4) u8 ink[bottom-top][304]{};
 constexpr Sky(){
  for(int y=top;y<bottom;++y)for(int x=0;x<304;++x)ink[y-top][x]=dusk(x-32,y);
 }
};
constexpr Sky sky{};
FAST void backdrop(int shake){
 screen=(volatile u16*)(0x6000000+page*0xa000);
 auto dma=(volatile unsigned*)0x40000d4;
 rect(0,0,240,top,80);rect(0,bottom,240,160-bottom,80);
 const int t=frameNo;
 for(int y=top;y<bottom;y++){
  int amp=y<55?2+(55-y)/2:2;
  int shift=(amp*(sineLut[(2*t+5*y)&255]-127))>>7;
  if(y>=78)shift+=((sineLut[(4*t+43*y)&255]-127)*3)>>5;
  int col=(32+shift+shake)&~1;
  dma[0]=(unsigned)(sky.ink[y-top]+col);dma[1]=(unsigned)(screen+y*120);dma[2]=0x80000000+120;
  asm volatile("nop; nop; nop":::"memory");
 }
}
void blast(int x,int y,int age){
 if(age<0||age>=24)return;
 // The top of a plume can cross the viewport when the rotor disintegrates.
 x=(x-16)&~1;
 y-=16;
 int skip=clampI(top-y,32);
 int count=clampI(bottom-y,32)-skip;
 if(count>0)draw(x,y+skip,kkBlasts+1024*(age/4)+32*skip,32,count);
}
void hitNumber(int x,int y,int value,int age,int color){
 if(!value||age<0||age>=32)return;
 y-=age*(32-age)/16;
 if(value<10){
  char glyph[]={char('0'+value),0};
  text(x-1,y-1,glyph,112);text(x+1,y+1,glyph,112);text(x,y,glyph,color);
 }else{
  num(x-1,y-1,value,112);num(x+1,y+1,value,112);num(x,y,value,color);
 }
}
// A short travelling dash with a bright leading edge and a darker tail.
// The caller supplies the flight time of each tracer, including a miss.
void tracer(int x,int y,int ex,int ey,int step,int duration,bool blue){
 if(step<0||step>duration)return;
 int dx=(ex-x)*16/duration,dy=(ey-y)*16/duration;
 for(int k=0;k<5;k++){
  int u=4*step+k-4;
  if(u<0)continue;
  int px=x+((u*dx)>>6),py=y+((u*dy)>>6);
  rect(px-1,py-1,3,3,blue?82:58);
  rect(px-1,py,3,1,blue?85:62);
  if(k==4)rect(px-1,py-1,2,2,119);
 }
}
void spray(int x,int y,int age,int power){
 if(age<0||age>27)return;
 for(int i=0;i<9;i++){
  int t=age-(i%3)*2;
  if(t<0||t>23)continue;
  int px=x+((i-4)*(3+t)*power>>3);
  int py=y-((t*(23-t)*(5-i%4)*power)>>6);
  if(py>=bottom-2)continue;
  pixel(px,py-1,119);pixel(px+1,py,85);
  if(t<15){pixel(px-1,py+1,86);pixel(px,py,119);}
 }
 if(age<16){
  int w=age+4;
  rect(x-w,y,2*w,1,85);rect(x-w/2,y-1,w,1,119);
 }
}
void steam(int x,int y,int clock){
 for(int k=0;k<3;k++){
  int t=(clock+11*k)&31;
  int px=x+t,py=y-t/2;
  int size=2+t/7;
  if(t<19){rect(px-1,py+1,size+1,2,51);rect(px,py,size,2,86);}
  rect(px+1,py-1,size-1,1,t<16?119:53);
 }
}
// One explosion blooms in the bay, one ruptures the fuselage and the last
// takes the tail. Gravity accelerates the wreck into a pair of bow waves.
void crash(int t,int x,int y){
 int fall=clampI(t-59,46);
 x-=fall/2;
 y+=(fall*fall)>>5;
 if(t<105){
  int pose=t<36?(frameNo/3)&3:t<79?6:7;
  if(t>=36){
   int age=t-36;
   for(int k=0;k<4;k++){
    int u=(age+6*k)%24;
    if(u<=age)blast(x+56+u,y+16-u/2-(u*fall>>6),12+u/2);
   }
  }
  draw(x&~1,y,kkHunter+6144*pose,96,clampI(bottom-y,64));
  blast(x+57,y+24,t-30);blast(x+29,y+35,t-54);blast(x+70,y+30,t-72);
  for(int k=0;k<7;k++){
   int u=t-68-k*3;
   if(u<0||u>29)continue;
   int px=x+48+(k-3)*u,py=y+26+(u*(u-21-k)) / 9;
   if(px<2||px>236||py<24||py>102)continue;
   rect(px-1,py-1,4,3,112);rect(px,py,2,1,k&1?62:115);
  }
 }
 if(t>=91){
  spray(x+28,100,t-91,2);spray(x+61,101,t-96,3);
  spray(x+44,99,t-102,4);spray(x+75,100,t-105,2);
 }
 if(t>=105){
  int age=t-105;
  for(int k=0;k<4;k++){
   int w=age*2+k*3;
   int py=99-k*2;
   int px=x+48;
   rect(px-w,py,11,1,85);rect(px+w-11,py,11,1,85);
  }
 }
}
} // namespace hunter_visual

void hunterArt(){
 using namespace hunter_visual;
 const int t=mode==RESULT?gunAge:-1;
 const bool bank=t>=0&&salvo==matchup::Bank;
 const bool sweep=t>=0&&salvo==matchup::Sweep;
 const bool mines=approachKind==matchup::Mines;
 const bool strafe=approachKind==matchup::Strafe;
 const bool falling=t>=30&&win;
 int kick=0;
 if(t>=22&&t<34&&damage)kick=(34-t)/3;
 if(t>=62&&t<74&&stun)kick=(74-t)/2;
 if(falling&&(t-36u<10||t-61u<10||t-79u<10||t-105u<10))kick=4;
 if(t&2)kick=-kick;
 hunter_visual::backdrop(kick);

 int x=78+((sineLut[(frameNo*2)&255]-127)>>4);
 int y=28+((sineLut[(frameNo*3)&255]-127)>>5);
 int approach=clampI(t-31,17)-clampI(t-71,17);
 if(falling){
  crash(t,x,y);
 }else{
  x+=(strafe?-approach:approach/2)+kick;
  y+=strafe?approach/4:0;
  int pose=(frameNo/3)&3;
  if(t>=22&&t<29&&damage)pose=5;
  if(strafe&&t>=43&&t<59&&(t-43)%6<4)pose=4;
  draw(x&~1,y,kkHunter+6144*pose,96,64);
  if(!strafe&&!mines)steam(x+64,y+26,frameNo);
  // First expose the mines under the rack. A low sweep can destroy them
  // in place, otherwise they release and arc towards the skiff.
  if(mines){
   for(int k=0;k<3;k++){
    int u=clampI(t-36-4*k,18);
    int mx=x+54+15*k;
    int my=y+44+(k&1)*5;
    if(sweep){
     blast(mx,my,t-12-4*k);
     if(t>=12+4*k)continue;
    }else{
     mx+=(58-9*k-mx)*u/18;
     my+=(94-my)*u/18-u*(18-u)/6;
     if(u==18){blast(mx,my,t-54-4*k);continue;}
    }
    draw((mx-10)&~1,my-10,kkBuoyMine+400*((frameNo/4+k)&3),20,16);
   }
   if(sweep)blast(x+50,y+32,t-22);
  }
 }
 // The hull remains in the water between turns. Banking throws a fan of
 // spray out to starboard and stores speed for the next burst.
 int bx=22+((sineLut[(frameNo*2)&255]-127)>>5),by=69+((sineLut[(frameNo*5)&255]-127)>>6);
 int skid=bank?clampI(t-7,16)-clampI(t-69,16):0;
 bx-=skid;by-=skid/4;
 if(t>=62&&t<74&&stun)bx+=kick;
 bx=clampI(bx,200)&~1;
 if(bank){spray(bx+43,99,t-7,2);spray(bx+50,97,t-19,2);}
 for(int k=0;k<4;k++){
  int u=(frameNo+7*k)&31;
  int wx=bx+8-u,wy=by+26+(k&3);
  if(wx>=0)rect(wx,wy,6,1,k&1?85:52);
 }
 draw(bx,by,kkArmedSkiff+1280*(6+(frameNo/5)%3),40,32);
 if(braced&&t<22){
  int s=(frameNo/2)&7;
  glint(bx+40,by+17,1+(s<4?s:7-s),85);
 }
 if(!bank&&t>=4&&t<30){
  for(int k=0;k<3;k++){
   int age=t-4-5*k;
   int dx=sweep?54+15*k:46+3*k;
   int dy=sweep?44+(k&1)*5:29-k*2;
   int length=sweep?8-k:12-k*2;
   if(age>=0&&age<3)glint(bx+42,by+17,4-age,119);
   tracer(bx+41,by+17,x+dx,y+dy,age,length,true);
   if(age>=length&&age<length+4)glint(x+dx,y+dy,4-(age-length),62);
  }
 }
 if(!falling&&strafe&&t>=43&&t<81){
  for(int k=0;k<3;k++){
   int age=t-43-6*k;
   int tx=78-16*k;
   tracer(x+15,y+54,tx,93,age,7,false);
   if(k<2||bank)spray(tx,96,age-7,2);
  }
 }
 if(t>=62&&stun){
  blast(bx+26,by+16,t-62);
  hitNumber(17,71,stun,t-62,62);
 }
 if(t>=22)hitNumber(178,48,damage,t-22,119);
}
