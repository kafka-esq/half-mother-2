#pragma once
#include "river_layout.h"
// Riding, tying up and visiting share one instance of the boat. The hull
// stays in the water at the exact landing the pilot used.
waterway::Hull boat;
int docking,shore,foam,burst,bump,motorTime,anchorAge,landingTime,lockTime,lastLanding;
bool anchored;
struct Skimmer{int x,y,age,charge,scrap;};
Skimmer gnats[6];
void startRiver(){
 using namespace waterway;
 boat={};shore=-1;docking=0;
 foam=burst=bump=motorTime=anchorAge=landingTime=0;
 lastLanding=-1;anchored=false;
 lockTime=got(LockOpen)?42:0;
 for(int i=0;i<6;++i)gnats[i]={raiders[i].x,raiders[i].y,0,0,0};
 brief=0;place({4,13},2);BED(downstream);
}
Pt dockTile(){return shore==0?Pt{22,16}:shore==1?Pt{7,8}:Pt{78,17};}
Pt tinSpot(int j){return j==0?Pt{23,13}:Pt{79,14};}
bool bankBlock(Pt p){
 if(shore==1)return p.x<1||p.x>13||p.y<4||p.y>8||
  (p.y==5&&(p.x==3||p.x==4))||(p.y==7&&(p.x==10||p.x==11));
 if(shore<0)return true;
 Pt d=dockTile();
 return p.y<d.y-3||p.y>d.y||p.x<d.x-2||p.x>d.x+2||p==tinSpot(shore);
}
void tieUp(int n){
 using namespace waterway;
 boat.stop();boat.u=4*stops[n].x;boat.v=4*stops[n].y;boat.look=2;
 shore=n;anchored=false;place(dockTile(),1);FX(splash);
}
bool bankAction(Pt p,int action,bool walking){
 if(shore<0)return false;
 auto d=dockTile();
 if(pip==d&&(action==1||(walking&&face==0))){
  shore=-1;place({boat.x()/16,boat.y()/16},2);
  landingTime=0;lastLanding=waterway::landing(boat.x(),boat.y());
  FX(motor);motorTime=32;return true;
 }
 if(action!=1)return false;
 if(shore==1&&p.y==3&&p.x==7){
  if(got(LockOpen))kBegin(183,183);
  else {kBegin(182,182);found|=LockOpen;keep();FX(gate);}
  return true;
 }
 if(shore!=1&&p==tinSpot(shore)){findTin(shore?Tin2:Tin1,186,2,12);return true;}
 if(bankBlock(p)){kBegin(187,187);return true;}
 return false;
}
int beaconCount(){return int(got(Buoy0))+int(got(Buoy0*2))+int(got(Buoy0*4));}
void onRiver(){
 using namespace waterway;
 int x=boat.x(),y=boat.y();
 if(bump)--bump;
 if(burst)--burst;
 if(boat.speed())++foam;
 if(motorTime)--motorTime;
 if(!motorTime&&boat.speed()>8){
  bn::sound_items::prop.play(bn::fixed(0.4),boat.speed()>15?bn::fixed(1.16):bn::fixed(1),0);motorTime=12;
 }
 for(int j=0;j<3;j++){
  if(!got(Buoy0<<j)&&mag(x-beacons[j].x)<=26&&mag(y-beacons[j].y)<=22){
   found|=Buoy0<<j;keep();FX(ding);burst=38;
   if(got(AllBeacons)){hp=48;keep();boat.stop();kBegin(184,184);}
  }
 }
 for(int i=0;i<6;++i){
  auto& g=gnats[i];
  if(g.scrap){if(g.scrap<32)++g.scrap;continue;}
  if(g.age){--g.age;continue;}
  if(g.charge<0)++g.charge;
  int sx=raiders[i].x,sy=raiders[i].y;
  bool see=mag(g.x-x)<88&&mag(g.y-y)<53&&g.charge>=0;
  bool hunt=see&&g.charge>=15;
  if(see&&g.charge<16)++g.charge;
  if(!see&&g.charge>0)g.charge=0;
  int tx=hunt?x:sx+(sineLut[(clockTime*2+i*56)&255]-128)/5;
  int ty=hunt?y:sy+(sineLut[(clockTime*3+i*19)&255]-128)/8;
  if(hunt)approach(g.x,tx,2);else approach(g.x,tx,1);
  approach(g.y,ty,1);
  if(mag(x-g.x)<23&&mag(y-g.y)<18&&g.charge>=0){
   if(boat.speed()>=10){g.scrap=1;FX(crack);}
   else{g.charge=-58;g.age=6;if(!bump){bump=16;FX(tin);}}
  }
 }
}
bool riverTick(){
 using namespace waterway;
 if(brief<500)++brief;
 if(lockTime<42&&got(LockOpen))++lockTime;
 if(shore>=0)return false;
 if(docking){
  // Ease in beside the barn so it stays in view from either approach.
  ++docking;
  boat.look=1;
  approach(boat.u,1453*4,5);approach(boat.v,189*4,12);
  if(boat.x()==1453&&boat.y()==189&&docking>64){
   boat.u=1453*4;boat.v=189*4;FX(splash);kBegin(185,185);
  }
  return true;
 }
 if(keypad::start_pressed()){boat.stop();mode=MENU;return true;}
 int x=boat.x(),y=boat.y(),dock=waterway::landing(x,y);
 if(lastLanding!=dock){landingTime=0;lastLanding=dock;}
 if(dock>=0&&landingTime<300)++landingTime;
 if(keypad::b_pressed()){
  if(dock>=0){tieUp(dock);return true;}
  boat.stop();anchored=!anchored;anchorAge=0;FX(splash);return true;
 }
 int a=int(keypad::right_held())-int(keypad::left_held());
 int b=int(keypad::down_held())-int(keypad::up_held());
 if(anchored){
  if(keypad::a_pressed()||((a||b)&&anchorAge>10))anchored=false;
  if(anchorAge<60)++anchorAge;
 }
 if(!anchored)boat.run(a,b,keypad::a_held(),lockTime>=40);
 onRiver();
 if(mode!=FIELD)return true;
 if(boat.x()>942&&!got(LockOpen)&&!got(Alerted)){
  boat.stop();found|=Alerted;kBegin(180,180);FX(radio);
 }
 if(boat.x()>=1464&&boat.y()>=171&&boat.y()<=322){
  boat.stop();docking=1;FX(ding);
 }
 return true;
}
const char* riverHelp(){
 if(shore==1)return "Walk to the wall switch. @ Use\nReturn to the pier at the bottom.\n@ Board";
 if(shore>=0)return "Open the tin with @. Return to the\nyellow berth at the bottom. @ Board";
 return "Steer with the D-pad. Hold @ for speed.\n~ Park by stripes. @ Board again.\nHit low flyers at speed. % Map";
}
void riverBase(){
 if(shore==1){backdrop(kkLockHouse);return;}
 int x=shore>=0?player.foot().x:boat.x(),y=shore>=0?player.foot().y:boat.y();
 camX=clampI(x-120,1296)&~1;camY=clampI(y-80,320);
 if(docking)camY-=(docking>53?53:docking);
 landscape(kkRiver,1536);
}
void riverArt(){
 using namespace waterway;
 if(shore==1){
  if(got(LockOpen))draw(112,32,kkBreaker,16,16);else redStar(120,23,clockTime);
  return;
 }
 int x=boat.x(),y=boat.y();
 // Tiny moving reflections. Every world plot is clipped by pixel().
 for(int i=0;i<16;i++){
  int wx=camX/64*64+(i*101+clockTime/3)%304,wy=camY/48*48+(i*47)%199;
  if(!pass(wx,wy,true))continue;
  for(int k=0;k<4+(i%3);++k)pixel(wx-camX+k,wy-camY,(clockTime/13+i)%4?51:86);
 }
 if(lockTime<40){
  int n=7-lockTime/6;
  for(int j=0;j<n;j++)put(992,208+j*16,48,16,kkGate,2);
 }else{
  put(992,193,48,16,kkGate+768,2);put(992,320,48,16,kkGate+768,2);
 }
 cache(tinSpot(0),Tin1);cache(tinSpot(2),Tin2);
 for(int i=0;i<3;++i){
  auto p=beacons[i];int phase=got(Buoy0<<i)?3:(clockTime/8+i)%3;
  put(p.x-10,p.y+6+(sineLut[(clockTime*4+i*22)&255]-128)/83,20,24,kkBeacon+phase*480);
 }
 if(shore<0&&boat.speed()){
  int a=boat.dx<0?-1:boat.dx>0?1:0,b=boat.dy<0?-1:boat.dy>0?1:0;
  for(int k=0;k<16;++k){
   int u=(foam+11*k)%28;
   if(u>boat.speed()+5)continue;
   for(int sign:{-1,1}){
    int wx=x-a*(12+u)+sign*b*(6+u/3),wy=y-b*(10+u)+sign*a*(6+u/3);
    int c=k%3?86:119;
    pixel(wx-camX,wy-camY,c);pixel(wx-camX+a,wy-camY+b,c);
   }
  }
 }
 int phase=shore<0?(clockTime/(boat.speed()?1:6))%3:0;
 put(x-20,y+16+(sineLut[(clockTime*3)&255]-128)/112,40,32,kkSkiff+1280*(boat.look*3+phase));
 for(auto& g:gnats){
  int sx=g.x-camX,sy=g.y-camY;
  if(g.scrap){
   if(g.scrap<8){
    int d=g.scrap;
    for(int j=-d;j<=d;++j){
     pixel(sx+j,sy-10,119);pixel(sx,sy-10+j,119);
     pixel(sx+j,sy-10+j,62);pixel(sx+j,sy-10-j,62);
    }
   }
   if(g.scrap<25)for(int j=-4;j<5;++j){
    int q=g.scrap;
    pixel(sx+j*q/3,sy-8+q*(q-13-(j&3)*4)/7,j&1?62:86);
   }
   continue;
  }
  if(sx<-12||sx>252||sy<-16||sy>200)continue;
  put(g.x-6,g.y+4,12,4,smallContact,-40);
  put(g.x-12,g.y-(g.charge>=15?1:7),24,20,kkSaw+480*((clockTime/2)%3),92);
  if(g.charge>0&&g.charge<15&&sy>=36&&sy<=188&&sx>=3&&sx<236)text(sx-2,sy-36,"!",62);
 }
}
void riverOverlay(){
 if(mode!=FIELD||docking)return;
 if(shore>=0){
  if(pip==dockTile()&&kanalIdle>14&&kanalIdle<86)tipK("@ Board",4);
  if(shore==1&&pip==Pt{7,4}&&!got(LockOpen))tipK("@ Open gate");
  return;
 }
 int n=waterway::landing(boat.x(),boat.y());
 if(n>=0&&landingTime<102){tipK(n==1?"~ Land at lock house":"~ Land at supply pier");return;}
 if(anchored){tipK("@ Resume    % Chart");return;}
 if(burst){tipK(beaconCount()==1?"Beacon  1 / 3":beaconCount()==2?"Beacon  2 / 3":"All beacons online",5);return;}
 if(boat.x()>906&&boat.x()<=981&&!got(LockOpen)){tipK("Lock house to the left   ~ Land");return;}
 if(boat.x()>1410){tipK("East past the red barn");return;}
 if(brief<91){tipK("D-pad Steer  @ Boost  ~ Park  % Map",4);return;}
}
