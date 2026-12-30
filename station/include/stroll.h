#pragma once
// At the station the feet move in pixels. Logical cells remain 16 px wide,
// so conversation, door triggers and the crowd use the same address space.
// Only cells touched by the player's narrow shoe footprint are claimed.
bool strolling(){return room<2||room==4;}
int diagPhase;
struct Shoes {
 Pt tiles[4];int count=0;
 bool covers(Pt t)const{
  for(int i=0;i<count;i++)if(tiles[i]==t)return true;
  return false;
 }
 void add(Pt t){if(!covers(t))tiles[count++]=t;}
};
Pt nearestCell(Pt feet){return {feet.x/16,(feet.y-8)/16};}
Shoes footprint(Pt feet){
 Shoes m;
 for(int x:{-6,6})for(int y:{-5,5})m.add(nearestCell({feet.x+x,feet.y+y}));
 return m;
}
bool clearStep(Pt at){
 Shoes m=footprint(at);
 for(int i=0;i<m.count;++i){
  Pt t=m.tiles[i];
  if(obstacle(t))return false;
  if(room==1&&crowd.owner(t)>1){crowd.ask(crowd.owner(t));return false;}
 }
 return true;
}
void stroll(int f){
 const Pt old=player.foot();
 const int exit=room==0?25:room==1?43:13;
 int x=keypad::right_held()?2:keypad::left_held()?3:-1;
 int y=keypad::up_held()?1:keypad::down_held()?0:-1;
 if(dash.running&&x<0&&y<0&&dash.angle>=0){x=2+(dash.angle&1);y=dash.angle/2;}
 if(x<0&&y<0){if(f<2)y=f;else x=f;}
 if(x==2&&pip.x==exit&&pip.y==6&&old.x>=16*exit+6){
  if(!room)begin(5,5);else if(room==1)begin(11,11);else enter(5);
  return;
 }
 if(room==1)crowd.ask(0);
 stride=dash.running?4:2;
 bool angled=x>=0&&y>=0;
 int dx=x<0?0:(x==2?1:-1),dy=y<0?0:(y==0?1:-1);
 // 181/256 approximates the projection onto each axis at 45 degrees.
 if(angled)diagPhase+=181*stride;else diagPhase=0;
 int n=angled?diagPhase>>8:stride;diagPhase&=255;
 Pt to=old;
 bool eastWest=dx&&clearStep({old.x+n*dx,old.y});
 bool vertical=dy&&clearStep({old.x,old.y+n*dy});
 if(eastWest)to.x+=n*dx;
 if(vertical&&(!eastWest||clearStep({to.x,old.y+n*dy})))to.y+=n*dy;
 if(to==old){face=f;dash.reset();return;}
 diagonalPose=to.x!=old.x&&to.y!=old.y?2*y+(x-2):-1;
 dash.angle=diagonalPose;
 face=to.x!=old.x?x:y;
 if(room==1){
  Shoes a=footprint(old),b=footprint(to);
  for(int i=0;i<a.count;i++)if(!b.covers(a.tiles[i]))crowd.mark(a.tiles[i],0,0);
  for(int i=0;i<b.count;i++)crowd.mark(b.tiles[i],0,1);
 }
 pip=nearestCell(to);
 player.reset(pip,face);
 player.offset={to.x-(pip.x*16+8),to.y-(pip.y*16+16)};
 motionFrame=true;gait=(gait+stride)%48;
}
