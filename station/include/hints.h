#pragma once
// Called after world(), while the actor list still uses screen coordinates.
// The first few rooms share learned controls. Nothing here changes input.
namespace field_tips {
enum Lesson : unsigned {
 None=0, Help=1, Talk=2, DashTip=4, Directions=8, Dodge=16,
 Barney=32, Push=64, Pull=128, Climb=256, PickUp=512, Drop=1024, Toss=2048, Read=4096
};
struct Tip { unsigned lesson; const char* label; int wait; };
struct State {
 unsigned learned,watching;
 int scene,lastFrame,idle,shown,x,y;
 bool hadCan;
 void close(){
  if(shown)learned|=watching;
  watching=0;idle=shown=0;
 }
};
State state{};

// Observe a successful action even when the player never needed its hint.
void learnedControls(){
 if(dash.running||dash.puff)state.learned|=DashTip;
 if(room<2&&idx>=272)state.learned|=Read;
 if(room<2&&(idx==4||idx==9||idx==10||(idx>=34&&idx<=44)))state.learned|=Talk;
 if(room==2&&boxStep.active())state.learned|=(pullingBox?Pull:Push);
 if(room==1||room==4){
  if(state.watching==Dodge&&motionFrame&&focusId<0)state.learned|=Dodge;
 }
 if(room==3){
  if(carrying)state.learned|=PickUp;
  if(state.hadCan&&!carrying&&!cleared)state.learned|=Drop;
  state.hadCan=carrying==1;
 }
}

Tip context(){
 Pt p=move(pip,face);
 if(focusId>=0)return {Dodge,"Move to dodge",4};
 if(room<2){
  if(p==Pt{5,5}||p==Pt{9,7}||(!room&&p==Pt{22,5})||
     (room==1&&(p==Pt{36,5}||nearWorker(p)>=0)))return {Talk,"@ Talk",14};
  if(detailAt(p)>=0)return {Read,"@ Examine",14};
  if(!room&&pip.x<=3)return {Help,"^ Help",60};
  if(pip.y==6&&pip.x>=6&&pip.x<=(room?29:18))return {DashTip,"Dash  Hold ~ then release",39};
  if(room==1&&pip.y>6)return {Directions,"Exit up and right",48};
 }
 if(room==2){
  if(!called&&p==Pt{3,4})return {Barney,"@ Talk",14};
  if(called&&boxAt(p)>=0){
   if(ready())return {Climb,p.x==lowerX()?"@ Climb out":"Start on the low crate",12};
   if(pileSize(p)==2)return {Pull,"{ Pull top crate",10};
   if(pileSize(move(p,face))==1)return {Push,"@ Stack",10};
   bool push=!(state.learned&Push)&&!obstacle(move(p,face));
   bool pull=!(state.learned&Pull)&&!obstacle(move(pip,face^1));
   if(push&&pull)return {Push|Pull,"@ Push   { Pull",18};
   if(push)return {Push,"@ Push",18};
   if(pull)return {Pull,"{ Pull",18};
  }
 }
 if(room==3&&!cleared){
  if(!carrying&&p==canTile)return {PickUp,"@ Pick up",14};
  if(carrying==1){
   if(p==binTile)return {Toss,"@ Toss in bin",14};
   if(p==Pt{11,6})return {Toss,"@ Throw at guard",14};
   if(!obstacle(p))return {Drop,"Hold @ to aim    { Put down",22};
  }
 }
 return {};
}

int width(const char* s){
 int n=12;
 for(;*s;++s){
  unsigned char c=*s;
  n+=c=='%'?32:c=='^'?28:c=='@'||c=='~'||c=='{'||c=='}'?14:advanceBy[c];
 }
 return n;
}
bool fits(int x,int y,int w){
 if(y<3||y>137)return false;
 auto overlaps=[=](int u,int v,int a,int b){
  return x<u+a+2&&x+w+2>u&&y<v+b+2&&y+22>v;
 };
 for(int i=0;i<numPeople;++i){
  const Actor& a=people[i];
  if(overlaps(a.x,a.y,a.w,a.h))return false;
 }
 if(room==2&&(overlaps(178,0,62,50)||overlaps(50,39,12,14)||overlaps(128,50,32,30)))return false;
 if(focusId>=0){
  Pt foot=player.foot();
  if(overlaps(foot.x-camX-22,foot.y-camY-40,44,52))return false;
 }
 if(room<2)return !overlaps((room?700:416)-camX,102-camY,12,16);
 return !overlaps(224,94,13,18);
}
}

void resetHints(int n){
 auto& s=field_tips::state;
 s.close();
 unsigned known=!rehearsal&&n==s.scene+1?s.learned:0;
 s={};s.scene=n;s.learned=known;
}

void fieldHints(){
 using namespace field_tips;
 if(room<0||room>4||mode!=FIELD)return;
 auto& s=field_tips::state;
 learnedControls();
 if(s.lastFrame!=frameNo-1)s.close(); // A menu, dialogue or fight interrupted us.
 s.lastFrame=frameNo;
 if(motionFrame||player.active()||boxStep.active()||dash.running||dash.charge||
    tool!=Free||tinAction!=Still||fieldAim.active()||retreat||returnLight||swing||keypad::a_pressed()||keypad::b_pressed()){
  s.close();return;
 }
 Tip tip=context();
 if(s.watching!=tip.lesson)s.close();
 if(!tip.lesson||(s.learned&tip.lesson))return;
 s.watching=tip.lesson;
 if(s.idle<tip.wait){++s.idle;return;}
 int w=field_tips::width(tip.label);
 if(!s.shown){
  Pt foot=player.foot();
  s.x=4+clampI(foot.x-camX-w/2-4,232-w);
  s.y=-1;
  for(int offset:{-54,6,-68,18}){
   int y=foot.y-camY+offset;
   if(fits(s.x,y,w)){s.y=y;break;}
  }
  if(s.y<0)return;
 }else if(!fits(s.x,s.y,w)){
  // Yield to passers-by without making the prompt jump between anchors.
  s.close();return;
 }
 panel(s.x,s.y,w,20,92);text(s.x+6,s.y+6,tip.label,8);
 if(++s.shown>=48)s.close();
}
