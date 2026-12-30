#pragma once
bool hunterFight,braced,boostCoil,plated;
int salvo,approachKind,gunAge;
void beginHunter(bool coil,bool plating){
 hunterFight=true;patrol=blade=braced=ran=win=shooting=false;
 guardReady=false;guardWindow=false;listening=false;
 boostCoil=coil;plated=plating;foe=base=96;target=hp;
 turn=hits=damage=stun=selected=gunAge=0;
 mode=FIGHT;approachKind=matchup::Strafe;
 BED(squall);FX(rotor);
}
void leaveFight();
void gunCombat(){
 if(hp>target&&frameNo%6==0&&!win)--hp;
 if(hp<=0){mode=DOWN;FX(failfx);return;}
 if(mode==FIGHT){
  int left=keypad::up_pressed()||keypad::left_pressed();
  int right=keypad::down_pressed()||keypad::right_pressed();
  if(left||right){selected=(selected+right-left+3)%3;FX(cursorfx);}
  if(!keypad::a_pressed())return;
  salvo=selected;gunAge=0;
  auto ex=matchup::plan(salvo,approachKind,braced,boostCoil,plated);
  damage=ex.dealt;stun=damage>=foe?0:ex.taken;
  mode=RESULT;FX(clickfx);return;
 }
 int t=++gunAge;
 if(salvo==matchup::Bank){if(t==7)FX(motor);}
 else if(t==4||t==9||t==14)FX(sidearm);
 if(t==22){
  foe=foe>damage?foe-damage:0;win=foe==0;
  if(damage){if(salvo==matchup::Sweep&&approachKind==matchup::Mines)FX(crack);else FX(hitfx);}
 }
 if(win){
  if(t==36||t==61)FX(crack);
  if(t==79)FX(shortout);
  if(t==105)FX(splash);
  if(t>=135)leaveFight();
  return;
 }
 if(approachKind==matchup::Strafe&&(t==43||t==49||t==55))FX(sidearm);
 if(t==62){
  target-=stun;
  if(stun)FX(hitfx);else if(approachKind==matchup::Strafe)FX(splash);else FX(coil);
 }
 if(t>=92){
  ++turn;mode=FIGHT;braced=salvo==matchup::Bank;
  approachKind=matchup::flight(turn,foe,approachKind);
 }
}
