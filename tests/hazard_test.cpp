#include <cassert>
#include <cstdio>
#include <queue>
#include <array>
#include "hazard_layout.h"
#include "matchup.h"
int main(){
 using namespace locks;
 using namespace matchup;
 using enemy_intent::Kind;
 for (int i=0;i<=Dam;i++){
  auto p=pier(i);assert(nearby(p.x,p.y)==i);
  assert(clear(p.x,p.y,Raised|Breach|Mounted|Fallen|Sluice));
 }
 // Flood the complete surveyed waterway independently for every gate state.
 // Each newly unlocked segment exposes a reachable next objective.
 for (auto flags:{0,1,2,3,11,43,171,427}){
  static bool seen[width][height];
  for(auto& row:seen)for(auto& p:row)p=false;
  std::queue<Dot> q;q.push(pier(Barn));
  while(!q.empty()){
   auto [x,y]=q.front();q.pop();
   if(seen[x][y]||!clear(x,y,flags))continue;
   seen[x][y]=true;
   q.push({x-1,y});q.push({x+1,y});q.push({x,y-1});q.push({x,y+1});
  }
  for(int i=Barn;i<=Dam;++i){
   auto d=pier(i);
   bool opens=i<=Float|| (i==Post&&((flags&Raised)==Raised)) ||
              (i>=Nest&&i<=Hulk&&(flags&Breach)) || (i==Dam&&(flags&Mounted));
   assert(seen[d.x][d.y]==opens);
  }
  assert(seen[2620][240]==bool(flags&Sluice));
 }
 assert(primary(file(Kind::Manhack),false)>primary(file(Kind::Manhack),true));
 assert(primary(file(Kind::Officer),true)>primary(file(Kind::Officer),false));
 assert(primary(file(Kind::Scanner),true)==file(Kind::Scanner).hp);
 for(int config=0;config<4;++config)for(int strategy=0;strategy<2;++strategy){
  int life=96,health=48,turn=0,m=Strafe;bool banked=false;
  while(life>0&&turn<12){
   int action=strategy?(m==Mines?Sweep:m==Strafe?matchup::Bank:Burst):Burst;
   auto hit=plan(action,m,banked,config&1,config&2);
   life-=hit.dealt;if(life>0)health-=hit.taken;
   banked=action==matchup::Bank;
   int after=flight(++turn,life,m);assert(m!=Vent||after!=Vent);m=after;
  }
  assert(life<=0);
  assert(health>0&&(!strategy||health==48));
  printf("Config %d, strategy %d, %d turns, %d HP left\n",config,strategy,turn,health);
 }
 puts("PASS seven reachable berths, mandatory gates, weapon profiles, four boss loadouts");
}
