// Camera and character stage for the two continuous scrolling scenes
int camX,camY,clockTime,flightTime,birdX,birdY;
struct Actor{int x,y,depth,w,h;const u8* image;};
Actor people[42];int numPeople;
int clampI(int x,int max){return x<0?0:x>max?max:x;}
int distanceI(int x){return x<0?-x:x;}
void put(int x,int y,int w,int h,const u8* img,int z=0){
 x-=camX;y-=camY;
 if(x>=240||x+w<=0||y<=0||y-h>=160||numPeople>=42)return;
 int depth=y+z,j=numPeople++;
 while(j&&people[j-1].depth>depth){people[j]=people[j-1];--j;}
 people[j]={x,y-h,depth,w,h,img};
}
// Clip once per actor. Use one VRAM transfer per pair, including at
// odd X positions. Never round moving actors to even X for speed.
FAST void clipped(const Actor& obj){
 int x=obj.x,y=obj.y,w=obj.w,h=obj.h;
 const u8* data=obj.image;
 if(y<0){data-=y*w;h+=y;y=0;}
 if(y+h>160)h=160-y;
 int span=w;
 if(x<0){data-=x;span+=x;x=0;}
 if(x+span>240)span=240-x;
 if(span<=0||h<=0)return;
 if(span==w&&!(x&1)&&!(w&1)&&!((unsigned)data&1)){
  draw(x,y,data,w,h);
  return;
 }
 volatile u16* line=screen+y*120+(x>>1);
 int lead=x&1,n=span-lead;
 for(int row=0;row<h;++row,line+=120,data+=w){
  const u8* src=data+lead;
  volatile u16* dst=line+lead;
  if(lead&&*data)*line=(*line&255)|(*data<<8);
  for(int i=0;i<(n>>1);++i){
   int lo=src[2*i],hi=src[2*i+1];
   if(lo|hi){
    unsigned pair=lo|(hi<<8);
    if(!lo)pair|=dst[i]&255;
    if(!hi)pair|=dst[i]&65280;
    dst[i]=pair;
   }
  }
  if((n&1)&&src[n-1])dst[n>>1]=(dst[n>>1]&65280)|src[n-1];
 }
}
FAST void landscape(const u8* bg,int stridePx){
 screen=(volatile u16*)(0x6000000+page*0xa000);
 auto dma=(volatile unsigned*)0x40000d4;
 const u8* src=bg+camY*stridePx+camX;
 for(int y=0;y<160;y++){
  dma[0]=(unsigned)src;dma[1]=(unsigned)(screen+y*120);dma[2]=0x80000000+120;
  asm volatile("nop; nop; nop":::"memory");src+=stridePx;
 }
}
#include "air.h"
const u8* passenger(int kind,int pose){return kind==4?duty15+784*pose:commuters+784*(20*kind+pose);}
int nearWorker(Pt pos){
 if(room!=1)return -1;
 int closest=15,selectedId=-1;
 for(int i=0;i<concourseAI::count;i++){
  auto v=crowd.walkers[i].leg.foot();
  int d=distanceI(v.x-(pos.x*16+8))+distanceI(v.y-(pos.y*16+16));
  if(d<closest){selectedId=i;closest=d;}
 }
 return selectedId;
}
void stationTime(){
 if(mode!=FIELD&&mode!=TALK)return;
 if(mode==FIELD||idx<=8)++clockTime;
 if(mode!=FIELD)return;
 if(room==1)crowd.update(concourseAI::plan);
 if(room==1||room==4||room==escape::Substation)airTime();
 if(room!=1)return;
 if(flightTime){if(++flightTime>165)flightTime=0;return;}
 for(int pos:{132,316,521}){
  int y=pos==316?152:124;
  if(distanceI(pip.x*16+8-pos)<38&&distanceI(pip.y*16+16-y)<38){flightTime=1;birdX=pos;birdY=y;break;}
 }
}
// Darken the actual surface in its local ramp. A soft outside step and
// short core preserve the seams of the floor and the colour of the water.
FAST void shadePixel(int x,int y,int level){
 if(unsigned(x)>=240||unsigned(y)>=160)return;
 auto dst=screen+120*y+(x>>1);
 unsigned pair=*dst,shift=(x&1)*8;
 int c=pair>>shift&255;
 if(c>=128)return;
 int low=(c&7)-level;
 int ink=c<40?49:(c&~7)+(low<0?0:low);
 *dst=(pair&~(255u<<shift))|(ink<<shift);
}
FAST void footShade(int x,int y){
 constexpr int width[]={4,7,8,7,4};
 for(int j=0;j<5;j++)for(int i=-width[j];i<width[j];i++)
  shadePixel(x+i+1,y-4+j,int(j>=1&&j<=3&&i>=-5&&i<4)+1);
}
FAST void finishWorld(){
 // Ground paint is complete before any opaque body, gear or upright prop.
 for(int i=0;i<numPeople;i++){
  auto u=people[i];int foot=u.y+u.h;
  if(u.w==36&&u.h==32&&room==3)footShade(u.x+12,foot-1);
  else if((u.h==28&&u.w!=24&&u.depth==foot)||(u.h==24&&u.w==16)||u.image==kkVort||u.image==kkVort+1024||u.image==kkVort+2048)footShade(u.x+u.w/2,foot);
  else if(u.w==16&&u.h==18&&u.depth==foot){
   for(int j=0;j<4;++j)for(int k=j==3?1:0;k<17;++k)
    shadePixel(u.x+k-1,foot-3+j,j<3?2:1);
  }
  else if(u.h==76)clipped({u.x,foot-8,0,24,8,postContact});
  else if((u.h==12||u.h==16)&&u.depth==foot)clipped({u.x+2,foot-4,0,12,4,smallContact});
 }
 for(int i=0;i<numPeople;i++)clipped(people[i]);
}
FAST void windowShade(){
  for(int i=0;i<numPeople;i++){
   auto u=people[i];if(u.h!=28)continue;
   int X=u.x+u.w/2,Y=u.y+u.h;
   if(Y<0||Y>=163||u.depth!=Y)continue;
   int ray=((X+camX)+61*(Y+camY-80)/100+16)%48;
   if(ray>6&&ray<41){
    // The window casts a short tapered shadow. Preserve tile seams.
    constexpr int span[]={3,5,6,5,4,2};
    for(int j=0;j<6;j++)for(int k=-span[j];k<span[j];k++)
     shadePixel(X-2*j+k,Y-2+j,j<4?2:1);
   }
  }
}
void stage(int x,int y,int pose){
 camX=clampI(x-112,room?480:192)&~1;
 camY=room?clampI(y-96,96):0;
 landscape(room?concourse:longCar,room?720:432);
 numPeople=0;
 int t=clockTime,blink=t%157;
 int mood=blink<5?2:blink>113?1:0;
 // A check of the time and a letter carefully put away. Let the
 // traveller finish a thought before she addresses Gordon.
 int watch=(t+24)%273,letter=(t+113)%321;
 constexpr int glanceDown[]={2,3,4,5,5,5,6,6,7,7,5,4,3,2};
 int man=watch<98?glanceDown[watch/7]:watch>=153&&watch<158?1:0;
 int womanPose=letter<35?2+letter/7:letter<92?6:letter<133?7:letter<152?8:letter<159?9:letter<211?10:letter<218?9:letter<225?2:letter>=279&&letter<284?1:0;
 if(mode==TALK&&(idx==3||idx==4||idx==9))man=idx==9?7:pageAge<5?8:pageAge<10?9:pageAge<23?10:pageAge<28?9:pageAge<33?8:0;
 if(mode==TALK&&idx==10)womanPose=pageAge<6?8:pageAge<12?9:10;
 put(74,96,28,28,watch15+784*man);
 put(138,128,28,28,letter15+784*womanPose);
 if(room==0){
  put(76,53,24,28,sleeper+672*(t%240<9?2:t%180>110?1:0));
  put(280,52,28,28,passenger(1,14),-1);put(346,96,28,28,passenger(3,9));
  put(252,130,44,31,trolley);
  // The nearest bench is in front of the last walkable lane. Reuse the
  // visible strip only for the few rows that can mask the boots.
  if(y>=121)for(int j=138;j<146;++j)
   put(camX,j+1,240,1,longCar+j*432+camX,64);
 }else{
  for(int id=0;id<concourseAI::count;id++){
   const auto& w=crowd.walkers[id];const auto& j=concourseAI::jobs[id];
   auto v=w.leg.foot();
   int frame=w.pose();
   if(mode==TALK&&contact==id){
    constexpr int rest[]={14,19,4,9};
    frame=rest[face^1];
   }
   if(j.cart)put(v.x-47,v.y,44,31,trolley);
   put(v.x-14,v.y,28,28,passenger(j.kind,frame));
  }
  // The two people waiting behind the ticket holder stay at their marks.
  put(282,96,28,28,passenger(1,t%224<39?9:19));
  put(298,96,28,28,passenger(3,t%279<28?14:19));
  put(563,96,28,28,warden+784*(mode==TALK&&idx==11?3:mood));
  put(656,95,28,28,warden+784*mood);
  put(442,96,28,28,passenger(3,19));
  put(196,208,68,62,kiosk);
  put(338,144,44,31,trolley);
  for(int X:{200,440,584})put(X-12,160,24,76,column);
  for(int X:{132,316,521}){
   int Y=X==316?152:124;
   if(flightTime&&birdX==X){
    int k=flightTime<84?flightTime:165-flightTime;
    put(X+2*k,Y-k*2,16,12,takeoff+192*((k/5)%3),250);
   }else{
    int j=(t+X)%147;int k=j<23||(j>=39&&j<48)?1:j>=107&&j<132?3:j>=85&&j<94?2:0;
    put(X+2,Y,12,4,smallContact,-256);
    put(X-4,Y+2,24,24,hallBird15+576*k,-2);
   }
  }
  // Counter attendant and trolley bay.
  put(330,78,28,28,passenger(2,14));
  // The clock sticks twice on the same second. The window pendants
  // stay still. Sun paints the floor rather than following the camera.
  if(t%132==2||t%132==4){
   for(int j=0;j<7;j++)pixel(119-j-camX,22+j-camY,40);
  }
  for(int u:{78,161,315,371,450,548})if((t+u)%169<23){
   pixel(u-camX,19-camY,63);pixel(u+1-camX,19-camY,62);
  }
 }
 if(room==1)drawAir();
 fieldArt(x,y,pose);
 if(room)windowShade();
 finishWorld();
 if(mode==FIELD){
  int dx=room?700:416,dy=103-camY;
  if(dx-camX<230&&dy>=2){text(dx-camX,dy,">",40,2);text(dx-camX,dy-1,">",13,2);}
 }
}
