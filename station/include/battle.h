#pragma once
#include <maxmod.h>
#include "sound_battle.h"
#include "matchup.h"
// Sampling the controller here gives a single-frame tap a timestamp even if
// the CPU is still drawing. Maxmod calls this before advancing the mixer.
volatile int pulseTick,edgeTicks[8],writeHead;
volatile bool listening;
// L is sampled like A. Even a tap between two slow frames counts. The
// window opens when the chain ends and closes on the enemy's contact cel.
volatile bool guardWindow,guardReady;
// A late *edge* earns the reversal. A held guard is still the safe bet.
// Timestamp in display refreshes so a busy animation cannot shorten the catch.
volatile unsigned guardStamp,displayTick;
volatile bool freshGuard;
bool reversed,banked;
int bankHeal,choiceAge;
volatile bool bankEdge;
int readHead;
int foe,base,target,turn,hits,damage,stun,beatDue,hitAge,hitValue,hitTick,encounter,returnLight,ammo;
bool patrol,blade,win,ran,shooting,early,hasPistol;
enemy_intent::Kind enemyKind;
enemy_intent::Move enemyMove;
bool guarded,interrupted;
bool critical,focusReady,bracing,sipping,shotgunBlast;
int healed,battleAge;
bool cascadeMoment(){return (critical&&hits==1)||hits==sound_battle::limit;}
void clearAction(){
 reversed=banked=false;bankHeal=0;freshGuard=false;bankEdge=false;
 critical=bracing=sipping=shotgunBlast=shooting=early=false;
 healed=hits=damage=stun=hitAge=hitValue=0;
}
int impactAge(){return enemy_intent::contact(enemyMove);}
// The odometer starts on actual contact, never on a global frame boundary.
// Using half-ticks keeps the same fractional progress when L changes state.
int reelPhase,listenTick;
bool hearing,braking;
bool finishedBlow(){
 return mode==RHYTHM&&damage>=foe;
}
bool rolling(){
 return hp>target&&!win&&!ran&&!finishedBlow();
}
// Sound the HEV monitor only on a real crossing, including across XM wrap.
// It follows the track while the player holds R. No track seek or free hits.
void monitorBeat(){
 int now=pulseTick;
 bool active=(mode==FIGHT&&selected==0)||(mode==RHYTHM&&!shooting);
 bool wants=active&&keypad::r_held();
 if(wants&&hearing&&sound_battle::phase(now)<sound_battle::phase(listenTick)){
  bn::sound_items::stepfx.play(bn::fixed(0.96),bn::fixed(1.38),0);
 }
 hearing=wants;
 listenTick=now;
}
void sampleBeat(){
 static bool held,heldL,heldB;
 displayTick=displayTick+1;bool l=!(IO(0x130)&512);
 bool a=!(IO(0x130)&1),b=!(IO(0x130)&2);
 if(listening){
  int stamp=((mmGetPosition()*64+mmGetPositionRow())*3+mmGetPositionTick())%768;
  pulseTick=stamp;
  if(guardWindow&&l){
   // A fresh, single commitment. Repeated early presses cannot fish for a parry.
   if(!heldL&&!guardReady){freshGuard=true;guardStamp=displayTick;}
   guardReady=true;
  }
  if(b&&!heldB)bankEdge=true;
  if(a&&!held){int w=writeHead;edgeTicks[w]=stamp;writeHead=(w+1)&7;}
 }
 held=a;heldL=l;heldB=b;
}
#include "hunt.h"
void hazardReturn();
void trialReturn();
void kanalReturn();
void fight(bool cop,bool saw=false,bool surpriseAttack=false){
 listening=false;guardWindow=false;guardReady=false;
 clearAction();battleAge=choiceAge=0;focusReady=false;
 hunterFight=false;patrol=cop;blade=saw;ran=win=shooting=false;
 using enemy_intent::Kind;
 enemyKind=saw?Kind::Manhack:cop?Kind::Officer:Kind::Scanner;
 foe=base=matchup::file(enemyKind).hp;target=hp;turn=hits=damage=stun=encounter=0;
 reelPhase=listenTick=0;hearing=braking=false;
 if(!armed){mode=INTERLUDE;FX(wash);return;}
 guardWindow=false;guardReady=false;guarded=interrupted=false;
 enemyMove=enemy_intent::first(enemyKind,surpriseAttack);
 if(saw){BED(impeller);}else{BED(pursuit);}selected=0;mode=FIGHT;
 note=enemy_intent::forecast(enemyMove);
 readHead=writeHead;listening=true;foley17::enter();
}
namespace coast {extern bool flying;void returnFromFight();void airCombat();}
bool arsenal(){return room==escape::Raven||room==escape::Highway||room==escape::LowTide;}
namespace raven {void returnFromFight();bool armedShot();int shells();void spend();void swap();}
bool gunAvailable(){return hasPistol&&(ammo>0||(arsenal()&&raven::shells()>0));}
namespace late17 { bool guardFight(); }
bool guardOpen(){return late17::guardFight()&&enemyMove==enemy_intent::Move::Breath;}
int breakCount(){return late17::guardFight()?3:matchup::file(enemyKind).stability;}
int primaryDamage(bool gun){
 if(late17::guardFight())return matchup::guardDamage(guardOpen(),gun,raven::armedShot());
 auto profile=matchup::file(enemyKind);
 if(arsenal()&&gun&&raven::armedShot()){
  // Buckshot breaks a leap, but only grazes the crabs on a carrier.
  return enemyKind==enemy_intent::Kind::Antlion?32:enemyKind==enemy_intent::Kind::Runner?35:enemyKind==enemy_intent::Kind::Carrier?22:28;
 }
 return matchup::primary(profile,gun);
}
namespace tide { void returnFromFight(); }
namespace late17 { bool active(); void resume(); }
int clearIris;
bool bug17(){return enemyKind==enemy_intent::Kind::Antlion;}
void leaveFight(){
 listening=false;guardWindow=false;
 clearIris=hunterFight?0:7;
 if(room==escape::LowTide){if(late17::active())late17::resume();else tide::returnFromFight();}
 else if(room==escape::Highway)coast::returnFromFight();
 else if(room==escape::Raven)raven::returnFromFight();
 else if(room==escape::Arena){BED(air);trialReturn();}
 else if(room==escape::Hazard)hazardReturn();
 else if(room>=escape::Rail&&room<=escape::Reach)kanalReturn();
 else{
  if(room==1||room==4){SCORE(arrival);}else{BED(air);}
  if(patrol){cleared=true;carrying=0;guardY=(pip==Pt{11,7}?5:7);retreat=16;}
  else{releaseAir(win);cooldown=420;}
 }
 mode=FIELD;
}
void resolve(){
 foe-=damage;win=foe<=0;delay=win?88:50;stun=0;
 interrupted=guarded=false;
 guardWindow=false;guardReady=false;
 if(win){foe=0;note=bug17()?"It tunnels back into the sand!":room==escape::Raven?"The headcrab loses its grip.":blade?"The blades fly apart!":patrol?"The officer drops his baton!":"The scanner shorts out!";FX(hitfx);}
 else if(!enemy_intent::power(enemyMove)){
  note=enemy_intent::forecast(enemyMove);
 }else if(hits>=breakCount()){
  interrupted=true;
  note="Combo! The attack is interrupted.";FX(ding);
 }else{
  stun=enemy_intent::power(enemyMove);
  freshGuard=false;guardReady=bracing||keypad::l_held();guardWindow=true;
  note=arsenal()?enemy_intent::forecast(enemyMove):blade?"The blades close in!":patrol?"The baton crackles!":"The lens flares!";
 }
 if(sipping)note="The tea is still warm.";
 if(bracing)note=stun?"Gordon plants his feet.":"Nothing to catch this time.";
 ++turn;mode=RESULT;
}
void enemyContact(){
 guardWindow=false;
 guarded=guardReady;
 reversed=guarded&&!bracing&&freshGuard&&displayTick-guardStamp<=11;
 stun=reversed?0:enemy_intent::incoming(enemyMove,hits,guarded);
 target-=stun;
 if(reversed){
  focusReady=true;
  note="Reversal!";foley17::counter();
 }else if(bracing){
  focusReady=true;
  note="The crowbar hums in your hands.";
  foley17::guard();FX(ding);
 }else if(guarded){
  note=bug17()?"You turn aside the claws!":room==escape::Raven?"You catch it on the crowbar!":patrol?"You parry the blow!":blade?"You deflect the blades!":"You shield your eyes!";
  foley17::guard();
 }else{
  note=enemy_intent::impact(enemyMove);
  if(room==escape::Raven||bug17())FX(growl);else if(patrol)FX(zap);else if(blade)FX(cutter);else FX(shutter);
 }
}
void strikeNow(){
 ++hits;hitAge=0;hitTick=pulseTick;
 hitValue=hits==1?primaryDamage(shooting):sound_battle::strike(hits);
 if(critical&&hits==1)hitValue*=2;
 damage+=hitValue;
 if(cascadeMoment()){FX(crack);}
 if(shooting){
  if(arsenal()&&raven::armedShot()){raven::spend();FX(buckshot);}
  else{--ammo;FX(sidearm);}
 }
 else if(hits==1)foley17::strike();
 else {
  constexpr int pitch[8]={100,112,119,133,150,159,178,200};
  bn::sound_items::chime.play(1,bn::fixed(pitch[(hits-2)%8])/100,0);
  if(hits==16)FX(ding);
 }
}
void combat(){
 ++battleAge;
 if(mode==FIGHT)++choiceAge;

 if(room==escape::Highway&&coast::flying){coast::airCombat();return;}
 if(hunterFight){gunCombat();return;}
 if(mode==INTERLUDE){
  ++encounter;
  if(encounter==26){if(patrol)FX(rattle);else FX(cursorfx);}
  if(encounter==52){if(patrol)FX(wash);else FX(tickfx);}
  if(encounter==68){if(room==escape::Raven||bug17())FX(growl);else if(patrol)FX(zap);else FX(shutter);}
  if(encounter==78){
   if(patrol){cleared=true;carrying=0;guardY=(pip==Pt{11,7}?5:7);retreat=16;}
   else{releaseAir(false);cooldown=420;}
   returnLight=16;mode=FIELD;
  }
  return;
 }
 if(mode!=RESULT||(!win&&!ran)){
  monitorBeat();
  braking=rolling()&&(keypad::l_held()||bracing);
  if(rolling()){
   reelPhase+=braking?1:2;
   if(reelPhase>=16){--hp;reelPhase=hp==target?0:reelPhase-16;}
  }
  if(hp<=0){mode=DOWN;listening=false;guardWindow=false;ping(720,7);return;}
 }
 if(mode==RESULT){
  if(guardWindow&&delay==47&&enemyMove==enemy_intent::Move::Ram)FX(rattle);
  if(guardWindow&&delay==56-impactAge()&&!guardReady)
   bn::sound_items::clickfx.play(bn::fixed(0.68),bn::fixed(1.55),0);
  if(guardWindow&&delay==51-impactAge())enemyContact();
  if((win||ran)&&delay==12)foley17::exit();
  if(win&&delay==(patrol?48:65)){if(room==escape::Raven)FX(rattle);else if(patrol)FX(tin);else FX(shortout);}
  if(--delay<=0){
   if(win||ran){leaveFight();return;}
   enemyMove=late17::guardFight()?matchup::guardNext(enemyMove,guarded||interrupted):
             enemy_intent::next(enemyKind,enemyMove,guarded||interrupted);
   readHead=writeHead;mode=FIGHT;choiceAge=0;note=enemy_intent::forecast(enemyMove);
   if(arsenal()&&!raven::shells()&&raven::armedShot())raven::swap();
   if(arsenal()&&!ammo&&!raven::armedShot()&&raven::shells())raven::swap();
   if(selected>=2||(selected==1&&!gunAvailable()))selected=0;
   bracing=sipping=critical=false;
  }return;
 }
 if(mode==RHYTHM){
  hitAge=sound_battle::wrap(pulseTick-hitTick)*5/4;
  if(shooting||hits==sound_battle::limit){if(hitAge>=(hits==sound_battle::limit?30:16))resolve();return;}
  // Close the chain voluntarily. Two live hits can be converted into
  // a little recovery. A kill may be sealed immediately without waiting.
  bool close=bankEdge;
  bankEdge=false;
  if(close&&((hits>=2&&target<48)||damage>=foe)){
   banked=true;
   if(damage<foe){
    bankHeal=hits*2<48-target?hits*2:48-target;
    target+=bankHeal;
    if(target>=hp){hp=target;reelPhase=0;}
    FX(coil);
   }
   resolve();return;
  }
  int t=pulseTick;bool pressed=readHead!=writeHead;
  if(pressed){t=edgeTicks[readHead];readHead=(readHead+1)&7;}
  using namespace sound_battle;
  switch(judge(t,beatDue,pressed)){
  case Hit:strikeNow();beatDue=wrap(beatDue+period);break;
  case Waiting:break;
  default:early=difference(t,beatDue)<0;resolve();break;
  }
  return;
 }
 if(arsenal()&&keypad::r_pressed()&&selected==1&&ammo&&raven::shells()){raven::swap();FX(clickfx);}
 int beforeChoice=selected;
 constexpr int commands=5;
 if(keypad::left_pressed()||keypad::up_pressed()){selected=(selected+commands-1)%commands;ping(1650);}
 if(keypad::right_pressed()||keypad::down_pressed()){selected=(selected+1)%commands;ping(1650);}
 if(keypad::b_pressed())selected=commands-1;
 if(selected!=beforeChoice)choiceAge=0;
 if(readHead!=writeHead){
  int pressedAt=edgeTicks[readHead];readHead=writeHead;
  if((selected==1&&!gunAvailable())||(selected==3&&(!tea||target>=48))){FX(clickfx);return;}
  clearAction();
  if(selected==2||selected==3){
   bracing=selected==2;sipping=!bracing;
   if(sipping){
    // Apply the dose to the balance after outstanding damage, including
    // overkill. Only the excess appears on top of the rolling display.
    --tea;healed=target<=24?24:48-target;target+=healed;
    if(target>=hp){hp=target;reelPhase=0;}
    FX(ding);
   }else FX(tickfx);
   resolve();return;
  }
  if(selected==commands-1){
   ran=true;delay=38;mode=RESULT;FX(closefx);
   note=bug17()?"You outrun the shifting sand.":room==escape::Raven?"You slip past the reaching hands.":patrol?"You duck under the baton and run!":"You slip out of its sights.";return;
  }
  shooting=selected==1;
  shotgunBlast=shooting&&arsenal()&&raven::armedShot();
  critical=!shooting&&focusReady;
  if(critical)focusReady=false;
  mode=RHYTHM;beatDue=sound_battle::after(pressedAt);strikeNow();
 }
}
