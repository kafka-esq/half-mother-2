#include "station_layout.h"
#include <cstdio>
#include <cassert>
using namespace concourseAI;
int main(){
 People ps;ps.reset(plan,{2,6});
 Tile last[count];int stops[count]={};
 for(int i=0;i<count;i++)last[i]=ps.walkers[i].leg.foot();
 for(int t=0;t<6000;t++){
  ps.update(plan);
  for(int i=0;i<count;i++){
   auto& w=ps.walkers[i];auto p=w.leg.foot();
   int dx=p.x-last[i].x,dy=p.y-last[i].y;
   assert(absI(dx)+absI(dy)<=1);
   if(dx||dy)assert(dx==direction[w.heading].x&&dy==direction[w.heading].y);
   if(w.turn==4)stops[i]++;
   last[i]=p;
   for(int x=0;x<=jobs[i].cart;x++){
    assert(ps.owner(step(w.leg.from,West,x))==i+2);
    assert(ps.owner(step(w.leg.to,West,x))==i+2);
   }
  }
 }
 for(int i=0;i<count;i++)assert(stops[i]>0);
 for(int i=0;i<count;i++)printf("agent %d visits %d last %d,%d\n",i,stops[i],last[i].x,last[i].y);
}
