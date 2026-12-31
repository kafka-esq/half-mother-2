#pragma once
#include "tide_layout.h"
// Low Tide. Every action resolves onto the same integer grid that the
// landscape generator reads. The only persistent states are stable arrivals.
namespace tide {
constexpr int line0=376;
static_assert(sizeof(lines)/sizeof(*lines)==line0+14);
enum Load { Free, Pulling, Holding, Throwing, Returning };
int site,age,load,slot,travel,phase,flight,warning,blips,hitBell,flash,paused,errors,toast;
int fresh,needed,lit;
// Keep the selected board on the ground until B comes up. This is a
// separate state from load so collision, shadow and footing never detach.
int lockAge,choice,lookBefore;
Pt floatAt;
Pt boards[2],bells[2],exitTile,supply,goal,scare,origin,arm,alarm;
bool looted,quiet;
precision::Aim aim;
kinetics::Body hatch;
bool in(Pt p){return unsigned(p.x)<15&&unsigned(p.y-4)<5;}
char tile(Pt p){return in(p)?layout[site][p.y-4][p.x]:' ';}
bool sand(Pt p){char c=tile(p);return c=='.'||c=='*'||c=='o';}
int where(Pt p){
 for(int i=0;i<2;i++)if(!(load!=Free&&i==slot)&&boards[i]==p)return i;
 return -1;
}
int bell(Pt p){
 for(int i=0;i<needed;i++)if(bells[i]==p)return i;
 return -1;
}
bool clear(){return lit==(1<<needed)-1;}
bool footing(Pt p){return in(p)&&(!sand(p)||where(p)>=0||(quiet&&alarm==p));}
void tell(int a,int b=-1){kBegin(line0+a,line0+(b<0?a:b));}
void arrive(){
 site=clampI(found&3,2);
 load=Free;lockAge=0;fresh=0;age=phase=warning=lit=needed=blips=flash=toast=travel=errors=0;
 motionFrame=quiet=looted=false;
 glance=0;aim.clear();coast::flying=false;
 int n=0;
 for(int j=4;j<=8;j++)for(int i=0;i<15;i++){
  Pt p={i,j};
  switch(tile(p)){
   case 'o':boards[n++]=p;break;
   case '*':bells[needed++]=p;break;
   case 'E':exitTile=p;break;
   case 'F':supply=p;break;
   case 'S':place(p,2);break;
   default:break;
  }
 }
 paused=heldDir();FX(radio);
 if(!site)tell(0,1);else if(site==1)tell(2);else tell(3);
}
void start(){BED(saltair);arrive();}
void advance(){
 if(idx==line0+12){mode=ENDING;FX(chime);}
 paused=heldDir();
}
void returnFromFight(){
 BED(saltair);
 if(win){quiet=true;alarm=scare;toast=60;FX(ding);}
 warning=0;paused=heldDir();player.reset(pip,face);
}
const char* help(){
 if(load==Holding)return "Turn with the D-pad. Hold @ to aim.\nRelease on sand. Gold means a bell.\n~ Put it back. You can always recall\nthe board behind you.";
 if(site==2&&!clear())return "Hit both red bells in either order.\nHold ~ to choose. @ Lay or aim.\nStand on one. Call the other forward.\nThe tide gate is on the right.";
 if(site&&!clear())return "Strike the red bell with a board.\nHold ~ to choose. Hold @ to throw.\nWalk on the boards and the grey rock.\nLet go if you hear sand move.";
 return "Cross to the green sign on the right.\nHold ~ and steer. { cancels.\nTap @ to lay. Hold @ for distance.\nLet go if the sand starts to move.";
}
Pt grip(){
 Pt f=player.foot(),d=field::direction[face];
 return {workshop::bound(f.x+d.x*22+(face==1?8:0),8,232),f.y+d.y*13};
}
int floatH(){return 10+(age%36<18)+(age%36>6&&age%36<13);}
int quickBoard(){
 // Preserve the next step by preferring the distant board. Selection
 // can override this rule, but never the exclusion of the current floor.
 if(boards[0]==pip)return 1;
 if(boards[1]==pip)return 0;
 auto range=[](Pt b){return distanceI(b.x-pip.x)+distanceI(b.y-pip.y);};
 return int(range(boards[1])>range(boards[0]));
}
void selectBoard(int dir){
 if(dir<0||boards[0]==pip||boards[1]==pip)return;
 // Absolute screen directions work even when both boards are behind us.
 Pt along=field::direction[dir];
 int separation=(boards[1].x-boards[0].x)*along.x+(boards[1].y-boards[0].y)*along.y;
 if(!separation)return;
 int next=separation>0;
 if(next!=choice){choice=next;lockAge=1;FX(cursorfx);}
}
void cancelLock(){
 if(lockAge){lockAge=0;face=lookBefore;paused=heldDir();}
}
void pull(int selected){
 if(boards[selected]==pip)return;
 slot=selected;lockAge=0;
 Pt p=boards[slot];
 int range=distanceI(p.x-pip.x)+distanceI(p.y-pip.y);
 aim.clear();origin=precision::foot(p);arm=floatAt=grip();
 load=Pulling;phase=0;flight=7+clampI(range,12);FX(siphon);
}
void moveGrip(){
 Pt want=grip();
 // Chase the muzzle over several ticks instead of flashing from one
 // side of Gordon to the other. Toss always starts at the visible grip.
 approach(floatAt.x,want.x,8);
 approach(floatAt.y,want.y,6);
}
bool valid(Pt p){
 return in(p)&&sand(p)&&where(p)<0&&!(quiet&&alarm==p);
}
Pt targetTile(){
 // At the waterline stay on the last in-bounds square. Do not move the
 // cursor backwards to an easier target when a rock obstructs a throw.
 int length=aim.reach(1,4);
 while(length>1&&!in(field::step(pip,face,length)))--length;
 return field::step(pip,face,length);
}
void toss(bool cancel){
 Pt end=cancel?boards[slot]:targetTile();
 if(!cancel&&!valid(end)){FX(tickfx);aim.clear();toast=19;return;}
 Pt from=floatAt,to=precision::foot(end);
 hatch.place(from.x,from.y,floatH());
 int dist=distanceI(end.x-pip.x)+distanceI(end.y-pip.y);
 flight=6+clampI(dist*2,9);
 hatch.launch(to.x,to.y,0,flight);
 goal=end;load=cancel?Returning:Throwing;phase=0;aim.clear();
 if(cancel)FX(clickfx);else FX(eject);
}
void drop(){
 int k=bell(goal);
 boards[slot]=goal;
 if(load==Throwing&&k>=0&&!(lit&(1<<k))){
  lit|=1<<k;hitBell=k;flash=24;FX(chime);
  if(clear())blips=19;
 }else FX(tin);
 load=Free;phase=0;
}
void stepDone(){
 pip=player.to;
 if(pip==supply&&!looted){
  looted=true;
  if(site==1)ammo=clampI(ammo+2,12);
  else{tea=clampI(tea+1,9);hp=clampI(hp+4,48);}
  FX(ding);tell(8+site);return;
 }
 if(pip==exitTile){
  if(!clear()){tell(lit||needed==1?6:7);return;}
  if(site==2){tell(11,12);return;}
  found=(found&(7<<24))|(site+1);keep();arrive();return;
 }
 if(where(pip)>=0)FX(stepfx);
}
void stir(Pt next){
 if(warning==0||!(scare==next)){scare=next;warning=0;}
 if(++warning==4)FX(rattle);
 if(warning<17)return;
 warning=0;paused=face;player.reset(pip,face);errors++;
 if(!site||quiet){
  if(!site&&errors==1)tell(5);else FX(wash);
 }else coast::fightBug();
}
bool tick(){
 if(keypad::start_pressed()){cancelLock();aim.clear();mode=MENU;FX(acceptfx);return true;}
 if(keypad::select_pressed())glance=glance?0:65;else if(glance)--glance;
 ++age;motionFrame=false;
 if(age%249==143)FX(searush);
 if(flash)--flash;
 if(toast)--toast;
 if(blips&&!--blips)FX(gate);
 int d=heldDir();
 if(d!=paused)paused=-1;
 if(lockAge){
  glance=0;
  if(keypad::l_pressed()||keypad::a_pressed()){cancelLock();FX(clickfx);return true;}
  if(!keypad::b_held()){
   paused=d;pull(choice);return true;
  }
  if(lockAge<30)++lockAge;
  selectBoard(d);
  if(lockAge>=4)face=field::look(pip,boards[choice]);
  return true;
 }
 if(load==Pulling){
  if(++phase==flight){phase=0;load=Holding;FX(coil);}
  return true;
 }
 if(load==Throwing||load==Returning){
  ++phase;if(hatch.step(0))drop();
  return true;
 }
 if(load==Holding){
  if(keypad::l_pressed()||keypad::b_pressed()){toss(true);return true;}
  // Consume the previously drawn target on release, even on a turn.
  if(aim.active()&&!keypad::a_held()){toss(false);paused=d;return true;}
  if(d>=0&&(d!=paused||keypad::a_held()))face=d;
  moveGrip();
  if(keypad::a_held())aim.hold();
  return true;
 }
 if(!player.active()){
  if(keypad::b_pressed()){
   warning=glance=0;lockAge=1;lookBefore=face;choice=quickBoard();
   selectBoard(d);return true;
  }
  if(keypad::a_pressed()){
   warning=0;
   if(pip==exitTile&&!clear())tell(lit||needed==1?6:7);
   else if(site==2&&fresh==0){fresh=1;tell(4);}
   else pull(quickBoard());
   return true;
  }
  if(d<0||d==paused){warning=0;return true;}
  face=d;
  Pt n=field::step(pip,d);
  if(!in(n)){warning=0;return true;}
  if(!footing(n)){stir(n);return true;}
  warning=0;player.start(pip,d);
 }
 travel+=2;motionFrame=true;player.advance(2);
 if(!player.active())stepDone();
 return true;
}
void cargo(){
 Pt p=floatAt;int h=floatH(),cel=0;
 if(load==Pulling){
  // 8-bit smoothstep retains every intermediate tick, even on a long pull.
  int q=phase*256/flight;
  int k=(q*q*(768-2*q)+32768)>>16;
  p={(origin.x*(256-k)+arm.x*k+128)>>8,(origin.y*(256-k)+arm.y*k+128)>>8};
  h=((h*k+128)>>8)+(k*(256-k))/2048;cel=phase/3%4;
 }else if(load!=Holding){
  p={hatch.left(),hatch.foot()};h=hatch.elevation();
  cel=(phase*4/flight)&3;
 }
 east::shadow(p.x,p.y,8,h);
 put(p.x-8,p.y-h,16,14,kkHatch15+224*cel,h+2);
 if(load==Pulling||load==Holding){
  Pt f=player.foot(),d=field::direction[face];
  int u=f.x+d.x*15+(face==1?8:0),v=f.y-11+d.y*8;
  int n=load==Pulling?14:4;
  for(int i=0;i<n;i++){
   int t=(age+i*3)%n;
   pixel(u+(p.x-u)*t/n,v+(p.y-h-6-v)*t/n+(i%3)-1,i%2?62:60);
  }
 }
}
void shimmer(){
 for(int i=0;i<9;i++){
  int t=(age+i*31)%72;if(t>=12)continue;
  int x=site==2?40+i*17%50:site==1?4+i*11%41:124+i*7%54;
  rect(x,32+(i*7)%13,1+(t<7)+(t<4),1,site==2?77:94);
 }
 if(site==2&&age%131<19){
  int k=age%131;
  rect(167,9,3,1,k<13?63:61);
  if(k<12)rect(165,9,6,1,63);
 }
}
void world(){
 camX=camY=numPeople=0;backdrop(kkTide15+38400*site);
 shimmer();
 if(quiet){
  Pt t=precision::foot(alarm);east::shadow(t.x,t.y,8,0);
  draw(t.x-8,t.y-14,kkShell15,16,14);
 }
 for(int i=0;i<2;i++)if(load==Free||slot!=i){
  Pt p=precision::foot(boards[i]);east::shadow(p.x,p.y,8,0);
  draw(p.x-8,p.y-14,kkHatch15,16,14);
 }
 for(int i=0;i<needed;i++){
  Pt t=precision::foot(bells[i]);bool on=lit&(1<<i);
  int x=t.x-8+(flash&&hitBell==i&&flash>14?(flash%4<2?1:-1):0);
  put(x,t.y-4,16,18,kkBell15+288*on,-1);
  if(flash&&hitBell==i){
   int w=9+(24-flash)/4;
   for(int s:{1,-1}){rect(t.x+s*w,t.y-19,1,3,62);pixel(t.x+s*(w+1),t.y-22,63);}
  }
 }
 Pt e=precision::foot(exitTile);
 east::shadow(e.x+4,e.y-6,7,0);
 put(e.x-4,e.y-6,16,26,kkGate15+416*clear(),-1);
 if(!looted){
  Pt p=precision::foot(supply);east::shadow(p.x,p.y,6,0);put(p.x-8,p.y,16,14,kkTin15);
 }
 if(warning){
  Pt t=precision::foot(scare);
  for(int i=0;i<8;i++){
   int w=4+(warning+i*5)%10;
   int x=t.x+(i&1?w:-w),y=t.y-6+(i%4)*2;
   pixel(x,y,67);pixel(x,y-1,71);pixel(x+(i&1?1:-1),y+1,65);
  }
  if(warning>5){rect(t.x-5,t.y-6,10,2,65);rect(t.x-3,t.y-7,5,1,64);}
 }
 Pt f=player.foot();int pose=motionFrame?1+((travel/8)&3):0;
 int key=load==Throwing?(phase<4?2:3):int(load==Pulling||load==Holding);
 put(f.x-10,f.y,20,28,(!pose&&age%159<4)?hevBlink+560*face:hevSteps+560*(9*face+pose));
 if(load!=Free||lockAge)put(f.x-22+(face==1?8:0),f.y+(face==1?3:0),44,30,kkHands11+1320*(4*face+key),face==1?-4:1);
 if(load!=Free) cargo();
 finishWorld();
 if(mode!=FIELD||glance)return;
 if(load==Free&&!player.active()&&!warning){
  Pt at=precision::foot(boards[lockAge?choice:quickBoard()]);
  workshop::pickupMark(at.x,at.y-7,8,lockAge);
 }
 if(load==Holding){
  Pt t=targetTile(),p=precision::foot(t);p.y-=4;
  landingTile(p,aim,pip,face,4,bell(t)>=0,!valid(t));
 }
 if(quiet&&toast&&load==Free){panel(36,4,168,21,92);text(47,11,"The shell holds your weight.",94);}
 if(load==Free&&!lockAge&&age>230&&age%430<71&&!site&&pip.x<=3){
  panel(28,5,184,21,93);text(37,12,"Hold ~ to choose. @ to lay.",94);
 }
}
void ending(){
 camX=camY=0;backdrop(kkTide15+2*38400);shimmer();
 rect(132,29,2,2,62);rect(135,29,1,2,79);rect(142,30,3,2,62);
 panel(12,78,216,65,94);
 text(25,89,"LOW TIDE",62);text(25,105,"A light comes on downstairs.",94);
 text(25,124,"End of this build       ^ Title",86);
}
}
