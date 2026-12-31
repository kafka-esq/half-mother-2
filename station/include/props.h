#pragma once
#include "kinetics.h"
#include "precision.h"
precision::Aim fieldAim;
// The centre pin answers "where if I release now?" in world space.
// The outside ticks slide along the unrounded path between grid points.
precision::Cursor reticle;
void aimInk(Pt point,Pt sweep,const precision::Aim& aim,bool special,bool blocked){
 Pt pen=reticle.advance(sweep,face,frameNo);
 int x=point.x-camX,y=point.y-camY-2;
 int u=pen.x-camX,v=pen.y-camY-2;
 int ink=blocked?125:special?62:aim.full()?119:86;
 if(x<3||x>236){
  int edge=x<3?2:237,d=x<3?1:-1;
  for(int i=-2;i<=2;i++)pixel(edge+d*distanceI(i),y+i,ink);
  return;
 }
 // Keep a moving rim dimmed until it reaches a changed heading.
 bool turning=distanceI(u-x)+distanceI(v-y)>8;
 int rim=turning?85:ink,rx=aim.full()?5:6;
 for(int side:{-1,1}){
  int a=u+side*rx,b=v+side*3;
  rect(a,v-1,1,4,40);
  rect(a,v-1,1,3,rim);
  rect(u-2,b+1,5,1,40);rect(u-2,b,5,1,rim);
  for(int d:{-1,1}){
   pixel(a-side,v+2*d+1,40);
   pixel(a-side,v+2*d,rim);
  }
 }
 if(blocked){
  for(int j=-2;j<=2;j++)for(int d:{-1,1})pixel(x+j,y+j*d+1,40);
  for(int j=-2;j<=2;j++)for(int d:{-1,1})pixel(x+j,y+j*d,125);
 }else{
  // A single contact spark avoids a second, blocky moving marker.
  pixel(x,y+1,40);pixel(x,y,special||aim.full()?62:119);
  if(special){
   pixel(x-1,y,62);pixel(x+1,y,62);
  }
 }
}
void landingMark(Pt point,const precision::Aim& aim,bool special=false,bool blocked=false){
 aimInk(point,point,aim,special,blocked);
}
void landingTile(Pt point,const precision::Aim& aim,Pt origin,int heading,int high,bool special,bool blocked){
 // A hatch marker sits four pixels up from the sole. Keep its
 // sweep on the beach even when a full throw would hit the boundary.
 int wall=heading==2?14-origin.x:heading==3?origin.x:heading==1?origin.y-4:8-origin.y;
 Pt anchor=precision::foot(origin);anchor.y-=4;
 int limit=(wall>0?wall:1)*16;
 auto sweep=precision::track(anchor,heading,aim.reach(16,high*16),limit);
 aimInk(point,sweep,aim,special,blocked);
}
// Only loose, resting objects claim a ground tile. During a throw, the
// intended landing is reserved by the action until the last small bounce.
constexpr Pt packing={3,8},binTile={10,4};
Pt canTile;
int swing;
bool splintered,pullingBox;
enum TossKind{Still,ReachTin,Lower,FreeThrow,Recycle,Rebuke,Ricochet};
TossKind tinAction;
kinetics::Body tin,magnet;
int tinTime,windback;
bool hasCase(){return (room==Loft||room==Lab)&&!splintered;}
bool canRoom(){return room==3||room==Lab;}
bool looseTin(){return canRoom()&&!cleared&&!carrying&&tinAction==Still;}
bool obstacle(Pt p);
void initProps(){
 fieldAim.clear();dash.reset();swing=0;splintered=pullingBox=false;
 tinAction=Still;tinTime=windback=0;magnet.place(192,128,0);
 canTile=room==Lab?Pt{8,5}:Pt{6,6};
 if(room==Lab){
  armed=called=true;cells[0]={4,5};cells[1]={-8,-8};
  airCount=1;drones[0]={208,84,57,208,84,0,false};
 }
}
bool tinReserved(Pt p){
 return (room==Lab&&p.y==7&&p.x>=6&&p.x<=12)||p==binTile;
}
precision::Target canTarget(int range=0){
 return precision::trace(pip,face,range?range:fieldAim.reach(1,5),[](Pt p){
  if(p==binTile)return precision::Bin;
  if(room==3&&p==Pt{11,guardY})return precision::Officer;
  return obstacle(p)||tinReserved(p)?precision::Blocked:precision::Ground;
 });
}
void tossCan(TossKind kind,Pt dest){
 const auto foot=player.foot();
 constexpr int handX[]={0,6,7,-7},handY[]={7,11,9,9};
 // The full side throw has a release pin 18 pixels from the
 // planted sole. Retain the short hand-off for adjacent targets.
 windback=room==3&&face==2&&dest.x-pip.x>=2&&kind!=Lower?6:0;
 if(windback)tin.place(foot.x+18,foot.y,10);
 else if(room==3&&face==2)tin.place(foot.x+11,foot.y,4);
 else tin.place(foot.x+handX[face],foot.y,handY[face]-6);
 tinAction=kind;tinTime=0;carrying=0;canTile=dest;
 int steps=distanceI(dest.x-pip.x)+distanceI(dest.y-pip.y);
 int time=kind==Lower?4:kind==FreeThrow?6+steps:10;
 tin.launch(16*dest.x+8,16*dest.y+16,kind==Rebuke?20:kind==Recycle?15:0,time);
 if(!windback)FX(wash);
}
void releaseCan(){
 auto goal=canTarget();fieldAim.clear();
 if(goal.hit==precision::Blocked){FX(failfx);return;}
 tossCan(goal.hit==precision::Bin?Recycle:goal.hit==precision::Officer?Rebuke:FreeThrow,goal.at);
}
bool grip(Pt p,int action){
 if(!canRoom()||cleared||!action)return false;
 if((action==3||action==1)&&!carrying&&p==canTile){
  tinAction=ReachTin;tinTime=0;motionFrame=false;FX(clickfx);return true;
 }
 if(!carrying){
  if(room==3&&action==1&&p==Pt{11,guardY}){begin(18,18);return true;}
  return false;
 }
 if(action==3){
  if(obstacle(p)||tinReserved(p)){FX(failfx);return true;}
  tossCan(Lower,p);return true;
 }
 if(action!=1)return false;
 fieldAim.hold();
 // A tap buffered during a walk may already have been released.
 if(!keypad::a_held())releaseCan();
 return true;
}
void advanceTin(){
 if(windback){if(!--windback)FX(wash);return;}
 ++tinTime;
 if(tinAction==ReachTin){
  if(tinTime==4)FX(tin);
  if(tinTime==10){tinAction=Still;carrying=1;if(room==3)begin(19,19);}
  return;
 }
 if(tinAction==Recycle||tinAction==Rebuke){
  tin.step(0);
  if(tinTime<10)return;
  FX(tin);
  if(tinAction==Recycle){
   cleared=true;tinAction=Still;
   if(room==3){guardY=pip==Pt{11,7}?5:7;retreat=16;begin(20,20);}
  }else{
   auto d=field::direction[face];
   tin.place(184,112,20);tin.launch(184-d.x*10,112-d.y*10,0,8);
   tinAction=Ricochet;tinTime=0;
  }
  return;
 }
 if(tin.step(tinAction==Lower?0:102)){
  // A loose can bounces almost vertically, so a face-on throw never
  // ricochets through a wall or rolls onto a neighbour's cell.
  tin.vx=tin.vy=0;
  if(tin.impacts==1)FX(tin);else FX(clickfx);
 }
 if(tin.asleep){
  if(tinAction==Ricochet){carrying=2;begin(21,21);}
  tinAction=Still;
 }
}
void renderTin(int,int){
 if(looseTin()||(tinAction==ReachTin&&tinTime<3&&!(room==3&&face==2))){
  int sx=16*canTile.x,sy=16*canTile.y;
  if(tinAction==ReachTin){auto d=field::direction[face];sx-=d.x*tinTime*3;sy-=d.y*tinTime*3;}
  put(sx,sy+16,16,16,tinSpin);
  if(frameNo%107<8){rect(sx+10,sy,1,5,9);rect(sx+8,sy+2,5,1,9);}
 }
 if(room==3){
  put(162,80,12,4,smallContact,-256);
  put(159,80,18,22,hallBin15);
 }else put(160,80,16,20,trash);
 if(windback)return;
 if(tinAction!=Still&&tinAction!=ReachTin){
  int x=tin.left(),y=tin.foot(),z=tin.elevation();
  int spin=tinAction==Lower||tin.impacts?0:(tinTime/2+(tinAction==Ricochet?2:0))%6;
  put(x-6,y,12,4,smallContact,-256);
  put(x-8,y-z,16,16,tinSpin+256*spin,z+60);
 }
}
Pt slidingFoot(){
 Pt v=boxStep.foot();int p=boxStep.progress;
 if(!boxStep.active())return v;
 int drift=(kinetics::eased(p/2)+kinetics::eased((p+1)/2)+1)/2-p;
 auto d=field::direction[boxStep.heading];
 return {v.x+d.x*drift,v.y+d.y*drift};
}
bool inspectCase(Pt p,int action){
 if(carrying||!hasCase()||p!=packing||!action)return false;
 begin(armed?81:80,armed?81:80);
 return true;
}
void toolTime(){
 if(++swing==9){
  splintered=true;FX(crack);hp=clampI(hp+6,48);
 }
 if(swing==21){swing=0;begin(82,82);}
}
void caseArt(){
 if(!splintered)put(44,144,24,24,pryCase);
 else{
  draw(44,120,pryCase+576,24,24);
  if(swing){
   int t=swing-9;
   for(int i=0;i<6;++i){
    int dx=(2*i-5)*t/3,dy=t*(12-t)/2;
    put(53+dx,139-dy-(i%3)*2,6,6,pryChips+36*i,60);
   }
  }
 }
}
void labStage(){
 for(int i=0;i<7;++i){
  const u8* figure=i==6?visitor15+784*14:i==5?mate:passenger(i,14);
  put(i*32+10,48,28,28,figure);
 }
 if(activeBox<0)put(16*cells[0].x,16*cells[0].y+16,16,18,boxA);
 else{Pt xy=slidingFoot();put(xy.x-8,xy.y,16,18,boxA);}
 drones[0].x=22+distanceI(clockTime%384-192);
 yaw[0]=clockTime%384<191?-2:2;drawAir();
}
bool labTalk(Pt p){
 if(p.y!=2||p.x<1||p.x>13||p.x%2==0)return false;
 constexpr int sample[]={9,10,34,41,11,15,29};
 int line=sample[p.x/2];begin(line,line);return true;
}
bool labBlock(Pt p){
 return p.y<2||p.y>8||p.x<1||p.x>13||(p.y==2&&(p.x&1))||
        p==binTile||boxAt(p)>=0;
}
