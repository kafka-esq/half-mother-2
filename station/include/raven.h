#pragma once
// Track only completed actions in SRAM. Actors, loose props and the lift are
// reconstructed from the safe side of the last crossing on every reset.
namespace raven {
using workshop::bound;
enum Site { Lane,Yard13,Roofs,Crossing,Graves,Shaft,Kitchen };
enum Flag { Door=8,Chain=16,PowerOff=32,Gift=64,Crossed=128,Oil=256,EscapeGate=512,
            Brake=1024,Cart=2048,Tea=4096,Lunch=8192,Toast=16384,
            SawMan=65536,YardMan=131072,Runner=262144,Watcher=524288,First=1048576,
            Last=2097152,Crate=4194304,Introduced=8388608 };
enum Action { Walk,Toss,Miss,Board,Ride,Farewell,Exit };
constexpr int line0=287;
struct Threat{
 int x,y,type,bit,wait=0,leap=0,age=0,dir=-1,fall=0,offset=0;
};
Threat enemies[2];
int site,x,y,time,idle,step,flame,alarm,pause,hit,hitX,hitY,act,timer;
int priestX,priestY,priestPose,walks,bless,cur,pan,lift,cartX,cartSpeed,talks;
bool caught,bladeOut,cartRolling,second;
workshop::Magnet gun;
void say(int a,int b=-1){idle=0;kBegin(line0+a,line0+(b<0?a:b));}
bool speaking(){return speaker(idx)[0]=='F';}
// Pistol rounds remain in the pocket. Store shells in three high bits of
// the existing checkpoint word. A miss costs the extra shell, not the weapon.
bool buck;
int shells(){return (found>>24)&7;}
void spend(){found-=1<<24;}
void swap(){buck=!buck;}
bool armedShot(){return buck;}
bool holding(){return gun.held||gun.pulling;}
bool near(int i,int j,int w=27,int h=24){return distanceI(x-i)<=w&&distanceI(y-j)<=h;}
bool loose(){return site==Lane||(site==Yard13&&!got(Chain));}
bool isKitchen(){return site==Kitchen;}
void sync(){
 pip={x/16,(y-1)/16};player.reset(pip,face);player.offset={x-8-pip.x*16,y-16-pip.y*16};
}
void set(int a){act=a;timer=0;idle=0;}
void mark(int bit){found|=bit;keep();}
void spawn(int s,int startX=24,int startY=119){
 site=s;x=startX;y=startY;face=2;
 pan=bound(x-100,0,240);set(Walk);
 buck=shells()!=0;time=idle=step=flame=alarm=hit=walks=bless=talks=0;glance=0;motionFrame=false;
 pause=24;bladeOut=caught=cartRolling=second=false;
 enemies[0]=enemies[1]={};priestPose=0;
 cartX=got(Cart)?419:142;cartSpeed=0;
 lift=got(Crossed)?365:126;
 priestX=68;priestY=108;
 gun.reset(site==Lane?118:92,118);
 if(site==Lane)enemies[0]={247,119,0,SawMan};
 if(site==Yard13)enemies[0]={276,133,0,YardMan};
 if(site==Roofs)enemies[0]={400,122,1,Runner};
 if(site==Crossing){
  if(got(Crossed)){x=366;priestX=498;}
  enemies[0]={453,114,1,Watcher};
 }
 if(site==Graves){
  enemies[0]={198,109,0,First};enemies[1]={355,123,2,Last};
  if(got(EscapeGate)){x=420;priestX=391;priestPose=14;}
  if(!got(Introduced))say(13,14);
 }
 if(site==Shaft)enemies[0]={318,120,2,Crate};
 pan=bound(x-100,0,240);
 sync();
}
void start(){
 BED(vespers);spawn(found&7);
}
void travel(int dest){
 found=(found&~7)|dest;keep();
 spawn(dest);FX(gate);
}
void advance(){
 switch(idx-line0){
 case 7:set(Toss);FX(eject);break;
 case 9:set(Miss);break;
 case 12:set(Board);break;
 case 14:mark(Introduced);break;
 case 17:set(Farewell);break;
 case 18:mark(EscapeGate);set(Walk);break;
 case 20:set(Exit);break;
 default:break;
 }
}
void receive(){
 buck=true;mark(Gift|(4<<24));FX(acceptfx);set(Walk);say(10);
}
const char* help(){
 if(isKitchen())return "Check the table and the thermos.\nThe rug marks the way back out.";
 if(site==Lane)return got(Door)?"East to the switchyard.\n~ Recall the saw.   { Lower\nHold @ to aim. Release to throw.":"~ Pull the blade. Face east.\nHold @ to aim. Release to throw.\nCut through the boards by the mill.\nLook for a lit door near the start.";
 if(site==Yard13)return got(PowerOff)?"Head east through the fence.":"Shoot the tank at the red lock.\nThen use the switch to the west.\n~ Pull    { Lower\nHold @ to aim. Release to throw.";
 if(site==Roofs)return got(Gift)?"East to the lift. The shotgun stops a\nleaping enemy in one hit.":"Go to the tower. Hold ~ to catch.\nIf you miss, pick it up with @.";
 if(site==Crossing)return got(Crossed)?"The path east leads to the graves.":"Use the red handle by the edge.\nGet on the platform with @.";
 if(site==Graves)return "Walk with Grigori to the east gate.\n{ Guard as a blow is coming.\n@ Talk or check a grave";
 return got(Cart)?"Follow the rails toward daylight.":"Release the brake by the trolley.\nStand to its left and press @ to push.\nKeep clear of the tracks.";
}
void battleStart(int n){
 gun.aim.clear();
 cur=n;auto& e=enemies[n];buck=shells()!=0;
 fight(false,false,e.wait>0);
 enemyKind=enemy_intent::Kind(int(enemy_intent::Kind::Zombie)+e.type);
 base=matchup::file(enemyKind).hp;
 foe=base-(site==Graves&&e.type==2&&second?10:0);
 enemyMove=enemy_intent::first(enemyKind,e.wait>0);
 note=enemy_intent::forecast(enemyMove);
 if(e.type==1)BED(impeller);
 FX(growl);
}
void returnFromFight(){
 auto& e=enemies[cur];
 if(win){e.fall=17;mark(e.bit);}
 else{e.wait=0;e.leap=0;e.offset=0;}
 pause=62;idle=0;BED(vespers);
}
void pop(int u,int v){hit=16;hitX=u;hitY=v;FX(crack);}
void drop(Threat& e){
 e.fall=17;found|=e.bit;pop(e.x,e.y-13);
}
void threat(int n){
 auto& e=enemies[n];
 if(e.fall){--e.fall;return;}
 if(!e.bit||got(e.bit)||pause)return;
 if(site==Roofs&&!got(Gift))return;
 if(site==Crossing&&!got(Crossed))return;
 if(site==Graves&&n==1&&!got(First)&&x<239)return;
 int dx=x-e.x,dy=y-e.y,d=distanceI(dx);
 if(d>121&&!e.leap)return;
 if(e.wait){if(!--e.wait)e.leap=11;}
 else if(e.leap){
  int u=--e.leap;
  e.offset=u*(11-u)/2;
  e.x+=bound(dx,-6,6);e.y+=bound(dy,-3,3);
 }else if(e.type==1&&d>34&&d<89&&e.age<20){
  e.wait=14;FX(growl);e.dir=dx<0?-1:1;
 }else{
  ++e.age;e.dir=dx<0?-1:1;
  if(e.age%(e.type==1?1:2)==0)e.x+=bound(dx,-1,1);
  if(e.age%3==0)e.y+=bound(dy,-1,1);
  if(e.age==1)FX(growl);
 }
 if(site==Shaft&&!cartRolling&&e.x<190)e.x=190;
 if(near(e.x,e.y,14,12)&&e.offset<6)battleStart(n);
}
int rightWall(){return site==Yard13?356:470;}
workshop::Arc aimedArc(){
 auto d=field::direction[face];
 int reach=gun.aim.reach(46,site==Lane?224:220);
 int u=x+d.x*reach,v=y+d.y*gun.aim.reach(35,64);
 if(face==2&&site==Yard13&&x<315&&distanceI(y-111)<28&&u>292){
  // Keep the existing lock assist inside the selected range.
  u=bound(u,293,321);v=bound(y,94,126);
 }
 return {bound(u,10,470),bound(v,91,145),14};
}
bool stopsShot(int u,int v){
 return (site==Lane&&u>=339&&!got(Door))||
        (site==Yard13&&distanceI(u-315)<23&&distanceI(v-110)<22);
}
void shot(bool soft){
 if(soft){
  auto d=field::direction[face];
  gun.release(bound(x+d.x*38,10,470),bound(y+d.y*29,91,145),0,6);
 }else gun.launch(aimedArc());
 bladeOut=!soft;
 if(!soft){flame=7;FX(eject);}else FX(stepfx);
}
void prop(){
 if(!loose())return;
 if(holding()){gun.tether({x,y},face,13,site==Lane&&!got(Door)?342:rightWall()-2,true,time);return;}
 auto& b=gun.body;
 if(b.asleep)return;
 bool impact=gun.fly(10,rightWall(),true);
 int u=b.left(),v=b.foot();
 if(bladeOut){
  auto& e=enemies[0];
  if(!got(e.bit)&&distanceI(e.x-u)<19&&distanceI(e.y-v)<22)drop(e);
  if(stopsShot(u,v)){
   if(site==Lane){pop(357,v-12);b.place(349,v,0);mark(Door);bladeOut=false;}
   else{pop(315,98);mark(Chain);FX(buckshot);return;}
  }
 }
 if(impact){
  FX(rattle);bladeOut=false;
  if(site==Yard13&&u>=356)gun.reset(345,v);
 }
}
void use(){
 if(holding()){gun.aim.hold();idle=0;return;}
 if(isKitchen()){
  if(x>=166&&y<110)say(35);
  else if(x>=46&&x<139&&y<117){say(got(Toast)?29:28);mark(Toast);}
  else if(x>=141&&x<166&&y<119&&!got(Tea)){tea=1;mark(Tea);say(23);}
  else if(y>121){spawn(Lane,32,97);face=0;FX(gate);}
  return;
 }
 if(site==Lane){
  if(near(32,88,19,17)){spawn(Kitchen,116,130);face=1;FX(gate);}
  else if(near(186,143,26,21)){say(got(Lunch)?22:21);if(!got(Lunch)){hp=clampI(hp+8,48);mark(Lunch);}}
  else if(!got(Door)&&x>300)say(0);
 }else if(site==Yard13){
  if(near(183,100,29,35)){
   if(!got(Chain))say(4);
   else if(!got(PowerOff)){mark(PowerOff);say(5);FX(zap);}
  }else if(!got(Chain)&&near(315,106))say(24);
  else if(!got(PowerOff)&&x>335)say(3);
 }else if(site==Roofs){
  if(act==Miss&&near(231,120,34,33))receive();
  else if(got(Gift)&&near(224,95,35,38))say(32);
 }else if(site==Crossing&&!got(Crossed)){
  if(x>=74&&y>=96)say(11,12);else say(31);
 }else if(site==Graves){
  if(near(242,93,23,17))say(25);
  else if(x>=394&&!got(Oil)){mark(Oil);say(33,34);}
  else if(near(priestX,priestY,33,30)){say(talks?27:26);++talks;}
 }else if(site==Shaft&&!got(Cart)&&!cartRolling){
  if(near(82,98,26,23)&&!got(Brake)){mark(Brake);FX(acceptfx);}
  else if(near(142,120,42,26)){
   if(got(Brake)&&x<142){cartRolling=true;FX(rattle);}
   else say(19);
  }
 }
}
void priest(){
 if(site!=Graves||got(EscapeGate))return;
 int dest=bound(x+26,68,396);
 bool moving=false;
 if(bless){priestPose=bless>9?13:12;--bless;return;}
 for(auto& e:enemies)if(!got(e.bit)&&e.x>priestX&&e.x-priestX<81&&distanceI(y-e.y)<40){
  if(e.type==0||distanceI(x-e.x)<54){
   if(e.type==0){drop(e);bless=14;FX(buckshot);return;}
   if(!second){second=true;bless=14;FX(buckshot);pop(e.x,e.y-15);return;}
  }
 }
 if(distanceI(dest-priestX)>2){
  priestX+=bound(dest-priestX,-2,2);
  moving=true;
 }
 priestY+=bound((y>114?100:134)-priestY,-1,1);
 priestPose=moving?(dest<priestX?8:4)+((++walks/5)&3):0;
 if(x>=393&&priestX>=385){priestPose=0;say(15,17);}
}
bool sequence(){
 ++timer;
 switch(act){
 case Toss:
  if(keypad::b_held()&&timer>=6)caught=true;
  if(timer==31){
   if(caught){buck=true;mark(Gift|(5<<24));FX(acceptfx);set(Walk);say(8);}
   else{FX(rattle);say(9);}
  }
  return true;
 case Board:
  x+=bound(126-x,-2,2);y+=bound(119-y,-2,2);
  motionFrame=true;step+=2;face=2;
  if(x==126&&y==119){set(Ride);motionFrame=false;FX(motor);}
  return true;
 case Ride:
  lift=126+clampI(2*timer,239);x=lift;
  if(timer%27==0)FX(rattle);
  if(lift==365){priestX=414;mark(Crossed);pause=14;set(Walk);FX(gate);}
  return true;
 case Farewell:
  priestPose=14;
  if(timer==16)FX(gate);
  if(timer>=32){say(18);}
  return true;
 case Exit:
  if(timer>=35){mode=ENDING;music::stop();FX(whistle);}
  return true;
 default:return false;
 }
}
bool tick(){
 if(keypad::start_pressed()){gun.aim.clear();mode=MENU;FX(acceptfx);return true;}
 if(keypad::select_pressed())glance=glance?0:65;
 else if(glance)--glance;
 ++time;++idle;if(pause)--pause;if(flame)--flame;if(hit)--hit;if(alarm)--alarm;
 motionFrame=false;
 if(sequence()){sync();return true;}
 int dx=int(keypad::right_held())-keypad::left_held();
 int dy=int(keypad::down_held())-keypad::up_held();
 if(gun.aim.active()){
  idle=glance=0;
  if(keypad::l_pressed()||!keypad::a_held())shot(keypad::l_pressed());
  else{
   int dir=heldDir();if(dir>=0)face=dir;
   gun.aim.hold();
  }
  dx=dy=0;
 }
 if(dx||dy){
  glance=0;
  face=dx?(dx>0?2:3):(dy>0?0:1);
  int speed=dx&&dy?1+(time&1):2;
  int nx=bound(x+speed*dx,12,isKitchen()?228:468),ny=bound(y+speed*dy,91,146);
  if(site==Lane&&!got(Door))nx=bound(nx,12,337);
  if(site==Yard13&&!got(PowerOff)){
   if(nx>360&&!alarm){alarm=65;FX(zap);}
   nx=bound(nx,12,360);
  }
  if(site==Roofs&&!got(Gift))nx=bound(nx,12,265);
  if(site==Crossing)nx=got(Crossed)?bound(nx,360,468):bound(nx,12,133);
  if(site==Graves&&!got(EscapeGate))nx=bound(nx,12,402);
  if(site==Shaft&&!got(Cart)){
   nx=bound(nx,12,cartX-31);
  }
  if(isKitchen()&&nx>=44&&nx<139)ny=bound(ny,99,146);
  if(nx!=x||ny!=y){x=nx;y=ny;step+=speed;motionFrame=true;idle=0;}
  if(isKitchen()&&dy>0&&y>=145&&x>=84&&x<=157){spawn(Lane,32,102);face=0;FX(gate);return true;}
  if(!isKitchen()&&x>=468&&dx>0){
   if(site==Shaft)say(20);else travel(site+1);
   return true;
  }
 }
 sync();
 if(site==Lane&&got(Door)&&!second&&x>=310){second=true;say(1,2);return true;}
 if(site==Roofs&&act==Walk&&!got(Gift)&&x>=184){say(6,7);return true;}
 if(keypad::b_pressed()){
  if(act==Miss&&near(231,120,67,42)){receive();return true;}
  if(loose()&&!holding()){
   gun.take();bladeOut=false;FX(siphon);idle=0;
  }
 }
 if(keypad::l_pressed()&&holding())shot(true);
 else if(keypad::a_pressed()){
  use();if(mode!=FIELD)return true;
 }
 prop();
 if(cartRolling){
  if(cartSpeed<6&&time%4==0)++cartSpeed;
  cartX+=cartSpeed;
  auto& e=enemies[0];
  if(!got(e.bit)&&cartX+21>=e.x)drop(e);
  if(cartX>=410){cartX=419;pop(417,117);cartRolling=false;mark(Cart);}
 }
 if(site==Crossing&&got(Crossed)&&priestX<498){priestX+=2;++walks;}
 priest();if(mode!=FIELD)return true;
 threat(0);if(mode==FIELD)threat(1);
 return true;
}
void person(int u,int v,int pose){
 east::shadow(u,v,9,0);
 put(u-16,v,32,32,kkPriest13+1024*pose);
}
void lights(int u,int v){
 int j=clockTime%48;
 if(j>16)return;
 int w=j<=8?j/3:(16-j)/3;
 rect(u-camX-w,v,1+2*w,1,62);rect(u-camX,v-w,1,1+2*w,95);
}
void art(){
 const auto t=clockTime;
 int key=mode==TALK&&speaking()&&pageAge<28&&pageAge%8<4?2:t%159<4?1:0;
 if(site==Lane){
  lights(32,71);put(175,144,22,20,kkKeepsake13);
  if(!got(Door))put(345,151,24,88,kkWall13);
  else person(425,98,mode==TALK?key:14);
 }else if(site==Yard13){
  int a=183-camX,b=315-camX;
  if(!got(Chain)){
   for(int j=0;j<120;j+=5){rect(a+8+j,83+j/16,4,3,80);rect(a+8+j,83+j/16,3,1,115);}
   put(301,108,28,36,kkDevice13+2*1008);lights(315,89);
  }else if(!got(PowerOff))lights(183,66);
  put(169,102,28,36,kkDevice13+got(PowerOff)*1008);
  if(!got(PowerOff)){
   put(368,151,24,88,kkWall13+2112);
   for(int j=0;j<59;++j){
    int k=380-camX+(sineLut[(j*29+t*21)&255]-128)/12;
    pixel(k,j+84,119);pixel(k+1,j+84,84);
   }
  }else{rect(b+64,76,2,10,80);rect(b+63,77,1,9,116);}
 }else if(site==Roofs){
  person(224,55,act==Toss&&timer<13?3:got(Gift)&&mode==FIELD?14:key);
  if(act==Toss||act==Miss){
   int u=act==Miss?31:clampI(timer,31);
   int tx=caught?x:231,ty=caught?y-11:120;
   int gx=224+(tx-224)*u/31,gy=48+(ty-48)*u/31-u*(31-u)/7;
   put(gx-18,gy,36,24,kkGift13+864*(u<8?1:u<16?0:u<24?2:0),120);
   if(u==31)lights(231,108);
  }
 }else if(site==Crossing){
  put(78,111,28,36,kkDevice13+1008*(got(Crossed)||act==Ride?4:3));
  for(int i:{-27,27}){rect(lift+i-camX,0,2,115,80);rect(lift+i-camX,0,1,115,115);}
  draw(lift-34-camX,95,kkLift13,68,38);
  if(!got(Crossed)&&act==Walk)lights(100,82);
  if(!got(Crossed))person(414,105,14);
  else if(priestX<498)person(priestX,105,4+((walks/5)&3));
 }else if(site==Graves){
  person(priestX,priestY,priestPose?priestPose:key);
  if(bless>8)glint(priestX+17-camX,priestY-17,bless-8,62);
  if(!got(EscapeGate)&&!(act==Farewell&&timer>=16))put(409,152,24,88,kkWall13);
  lights(242,76);
 }else if(site==Shaft){
  put(68,101,28,36,kkDevice13+1008*(got(Brake)?4:3));
  if(!got(Brake))lights(99,74);
  if(!got(Cart)){
   put(405,151,24,88,kkWall13);
   east::shadow(cartX,123,19,0);put(cartX-23,123,46,32,kkWagon13+1472*(cartX/5%3));
  }
 }else{
  if(!got(Tea))put(142,94,22,20,kkKeepsake13+440);
  lights(92,61);
  for(int i=0;i<5;i++)rect(175+i*3,67-(t+i*3)%5,2,5,i%2?62:60);
 }
 for(auto& e:enemies)if(e.bit&&(e.fall||!got(e.bit))){
  if(e.fall){
   int n=17-e.fall;
   put(e.x-8+n,e.y-n*(16-n)/2,16,16,kkCrab13+256*((n>>2)&3),35);
   if(n>=9)continue;
  }
  int pose=e.fall?9:e.wait||e.leap?8:(e.dir>0?4:0)+(e.age/6)%4;
  east::shadow(e.x,e.y,9,e.offset);
  put(e.x-16,e.y-e.offset,32,32,kkDead13+1024*(e.type*10+pose),e.offset);
 }
}
void hints(){
 if(mode!=FIELD||glance)return;
 if(act==Toss&&!caught){tipK("~ Catch",134);return;}
 if(alarm){tipK("The fence is still live!",5);return;}
 if(idle<20||idle>108||act==Ride||act==Board)return;
 const char* s=nullptr;
 if(site==Lane&&near(32,88,19,17))s="@ Go inside";
 else if(loose()&&holding())s="Hold @ to aim    { Lower";
 else if(site==Lane&&!got(Door))s="~ Pull saw blade";
 else if(site==Yard13&&!got(Chain))s="~ Pull tank    Aim at the red lock";
 else if(site==Yard13&&!got(PowerOff))s="@ Switch off the power";
 else if(act==Miss)s="@ Take the shotgun";
 else if(site==Crossing&&!got(Crossed))s="@ Rock the lever";
 else if(site==Shaft&&!got(Cart)&&!cartRolling)s=got(Brake)?"@ Push from the left":"@ Release the brake";
 if(s)tipK(s,5);
}
void world(){
 // Let a fast launch lead the player for a moment. The shooter remains
 // inside the frame, except for a deliberate cutaway to the mine trolley.
 bool aiming=mode==FIELD&&gun.aim.active();
 Pt point{};
 if(aiming)point=gun.firstContact(aimedArc(),10,rightWall(),true,stopsShot);
 if(mode==FIELD){
  int aim=x-100;
  if(aiming)aim=(x+point.x)/2-120;
  if(bladeOut&&loose())aim=bound(gun.body.left()-113,aim,x-8);
  if(hit&&hitX>x)aim=bound(hitX-147,aim,x-4);
  if(cartRolling||(site==Shaft&&hit))aim=cartX-110;
  pan+=bound(aim-pan,aiming?-12:-6,cartRolling?9:12);
 }
 pan=bound(pan,0,240);
 camX=isKitchen()?0:pan&~1;camY=numPeople=0;
 const u8* views[]={kkLane13,kkFence13,kkRoofs13,kkCrossing13,kkGraves13,kkShaft13};
 if(isKitchen())backdrop(kkKitchen13);else landscape(views[site],480);
 art();
 int pose=motionFrame?1+((step/8)&3):0;
 put(x-10,y,20,28,(!pose&&clockTime%159<4)?hevBlink+560*face:hevSteps+560*(9*face+pose));
 if(loose()||act==Toss){
  auto d=field::direction[face];
  int key=flame>=5?2:flame?3:holding()||caught?1:0;
  put(x-22+(face==1?8:0)-d.x*(flame>4),y+(pose==2||pose==4)+(face==1?3:0),44,30,
      kkHands11+1320*(face*4+key),face==1?-4:1);
  if(loose()){
   int u=gun.body.left(),v=gun.body.foot(),h=gun.body.elevation();
   east::shadow(u,v,10,h);
   if(site==Lane)put(u-12,v-h,24,24,kkSaw13+576*(holding()?(time/4)&3:gun.spin),h+1);
   else put(u-10,v-h,20,28,kkTank13+560*(gun.spin%3),h+1);
   if(holding()){
    int ax=x+d.x*17+(face==1?9:0),ay=y-11+d.y*9;
    for(int j=0;j<6;++j){
     int f=(time*3+j*5)%30;
     pixel(ax+(u-ax)*f/30-camX,ay+(v-h-11-ay)*f/30+(j&1),j&1?62:127);
    }
   }
  }
 }
 finishWorld();
 if(aiming)landingMark(point,gun.aim,stopsShot(point.x,point.y));
 if(hit)east::debris(hitX-camX,hitY,17-hit,20);
 hints();
}
const char* enemyName(){
 return enemies[cur].type==0?"Zombie":enemies[cur].type==1?"Fast zombie":"Carrier";
}
const char* attackName(){
 if(!selected)return enemies[cur].type==0?"Break grip":"Crowbar";
 return !armedShot()?"Pistol":enemies[cur].type==1?"Stop leap":"Buckshot";
}
const char* riskName(){
 return enemies[cur].type==0?"Grab":enemies[cur].type==1?"Leap":"Bite";
}
void battle(){
 int t=frameNo,k=enemies[cur].type;
 screen=(volatile u16*)(0x6000000+page*0xa000);
 rect(0,0,240,21,80);rect(0,102,240,58,80);
 auto dma=(volatile unsigned*)0x40000d4;
 for(int j=21;j<102;j++){
  int bend=(sineLut[(j*3+t*2)&255]-128)/(k==1?6:11);
  int row=(j+t/6+(sineLut[(j*5-t*2)&255]-128)/21)&63;
  int shift=(bend+(k==1?t:-(t/3)))&62;
  dma[0]=(unsigned)(kkKnot13+k*304*64+304*row+shift);
  dma[1]=(unsigned)(screen+j*120);dma[2]=0x80000000+120;
  asm volatile("nop; nop; nop":::"memory");
 }
 int age=resultAge(),u=80,v=26,pose=(t/18)&1;
 if(mode==RHYTHM&&hitAge<12){pose=4;u+=hitAge%4<2?-2:2;v-=2;}
 if(mode==RESULT&&!ran&&!win&&stun){
  int f=age-impactAge();
  if(f<0)pose=2;
  else if(f<11){pose=guarded?4:3;v+=guarded?-2:3;}
  if(k==1&&f>-14&&f<4)v-=(14+f)*(4-f)/11;
  if(k==2&&f>=-8&&f<7)draw(130+f*3,43+(f+5)*(f+5)/3,kkCrab13+256*((age/3)&3),16,16);
 }
 if(win){pose=4;u+=age<16?(age%4<2?-2:2):0;}
 if(!win||age<42){
  int hide=win?clampI((age-18)*3,72):0;
  fighterShadow(120,97,22-hide/4);
  if(hide<72)draw(u,v+hide,kkHorde13+5760*(5*k+pose),80,72-hide);
 }
 if(win&&age>14&&age<48){
  int f=age-14;
  draw(109+f*2,31+f*(f-16)/5,kkCrab13+256*((f/3)&3),16,16);
 }
 if(mode==RHYTHM&&hitAge<10&&shooting&&armedShot())
  for(int j=-2;j<=2;j++)glint(122+j*9,51+j*j*4,4-hitAge/3,62);
 screen+=14*120;impactFx();screen-=14*120;
}
}
