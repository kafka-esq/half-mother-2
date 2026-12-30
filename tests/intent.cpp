// Host-side simulation of worst-case HP loss. No pickups, no incidental
// combo hits, and enough time between turns for HP counters to settle.
#include "intent.h"
#include "sound_battle.h"
#include <cassert>
#include <cstdio>
#include <initializer_list>

using namespace enemy_intent;
constexpr int health(Kind who){
 return who==Kind::Officer?34:who==Kind::Manhack?36:24;
}
constexpr int attrition(Kind who,bool guard=false,bool surprise=false){
 int loss=0;
 Move move=first(who,surprise);
 for(int hp=health(who)-sound_battle::strike(1);hp>0;hp-=sound_battle::strike(1)){
  loss+=incoming(move,1,guard);
  move=next(who,move,power(move)&&guard);
 }
 return loss;
}
int main(){
 static_assert(attrition(Kind::Officer)==18);
 static_assert(attrition(Kind::Manhack)==13);
 static_assert(attrition(Kind::Scanner)==5);
 static_assert(attrition(Kind::Officer)+attrition(Kind::Manhack)+attrition(Kind::Scanner)==36);
 static_assert(first(Kind::Officer,true)==Move::Caught);
 static_assert(next(Kind::Manhack,Move::Clip,false)==Move::Spin);
 static_assert(next(Kind::Manhack,Move::Clip,true)==Move::Coast);
 static_assert(next(Kind::Officer,Move::Sweep,true)==Move::Recharge);
 static_assert(next(Kind::Scanner,Move::Focus,false)==Move::Flash);
 for(auto who:{Kind::Officer,Kind::Manhack,Kind::Scanner}){
  assert(attrition(who,true)<=2);
  assert(attrition(who,false,true)<=attrition(who));
  Move move=first(who,true);
  for(int i=0;i<8;++i){
   assert(*forecast(move));
   assert(contact(move)>=20&&contact(move)<40);
   for(int hits=1;hits<=sound_battle::limit;++hits){
    int risk=hits>=4?0:power(move);
    assert(incoming(move,hits,false)==risk);
    assert(incoming(move,hits,true)==(risk?1:0));
   }
   if(power(move)){
    assert(*impact(move));
    assert(power(next(who,move,true))==0);
   }
   move=next(who,move,false);
  }
 }
 std::puts("PASS enemy tells, reaction windows, and A-only survival at 12/48 HP");
}
