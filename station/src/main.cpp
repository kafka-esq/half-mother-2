#include "bn_core.h"
#include "bn_keypad.h"
#include "bn_sram.h"
#include "art.h"
using namespace bn;
using u8=unsigned char;
using u16=unsigned short;
#define IO(n) (*(volatile u16*)(0x4000000+(n)))
volatile u16* screen;
int page,frameNo;
#define FAST __attribute__((section(".iwram"),target("arm"),long_call,noinline))
#include "mix.h"
void backdrop(const u8* pic){
 screen=(volatile u16*)(0x6000000+page*0xa000);
 auto dma=(volatile unsigned*)0x40000d4;
 dma[0]=(unsigned)pic;dma[1]=(unsigned)screen;dma[2]=0x84000000+9600;
 asm volatile("nop; nop; nop":::"memory");
}
FAST void pixel(int x,int y,int c){
 if(unsigned(x)>=240||unsigned(y)>=160)return;
 auto p=screen+120*y+x/2;
 *p=x&1?((*p&255)|(c<<8)):((*p&65280)|c);
}
FAST void rect(int x,int y,int w,int h,int c){
 for(int j=y;j<y+h;j++){
  int i=x;if(i&1)pixel(i++,j,c);
  for(;i+1<x+w;i+=2)screen[j*120+i/2]=c*257;
  if(i<x+w)pixel(i,j,c);
 }
}
FAST void draw(int x,int y,const u8* data,int w=16,int h=18){
 for(int j=0;j<h;j++){
  if(x&1){for(int i=0;i<w;i++){int v=*data++;if(v)pixel(i+x,j+y,v);}continue;}
  auto dst=screen+(j+y)*120+x/2;
  for(int i=0;i<w;i+=2){
   unsigned v=*(const u16*)data;data+=2;
   if(v){if(!(v&255))v|=*dst&255;if(!(v&65280))v|=*dst&65280;*dst=v;}
   dst++;
  }
 }
}
FAST void panel(int x,int y,int w,int h,int k=8){
 rect(x+2,y,w-4,h,1);rect(x+3,y+3,w-6,h-6,80);rect(x+4,y+3,w-8,1,81);rect(x,y+2,2,h-4,1);rect(x+w-2,y+2,2,h-4,1);
 rect(x+3,y+1,w-6,1,k);rect(x+3,y+h-2,w-6,1,k);
 rect(x+1,y+3,1,h-6,k);rect(x+w-2,y+3,1,h-6,k);
 for(int a:{x+2,x+w-3})for(int b:{y+2,y+h-3})pixel(a,b,k);
}
#include "print.h"
FAST void num(int x,int y,int v,int c=8){
 char s[]={char(48+v/10),char(48+v%10),0};text(x,y,s,c);
}
#include "station_layout.h"
using Pt=field::Tile;
Pt move(Pt a,int f,int n=1){return field::step(a,f,n);}
struct Save{int magic,room,hp,tea,cleared,met;};
Save save;
bool hasSave;
bool rehearsal;
int previewRoom;
enum State{TITLE,FIELD,TALK,MENU,FIGHT,RHYTHM,RESULT,ENDING,DOWN,INTRO};
State mode=TITLE,nextMode;
int room,hp,tea,face,delay,selected;
field::Step player,boxStep;
int stride,activeBox,pending,queuedDir,gait;
int contact=-1;
bool motionFrame,called,armed,suited;
concourseAI::People crowd;
bool cleared,met;
Pt pip,cells[2];
constexpr Pt windows[2]={{8,3},{9,3}};
bool onMark(Pt p){return p==windows[0]||p==windows[1];}
bool ready(){return onMark(cells[0])&&onMark(cells[1]);}
int boxAt(Pt p){return p==cells[0]?0:p==cells[1]?1:-1;}
int carrying,foe,base,target,turn,hits,beat,mask,damage,stun;
bool patrol,win,ran;
int climbing,privacy,retreat,guardY,escort,whiteout;
const char* note;
void releaseAir(bool beaten);
extern int cooldown;
void fight(bool cop){
 BED(pursuit);patrol=cop;ran=win=false;
 foe=base=cop?34:24;target=hp;turn=selected=0;mode=FIGHT;
 note=cop?"The officer raises his stun baton.":"The scanner caught you on camera.";
 ping(1210,4);
}
void trialReturn();
#include "escape_layout.h"
void leaveFight(){
 BED(air);
 if(room==escape::Arena){trialReturn();mode=FIELD;return;}
 if(patrol){cleared=true;carrying=0;guardY=(pip==Pt{11,7}?5:7);retreat=16;}
 else {releaseAir(win);cooldown=420;}
 mode=FIELD;
}
void resolve(int dmg,bool skip,const char*msg){
 damage=dmg;foe-=dmg;win=foe<=0;delay=win?88:50;note=msg;stun=0;
 FX(barclang);
 if(win){foe=0;note=patrol?"The officer drops his baton!":"The scanner shorts out!";FX(hitfx);}
 else if(!skip){stun=(patrol?12:6)+(turn%3==2?6:0);target-=stun;ping(1070);}
 else ping(1810);
 ++turn;mode=RESULT;
}
// One RPG command owns its beat spacing, contact window and damage curve.
// The actor-specific recoil and defeat clock continue after the last beat.
struct AttackTiming {
 int first,interval,hitsAllowed,window,leadOut,baseDamage,bonus;
 constexpr int hitAt(int i)const{return first+interval*i;}
 constexpr int finish()const{return hitAt(hitsAllowed-1)+leadOut;}
};
constexpr AttackTiming crowbar={12,15,4,3,7,6,3};
void combat(){
 if(mode!=RESULT||(!win&&!ran)){
  if(hp>target&&frameNo%8==0&&(mode!=RESULT||delay<=(patrol?29:16)))--hp;
  if(hp<=0){mode=DOWN;ping(720,7);return;}
 }
 if(mode==RESULT){
  if(!win&&!ran&&!patrol&&stun&&delay==16)FX(shutter);
  if(win&&delay==65){if(patrol)FX(tin);else FX(shortout);}
  if(--delay<=0){
   if(win||ran){leaveFight();return;}
   else {mode=FIGHT;note=patrol?"Electricity arcs along the baton.":"The scanner zooms in.";}
  }return;
 }
 if(mode==RHYTHM){
  for(int i=0;i<crowbar.hitsAllowed;i++){
   int t=beat-crowbar.hitAt(i);
   if(t==0)ping(1690,1);
   if(t>=-crowbar.window&&t<=crowbar.window&&keypad::a_pressed()&&!(mask&(1<<i))){
    mask|=1<<i;hits++;ping(1800+hits*30,2);
   }
  }
  if(beat==crowbar.finish()-3)FX(wash);
  if(++beat>=crowbar.finish())resolve(crowbar.baseDamage+hits*crowbar.bonus,hits==crowbar.hitsAllowed,hits==crowbar.hitsAllowed?"Perfect! You dodged the counter.":patrol?"The baton catches your arm!":"The flash blinds you!");
  return;
 }
 if(armed&&(keypad::left_pressed()||keypad::right_pressed()||keypad::up_pressed()||keypad::down_pressed())){
  selected^=1;ping(1650,1);
 }
 if(keypad::b_pressed())selected=0;
 if(keypad::a_pressed()){
  if(armed&&selected==1){mode=RHYTHM;hits=mask=beat=0;return;}
  ran=true;delay=38;damage=stun=0;mode=RESULT;FX(closefx);
  note=patrol?"You duck under the baton and run!":"You slip out of its sights.";
 }
}
#include "lines.h"
static_assert(sizeof(lines)/sizeof(lines[0])==132);
int idx,last;
bool revealed;
const char* labels[]={"TRAIN","ARRIVALS","BACK ROOM","CHECKPOINT","PLAZA","COURTYARD","APARTMENT","ROOFTOPS","WAREHOUSE","LIFT","PASSAGE","KLEINER LAB","TRANSMITTER","SUBSTATION","RAIL SIDING","AMBUSH","PRACTICE"};
const char* speaker(int i){
 if(i>=83){
  char c=redRoles[i-83];return c=='A'?"Alyx":c=='B'?"Barney":c=='D'?"Dr. Breen":c=='E'?"Eli / Video":c=='H'?"HEV / Equipment":"Dr. Kleiner";
 }
 if(i>=80)return "Shipping case";
 if(i==63||i==72)return "Overwatch";
 if(i==66)return "Civil Protection";
 if(i>=73&&i<=75)return "Alyx";
 if(i==76||i==78||i==79||i==33)return i==76?"Lift":i==78?"Television":i==79?"Swings":"Warehouse";
 if(i>=63)return i==64?"Woman at the swings":i==65?"Man in the cap":"Resident";
 if(i>=59)return i==59?"Behind the door":"Civil Protection";
 if(i>=47)return i==56?"Back room":i==50||i==52?"Dr. Kleiner / Video":"Barney";
 if(i>=34)return i==38?"Civil Protection":i==45?"Newsstand":i==46?"Platform board":"Commuter";
 if(i<3)return "G-Man";
 if(i<6||i==9||i==10)return "Citizen";
 if(i<9)return "Dr. Breen / Broadcast";
 if(i==11||i==12||i==13||(i>=18&&i<=21))return "Civil Protection";
 if(i==23||i==25||i==26)return "Dr. Kleiner / Video";
 if(i>=28)return "Alyx";
 return "Barney";
}
#include "dash.h"
void fieldArt(int,int,int);
#include "platform.h"
#include "fightart.h"
#include "callscreen.h"
#include "projection.h"
#include "escape.h"
#include "props.h"
bool atBoards(){return room==Tracks&&!splintered&&pip.y==4&&(pip.x==11||pip.x==12);}
#include "tools.h"
#include "red_letter.h"
#include "hints.h"
#include "ambient.h"
static_assert(sizeof(labels)/sizeof(*labels)==Count);
void begin(int a,int b){idx=a;last=b;mode=TALK;if(a==56)FX(pounding);else if(a==11||a==60||a==18||a==23)FX(radio);else FX(usefx);}
void enter(int n){
 if(n==0){BED(rails);}else if(n==Roof){BED(pursuit);}else if(n==1||n==4){SCORE(arrival);}else{BED(air);}
 clockTime=0;flightTime=0;room=n;pip={2,6};face=2;carrying=0;cleared=false;climbing=privacy=retreat=escort=whiteout=0;guardY=6;
 cells[0]={5,7};cells[1]={10,3};revealed=called=motionFrame=false;
 if(n>=Yard)pip=n==Lift?Pt{6,6}:Pt{1,n==Loft?5:6};
 player.reset(pip,face);boxStep.reset({},0);contact=activeBox=queuedDir=-1;pending=gait=0;
 if(n==1)crowd.reset(concourseAI::plan,pip);
 resetAir();initProps();resetTool();if(n==Arena)setupTrial();
 mode=FIELD;
 if(!rehearsal){save={0x115701,n,hp,tea,0,0};sram::write(save);hasSave=true;}
 if(n==0)begin(3,3);
 if(n==1)begin(6,8);
 if(n==2)begin(60,62);
 if(n==3)begin(18,18);
 if(n>=Yard)startEscape();
 startRed();resetHints(n);resetAmbient(n);
}
void advance(){
 if(idx<last){++idx;if(idx==62){escort=1;FX(radio);}else if(idx==14){privacy=31;FX(unmask);}else ping(1740,1);return;}
 mode=FIELD;contact=-1;
 if(room==Lab)return;
 if(redRoom()){advanceRed();return;}
 if(idx==5)enter(1);
 else if(idx==11)begin(59,59);
 else if(idx==59)enter(2);
 else if(idx==62)begin(12,16);
 else if(idx==48)begin(23,25);
 else if(idx==25)begin(49,54);
 else if(idx==54)begin(26,27);
 else if(idx==27)begin(56,56);
 else if(idx==56)begin(55,55);
 else if(idx==55)begin(17,17);
 else if(idx==17)called=true;
 else if(idx==21)fight(true);
 else if(idx==29)begin(73,73);
 else if(idx==73)guide=1;
 else if(idx==30)begin(74,74);
 else if(idx==74)begin(75,75);
 else if(idx==75)enter(Passage);
}
bool obstacle(Pt p){
 if((hasCase()&&p==packing)||(looseTin()&&p==canTile))return true;
 if(room==Arena)return trialWall(p);
 if(room==Lab)return labBlock(p)||(tool!=Hauling&&p==Pt{magnetX/16,7});
 if(redRoom())return redBlock(p);
 if(room>=Yard)return blocked(room,p);
 if(room==1)return concourseAI::solid(p);
 if(room==0)return p.x<1||p.x>25||p.y<3||p.y>8||p==Pt{5,5}||p==Pt{9,7}||p==Pt{22,5}||(p.x>=16&&p.x<=17&&p.y==7);
 if(room==4&&p.y<6)return true;
 if(p.x<1||p.x>13||p.y<3||p.y>8)return true;
 if(room<2&&(p==Pt{5,5}||p==Pt{9,7}))return true;
 if(room==2&&(p==Pt{3,4}||p==Pt{11,3}||boxAt(p)>=0||(p.y==6&&p.x>=6&&p.x<=9)))return true;
 if(room==3&&(p==Pt{11,guardY}||p==Pt{10,4}))return true;
 return false;
}
int heldDir(){
 return keypad::right_held()?2:keypad::left_held()?3:keypad::up_held()?1:keypad::down_held()?0:-1;
}
int pressedDir(){
 return keypad::right_pressed()?2:keypad::left_pressed()?3:keypad::up_pressed()?1:keypad::down_pressed()?0:-1;
}
void moveField(){
 motionFrame=player.active();
 if(player.active()){
  Pt old=player.from;
  player.advance(stride);
  gait=(gait+stride)%48;
  if(!player.active()&&room==1)crowd.mark(old,0,0);
  if(!player.active()&&populated(room))locals.mark(old,0,0);
 }
 if(boxStep.active()){
  boxStep.advance(stride);
  if(!boxStep.active()){
   cells[activeBox]=boxStep.to;
   if(room==2&&onMark(boxStep.to))ping(1910,4);else FX(stepfx);
   activeBox=-1;
  }
 }
}
int heroPose(){
 if(!motionFrame)return 0;
 int phase=stride==4?gait/6:gait/4;
 return 1+(stride==4?4:0)+(phase&3);
}
void walk(){
 motionFrame=false;
 dash.sample();
 if(tool==Winding&&keypad::b_held()&&loadTime<initiative::cap&&++loadTime==initiative::cap)FX(tickfx);
 if(room==Arena&&keypad::select_pressed()&&!keypad::l_held()&&tool==Free&&!player.active()){
  levelTrial=levelTrial==1?3:1;FX(acceptfx);return;
 }
 int press=pressedDir();
 if(press>=0)queuedDir=press;
 if(keypad::a_pressed())pending=1;
 if(keypad::r_pressed())pending=2;
 if(keypad::l_pressed())pending=3;
 if(keypad::start_pressed())pending=4;
 if(player.active()||boxStep.active()){moveField();return;}
 int action=pending;pending=0;
 if(keypad::l_held()&&keypad::r_held()&&keypad::select_pressed()){
  armed=!armed;ping(1910);mode=MENU;queuedDir=-1;return;
 }
 int f=queuedDir>=0?queuedDir:heldDir();queuedDir=-1;
 if(fieldTool(f,action))return;
 if(tool==Free&&dash.steer(f,action))return;
 if(room==1&&f<0)crowd.ask(0);
 if(populated(room)&&f<0)locals.ask(0);
 if(action==4){mode=MENU;return;}
 if(f>=0)face=f;
 Pt p=move(pip,face);
 bool use=action==1;
 if(inspectCase(p,action)||grip(p,action))return;
 if(room==Lab&&use&&labTalk(p))return;
 if(redRoom()&&redAction(p,action,f>=0))return;
 if(room>=Yard&&room<=Lift&&districtAction(p,use,f>=0))return;
 if((room==2||room==Lab)&&boxAt(p)>=0&&action&&!carrying){
  if(!called){begin(47,47);return;}
  if(ready()&&use){climbing=1;face=1;FX(stepfx);return;}
  bool pull=action==3;
  int fbox=pull?(face^1):face;
  Pt dest=move(p,fbox);
  if(obstacle(dest)||reserved(dest)||(pull&&obstacle(move(pip,fbox)))){ping(1650);return;}
  activeBox=boxAt(p);boxStep.start(p,fbox);stride=1;gait=0;
  pullingBox=pull;player.start(pip,fbox);pip=player.to;
  ping(1600);moveField();return;
 }
 if(room==Arena&&!sentryGone&&p==sentry&&(use||f>=0)&&tool==Free){
  contest(true,0);return;
 }
 if(use){
  if(room<2&&p==Pt{5,5}){begin(room?9:4,room?9:4);return;}
  if(room<2&&p==Pt{9,7}){begin(room?10:4,room?10:4);return;}
  if(room==0&&p==Pt{22,5}){begin(43,43);return;}
  if(room==1){
   if(p.y==5&&p.x>=16&&p.x<=19){begin(35,35);return;}
   if((p.x==27||p.x==28)&&p.y==5){begin(46,46);return;}
   int worker=nearWorker(p);
   if(worker>=0){contact=worker;begin(34+worker,34+worker);return;}
   if(p.y==12&&p.x>=12&&p.x<=15){begin(45,45);return;}
   if(p.y==4&&p.x>=25&&p.x<=30){begin(46,46);return;}
   if(p==Pt{36,5}){begin(11,11);return;}
 }
 if(room==2){
   if(p==Pt{3,4}){
    if(!called)begin(48,48);
    else if(ready())begin(22,22);
    else begin(onMark(cells[0])?58:57,onMark(cells[0])?58:57);
   }else if(!called)begin(47,47);else FX(cursorfx);
   return;
  }
  FX(cursorfx);
  return;
 }
 if(f<0){gait=0;return;}
 if(room<Yard&&p==Pt{room==0?26:room==1?44:14,6}){
  if(!room)begin(5,5);
  else if(room==1)begin(11,11);
  else if(room==3&&cleared)enter(4);
  else if(room==4)enter(5);
  else mode=MENU;
  return;
 }
 if(obstacle(p)){dash.reset();return;}
 if(room==1){
  int id=crowd.owner(p);
  crowd.ask(id);
  if(id){dash.reset();return;}
  crowd.mark(p,0,1);
 }
 if(populated(room)){
  int id=locals.owner(p);locals.ask(id);
  if(id){dash.reset();return;}
  locals.mark(p,0,1);
 }
 if(room>=Yard&&room!=Lift)ping(800,1);
 player.start(pip,face);pip=p;stride=(tool==Winding||tool==Hauling)?1:dash.running?4:2;moveField();
 if(tool==Pulling)face=2;else if(tool==Hauling)face=haulDir;
}
void tick(){
 if(climbing){
  if(++climbing==13)FX(stepfx);
  if(climbing==26)FX(gate);
  if(climbing==34)enter(3);
  return;
 }
 if(swing){
  if(room==Arena&&contactPause)return;
  if(room==Arena){if(++swing==9)trialImpact();if(swing>=21)swing=0;}
  else if(room==Tracks)barSwing();
  else toolTime();
  return;
 }
 if(tool==Throwing)return;
 if(room==2&&escort>0&&escort<48)++escort;
 if(whiteout){
  ++whiteout;
  if(whiteout==15)FX(unmask);
  if(whiteout==24){revealed=true;FX(hitfx);}
  if(whiteout==33)FX(pounding);
  if(whiteout==55){whiteout=0;begin(28,29);}
  return;
 }
 if(room==2&&mode==TALK&&idx>=12&&idx<=17&&privacy<31){
  if(++privacy==15)FX(unmask);
  if(privacy==23)FX(clickfx);
 }
 if(tinAction!=Still){advanceTin();return;}
 if(retreat){retreat-=2;return;}
 if(redRoom()&&mode==FIELD&&redSequence())return;
 if(!music::playing()&&(mode==FIELD||mode==TALK))BED(air);
 if(mode==TITLE&&keypad::select_pressed()){if(music::playing())music::stop();else SCORE(suit);return;}
 if(mode==FIELD&&keypad::a_pressed())FX(usefx);
 if(mode==MENU&&(keypad::b_pressed()||keypad::start_pressed()))FX(closefx);
 bool a=keypad::a_pressed(),b=keypad::b_pressed(),s=keypad::start_pressed();
 switch(mode){
 case TITLE:
  armed=false;rehearsal=false;
  if(keypad::r_pressed()||keypad::l_pressed()||b){
   previewRoom=b?0:(previewRoom+(keypad::r_pressed()?1:Count))%(Count+1);
   FX(cursorfx);
  }else if(previewRoom&&a){
   rehearsal=true;hp=48;tea=1;enter(previewRoom-1);
  }else if(s&&hasSave){previewRoom=0;hp=save.hp;tea=save.tea;enter(save.room);}
  else if(a||s){hp=48;tea=1;reel=0;mode=INTRO;exposure=0;BED(limbo);}
  break;
 case INTRO:{
  if(s||b)reel=1148;
  else if(a)reel=cut[sceneAt(reel)+1];
  else ++reel;
  if(reel==188||reel==344||reel==665)FX(wash);
  if(reel==1107)FX(whistle);
  if(reel>=1148){enter(0);if(s||a||b)FX(whistle);}
  break;
 }
 case TALK:if(room==Lift&&ride<27)break;if(a||b){if(idx==33){whiteout=1;FX(hitfx);}else advance();}break;
 case MENU:
  if(rehearsal&&keypad::r_pressed()){previewRoom=room+1;mode=TITLE;music::stop();sound::stop_all();break;}
  if(s||b||a)mode=FIELD;else if(keypad::select_pressed())enter(room);
  break;
 case FIELD:if(!exposure&&!directed())walk();break;
 case DOWN:if(a){hp=48;tea=1;enter(room);}break;
 case ENDING:if(s){mode=TITLE;music::stop();}break;
 default:combat();
 }
}
void world(){
 const auto feet=player.foot();int x=feet.x-8,y=feet.y-16;
 int pose=heroPose();
 if(room<2){
  stage(x,y,pose);return;
 }
 const u8* bg[]={carriage,terminal0,terminal1,terminal2,square,courtyard,flat,rooftops,warehouse,liftCab,passageRed,labRed,teleportRoom,substationRed,trackRed,testFloor,testFloor};
 backdrop(bg[room]);

 camX=camY=numPeople=0;
 int blink=frameNo%157;
 int mood=blink<5?2:blink>113?1:0;
 if(room==2){
  if(!privacy)draw(178,18,vapour+64*(frameNo/15%3),8,8);
  if(escort<48)put(17-escort,80,28,28,passenger(4,escort==0?4:5+((escort/3)&3)));
  bool live=mode==TALK&&((idx>=23&&idx<=26)||(idx>=49&&idx<=54));
  bool speaking=idx==23||idx==25||idx==26||idx==50||idx==52;
  int phase=privacy>=23?2:privacy>=15?1:0;
  draw(111,0,privacyWindow,51,47);
  draw(176,45,cabinetFoot,16,19);
  draw(36,0,privacyRig+1200*phase,30,40);
  if(phase&&!live)draw(180,2,privacyDark,52,30);
  else drawCallScreen(180,2,frameNo,live?(speaking?2:1):0);
  bool masked=idx<=13||idx>=60;
  put(42,80,28,28,(masked?warden:mate)+784*(mode==TALK&&idx==15?3:mood));
  put(96,112,64,20,barrier);
  for(int i=0;i<2;i++){
   Pt basePoint=i==activeBox?slidingFoot():Pt{cells[i].x*16+8,cells[i].y*16+16};
   put(basePoint.x-8,basePoint.y,16,18,onMark(cells[i])&&i!=activeBox?boxB:boxA);
  }
  if(!called&&mode==FIELD){text(54,42,"!",40);text(53,41,"!",62);}
  if(ready())redStar(145,38,clockTime);

 }
 if(canRoom())renderTin(x,y);
 if(room==3){
  int gy=guardY*16+16+(6-guardY)*retreat;
  put(170,gy,28,28,retreat?passenger(4,(guardY==7?10:15)+(retreat/4&3)):warden+784*(mode==TALK&&!cleared?3:mood));
 }
 if(room==Arena)trialArt();
 if(room==Lab){labStage();labTools();}
 if(room==Loft||room==Lab)caseArt();
 if(populated(room))showResidents();
 if(room==Roof)roofSweep();
 if(room==Loft)showRescue();
 if(room==Lift)showLift();
 if(redRoom())redArt();
 if(climbing){
  int t=clampI(climbing,24);
  const int u=feet.x+(144-feet.x)*t/24;
  const int v=feet.y+(43-feet.y)*t/24-t*(24-t)/19;
  if(climbing<31){
   int h=28-clampI((climbing-23)*4,28);
   put(u-10,v-(28-h),20,h,stepsArt+560*(10+((t/4)&3)),80);
  }
 }else if(!redRoom()||!hideGordon())fieldArt(x,y,pose);
 if(smallSky())drawAir();
 finishWorld();
 if(redRoom())redOverlay();
 if(mode==FIELD){
  
  if(room==Roof)roofHUD();
  if(room==Arena)trialHud();else toolPrompt();
  if(room<Yard&&room!=2&&(room!=3||cleared)){text(225,96,">",40,2);text(226,95,">",13,2);}

 }
}
void render(){
 if(mode==INTRO){project();return;}
 if(mode==TITLE||mode==ENDING){
  backdrop(vista);
  if(mode==TITLE){
   panel(16,14,145,44,13);text(26,23,"HALF-LIFE 2",8,2);text(26,44,"01 / POINT INSERTION",13);
   rect(0,108,240,52,1);
   if(previewRoom){
    text(12,114,"TEST ROOM",21);text(85,114,labels[previewRoom-1],62);
    text(12,129,"{ } Choose     @ Play    ~ Back",8);
    text(12,145,"Normal save is protected",86);
   }else{
    text(12,114,"CITY 17     /     BUILD 0.7",21);
    text(12,129,hasSave?"@ New game    ^ Continue":"@ New game    ^ Skip during intro",8);
    text(12,145,music::playing()?"{ } Test room   % Stop":"{ } Test room   % Suit cue",13);
   }
  }else{rect(0,108,240,52,1);text(10,113,"NEXT / ROUTE KANAL",13);text(10,133,"End of demo      ^ Title");}
  return;
 }
 if(mode==FIELD||mode==TALK||mode==MENU){
  world();
  if(mode==FIELD&&!climbing){fieldHints();ambientSpeech();}
  chargeMeter();focusBrackets();
  if(mode==TALK){
   if(whiteout||(room==Lift&&ride<27))return;
   const char* speech=lines[idx];
   int portrait=idx>=83?redPortrait():(idx>=28&&idx<=31)||(idx>=73&&idx<=75)?4:idx==3||idx==4||idx==5||idx==9?0:idx==10?1:idx==11||idx==12||idx==13||(idx>=60&&idx<=62)||idx==66||(idx>=18&&idx<=21)?2:idx==14||idx==15||idx==16||idx==17||idx==22||idx==24||idx==27||(idx>=47&&idx<59&&idx!=50&&idx!=52&&idx!=56)?3:-1;
   int height=34;
   for(auto ptr=speech; *ptr; ++ptr)if(*ptr=='\n')height+=11;
   if(portrait>=0&&height<54)height=54;
   int top=redRoom()?157-height:(room==3||(room>=Yard&&pip.y>=6)||((room==0||room==1)&&pip.y>=6&&idx>=3&&idx!=6&&idx!=7&&idx!=8))?3:157-height;
   panel(4,top,232,height,94);
   int left=portrait<0?13:62;
   if(portrait>=0){
    const u8* art[]={port0,port1,port2,port3,rescuePortrait,kleinerPortrait};
    draw(10,top+(height-44)/2,art[portrait]+1936*(frameNo%189<5?2:frameNo%29<8?1:0),44,44);
    rect(57,top+6,1,height-12,49);
   }
   rect(left,top+15,225-left,1,49);rect(left,top+15,16,1,60);
   text(left,top+5,idx==32?"Raid":speaker(idx),13);
   text(left,top+20,speech);
   if(idx==3||idx==83||frameNo%64<46)text(218,top+height-13,idx==3||idx==83?"@":">",62);
  }
  if(mode==MENU){
   if(rehearsal){panel(6,129,228,22);text(14,136,"} Choose a different test room",62);}panel(6,38,228,92);text(15,47,labels[room],13);if(armed)text(135,47,room==Tracks?"Crowbar":"TEST  Crowbar",62);else if(suited)text(152,47,"HEV V",62);
   text(15,61,room==Arena?"Hold ~ to wind up. Walk while charging.\nRelease beside the officer. Watch left!\n% Lv 1 / Lv 3     ^ Help":room==Lab?"Hold ~ then release to dash. ~ stops.\n{ Hold / drop    @ Use    } Push\nOrange lane   { Lift by hand\nHold ~ for the gun. @ Launch.":redRoom()?redHelp():room>=Yard?districtHelp():room==1?"Head east. @ Talk. Move to dodge.\nHold ~ then release to dash.":room==2?(!called?"Go to Barney by the back wall.\nFace him and press @ to talk.":"Line both crates up below the window.\nUse @ or } to push. Hold still and\npress { to pull. @ climbs when ready."):room==3&&!cleared?"Face the can and press @ to pick it up.\nFace bin or officer. @ Toss   { Drop":"Face someone and press @ to talk.\nHold ~ then release to dash.");
   text(15,113,"% Reset room     ~ Back",21);
  }return;
 }
 if(mode==DOWN){backdrop(pulse0);panel(22,50,196,60);text(32,64,"YOUR SHIFT ISN'T OVER.",13);text(32,87,"@ Retry checkpoint");return;}
 interference();
 panel(44,2,152,19,92);text(52,7,patrol?"Metrocop":"Scanner");rect(132,9,54,4,3);if(foe)rect(132,9,54*foe/base,4,60);for(int i=0;i<6;i++)rect(132+i*9,9,1,4,1);
 if(patrol)batonEnemy();else scanner();
 panel(3,83,234,19);const char* message=note;
 if(mode==RHYTHM)message="Tap @ as each dot crosses the line.";
 if(mode==RESULT&&!ran){
  if(resultAge()<16)message="Gordon swings the crowbar!";
  else if(!win&&stun&&!patrol&&resultAge()<34)message="The scanner charges its flash.";
 }
 text(10,89,message,8);
 if(room==Arena&&turn==0&&mode==FIGHT&&openingDamage){
  text(104,89,"-",62);num(110,89,openingDamage,62);text(154,89,"Foe HP");num(198,89,foe,13);
 }
 panel(3,104,76,54,20);text(11,110,"Gordon",20);text(11,124,"HP");num(31,124,hp,hp>target?33:8);text(45,124,"/48");text(11,140,armed?"Crowbar":"Unarmed",armed?62:21);
 panel(81,104,156,54,94);rect(87,139,142,1,49);
 if(mode==FIGHT){
  text(99,112,"Run away",62);
  if(armed)text(99,126,"Crowbar");
  text(88,112+selected*14,">",13);
  text(88,144,selected?"@ Four-beat attack":"@ Escape",21);
 }else if(mode==RHYTHM){
  rect(92,126,134,2,27);rect(113,117,13,20,17);rect(119,115,1,24,9);
  for(int i=0;i<crowbar.hitsAllowed;i++){int x=119+2*(crowbar.hitAt(i)-beat);if(x>93&&x<225)rect(x-3,124,7,7,mask&(1<<i)?21:13);}
  text(142,143,"HITS");num(175,143,hits,13);
 }else{
  if(ran){text(93,120,"Got away safely!",62);return;}
  text(92,116,patrol?"OFFICER -":"DRONE  -");num(145,116,damage,13);if(win){if(resultAge()>=18)text(92,134,"CLEAR!",21);}
  else if(!stun||resultAge()>=(patrol?21:34)){text(92,134,"GORDON -",21);num(145,134,stun,33);}
 }
}
int main(){
 core::init(); sram::read(save);hasSave=save.magic==0x115701&&save.room>=0&&save.room<Arena&&save.hp>0&&save.hp<=48;

 for(int i=0;i<int(sizeof(colors)/2);i++)((volatile u16*)0x5000000)[i]=colors[i];
 for(int n=0x20;n<=0x2e;n+=2)IO(n)=(n==0x20||n==0x26)?256:0;
 while(true){
  tick();stationTime();
  if(room>=Yard)districtTime();
  if(room==Arena)trialTime();
  if(mode!=FIELD)dash.reset();
  else if(room==Lab)tractorTime();
  render();
  // Exactly two display refreshes per field update, even when the room is empty.
  core::set_skip_frames(mode==FIELD||mode==TALK||mode==MENU||mode==INTRO?1:0);
  core::update();IO(0)=0x404+16*page;
  // Single eased camera exposure, no repeated full-screen strobes.
  int surge=climbing?clampI(climbing-20,14):redRoom()&&mode==FIELD?redGlow():0;
  IO(0x50)=surge||whiteout||(exposure&&mode==FIELD)?0x84:0;
  IO(0x54)=whiteout?clampI(whiteout<=25?whiteout*2:(55-whiteout)/2,16):exposure?12-exposure:surge;
  page^=1;++frameNo;
 }
}
