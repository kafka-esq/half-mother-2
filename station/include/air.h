#pragma once
// High flight is independent of the floor. A dive needs an empty patch beside the
// player and reserves it until the pilot loses interest or retreats.
struct Flyer {int x,y,height,destX,destY,pause;bool gone;};
Flyer drones[2];
int airCount,idleTime,focusId,yaw[2],cooldown,hoverWait,focusTime;
Pt landing,lastPhoto;
unsigned flightSeed;
unsigned pick(unsigned n){
 flightSeed=flightSeed*1664525u+1013904223u;
 return (flightSeed>>16)%n;
}
bool smallSky(){return room==4||room==escape::Substation;}
void resetAir(){
 flightSeed=0xb14du+frameNo;
 airCount=room==1?2:smallSky()?1:0;
 drones[0]={144,115,52,70,133,0,false};drones[1]={503,132,52,426,110,0,false};
 lastPhoto={-50,0};yaw[0]=yaw[1]=0;idleTime=focusTime=0;focusId=-1;cooldown=55;hoverWait=100+pick(50);
}
bool vacant(Pt p){
 if(smallSky())return p.x>=1&&p.x<=13&&p.y>=6&&p.y<=8;
 // Keep the whole silhouette on screen through the dive, including the bob.
 int sx=p.x*16+8-camX,sy=p.y*16+16-camY;
 if(sx<20||sx>220||sy<80||sy>144)return false;
 // Row 4 is behind the counter. The clerks use columns 17 and 20,
 // and an attendant stands at 21 even when both queue slots are empty.
 if(p.y==5&&p.x>=16&&p.x<=22)return false;
 for(int k=-1;k<=1;k++){
  if(concourseAI::solid({p.x+k,p.y})||crowd.owner({p.x+k,p.y}))return false;
  if(p.y>5&&(concourseAI::solid({p.x+k,p.y-1})||crowd.owner({p.x+k,p.y-1})))return false;
 }
 return true;
}
void claimAir(int state){
 if(room!=1)return;
 for(int dy=0;dy<=(landing.y>5?1:0);dy++){
  for(int dx=-1;dx<=1;dx++){
   Pt tile={landing.x+dx,landing.y-dy};
   if(state||crowd.owner(tile)==254)crowd.mark(tile,0,state);
  }
 }
}
void releaseAir(bool beaten){
 if(focusId>=0){
  claimAir(0);auto& d=drones[focusId];d.gone=beaten;
  d.destX=d.x;d.destY=d.y;d.pause=0;
 }
 focusId=-1;focusTime=idleTime=0;hoverWait=100+pick(50);
}
void startApproach(){
 int best=10000,chosen=-1;
 for(int i=0;i<airCount;i++){
  auto& d=drones[i];if(d.gone||d.height!=52)continue;
  int distance=distanceI(d.x-player.foot().x)+distanceI(d.y-player.foot().y);
  if(distance<best){chosen=i;best=distance;}
 }
 if(chosen<0){cooldown=30;return;}
 // Sometimes a nearby patrol investigates a shorter pause.
 if(idleTime<hoverWait&&(best>72||idleTime!=50||pick(4)))return;
 int side=drones[chosen].x>player.foot().x?1:-1;
 // Always leave at least one unclaimed step towards the drone. The wider
 // search lets the scanner shoot down the fenced aisle from the open hall.
 for(int radius=3;radius<=9;radius++)for(int row:{0,1,-1,-2,2})for(int sign:{side,-side}){
  Pt q={pip.x+sign*radius,pip.y+row};
  if(!vacant(q))continue;
  landing=q;claimAir(254);focusId=chosen;
  auto& d=drones[chosen];d.destX=q.x*16+8;d.destY=q.y*16+16;d.pause=0;return;
 }
 cooldown=15; // Retry after pedestrians have had time to move.
}
void approach(int& v,int goal,int rate){
 if(v<goal)v+=clampI(goal-v,rate);
 else v-=clampI(v-goal,rate);
}
void airTime(){
 if(cooldown)--cooldown;
 if(motionFrame){
  if(focusId>=0){releaseAir(false);cooldown=70;}
  idleTime=0;
 }else if(idleTime<500)++idleTime;
 if(focusId<0&&idleTime>=50&&!cooldown&&distanceI(pip.x-lastPhoto.x)+distanceI(pip.y-lastPhoto.y)>=3)startApproach();
 for(int i=0;i<airCount;i++){
  auto& d=drones[i];if(d.gone)continue;
  if(i!=focusId&&d.height<52){++d.height;continue;}
  if(clockTime%4==0){
   int delta=d.destX-d.x;
   int goal=i==focusId&&d.height<52?(d.x>player.foot().x?-1:1):delta<-16?-2:delta<-3?-1:delta>16?2:delta>3?1:0;
   approach(yaw[i],goal,1);
  }
  if(d.pause){--d.pause;continue;}
  if(d.x!=d.destX||d.y!=d.destY){
   approach(d.x,d.destX,i==focusId?2:1);
   if(i==focusId||clockTime%2==0)approach(d.y,d.destY,1);
  }else if(i==focusId){
   if(d.height>10){--d.height;continue;}
   if(++focusTime==1)FX(cursorfx);
   if(focusTime==16)FX(tickfx);
   if(focusTime==30){lastPhoto=pip;fight(false);return;}
  }else{
   d.pause=15+pick(35);
   d.destX=smallSky()?24+pick(190):36+326*i+pick(295);
   d.destY=smallSky()?104+pick(39):100+pick(91);
  }
 }
}
// The tracking brackets tighten around the target only after landing.
void focusBrackets(){
 if(focusId<0||!focusTime||mode!=FIELD)return;
 int cx=player.foot().x-camX,cy=player.foot().y-camY-14;
 int pad=clampI(10-focusTime/2,10);
 for(int dx:{-1,1})for(int dy:{-1,1}){
  int x=cx+dx*(11+pad),y=cy+dy*(15+pad),c=focusTime>=16?62:118;
  for(int j=0;j<5;j++){pixel(x-dx*j,y,c);pixel(x,y-dy*j,c);}
 }
}
void drawAir(){
 for(int i=0;i<airCount;i++){
  auto& d=drones[i];if(d.gone)continue;
  int bob=(sineLut[(clockTime*3+i*83)&255]-127)/48;
  constexpr int byYaw[]={6,3,0,4,7};
  int pose=byYaw[yaw[i]+2];
  if(i==focusId&&d.height<45){
   bool left=d.x>player.foot().x;
   pose=focusTime>=16?(left?9:10):(left?3:4);
   if(focusTime)bob=0;
  }else if(i!=focusId&&d.height<52)pose=d.height<16?5:8;
  put(d.x-14,d.y-d.height+bob,28,24,overheadDrone+672*pose,500);
  if(i==focusId&&d.height<36)put(d.x-6,d.y,12,4,smallContact,-256);
 }
}
