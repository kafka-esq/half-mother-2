#include "workshop.h"
#include <cassert>
#include <iostream>
using namespace workshop;
int main(){
 assert(inReach({56,112},2,{88,112},67));
 assert(!inReach({56,112},3,{141,112},67));
 assert(inReach({56,112},2,{151,126},160));
 for(bool ball:{true,false})for(int face=0;face<4;face++){
  for(int x=23;x<=165;x+=5)for(int y=78;y<=143;y+=7){
   Magnet m;
   m.reset(x,y);
   m.take();
   for(int t=0;t<24;++t)m.tether({56+t*2,112},face,23,165,ball,t);
   assert(m.held&&!m.pulling);
   auto d=field::direction[face];
   m.release(m.body.left()+d.x*126,m.body.foot()+d.y*126,0,14);
   assert(!m.pulling&&!m.held);
   for(int t=0;t<62;++t){
    m.fly(23,165,ball);
    assert(m.body.left()>=23&&m.body.left()<=165);
    assert(m.body.foot()>=78&&m.body.foot()<=143);
    assert(m.body.elevation()>=0);
   }
   assert(m.body.asleep&&m.body.elevation()==0);
  }
 }
 // Interrupt any frame of the high return. Releasing again resets age
 // and impact count, including when the previous arc has bounced already.
 for(int catchTick=1;catchTick<48;catchTick++){
  Magnet m;m.reset(363,114);m.body.place(363,114,33);
  m.release(272,112,0,19);
  for(int t=0;t<catchTick;++t)m.fly(227,454,true);
  m.take();
  for(int t=0;t<30;++t)m.tether({248,112},2,227,454,true,t);
  assert(m.held&&m.body.left()==279&&m.body.foot()==112);
  m.release(361,114,0,14);
  assert(!m.body.age&&!m.body.impacts&&!m.body.asleep);
 }
 std::cout<<"PASS moving tether, four-way bounds, catches and missed throws\n";
}
