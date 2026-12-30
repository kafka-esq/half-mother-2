#include "escape_layout.h"
#include <cassert>
#include <cstdio>
#include <initializer_list>
using namespace escape;

static void schedule(Scene scene){
 const auto& plan=route(scene);
 People crowd;crowd.reset(plan,{1,6});
 int visits[2][4]{};
 for(int tick=0;tick<6000;++tick){
  Tile last[]={crowd.walkers[0].leg.foot(),crowd.walkers[1].leg.foot()};
  int goals[]={crowd.walkers[0].goal,crowd.walkers[1].goal};
  crowd.update(plan);
  for(int i=0;i<2;++i){
   const auto& w=crowd.walkers[i];
   auto p=w.leg.foot();
   assert(p==last[i]||p==step(last[i],w.heading));
   assert(crowd.owner(w.leg.from)==i+2&&crowd.owner(w.leg.to)==i+2);
   if(w.goal!=goals[i]){ // A second stop on the same tile needs no new step.
    int stop=goals[i];
    assert(w.leg.from==plan.jobs[i].stops[stop].at);
    ++visits[i][stop];
   }
  }
 }
 for(int i=0;i<2;++i)
  for(int j=0;j<plan.jobs[i].count;++j)assert(visits[i][j]>=2);
}

// Walk up to the north-facing trigger. districtAction checks it before collision.
static bool traverse(Scene scene,int stride,int tick=0){
 Tile at{1,scene==Loft?5:6};
 assert(!blocked(scene,at));
 People crowd;
 if(populated(scene))crowd.reset(route(scene),at);
 bool hit=false;
 auto go=[&](Heading heading,int count){
  while(count--){
   Step leg;leg.start(at,heading);
   assert(!blocked(scene,leg.to));
   if(populated(scene)){
    for(int wait=0;crowd.owner(leg.to);++wait){
     assert(wait<240);
     crowd.ask(crowd.owner(leg.to));crowd.update(route(scene));
    }
    crowd.ask(0);crowd.mark(leg.to,0,1);
   }
   while(leg.active()){
    leg.advance(stride);
    if(populated(scene)){
     if(!leg.active())crowd.mark(at,0,0);
     crowd.update(route(scene));
     assert(crowd.owner(leg.to)==1);
    }
    auto p=leg.foot();
    if(scene==Roof&&exposed(tick%period,p.x,p.y))hit=true;
    ++tick;
   }
   at=leg.to;
  }
 };
 if(scene==Yard){go(East,10);go(North,2);assert((step(at,North)==Tile{11,3}));}
 if(scene==Apartment){go(East,11);go(North,2);assert((step(at,North)==Tile{12,3}));}
 if(scene==Roof){go(South,1);go(East,12);go(North,2);assert((step(at,North)==Tile{13,4}));}
 if(scene==Loft){
  go(South,1);go(East,6);assert(at.x==7); // Rescue at rest, then follow the guide.
  go(East,3);go(North,1);assert((step(at,North)==Tile{10,4}));
 }
 return !hit;
}

int main(){
 schedule(Yard);schedule(Apartment);
 for(int t=0;t<period;++t){
  bool fire=t>=80&&t<108;
  assert(exposed(t,112,116)==fire&&exposed(t,143,128)==fire);
  assert(!exposed(t,111,128)&&!exposed(t,144,128)&&!exposed(t,120,115));
 }
 for(int stride:{2,4}){
  assert(traverse(Yard,stride)&&traverse(Apartment,stride)&&traverse(Loft,stride));
  int safe=0;
  for(int t=0;t<period;++t)safe+=traverse(Roof,stride,t);
  // A 32-pixel crossing overlaps a 28-tick burst on 28 + crossing - 1 starts.
  assert(safe>0&&safe==period-(28+32/stride-1));
  printf("Roof stride %d: %d/%d safe starts\n",stride,safe,period);
 }
}
