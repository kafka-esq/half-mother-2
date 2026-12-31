#pragma once
#include "workshop.h"
// Marks attach to the object silhouette. Keep the centre free for the
// moving prop. A cool pair of jaws means available, amber means selected.
namespace workshop {
void pickupMark(int x,int y,int radius,int lock=0){
 x-=camX;y-=camY;
 if(x<0||x>=240||y<4||y>155)return;
 int ink=lock?62:37;
 int arm=lock?4:2;
 int gap=radius+(lock?clampI(4-lock,3):1);
 for(int dir:{-1,1}){
  int a=x+dir*gap;
  for(int i=-arm;i<=arm;i++){
   int n=distanceI(i);
   int u=a+dir*(n>1?1:0);
   pixel(u-dir,y+i,40);
   pixel(u+dir,y+i,40);
   pixel(u,y+i,ink);
  }
  pixel(a,y,119);
  if(lock)for(int k:{-1,1})rect(a+(dir<0?-1:-2),y+arm*k,4,1,ink);
 }
}
}
// The existing checkpoint word belongs to this chapter once the skiff
// reaches the east bank. Save only settled milestones, never flight state.
namespace east {
enum Progress {Clean=1,Home=2,Warning=4,Equipped=8,Broken=16,Steps=32,Fetch=64,
               Attack=128,Collapse=256,Safe=512,Tunnel=1024,Photo=2048,News=4096};
enum Site {Lock,Bench,Hall,Scrap,Siege,Way};
enum Act {FreePlay,Spray,Meet,Lead,Receive,Shatter,Stack,Over,Arrival,Show,
          Scoop,Pitch,Retrieve,Delight,Alarm,Retreat,Fall,Open,Climb};
Site site;
Act act;
int time,idle,flame,dogX,dogY,dogKey,alyxX,alyxY,returns,moveA,pan,spinCue;
bool caught,freeBall,back,missed,runningRight;
workshop::Magnet gun;
void set(Act next){
 time=idle=0;act=next;kCue(KFree);
}
void flag(int bit){found|=bit;keep();}
void say(int id){kBegin(id,id);}
void arrive(Site loc,Pt tile,int facing){
 site=loc;place(tile,facing);set(FreePlay);
 flame=moveA=spinCue=returns=0;pan=clampI(tile.x*16-112,240);back=caught=freeBall=missed=runningRight=false;
 dogX=491;dogY=114;dogKey=0;alyxX=166;alyxY=91;
 gun.reset(88,112);
 if(site==Bench){alyxX=got(Home)?193:225;alyxY=96;}
 if(site==Hall){alyxX=got(Warning)?195:119;alyxY=96;}
 if(site==Scrap){
  BED(fetch);
  alyxX=got(Steps)?286:122;alyxY=got(Steps)?85:90;
  if(got(Broken))gun.reset(117,112);
  if(got(Fetch)){dogX=387;gun.reset(361,114);dogKey=18;freeBall=true;}
  if(got(Attack)){BED(pursuit);dogX=337;dogY=91;alyxX=286;alyxY=91;freeBall=false;}
 }
 if(site==Siege){
  BED(pursuit);alyxX=26;alyxY=99;dogX=174;dogY=98;dogKey=got(Safe)?24:18;
  if(got(Safe))gun.reset(196,138);else gun.reset(120,81);
 }
 if(site==Way){BED(air);FX(seal);}
}
void resume(){
 if(got(Tunnel))arrive(Way,{7,8},1);
 else if(got(Collapse))arrive(Siege,{7,7},1);
 else if(got(Attack))arrive(Scrap,{17,6},3);
 else if(got(Fetch)){arrive(Scrap,{17,6},2);freeBall=false;set(Scoop);}
 else if(got(Equipped))arrive(Scrap,got(Steps)?Pt{13,6}:Pt{3,6},2);
 else if(got(Warning))arrive(Hall,{6,6},2);
 else if(got(Home))arrive(Bench,{5,6},2);
 else arrive(Lock,{1,6},2);
}
bool equipped(){return got(Equipped)&&(site==Scrap||site==Siege||site==Way);}
bool fetching(){return site==Scrap&&got(Fetch)&&!got(Attack);}
bool obstacleLive(){return site==Siege&&!got(Safe);}
bool canPull(){return (site==Scrap&&!got(Steps))||(fetching()&&freeBall)||obstacleLive();}
bool canAim(int reach){
 if(!canPull())return false;
 if(fetching()||obstacleLive())return true;
 auto& b=gun.body;
 return workshop::inReach(player.foot(),face,{b.left(),b.foot()},reach);
}
void borders(int& xmin,int& xmax){
 xmin=site==Siege?101:got(Steps)?227:23;
 xmax=site==Siege?213:got(Steps)?454:165;
}
void moveAlyx(int x,int y,int speed){
 int dx=x-alyxX,dy=y-alyxY;
 moveA=0;
 if(dx){moveA=dx>0?12:6;approach(alyxX,x,speed);}
 if(dy)approach(alyxY,y,speed);
}
void catchLoad(){
 if(fetching()&&!gun.body.asleep&&!gun.body.impacts&&gun.body.elevation()>5)caught=true;
 gun.take();FX(siphon);idle=0;
}
workshop::Arc aimedArc(){
 auto d=field::direction[face];
 int x=gun.body.left(),y=gun.body.foot();
 if(fetching()){
  int u=x+gun.aim.reach(22,114)*d.x,v=y+gun.aim.reach(14,64)*d.y;
  // Help line up a return only once the ball can reach the paw.
  if(face==2&&distanceI(dogY-y)<30&&dogX>x+26&&u>=dogX-26){
   u=dogX-26;v=dogY;
  }
  return {workshop::bound(u,227,414),workshop::bound(v,78,143),14};
 }
 // The loose-crate shove is still a single press. It teaches the gun
 // before the player has ever tethered a load.
 int range=gun.aim.active()?gun.aim.reach(16,126):126;
 return {x+range*d.x,y+range*d.y,12};
}
Pt aimPoint;
Pt impactPoint(){
 int lo,hi;borders(lo,hi);
 if(fetching())hi=414;
 return gun.firstContact(aimedArc(),lo,hi,fetching(),[](int,int){return false;});
}
void send(bool soft){
 auto& b=gun.body;
 int x=b.left(),y=b.foot();
 missed=true; // The trigger must re-arm after a release.
 if(obstacleLive()){
  if(!gun.held&&!gun.pulling){FX(tickfx);return;}
  int side=face==3?101:192;
  gun.release(side,136,0,soft?12:9);set(Open);flame=soft?0:7;
 }else if(soft&&!fetching()&&got(Broken)&&distanceI(x-152)<=26&&distanceI(y-112)<=18){
  gun.release(152,112,19,9);set(Stack);
 }else if(soft){
  gun.release(x,y,0,5);flame=0;
 }else{
  gun.launch(aimedArc());flame=7;
  if(fetching())set(Retrieve);
 }
 FX(clickfx);if(!soft)FX(eject);
}
void dogCarry(){
 // Paw and ball anchors measured on each frame. The ball is a free body
 // until contact, and becomes one again on the release key.
 static constexpr Pt hooks[]={{6,46},{6,46},{6,46},{11,38},{19,23},{28,13},{8,21}};
 Pt h=hooks[dogKey-10];
 gun.body.place(dogX-32+h.x,dogY,54-h.y);
}
void playFetch(){
 dogKey=18;freeBall=false;set(Scoop);
}
void boundDog(int x,int y,int speed){
 if(x==dogX&&y==dogY){dogKey=0;return;}
 runningRight=x>dogX;
 approach(dogX,x,speed);approach(dogY,y,2);
 dogKey=4+(time/4)%6;
 if(time%12==4)FX(pounding);
}
bool action(Pt p,int key,bool walking){
 bool use=key==1;
 if(site==Lock){
  if(got(Clean)&&p==Pt{14,6}&&(walking||use)){arrive(Bench,{1,6},2);return true;}
  if(use){say(got(Clean)?271:267);return true;}
 }else if(site==Bench){
  if(got(Home)&&p==Pt{14,6}&&(walking||use)){arrive(Hall,{1,6},2);return true;}
  if(use&&p.y<=4&&distanceI(p.x-3)<=1){flag(Photo);kBegin(236,237);return true;}
  if(use&&p.y<=4&&distanceI(p.x-11)<=1){flag(News);kBegin(238,239);return true;}
  if(use){say(p.x<=4?241:p.x>=10?235:240);return true;}
 }else if(site==Hall){
  if(p==Pt{14,6}&&(walking||use)&&got(Warning)){arrive(Scrap,{3,6},2);say(245);return true;}
  if(p==Pt{0,6}&&(walking||use)){arrive(Bench,{13,6},3);return true;}
  if(use){if(p.x==7&&p.y<=4)kBegin(242,243);else if(!got(Warning))say(268);else say(p.x<5?268:244);return true;}
 }else if(site==Way){
  if((walking||use)&&p.y<=3&&distanceI(p.x-7)<=1){place({7,4},1);say(265);return true;}
  if(use){say(270);return true;}
 }else{
  if(site==Scrap&&got(Attack)&&p==Pt{0,6}&&(walking||use)){
   arrive(Siege,{7,7},1);set(Fall);FX(pounding);return true;
  }
  if(site==Siege&&got(Safe)&&p.y<=3&&distanceI(p.x-7)<=1&&(walking||use)){
   flag(Tunnel);arrive(Way,{7,8},1);return true;
  }
  if(site==Scrap&&got(Steps)&&p.y==6&&pip.y==6&&((pip.x==8&&p.x==9&&!got(Fetch))||(pip.x==13&&p.x==12&&got(Attack)))&&(walking||use)){
   back=got(Attack);set(Over);FX(stepfx);return true;
  }
  if(key==3||use){
   idle=0;
   if((gun.pulling||gun.held)&&canPull()){
    if(use&&!obstacleLive()){
     gun.aim.hold();
     if(!keypad::a_held())send(false);
    }
    else send(key==3);
    return true;
   }
   if(use&&canAim(67)&&!obstacleLive()){send(false);return true;}
   if(use&&got(Attack)&&site==Scrap){say(259);return true;}
   if(use&&site==Scrap&&!got(Fetch))say(got(Broken)?249:247);
   else if(use&&obstacleLive())say(262);
   else FX(tickfx);
   return true;
  }
 }
 return false;
}
bool block(Pt p){
 if(p.x<1||p.x>(site==Scrap?28:13)||p.y<4||p.y>8)return true;
 if(site==Lock)return got(Clean)&&p==Pt{10,5};
 if(site==Bench)return p==Pt{7,5}||p==Pt{4,5}||p==Pt{12,5};
 if(site==Hall)return (p==Pt{7,5}&&!got(Warning))||p==Pt{12,5};
 if(site==Siege)return p.x<6||(got(Safe)&&distanceI(p.x*16+8-gun.body.left())<15&&distanceI(p.y*16+16-gun.body.foot())<14)||(p.x>=9&&p.x<=11&&p.y<=5)||(p.y==4&&!got(Safe));
 if(site!=Scrap)return false;
 if(p.x==11||p.x==12||(p.x==9&&p.y==6)||(p.x==10&&got(Steps)))return true;
 int x=p.x*16+8,y=p.y*16+16;
 if(!got(Steps)&&distanceI(x-gun.body.left())<15&&distanceI(y-gun.body.foot())<13&&gun.body.asleep&&!gun.held&&!gun.pulling)return true;
 if(got(Fetch)&&!got(Attack)&&distanceI(x-dogX)<28&&distanceI(y-dogY)<14)return true;
 return distanceI(x-alyxX)<13&&distanceI(y-alyxY)<13;
}
void advance(){
 switch(idx){
  case 223:set(Spray);FX(wash);break;
  case 227:flag(Clean);set(FreePlay);break;
  case 229:set(Meet);FX(gate);break;
  case 235:if(!got(Home)){flag(Home);set(Lead);}break;
  case 244:if(!got(Warning)){flag(Warning);set(Lead);}break;
  case 245:set(Receive);FX(coil);break;
  case 250:set(Arrival);FX(wag);break;
  case 253:flag(Fetch);gun.reset(361,114);playFetch();break;
  case 255:case 269:set(Alarm);BED(pursuit);FX(rotor);break;
  case 259:if(!got(Attack)){flag(Attack);set(Retreat);}break;
  case 264:flag(Collapse);set(FreePlay);FX(whine);break;
  case 265:set(Climb);FX(chime);break;
  default:break;
 }
}
bool tick(){
 ++time;
 if(flame)--flame;
 if(gun.aim.active()){
  if(keypad::start_pressed())gun.aim.clear();
  else if(keypad::l_pressed()||!keypad::a_held()){
   send(keypad::l_pressed());return true;
  }else{
   int dir=heldDir();if(dir>=0)face=dir;
   gun.aim.hold();idle=0;
  }
 }

 if(spinCue)--spinCue;
 if(player.active()||motionFrame)idle=0;else if(idle<300)++idle;
 // Return the same fallible, steerable object to the player's control
 // immediately after the hands release it. It can be caught on the way in.
 if(act==FreePlay||act==Retrieve||act==Open||act==Stack){
  if(act==FreePlay&&canPull()&&!gun.pulling&&!gun.held&&
     (keypad::b_pressed()||(keypad::b_held()&&!missed))&&canAim(160)){
   catchLoad();
  }
  if(!keypad::b_held())missed=false;
  int lo,hi;borders(lo,hi);
  if(act==Retrieve)hi=414;
  if(gun.held||gun.pulling){
   gun.tether(player.foot(),face,lo,hi,fetching(),time);
   if(site==Scrap&&!got(Steps)){
    int gap=distanceI(gun.body.left()-152)+distanceI(gun.body.foot()-112);
    int clearance=workshop::bound(46-gap,0,21)*kinetics::unit;
    if(gun.body.z<clearance)gun.body.z=clearance;
   }
  }
  else if(gun.fly(lo,hi,fetching())){
   if(!got(Broken)&&site==Scrap&&gun.body.left()==hi&&distanceI(gun.body.foot()-112)<22){
    gun.body.vx=-1240;gun.body.vz=770;set(Shatter);FX(crack);
   }else if(!spinCue){spinCue=4;FX(tin);}
  }
 }
 if(gun.aim.active())return true;
 if(act==FreePlay){
  if(player.active())return false;
  if(site==Lock&&!got(Clean)&&pip.x>=5){face=1;say(223);return true;}
  if(site==Bench&&!got(Home)&&pip.x>=5){face=2;kBegin(228,229);return true;}
  if(site==Hall&&!got(Warning)&&pip.x>=5){face=1;kBegin(242,244);return true;}
  if(site==Scrap&&got(Steps)&&!got(Fetch)&&pip.x>=15){alyxX=286;alyxY=85;say(250);return true;}
  if(site==Scrap&&fetching()){
   int pose=time%71;
   dogKey=time<6?17:gun.held?18+((time/9)%4):pose<31?0:pose<47?1:pose<60?2:pose<65?3:0;
  }
  return false;
 }
 switch(act){
 case Spray:
  if(time==23)FX(seal);
  if(time==45)FX(ding);
  if(time==57){face=2;set(FreePlay);kBegin(224,227);}
  break;
 case Meet:
  moveAlyx(154,96,2);
  if(time>=42){set(FreePlay);kBegin(230,235);}
  break;
 case Lead:
  moveAlyx(195,96,2);
  if(!moveA)set(FreePlay);
  break;
 case Receive:
  if(time==16){flag(Equipped);FX(acceptfx);flame=5;}
  if(time==33){set(FreePlay);kBegin(246,247);}
  break;
 case Shatter:
  gun.fly(23,165,false);
  if(time==18){flag(Broken);set(FreePlay);say(248);}
  break;
 case Stack:
  if(time==9){
   gun.reset(152,112);flag(Steps);FX(rattle);
  }
  if(time>12)moveAlyx(286,85,3);
  if(time==75){set(FreePlay);FX(ding);}
  break;
 case Over:
  if(time==10||time==23)FX(stepfx);
  if(time==37){place(back?Pt{8,6}:Pt{13,6},back?3:2);arrivalKey=-1;set(FreePlay);}
  break;
 case Arrival:
  boundDog(357,114,4);
  if(time==37){dogKey=22;FX(pounding);}
  if(time>=38)dogKey=18+clampI((time-38)/6,3);
  if(time==58){set(Show);kBegin(251,253);}
  break;
 case Scoop:
  if(time<19){boundDog(gun.body.left()+26,gun.body.foot(),2);break;}
  dogKey=time<24?10:time<29?11:time<37?12:13;
  if(time==30)FX(tin);
  if(time>=29)dogCarry();
  if(time==47){set(Pitch);FX(wag);if(!returns)say(254);}
  break;
 case Pitch:
  dogKey=time<7?14:time<17?15:16;dogCarry();
  if(time==19){
   dogKey=17;freeBall=true;FX(eject);auto f=player.foot();
   gun.release(workshop::bound(f.x+24,235,425),f.y,0,19);
   set(FreePlay);
  }
  break;
 case Retrieve:{
  auto& b=gun.body;
  if(time>=3){
   // Lead the bounce. Wait for a clean catch instead of tracking every
   // pixel of the incoming arc backwards, then forwards again.
   int predicted=workshop::bound(b.left()+26+(b.vx*workshop::bound(14-time,0,12))/256,254,440);
   boundDog(predicted,b.foot(),5);
  }
  if(time>=14&&b.asleep&&distanceI(dogX-b.left()-26)<=2&&distanceI(dogY-b.foot())<=2){
   dogKey=10;freeBall=false;set(Delight);FX(wag);
  }
  break;
 }
 case Delight:
  dogKey=time<5?10:time<10?11:time<17?12:time<27?13:18+clampI((time-27)/5,3);
  if(time>=5&&time<27)dogCarry();
  if(time==10)FX(tin);
  if(time==27){gun.release(dogX-26,dogY,0,6);FX(wag);}
  if(time>=27)gun.fly(227,414,true);
  if(time==43){
   if(++returns==1)set(Scoop);
   else {say(caught?269:255);}
  }
  break;
 case Alarm:
  if(time==5)FX(whine);
  dogKey=time<17?2:time<28?22:0;
  if(time==23)FX(pounding);
  if(time==41){FX(radio);kBegin(256,259);}
  break;
 case Retreat:
  moveAlyx(62,85,5);boundDog(78,87,8);
  if(time>=52){set(FreePlay);face=3;}
  break;
 case Fall:
  if(time==11||time==26)FX(crack);
  if(time==39){FX(shortout);kBegin(260,264);}
  break;
 case Open:
  dogKey=time<8?22:time<20?23:time<26?25:24;
  if(time>=8&&time<21)approach(dogX,156,2);
  if(time>=26)approach(alyxX,-15,2);
  if(time==20)FX(barclang);
  if(time==28)FX(gate);
  if(time==57){flag(Safe);set(FreePlay);FX(wag);}
  break;
 case Climb:
  if(time%8==2)FX(stepfx);
  if(time==55){enter(Raven);FX(chime);}
  break;
 default:break;
 }
 return true;
}
void base(){
 if(site==Scrap){
  int x=player.foot().x;
  if(act==Over)x+=(back?-1:1)*time*80/37;
  if(fetching()||act==Arrival||act==Show||act==Alarm||act==Retreat)
   x=workshop::bound((x+dogX)/2,x-86,x+86);
  if(gun.aim.active()){aimPoint=impactPoint();x=(player.foot().x+aimPoint.x)/2;}
  if(mode==FIELD)approach(pan,clampI(x-120,240),gun.aim.active()?10:act==Arrival?3:4);
  camX=pan&~1;
  landscape(kkScrap11,480);
 }else backdrop(site==Lock?kkAirlock11:site==Bench?kkLab11:site==Way?kkWay11:kkHall11);
}
void cast(int x,int y,const u8* sheet,char role,int pose,int gesture=3){
 bool talk=mode==TALK&&idx>=223&&redRoles[idx-83]==role;
 if(talk){
  if(idx==224||idx==228||idx==233||idx==234||idx==251||idx==252||idx==263)pose=gesture;
  else if(frameNo%20<11)pose=pose>=12?16:pose>=6?10:2;
 }else if(!pose&&frameNo%161<4)pose=1;
 put(x-14,y,28,28,sheet+784*pose);
}
void shadow(int x,int y,int size,int height){
 int width=workshop::bound(size-height/6,4,size);
 for(int j=-2;j<=2;j++){
  int span=width-(j*j*width)/10;
  for(int i=-span;i<=span;i++)
   shadePixel(x-camX+i+1,y-2+j,1+(height<9&&i>-span+3&&i<span-3&&distanceI(j)<2));
 }
}
void dog(){
 bool airborne=dogKey==6||dogKey==9;
 shadow(dogX,dogY,airborne?15:21,airborne?9:0);
 bool reversed=runningRight&&dogKey>=4&&dogKey<=9;
 put(dogX-32,dogY+2,64,56,reversed?kkDogRight11+3584*(dogKey-4):kkDog11+3584*dogKey,-2);
}
void load(){
 auto& b=gun.body;
 int x=b.left(),y=b.foot(),h=b.elevation();
 bool ball=site==Scrap&&got(Steps);
 shadow(x,y,ball?7:10,h);
 if(ball)put(x-8,y-h,16,16,kkBall11+256*gun.spin,h+1);
 else if(site==Siege)put(x-11,y-h,22,32,kkFile11,h+1);
 else put(x-11,y-h,22,22,kkBox11,h+1);
}
void debris(int cx,int cy,int age,int count){
 for(int i=0;i<count;i++){
  int t=age-(i%5);
  if(t<0||t>18)continue;
  int x=cx+((i*13)%17-8)*t/3;
  int y=cy+(i*7)%22+t*(t-(i%8)-10)/2;
  if(y>144)continue;
  for(int j=0;j<=i%5;j++)pixel(x+j,y+(i%3==1?j/2:0),i%2?99:92);
  pixel(x,y+1,49);
 }
}
void gate(){
 int gap=got(Safe)?26:act==Open?clampI((time-27)*2,26):0;
 if(gap){
  rect(120-gap,9,gap*2,53,112);rect(120-gap,9,2,53,115);rect(119+gap,9,2,53,114);
  for(int i=0;i<5;i++)rect(121-gap+i*2,59-i*3,2*gap>i*4+2?2*gap-i*4-2:0,1,113);
 }
 if(frameNo%42<18&&!got(Safe)){
  rect(115,4,10,2,125);rect(118,4,4,1,127);
  rect(50,42,2,3,125);
 }
 if(act!=Fall||time>11)draw(40,60,kkBreak11,54,86);
 if(act==Fall)debris(74,70,time-7,37);
 if(act==Open)debris(119,44,time-21,14);
}
void paint(){
 if(site==Lock){
  bool green=got(Clean)||(act==Spray&&time>44)||(mode==TALK&&idx>=224&&idx<=227);
  int lamp=green?43:act==Spray?34:25;
  rect(150,lamp,4,4,green?21:act==Spray?62:124);
  pixel(151,lamp,119);
  if(act==Spray&&time<44){
   for(int i=0;i<74;i++){
    int t=(time*2+i*11)%49;
    if(t<time*2)pixel((i%2?58:173)+(i*17)%13+(i%2?1:-1)*t/2,66+t,86+i%2);
   }
  }
  if(green){
   int walkIn=act==Spray?clampI(57-time,12):0;
   cast(168+walkIn*5,96,kkMoss11,'M',walkIn?6+(time/3)%4:10,11);
  }
  if(got(Clean))redStar(223,107,frameNo);
 }else if(site==Bench){
  if(!got(Photo))redStar(56,38,frameNo);
  if(!got(News))redStar(186,26,frameNo+20);
  cast(72,96,kkMoss11,'M',got(Home)?5:16,17);
  cast(120,96,kkEli11,'E',0,3);
  if(got(Home)||act==Meet||act==Lead||(mode==TALK&&idx>=230&&idx<=235))
   cast(alyxX,alyxY,kkAlyx11,'A',moveA?moveA+(time/3)%4:10,11);
  if(got(Home))redStar(223,107,frameNo);
 }else if(site==Hall){
  cast(alyxX,alyxY,kkAlyx11,'A',moveA?moveA+(time/3)%4:10);
  if(got(Warning))redStar(224,106,frameNo);
 }else if(site==Scrap){
  put(181,152,22,94,kkPier11,-98);
  if(!got(Broken)&&act!=Shatter)put(180,124,24,40,kkPlank11,-22);
  if(act==Shatter)debris(190-camX,91,time,29);
  {
   shadow(152,112,10,0);
   put(141,112,22,22,kkBox11);
   if(got(Steps))put(141,93,22,22,kkBox11,20);
   if(!got(Steps))load();
  }
  if(got(Attack)){
   redStar(13-camX,101,frameNo);
   if(act==Retreat||gun.body.left()>210)load();
  }
  if(!got(Fetch)&&got(Broken))redStar(152-camX,got(Steps)?65:83,clockTime);
  if(act==Receive&&time<16){
   put(alyxX-12-(alyxX-68)*time/16,87+time-((time*(16-time))>>2),44,30,kkHands11+1320*12);
  }
  if(!got(Attack)||act==Retreat){
   cast(alyxX,alyxY,kkAlyx11,'A',moveA?moveA+(time/3)%4:act==Receive?11:10,idx==251?4:11);
  }
  if(act==Arrival||act==Show||act==Retreat||fetching()){
   dog();
   if(freeBall||act==Pitch||act==Delight||(act==Scoop&&time>=29))load();
   else if(act==Scoop||act==Alarm)load();
  }
  if(act==Alarm){
   debris(96,35,time-23,19);
   int u=time*11-36,v=53-time;
   for(int j=-4;j<=4;j++)for(int i=-13+j*j/2;i<=13-j*j/2;i++)pixel(u+i,v+j,112);
   for(int i=-24;i<=24;i++){pixel(u+i,v-6,113);pixel(u+i/2,v-5,113);}
  }
 }else if(site==Siege){
  gate();dog();
  load();
  if(act!=Open||time<26){
   if(!got(Safe))cast(26,99,kkAlyx11,'A',16,17);
  }else if(alyxX>-12)cast(alyxX,99,kkAlyx11,'A',6+(time/4)%4);
  if(got(Safe))redStar(120,57,frameNo);
 }else if(site==Way){
  redStar(120,41,frameNo);
  for(int i=0;i<6;i++)pixel(83+(i*13+frameNo/6)%71,(i*23+frameNo/4)%89,84);
 }
}
bool hero(int pose){
 Pt f=player.foot();
 if(act==Climb){
  int y=80-time*2;
  put(110,y,20,28,hevSteps+560*(10+(time/4)%4),10);return true;
 }
 if(act==Over){
  int x=back?216-time*80/37:136+time*80/37;
  int rise=time<10?time*4:time<21?40:40-(time-21)*40/16;
  if(time<10||time>25)shadow(x,112,8,rise);
  put(x-10,112-rise,20,28,hevSteps+560*(9*(back?3:2)+1+(time/5)%4),rise+4);return true;
 }
 if(!equipped()||site==Way)return false;
 int key=flame>=5?2:flame?3:gun.pulling||gun.held?1:0;
 int bob=pose==2||pose==4;
 int recoil=flame>3?(flame>5?1:2):0;
 auto dir=field::direction[face];
 put(f.x-10,f.y,20,28,(!pose&&clockTime%157<3)?hevBlink+560*face:hevSteps+560*(9*face+pose));
 // Seen from behind, tuck the stock against the right shoulder. The
 // two prongs clear Gordon's outline, even with a suspended cabinet.
 put(f.x-22-recoil*dir.x+(face==1?8:0),f.y+bob+(face==1?3:0),44,30,
     kkHands11+1320*(4*face+key),face==1?-4:1);
 return true;
}
void overlay(){
 auto f=player.foot();auto d=field::direction[face];
 int x=f.x-camX+d.x*18+(face==1?9:0),y=f.y-11+d.y*9;
 if(gun.pulling||gun.held){
  int X=gun.body.left()-camX,Y=gun.body.foot()-gun.body.elevation()-8;
  int n=gun.pulling?14:4;
  for(int i=0;i<n;i++){
   int j=(i*3+time)%n;
   int u=x+(X-x)*j/n,v=y+(Y-y)*j/n;
   pixel(u,v+((i+time)%3-1),i%2?86:87);
  }
  redStar(X-4,Y-7,frameNo*3);
 }
 if(flame){
  for(int i=0;i<10;i++){
   int a=(i*23)%11-5,r=8-flame;
   pixel(x+d.x*r+a*r/3,y+d.y*r+(i-5)*r/3,i%3?62:119);
  }
 }
 if(mode!=FIELD||act!=FreePlay)return;
 if(gun.aim.active()){landingMark(aimPoint,gun.aim);return;}
 if(equipped()&&!gun.held&&!gun.pulling&&canAim(160)&&(gun.body.asleep||fetching())){
  auto& b=gun.body;
  workshop::pickupMark(b.left(),b.foot()-b.elevation()-(fetching()?8:obstacleLive()?16:11),fetching()?7:11);
 }
 if(site==Scrap&&!got(Steps)&&got(Broken)&&gun.held&&distanceI(gun.body.left()-152)<=26&&distanceI(gun.body.foot()-112)<=18){
  tipK("{ Stack",5);return;
 }
 if(idle<26||idle>128||(!gun.body.asleep&&!fetching()))return;
 if(site==Scrap){
  if(got(Attack))tipK("West to the airlock",5);
  else if(fetching())tipK(gun.held?"Hold @ to aim":"~ Catch",5);
  else if(got(Steps))tipK(pip.x<10?"Right over the boxes":"Follow Alyx east",5);
  else if(gun.held)tipK(got(Broken)?"Walk to the lamp.   { Set down":"Face the boards. Hold @ to aim",5);
  else tipK(got(Broken)?"~ Pull the crate":"@ Shove the crate",5);
 }else if(site==Siege)tipK(got(Safe)?"Up through the gate":gun.held?"@ Throw   { Set down":"~ Pull the cabinet",5);
 else if(site==Way)tipK("Up the ladder",5);
 else if(site==Bench&&got(Home)&&pip.y==4&&(pip.x==3||pip.x==11))tipK(pip.x==3?"@ Family photo":"@ Newspaper",5);
 else if(idle>85)tipK("Right through the doors",5);
}
const char* help(){
 if(site==Lock)return "Cross the airlock to the right.\nWait for the green light.";
 if(site==Bench)return "Look at the photo or newspaper with @.\nLeave by the door on the right.";
 if(site==Hall)return "The scrapyard is on the right.\nThe lab is through the left door.";
 if(site==Way)return "Walk up to the ladder.";
 if(site==Siege)return got(Safe)?"Up through the blast door.":"~ Pull the cabinet free.\n{ Drop it or launch with @.\nDog will lift the gate.";
 if(got(Attack))return "Go west to the airlock. Cross the\nboxes in the middle lane.";
 if(fetching())return "~ Catch    { Drop\nHold @ to aim. Release to throw.\nReturn the ball twice.\nYou can pick it up after a miss.";
 if(got(Steps))return "Walk right over the two boxes.\nFollow Alyx out into the yard.";
 return got(Broken)?"~ Pull it back. Walk to the lamp.\nFace the low crate and use { to stack.":"Aim right at the boards. @ Shove\n~ Pull    { Set down\nHold @ to aim. Release to throw.";
}
} // namespace east
int eastPortrait(){
 char c=redRoles[idx-83];
 return c=='A'?4:c=='E'?6:c=='M'?7:c=='D'?8:-1;
}
void startEast(){east::resume();}
void eastBase(){east::base();}
void eastArt(){east::paint();}
void eastOverlay(){east::overlay();}
bool eastActor(int pose){return east::hero(pose);}
void advanceEast(){east::advance();}
bool eastAction(Pt p,int key,bool walking){return east::action(p,key,walking);}
bool eastBlock(Pt p){return east::block(p);}
bool eastGun(){return east::equipped();}
bool eastTick(){return east::tick();}
const char* eastHelp(){return east::help();}
