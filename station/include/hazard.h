#pragma once
#include "hazard_layout.h"
// A bank is a place you can walk around. Tying up keeps the same boat
// and checkpoint inventory through dialogue, fights and shore excursions.
enum class Sequence {Rest,Lift,Pitch,Fit,Charge,Gate,Jump,Finale};
Sequence seq;
int ht,hour,flashAt,aimX,aimY,damageTime,rippleX,rippleY,smoke,whirl;
void cue10(Sequence e){
 seq=e;ht=0;kCue(KFree);
}
void berth10(int id){
 auto p=locks::pier(id);boat={p.x*4,p.y*4,0,0,2};
 shore=id;anchored=false;carried=-1;carrying=0;
 drums[0]={5,6};drums[1]={9,6};
 place({7,8},1);cue10(Sequence::Rest);
}
void launch10(){
 shore=-1;place({boat.x()/16,boat.y()/16},2);
 landingTime=120;lastLanding=locks::nearby(boat.x(),boat.y());
 brief=0;FX(motor);motorTime=32;
}
void startHazard(){
 namespace L=locks;
 hunterFight=false;
 ht=hour=brief=burst=bump=foam=flashAt=damageTime=smoke=motorTime=whirl=0;
 berth10(got(L::Fallen)?L::Dam:got(L::Mounted)?L::Garage:got(L::Breach)?L::Post:
         got(L::Officer)?L::Post:got(L::Port)||got(L::Starboard)?L::Float:L::Barn);
 BED(downstream);
}
int hDrum(Pt p){
 if(shore==locks::Float)for(int j=0;j<2;j++)
  if(carried!=j&&!got(1<<j)&&p==drums[j])return j;
 return -1;
}
bool hazBlock(Pt p){
 namespace L=locks;
 return shore<0||p.x<1||p.x>13||p.y<4||p.y>8||
  (p.y==6&&(p.x==3||p.x==4))||(p.y==7&&(p.x==10||p.x==11))||
  (shore==L::Post&&!got(L::Officer)&&p==Pt{7,5})||
  (shore==L::Garage&&(p==Pt{9,5}||p==Pt{5,5}))||
  (shore==L::Nest&&p==Pt{11,5})||(shore==L::Barn&&p==Pt{5,5})||
  (shore==L::Hulk&&p==Pt{2,5})||hDrum(p)>=0;
}
void say10(int id){kBegin(id,id);}
bool hazAction(Pt p,int action,bool walking){
 namespace L=locks;
 if(pip==Pt{7,8}&&(action==1||(walking&&face==0))&&carried<0){
  launch10();return true;
 }
 if(shore==L::Post&&!got(L::Officer)&&p==Pt{7,5}&&(walking||action==1)){
  say10(199);return true;
 }
 if(action!=1&&action!=2&&action!=3)return false;
 if(shore==L::Float){
  if(carried>=0){
   if(action==1&&pip.y<=5&&distanceI(pip.x-7)<=1){
    face=1;cue10(Sequence::Pitch);FX(wash);return true;
   }
   if(action==3&&!hazBlock(p)&&p!=Pt{7,8}&&p.y>4&&p.x>1&&p.x<13){
    drums[carried]=p;carried=-1;carrying=0;FX(tin);
   }else FX(clickfx);
   return true;
  }
  if(hDrum(p)>=0){drumId=hDrum(p);cue10(Sequence::Lift);FX(clickfx);return true;}
 }
 if(shore==L::Barn&&p==Pt{5,5}){
  if(got(L::Stash))say10(216);else{reward(L::Stash,3,48);kBegin(194,195);}
  return true;
 }
 if(shore==L::Garage&&(p==Pt{9,5}||p==Pt{5,5}||p==Pt{7,3})){
  if(!got(L::Mounted))kBegin(205,206);
  else{hp=48;keep();say10(217);}
  return true;
 }
 if(shore==L::Nest&&p==Pt{11,5}){
  if(got(L::Coil))say10(216);else{reward(L::Coil,2,12);say10(204);}return true;
 }
 if(shore==L::Hulk&&p==Pt{2,5}){
  if(got(L::Plating))say10(216);else{reward(L::Plating,0,24);say10(210);}return true;
 }
 if(p==Pt{7,3}){
  if(shore==L::Barn)say10(got(L::Log)?196:193);
  if(shore==L::Float)say10(got(L::Raised)?218:193);
  if(shore==L::Post){
   if(!got(L::Officer))say10(199);
   else if(got(L::Breach))say10(219);
   else if(action==2){cue10(Sequence::Charge);if(ammo>0)--ammo;FX(sidearm);}
   else kBegin(200,201);
  }
  if(shore==L::Nest)say10(got(L::Mounted)?220:203);
  if(shore==L::Hulk)say10(209);
  if(shore==L::Dam){
   if(!got(L::Sluice)){cue10(Sequence::Gate);FX(gate);}else say10(214);
  }
  return true;
 }
 if(shore==L::Hulk&&(p==Pt{4,3}||p==Pt{5,3}))say10(221);
 else if(hazBlock(p))say10(shore==L::Post?219:shore==L::Garage?220:shore==L::Float?193:shore==L::Hulk?209:190);
 return true;
}
void advanceHazard(){
 namespace L=locks;
 if(idx==193){found|=L::Log;keep();}
 if(idx==199){openingDamage=0;fight(true);}
 if(idx==206){cue10(Sequence::Fit);FX(rattle);}
 if(idx==211){if(hp<41)hp=41;keep();beginHunter(got(L::Coil),got(L::Plating));}
 if(idx==215){mode=ENDING;music::stop();FX(ding);}
}
void hazardReturn(){
 BED(downstream);kCue(KFree);
 if(!win)return;
 if(hunterFight){
  hunterFight=false;found|=locks::Fallen;keep();
  cue10(Sequence::Finale);
 }else{reward(locks::Officer,1,10);cue10(Sequence::Rest);}
}
void mist10(int x,int y){smoke=22;rippleX=x;rippleY=y;FX(crack);}
bool stage10(){
 namespace L=locks;
 int t=++ht;
 switch(seq){
 case Sequence::Lift:
  if(t==5){carried=drumId;carrying=4;FX(tin);}
  if(t==11)cue10(Sequence::Rest);
  break;
 case Sequence::Pitch:
  if(t==17)FX(splash);
  if(t==27){
   found|=1<<carried;carried=-1;carrying=0;keep();
   cue10(Sequence::Rest);say10(got(L::Raised)?198:197);
  }break;
 case Sequence::Fit:
  if(t==16||t==31)FX(coil);
  if(t==49)FX(ding);
  if(t==59){reward(L::Mounted,0,48);cue10(Sequence::Rest);kBegin(207,208);}break;
 case Sequence::Charge:
  if(t==16){FX(crack);found|=L::Breach;keep();}
  if(t==41){cue10(Sequence::Rest);say10(202);}break;
 case Sequence::Gate:
  if(t==17)FX(rattle);
  if(t==42){reward(L::Sluice,0,0);cue10(Sequence::Rest);kBegin(213,214);}break;
 case Sequence::Jump:
  boat.u+=boat.look==2?16:-16;
  if(t==27){cue10(Sequence::Rest);FX(splash);burst=13;}break;
 case Sequence::Finale:
  if(t==22){cue10(Sequence::Rest);say10(212);}break;
 default:break;
 }
 return true;
}
void minefield10(){
 namespace L=locks;
 using waterway::mag;
 int x=boat.x(),y=boat.y();
 int nearest=-1,best=156;
 for(int j=0;j<6;++j){
  auto m=L::mines[j];if(got(L::Mine<<j))continue;
  int a=mag(m.x-x),d=mag(m.y-y);
  if(a<=18&&d<=15){
   found|=L::Mine<<j;mist10(m.x,m.y);
   if(hp>6)hp-=5;
   boat.stop();damageTime=32;keep();continue;
  }
  if(a<112&&d<70&&a+d<best){nearest=j;best=a+d;}
 }
 if(keypad::r_held()&&!flashAt){
  flashAt=8;FX(sidearm);
  if(nearest>=0){
   auto m=L::mines[nearest];aimX=m.x;aimY=m.y;
   found|=L::Mine<<nearest;mist10(m.x,m.y);keep();
  }else{
   aimX=x+(boat.look==2?112:boat.look==3?-112:0);
   aimY=y+(boat.look==0?92:boat.look==1?-92:0);
  }
 }
}
bool hazardTick(){
 namespace L=locks;
 ++hour;
 if(seq!=Sequence::Rest)return stage10();
 if(shore>=0){
  if(player.active()||motionFrame)kanalIdle=0;else if(kanalIdle<500)++kanalIdle;
  return false;
 }
 if(keypad::start_pressed()){boat.stop();mode=MENU;return true;}
 int dock=L::nearby(boat.x(),boat.y());
 if(dock!=lastLanding){lastLanding=dock;landingTime=0;}
 if(landingTime<500)++landingTime;
 if(keypad::b_pressed()){
  if(dock>=0){berth10(dock);FX(splash);flashAt=smoke=0;return true;}
  boat.stop();anchored=!anchored;anchorAge=0;FX(splash);return true;
 }
 int a=int(keypad::right_held())-int(keypad::left_held());
 int b=int(keypad::down_held())-int(keypad::up_held());
 if(anchored){
  if(keypad::a_pressed()||((a||b)&&anchorAge>10))anchored=false;
  if(anchorAge<60)++anchorAge;
 }
 if(!anchored)boat.glide(a,b,keypad::a_held(),[](int x,int y){return locks::clear(x,y,found);});
 int x=boat.x(),y=boat.y();
 if(brief<500)++brief;
 if(boat.speed())++foam;
 if(motorTime)--motorTime;
 if(!motorTime&&boat.speed()>8){
  bn::sound_items::prop.play(bn::fixed(0.35),boat.speed()>15?bn::fixed(1.16):bn::fixed(1),0);motorTime=12;
 }
 if(burst)--burst;
 if(flashAt)--flashAt;
 if(smoke)--smoke;
 if(damageTime)--damageTime;
 if(x>=578&&x<=654&&got(L::Raised)){
  boat.look=boat.dx>=0?2:3;
  boat.stop();cue10(Sequence::Jump);FX(wash);return true;
 }
 if(x>1120&&x<2290&&!got(L::Fallen)){
  ++whirl;
  if(whirl%145==12)FX(rotor);
  if(whirl%145==65&&!got(L::Mounted)){aimX=x;aimY=y;}
  if(whirl%145==100&&!got(L::Mounted)){
   FX(splash);if(distanceI(aimX-x)<28&&distanceI(aimY-y)<20){boat.stop();damageTime=20;}
  }
 }
 if(got(L::Mounted))minefield10();
 if(x>=1895&&!got(L::Mounted)&&!got(L::Warning)){
  boat.stop();found|=L::Warning;say10(222);return true;
 }
 if(x>=2250&&!got(L::Fallen)){
  boat.stop();whirl=0;say10(211);FX(radio);return true;
 }
 if(x>=2620&&got(L::Sluice)){boat.stop();say10(215);FX(radio);}
 return true;
}
void hazBase(){
 if(shore>=0){
  const u8* bank[]={kkLoft10,kkPontoon10,kkDepot10,kkLookout10,kkShop10,kkWreck10,kkPower10};
  backdrop(bank[shore]);return;
 }
 camX=clampI(boat.x()-120,locks::width-240)&~1;
 camY=clampI(boat.y()-80,locks::height-160);landscape(kkEstuary,locks::width);
}
bool hazActor(int pose){
 if(shore<0)return true;
 if(carried<0||seq==Sequence::Pitch)return false;
 Pt f=player.foot();
 int index=seq==Sequence::Lift?20+face*3+(ht-5)/2:5*face+pose;
 footShade(f.x,f.y);
 put(f.x-20,f.y+8,40,40,kkCarry+1600*index,-8);
 return true;
}
void interior10(){
 namespace L=locks;
 int t=clockTime;
 if(shore==L::Barn){
  cache({5,5},L::Stash);
  for(int i=0;i<11;i++){
   int y=(t/3+i*27)%69;pixel(33+i*13+y/2,y+45,(t/16+i)%3?70:94);
  }
  if(!got(L::Log))redStar(119,27,t);
 }else if(shore==L::Float){
  for(int j=0;j<2;j++){
   if(got(1<<j))put(102+20*j,47+(t/15+j)%2,16,22,kkDrum);
   else if(carried!=j){
    int x=drums[j].x*16+8,y=drums[j].y*16+16;
    footShade(x,y);put(x-8,y,16,22,kkDrum);
   }
  }
  if(seq==Sequence::Pitch){
   int k=clampI(ht,17),x=pip.x*16+8,y=pip.y*16-2;
   put(x-8+(110+20*carried-x)*k/17,y+(47-y)*k/17-k*(17-k)/4,16,22,kkDrum,60);
  }
  if(carried>=0)redStar(120,18,t);
 }else if(shore==L::Post){
  if(!got(L::Breach)){
   int fall=seq==Sequence::Charge?ht*ht/12:0;
   rect(132,0,1,15+fall,40);rect(132,1,1,2,116);
   put(125,30+fall,16,20,kkRedDrum);
   if(got(L::Officer)&&seq==Sequence::Rest)redStar(145,20,t);
  }
  if(!got(L::Officer))put(106,96,28,28,warden+784*(t%163<5?2:0));
  if(got(L::Breach)){rect(111,37,18,16,48);rect(113,37,14,10,80);rect(183,39,4,3,21);}
  if(seq==Sequence::Charge&&ht>=13&&ht<37)put(113,56,32,32,kkBlasts+1024*((ht-13)/4),180);
 }else if(shore==L::Nest){
  cache({11,5},L::Coil);if(!got(L::Mounted))redStar(120,22,t);
 }else if(shore==L::Garage){
  if(got(L::Mounted)||(seq==Sequence::Fit&&ht>45))draw(100,25,kkEmptyStand,46,28);
  put(74,96,28,28,passenger(1,t%201<60?4:14));
  put(136,96,32,32,kkVort+1024*(seq==Sequence::Fit?2:mode==TALK?1:0));
  if(seq==Sequence::Fit){
   int k=ht;
   if(k>45)for(int j=0;j<6;j++){pixel(109+j*6,62-k+j*2,119);pixel(108+j*6,63-k+j*2,85);}
   for(int i=0;i<27;i++){
    int x=146-i,y=74-i+(sineLut[(13*i+17*k)&255]-128)/35;
    pixel(x,y,85);pixel(x+1,y,119);
   }
   glint(115,37,4+k%6,86);
  }else if(!got(L::Mounted))redStar(119,18,t);
 }else if(shore==L::Hulk){
  cache({2,5},L::Plating);
  if(t%100<30){
   int k=t%100;
   pixel(87+k/7,19-k/2,94);pixel(88+k/7,18-k/2,94);
   if(k<21)text(92,15-k/2,"z",94);
  }
  if(t%123>115){rect(69,24,2,2,112);rect(64,24,2,2,112);}
 }
 else if(shore==L::Dam){
  if(got(L::Sluice)||ht>20){rect(113,32,14,2,21);rect(115,32,7,1,86);}
  else redStar(120,20,t);
 }
}
#include "hazard_field.h"
