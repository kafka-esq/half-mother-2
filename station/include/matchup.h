#pragma once
#include "intent.h"
// Armour stops projectiles. Reach limits close attacks. The interruption
// threshold is the stability of a moving assembly, independent of HP.
namespace matchup {
struct Profile {int hp,reachPenalty,armour,stability;};
constexpr Profile file(enemy_intent::Kind k){
 using enemy_intent::Kind;
 return k==Kind::Antlion?Profile{32,0,8,2}:
        k==Kind::Zombie?Profile{26,-2,5,2}:
        k==Kind::Runner?Profile{31,2,0,3}:
        k==Kind::Carrier?Profile{54,0,10,4}:
        k==Kind::Officer?Profile{34,2,8,4}:
        k==Kind::Manhack?Profile{36,0,16,2}:Profile{24,3,0,4};
}
constexpr int primary(Profile f,bool gun){return gun?24-f.armour:11-f.reachPenalty;}
// The guard's low stance sheds buckshot. A stopped charge cracks the
// stance for a single action. A single hit is still useful at all times.
constexpr int guardDamage(bool exposed,bool gun,bool buck){
 return exposed?(gun?(buck?36:24):18):(gun?(buck?14:10):11);
}
constexpr enemy_intent::Move guardNext(enemy_intent::Move move,bool stopped){
 using enemy_intent::Move;
 if(move==Move::Breath)return Move::Ram;
 if(stopped||move==Move::Sting)return Move::Breath;
 return Move::Sting;
}
enum Flight{Strafe, Mines, Vent};
enum Fire{Burst,Bank,Sweep};
constexpr int flight(int turn,int life,int previous){
 if(life<=48&&previous==Vent)return Strafe;
 return life>48?(turn%3==0?Strafe:turn%3==1?Mines:Vent):
  (turn%4==0||turn%4==2)?Mines:turn%4==1?Strafe:Vent;
}
struct Exchange{int dealt,taken;};
constexpr Exchange plan(int choice,int move,bool primed,bool coil,bool plating){
 // A bank stores speed for the next salvo. A strafe goes wide on the
 // turn you bank. A chain of bombs carries splash back up to the bay.
 int dealt=choice==Bank?0:choice==Sweep?(move==Mines?26:6):move==Vent?23:15;
 int taken=move==Strafe?(choice==Bank?0:11):move==Mines?(choice==Sweep?0:9):0;
 return {dealt+(dealt?(primed?8:0)+(coil?4:0):0),taken-(taken&&plating?4:0)};
}
}
