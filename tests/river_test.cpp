// Host tests for both scrolling areas. No GBA headers or ROM required.
#include "river_layout.h"
#include "lookout.h"
#include <array>
#include <cassert>
#include <cstdio>
#include <vector>

namespace {
using namespace waterway;
constexpr Dot cross[]={{1,0},{0,1},{-1,0},{0,-1}};
constexpr int W=1536,H=480;
constexpr int index(int x,int y){return y*W+x;}

void connectivity(bool open){
 // Mark the whole navigable component of the start. The closed gate must
 // isolate exactly the downstream half, never a bay or a stranded landing.
 std::vector<unsigned char> sea(W*H);
 std::vector<Dot> queue;
 int left=0,right=0;
 for(int y=0;y<H;++y)for(int x=0;x<W;++x){
  if(!pass(x,y,open))continue;
  assert(x>=36&&y>=80&&x<=1490&&y<=425);
  if(!open)assert(x<=978||x>=1054);
  ++(x<=978?left:right);
  sea[index(x,y)]=1;
 }
 Hull h;
 assert(sea[index(h.x(),h.y())]);
 queue.push_back({h.x(),h.y()});
 sea[index(h.x(),h.y())]=2;
 for(size_t i=0;i<queue.size();i++){
  auto at=queue[i];
  for(auto dir:cross){
   Dot next{at.x+dir.x,at.y+dir.y};
   auto& cell=sea[index(next.x,next.y)];
   if(cell!=1)continue;
   cell=2;
   queue.push_back(next);
  }
 }
 assert(int(queue.size())==left+(open?right:0));
 for(int j=0;j<3;++j){
  auto d=stops[j],b=beacons[j];
  int expected=(open||j!=2)?2:1;
  assert(sea[index(d.x,d.y)]==expected);
  assert(sea[index(b.x,b.y)]==expected);
  // Be sure a pilot can approach the centre, not just graze the corner.
  for(int i=-6;i<=6;i++){
   assert(sea[index(d.x+i,d.y)]==expected);
   assert(sea[index(b.x+i,b.y)]==expected);
  }
  for(int dx:{-45,-44,0,44,45})for(int dy:{-39,-38,0,38,39})
   assert(landing(d.x+dx,d.y+dy)==((mag(dx)<=44&&mag(dy)<=38)?j:-1));
 }
 assert(sea[index(1464,240)]==(open?2:1));
 for(int y=80;y<=425;++y)for(int x=979;x<=1053;++x)
  assert(pass(x,y,open)==(open&&y>=202&&y<=295));
 assert(pass(978,240,open)&&pass(1054,240,open));
 std::printf("%s gate, %zu reachable river pixels\n",open?"Open":"Closed",queue.size());
}

void cruise(bool fast){
 Hull h;
 bool open=false;
 auto leg=[&](bool axisX,int target){
  auto coord=[&](){return axisX?h.x():h.y();};
  int d=target>=coord()?1:-1;
  // Accelerate from rest, then park at the first refresh on target.
  for(int i=0;i<500&&(target-coord())*d>0;i++){
   int before=coord();
   h.run(axisX?d:0,axisX?0:d,fast,open);
   assert(pass(h.x(),h.y(),open));
   assert((coord()-before)*d>=0&&mag(coord()-before)<=(fast?6:4));
   assert(h.speed()<=(fast?22:14));
  }
  assert(mag(coord()-target)<=(fast?5:3));
  h.stop();
 };
 auto toX=[&](int x){leg(true,x);};
 auto toY=[&](int y){leg(false,y);};
 auto lit=[&](int i){auto b=beacons[i];assert(mag(h.x()-b.x)<=26&&mag(h.y()-b.y)<=22);};
 auto dock=[&](int i){
  assert(landing(h.x(),h.y())==i);
  h.stop();h.u=4*stops[i].x;h.v=4*stops[i].y;
  assert(pass(h.x(),h.y(),open));
 };
 toX(198);toY(115);lit(0);
 toY(296);toX(360);dock(0);
 toX(554);toY(390);lit(1);
 toY(214);toX(862);dock(1);
 toY(244);
 for(int i=0;i<90;i++)h.run(1,0,fast,false);
 assert(h.x()<=978&&h.x()>=973&&!h.speed());
 open=true;
 toX(1100);toY(318);toX(1256);dock(2);
 toX(1374);toY(115);toX(1312);lit(2);
 toX(1374);toY(231);toX(1465);
 assert(h.x()>=1464&&h.y()>=171&&h.y()<=322);
}

void handling(){
 Hull h;
 for(int i=0;i<14;i++)h.run(1,0,true,true);
 assert(h.dx==22&&h.dy==0&&h.look==2);
 h.run(-1,0,true,true);assert(h.dx==0&&h.look==3);
 h.run(-1,0,true,true);assert(h.dx==-2);
 for(int i=0;i<12;i++)h.run(-1,-1,true,true);
 assert(h.dx==-16&&h.dy==-16);
 for(int i=0;i<10;i++)h.run(-1,-1,false,true);
 assert(h.dx==-10&&h.dy==-10);
 for(int i=0;i<8;i++)h.run(0,0,true,true);
 assert(!h.speed());
 // A collision on X must not cancel steering on Y.
 h={258*4,210*4,22,0};
 for(int i=0;i<10;i++)h.run(1,1,true,true);
 assert(h.x()==258&&h.dx==0&&h.y()>225&&h.dy==16);
 // Strike every legal shoreline pixel in each blocked direction, then
 // reverse. Include the extreme subpixel phases at the collision edge.
 int checks=0;
 for(bool open:{false,true}){
  for(int y=80;y<=425;y++)for(int x=36;x<=1490;x++){
   if(!pass(x,y,open))continue;
   for(auto d:cross){
    if(pass(x+d.x,y+d.y,open))continue;
    // An interior point on a thin pocket may only permit lateral travel.
    if(!pass(x-d.x,y-d.y,open))continue;
    for(int sub:{0,3}){
     h={x*4+sub,y*4+sub,d.x*22,d.y*22};
     h.run(d.x,d.y,true,open);
     assert(h.x()==x&&h.y()==y&&!h.speed());
     for(int k=0;k<2;k++)h.run(-d.x,-d.y,true,open);
     assert((x-h.x())*d.x+(y-h.y())*d.y>0);
     assert(pass(h.x(),h.y(),open));
     ++checks;
    }
   }
  }
 }
 assert(checks>10000);
 std::printf("%d collision and reverse checks\n",checks);
}

void explore(int bridge){
 bool reached[30][15]={};
 std::vector<Dot> queue={{1,8}};
 reached[1][8]=true;
 for(size_t i=0;i<queue.size();++i){
  auto p=queue[i];
  for(auto d:cross){
   int x=p.x+d.x,y=p.y+d.y;
   if(!spill::floor(x,y)||reached[x][y])continue;
   if(bridge&&x>=12&&x<=16&&y!=bridge)continue;
   reached[x][y]=true;
   queue.push_back({x,y});
  }
 }
 assert(reached[28][8]&&reached[6][4]&&reached[23][4]);
 for(Dot box:std::array<Dot,2>{{{10,12},{24,9}}}){
  assert(!spill::floor(box.x,box.y));
  for(auto d:cross)assert(reached[box.x+d.x][box.y+d.y]);
 }
 for(int x=0;x<30;x++)for(int y=3;y<15;y++){
  bool allowed=x>0&&x<29&&y>=4&&y<=13&&
    !(x>=7&&x<=9&&y>=8&&y<=9)&&!(x>=20&&x<=22&&y>=7&&y<=8)&&
    !(x==10&&y==12)&&!(x==24&&y==9)&&
    (x<12||x>16||y==6||y==11);
  assert(spill::floor(x,y)==allowed);
  if(bridge&&x>=12&&x<=16&&y!=bridge)allowed=false;
  assert(reached[x][y]==allowed);
 }
}

void scanner(){
 using namespace spill;
 constexpr auto feet=[](int x,int y){return Pos{16*x+8,16*y+16};};
 static_assert(!sight(feet(6,8),feet(10,8)));
 static_assert(!sight(feet(23,7),feet(19,7)));
 static_assert(sight(feet(6,7),feet(10,7)));
 static_assert(sight(feet(19,6),feet(23,6)));
 static_assert(!sight(feet(13,11),feet(14,11)));
 static_assert(sight({232,112},{314,176}));
 static_assert(!sight({232,112},{315,176}));
 static_assert(!sight({232,112},{314,177}));
 for(int x=1;x<=28;++x)
  if(spill::floor(x,11))assert(!sight(feet(x,10),feet(x,11)));
 // Patrol for several loops over an empty bridge. A player using the
 // sheltered route can stop indefinitely without triggering an encounter.
 Watch w;
 int visited=0;
 for(int i=0;i<1800;++i){
  auto old=w;
  assert(!w.tick(feet(14,11),i%2,i));
  assert(mag(w.x-old.x)<=1&&mag(w.y-old.y)<=1&&!w.alarm);
  visited|=1<<w.way;
 }
 assert(visited==31);
 for(bool dash:{false,true}){
  w={};w.grace=0;
  Pos hero=feet(16,6);
  int duration=dash?19:55;
  for(int i=1;i<=duration;++i){
   assert(w.tick(hero,dash,i)==(i==duration));
   assert(w.alt>=13&&w.alt<=32);
  }
  assert(w.alarm==55);
  int previous=w.alarm;
  assert(!w.tick(feet(15,11),false,1)&&w.alarm==previous-4);
  w.lose();
  assert(w.alarm==0&&w.grace==165);
  for(int i=1;i<165;i++)assert(!w.tick({w.x,w.y},true,i)&&!w.alarm);
  assert(w.alt==32);
 }
}
}

int main(){
 connectivity(false);connectivity(true);
 cruise(false);cruise(true);handling();
 explore(0);explore(6);explore(11);scanner();
 std::puts("PASS river navigation, spillway traversal and scanner behaviour");
}
