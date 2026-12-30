void cutterEnemy(){
 using enemy_intent::Move;
 int age=resultAge();
 if(!win||age<18){
  int pose=(frameNo/3)&1;
  int x=88+(sineLut[(frameNo*5)&255]-127)/14;
  int y=24+(sineLut[(frameNo*3)&255]-127)/48;
  if((mode==FIGHT||mode==RESULT)&&!ran&&!win){
   if(enemyMove==Move::Coast||interrupted||enemyMove==Move::Caught){
    pose=(frameNo/12)&1;
    y=26+(sineLut[(frameNo*2)&255]-127)/90;
   }else if(mode==RESULT&&stun){
    // The flyby crosses the screen. The dive hangs back for a longer
    // windup, then comes straight down. Both recoil on a successful guard.
    int t=age-impactAge();
    pose=t<0?2:t<9?3:pose;
    if(enemyMove==Move::Clip){
     int u=t<-10?-clampI(20+t,10):t>10?clampI(20-t,10):t;
     x+=u*(t>=0&&guarded?-2:2);
    }else{
     int u=t<-4?-clampI(t+16,7):t<0?9+4*t:clampI(9-t,9);
     y+=u;
     if(guarded&&t>=0)x-=clampI(13-t,11);
    }
   }else if(enemyMove==Move::Spin)pose=2;
  }
  if(mode==RHYTHM&&hitAge<8)x+=hits%2?-4:4;
  draw(x,y,kkBlade+3584*pose,64,56);
 }
 impactFx();
}
// Commandless close-ups keep the field score and pause the entire field simulation.
void surprise(){
 int t=encounter;
 interference();
 rect(0,84,240,76,80);
 if(patrol){
  int pose=t<25?0:t<43?1:t<64?2:3;
  draw(76+(t<12?12-t:0),18,patrolBattle+5632*pose,88,64);
  if(t>60){
   for(int i=0;i<4;++i){
    int px=i*57+12;
    for(int j=0;j<35;++j){
     int off=(sineLut[(j*23+t*13+i*31)&255]-127)/16;
     pixel(px+off,60+j,94);pixel(px+off+1,60+j,119);
    }
   }
  }
 }else{
  bool left=focusId<0||drones[focusId].x>player.foot().x;
  int pose=t<12?(left?7:8):t<24?(left?1:6):t<40?0:t<54?2:t<68?3:t<73?4:5;
  int offset=clampI(24-t,24);
  draw(88+(left?offset:-offset),23+(t<40?offset/8:0),battleDrone+3584*pose,64,56);
 }
 panel(10,91,220,49,patrol?92:62);
 text(20,100,patrol?"Civil Protection":"City Scanner",patrol?94:62);
 rect(20,111,199,1,49);
 text(20,120,patrol?(t<50?"The baton crackles.":"You're stunned!"):(t<50?"The lens locks onto you.":"A blinding flash!"),8);
}
#include "hunter_art.h"
void ivory(int x,int y,int w,int h){
 rect(x+3,y,w-6,h,40);rect(x,y+3,w,h-6,40);
 rect(x+1,y+2,w-2,h-4,40);
 rect(x+2,y+1,w-4,h-2,68);rect(x+2,y+3,w-4,h-6,94);
 rect(x+3,y+2,w-6,2,95);rect(x+3,y+h-4,w-6,2,92);
}
// Vertical number drums. Clip both outgoing and incoming glyphs to the slot.
void reelDigit(int x,int y,int value,int shift,int color){
 rect(x,y,10,13,112);rect(x+1,y+1,8,2,113);rect(x+1,y+9,8,3,80);
 for(int j=0;j<9;++j){
  int row=j+shift,d=(value-(row>=10)+10)%10;
  if(row%10>=7)continue;
  for(int i=0;i<5;++i)if((printBits[('0'+d)*6+i]>>(row%10))&1){
   pixel(x+i+2,y+j+3,color);pixel(x+i+3,y+j+3,color);
  }
 }
}
void gordonCard(){
 ivory(5,123,117,36);
 draw(10,127,suited?hevSteps:stepsArt,20,28);
 text(34,129,"Gordon",40);
 text(34,144,"HP",41);
 bool falling=hp>target&&!win&&!ran;
 int d=falling?(frameNo%(hunterFight?6:8))*10/(hunterFight?6:8):0;
 int ink=hp<13?125:falling?62:95;
 reelDigit(49,140,hp/10,hp%10?0:d,ink);reelDigit(60,140,hp%10,d,ink);
 text(72,144,"/48",64);
 if(hunterFight){
  text(79,129,braced?"Boost":"HEV",braced?99:65);
  if(plated)text(94,144,"+4",50);
 }else if(hasPistol){
  text(76,129,"Ammo",64);num(104,129,ammo,40);
 }
}
void orderRow(const char* first,const char* second,const char* third){
 int count=third?3:2;
 for(int i=0;i<count;++i){
  int w=count==2?116:77,x=5+i*w;
  if(i==selected){
   ivory(x,102,w-2,20);
   for(int j=0;j<=3;j++)rect(x+7+j,108+j,1,7-2*j,107);
  }else panel(x,102,w-2,20,90);
  text(x+16,109,i==0?first:i==1?second:third,i==selected?40:94);
 }
}
void battleScreen(){
 if(mode==INTERLUDE){surprise();return;}
 if(hunterFight)hunterArt();
 else{
  interference();
  screen+=14*120;
  if(blade)cutterEnemy();else if(patrol)batonEnemy();else scanner();
  screen-=14*120;
 }
 panel(5,2,230,19,92);
 text(13,8,hunterFight?"Hunter-Chopper":blade?"Manhack":patrol?"Metrocop":"City Scanner",94);
 int left=mode==RHYTHM?clampI(foe-damage,base):foe;
 rect(131,9,76,5,112);
 if(left)rect(131,9,(76*left+base-1)/base,5,left<=base/4?125:52);
 if(left)rect(131,9,(76*left+base-1)/base,1,left<=base/4?126:86);
 num(214,8,left,94);
 gordonCard();
 panel(123,123,112,36,92);
 if(hunterFight){
  using namespace matchup;
  bool bombs=approachKind==Mines,run=approachKind==Strafe;
  if(mode==FIGHT){
   orderRow("Burst","Bank","Sweep");
   text(131,130,run?"Strafing run":bombs?"Bomb bay open":"Cooling down",run?126:bombs?110:86);
   text(131,143,selected==Bank?"Dodge fire, boost":selected==Sweep?"Shoot the mines":braced?"Boosted salvo":"Aim at engine",94);
  }else{
   panel(5,102,229,20,92);
   text(13,109,win?"It spirals into the water!":gunAge<38?(salvo==Bank?"Gordon leans into the turn.":salvo==Sweep&&bombs?"The mines go up in a chain!":"Pulse fire rattles the hull."):!stun?(run?"The tracers miss by inches!":bombs?"Nothing left to drop.":"Steam pours out of the vents."):(run?"The cannon rakes the boat!":"A mine bursts in the wake!"),94);
   text(131,130,win?"Going down!":salvo==Bank?"Banking":salvo==Sweep?"Mine sweep":"Pulse burst",62);
   if(gunAge>=22&&damage){text(131,143,"Dealt");num(159,143,damage,86);}
   if(gunAge>=62&&stun){text(184,143,"Hit");num(204,143,stun,125);}
  }
  return;
 }
 if(mode==FIGHT){
  bool gun=hasPistol&&ammo;
  orderRow("Crowbar",gun?"Pistol":"Escape",gun?"Escape":nullptr);
  auto profile=matchup::file(enemyKind);
  if(selected==(gun?2:1))text(131,130,"Leave safely",86);
  else{
   text(131,130,selected?(blade?"Deflected":patrol?"Piercing":"Lens shot"):(blade?"Jam blades":patrol?"Blunt":"Short reach"),62);
   num(213,130,matchup::primary(profile,selected),94);
  }
  int risk=enemy_intent::power(enemyMove);
  if(risk){
   text(131,143,blade?(risk==8?"Dive":"Flyby"):patrol?(risk==6?"Sweep":"Baton"):"Flash",94);
   num(167,143,risk,126);text(183,143,"{ Guard",86);
  }else text(131,143,enemyMove==enemy_intent::Move::Caught?"Surprise attack!":blade?"Blades snagged":patrol?"Recharging":"Focusing",86);
  return;
 }
 panel(5,102,229,20,92);
 text(13,109,mode==RHYTHM?(shooting?"Gordon fires!":"Gordon swings!"):note,94);
 if(ran){text(131,136,"Escaped!",86);return;}
 text(131,130,"Damage",94);num(170,130,damage,62);
 if(hits>1){num(192,130,hits,86);text(205,130,"hits",86);}
 if(win)text(131,143,"Clear!",86);
 else if(mode==RESULT&&guardWindow)text(131,143,guardReady?"Guard ready":"{ Guard",guardReady?86:94);
 else if(mode==RESULT&&stun){text(131,143,guarded?"Guarded":"Gordon",94);num(185,143,stun,guarded?86:125);}
 else if(interrupted)text(131,143,"Interrupted!",86);
 else if(mode==RESULT)text(131,143,"No counter",86);
}
