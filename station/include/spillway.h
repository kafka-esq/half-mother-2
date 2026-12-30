#pragma once
#include "lookout.h"
// Bits are stored in the previously reserved sixth word of the room save.
enum Discover {Fuse=1,Live=2,WestSupply=4,EastSupply=8,NestBox=16,ClearSky=32,MetTech=64,Visited=128,
               Mouth0=256,Round0=2048,LockOpen=16384,Buoy0=32768,Tin1=262144,Tin2=524288,
               Alerted=1048576,RefugeCharge=2097152};
constexpr int AllBeacons=7*Buoy0;
int found,checkFound,checkHealth;
bool got(int bits){return (found&bits)==bits;}
void keep(){
 checkFound=found;checkAmmo=ammo;checkHealth=hp;checkTea=tea;
 if(!rehearsal){
  save={0x115701,room,hp,tea,ammo+1,found};
  sram::write(save);hasSave=true;
 }
}
void reward(int bits,int rounds,int healing){
 found|=bits;ammo=clampI(ammo+rounds,12);hp=clampI(hp+healing,48);keep();FX(acceptfx);
}
int heldDir();
extern int arrivalKey;
void place(Pt tile,int dir){
 diagonalPose=-1;
 pip=tile;face=dir;player.reset(pip,face);gait=kanalIdle=0;
 arrivalKey=heldDir();kCue(KFree);
}
enum Interior{Outside,Workshop,Nest};
int interior,brief,chargeFX;
bool chart;
spill::Watch watch;
void freshReach(int from){
 interior=Outside;watch={};brief=0;
 place(from==Drain?Pt{28,8}:Pt{1,8},from==Drain?3:2);
 found|=Visited;
}
bool reachBlock(Pt p){
 if(interior==Outside)return !spill::floor(p.x,p.y);
 if(p.x<1||p.x>13||p.y<4||p.y>8)return true;
 if(interior==Workshop)return p==Pt{6,5}||(p.y==6&&(p.x==3||p.x==4))||(p.y==7&&(p.x==10||p.x==11));
 return p==Pt{2,5}||(p.y==6&&(p.x==4||p.x==5))||p==Pt{12,7};
}
void findTin(int bit,int pageId,int bullets,int heal){
 if(got(bit)){kBegin(174,174);return;}
 kBegin(pageId,pageId);reward(bit,bullets,heal);
}
void tune(){
 if(got(Live)){kBegin(170,170);return;}
 if(!got(Fuse)){kBegin(189,189);return;}
 kBegin(165,168);reward(Live|LockOpen,2,48);FX(radio);
}
bool reachAction(Pt p,int action,bool walking){
 bool a=action==1;
 if(interior!=Outside){
  if((a||walking)&&pip==Pt{7,8}&&face==0){
   place({interior==Workshop?6:23,4},0);interior=Outside;watch.grace=65;FX(gate);return true;
  }
  if(!a)return false;
  if(interior==Workshop){
   if(p==Pt{6,5}){
    if(got(Live))kBegin(178,178);
    else if(got(Fuse))kBegin(188,188);
    else{kBegin(got(MetTech)?162:161,163);found|=MetTech;keep();}
    return true;
   }
   if(p.y==3&&p.x>=6&&p.x<=8){tune();return true;}
   if((p.x==3||p.x==4)&&p.y==6){kBegin(176,176);FX(kettle);return true;}
   if(p.y==3){kBegin(190,190);return true;}
  }else{
   if(p==Pt{2,5}){findTin(NestBox,173,0,16);return true;}
   if(p.y==3&&p.x>=9&&p.x<=11){
    if(got(Fuse))kBegin(169,169);
    else{kBegin(164,164);reward(Fuse,0,0);FX(ding);}
    return true;
   }
   if(p.y==3||p==Pt{4,6}||p==Pt{5,6}){kBegin(177,177);return true;}
  }
  return false;
 }
 if((a||walking)&&p.y==3&&(p.x==6||p.x==23)){
  interior=p.x==6?Workshop:Nest;
  place({7,8},1);watch.lose();FX(gate);return true;
 }
 if((walking||a)&&p==Pt{29,8}){enter(Drain);return true;}
 if((walking||a)&&p==Pt{0,8}){enter(Refuge);return true;}
 if(a&&p==Pt{10,12}){findTin(WestSupply,171,1,12);return true;}
 if(a&&p==Pt{24,9}){findTin(EastSupply,172,2,0);return true;}
 if(a&&p.y==3&&p.x==3){kBegin(192,192);return true;}
 return false;
}
bool scannerActive(){return interior==Outside&&!got(ClearSky)&&!got(Live);}
bool reachTick(){
 if(brief<180)++brief;
 if(!scannerActive())return false;
 Pt f=player.foot();
 int before=watch.alarm;
 bool caught=watch.tick({f.x,f.y},dash.running,clockTime);
 if(!before&&watch.alarm)FX(cursorfx);
 if(before<32&&watch.alarm>=32)FX(tickfx);
 if(caught&&!player.active()){
  kCue(KFree);openingDamage=0;fight(false);return true;
 }
 return false;
}
void reachReturn(){
 if(win){found|=ClearSky;keep();}
 watch.lose();
}
void reachBase(){
 if(interior){backdrop(interior==Workshop?kkWorkshop:kkNest);return;}
 auto f=player.foot();
 camX=clampI(f.x-120,240)&~1;camY=clampI(f.y-93,80);
 landscape(kkReach,480);
 for(int i=0;i<16;++i){
  int x=204+(i*17+(clockTime/4))%50-camX;
  int y=(i<6?78+(i*3)%11:i<12?132+(i*19)%36:217+(i*13)%19)-camY;
  int length=2+(sineLut[(i*66+clockTime*3)&255]/77);
  for(int j=0;j<length;++j)pixel(x+j,y,i%3?86:94);
 }
}
void cache(Pt p,int bit){
 put(p.x*16,p.y*16+16,16,16,kkCache+(got(bit)?256:0));
 if(got(bit))return;
 int x=p.x*16+8-camX,y=p.y*16-3-camY;
 if(x>=6&&x<234&&y>=8&&y<152)redStar(x,y,clockTime);
}
void reachArt(){
 if(interior==Workshop){
  put(90,96,28,28,passenger(3,mode==TALK?14:clockTime%164<65?19:14));
  if(got(Live)){
   draw(112,28,kkBroadcast,16,12);
   for(int i=0;i<5;++i){int h=sineLut[(clockTime*8+i*32)&255]/60+1;rect(115+i*2,37-h,1,h,21);}
  }else if(got(Fuse))redStar(120,23,clockTime);
  return;
 }
 if(interior==Nest){
  cache({2,5},NestBox);
  if(got(Fuse))draw(160,32,kkStripped,16,12);else redStar(168,27,clockTime);
  return;
 }
 put(112,160,48,42,kkReachWest);
 put(320,144,48,42,kkReachEast);
 cache({10,12},WestSupply);cache({24,9},EastSupply);
 if(scannerActive()){
  constexpr int side[]={6,3,0,4,7};
  int pose=watch.alarm>26?(watch.x>player.foot().x?9:10):side[watch.turn+2];
  put(watch.x-6,watch.y,12,4,smallContact,-100);
  put(watch.x-14,watch.y-watch.alt+(sineLut[(clockTime*3)&255]-128)/68,28,24,overheadDrone+672*pose,300);
 }
}
void tipK(const char* label,int y=135){
 int w=field_tips::width(label);
 panel((240-w)/2,y,w,20,92);text((240-w)/2+6,y+6,label,8);
}
void reachOverlay(){
 if(mode!=FIELD)return;
 if(interior){
  if(pip==Pt{7,8}&&kanalIdle>8&&kanalIdle<85)tipK("Down to return",5);
  if(pip.y==4&&face==1&&interior==Workshop&&pip.x==7&&!got(Live))tipK(got(Fuse)?"@ Fit fuse":"@ Radio");
  if(pip.y==4&&face==1&&interior==Nest&&pip.x==10&&!got(Fuse))tipK("@ Salvage fuse");
  return;
 }
 if(scannerActive()&&watch.alarm){
  int x=clampI(watch.x-11-camX,216),y=clampI(watch.y-watch.alt-38-camY,150);
  rect(x,y,22,6,40);rect(x+1,y+1,20*watch.alarm/55,4,watch.alarm>32?124:62);
  text(x+9,y-10,watch.alarm>32?"!":"?",119);
  if(watch.alarm>12)tipK("Break sight or head south",player.foot().y-camY>110?4:135);
  return;
 }
 if(brief<76&&pip.x<=4){tipK("% Map   Lower bridge is quiet",4);return;}
 if((pip.x==6||pip.x==23)&&pip.y==4)tipK(pip.x==6?"Up to workshop":"Up to signal tower");
 if(pip.x>=25&&pip.y>=6&&pip.y<=10){text(215,134-camY,">",40,2);text(214,133-camY,">",62,2);}
}
const char* reachHelp(){
 if(interior==Workshop)return got(Live)?"Signal restored. Return to the door\nat the bottom. Walk down to leave.":"Find a spare fuse in the east tower.\n@ Fit it at the bench in this room.\nLeave through the bottom doorway.";
 if(interior==Nest)return "Search the broken radio by the window.\nLeave through the bottom doorway.";
 return "Cross either bridge. Exit east.\nThe lower bridge stays out of sight.\n% Map    @ Search";
}
