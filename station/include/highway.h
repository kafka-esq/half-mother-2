#pragma once
// Coastal route. Store completed jobs in the low 24 bits and keep Ravenholm's
// shell count in the upper byte. No in-flight load is ever an entry point.
void gordonCard();
void orderRow(const char*,const char*,const char*);
namespace coast {
using workshop::bound;
enum Place { Port, Sand, Odessa, Crane, Road, Under, Cottage, Cellar };
constexpr int widths[]={480,640,560,560,640,720,240,240};
enum Bits { Brief=8, Drop=16, Wheels=32, Quiet=64, Warned=128, Launcher=256,
            Clear=512, Lowered=1024, Hauled=2048, Shut=4096, Safe=8192, Signal=16384,
            Map=32768, Letter=65536, Supplies=131072, Thermos=262144, Bug=524288,
            Tin=1048576, Lesson=2097152, Boots=4194304, Lunch=8388608 };
enum Job {Free, Lower, Flip, Flyby, Operating, Hoisting, Lowering, Ring, Home};
constexpr int line0=323;
int site,x,y,pan,age,job,timer,idle,travel,cx,cy,dir,vel,wheels,skid,cool,shake;
int ant,ay,burrow,leap,bugStep,bugDir;
int hook,cargo,train,alarm,roadX,roadY;
bool driving,flying,high,seen;
int pattern,clock,choice;
bool safeStop(){return site==Cottage||site==Cellar;}
int portrait(){
 int i=idx-line0;
 return i==2?4:((i>=19&&i<=23)||i==26||i==27||i==50)?10:-1;
}
void cue(int j){job=j;timer=0;idle=0;}
void mark(int bit){found|=bit;keep();}
void say(int i,int last=-1){idle=0;kBegin(i+line0,(last<0?i:last)+line0);}
int dx(){return int(keypad::right_held())-int(keypad::left_held());}
int dy(){return int(keypad::down_held())-int(keypad::up_held());}
bool near(int u,int v,int w=25,int h=29){return distanceI(u-x)<=w&&distanceI(v-y)<=h;}
bool parked(){return !driving&&near(cx,cy,42,42);}
void sync(){
 pip={x/16,(y-1)/16};player.reset(pip,face);player.offset={x-8-pip.x*16,y-16-pip.y*16};
}
void seat(){
 driving=true;x=cx;y=cy;vel=0;idle=0;face=dir>0?2:3;FX(ignite);
}
void park(){
 driving=false;vel=0;
 // Exit by the front wheel, on the side facing the houses. Leave enough
 // lateral clearance for Gordon to walk around the nose of the car.
 x=cx+dir*24;y=bound(cy-20,92,145);face=1;idle=0;FX(clickfx);
}
void coastMusic(){
 if(site==Under||site==Cottage)BED(air);else if(site==Cellar)BED(arrival);else BED(saltair);
}
void spawn(int s,bool fromWest=true){
 site=s;cue(Free);
 high=flying=driving=seen=false;
 age=idle=vel=wheels=skid=shake=travel=0;alarm=0;train=-1;
 x=28;y=120;dir=fromWest?1:-1;face=dir==1?2:3;motionFrame=false;
 cx=fromWest?34:widths[s]-34;cy=123;cool=35;
 ant=191;ay=130;leap=bugStep=0;burrow=24;bugDir=-1;
 hook=310;cargo=0;glance=0;raven::buck=raven::shells()>0;
 if(s==Port){
  cx=275;cy=125;
  if(got(Drop))x=229;
  if(!fromWest){cx=437;seat();}
 }else if(s==Under){
  x=got(Shut)?628:24;
 }else if(s==Crane&&got(Hauled)){
  cx=438;cy=124;x=393;
 }else if(s==Crane&&got(Lesson)){
  x=146;cy=124;cx=202;
 }else if(s==Odessa&&got(Warned)&&fromWest){
  x=212;y=101;cx=163;cy=132;
 }else if(s==Road&&got(Shut)){
  x=146;y=121;cx=99;cy=123;
 }else seat();
 if(s==Odessa&&got(Launcher)&&!got(Clear))cue(Flyby);
 pan=bound(x-106,0,widths[s]-240);sync();
}
void start(){spawn(found&7);coastMusic();}
void change(int s,bool forward=true){
 found=(found&~7)|s;keep();spawn(s,forward);FX(gate);
 if(s==Under||s==Road)coastMusic();
}
void indoors(int s){
 roadX=cx;roadY=cy;
 site=s;x=119;y=131;face=1;pan=0;cue(Free);cool=36;travel=0;sync();coastMusic();FX(gate);
}
void outside(){
 bool home=site==Cottage;
 site=home?Sand:Odessa;x=home?326:213;y=100;face=0;pan=x-116;cx=roadX;cy=roadY;
 cue(Free);cool=47;sync();coastMusic();FX(gate);
 if(!home&&got(Launcher)&&!got(Clear))cue(Flyby);
}
void startAir(){
 flying=true;hunterFight=false;patrol=blade=win=ran=shooting=false;
 listening=false;guardWindow=false;guardReady=guarded=interrupted=braking=false;
 base=foe=site==Under?84:72;target=hp;
 pattern=site==Under?1:0;selected=clock=hits=turn=damage=stun=reelPhase=0;
 high=false;mode=FIGHT;BED(squall);FX(rotor);
}
void fightBug(){
 fight(false);enemyKind=enemy_intent::Kind::Antlion;
 foe=base=matchup::file(enemyKind).hp;
 enemyMove=enemy_intent::first(enemyKind);
 note=enemy_intent::forecast(enemyMove);
 raven::buck=raven::shells()>0;FX(growl);
}
void returnFromFight(){
 cool=95;idle=0;
 if(flying){
  flying=false;music::stop();FX(searush);
  mark(site==Under?Safe:Clear);cue(Ring);return;
 }
 if(win)mark(Bug);
 burrow=34;leap=0;ant=bound(x+(x>320?-116:116),45,594);coastMusic();
}
void advance(){
 switch(idx-line0){
 case 4:
  ammo=clampI(ammo+4,12);hp=48;mark(Brief);break;
 case 5:cue(Lower);FX(rattle);break;
 case 7:mark(Drop);break;
 case 18:mark(Warned);break;
 case 24:hp=48;mark(Launcher);FX(acceptfx);break;
 case 25:case 37:startAir();break;
 case 32:mark(Lesson);cue(Operating);break;
 case 36:mark(Shut);say(37);break;
 case 40:mark(Signal);break;
 case 41:cue(Home);break;
 default:break;
 }
}
bool coastBug(){
 if(site!=Sand||got(Bug)||got(Quiet)||cool||driving)return false;
 int dist=distanceI(ant-x);
 if(burrow){--burrow;return false;}
 if(dist>152)return false;
 int delta=x-ant;bugDir=delta>0?1:-1;
 if(leap){
  if(--leap<13){ant+=bound(delta,-5,5);ay+=bound(y-ay,-3,3);}
 }else if(dist<49){leap=25;FX(growl);}
 else{++bugStep;ant+=bugDir;ay+=bound(y-ay,-1,1);}
 if(near(ant,ay,14,12)&&leap<3){fightBug();return true;}
 return false;
}
void use(){
 if(site==Cottage){
  if(x<68&&y<124){
   if(!got(Supplies)){found=(found&~(7<<24))|(clampI(raven::shells()+3,7)<<24);raven::buck=true;mark(Supplies);FX(acceptfx);}
   say(13);
  }else if(x>158&&y<120){if(!tea&&!got(Thermos)){tea=1;mark(Thermos);}say(14);}
  else if(y<118&&x<141){if(got(Letter))say(46);else{mark(Letter);say(11,12);}}
  else if(y<118)say(44);
  else if(y>=129)outside();
  return;
 }
 if(site==Cellar){
  if(near(122,86,37,42)){
   if(!got(Launcher))say(19,24);
   else say(got(Clear)?26:50,got(Clear)?27:50);
  }else if(x<=78&&y<=120)say(29);
  else if(x>=161&&y<=120)say(got(Clear)?49:30);
  else if(y>=126)outside();
  return;
 }
 if(site==Port){
  if(near(96,103,47,42)){if(!got(Brief))say(0,4);else say(got(Clear)?51:8);return;}
  if(!got(Brief)){say(0,4);return;}
  if(near(275,125,56,44)&&!got(Wheels)){
   if(!got(Drop)){x=275;y=125;sync();say(5);}
   else {face=2;cue(Flip);FX(eject);}
   return;
  }
  if(near(370,102)&&!parked()){say(got(Quiet)?42:52);return;}
 }
 if(site==Sand){
  if(near(326,90,27,24)){indoors(Cottage);return;}
  if(near(522,92,32,29)){say(got(Quiet)?16:15);mark(Quiet);FX(piston);return;}
  if(near(283,99,17,20)){say(10);mark(Boots);return;}
 }
 if(site==Odessa){
  if(near(213,92,31,34)){indoors(Cellar);return;}
  if(near(315,103,25,30)){say(got(Clear)?43:18);return;}
  if(near(402,136,24,23)){
   say(got(Lunch)?48:47);if(!got(Lunch))reward(Lunch,2,15);return;
  }
 }
 if(site==Crane&&near(146,101,28,35)){
  if(got(Hauled)){say(33);return;}
  if(!got(Lesson)){
   cx=bound(cx,28,204);cy=124;
   say(31,32);
  }else cue(Operating);
  return;
 }
 if(site==Road&&near(146,102,31,36)){
  if(!got(Safe)){change(Under);return;}
  if(!got(Signal)){say(39,40);return;}
 }
 if(site==Under){
  if(near(635,98,28,37)&&!got(Shut)){say(36);FX(zap);return;}
  if(near(353,95)){say(35);return;}
  if(near(477,104)){say(38);return;}
  if(near(236,139,23,22)){
   say(got(Tin)?48:47);if(!got(Tin))reward(Tin,2,12);return;
  }
  if(x<65){change(Road);return;}
 }
 if(parked()&&site!=Under&&!(site==Port&&!got(Wheels)))seat();
}
const char* help(){
 if(site==Cottage)return "Look by the window and the bread bin.\nWalk down over the rug to leave.";
 if(site==Cellar)return got(Launcher)?"Take the launcher outside.\nWalk down over the rug.":"Speak to the Colonel at the table.";
 if(site==Port&&!got(Brief))return "Find Leon at the radio on the pier.\n@ Talk    % Health";
 if(site==Port&&!got(Drop))return "Walk to the buggy on the pier.\n@ Climb in";
 if(site==Port&&!got(Wheels))return "Use the gravity gun near the car.\n~ Flip    @ Climb in once upright";
 if(site==Crane&&!got(Hauled)){
  if(job==Operating||job==Hoisting||job==Lowering)
   return got(Lowered)?"Lift the buggy across to the right.\nLeft / Right slide the magnet.\n@ Lift or drop   ~ Cancel":"Take the blue box to the striped pad.\nLeft / Right slide the magnet.\n@ Lift or drop   ~ Cancel";
  return "Stop under the crane. ~ Get out.\n@ Use the ladder on the left.";
 }
 if(site==Odessa&&!got(Clear))return got(Launcher)?"The gunship is over the roofs!":"Stop at the cellar door. ~ Get out.\nWalk up to the door. @ Go in";
 if(site==Road&&!got(Safe))return "Stop at the service stair.\n~ Get out   @ Climb down\nCut power to the blue fence.";
 if(site==Road)return "Watch for the train. The lane below\nthe rails is safe. Hold @ for speed.";
 if(site==Under)return got(Safe)?"Take the path west back to the car.":"Find the breaker in the east.\nCheck the lunch tin on the way.";
 if(driving)return "Drive with the D-pad. Hold @ to boost.\n~ Park anywhere. Explore on foot.";
 return "Stand by your car and press @ to drive.\n@ Inspect   ~ Get in";
}
void controlCrane(){
 if(job==Operating){
  int v=dx();hook=bound(hook+v*3,42,494);if(v&&timer%12==1)FX(tickfx);
  if(keypad::b_pressed()){cargo=0;cue(Free);FX(closefx);return;}
  if(!keypad::a_pressed())return;
  if(!cargo){
   int obj=got(Lowered)?cx:263;
   if(distanceI(hook-obj)>30){alarm=50;FX(clickfx);return;}
   hook=obj;cargo=got(Lowered)?2:1;cue(Hoisting);FX(motor);
  }else{
   int to=cargo==1?390:461;
   if(distanceI(hook-to)>32){alarm=50;FX(clickfx);return;}
   hook=to;cue(Lowering);FX(rattle);
  }
 }else if(timer>=42){
  if(job==Lowering){
   shake=7;FX(piston);
   bool finished=cargo==2;
   if(finished){cx=461;cy=124;}
   mark(finished?Hauled:Lowered);
   cargo=0;cue(finished?Free:Operating);
  }else{cue(Operating);FX(coil);}
 }
}
bool action(){
 ++timer;
 switch(job){
 case Lower:
  if(timer==32)FX(shortout);
  if(timer==49){shake=9;FX(crack);}
  if(timer==79){x=231;y=125;face=2;cue(Free);say(6,7);}
  return true;
 case Flip:
  if(timer==12)FX(whine);
  if(timer==27){shake=5;FX(piston);}
  if(timer==39){mark(Wheels);cue(Free);}
  return true;
 case Flyby:
  if(timer==17)FX(rotor);
  if(timer>=68){cue(Free);say(25);}
  return true;
 case Operating:case Hoisting:case Lowering:controlCrane();return true;
 case Ring:
  if(timer==24)FX(radio);
  if(timer==49){
   cue(Free);coastMusic();
   if(site==Odessa)say(26,28);else say(39,40);
  }
  return true;
 case Home:if(timer>44){mode=ENDING;music::stop();FX(searush);}return true;
 default:return false;
 }
}
void ride(){
 int d=dx(),v=dy(),cap=keypad::a_held()?24:15;
 if(d){vel=bound(vel+2*d,-cap,cap);if(vel*d>0)dir=d;}
 else vel+=bound(-vel,-3,3);
 if(vel||v)idle=0;
 int limit=widths[site]-28;
 if(site==Odessa&&!got(Clear))limit=171;
 if(site==Crane&&!got(Hauled))limit=204;
 if(site==Road&&!got(Safe))limit=114;
 int old=cx;
 cx=bound(cx+vel/4,28,limit);cy=bound(cy+v*2,104,143);
 if(cx==limit&&d>0&&limit<widths[site]-28){alarm=36;vel=0;}
 if(cx==28&&d<0&&site==Port)vel=0;
 int distance=distanceI(cx-old);
 if(distance){wheels+=distance;skid=7;}
 x=cx;y=cy;
 if(keypad::b_pressed()){park();return;}
 if(site==Odessa&&!got(Warned)&&cx>=137){park();say(17,18);return;}
 if(site==Road&&!got(Safe)&&!seen&&cx>=102){seen=true;park();say(34);return;}
 if(site==Road&&got(Safe)){
  if(!got(Signal)&&cx>160){vel=0;say(39,40);return;}
  if(train<0&&cx>=185){train=0;FX(trucker);}
  if(train>=0&&train<141&&cx>=318&&cy<133){
   // The axle bounces against the lowered boom, never inside the train.
   if(old>=318){cy=y=133;}else{shake=5;FX(rattle);
   cx=x=317;vel=0;alarm=25;}
  }
 }
 if(cx==widths[site]-28&&d>0){
  if(site==Road){say(41);return;}
  change(site+1);return;
 }
 if(cx==28&&d<0&&(site==Sand||site==Odessa||(site==Crane&&!got(Lesson)))){change(site-1,false);return;}
}
bool tick(){
 if(keypad::start_pressed()){mode=MENU;FX(acceptfx);return true;}
 if(keypad::select_pressed())glance=glance?0:65;else if(glance)--glance;
 idle=clampI(idle+1,220);++age;
 if(cool)--cool;
 if(shake)--shake;
 if(alarm)--alarm;
 if(skid)--skid;
 if(site==Road&&train>=0&&train<180){++train;if(train==32||train==60||train==88)FX(rattle);}
 if(site==Sand&&got(Quiet)&&age%71==6&&distanceI(x-522)<155)FX(piston);
 if(site==Sand&&age%259==122)FX(searush);
 if(site==Sand&&age==28&&!got(Quiet)&&!got(Bug))FX(rattle);
 motionFrame=false;
 if(action()){sync();return true;}
 if(driving){ride();sync();return true;}
 int u=dx(),v=dy();
 if(u||v){
  idle=glance=0;face=u?(u>0?2:3):(v>0?0:1);
  int d=u&&v?1+(age&1):2;
  int end=widths[site]-13;
  if(site==Crane&&!got(Hauled))end=294;
  if(site==Road&&!got(Safe))end=210;
  if(site==Road&&got(Safe)&&train>=0&&train<141&&y>=133&&x>=300&&v<0)v=0;
  if(site==Odessa&&!got(Clear))end=346;
  if(site==Port&&!got(Drop))end=307;
  int nx=bound(x+u*d,12,end),ny=bound(y+v*d,safeStop()?96:92,145);
  if(site==Cellar&&nx>=82&&nx<=153){
   if(y<122)nx=x;else ny=bound(ny,122,145);
  }
  if(!safeStop()&&site!=Under){
   if(distanceI(nx-cx)<23&&distanceI(ny-cy)<9){
    if(distanceI(x-cx)>=23)nx=x;else ny=y;
   }
  }
  if(nx!=x||ny!=y){x=nx;y=ny;travel+=d;motionFrame=true;}
  if(safeStop()&&v>0&&y==145&&x>=79&&x<=160){outside();return true;}
  if(site==Under&&x<=12&&u<0){change(Road);return true;}
  if(!safeStop()&&x>=end&&u>0)alarm=40;
 }
 sync();
 if(site==Port&&!got(Brief)&&x>=61){say(0,4);return true;}
 if(site==Odessa&&!got(Warned)&&x>137){say(17,18);return true;}
 if(site==Under&&got(Shut)&&!got(Safe)){say(37);return true;}
 if(site==Under&&x>324&&x<380&&(age%69==0||(got(Safe)&&motionFrame&&x==352)))FX(chime);
 if(keypad::b_pressed()&&!safeStop()&&site!=Under){
  if(site==Port&&got(Drop)&&!got(Wheels)&&near(cx,cy,82,50)){cue(Flip);face=2;FX(eject);}
  else if(parked()&&(site!=Port||got(Wheels)))seat();
 }else if(keypad::a_pressed()||keypad::l_pressed())use();
 if(mode==FIELD&&job==Free)coastBug();
 return true;
}

bool craneMode(){return job>=Operating&&job<=Lowering;}
int lift(){
 if(job==Hoisting)return bound(timer-12,0,30)*51/30;
 if(job==Lowering)return 51-bound(timer,0,30)*51/30;
 return cargo?51:0;
}
void cable(int u,int top,int bottom){
 u-=camX;
 rect(u-1,top,1,bottom-top,112);rect(u,top,1,bottom-top,50);
 draw(u-15,bottom-14,kkMag14,30,14);
}
void arrow(int u,int v){
 u-=camX;v+=(clockTime/14)&1;
 for(int j=0;j<5;j++)rect(u-5+j,v+j,11-j*2,2,40);
 for(int j=0;j<4;j++)rect(u-4+j,v+1+j,9-j*2,1,62);
}
void yard(){
 if(got(Lowered))draw(299-camX,90,kkGap14,66,70);
 int pad=390-camX;
 rect(pad-23,117,46,11,40);
 for(int i=-21;i<=20;i+=7)for(int j=0;j<7;j++)rect(pad+i-j/2,119+j,4,1,61);
 int u=cargo==1?hook:got(Lowered)?390:263,h=cargo==1?lift():0;
 east::shadow(u,124,22,h);put(u-21,124-h,42,27,kkSteel14,1+h);
 if(craneMode()){
  int goal=cargo?(cargo==1?390:461):(got(Lowered)?cx:263);
  int sx=hook-camX;
  rect(0,18,240,6,40);rect(0,19,240,2,68);
  for(int i=0;i<240;i+=8)rect(i-(camX&7),21,3,2,66);
  rect(sx-9,16,18,10,40);rect(sx-8,17,16,7,58);rect(sx-7,17,14,2,61);
  int foot=cargo?124-lift()-(cargo==1?27:36):54;
  if(job==Hoisting&&timer<12)foot=54+(foot-54)*timer/12;
  if(job==Lowering&&timer>30)foot-=(foot-54)*(timer-30)/12;
  cable(hook,24,foot);
  if(!cargo)for(int j=0;j<5;j++)pixel(sx,57+j*6+age%6,87);
  if(job==Operating){
   if(goal-camX>=8&&goal-camX<232)arrow(goal,134);
   else for(int i=0;i<5;i++)rect(goal<camX+8?4+i:235-i,119-i,1,1+2*i,62);
  }
 }else{
  cable(310,24,53);if(!got(Hauled))raven::lights(145,75);
 }
}
void car(){
 bool load=mode==TALK&&idx==line0+5;
 int u=cx,v=cy,h=0,f=driving?(skid?1+((wheels/7)&3):8):0;
 if(site==Port){
  if(load)f=8;
  if(job==Lower){
   h=timer<32?timer*4/3:clampI(42-(timer-32)*(timer-32)/6,42);
   f=timer<34?8:timer<38?7:timer<43?6:5;
   if(timer>=49&&timer<58)h=(timer-49)*(58-timer)/4;
  }else if(job==Flip){
   int t=bound(timer-7,0,20);h=t*(20-t)/4;
   f=t<4?5:t<10?6:t<17?7:0;
   for(int i=0;i<7;i++){
    int j=(age*3+i*5)%36;
    pixel(x+14-camX+(u-x-14)*j/36,y-12+(v-y-h)*j/36+(i%3),i&1?62:127);
   }
  }else if(!got(Wheels)&&(got(Drop)||(mode==TALK&&idx>=line0+6&&idx<=line0+7)))f=5;
  cable(275,18,job==Lower?timer<32?89-h:47:(got(Drop)||f==5||got(Wheels)?47:89));
 }
 if(site==Crane&&cargo==2){u=hook;v=124;h=lift();}
 if(skid&&driving){
  for(int i=0;i<6;++i){
   int n=(age*2+i*4)%24;
   rect(u-camX-dir*(22+n),v-4-n/4+(i%3),4-n/8,1+(i&1),i&1?69:68);
  }
 }
 east::shadow(u,v,26,h);
 // A hanging car casts only its broad floor shadow. At rest the ground
 // darkens under the tire flats or the inverted cage, before body sorting.
 if(!h){
  if(f==5){
   for(int i=-13;i<=7;i++)shadePixel(u-camX+dir*i,v,1);
  }else if(f!=6&&f!=7){
   for(int axle:{-17,16}){
    for(int i=-5;i<=5;i++)shadePixel(u+axle-camX+i,v,distanceI(i)<4?2:1);
    for(int i=-3;i<=3;i++)shadePixel(u+axle-camX+i,v+1,1);
   }
  }
 }
 put(u-28,v-h,56,36,(dir<0?kkBuggyWest14:kkBuggy14)+2016*f,h);
}
void shore(){
 int sx=522-camX,t=age%71;
 east::shadow(522,94,15,0);put(507,94,30,48,kkPound14);
 int thrust=got(Quiet)?t<7?t*2:bound(16-t/4,0,14):0;
 rect(sx-2,78+thrust,4,3,got(Quiet)?54:124);
 if(got(Quiet)&&t>=6&&t<16){
  for(int i=0;i<4;++i)for(int j=-1;j<=1;j+=2)pixel(sx+j*(t+i*3),99-(t-6)*i/5,69);
 }
 if(!got(Quiet))raven::lights(522,46);
 if(got(Quiet)||got(Bug))return;
 int h=leap&&leap<13?(13-leap)*leap/3:0;
 int pose=burrow?6:leap>12?4:leap?5:((bugStep/5)&3);
 east::shadow(ant,ay,14,h);put(ant-17,ay-h,34,28,(bugDir==1?kkAntEast14:kkAnt14)+952*pose,h);
}
void rails(){
 int a=310-camX;
 bool closed=!got(Safe)||(train>=0&&train<141);
 rect(a-2,62,4,38,40);rect(a-5,53,10,18,40);rect(a-3,56,6,5,closed?124:49);rect(a-3,63,6,5,closed?49:53);
 if(!got(Safe)){
  for(int i=0;i<7;i++)rect(a+7,87+i*9,2,8,(i+age/3)&1?84:86);
 }else if(closed){
  if((age/6)&1)glint(a,58,4,126);
  for(int i=0;i<7;i++)rect(a+3,91+i*6,4,6,i&1?94:107);
 }
 if(train>=0&&train<141){
  for(int i=0;i<6;i++)put(674-train*8+i*80,119,80,38,kkTrain14+(i?3040:0),3);
 }
 if(!got(Safe))raven::lights(146,61);
}
void hints(){
 if(mode!=FIELD||glance)return;
 const char* s=nullptr;
 if(job==Operating){
  if(alarm)s=cargo?"Line up over the arrow":"Center the magnet";
  else if(!got(Lowered))s=cargo?"Right to stripes  @ Drop":"Left to blue box  @ Lift";
  else s=cargo?"Right to far bank  @ Drop":"Left to buggy  @ Lift";
 }else if(job!=Free)return;
 else if(site==Port&&!got(Wheels)&&near(cx,cy,got(Drop)?80:56,44))s=got(Drop)?"~ Flip":"@ Climb in";
 else if(site==Port&&driving&&age%310<94)s="~ Park   Hold @ Boost";
 else if(site==Crane&&!got(Hauled)&&near(146,101,28,35)&&!driving)s="@ Crane";
 else if(site==Crane&&!got(Hauled)&&driving&&cx>145)s="~ Park by the ladder";
 else if(site==Road&&got(Safe)&&train>=0&&train<100&&cy<133)s="Train! Take the lower lane";
 else if(site==Under&&got(Safe)&&x<88)s="West to the buggy";
 else if(!driving&&parked()&&!safeStop()&&site!=Under&&idle>=32)s="~ Get in";
 else if(alarm||idle>145){
  if(site==Odessa&&!got(Clear))s="Cellar beneath the flag";
  if(site==Road&&!got(Safe))s="@ Service stair";
  if(site==Under&&!got(Shut))s="East to the breaker";
  if(safeStop())s="Walk down to leave";
 }
 if(s)tipK(s,4);
}
void world(){
 if(mode==FIELD){
  int goal=craneMode()?hook-120:x-(driving&&dir<0?150:96);
  pan+=bound(goal-pan,-10,12);
 }
 pan=bound(pan,0,widths[site]-240);
 camX=bound(pan+(shake?(shake&1?2:-2):0),0,widths[site]-240)&~1;
 camY=numPeople=0;
 const u8* views[]={kkLaunch14,kkShore14,kkHarbor14,kkSalvage14,kkRailway14,kkSpan14,kkCottage14,kkCellar14};
 landscape(views[site],widths[site]);
 switch(site){
 case Port:put(86,103,20,28,kkStaff14);put(360,102,20,28,kkStaff14+560);break;
 case Odessa:
  put(305,103,20,28,kkStaff14+560);put(393,136,18,13,kkLunch14);
  if(!got(Clear))raven::lights(213,79);
  if(job==Flyby)put(274-timer*5+camX,59,56,36,kkSky14+2016*((age/3)&3),144);
  break;
 case Sand:shore();break;
 case Crane:yard();break;
 case Road:rails();break;
 case Under:put(227,139,18,13,kkLunch14);if(!got(Shut))raven::lights(635,77);break;
 case Cellar:
  put(112,94,20,28,kkStaff14+560*(2+int(mode==TALK&&portrait()==10&&((clockTime/7)&1))));
  put(85,112,74,24,kkDesk14);put(179,100,20,28,kkStaff14+560);break;
 case Cottage:
  for(int j=0;j<3;j++)pixel(190+((j+age/8)&1),78-(age/4+j*4)%12,93);
  if(!got(Letter))raven::lights(111,66);
  break;
 default:break;
 }
 if(site<=Road)car();
 if(!driving&&!(site==Port&&mode==TALK&&idx==line0+5)&&!(job==Lower&&timer<34)){
  int pose=motionFrame?1+((travel/8)&3):0;
  int t=job==Lower?bound(timer-34,0,16):0;
  int u=x-t*44/16,v=y-(job==Lower?((16-t)*2+t*(16-t)/6):0);
  put(u-10,v,20,28,(!pose&&clockTime%159<4)?hevBlink+560*face:hevSteps+560*(9*face+pose));
  if(job==Flip)put(x-22,y,44,30,kkHands11+1320*(face*4+int(timer>9)),1);
 }
 finishWorld();hints();
}
void ending(){
 camX=108;camY=0;landscape(kkRailway14,640);
 draw(98,88,kkBuggy14+2016*8,56,36);
 panel(8,118,224,38,110);
 text(18,125,"08  /  SANDTRAPS     LOW TIDE",62);
 text(18,139,"@ Continue         ^ Title",94);
}
void wake(int k){
 int t=frameNo;
 screen=(volatile u16*)(0x6000000+page*0xa000);
 rect(0,0,240,21,80);rect(0,102,240,58,80);
 auto dma=(volatile unsigned*)0x40000d4;
 for(int j=21;j<102;j++){
  int bend=(sineLut[(j*3+t*2)&255]-128)/(k?10:7);
  int row=(j+t/6+(sineLut[(j*5-t*2)&255]-128)/21)&63;
  int shift=(bend+(k?-t/3:t/4))&62;
  dma[0]=(unsigned)(kkWake14+k*304*64+304*row+shift);
  dma[1]=(unsigned)(screen+j*120);dma[2]=0x80000000+120;
  asm volatile("nop; nop; nop":::"memory");
 }
}
void antScreen(){
 interference();
 int f=resultAge(),u=84,v=33,pose=(frameNo/14)&1;
 if(mode==RHYTHM&&hitAge<12){pose=4;u+=hitAge%4<2?-2:2;v-=2;}
 if(mode==RESULT&&!ran&&!win&&(stun||reversed)){
  int d=f-impactAge();
  if(d<0){pose=2;v-=(14+d)*(0-d)/6;}
  else if(d<11){pose=guarded?4:3;v+=guarded?-2:4;}
 }
 if(win)pose=4;
 int hide=win?clampI((f-13)*3,62):0;
 if(hide<62){
  fighterShadow(120,95,23-hide/3);
  draw(u,v+hide,kkBugBattle14+4464*pose,72,62-hide);
 }
 if(win&&f>=12&&f<=39)east::debris(120,90,f-12,18);
 screen+=14*120;impactFx();screen-=14*120;
}
// A visible defence precedes every order. Blocking a pass keeps the laser
// on target. The charge applies once, on the next missile.
void airCombat(){
 braking=rolling()&&keypad::l_held();
 if(rolling()){
  reelPhase+=braking?1:2;
  if(reelPhase>=16){--hp;reelPhase=hp==target?0:reelPhase-16;}
  if(hp<=0){mode=DOWN;flying=false;FX(shortout);return;}
 }
 if(mode==FIGHT){
  int d=int(keypad::right_pressed()||keypad::down_pressed())-int(keypad::left_pressed()||keypad::up_pressed());
  if(d){selected=(selected+d+3)%3;FX(cursorfx);}
  if(!keypad::a_pressed())return;
  choice=selected;clock=stun=damage=0;delay=51;mode=RESULT;
  if(choice==2)FX(clickfx);else FX(guidance);
  return;
 }
 ++clock;delay=51-clock;
 if(clock==32){
  if(choice==2){high=true;FX(coil);}
  else{
   damage=choice==pattern?26:pattern==2?16:5;
   if(high)damage+=12;
   high=false;foe=clampI(foe-damage,base);
   win=foe==0;
   if(win)FX(crack);else if(damage==5)FX(rattle);else FX(hitfx);
  }
 }
 if(clock==47&&!win&&choice!=2){
  stun=pattern==2?12:choice==pattern?3:7;
  target-=stun;FX(cutter);
 }
 if(win){
  if(clock==63)FX(shortout);
  if(clock>=97)leaveFight();
 }else if(clock>=75){
  ++turn;
  static constexpr int sequence[]={0,1,2,0,2,1};
  pattern=sequence[(turn+(site==Under))%6];clock=stun=0;
  mode=FIGHT;
 }
}
void skyScreen(){
 wake(1);
 int t=clock;
 int u=86+(sineLut[(frameNo*2)&255]-128)/12,v=26+(sineLut[(frameNo*4)&255]-128)/33;
 int pose=(frameNo/8)&3;
 if(pattern==1){u-=17;v+=3;}
 if(pattern==2)u+=(sineLut[(frameNo*5)&255]-128)/6;
 if(t>=32&&t<41&&choice!=2){pose=5;u+=(t&2)?3:-3;}
 if(t>=44&&t<54&&choice!=2&&!win)pose=4;
 if(win){pose=t<48?6:7;v+=(t-40)*(t-40)/38;}
 if(v<101)draw(u,v,kkGunship14+6400*pose,100,bound(102-v,0,64));
 int x1=u+29,y1=v+38;
 if(mode==FIGHT){
  if(pattern==0){
   // A short fan of defensive fire identifies the blind side above the nose.
   for(int i=0;i<3;i++){int a=(frameNo/2+7*i)%20;
    rect(u+4-a*2,v+47+a*i/4,4,1,83);pixel(u+3-a*2,v+47+a*i/4,85);
   }
  }else if(pattern==2)glint(u+2,v+48,2+(frameNo/5)%3,126);
  else x1+=22;
 }
 if(!win&&choice!=2&&t>0&&t<=32){
  for(int i=0;i<8;i++){
   int a=t-i;if(a<0)break;
   int bx=19+(x1-19)*a/32,by=96+(y1-96)*a/32-(choice==0?a*(32-a)/6:0);
   rect(bx,by,3,2,i<2?62:85-i/2);
   if(!i)glint(bx,by,3,95);
  }
 }
 if(t>=32&&t<53&&choice!=2&&(win||t<42))east::debris(x1,y1,t-32,18);
 if(t>=44&&t<55&&choice!=2&&!win)for(int j=0;j<5;j++){
  int f=(t*3+j*7)%33;rect(u-2-(u-12)*f/33,v+48+(51-v)*f/33,4,2,126);
 }
 if((mode==FIGHT||t<31)&&!win){
  for(int i=0;i<4;i++)rect(x1-5+(i&1)*8,y1-5+(i/2)*9,3,1,125);
  rect(x1-1,y1-1,3,3,124);pixel(x1,y1,95);
 }
 panel(5,2,230,19,92);text(13,8,"Gunship",94);
 if(high)text(75,8,"Locked",62);
 rect(131,9,76,5,112);
 if(foe)rect(131,9,(76*foe+base-1)/base,5,foe<=base/4?125:52);
 num(214,8,foe,94);gordonCard();panel(123,123,112,36,92);
 if(mode==FIGHT){
  orderRow("Arc","Direct","Cover");
  text(131,130,pattern==0?"Nose guarded":pattern==1?"Banking left":"Strafing run",pattern==2?126:86);
  text(131,143,selected==0?"Curl over nose":selected==1?"Aim for belly":"Dodge and lock",94);
 }else{
  panel(5,102,230,20,92);
  text(14,109,win?"The rotors fold in.":choice==2?"You hold the spot steady.":t<32?"The rocket follows your laser.":damage<=5?"She shoots it down!":"A hit behind the armour!",94);
  text(131,130,win?"Sky clear":choice==2?"Taking cover":t<32?"Guiding...":"Damage",86);
  if(damage)num(209,130,damage,62);
  if(stun)text(131,143,"Return fire!",126);
  else if(choice==2&&high)text(131,143,"Next shot +12",62);
 }
}
}
