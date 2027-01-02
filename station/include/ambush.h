#pragma once
#include "initiative.h"
constexpr Pt sentry={8,6};
int contactPause,levelTrial,openingDamage,chargeAtRelease,safeTicks,warningTicks,fadeEnemy;
Pt stalker;
bool scoutGone,sentryGone,pursuing;

void setupTrial(){
 armed=true;pip={6,6};face=2;player.reset(pip,face);
 levelTrial=1;contactPause=openingDamage=safeTicks=warningTicks=fadeEnemy=0;
 scoutGone=sentryGone=pursuing=false;stalker={24,112};
}
int manhattan(Pt a,Pt b){return field::absI(a.x-b.x)+field::absI(a.y-b.y);}
bool trialWall(Pt p){
 return p.x<1||p.x>13||p.y<3||p.y>8||(!sentryGone&&p==sentry);
}
void contest(bool cop,int amount){
 const auto& stats=cop?initiative::officer:initiative::scout;
 dash.reset();tool=Free;loadTime=swing=pending=0;queuedDir=-1;
 openingDamage=amount;
 if(initiative::clearable(stats.minor,levelTrial,stats.level,amount,stats.hp)){
  scoutGone=true;fadeEnemy=28;FX(acceptfx);return;
 }
 fight(cop);
 base=stats.hp;foe=base-clampI(amount,base-1);
 if(amount)note="First strike!";
 else note=cop?"The officer caught you.":"The scanner got there first!";
}
void trialReturn(){
 if(win){if(patrol)sentryGone=true;else scoutGone=true;}
 safeTicks=92;warningTicks=0;openingDamage=0;
}
bool aimedAt(Pt enemy){
 auto at=player.foot();int dx=enemy.x-at.x,dy=enemy.y-at.y;
 auto direction=field::direction[face];
 int ahead=direction.x*dx+direction.y*dy;
 return ahead>=0&&ahead<=24&&field::absI(direction.x*dy-direction.y*dx)<=10;
}
void trialImpact(){
 int strength=initiative::power(chargeAtRelease,levelTrial);
 if(!scoutGone&&aimedAt(stalker))contactPause=-4;
 else if(!sentryGone&&aimedAt({136,112}))contactPause=4;
 if(contactPause){openingDamage=strength;foley17::dash();}
}
void trialTime(){
 if(mode!=FIELD)return;
 if(contactPause){
  bool cop=contactPause>0;
  contactPause+=cop?-1:1;
  if(!contactPause)contest(cop,openingDamage);
  return;
 }
 if(fadeEnemy)--fadeEnemy;
 if(tool==Winding)pursuing=true;
 if(safeTicks){
  --safeTicks;approach(stalker.x,24,2);approach(stalker.y,112,2);return;
 }
 if(!pursuing||scoutGone)return;
 auto feet=player.foot();
 if(manhattan(stalker,feet)>16){
  warningTicks=0;
  if(stalker.x!=feet.x)approach(stalker.x,feet.x,1);
  else approach(stalker.y,feet.y,1);
 }else if(++warningTicks>=13)contest(false,0);
}
void trialArt(){
 if(!sentryGone)put(122,112,28,28,passenger(4,9));
 if(!scoutGone){
  int u=stalker.x,v=stalker.y;
  put(u-6,v,12,4,smallContact,-100);
  put(u-14,v-9+(sineLut[(clockTime*4)&255]-128)/66,28,24,
      overheadDrone+672*(warningTicks?(u>player.foot().x?9:10):u>player.foot().x?6:7),90);
  if(warningTicks)text(u-2,v-43,"!",62);
 }else if(fadeEnemy){
  for(int j=0;j<6;++j){
   int t=28-fadeEnemy;
   pixel(stalker.x+(j-3)*t/3,stalker.y-18-(j%2?1:-1)*t/2,j%2?62:87);
  }
 }
}
void trialHud(){
 panel(3,3,234,18,92);text(10,8,"Lv",13);num(25,8,levelTrial);
 text(48,8,"% Change level",86);
 text(162,8,"Hit");num(186,8,initiative::power(loadTime,levelTrial),62);
 text(9,149,contactPause?"Hit!":fadeEnemy?"Scout down!":tool==Winding?"Release ~ to swing":scoutGone&&sentryGone?"All clear!   ^ Reset":"Hold ~ to charge    ^ Help");
}
