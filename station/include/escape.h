#pragma once
// The district uses the station's motion, occupancy and actor queue.
// Scene time is in field ticks. Help pauses cues, danger and scripted movement.
#include "escape_layout.h"
using namespace escape;
void begin(int,int);
void enter(int);
People locals;
bool tvOff,warned,struck;
int raid,guide,ride,bruise,rescueRow;
void startEscape(){
 tvOff=warned=struck=false;
 raid=guide=ride=bruise=0;rescueRow=6;
 if(populated(room))locals.reset(route(room),pip);
 if(room==Yard){begin(63,63);FX(radio);}
 if(room==Apartment){begin(68,68);FX(pounding);}
 if(room==Roof){begin(72,72);FX(radio);}
 if(room==Lift){face=2;begin(30,30);FX(gate);}
}
void residentAction(Pt p){
 int person=locals.owner(p)-2;
 if(person>=0){
  contact=person;
  if(room==Yard){
   if(person==0)begin(64,65);else begin(67,67);
  }else begin(person?70:69,person?70:69);
  return;
 }
 if(room==Yard){
  if(p==Pt{4,4}||p==Pt{3,5}){begin(66,66);FX(pounding);}
  else if(p.x>=6&&p.x<=8&&p.y<=5)begin(79,79);
  else begin(67,67);
 }else if(p.y==4&&(p.x==4||p.x==5)){
  tvOff=!tvOff;FX(clickfx);
  if(tvOff){begin(77,78);FX(kettle);}else begin(69,69);
 }else if(p.y==3&&(p.x==9||p.x==10))begin(76,76);
 else begin(70,70);
}
bool districtAction(Pt p,bool use,bool moving){
 if(!moving&&!use)return false;
 if(room==Yard&&p==Pt{11,3}){enter(Apartment);return true;}
 if(room==Apartment&&p.y==3&&p.x>=12){enter(Roof);return true;}
 if(room==Roof&&p.x==13&&face==1&&p.y<=4){enter(Loft);FX(hitfx);return true;}
 if(room==Loft&&revealed){
  if(p==Pt{9,4}){if(use)begin(31,31);return true;}
  if((p.x==10||p.x==11)&&face==1&&p.y<=4){enter(Lift);return true;}
 }
 if(use){
  if(populated(room))residentAction(p);
  else if(room==Loft&&revealed)begin(31,31);
  else mode=MENU;
  return true;
 }
 return false;
}
// At the ambush, stop on a whole tile. Officers enter along two free lanes.
// Advance the rescue in real steps while input is locked, then give control back.
int guideRise(){return (rescueRow-4)*8;}
int gateStart(){return 24+guideRise();}
int gateEnd(){return gateStart()+26;}
bool directed(){
 if(room!=Loft)return false;
 if(!revealed&&pip.x>=7&&!player.active()){
  motionFrame=false;face=2;pending=0;queuedDir=-1;
  if(++raid==1){rescueRow=pip.y;FX(radio);}
  if(raid==8||raid==15)FX(stepfx);
  if(raid==24)begin(33,33);
  return true;
 }
 if(guide&&guide<gateEnd()){
  ++guide;
  if(guide==gateStart())FX(gate);
  if(guide==gateEnd())FX(ding);
  return true;
 }
 return false;
}
void districtTime(){
 if(room==Lift&&mode==TALK){
  if(ride<182&&++ride==159)FX(ding);
  return;
 }
 if(mode!=FIELD)return;
 if(populated(room))locals.update(route(room));
 if(room==Yard&&(clockTime==14||clockTime==246))FX(pounding);
 if(room==Apartment&&!warned&&pip.x>=8&&!player.active()){
  warned=true;motionFrame=false;pending=0;queuedDir=-1;begin(70,71);FX(pounding);
 }
 if(room==Roof){
  int phase=clockTime%period;
  if(phase==1){struck=false;FX(rotor);}
  if(phase==48)FX(radio);
  if(phase==80)FX(rattle);
  if(bruise)--bruise;
  auto foot=player.foot();
  if(!struck&&exposed(phase,foot.x,foot.y)){
   struck=true;bruise=26;FX(hitfx);hp=hp>6?hp-6:0;
   if(!hp)mode=DOWN;
  }
 }
}
void roofSweep(){
 int t=clockTime%period;
 int pos=t*2-64;
 put(pos,36+(sineLut[(t*2)&255]-128)/32,64,32,gunship+2048*((t/2)&1),-300);
 // A moving, broken shadow crosses the shingles before the burst. It never
 // covers a character or the far skyline. The bridge warning works in silence.
 if(t>=38&&t<108){
  for(int k=0;k<13;++k){
   int x=pos+8+k*4,y=105+(k%3);
   if(x>=0&&x<236&&(x<109||x>141))rect(x,y,4,2,73);
  }
  if(t>=48){
   int c=t<80?62:124;
   for(int x:{112,139}){
    rect(x,110,5,1,c);rect(x,129,5,1,c);
    rect(x==112?x:x+4,111,1,3,c);rect(x==112?x:x+4,126,1,3,c);
   }
   if(t>=80){
    int impactX=113+((t-80)*11)%28;
    int start=pos+48;
    for(int i=0;i<12;++i){
     int y=106+i;
     pixel(start+(impactX-start)*(y-28)/90,y,63);
    }
    rect(impactX-2,119,4,1,62);pixel(impactX,117,63);pixel(impactX+3,116,61);
   }
  }
 }
}
void showResidents(){
 if(room==Yard){
  int t=clockTime%232;
  put(58,80,28,28,passenger(4,t<17?19:t<31?18:19));
  put(42,96,28,28,passenger(4,t<45?14:t<110?4:9));
 }else{
  if(tvOff){rect(69,44,17,12,48);rect(70,44,12,1,49);pixel(91,57,40);}
  else if(clockTime%45<3)rect(70,45+clockTime%9,15,1,84);
 }
 for(int i=0;i<2;++i){
  auto& w=locals.walkers[i];auto foot=w.leg.foot();int pose=w.pose();
  if(mode==TALK&&contact==i){constexpr int rest[]={14,19,4,9};pose=rest[face^1];}
  put(foot.x-14,foot.y,28,28,passenger(route(room).jobs[i].kind,pose));
 }
}
void showRescue(){
 int y=16*rescueRow+16;
 if(!revealed){
  if(!raid)return;
  for(int i=0;i<2;++i){
   int x=136+16*i+(24-raid)*4;
   int depth=i?(pip.y==8?-16:16):0;
   put(x-14,y+depth,28,28,passenger(4,raid==24?9:5+((raid/3)&3)));
  }
  return;
 }
 int rise=guideRise(),a=guide;
 int u=136,v=y,pose=9;
 if(a){
  if(a<16){u+=a*2;pose=(a/3)&3;}
  else if(a<16+rise){u=168;v-=2*(a-16);pose=15+((a/3)&3);}
  else if(a<24+rise){v=80;u=168-(a-16-rise)*2;pose=5+((a/3)&3);}
  else{u=152;v=80;pose=a<gateEnd()?19:14;}
 }
 int all=clampI(2*(a-gateStart()),52);
 if(all){
  draw(143,12,freightOpen,52,52);
  for(int j=0;j<52-all;++j)draw(143,12+j,warehouse+(12+all+j)*240+143,52,1);
  rect(132,44,2,3,86);
 }
 put(u-14,v,28,28,rescueWalk+784*pose);
}
void showLift(){
 int dist=clampI(ride-18,128);
 draw(72,18,liftShaft+96*dist,96,60);draw(72,18,liftGate,96,60);
 put(122,112,28,28,rescueWalk+784*(ride<38?19:9));
}
void roofHUD(){
 int t=clockTime%period;
 panel(3,138,234,20,bruise?124:92);
 text(10,144,"HP");num(27,144,hp,bruise?125:8);
 text(49,144,bruise?"Hit!   -6 HP":t>=80&&t<108?"Under fire!":t>=48&&t<80?"Take cover!":"~ Run across the boards",t>=48&&t<108?62:8);
 for(int i=0;i<12;++i)rect(182+i*4,146,3,3,i==t/16?63:i>=5&&i<7?124:52);
}
const char* districtHelp(){
 if(room==Yard)return "The police are at the brown door.\nGo up through the blue door on\nthe right. Talk to neighbours with @.";
 if(room==Apartment)return "Cross the rug and go through the gap.\nTake the stairs at the far right.\nThe lift is stuck.";
 if(room==Roof)return "Cross the planks at the lower edge.\nAvoid the red part of the patrol.\nClimb in the window on the right.";
 return revealed?"Follow Alyx into the open lift.":"Find a way to the freight elevator.";
}
