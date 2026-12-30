#pragma once
// A press selects exactly one field verb. Crossing a zone boundary never
// converts a pull or an impact into a charged dash.
enum Control { Free, Winding, Pulling, Throwing };
Control tool=Free;
int loadTime,magnetX,magnetHeight;
#include "ambush.h"
bool magnetZone(Pt p){
 return room==Lab&&p.y==7&&p.x>=6&&p.x<=10&&p.x<magnetX/16&&!carrying;
}
bool pryZone(){
 return armed&&!carrying&&(room==Arena||(hasCase()&&pip.y>=7&&pip.x>=1&&pip.x<=5));
}
bool reserved(Pt p){return room==Lab&&p.y==7&&p.x>=6&&p.x<=12;}
void resetTool(){tool=Free;magnetX=192;magnetHeight=loadTime=0;}
int reach(){return (pip.x+2)*16;}
bool aligned(){return tool==Pulling&&magnetX==reach()&&magnetHeight==10;}
bool fieldTool(int &dir,int &action){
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
  if(keypad::b_held()){
   // Charge also accumulates during a step, before the next control check.
   return false;
  }
  tool=Free;
  if(room==Arena){
   chargeAtRelease=loadTime;loadTime=0;swing=1;FX(wash);return true;
  }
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
  if(action==1&&aligned()){action=0;tool=Throwing;FX(wash);return true;}
  action=0;
  if(!aligned()||(dir!=2&&dir!=3)||pip.x+(dir==2?1:-1)<6||pip.x+(dir==2?1:-1)>10)return true;
 }
 return false;
}
void tractorTime(){
 if(tool==Pulling){
  int delta=player.foot().x+24-magnetX;
  magnetX+=delta<-3?-3:delta>3?3:delta;
  if(magnetHeight<10)++magnetHeight;
 }else if(tool==Throwing){
  magnetX+=5;
  if(magnetX>=192){magnetX=192;magnetHeight=0;tool=Free;FX(hitfx);}
 }
}
void fieldArt(int x,int y,int pose){
 int cx=x+8,cy=y+16;
 if(tool==Winding){
  put(cx-8,cy,16,4,groundContact,-300);
  put(cx-10,cy,20,32,pryWalk+640*(5*face+pose));
 }else if(swing){
  int frame=swing?(swing<5?0:swing<9?1:swing<14?2:3):0;
  int aim=face;
  put(cx-8,cy,16,4,groundContact,-300);
  if(aim==0)put(cx-16,cy+20,32,48,prySouth+1536*frame,-8);
  else if(aim==1)put(cx-16,cy,32,48,pryNorth+1536*frame);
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
  const u8* art=(carrying==1&&!cleared?carryArt:stepsArt)+560*(9*face+pose);
  if(dash.charge)art=windup+560*(face*2+(dash.charge==Dash::full));
  put(cx-10,cy,20,28,art);
 }
 if(dash.puff)put(dash.origin.x-6,dash.origin.y,12,8,dust+96*((12-dash.puff)/4),-100);
}
void chargeMeter(){
 if(mode!=FIELD||(!dash.charge&&tool!=Winding))return;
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
 put(magnetX,128-magnetHeight,16,18,boxB,magnetHeight);
 if(tool==Pulling){
  int gx=player.foot().x+21;
  for(int x=gx;x<magnetX;x+=3)pixel(x,111+((x+clockTime)%3),62);
 }
}
void toolPrompt(){
 if(mode!=FIELD)return;
 const char* hint=nullptr;
 if(tool==Pulling)hint=aligned()?"Move    @ Launch    Release ~ to drop":"~ Pulling";
 else if(pryZone()||tool==Winding)hint=loadTime>=12?"Release ~ next to the case":"Hold ~ to wind up";
 else if(magnetZone(pip))hint="Hold ~ to pull    Walk to carry";
 else if(room==Lab)hint=carrying?"{ Put down    @ Use":"~ Dash    { Hold    @ Use    ^ Help";
 if(hint){if(room!=Lab)panel(30,3,180,18);text(room==Lab?12:40,room==Lab?149:8,hint,8);}
}
