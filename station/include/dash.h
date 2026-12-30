#pragma once
// One tick is two video refreshes. Open streets steer on every tick.
// A tap never launches. Braking completes the step that's already reserved.
struct Dash {
 static constexpr int full=7;
 int charge=0,puff=0,angle=-1;
 Pt origin{};
 bool running=false,brake=false,pressed=false;
 void reset(){angle=-1;charge=puff=0;running=brake=pressed=false;}
 void sample(){
  if(puff)--puff;
  if(keypad::b_pressed()){if(running)brake=true;else pressed=true;}
  if(!keypad::b_held())pressed=false;
 }
 bool steer(int& dir,int action){
  if(action||carrying){reset();return false;}
  if(brake){reset();return true;}
  if(!running&&(charge||pressed)){
   pressed=false;
   if(dir>=0)face=dir;
   if(keypad::b_held()){
    int y=keypad::up_held()?1:keypad::down_held()?0:-1;
    angle=dir>=2&&y>=0?2*y+dir-2:-1;
    if(charge<full&&++charge==full)FX(tickfx);
    return true;
   }
   running=charge==full;charge=0;
   if(!running)return true;
   FX(stepfx);puff=12;origin=player.foot();gait=0;
  }
  if(running&&dir<0)dir=face;
  return false;
 }
};
Dash dash;
