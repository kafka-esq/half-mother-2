#pragma once
// A press selects exactly one field verb. Crossing a zone boundary never
// converts a pull or an impact into a charged dash.
enum Control { Free, Winding, Pulling, Throwing, Hauling };
Control tool=Free;
bool manualRelease;
int loadTime,magnetX,magnetHeight,haulDir,haulRise,weightEnd;
#include "ambush.h"
bool magnetZone(Pt p){
 return room==Lab&&p.y==7&&p.x>=6&&p.x<=10&&p.x<magnetX/16&&!carrying;
}
bool pryZone(){
 return armed&&!carrying&&(room==Arena||atBoards()||(hasCase()&&pip.y>=7&&pip.x>=1&&pip.x<=5));
}
bool reserved(Pt p){return room==Lab&&p.y==7&&p.x>=6&&p.x<=12;}
void resetTool(){tool=Free;magnetX=weightEnd=192;magnetHeight=loadTime=haulRise=0;haulDir=2;}
int reach(){return (pip.x+2)*16;}
bool aligned(){return tool==Pulling&&magnetX==reach()&&magnetHeight==10;}
// Practice uses a reserved east/west aisle. The same body is carried
// against the chest by hand, or held at reach by the gravity gun.
void sendWeight(int tile,int ticks){
 manualRelease=tool==Hauling;weightEnd=tile*16;tool=Throwing;
 magnet.place(magnetX,128,magnetHeight);
 magnet.launch(weightEnd,128,0,ticks);
 if(ticks>=6)FX(wash);else FX(clickfx);
}
bool atWeight(){return room==Lab&&pip.y==7&&field::absI(pip.x-magnetX/16)==1;}
int weightTarget(){
 return precision::ironTile(fieldAim,pip.x,tool==Hauling&&haulDir==3?-1:1,tool==Hauling);
}
void releaseWeight(){
 int dest=weightTarget();
 sendWeight(dest,tool==Hauling?7:12);
 carrying=0;fieldAim.clear();dash.reset();
}
bool fieldTool(int &dir,int &action){
 if(fieldAim.active()){
  if(action==4||action==3){
   fieldAim.clear();
   if(action==3&&tool==Pulling){
    tool=Free;magnetHeight=0;FX(stepfx);return true;
   }
  }else if(!keypad::a_held()){
   if(carrying==1)releaseCan();else releaseWeight();
   return true;
  }else if(tool==Pulling&&!keypad::b_held()){
   fieldAim.clear(); // Releasing B first lowers the iron.
  }else{
   if(carrying==1&&dir>=0)face=dir;
   fieldAim.hold();return true;
  }
 }
 if(tool==Hauling){
  if(action==4)return false;
  face=haulDir;
  int dx=haulDir==2?1:-1;
  if(action==1){
   fieldAim.hold();if(!keypad::a_held())releaseWeight();
   return true;
  }
  if(action==3){
   sendWeight(pip.x+dx,3);carrying=0;dash.reset();return true;
  }
  action=0;
  if((dir!=2&&dir!=3)||haulRise<6)return true;
  int next=pip.x+(dir==2?1:-1);
  return next+dx<6||next+dx>12||next<5||next>13;
 }
 if(action==3&&tool==Free&&!carrying&&atWeight()){
  face=haulDir=magnetX/16>pip.x?2:3;
  carrying=3;tool=Hauling;haulRise=0;dash.reset();FX(clickfx);return true;
 }
 if(action==4){
  if(tool==Pulling)magnetX=(magnetX+8)&~15;
  tool=Free;magnetHeight=loadTime=0;return false;
 }
 if(tool==Free&&dash.pressed&&!dash.running&&!dash.charge&&!action){
  if(magnetZone(pip)){dash.pressed=false;tool=Pulling;FX(unmask);face=2;}
  else if(pryZone()){dash.pressed=false;tool=Winding;loadTime=1;FX(clickfx);}
 }
 if(tool==Winding){
  action=0;
  if(atBoards()){dir=-1;face=1;}
  if(keypad::b_held()){
   // Charge also accumulates during a step, before the next control check.
   return false;
  }
  tool=Free;
  if(room==Arena){
   chargeAtRelease=loadTime;loadTime=0;swing=1;FX(wash);return true;
  }
  if(atBoards()){if(loadTime>=12){swing=1;FX(wash);}else FX(closefx);loadTime=0;return true;}
  if(loadTime>=12&&field::absI(pip.x-packing.x)+field::absI(pip.y-packing.y)==1){
   face=field::look(pip,packing);swing=1;FX(wash);
  }else FX(closefx);
  loadTime=0;return true;
 }
 if(tool==Pulling){
  face=2;
  if(!keypad::b_held()){
   // Set down on a whole cell in the reserved aisle.
   magnetX=(magnetX+8)&~15;magnetHeight=0;tool=Free;FX(stepfx);return true;
  }
  if(action==1&&aligned()){
   fieldAim.hold();return true;
  }
  action=0;
  if(!aligned()||(dir!=2&&dir!=3)||pip.x+(dir==2?1:-1)<6||pip.x+(dir==2?1:-1)>10)return true;
 }
 return false;
}
void tractorTime(){
 if(tool==Hauling){
  if(haulRise<6)++haulRise;
  int offset=16-haulRise*4/6;
  magnetX=player.foot().x-8+(haulDir==2?offset:-offset);
  magnetHeight=haulRise*4/6;
 }else if(tool==Pulling){
  int delta=player.foot().x+24-magnetX;
  magnetX+=delta<-3?-3:delta>3?3:delta;
  if(magnetHeight<10)++magnetHeight;
 }else if(tool==Throwing){
  if(magnet.step(45)){magnet.vx=magnet.vy=0;FX(hitfx);}
  magnetX=magnet.left();magnetHeight=magnet.elevation();
  if(magnet.asleep){magnetX=weightEnd;magnetHeight=0;tool=Free;}
 }
}
void fieldArt(int x,int y,int pose){
 int cx=x+8,cy=y+16;
 if(tool==Hauling&&haulRise>=6){
  put(cx-8,cy,16,4,groundContact,-300);
  put(cx-20,cy,40,32,haulIron+1280*((haulDir==2?0:5)+pose));
 }else if(tool==Hauling||(tool==Throwing&&manualRelease)){
  int u=tool==Hauling?haulRise/2:clampI(magnet.age/2,3);
  put(cx-10,cy,20,28,crateGrip+560*(4*face+u));
 }else if(room==3&&face==2&&tinAction==ReachTin){
  constexpr int cel[]={1,2,2,3,4,4,5,5,6,7};
  put(cx-12,cy+1,36,32,throwEast15+1152*cel[clampI(tinTime,9)],-1);
 }else if(room==3&&face==2&&windback){
  constexpr int cel[]={12,12,11,10,10,9};
  put(cx-12,cy+1,36,32,throwEast15+1152*cel[windback-1],-1);
 }else if(room==3&&face==2&&tinAction!=Still&&tinAction!=Lower&&tinAction!=Ricochet&&canTile.x-pip.x>=2){
  int cel=tinTime<2?13:tinTime<4?14:tinTime<6?15:tinTime<9?16:17;
  put(cx-12,cy+1,36,32,throwEast15+1152*cel,-1);
 }else if(room==3&&face==2&&carrying==1&&!pose){
  put(cx-12,cy+1,36,32,throwEast15+1152*(fieldAim.active()?8:7),-1);
 }else if(tinAction==ReachTin){
  int phase=tinTime<3?0:tinTime<6?1:2;
  put(cx-10,cy,20,28,tinLift+560*(3*face+phase));
 }else if(boxStep.active()){
  const Pt anchor=slidingFoot();auto d=field::direction[face];
  put(anchor.x-16*d.x-10,anchor.y-16*d.y,20,28,crateGrip+560*(16*pullingBox+4*face+((gait/4)&3)));
 }else if(tool==Winding){
  put(cx-8,cy,16,4,groundContact,-300);
  // Only the fixed north-facing barricade uses the one-frame suited lift.
  put(cx-10,cy,20,32,suited?hevPryWalk:pryWalk+640*(5*face+pose));
 }else if(swing){
  int frame=swing?(swing<5?0:swing<9?1:swing<14?2:3):0;
  int aim=face;
  put(cx-8,cy,16,4,groundContact,-300);
  if(aim==0)put(cx-16,cy+20,32,48,prySouth+1536*frame,-8);
  else if(aim==1)put(cx-16,cy,32,48,(suited?hevPryNorth:pryNorth)+1536*frame);
  else put(cx-(aim==2?10:30),cy,40,32,(aim==2?pryEast:pryWest)+1280*frame);
 }else if(room==Lab&&(tool==Pulling||tool==Throwing||(magnetZone(pip)&&!player.active()&&!dash.running))){
  int offset=tool==Free?0:896;
  const u8* frame=tractor+offset;
  if(player.active()){
   int phase=(gait/4)&3;
   put(cx-8,cy,16,4,groundContact,-300);
   put(cx-10,cy-6,32,22,frame,6);
   put(cx-10,cy,20,6,stepsArt+560*(19+phase)+440);
  }else put(cx-10,cy,32,28,frame);
 }else{
  const u8* art=(suited?hevSteps:carrying==1&&!cleared?tinCarry:stepsArt)+560*(9*face+pose);
  if(dash.charge)art=(suited?hevWindup:windup)+560*(face*2+(dash.charge==Dash::full));
  else if(diagonalPose>=0&&!carrying&&mode==FIELD)
   art=(suited?diagonalSuit:diagonalCoat)+560*(9*diagonalPose+pose);
  else if(!pose&&frameNo%157<3&&(suited||!carrying))art=(suited?hevBlink:stepsBlink)+560*face;
  put(cx-10,cy,20,28,art);
 }
 if(dash.puff)put(dash.origin.x-6,dash.origin.y,12,8,dust+96*((12-dash.puff)/4),-100);
}
void chargeMeter(){
 if(mode!=FIELD||(!dash.charge&&tool!=Winding))return;
 if(dash.charge&&room!=Lab){
  // The held crouch is the charge cue. One brief spark marks readiness.
  if(dash.charge==Dash::full&&frameNo%34<7){
   Pt at=player.foot();int x=at.x-camX+8,y=at.y-camY-23;
   int radius=frameNo%34<4?2:1;
   rect(x-radius,y,1+2*radius,1,62);rect(x,y-radius,1,1+2*radius,62);pixel(x,y,119);
  }
  return;
 }
 Pt basePoint=player.foot();
 int x=basePoint.x-8-camX,y=basePoint.y-33-camY;
 if(x<0||x>224||y<1||y>153)return;
 int fill=dash.charge?dash.charge*12/Dash::full:room==Arena?loadTime*12/initiative::cap:clampI(loadTime,12);
 rect(x,y,16,5,40);rect(x+2,y+2,12,1,66);rect(x+2,y+1,fill,2,fill==12?62:86);
}
void labTools(){
 for(int i=0;i<7;++i){
  rect(97+i*16,125,12,2,60);rect(97+i*16,126,12,1,62);
 }
 rect(21,142,69,1,116);
 put(magnetX,128,16,4,groundContact,-100);
 if(tool==Hauling&&haulRise>=6)return;
 int sway=tool==Throwing?(magnet.age/3)&3:magnetHeight?(clockTime/9)&3:0;
 put(magnetX-2,130-magnetHeight,20,22,ironWeight+440*sway,magnetHeight);
 if(tool==Pulling){
  int gx=player.foot().x+21;
  for(int x=gx;x<magnetX;x+=3)pixel(x,111+((x+clockTime)%3),62);
 }
}
void toolPrompt(){
 if(mode!=FIELD||room==Tracks)return;
 if(fieldAim.active()){
  if(carrying==1){
   auto goal=canTarget();
   if(goal.hit!=precision::Blocked){
    auto far=canTarget(5);
    int limit=16*(distanceI(far.at.x-pip.x)+distanceI(far.at.y-pip.y));
    auto sweep=precision::track(precision::foot(pip),face,fieldAim.reach(16,80),limit);
    aimInk(precision::foot(goal.at),sweep,fieldAim,goal.hit!=precision::Ground,false);
   }else{
    auto at=player.foot();auto d=field::direction[face];
    landingMark({at.x+d.x*10,at.y+d.y*9-1},fieldAim,false,true);
   }
  }else{
   bool hand=tool==Hauling;
   int d=hand&&haulDir==3?-1:1;
   int n=(pip.x*16+8)+d*(hand?fieldAim.reach(16,32):fieldAim.reach(48,96));
   int u=n<104?104:n>200?200:n;
   aimInk({16*weightTarget()+8,128},{u,128},fieldAim,false,false);
  }
  return;
 }
 const char* hint=nullptr;
 if(tool==Hauling)hint="{ Set down    Hold @ to toss";
 else if(tool==Throwing)return;
 else if(tool==Free&&!carrying&&atWeight())hint="{ Lift by hand";
 else if(tool==Pulling)hint=aligned()?"Hold @ to aim    Release ~ to drop":"~ Pulling";
 else if(pryZone()||tool==Winding)hint=loadTime>=12?"Release ~ next to the case":"Hold ~ to wind up";
 else if(magnetZone(pip))hint="Hold ~ to pull    Walk to carry";
 else if(room==Lab)hint=carrying?"{ Put down    Hold @ to aim":"~ Dash    { Hold    @ Use    ^ Help";
 if(hint){if(room!=Lab)panel(30,3,180,18);text(room==Lab?12:40,room==Lab?149:8,hint,8);}
}
