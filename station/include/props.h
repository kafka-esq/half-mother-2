#pragma once
#include "kinetics.h"
// Only loose, resting objects claim a ground tile. During a throw, the
// intended landing is reserved by the action until the last small bounce.
constexpr Pt packing={3,8},binTile={10,4};
Pt canTile;
int swing;
bool splintered,pullingBox;
enum TossKind{Still,ReachTin,Lower,FreeThrow,Recycle,Rebuke,Ricochet};
TossKind tinAction;
kinetics::Body tin,magnet;
int tinTime;
bool hasCase(){return (room==Loft||room==Lab)&&!splintered;}
bool canRoom(){return room==3||room==Lab;}
bool looseTin(){return canRoom()&&!cleared&&!carrying&&tinAction==Still;}
bool obstacle(Pt p);
void initProps(){
 dash.reset();swing=0;splintered=pullingBox=false;
 tinAction=Still;tinTime=0;magnet.place(192,128,0);
 canTile=room==Lab?Pt{8,5}:Pt{6,6};
 if(room==Lab){
  armed=called=true;cells[0]={4,5};cells[1]={-8,-8};
  airCount=1;drones[0]={208,84,57,208,84,0,false};
 }
}
bool tinReserved(Pt p){
 return (room==Lab&&p.y==7&&p.x>=6&&p.x<=12)||p==binTile;
}
void tossCan(TossKind kind,Pt dest){
 const auto foot=player.foot();
 constexpr int handX[]={0,6,6,-6},handY[]={8,12,10,10};
 tin.place(foot.x+handX[face],foot.y,handY[face]-7);
 tinAction=kind;tinTime=0;carrying=0;canTile=dest;
 tin.launch(16*dest.x+8,16*dest.y+16,kind==Rebuke?20:kind==Recycle?15:0,kind==Lower?4:10);
 FX(wash);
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
 Pt dest=pip;
 // Trace the facing lane for three squares. Never skip the first solid cell.
 for(int j=0;j<3;j++){
  if(p==binTile){tossCan(Recycle,p);return true;}
  if(room==3&&p==Pt{11,guardY}){tossCan(Rebuke,p);return true;}
  if(obstacle(p)||tinReserved(p))break;
  dest=p;p=move(p,face);
 }
 if(dest==pip){FX(failfx);return true;}
 tossCan(FreeThrow,dest);return true;
}
void advanceTin(){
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
 if(looseTin()||(tinAction==ReachTin&&tinTime<3)){
  int sx=16*canTile.x,sy=16*canTile.y;
  if(tinAction==ReachTin){auto d=field::direction[face];sx-=d.x*tinTime*3;sy-=d.y*tinTime*3;}
  put(sx,sy+16,16,16,tinSpin);
  if(frameNo%107<8){rect(sx+10,sy,1,5,9);rect(sx+8,sy+2,5,1,9);}
 }
 put(160,80,16,20,trash);
 if(tinAction!=Still&&tinAction!=ReachTin){
  int x=tin.left(),y=tin.foot(),z=tin.elevation();
  int spin=tinAction==Lower?0:(tinTime/2+(tinAction==Ricochet?2:0))%6;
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
 if(!hasCase()||p!=packing||!action)return false;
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
  const u8* figure=i==6?rescueWalk+784*14:i==5?mate:passenger(i,14);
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
