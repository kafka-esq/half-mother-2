#include "audio.h"
// Direct Sound A for ambient beds and events. B for short interaction sounds.
// 280896 cycles per LCD frame / 1596 = 176 mono samples per frame.
struct Stream {
 const u8* clip=nullptr;
 int remaining=0;
 int length=0;
 bool repeat=false;
 int channel;
 void stop(){
   IO(0xc6+channel*12)=0;
   IO(0x82)=0x330c|(channel?0x8000:0x0800);
   clip=nullptr;remaining=0;
 }
 void play(const u8* data,int frames,bool loop=false){
   stop();clip=data;remaining=length=frames;repeat=loop;
   auto dma=(volatile unsigned*)(0x40000bc+12*channel);
   dma[0]=(unsigned)data;dma[1]=0x40000a0+channel*4;dma[2]=0xb6400000;
 }
 void update(){
   if(remaining&&!--remaining){
     if(repeat)play(clip,length,true);
     else stop();
   }
 }
};
Stream music{nullptr,0,0,false,0},fx{nullptr,0,0,false,1};
void startSound(){
 IO(0x84)=128;IO(0x82)=0xbb0c;
 IO(0x100)=65536-1596;IO(0x102)=128;
}
#define FX(x) fx.play(x,x##Frames)
#define SCORE(x) music.play(x,x##Frames)
#define BED(x) music.play(x,x##Frames,true)
void ping(int id,int=2){
 if(id==1650||id==1740)FX(cursorFx);
 else if(id==1660)FX(clickFx);
 else if(id==800)FX(stepFx);
 else if(id==1690)FX(tickFx);
 else if(id==720)FX(failFx);
 else if(id==1600||id==1070||id==1210)FX(hitFx);
 else FX(acceptFx);
}
