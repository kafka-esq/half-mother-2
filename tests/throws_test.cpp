#include "workshop.h"
#include <cassert>
#include <iostream>
using namespace precision;

void range(){
 Aim a;
 int last=0;
 for(int t=1;t<500;++t){
  a.hold();
  assert(a.active()&&a.full()==(t>=24));
  assert(a.reach(1,5)>=last&&a.reach(1,5)<=5);
  if(t<=4)assert(a.reach(1,5)==1&&a.reach(16,126)==16);
  if(t==14)assert(a.reach(1,5)==3);
  if(t>=24)assert(a.reach(1,5)==5&&a.reach(16,126)==126);
  last=a.reach(1,5);
  for(int x=6;x<=10;++x){
   int iron=ironTile(a,x,1,false);
   assert(iron<=12&&iron>=x+2);
   if(a.full())assert(iron==12);
   for(int d:{-1,1}){
    int byHand=ironTile(a,x,d,true);
    assert(byHand>=6&&byHand<=12&&field::absI(x-byHand)<=2);
   }
  }
 }
 a.clear();assert(!a.active()&&a.reach(1,5)==1);
 assert(ironTile(a,6,1,false)==9&&ironTile(a,8,-1,true)==7);
}

void grids(){
 Tile from{6,6};
 for(int face=0;face<4;++face)for(int n=1;n<=5;++n){
  for(int i=1;i<=6;++i)for(auto type:{Blocked,Bin,Officer}){
   auto hit=field::step(from,face,i);
   auto goal=trace(from,face,n,[&](Tile p){return p==hit?type:Ground;});
   int expected=i>n?n:type==Blocked?i-1:i;
   assert(goal.at==field::step(from,face,expected));
   assert(goal.hit==(i>n?Ground:type==Blocked&&i>1?Ground:type));
  }
  // The first bounce must claim the indicated cell, even when the
  // hand and the destination have an awkward fixed-point separation.
  auto dest=foot(field::step(from,face,n));
  for(int h:{1,3,5,9,17})for(int dx:{-6,0,6}){
   kinetics::Body b;
   b.place(foot(from).x+dx,foot(from).y,h);
   b.launch(dest.x,dest.y,0,6+n);
   for(int j=1;j<6+n;++j)assert(!b.step(102));
   assert(b.step(102)&&b.left()==dest.x&&b.foot()==dest.y);
  }
 }
 auto blocked=trace(from,2,5,[](Tile p){
  return p.x==7?Blocked:p.x==8?Bin:Ground;
 });
 assert(blocked.hit==Blocked&&blocked.at==from);
}

void physics(){
 auto solid=[](int x,int y){return x>=339||(workshop::dist(x-315)<23&&workshop::dist(y-110)<22);};
 int count=0;
 for(int face=0;face<4;++face)for(int x:{20,84,139,215,288,336})
 for(int y:{78,95,112,133,143})for(bool light:{false,true}){
  workshop::Magnet m;m.reset(x,y);m.take();
  for(int t=0;t<16;++t)m.tether({x,y},face,10,470,light,t);
  for(int t=1;t<=26;++t){
   m.aim.hold();
   auto q=field::step({m.body.left(),m.body.foot()},face,m.aim.reach(16,236));
   workshop::Arc arc{q.x,q.y,light?14:12};
   auto shown=m.firstContact(arc,10,470,light,solid);
   assert(m.held&&m.aim.active()&&!m.body.age&&!m.body.impacts);
   auto live=m;
   live.launch(arc);
   assert(!live.aim.active()&&!live.held);
   int step=0;
   for(;;){
    assert(++step<=arc.ticks);
    bool hit=live.fly(10,470,light);
    auto& b=live.body;
    if(!hit&&!solid(b.left(),b.foot()))continue;
    assert(shown.x==b.left()&&shown.y==b.foot());
    ++count;break;
   }
  }
  m.reset(x,y);assert(!m.held&&!m.aim.active());
 }
 std::cout<<"PASS four-way traces, tap and cap, mass limits and "<<count<<" first contacts\n";
}
void cursorSweep(){
 for(int face=0;face<4;face++){
  Aim aim; Cursor reticle;
  Tile origin{120,90},old=field::step(origin,face,16);
  for(int t=1;t<=31;++t){
   aim.hold();
   Tile sweep=track(origin,face,aim.reach(16,80),80);
   Tile pin=field::step(origin,face,16*aim.reach(1,5));
   auto shown=reticle.advance(sweep,face,t);
   assert(shown==sweep);
   assert(field::absI(pin.x-shown.x)+field::absI(pin.y-shown.y)<=8);
   int delta=field::absI(shown.x-old.x)+field::absI(shown.y-old.y);
   if(t>4&&t<=24)assert(delta>=3&&delta<=4);
   else assert(!delta);
   old=shown;
  }
  Tile dest=field::step(origin,face^1,80);
  int remaining=160;
  for(int t=32;t<=36;++t){
   auto shown=reticle.advance(dest,face^1,t);
   int gap=field::absI(dest.x-shown.x)+field::absI(dest.y-shown.y);
   assert(gap<remaining);remaining=gap;
  }
  assert(!remaining);
  assert(reticle.advance(origin,face,45)==origin);
 }
 std::cout<<"PASS reticle precision, 3-4 px steps, settled cap, four-way turns, interrupted aim\n";
}
int main(){range();grids();physics();cursorSweep();}
