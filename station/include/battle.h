#pragma once
#include <maxmod.h>
#include "sound_battle.h"
// Sampling the controller here gives a single-frame tap a timestamp even if
// the CPU is still drawing. Maxmod calls this before advancing the mixer.
volatile int pulseTick,edgeTicks[8],writeHead;
volatile bool listening;
int readHead;
void sampleBeat(){
 static bool held;
 bool a=!(IO(0x130)&1);
 if(listening){
  int stamp=((mmGetPosition()*64+mmGetPositionRow())*3+mmGetPositionTick())%768;
  pulseTick=stamp;
  if(a&&!held){int w=writeHead;edgeTicks[w]=stamp;writeHead=(w+1)&7;}
 }
 held=a;
}
int foe,base,target,turn,hits,damage,stun,beatDue,hitAge,hitValue,hitTick,encounter,returnLight,ammo;
bool patrol,blade,win,ran,shooting,early,hasPistol;
void trialReturn();
void kanalReturn();
void fight(bool cop,bool saw=false){
 patrol=cop;blade=saw;ran=win=shooting=false;
 foe=base=saw?36:cop?34:24;target=hp;turn=hits=damage=stun=encounter=0;
 if(!armed){mode=INTERLUDE;FX(wash);return;}
 if(saw){BED(impeller);}else{BED(pursuit);}selected=0;mode=FIGHT;
 note=saw?"The blades are picking up speed!":cop?"The officer raises his stun baton.":"The scanner swings into view.";
 readHead=writeHead;listening=true;FX(hitfx);
}
void leaveFight(){
 listening=false;
 if(room==escape::Arena){BED(air);trialReturn();}
 else if(room>=escape::Rail&&room<=escape::Dock)kanalReturn();
 else{
  if(room==1||room==4){SCORE(arrival);}else{BED(air);}
  if(patrol){cleared=true;carrying=0;guardY=(pip==Pt{11,7}?5:7);retreat=16;}
  else{releaseAir(win);cooldown=420;}
 }
 mode=FIELD;
}
void resolve(){
 foe-=damage;win=foe<=0;delay=win?88:50;stun=0;
 if(win){foe=0;note=blade?"The blades fly apart!":patrol?"The officer drops his baton!":"The scanner shorts out!";FX(hitfx);}
 else if(hits==sound_battle::limit){note="Perfect! You evade the counter.";FX(ding);}
 else{
  stun=(blade?9:patrol?12:6)+(turn%3==2?4:0);
  target-=stun;
  note=blade?"Blades scrape the suit!":patrol?"The baton catches your arm!":"The flash blinds you!";
 }
 ++turn;mode=RESULT;
}
void strikeNow(){
 ++hits;hitAge=0;hitTick=pulseTick;
 hitValue=shooting?19:sound_battle::strike(hits);
 damage+=hitValue;
 if(shooting){--ammo;FX(sidearm);}
 else if(hits==1)FX(barclang);
 else {
  constexpr int pitch[8]={100,112,119,133,150,159,178,200};
  bn::sound_items::chime.play(1,bn::fixed(pitch[(hits-2)%8])/100,0);
  if(hits==16)FX(ding);
 }
}
void combat(){
 if(mode==INTERLUDE){
  ++encounter;
  if(encounter==26){if(patrol)FX(rattle);else FX(cursorfx);}
  if(encounter==52){if(patrol)FX(wash);else FX(tickfx);}
  if(encounter==68){if(patrol)FX(zap);else FX(shutter);}
  if(encounter==78){
   if(patrol){cleared=true;carrying=0;guardY=(pip==Pt{11,7}?5:7);retreat=16;}
   else{releaseAir(false);cooldown=420;}
   returnLight=16;mode=FIELD;
  }
  return;
 }
 if(mode!=RESULT||(!win&&!ran)){
  if(hp>target&&frameNo%8==0&&(mode!=RESULT||delay<=((patrol||blade)?29:16)))--hp;
  if(hp<=0){mode=DOWN;listening=false;ping(720,7);return;}
 }
 if(mode==RESULT){
  if(!win&&!ran&&stun){
   if(delay==16&&!blade&&!patrol)FX(shutter);
   if(delay==29){if(patrol)FX(zap);else if(blade)FX(cutter);}
  }
  if(win&&delay==65){if(patrol)FX(tin);else FX(shortout);}
  if(--delay<=0){
   if(win||ran){leaveFight();return;}
   readHead=writeHead;mode=FIGHT;note=blade?"The blades spin up again.":patrol?"Electricity arcs along the baton.":"The scanner zooms in.";
   if(!ammo)selected=0;
  }return;
 }
 if(mode==RHYTHM){
  hitAge=sound_battle::wrap(pulseTick-hitTick)*5/4;
  if(shooting||hits==sound_battle::limit){if(hitAge>=16)resolve();return;}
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
 int commands=hasPistol&&ammo?3:2;
 if(keypad::left_pressed()||keypad::up_pressed()){selected=(selected+commands-1)%commands;ping(1650);}
 if(keypad::right_pressed()||keypad::down_pressed()){selected=(selected+1)%commands;ping(1650);}
 if(keypad::b_pressed())selected=commands-1;
 if(readHead!=writeHead){
  int pressedAt=edgeTicks[readHead];readHead=writeHead;
  hits=damage=stun=0;early=false;
  if(selected==commands-1){
   ran=true;delay=38;mode=RESULT;FX(closefx);
   note=patrol?"You duck under the baton and run!":"You slip out of its sights.";return;
  }
  shooting=selected==1;
  mode=RHYTHM;beatDue=sound_battle::after(pressedAt);strikeNow();
 }
}
