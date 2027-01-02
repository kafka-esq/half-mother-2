#pragma once
// Second half of the coast save. Persist clean entrances, never a half-thrown
// lure, an interrupted turn, or a timer. Rehearsals pass through keep() too.
namespace late17 {
enum Stop { Pit=3, Drill, Yard17, Cells, Relay, Street, Roof17, Strider, Rack, Office, Core };
constexpr int brother=64,rallied=128,line0=390;
static_assert(sizeof(lines)/sizeof(*lines)==line0+50);
constexpr const char* quick[]={"SANDTRAPS","NOVA PROSPEKT","UPRISING","CITADEL"};
constexpr const char* names[]={"Guard hollow","Bug bait","Nova Prospekt","Cell block","Entanglement","Anticitizen One","Follow Freeman","Strider square","Our Benefactors","The office","Dark Energy"};
constexpr Pt gate={13,6},bag={2,8},patient={6,8},supply={7,6};
constexpr Pt targets[][3]={
 {{8,6}},{{6,5},{10,7}},{{6,7},{11,4}},{{4,5},{7,7},{10,5}},{{8,6}},
 {{4,7},{11,5}},{{5,4},{11,4}},{{4,5},{10,7}},{{5,5},{10,7}},{{10,6}},{{4,7},{11,7}}
};
int site17,age17,progress17,steps17,flinch,spark,tally,reload,freeze,lockout,scene,endingAge;
int flood,warningX,ready,slot17,laser,combo,wind,markTime,after,aimDelay;
bool lifting,shoot,looted,friendSeen,holding,guarding;
Pt aim,where,swarm,charge,trail,contact,officer;
kinetics::Body lure;
constexpr int first[]={0,4,6,7,11,16,21,23,25,28,33};
constexpr int final[]={1,4,6,8,13,18,21,24,27,31,33};
bool active(){return room==LowTide&&(found&31)>=Pit&&(found&31)<=Core;}
const char* title(){return names[site17-Pit];}
bool guardFight(){return active()&&site17==Pit;}
bool scent(){return site17==Drill||site17==Yard17;}
bool steer(){return scent()||site17==Roof17;}
int goal(){return site17==Pit||site17==Relay||site17==Office?1:site17==Cells?7:3;}
bool clear(){return progress17==goal();}
int count(){return goal()==7?3:goal()==3?2:1;}
Pt node(int i){return targets[site17-Pit][i];}
int dist(Pt p,Pt q){return distanceI(p.x-q.x)+distanceI(p.y-q.y);}
int at(Pt p){for(int i=0;i<count();i++)if(node(i)==p)return i;return -1;}
bool inside(Pt p){return p.x>=1&&p.x<=13&&p.y>=4&&p.y<=8;}
bool done(int i){return i>=0&&(progress17&(1<<i));}
int portrait(){
 switch(speaker(idx)[0]){
 case 'A':return 4;case 'B':return speaker(idx)[1]=='a'?3:-1;
 case 'L':return 11;case 'M':return 7;case 'K':return 5;case 'E':return 6;
 default:return -1;
 }
}
void say(int a,int b=-1){kBegin(line0+a,line0+(b<0?a:b));}
void musicBed(){
 if(site17<=Drill)BED(saltair);
 else if(site17==Strider||site17==Core)BED(squall);
 else if(site17>=Rack||site17==Relay)BED(vespers);
 else if(site17==Street||site17==Roof17)BED(pursuit);
 else BED(air);
}
void load(){
 site17=found&31;mode=FIELD;place({2,6},2);motionFrame=false;glance=0;
 officer={12,6};age17=steps17=flinch=spark=tally=reload=freeze=scene=endingAge=0;
 flood=warningX=ready=slot17=laser=combo=wind=markTime=aimDelay=0;
 after=-1;lifting=shoot=looted=friendSeen=holding=guarding=false;
 progress17=site17==Cells?2:0;
 swarm={103,134};where=aim=pip;lockout=heldDir();
 coast::flying=false;raven::buck=raven::shells()>0;hasPistol=site17<Rack;
 musicBed();say(first[site17-Pit],final[site17-Pit]);
}
void travel(int dest){
 found=(found&~31)|dest;
 if(dest==Pit){found=(found&~(7<<24))|(3<<24);hp=48;ammo=clampI(ammo+2,12);}
 if(dest==Street||dest==Yard17){hp=clampI(hp+16,48);tea=clampI(tea+1,9);}
 if(dest==Rack){hp=48;ammo=0;found&=~(7<<24);}
 keep();load();clearIris=6;
}
void skip(int chapter){constexpr int entry[]={Pit,Yard17,Street,Rack};travel(entry[chapter]);}
void next(){
 if(!active()){travel(Pit);return;}
 if(endingAge<140)endingAge=140;
 else if(endingAge<304)endingAge=304;
 else if(endingAge<456)endingAge=455;
 else if(endingAge<661)endingAge=661;
}
void advance(){
 lockout=heldDir();
 if(idx==line0+35){mode=ENDING;endingAge=0;music::stop();FX(wash);}
 if(idx==line0+26)FX(siphon);
}
void resume(){
 musicBed();lockout=heldDir();player.reset(pip,face);motionFrame=false;
 if(win){
  if(site17==Pit){progress17=1;after=2;}
  if(site17==Relay){progress17=1;after=14;}
  if(site17==Street){guarding=false;found|=rallied;after=38;}
  spark=18;
 }else{lockout=heldDir();reload=60;}
}
bool safe(){return clear()&&(site17!=Street||!guarding);}
const char* help(){
 if(safe())return "The way is open. Head east to the\ngreen gate. The red medical bag is\noptional. Check on people before\nyou leave.";
 switch(site17){
 case Pit:return "Approach the guard in the hollow.\nBlock the charge with { or land three\nhits. The shell opens for one turn.\nSave a shotgun round for it.";
 case Drill:case Yard17:return "Hold ~ and guide the ring with the\npad. Release over each red target.\nThe swarm follows the scent.\n{ Cancel the throw.";
 case Cells:return "Turn all three locks green. @ by a\nswitch flips it and its right neighbor.\nWork from left to right. The last\nswitch only flips itself.";
 case Relay:return "Step up to the blade in the middle.\n@ to intercept. Keep it away from\nAlyx until she has the pod ready.";
 case Street:return guarding?"One officer blocks the exit. @ near\nthe officer to draw him out.":"Use @ at both red radios to call\nthe squad. Check the far side of\nthe street for a familiar face.";
 case Roof17:return "Stand within three tiles below a\nred nest. Hold ~ to guide a grenade.\nRelease on the red light. Step out\nof the red lane before the shot.";
 case Strider:return "Load at the center crate with @.\nFire with @ from each striped pad.\nMove when the sight stops. The\nStrider needs time to aim again.";
 case Rack:return "Hold ~ beside each blue column.\nKeep it held until the orb arrives.\n@ fires at the lock. A spent column\ngoes dark.";
 case Office:return "Press @ beside the switch next to\nEli. Then take the lift to the right.";
 default:return "Hold ~ at the lit column. Move with\nthe orb. Fire @ when the core opens.\nA closed shell deflects your shot.\nThe other column lights on a hit.";
 }
}
void battle(){
 raven::buck=raven::shells()!=0;motionFrame=false;openingDamage=0;
 if(site17==Pit){coast::fightBug();foe=base=68;enemyMove=enemy_intent::Move::Ram;
  note=enemy_intent::forecast(enemyMove);}
 else fight(site17==Street,site17==Relay);
}
void landed(int n){
 spark=20;where=node(n);
 if(site17==Cells){progress17^=(3<<n)&7;FX(clickfx);}
 else{progress17|=1<<n;FX(ding);}
 if(clear()){
  FX(gate);
  if(site17==Street){
   officer={pip==Pt{12,6}?11:12,6};guarding=true;scene=15;FX(radio);return;
  }
  if(site17==Strider){scene=44;FX(crack);return;}
  if(site17==Core){freeze=65;FX(shortout);return;}
  after=site17==Drill?5:site17==Yard17?46:site17==Cells?44:site17==Roof17?22:site17==Strider?39:site17==Rack?40:32;
 }else if(site17==Core)after=34;
}
bool hazard(){return site17==Roof17||site17==Strider||site17==Core;}
bool open(){return age17%112>=46&&age17%112<99;}
bool hot(int i){return !done(i)&&(site17!=Core||i==int(progress17!=0));}
bool extra(){return site17==Cells||site17==Street;}
bool bonus(){return site17==Pit||site17==Yard17||site17==Relay||site17==Street||site17==Roof17||site17==Strider;}
bool blocked(Pt p){
 if(site17==Pit&&!clear()&&dist(p,node(0))<=1)return true;
 if(site17==Pit&&p==Pt{11,5})return true;
 if(site17==Drill&&p==Pt{3,4})return true;
 if(guarding&&p==officer)return true;
 if(extra()&&p==patient)return true;
 if(site17==Relay&&(p==Pt{4,5}||(!clear()&&p==node(0))))return true;
 if(site17==Street&&p.y==4&&(distanceI(p.x-8)<2||p.x==2))return true;
 if(site17==Office&&(p==Pt{9,5}||p==Pt{6,5}||p==Pt{12,5}))return true;
 if(site17==Core&&p.y==4&&p.x>=8)return true;
 if(site17==Office&&clear()&&at(p)==0)return false;
 return at(p)>=0&&site17!=Strider&&site17!=Pit&&site17!=Relay;
}
void act(Pt p){
 if(extra()&&p==patient){
  if(site17==Cells){
   if(!friendSeen){friendSeen=true;found|=brother;tea=clampI(tea+1,9);say(9,10);}
   else say(37);
  }else say(got(brother)?20:19);
  return;
 }
 if(site17==Street&&p==Pt{2,4}){say(49);return;}
 if(site17==Office&&p==Pt{9,5}){say(41);return;}
 if(site17==Pit&&p==Pt{11,5}){say(clear()?45:48);return;}
 if(site17==Drill&&p==Pt{3,4}){say(45);return;}
 if(p==gate){if(safe()&&site17<Core)travel(site17+1);else{markTime=80;FX(tickfx);}return;}
 if(guarding&&p==officer){battle();return;}
 if(safe())return;
 if(site17==Strider&&p==supply&&!holding){holding=true;FX(coil);return;}
 int n=at(p);
 if(n<0)return;
 if(site17==Pit||site17==Relay){battle();return;}
 if(site17==Cells||site17==Street||site17==Office){
  if(!done(n)||site17==Cells)landed(n);
  else FX(tickfx);
 }else markTime=60;
}
void aimBegin(){
 lifting=true;aim=pip;aimDelay=0;
 if(site17==Roof17)aim.y=4;
 contact=precision::foot(aim);contact.y-=10;
 FX(cursorfx);
}
bool canHit(Pt p){
 int n=at(p);
 if(n<0||done(n))return false;
 return site17!=Roof17||(distanceI(pip.x-p.x)<=1&&pip.y>4&&pip.y<=7);
}
void launch(){
 Pt p=player.foot(),dst=precision::foot(aim);
 face=field::look(pip,aim);where=aim;
 lure.place(p.x,p.y,16);lure.launch(dst.x,dst.y,0,14);shoot=true;
 lifting=false;lockout=heldDir();FX(eject);
}
void impact(){
 int n=at(where);
 if(!canHit(where)){markTime=50;FX(tickfx);return;}
 if(scent()){slot17=n;wind=1;FX(rattle);}
 else{landed(n);FX(crack);}
}
void slew(Pt& p,Pt q,int v){
 int dx=q.x-p.x,dy=q.y-p.y;
 int d=distanceI(dx)+distanceI(dy);
 if(d<=v){p=q;return;}
 p.x+=(dx*v+(dx>0?d/2:-d/2))/d;p.y+=(dy*v+(dy>0?d/2:-d/2))/d;
}
Pt grip(){
 Pt f=player.foot();
 return {f.x+field::direction[face].x*20+(face<=1?10:0),f.y-18+field::direction[face].y*9};
}
bool beam(){
 if(!holding)return false;
 if(site17==Strider){
  int n=at(pip);if(n<0||done(n)){markTime=70;FX(tickfx);return true;}
  slot17=n;trail=player.foot();trail.y-=15;charge={152,21};
 }else if(site17==Core||site17==Rack){
  if(site17==Core&&!open()){markTime=50;FX(tickfx);return true;}
  trail=grip();charge=site17==Core?Pt{165,50}:Pt{118,37};
 }else return false;
 holding=false;ready=14;FX(eject);return true;
}
void pull(int n){
 slot17=n;face=field::look(pip,node(n));tally=1;FX(siphon);
}
void controls(int d){
 if(keypad::b_pressed()&&steer()&&!clear()){aimBegin();return;}
 if(keypad::b_held()&&(site17==Core||site17==Rack)&&!holding&&!clear()){
  for(int i=0;i<2;i++)if(hot(i)&&dist(pip,node(i))<=1){pull(i);return;}
  markTime=28;
 }
 if(keypad::a_pressed()){
  if(beam())return;
  if(site17==Pit&&!clear()&&dist(pip,node(0))<=2){battle();return;}
  if(site17==Strider&&!clear()&&dist(pip,supply)<=1){act(supply);return;}
  for(int i=0;i<4;i++){Pt p=field::step(pip,i);
   if((p==gate||blocked(p))&&i==face){act(p);return;}
  }
  for(int i=0;i<4;i++){Pt p=field::step(pip,i);
   if(p==gate||blocked(p)){face=i;act(p);return;}
  }
  markTime=55;return;
 }
 if(d<0||d==lockout)return;
 face=d;Pt p=field::step(pip,d);
 if(!inside(p))return;
 if(blocked(p)||p==gate){lockout=d;act(p);return;}
 player.start(pip,d);
}
void hazardClock(){
 // A short tracking pass, a long stationary warning, then a single contact.
 // Keep the charge in hand on damage. Neither menus nor speech spend this time.
 if(!hazard()||safe()||freeze)return;
 int cycle=site17==Strider?146:184;
 if(++flood==cycle)flood=0;
 if(flood==cycle-62)FX(rattle);
 if(flood>=cycle-62&&flood<cycle-40)warningX=player.foot().x;
 if(flood==cycle-40)FX(clickfx);
 if(flood==cycle-9){
  FX(crack);laser=8;
  if(distanceI(player.foot().x-warningX)<13){
   flinch=16;hp-=site17==Strider?7:4;
   if(hp<=0){mode=DOWN;hp=0;FX(failfx);}
  }
 }
}
bool tick(){
 if(keypad::start_pressed()){
  mode=MENU;FX(acceptfx);return true;
 }
 if(keypad::select_pressed())glance=glance?0:65;else if(glance)--glance;
 motionFrame=false;
 if(spark)--spark;
 if(laser)--laser;
 if(flinch)--flinch;
 if(markTime)--markTime;
 if(reload)--reload;
 if(scene){
  --scene;
  if(site17==Strider){
   if(scene==27)FX(rattle);
   if(scene==13)FX(shortout);
   if(!scene)say(39);
  }
  return true;
 }
 if(after>=0){
  int n=after;after=-1;say(n,n==2||n==14?n+1:n);return true;
 }
 if(freeze){
  if(--freeze==41)FX(crack);
  if(!freeze)say(35);
  return true;
 }
 ++age17;
 int d=heldDir();
 if(d!=lockout)lockout=-1;
 hazardClock();if(mode!=FIELD)return true;
 if(site17==Core&&age17%112==46&&!clear())FX(coil);
 if(site17<=Drill&&age17%299==131)FX(searush);
 if(ready){
  int t=--ready;
  trail.x+=(charge.x-trail.x)/(t+1);trail.y+=(charge.y-trail.y)/(t+1);
  if(!t){landed(slot17);FX(shortout);}
  return true;
 }
 if(tally){
  if(!keypad::b_held()){tally=0;FX(clickfx);return true;}
  if(++tally>=12){tally=0;holding=true;FX(coil);}
  return true;
 }
 if(wind){
  ++wind;Pt to=precision::foot(where);
  slew(swarm,to,7);
  if(swarm==to){wind=0;landed(slot17);}
  return true;
 }
 if(shoot){if(lure.step(0)){shoot=false;impact();}return true;}
 if(lifting){
  if(keypad::l_pressed()){lifting=false;lockout=d;FX(clickfx);return true;}
  if(!keypad::b_held()){launch();return true;}
  if(d<0||d!=combo)aimDelay=0;
  if(d>=0&&!aimDelay){
   Pt p=field::step(aim,d);
   if(inside(p)){aim=p;face=field::look(pip,p);if(canHit(aim))FX(ding);}
   aimDelay=6;
  }
  if(aimDelay)--aimDelay;
  combo=d;Pt g=precision::foot(aim);g.y-=10;slew(contact,g,6);return true;
 }
 if(!player.active())controls(d);
 if(!player.active()||mode!=FIELD)return true;
 steps17+=2;motionFrame=true;player.advance(2);
 if(!player.active()){
  pip=player.to;
  if(bonus()&&pip==bag&&!looted){
   looted=true;hp=clampI(hp+8,48);tea=clampI(tea+1,9);ammo=clampI(ammo+2,12);
   FX(ding);say(43);
  }else if(site17==Strider&&pip==supply&&!holding)act(supply);
  else if(site17==Pit&&!clear()&&pip==Pt{6,6}&&!reload)battle();
 }
 return true;
}
void guardScreen(){
 interference();
 int x=88+contact_art::entrance(),y=39,f=resultAge(),d=f-impactAge(),key=0;
 bool rush=enemyMove==enemy_intent::Move::Ram;
 if(mode==FIGHT){
  if(guardOpen()){key=0;y-=frameNo%31<9?2:0;}
  else{key=rush?int(frameNo%64>12):int(frameNo%80<19);x+=key?2:0;}
 }
 if(mode==RHYTHM&&hitAge<12){key=1;x+=hitAge%4<2?-2:2;y-=2;}
 if(mode==RESULT&&!win&&!ran&&(stun||reversed)){
  if(rush&&d<0){
   key=d<-8?1:2;
   int t=clampI(d+8,8);
   x+=12-t*t/4;
   y-=t*(8-t)/2;
   if(d<-8)for(int i=0;i<3;i++)rect(144+i*4,85+(i*7+f)%6,4,1,61);
  }else if(d>=-14&&d<0){key=d<-10?1:2;y-=(d+14)*(-d)/5;}
  else if(d>=0&&d<12){key=guarded?1:2;y+=clampI(7-d,6);}
 }
 if(win){key=f<7?1:3;y+=clampI((f-38)*2,50);}
 if(!win||f<63){
  fighterShadow(x+32,95,27-clampI(f-38,25));
  draw(x,y,guardian17+3584*key,64,56-clampI(y-42,55));
 }
 if((win&&f>=10&&f<38)||(!win&&d>=0&&d<16&&(stun||reversed)))east::debris(120,92,win?f-10:d,16);
 screen+=14*120;impactFx();screen-=14*120;
}
void prop(Pt p,int k){
 Pt q=precision::foot(p);east::shadow(q.x,q.y,7,0);
 put(q.x-8,q.y,16,20,props17+320*k);
}
void orb(Pt p){
 put(p.x-8,p.y+10,16,20,props17+320*(8+age17/4%2),80);
 if(age17%12<5)glint(p.x-7,p.y-3,2,62);
}
void npc(int x,int y,const u8* sheet,int id){
 int pose=mode==TALK&&portrait()==id&&frameNo%20<10?2:(frameNo+x)%193<4?1:0;
 put(x-14,y,28,28,sheet+784*pose);
}
void targetRing(Pt p,int color,int r){
 for(int s:{-1,1})for(int t:{-1,1}){
  int x=p.x+r*s,y=p.y+r*t;
  rect(x-(s>0?3:0),y+1,4,1,40);rect(x-(s>0?3:0),y,4,1,color);
  rect(x,y-(t>0?3:0),1,4,color);
 }
}
void cast(){
 int t=frameNo;
 switch(site17){
 case Pit:{
  if(!clear()){
   int y=114-(t%87<11);
   east::shadow(136,112,23,0);put(104,y,64,56,guardian17+3584*(t/37%2));
  }else{
   east::shadow(136,112,13,0);put(128,112,16,14,kkShell15);
  }
  put(168,96,32,32,kkVort+1024*int(clear()&&mode==TALK));break;
 }
 case Drill:put(40,80,32,32,kkVort+1024*(mode==TALK?1:clear()?2:0));break;
 case Cells:case Street:{
  put(90,144,28,28,passenger(site17==Cells?1:3,t%201<29?14:19));
  if(site17==Street){
   east::shadow(136,81,19,0);
   put(104,82,64,56,kkDog11+3584*(t/19%3),-2);
   put(26,80,28,28,quiet15+784*(mode==TALK&&portrait()==3?3:t%182<5?1:0));
   if(guarding)put(officer.x*16-6+scene*3,112,28,28,passenger(4,scene?5+(scene/3)%4:t%170<20?14:9));
  }
  break;
 }
 case Relay:{
  npc(72,96,kkAlyx11,4);
  if(mode==TALK&&idx<line0+13){
   npc(172,76,kkMoss11,7);npc(201,76,kkEli11,6);
  }
  if(!clear()){
   int x=136+(sineLut[(t*3)&255]-128)/18,y=98+(sineLut[(t*5)&255]-128)/35;
   east::shadow(x,113,9,12);put(x-12,y,24,20,kkSaw+480*(t/3%3),40);
  }
  break;
 }
 default:break;
 case Office:npc(152,96,kkEli11,6);npc(200,96,kkMoss11,7);npc(104,96,kkAlyx11,4);break;
 }
}
void objects(){
 if(site17==Core){
  int pose=clear()?3:open()?2:age17%112>30?1:0;
  draw(117+(spark>12?age17%3-1:0),12,core17+7680*pose,96,80);
 }
 if(site17==Strider&&clear()&&scene){
  for(int i=0;i<3;i++)east::debris(151+i*10,32+i*5,(44-scene+i*4)%23,11);
 }
 if(site17==Strider&&!clear()&&age17%75<11)glint(151,21,3,119);
 if(site17==Rack&&!clear())glint(118,37,3+(age17/6)%3,62);
 if(site17!=Core){
  Pt e=precision::foot(gate);east::shadow(e.x+3,e.y-4,7,0);
  put(e.x-5,e.y-4,16,26,kkGate15+416*safe());
 }
 if(!looted&&bonus())prop(bag,12);
 if(site17==Strider)prop(supply,13);
 for(int i=0;i<count();i++){
  Pt p=node(i),u=precision::foot(p);int on=done(i),x=u.x,y=u.y;
  switch(site17){
  case Pit:case Relay:break;
  case Drill:prop(p,on);break;
  case Yard17:case Roof17:prop(p,4+on);break;
  case Office:case Cells:if(site17!=Office||!on)prop(p,2+on);break;
  case Street:prop(p,14+on);break;
  case Strider:
   for(int k=0;k<5;k++)rect(x-8+k*3,y-3-k%2,2,3,on?86:62);
   targetRing({x,y-4},on?86:62,9);break;
  default:
   prop(p,6+hot(i));
   if(hot(i)&&(!holding||slot17!=i)&&(!ready||slot17!=i)){
    int k=slot17==i?tally:0;Pt f=grip();
    orb({x+(f.x-x)*k/12,y-22+(f.y+22-y)*k/12+(age17/8%2)});
   }
  }
 }
 if(site17==Cells){
  for(int k=0;k<2;k++){
   int x=precision::foot(node(k)).x,y=precision::foot(node(k)).y-4;
   for(int n=1;n<=7;n++){
    int dx=x+n*6,dy=y+(k?-1:1)*n*4;
    rect(dx,dy+1,2,1,40);rect(dx,dy,2,1,age17/4%7==n-1?62:85);
   }
  }
 }
 if(scent()){
  for(int i=0;i<2;i++){
   int x=swarm.x+(i?10:-9),y=swarm.y+(i?6:-1);
   east::shadow(x,y,10,0);
   put(x-17,y,34,28,(where.x*16+8>=swarm.x?kkAntEast14:kkAnt14)+952*((age17/(wind?3:14)+i)&3),-2);
  }
 }
}
const char* hint(){
 if(flinch)return "Step out of the red lane!";
 if(safe())return "East gate open";
 if(guarding)return "Stop the officer at the gate";
 switch(site17){
 case Pit:return "@ Face the guard";
 case Drill:case Yard17:return lifting?"Guide with pad    Release ~":"Hold ~ to steer the scent";
 case Cells:return "@ Switch and neighbor";
 case Relay:return "@ Catch the Manhack";
 case Street:return "@ Call both crews";
 case Roof17:return lifting?"Aim at red    Release ~":"Stand below a nest    Hold ~";
 case Strider:return holding?"@ Fire from a striped pad":"@ Load at the center";
 case Rack:return holding?"@ Return the charge":"Hold ~ by a blue column";
 case Office:return "@ Release the clamps";
 default:return holding?(open()?"@ Fire now!":"Wait for it to open"):"Hold ~ at the lit column";
 }
}
void world(){
 camX=camY=numPeople=0;
 const u8* bg=site17<Yard17?shore17+38400*(site17-Pit):
  site17<Street?prison17+38400*(site17-Yard17):
  site17<Rack?uprising17+38400*(site17-Street):tower17+38400*(site17-Rack);
 if(site17==Strider&&clear()){
  int key=scene>37?0:scene>31?1:scene>25?2:scene>19?3:4;
  bg+=38400*key;
 }
 backdrop(bg);
 if(hazard()&&!safe()&&!freeze&&flood>=(site17==Strider?146:184)-62){
  int k=(site17==Strider?146:184)-flood;
  for(int s:{-1,1})for(int y=56+(age17&3);y<149;y+=5)rect(warningX+12*s,y,1,3,k>=40?61:125);
  if(laser){
   rect(warningX-3,17,7,128,124);rect(warningX-1,17,3,128,62);
   east::debris(warningX,132,8-laser,8);
  }else targetRing({warningX,129},k>=40?62:125,6+k/12);
 }
 objects();cast();
 Pt f=player.foot();int pose=motionFrame?1+((steps17/8)&3):0;
 put(f.x-10+(flinch>10?flinch%3-1:0),f.y,20,28,(!pose&&age17%159<4)?hevBlink+560*face:hevSteps+560*(9*face+pose));
 if((holding||tally||ready)&&site17>=Rack){
  int key=ready?(ready>=9?2:3):1;
  put(f.x-22+(face==1?8:0),f.y+(face==1?3:0),44,30,kkHands11+1320*(4*face+key),face==1?-4:1);
  if(holding)orb(grip());
 }
 if(ready){
  if(site17>=Rack)orb(trail);
  else{rect(trail.x-1,trail.y-3,3,7,40);rect(trail.x,trail.y-3,1,6,62);}
 }
 if(shoot){
  int x=lure.left(),y=lure.foot()-lure.elevation();
  east::shadow(x,lure.foot(),5,lure.elevation());rect(x-3,y-5,7,5,40);rect(x-2,y-6,5,5,scent()?86:61);rect(x-2,y-5,2,2,119);
 }
 finishWorld();
 if(spark){Pt c=precision::foot(where);if(site17==Core)c={165,61};if(site17==Strider)c={152,31};east::debris(c.x,c.y-7,20-spark,13);}
 if(lifting){
  Pt g=precision::foot(aim);g.y-=10;
  targetRing(contact,canHit(aim)?62:94,6);
  if(canHit(aim))glint(g.x,g.y,2,62);else pixel(g.x,g.y,94);
 }
 if(mode!=FIELD||glance||freeze||scene)return;
 if((age17>26&&age17<76)||markTime||flinch||lifting||holding||tally||spark||guarding||(!safe()&&age17%270>216)){
  const char* s=hint();int w=16;
  for(auto p=s;*p;p++)w+=*p=='@'||*p=='~'?14:advanceBy[(int)*p];
  int x=(240-w)/2,y=site17>=Strider?138:4;
  if(site17>=Strider&&f.y>=128)y=4;
  if(site17==Strider&&y==4)x=5;
  panel(x,y,w,19,flinch?125:93);text(x+8,y+6,s,94);
 }
}
void ending(){
 if(endingAge<800)++endingAge;
 int t=endingAge;
 backdrop(blackPlate);
 if(t==141)FX(radio);
 if(t==409)FX(closefx);
 if(t==457){BED(saltair);FX(searush);}
 if(t<140){
  backdrop(tower17+76800);draw(117,12,core17+23040,96,80);
  draw(67,91,hevSteps+560*18,20,28);draw(98,88,kkAlyx11+784*2,28,28);
  for(int i=0;i<35;i++)pixel((23*i+51)%221,11+i*67%126,i%2?62:119);
  if(t>45){int k=clampI((t-45)*2,120);rect(0,0,k,160,40);rect(240-k,0,k,160,40);}
 }else if(t<390){
  int n=t-140;lightTable(780+clampI((n-116)/2,148));
  projectFace(780+clampI((n-116)/2,148),n%7<4&&n<188?(n/7)%3:0);
  if(t<352){
   panel(8,115,224,36,94);text(18,123,t<240?"A week in transit, Dr. Freeman.":"And still you arrive",94);
   text(18,135,t<240?"A second on the clock.":"precisely on time.",94);
  }
 }else if(t<456){
  int k=clampI((456-t)/3,12);rect(120-k,18,k*2+1,117,94);
 }else{
  int a=t-456;
  if(a<205){
   backdrop(kkTide15+76800);glint(133,29,1+a/12%3,62);
   panel(10,97,220,49,94);text(20,106,"Lookout / Radio",62);
   text(20,121,"The light's still on.",94);text(20,132,"Your boots are dry.",94);
  }else{
   text(48,23,"HALF MOTHER 2",62,2);
   rect(33,48,174,1,82);text(55,61,"A handheld RPG by Sam",94);
   text(45,77,"Built with Butano and Maxmod",85);
   text(61,94,"Half-Life 2 by Valve",85);
   text(51,110,got(brother)?"Two brothers made it home.":"The kettle is still warm.",62);
   text(68,137,"^ Return to title",94);
  }
 }
}
}
