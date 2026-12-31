#pragma once
#include "gman.h"
#include "iris.h"
// The film is timed in field updates. A jumps to the next spoken passage.
// The last pause carries the horn over the cut into the carriage.
int reel;
constexpr int cut[]={0,56,146,236,357,453,574,655,770,848,930,1005,1090,1148};
constexpr const char* captions[]={
 "", "Rise and shine, Mr. Freeman.", "Rise and shine.",
 "Not that I wish to imply you have\nbeen sleeping on the job.",
 "No one is more deserving of a rest.",
 "And all the effort in the world\nwould have gone to waste until...",
 "Well, let's just say your hour\nhas come again.", "",
 "The right man in the wrong place",
 "can make all the difference\nin the world.",
 "So, wake up, Mr. Freeman.", "Wake up and smell the ashes.", ""};
int sceneAt(int t){int i=0;while(i<12&&t>=cut[i+1])++i;return i;}
int blendF(int a,int b,int k){
 return (((a&31)*(16-k)+(b&31)*k)>>4)|(((((a>>5)&31)*(16-k)+((b>>5)&31)*k)>>4)<<5)|((((a>>10)*(16-k)+(b>>10)*k)>>4)<<10);
}
int lumaF(int c){return ((c&31)+2*(c>>5&31)+(c>>10))>>2;}
void lightTable(int t){
 auto pal=(volatile u16*)0x5000000;
 for(int i=0;i<32;i++){
  int c=gmanPal[i],l=lumaF(c);
  // Move from warm emulsion to a cold, high contrast negative, back to silver.
  int deep=clampI(2*l-11,31);
  int b=deep+(deep<<5)+(clampI(deep+3,31)<<10);
  int k=clampI((t-480)/4,16);
  if(t>=749)k=16-clampI((t-749)/4,16);
  int melt=t>=870?clampI((t-870)/4,16):0;
  int inv=32767-b;
  int negative=clampI((t-553)/3,16)-clampI((t-624)/2,16);
  int z=blendF(c,blendF(b,inv,negative),k);
  if(t>=664&&t<766)z=blendF(z,colors[82],4);
  pal[160+i]=blendF(z,0,melt);
  pal[192+i]=blendF(0,irisPal[i],clampI((t-12)/4,16));
  pal[224+i]=blendF(0,colors[80+i%8],i/2);
 }
}
// Render the drawn face at native size. No geometry interpolation. The
// projection moves an entire scanline and reveals sections of the plate below.
FAST void projectFace(int t,int pose){
 const u8* img=gmanArt+12480*pose;
 int ripple=t<225?clampI(225-t,34):t>=572&&t<750?8:t>848?clampI(t-848,50):0;
 int echo=t>=584&&t<=672?2:0;
 for(int y=0;y<120;y++){
  int phase=(y*6+t*4)&255;
  int dx=((sineLut[phase]-127)*ripple)>>9;
  if(ripple>20&&((y-t*2)&63)<3)dx+=ripple/2;
  int left=(68+dx)&~1;
  auto row=reinterpret_cast<const u16*>(img+y*104);
  if(t>=850&&((y*67+31)&127)<(t-850)*2)continue;
  bool tower=t>=664&&t<766;
  bool scan=echo&&(y&7)==0;
  auto d=screen+120*y+(left>>1);
  for(int j=0;j<52;j++){
   unsigned c=row[j];
   if(!c)continue;
   if(scan&&j>4&&j<44)continue;
   if(tower){
    int off=j*2+left;
    if((off>=110&&off<=114)||(off>=128&&off<=132))continue;
    if((y&7)==0&&!(j&1))c&=0xff00;
   }
   if(!(c&255))c|=d[j]&255;else c+=160;
   if(!(c&65280))c|=d[j]&65280;else c+=40960;
   d[j]=c;
  }
 }
}
void skyTrails(int t){
 for(int i=1;i<37;i++){
  int k=(i*83+t*2)%164+12;
  int f=i*49;
  int dx=sineLut[f&255]-127,dy=(sineLut[(f+64)&255]-127)/2;
  for(int j=0;j<k/12;j++){
   int x=120+((dx*(k+j))>>7),y=58+((dy*(k+j))>>7);
   if(y>=0&&y<119)pixel(x,y,224+clampI(5+(k>>3)+j,31));
  }
 }
}
// A sliver of morning light. The last blink happens on the whistle.
// Static layers have hard pixel edges. Scrolling is integer parallax.
void firstLight(int t){
 int glow=clampI((t-943)/6,16)-clampI((t-1123)/1,16);
 if(!glow)return;
 auto pal=(volatile u16*)0x5000000+160;
 constexpr int ink[]={
  0, 3+4*32+8*1024, 6+6*32+11*1024, 9+8*32+13*1024, 14+10*32+14*1024,
  19+13*32+15*1024, 24+16*32+15*1024, 28+19*32+15*1024,
  31+23*32+15*1024, 31+27*32+19*1024, 31+30*32+24*1024
 };
 for(int i=1;i<=10;i++)pal[i]=blendF(0,ink[i],glow);
 int open=clampI((t-996)/3,24)-clampI(t-1103,24);
 if(open>0){
  // Three carriage windows. The city is still moving when we wake.
  const u8* row=window16+(t-999)*196*48+(24-open)*196;
  auto dma=(volatile unsigned*)0x40000d4;
  for(int y=61-open;y<61+open;y++,row+=196){
   dma[0]=(unsigned)row;dma[1]=(unsigned)(screen+y*120+11);
   dma[2]=0x80000000+98;
   asm volatile("nop; nop; nop":::"memory");
  }
 }
 // Drifting soot, occasionally catching the light.
 for(int i=0;i<33;i++){
  int f=t-943,a=(f+i*31)%97;
  if(a<6||a>89)continue;
  int u=(i*71+245-f/2+(sineLut[(f+i*17)&255]>>5))%240;
  int v=9+((i*41+f/(i%3+2))%103);
  int n=a>34&&a<49?7:2+(i%4);
  if(open&&v>61-open&&v<61+open)continue;
  pixel(u,v,160+n);if(i%7==0)pixel(u+1,v,162);
 }
}
void project(){
 int t=reel,b=sceneAt(t);
 bool lab=t>=344&&t<584,city=t>=664&&t<766;
 backdrop(t<188?blackPlate:lab?chamber:city?square:blackPlate);
 lightTable(t);
 if(t<188){
  // Source values 0..31 form the separate close-up exposure.
  auto dma=(volatile unsigned*)0x40000d4;
  dma[0]=(unsigned)eyePlate;dma[1]=(unsigned)screen;dma[2]=0x84000000+7200;
  asm volatile("nop; nop; nop":::"memory");
 } else if(t<931){
  if(!city&&!lab)skyTrails(t);
  int age=t-cut[b],left=cut[b+1]-t;
  constexpr u8 mouth[]={0,1,2,1,0,1,0,2,2,1,0,1,0,0,1,2,1,1,0};
  int pose=b==7||left<12||age<3?0:mouth[(age/3)%19];
  if((t>=325&&t<329)||(t>=781&&t<784))pose=3;
  projectFace(t,pose);
  if(lab){
   for(int y=16;y<=110;y++){
    int f=(t*5+y*2)&255,spread=(sineLut[f]-127)/41;
    int x=121+spread;
    int k=(sineLut[(y*7+t*4)&255]-127)/34;
    if((y+t)%9<6){pixel(x-4,y,60);pixel(x+4,y,60);}
    pixel(x,y,62);pixel(x+1,y,63);
    pixel(x+5+k,y,61);pixel(x-5-k,y,61);
    if(y>=39&&y<=74){
     int w=17-distanceI(56-y);
     pixel(x+w,y,63);pixel(x-w,y,63);
     if(y%4==0){pixel(x+w+1,y,61);pixel(x-w-1,y,61);}
    }
   }
  }
  if(city)rect(0,120,240,40,0);
 }
 if(t>943)firstLight(t);
 if(b==0){text(80,67,"H A L F - L I F E   2",86);text(174,146,"^ Skip",84);}
 const char* s=captions[b];
 int y=127;
 while(*s){
  char line[55];int n=0,w=0;
  while(*s&&*s!='\n'){w+=advanceBy[int(*s)];line[n++]=*s++;}
  if(*s)++s;
  line[n]=0;text((240-w)/2,y,line,b==11?94:87);y+=12;
 }
}
