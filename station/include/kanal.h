#pragma once
// Route Kanal and the river. Scene-local events never advance while text,
// menus or the battle system own the controls.
bool inKanal(){return (room>=Rail&&room<=Highway)||room==LowTide;}
enum KanalAction{KFree,KCharge,KThrow,KFire,KTurn,KBoat,KThreat,KPick};
KanalAction eventK;
int eventTime,railTime,stepK,kanalIdle,carried,liveMouth,drumId;
int levelK[3],deckY[3],wheel;
Pt drums[3],outlet;
bool fed[3],shot[3],operating,connected;
int checkAmmo;
void kCue(KanalAction e){
 eventK=e;eventTime=0;motionFrame=false;pending=0;queuedDir=-1;dash.reset();
}
void kBegin(int a,int b){
 kCue(KFree);begin(a,b);
}
#include "spillway.h"
#include "river.h"
#include "chart.h"
#include "hazard.h"
#include "east.h"
#include "raven.h"
#include "highway.h"
#include "tide.h"
#include "late17.h"
int turnsK;
void startKanal(int from){
 turnsK=0;
 kCue(KFree);
 stepK=railTime=kanalIdle=wheel=0;
 carried=liveMouth=-1;operating=connected=false;
 drums[0]={3,6};drums[1]={7,4};drums[2]={9,8};
 for(int i=0;i<3;++i){fed[i]=shot[i]=false;levelK[i]=i==2;deckY[i]=96+8*(2-levelK[i]);}
 if(room==Rail){ammo=0;BED(rails);FX(whistle);}
 if(room==Refuge){
  if(got(RefugeCharge))stepK=1;
  if(from==Reach){place({13,6},3);kBegin(got(Live)?178:175,got(Live)?178:175);}
  else if(!got(Visited))kBegin(136,138);
 }
 if(room==Reach)freshReach(from);
 if(room==River)startRiver();
 if(room==Hazard)startHazard();
 if(room==Mesa)startEast();
 if(room==Raven)raven::start();
 if(room==Highway)coast::start();
 if(room==LowTide){if(late17::active())late17::load();else tide::start();}
 if(room==Drain)for(int i=0;i<3;i++){
  fed[i]=got(Mouth0<<i);shot[i]=got(Round0<<i);
  if(fed[i]&&!shot[i])drums[i]={-5,-5};
 }
 if(room==Drain)FX(splash);
 if(room==Hideout){kBegin(143,143);FX(radio);}
 if(room==Sluice)FX(splash);
 if(room==Dock){kBegin(149,149);FX(radio);}
}
void kanalReturn(){
 BED(air);kCue(KFree);
 if(room==Reach){reachReturn();return;}
 if(win){
  stepK=3;
  if(room==Rail){hasPistol=true;ammo=3;FX(acceptfx);}
 }else stepK=2;
}
const char* kanalHelp(){
 if(room==Reach)return reachHelp();
 if(room==River)return riverHelp();
 if(room==LowTide)return late17::active()?late17::help():tide::help();
 if(room==Highway)return coast::help();
 if(room==Raven)return raven::help();
 if(room==Mesa)return eastHelp();
 if(room==Hazard)return hazHelp();
 if(room==Rail)return "Wait for green, then cross the rails.\n@ Attack   { Brace before impact";
 if(room==Refuge)return "Talk to the Vortigaunt by the battery\nto recharge. The exit is on the right.";
 if(room==Drain)return "Face a drum. @ Lift   @ Toss right\n{ Put down. A live tongue stops you.\nFace it and press } to fire one round.";
 if(room==Hideout)return "Protect the safe house! You can use\nyour crowbar or spend pistol ammo.\nGo east when it's clear.";
 if(room==Sluice)return connected?"Use the raised bridge to go east.":"Face the red wheel. @ Operate\n{ Left   @ Centre   } Right    ~ Leave\nMatch the heights to the banks.";
 return "Talk to the woman on the dock.\nWalk to the boat. @ Board";
}
int mouth(Pt p){
 if(p.y<4||p.y>8||p.x<6||p.x>10||(p.x&1))return -1;
 int n=(p.x-6)/2;
 return fed[n]?-1:n;
}
int drumAt(Pt p){
 for(int i=0;i<3;i++)if(p==drums[i])return i;
 return -1;
}
bool kBlock(Pt p){
 if(room==Reach)return reachBlock(p);
 if(room==River)return bankBlock(p);
 if(room==Mesa)return eastBlock(p);
 if(room==Hazard)return hazBlock(p);
 if(p.x<1||p.x>13||p.y<4||p.y>8)return true;
 if(room==Rail)return (p.x>=7&&p.x<=9&&railTime<105)||(p==Pt{12,5})||(stepK<3&&p.x>=11);
 if(room==Refuge)return p==Pt{9,5}||p==Pt{5,5};
 if(room==Drain)return drumAt(p)>=0||mouth(p)>=0;
 if(room==Hideout)return p==Pt{5,5}||(p.x>=8&&stepK<3);
 if(room==Sluice)return p.x>=6&&p.x<=10&&(!connected||p.y!=6);
 return p.x>=10||p==Pt{7,5};
}
void kBattle(bool cop){
 kCue(KFree);openingDamage=0;fight(cop,!cop,!cop&&got(Live));
}
bool kAction(Pt p,int action,bool walking){
 if(room==Reach)return reachAction(p,action,walking);
 if(room==River)return bankAction(p,action,walking);
 if(room==Mesa)return eastAction(p,action,walking);
 if(room==Hazard)return hazAction(p,action,walking);
 bool a=action==1;
 if(room==Rail){
  if(p==Pt{12,5}&&a){kBegin(157,157);return true;}
  if(stepK==2&&p.x==11&&(walking||a)){kBattle(true);return true;}
 }else if(room==Refuge){
  if(a&&(p==Pt{9,5}||p==Pt{7,3})){kBegin(stepK?154:139,stepK?154:139);return true;}
  if(a&&p==Pt{5,5}){kBegin(159,160);return true;}
 }else if(room==Drain){
  if((a||walking)&&p==Pt{0,6}&&carried<0){enter(Reach);return true;}
  if(carried<0&&(a||action==3)&&drumAt(p)>=0){
   drumId=drumAt(p);kCue(KPick);FX(clickfx);return true;
  }
  if(carried>=0&&(a||action==3)){
   if(action==3){
    if(kBlock(p)){FX(failfx);return true;}
    drums[carried]=p;carried=-1;carrying=0;FX(tin);return true;
   }
   for(int i=0;i<3;i++)if(!fed[i]&&pip.x<6+2*i&&6+2*i-pip.x<=4){
    face=2;liveMouth=i;outlet={6+2*i,pip.y};kCue(KThrow);FX(wash);return true;
   }
   FX(failfx);return true;
  }
  if(mouth(p)>=0&&action==2){
   if(!ammo){kBegin(156,156);return true;}
   --ammo;liveMouth=mouth(p);face=2;kCue(KFire);FX(sidearm);return true;
  }
  if(a&&mouth(p)>=0){kBegin(142,142);return true;}
 }else if(room==Hideout){
  if(stepK==2&&p.x>=8&&(a||walking)){kBattle(false);return true;}
  if(a&&p==Pt{5,5}){kBegin(stepK>=3?155:158,stepK>=3?155:158);return true;}
 }else if(room==Sluice){
  if(a&&p==Pt{3,3}&&!connected){
   operating=true;kCue(KFree);if(!stepK){stepK=1;begin(148,148);}return true;
  }
 }else if(room==Dock){
  if(a&&p==Pt{7,5}){kBegin(stepK?152:150,stepK?152:151);return true;}
  if(a&&pip.x==9&&pip.y==6){
   face=2;if(!stepK)kBegin(150,151);else kBegin(153,153);
   return true;
  }
 }
 if(p==Pt{14,6}&&(a||walking)&&room!=Dock){
  if(carried>=0){carrying=0;carried=-1;}
  enter(room==Refuge?Reach:room+1);return true;
 }
 return false;
}
void advanceKanal(){
 if(idx==185){enter(Hazard);return;}
 if(room==Mesa){advanceEast();return;}
 if(room==Hazard){advanceHazard();return;}
 if(idx==133){stepK=1;kBattle(true);}
 else if(idx==135||idx==147)stepK=4;
 else if(idx==139)kCue(KCharge);
 else if(idx==145)kCue(KThreat);
 else if(idx==151)stepK=1;
 else if(idx==153){kCue(KBoat);FX(motor);}
}
// A shared piston moves the middle float with either outside valve.
// A fourth turn releases pressure, returning a piston to its low stop.
void operate(){
 if(keypad::b_pressed()||keypad::start_pressed()){operating=false;FX(closefx);return;}
 int n=keypad::l_pressed()?0:keypad::r_pressed()?2:keypad::a_pressed()?1:-1;
 if(n<0)return;
 if(n!=1)levelK[n]=(levelK[n]+1)&3;
 levelK[1]=(levelK[1]+1)&3;
 ++turnsK;kCue(KTurn);FX(rattle);
}
bool kanalTick(){
 if(room==LowTide)return late17::active()?late17::tick():tide::tick();
 if(room==Highway)return coast::tick();
 if(room==Raven)return raven::tick();
 if(readingChart())return true;
 if(room==Reach&&reachTick())return true;
 if(room==River&&riverTick())return true;
 if(room==Mesa)return eastTick();
 if(room==Hazard)return hazardTick();
 if(eventK!=KFree){
  int t=++eventTime;
  if(eventK==KCharge){
   if(t==10)FX(coil);
   if(t==30){hp=48;FX(ding);stepK=1;found|=RefugeCharge;keep();}
   if(t==50)kBegin(140,141);
  }else if(eventK==KPick){
   if(t==6){drums[drumId]={-5,-5};carried=drumId;carrying=4;FX(tin);}
   if(t==12)kCue(KFree);
  }else if(eventK==KThrow||eventK==KFire){
   if(eventK==KThrow&&t==15){carried=-1;carrying=0;FX(tin);}
   if(t==30)FX(crack);
   if(t==46){fed[liveMouth]=true;shot[liveMouth]=eventK==KFire;found|=Mouth0<<liveMouth;if(eventK==KFire)found|=Round0<<liveMouth;kCue(KFree);}
  }else if(eventK==KTurn){
   if(t%3==1)wheel=(wheel+1)&3;
   for(int j=0;j<3;++j)approach(deckY[j],96+8*(2-levelK[j]),2);
   if(t==13){
    kCue(KFree);FX(splash);
    if(levelK[0]==2&&levelK[1]==2&&levelK[2]==2){connected=true;operating=false;FX(ding);}
   }
  }else if(eventK==KBoat){
   if(t==20)FX(splash);
   if(t==44)FX(motor);
   if(t==102){enter(River);kBegin(got(LockOpen)?181:179,got(LockOpen)?181:179);FX(radio);}
  }else if(eventK==KThreat){
   if(t==1)FX(cutter);
   if(t==33){stepK=1;kBattle(false);}
  }
  return true;
 }
 if(room==Rail){
  if(railTime<105){++railTime;if(railTime==105)FX(ding);}
  if(!player.active()&&!stepK&&pip.x==10){face=2;kBegin(132,133);return true;}
  if(stepK==3){kBegin(134,135);return true;}
 }
 if(room==Hideout){
  if(!player.active()&&!stepK&&pip.x>=4){face=1;kBegin(144,145);return true;}
  if(stepK==3){kBegin(146,147);return true;}
 }
 if(operating){operate();return true;}
 if(player.active()||motionFrame)kanalIdle=0;else if(kanalIdle<500)++kanalIdle;
 return false;
}
void drawDrain(){
 auto foot=player.foot();
 for(int i=0;i<3;++i){
  int x=104+32*i;
  bool eating=eventK==KThrow&&i==liveMouth;
  bool dying=eventK==KFire&&i==liveMouth;
  int t=eventTime,jaw=0;
  int endY=143;
  if(eating){
   int tx=outlet.x*16+8,ty=outlet.y*16+16;
   int u=clampI(t,15);
   int v=clampI(t-15,16);
   int bx=foot.x+12+(tx-foot.x-12)*u/15;
   int by=ty-2-u*(15-u)/4-(ty-58)*v/16;
   if(t<15)put(bx-6,ty,12,4,smallContact,-200);
   if(t<32)put(bx-8,by,16,22,kkDrum,200);
   if(t>=15){endY=by-20;jaw=t<32?1:2;}
  }
  if(fed[i])jaw=shot[i]?4:2;
  if(dying){
   jaw=t<21?3:4;endY=143-clampI(t*6,100);
   if(t<6){
    glint(foot.x+11,foot.y-12,6-t,62);
    for(int j=0;j<16;j++)pixel(foot.x+11+(x-foot.x-11)*j/16,foot.y-12+(41-foot.y+12)*j/16,119);
   }
   for(int j=-3;j<4;++j){
    int y=35+t*(t-7-2*j)/7;
    if(y>=24&&y<143)rect(x+j*t/4,y,2,2,j%2?75:61);
   }
  }
  if(!fed[i]&&endY>43){
   for(int j=43;j<=endY;j++){
    int off=(int(sineLut[(j*3+clockTime*3+i*70)&255])-128)/103;
    pixel(x+off,j,77);pixel(x+off+1,j,98);
   }
   rect(x-1,endY,4,2,77);
  }
  draw(x-12,26,kkBarnacle+jaw*576,24,24);
  if(drums[i].x>=0){
   int bx=drums[i].x*16+8,by=drums[i].y*16+16;
   if(eventK==KPick&&drumId==i){
    const int hx[]={0,0,12,-12},hy[]={8,-10,0,0};
    bx+=(foot.x+hx[face]-bx)*t/6;
    by+=(foot.y+hy[face]-by)*t/6;
   }
   put(bx-8,by,16,22,kkDrum);
  }
 }
 for(int j=0;j<3;j++){
  int t=(clockTime+17*j)%61;
  if(t<22){int x=32+j*9;pixel(x,54+t*2,86);pixel(x,55+t*2,94);}
  else if(t<28)rect(32+j*9-(t-21),98,(t-21)*2,1,86);
 }
}
void kanalArt(){
 if(room==Reach){reachArt();return;}
 if(room==River){riverArt();return;}
 if(room==Mesa){eastArt();return;}
 if(room==Hazard){hazArt();return;}
 int t=eventTime;
 if(room==Rail){
  draw(98,47,kkSignal+192*(railTime>=105),12,16);
  if(railTime<105){
   for(int i=0;i<5;++i)put(112,railTime*4-96*i+220,48,96,kkTrain,240);
  }
  put(194,96,28,28,passenger(1,9));
  if(stepK<3)put(170,112,28,28,passenger(4,9));
 }else if(room==Refuge){
  put(74,96,28,28,passenger(0,14));
  put(136,96,32,32,kkVort+1024*(eventK==KCharge?2:mode==TALK&&idx==139?1:0));
  rect(118,34,4,1,clockTime%52<26?119:21);
  if(!stepK)redStar(152,60,clockTime);
 }else if(room==Drain)drawDrain();
 else if(room==Hideout){
  put(74,96,28,28,passenger(2,14));
  if(eventK==KThreat||stepK==2){
   int u=eventK==KThreat?clampI(t,29):29;
   int x=124+u/2+(sineLut[(u*9)&255]-127)/10;
   int y=39+u*2+(sineLut[(clockTime*7)&255]-127)/45;
   put(x-6,y+18,12,4,smallContact,-100);
   put(x-12,y,24,20,kkSaw+480*((clockTime/2)%3),100);
  }
  for(int j=0;j<3;++j){int u=(clockTime+j*8)%23;pixel(188+j*2-u/4,48-u,u<8?62:60);}
 }else if(room==Sluice){
  draw(48,40,kkValve+256*wheel,16,16);
  if(!operating&&!connected)redStar(56,36,clockTime);
  for(int i=0;i<5;i++){
   int j=i<2?0:i>2?2:1;
   int x=96+16*i,y=deckY[j];
   draw(x,y,kkFloat,16,20);
   if(!connected)rect(x+6,y+15,4,2,levelK[j]==2?21:124);
  }
  for(int i=0;i<6;i++)rect(105+(11*i+clockTime/3)%59,63+(i*7+clockTime/4)%6,4,1,i&1?20:86);
 }else if(room==Dock){
  put(106,96,28,28,passenger(1,14));
  int drift=eventK==KBoat?clampI(t-33,64):0;
  int x=156+drift*drift/28;
  int y=74+(sineLut[(clockTime*4)&255]-128)/120;
  put(x,y+56,64,56,kkBoat+3584*((clockTime/(drift?2:8))%3),11);
  if(eventK==KBoat){
   int u=clampI(t,20);
   int gx=152+(x+34-152)*u/20,gy=112+(y+37-112)*u/20-u*(20-u)/9;
   put(gx-10,gy-(u==20?7:0),20,u==20?21:28,hevSteps+560*(18+(u<20?1+(u/5)%4:0)),100);
   if(drift)for(int i=0;i<14;i++){
    int px=x-(i*5+t)%37,py=122-(i*3+t)%9;
    if(px<237)rect(px,py,3,1,i%3?86:119);
   }
  }
  if(!stepK)redStar(120,65,clockTime);else if(eventK!=KBoat)redStar(180,71,clockTime);
 }
}
bool kanalActor(int pose){
 if(room==Mesa)return eastActor(pose);
 if(room==Hazard)return hazActor(pose);
 if(room==River&&shore<0)return true;
 if(room==Dock&&eventK==KBoat)return true;
 if(room==Drain&&eventK!=KThrow&&carried>=0){
  Pt f=player.foot();
  int index=eventK==KPick?20+3*face+(eventTime-6)/2:5*face+pose;
  put(f.x-8,f.y,16,4,groundContact,-200);
  put(f.x-20,f.y+8,40,40,kkCarry+1600*index,-8);
  return true;
 }
 return false;
}
void kanalOverlay(){
 if(room==Reach){reachOverlay();return;}
 if(room==River){riverOverlay();return;}
 if(room==Mesa){eastOverlay();return;}
 if(room==Hazard){hazOverlay();return;}
 if(room==Refuge&&eventK==KCharge&&eventTime>=8&&eventTime<42){
  Pt p=player.foot();
  for(int i=0;i<36;++i){
   int x=142+(p.x-142)*i/36,y=85+(p.y-15-85)*i/36+(int(sineLut[(i*21+eventTime*16)&255])-128)/35;
   pixel(x,y,21);pixel(x,y+1,119);
  }
  glint(p.x,p.y-15,4+eventTime%3,21);
 }
 if(room==Sluice&&operating&&mode==FIELD){
  if(turnsK>=5&&eventK==KFree)
   tipK(levelK[0]!=2?"Turn { to the green marks":levelK[2]!=2?"Turn } to the green marks":"Now tap @ to line up the middle");
  panel(5,4,230,32,94);
  text(13,10,"Match bank height",8);text(13,22,"~ Leave",21);
  for(int i=0;i<3;i++){
   int x=124+36*i;
   text(x-10,16,i==0?"{":i==2?"}":"@");
   for(int j=0;j<4;j++)rect(x+7,26-j*6,13,4,j==levelK[i]?(j==2?21:62):83);
   rect(x+4,15,3,2,21);rect(x+20,15,3,2,21);
  }
  return;
 }
 if(mode!=FIELD||eventK!=KFree)return;
 if(room==Rail&&clockTime<74){
  panel(7,5,125,25,62);text(16,13,"03  /  ROUTE KANAL",62);
 }
 Pt p=move(pip,face);
 const char* tip=nullptr;
 if(room==Rail&&pip.x==6&&railTime<105)tip="Wait for green";
 if(room==Refuge&&p==Pt{9,5}&&!stepK)tip="@ Recharge";
 if(room==Drain){
  if(carried>=0)tip="@ Send right    { Set down";
  else if(drumAt(p)>=0)tip="@ Lift drum";
  else if(mouth(p)>=0)tip=ammo?"} Shoot    or use a drum":"Try a drum";
 }
 if(room==Sluice&&pip==Pt{3,4}&&!connected)tip="@ Turn wheel";
 if(room==Dock){
  if(p==Pt{7,5})tip="@ Talk";
  if(pip==Pt{9,6})tip=stepK?"@ Board":"@ Call over";
 }
 if(kanalIdle>7&&kanalIdle<102&&tip){
  int w=field_tips::width(tip);
  panel((240-w)/2,135,w,20,92);text((240-w)/2+6,141,tip,8);
 }
 if(room!=Dock&&(room!=Rail||stepK==4)&&(room!=Hideout||stepK==4)&&(room!=Sluice||connected)&&pip.x>=10){
  text(225,96,">",40,2);text(226,95,">",13,2);
 }
}
