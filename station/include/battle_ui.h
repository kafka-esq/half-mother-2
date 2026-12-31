void cutterEnemy(){
 using enemy_intent::Move;
 int age=resultAge();
 if(!win||age<18){
  int pose=(frameNo/3)&1;
  int x=88+(sineLut[(frameNo*5)&255]-127)/14;
  int y=24+(sineLut[(frameNo*3)&255]-127)/48;
  if((mode==FIGHT||mode==RESULT)&&!ran&&!win){
   if(enemyMove==Move::Coast||interrupted||enemyMove==Move::Caught){
    pose=(frameNo/12)&1;
    y=26+(sineLut[(frameNo*2)&255]-127)/90;
   }else if(mode==RESULT&&stun){
    // The flyby crosses the screen. The dive hangs back for a longer
    // windup, then comes straight down. Both recoil on a successful guard.
    int t=age-impactAge();
    pose=t<0?2:t<9?3:pose;
    if(enemyMove==Move::Clip){
     int u=t<-10?-clampI(20+t,10):t>10?clampI(20-t,10):t;
     x+=u*(t>=0&&guarded?-2:2);
    }else{
     int u=t<-4?-clampI(t+16,7):t<0?9+4*t:clampI(9-t,9);
     y+=u;
     if(guarded&&t>=0)x-=clampI(13-t,11);
    }
   }else if(enemyMove==Move::Spin)pose=2;
  }
  x+=contact_art::entrance()+contact_art::kick();
  // The rotor loses momentum, pitches and sheds its two blades first.
  if(win){
   int u=age<6?2:age<12?-3:1;
   x=88+u;y=24-(age>>2);
   pose=age<8?(age/4)&1:0;
  }
  fighterShadow(x+32,83,18+(y-24));
  draw(x&~1,y,kkBlade+3584*pose,64,56);
  if(win&&age>=12)glint(x+31,y+20,age-10,119);
 }else if(age<52){
  int t=age-18;
  // Split the fixed-pitch picture at the hubs. Only the detached ends
  // spin. Each new angle and its specular edge has an authored silhouette.
  for(int j=0;j<41;j++){
   int y=27+j+t*(t-5)/14;
   if(y>=85)break;
   const auto* row=kkBlade+(j+6)*64+19;
   for(int i=0;i<26;i++){
    int c=row[i];
    if(c)pixel(107+i+(t>>2),y,c>=120?(t>9?112:121):c);
   }
  }
  for(int side:{-1,1}){
   int x=120+side*(20+t*2),y=48+side*4+t*(t-17)/9;
   static constexpr int dx[][2]={{1,-1},{1,0},{2,1},{1,2},{0,1},{-1,2},{-2,1},{-1,0}};
   int key=(t/3+(side>0?0:3))&7;
   for(int pass=0;pass<2;pass++)for(int k=-7;k<=7;k++){
    int u=dx[key][0],v=dx[key][1];
    int px=x+side*k*u,py=y+k*v;
    if(py<11||py>82)continue;
    if(!pass)rect(px-1,py-1,3,3,112);
    else rect(px,py,u==1||u==-1?1:2,v==2?2:1,k<3?115:119);
   }
   if(t<8)glint(x,y,3-t/3,62);
  }
 }
 impactFx();
}
// Commandless close-ups keep the field score and pause the entire field simulation.
void surprise(){
 int t=encounter;
 interference();
 rect(0,84,240,76,80);
 if(patrol){
  int pose=t<25?0:t<43?1:t<64?2:3;
  draw(76+(t<12?12-t:0),18,patrolBattle+5632*pose,88,64);
  if(t>60){
   for(int i=0;i<4;++i){
    int px=i*57+12;
    for(int j=0;j<35;++j){
     int off=(sineLut[(j*23+t*13+i*31)&255]-127)/16;
     pixel(px+off,60+j,94);pixel(px+off+1,60+j,119);
    }
   }
  }
 }else{
  bool left=focusId<0||drones[focusId].x>player.foot().x;
  int pose=t<12?(left?7:8):t<24?(left?1:6):t<40?0:t<54?2:t<68?3:t<73?4:5;
  int offset=clampI(24-t,24);
  draw(88+(left?offset:-offset),23+(t<40?offset/8:0),battleDrone+3584*pose,64,56);
 }
 panel(10,91,220,49,patrol?92:62);
 text(20,100,patrol?"Civil Protection":"City Scanner",patrol?94:62);
 rect(20,111,199,1,49);
 text(20,120,patrol?(t<50?"The baton crackles.":"You're stunned!"):(t<50?"The lens locks onto you.":"A blinding flash!"),8);
}
#include "hunter_art.h"
void ivory(int x,int y,int w,int h){
 rect(x+3,y,w-6,h,40);rect(x,y+3,w,h-6,40);
 rect(x+1,y+2,w-2,h-4,40);
 rect(x+2,y+1,w-4,h-2,68);rect(x+2,y+3,w-4,h-6,94);
 rect(x+3,y+2,w-6,2,95);rect(x+3,y+h-4,w-6,2,92);
}
// Recessed seven-row drums. Single-digit numerals have their own shapes.
// A crossing from 40 to 39 moves both reels on the same tick.
void reelDigit(int x,int y,int value,int shift,int color){
 static constexpr u8 digits[10][7]={
  {14,27,27,27,27,27,14},{4,12,28,12,12,12,30},
  {14,27,3,6,12,24,31},{30,3,3,14,3,3,30},
  {6,14,30,22,31,6,6},{31,24,24,30,3,27,14},
  {14,24,24,30,27,27,14},{31,27,3,6,6,12,12},
  {14,27,27,14,27,27,14},{14,27,27,15,3,3,14}
 };
 rect(x,y,10,14,112);rect(x+1,y+1,8,2,113);rect(x+1,y+10,8,3,80);
 rect(x+1,y+14,8,1,95);
 for(int j=0;j<10;++j){
  int row=j+shift,d=(value-(row>=10)+10)%10;
  if(row%10>=7)continue;
  int bits=digits[d][row%10];
  for(int i=0;i<5;++i)if(bits&(16>>i))pixel(x+i+2,y+j+3,color);
 }
}
// A fifteen-row strip wraps from the displayed digit to its predecessor.
// Both drums advance during the same carry, including the last 10 -> 09.
namespace gauge {
struct Strip {
 alignas(4) u8 ink[3][10][30*12]{};
 constexpr Strip(){
  for(int tint=0;tint<3;tint++)for(int digit=0;digit<10;digit++)
   for(int y=0;y<30;y++){
    int row=y%15-2,glyph=y<15?digit:(digit+9)%10;
    int bits=row>=0&&row<10?fight_type::figures[glyph][row]:0;
    for(int x=0;x<12;x++){
     bool mark=x>=2&&x<10&&(bits&(512>>x));
     ink[tint][digit][12*y+x]=mark?(tint==2?126:tint==1?62:95):112;
    }
   }
 }
};
constexpr Strip strip{};
void drum(int x,int y,int digit,int phase,int tint){
 draw(x,y,strip.ink[tint][digit]+12*phase,12,15);
 rect(x,y,12,1,113);rect(x,y+14,12,1,113);rect(x,y+15,12,1,95);
 rect(x,y,1,15,113);rect(x+11,y,1,15,113);
}
}
void gordonCard(){
 bool boss=hunterFight||coast::flying;
 bool falling=rolling();
 bool hurt=mode==RESULT&&!ran&&!win&&stun&&
    (hunterFight?unsigned(gunAge-62)<10:coast::flying?unsigned(coast::clock-47)<10:unsigned(resultAge()-impactAge())<10);
 bool brace=!boss&&mode==RESULT&&!ran&&!win&&(bracing||guarded);
 bool focus=!boss&&focusReady;
 ivory(5,123,117,36);
 // A small suit lamp, never a second timing display.
 int lamp=hurt?125:focus?61:falling?107:83;
 if(!boss&&hearing&&sound_battle::phase(pulseTick)<5)lamp=85;
 rect(8,127,1,28,lamp);
 rect(12,153,17,1,92);rect(15,152,11,1,92);
 auto art=suited?(hurt||brace?hevWindup+560*int(hurt):frameNo%181<4?hevBlink:hevSteps):
      frameNo%181<4?stepsBlink:stepsArt;
 draw(10,127+int(hurt),art,20,28);
 text(33,128,"Gordon",40);
 text(33,144,"HP",41);
 int phase=falling?(hunterFight?(frameNo%6)*15/6:(reelPhase*15)>>4):0;
 int tint=hp<13||(!boss&&falling&&target<=0)?2:falling?1:0;
 gauge::drum(48,139,hp/10,hp%10?0:phase,tint);
 gauge::drum(62,139,hp%10,phase,tint);
 text(77,144,"/48",64);
 if(hunterFight){
  text(78,128,braced?"Boost":"HEV",braced?99:65);
  if(plated)text(100,144,"+4",50);
 }else if(coast::flying)text(82,128,"RPG",64);
 else if(hasPistol){
  bool heavy=arsenal()&&raven::armedShot();
  text(72,128,heavy?"Shells":"Ammo",64);num(104,128,heavy?raven::shells():ammo,40);
 }else if(suited)text(91,128,"HEV",65);
 if(!hunterFight&&falling){
  int y=141+(frameNo/5)%3;
  if(braking){rect(101,144,3,7,50);rect(106,144,3,7,50);}
  else for(int n=0;n<2;n++)for(int k=0;k<3;k++)
   rect(102+k,y+n*4+k,6-k*2,1,target<=0?122:107);
 }else if(focus){
  glint(105,147,4,99);pixel(105,147,62);
 }
}
// 12x12 native silhouettes. The same glyphs stay readable on both paper
// and dark menu rows. # is the outline, + a warm accent and * a cool edge.
namespace orders {
constexpr char signs[][145]={
 "............"
 ".......####."
 "......#***.#"
 ".....#**..#."
 "....#++#...."
 "...#++#....."
 "..#++#......"
 ".#++#......."
 ".#*#........"
 ".#*#........"
 "..#........."
 "............",
 "............"
 "............"
 ".##########."
 "#*********##"
 ".#######.##."
 "..#++#.#...."
 "..#++###...."
 ".#++#......."
 ".#++#......."
 ".###........"
 "............"
 "............",
 "...###......"
 "..#++#..#..."
 "..#++#..##.."
 "..#++####*#."
 "..#++##****#"
 "..#++####*#."
 "..#++#..##.."
 "..#++#..#..."
 "..#++#......"
 "..##+#......"
 "....##......"
 "............",
 ".........#.."
 ".....#..#*#."
 "....#*##*#.."
 "...#*##*#..."
 "..#*##*#..#."
 ".#*##*#..#+#"
 "..##*#..#+#."
 "..#*#..#+#.."
 ".#*#..#+#..."
 "..#....#...."
 "............"
 "............",
 "............"
 "......##...."
 ".....#*#...."
 "....#**####."
 "...#******#."
 "....#**##*#."
 ".....#*##*#."
 "......###*#."
 "........#+#."
 "........#+#."
 ".........#.."
 "............",
 "............"
 "....#..#...."
 ".#..#**#..#."
 ".#*#*++*#*#."
 "..#*++++*#.."
 "..#*++++*#.."
 ".#*#*++*#*#."
 ".#..#**#..#."
 "....#..#...."
 "............"
 "............"
 "............",
 "............"
 "...######..."
 ".##******##."
 ".#**++++**#."
 ".#*++++++*#."
 ".#*++++++*#."
 ".#**++++**#."
 "..#**++**#.."
 "...#****#..."
 "....#**#...."
 ".....##....."
 "............",
 "....####...."
 "...#++++#..."
 "...#****#..."
 "..#******#.."
 "..#*#****#.."
 "..#++++++#.."
 "..#++**++#.."
 "..#++++++#.."
 "..#*#****#.."
 "..#******#.."
 "...######..."
 "............",
 "............"
 "............"
 "....#######."
 ".###******##"
 "#********##."
 ".#######*#.."
 "...#++#*#..."
 "..#++#.##..."
 ".#++#......."
 "..##........"
 "............"
 "............"
};
constexpr auto icons(){
 struct Sheet{alignas(4) u8 c[3][9][144]{};};
 Sheet sheet;
 for(int a=0;a<3;a++)for(int n=0;n<9;n++)for(int i=0;i<144;i++){
  char ch=signs[n][i];
  sheet.c[a][n][i]=ch=='#'?(a==1?40:112):ch=='+'?(a==2?83:a==1?108:62):ch=='*'?(a==2?84:a==1?83:86):0;
 }
 return sheet;
}
constexpr auto atlas=icons();
}
void orderRow(const char* first,const char* second,const char* third){
 int count=third?3:2;
 for(int i=0;i<count;++i){
  int w=count==2?116:77,x=5+i*w;
  bool focus=i==selected;
  if(focus){
   ivory(x,102,w-2,20);
   for(int j=0;j<=3;j++)rect(x+5+j,108+j,1,7-2*j,107);
  }else panel(x,102,w-2,20,90);
  int icon=(hunterFight||coast::flying)?3+i:(i==count-1?2:i);
  int a=x+(count==2?22:10);
  draw(a,106,orders::atlas.c[focus][icon],12,12);
  text(a+15,109,i==0?first:i==1?second:third,focus?40:94);
 }
}
// The text is centred by the same proportional advances as the field UI.
int battleWidth(const char* s){
 int w=0;
 for(;*s;s++)w+=advanceBy[int(*s)];
 return w-1;
}
void actionStrip(){
 bool heavy=arsenal()&&raven::armedShot();
 const char* titles[]={"Crowbar",heavy?"Shotgun":!hasPistol?"-":"Pistol","Brace","Pocket","Run"};
 const int marks[]={0,heavy?8:1,6,7,2};
 rect(0,100,240,23,112);
 for(int i=0;i<5;i++){
  int x=i*48;
  bool active=selected==i,locked=(i==1&&!gunAvailable())||(i==3&&!tea);
  bool primed=i==0&&focusReady;
  if(active){
   int paper=locked?92:primed?62:94;
   rect(x+1,103,46,17,paper);rect(x+3,101,42,1,paper);rect(x+3,121,42,1,paper);
   rect(x+2,102,44,1,95);rect(x+2,120,44,1,locked?90:primed?60:92);
   for(int j=0;j<3;j++)rect(x+7+j,105+j,1,5-2*j,locked?65:107);
  }else{
   rect(x+1,102,46,19,80);
   rect(x+2,101,44,1,primed?62:82);
   rect(x+2,121,44,1,81);
  }
  if(i!=1||hasPistol)draw(x+18,101,orders::atlas.c[locked?2:int(active)][marks[i]],12,12);
  int ink=active?(locked?65:40):primed?62:locked?84:94;
  text(x+24-battleWidth(titles[i])/2,113,titles[i],ink);
  if(primed)glint(x+35,106,2+(frameNo/11)%2,active?107:62);
 }
}
void battleHeader(const char* name,int remaining){
 rect(0,0,240,2,112);rect(0,18,240,3,112);
 rect(0,2,2,16,112);rect(238,2,2,16,112);
 rect(2,2,236,16,80);rect(4,1,232,1,83);rect(4,18,232,1,82);
 rect(3,2,1,16,82);rect(236,2,1,16,82);
 // Sight brackets and a warm centre pin.
 for(int s:{-1,1}){
  int x=14+s*5;
  rect(x,7,1,6,85);
  rect(x-(s>0?2:0),6,3,1,85);rect(x-(s>0?2:0),13,3,1,85);
 }
 rect(13,9,3,2,62);
 text(26,6,name,95);
 text(111,6,"HP",85);
 rect(128,6,80,8,112);
 int w=(76*remaining+base-1)/base;
 if(mode==RHYTHM&&hitAge<16){
  int before=clampI(foe-damage+hitValue,base);
  int lost=(76*before+base-1)/base-w;
  rect(130+w,7,lost*(16-hitAge)/16,5,hitAge<4?95:61);
 }
 if(remaining){
  bool danger=remaining<=base/4;
  rect(130,7,w,5,danger?125:84);
  rect(130,7,w,1,danger?126:86);rect(130,11,w,1,danger?123:83);
 }
 for(int i=1;i<4;i++)rect(129+i*19,10,1,2,112);
 num(214,6,remaining,94);
}
void battleDetails(){
 int risk=enemy_intent::power(enemyMove);
 if(selected==0||selected==1){
  bool gun=selected==1;
  if(gun&&!gunAvailable()){
   text(131,130,hasPistol?"Out of ammo":"No pistol",126);
  }else{
   const char* label=focusReady&&!gun?"Critical ready":
      (room==Highway||room==LowTide)?(gun?(raven::armedShot()?"Buckshot":"Carapace"):"Stagger"):
      room==Raven?raven::attackName():gun?(blade?"Deflected":patrol?"Piercing":"Lens shot"):
      (blade?"Jam blades":patrol?"Blunt":"Short reach");
   text(131,130,label,62);
   if(!gun&&focusReady)num(213,130,2*primaryDamage(false),62);
   else num(213,130,primaryDamage(gun),94);
  }
 }else if(selected==2)text(131,130,risk?"Block for focus":"No attack due",62);
 else if(selected==3){
  if(!tea||target>=48)text(131,130,!tea?"Empty flask":"Full health",tea?86:126);
  else{
   text(131,130,"Tea",94);text(181,130,"+",86);
   num(188,130,clampI(48-target,24),86);text(205,130,"HP",86);
  }
 }else text(131,130,"Leave safely",86);
 if(selected==1&&arsenal()&&ammo&&raven::shells()){
  text(131,143,raven::armedShot()?"} Use pistol":"} Use shotgun",86);
 }else if(risk){
  const char* danger=(room==Highway||room==LowTide)?"Sting":room==Raven?raven::riskName():
    blade?(risk==8?"Dive":"Flyby"):patrol?(risk==6?"Sweep":"Baton"):"Flash";
  text(131,143,danger,94);
  text(208,143,"-",126);num(213,143,risk,126);
 }else text(131,143,enemyMove==enemy_intent::Move::Caught?"Surprise attack!":arsenal()?"Catching breath":blade?"Blades snagged":patrol?"Recharging":"Focusing",86);
}
void impactCard(){
 if(ran){text(131,136,"Escaped!",86);return;}
 if(bracing||sipping){
  text(131,130,sipping?"Hot tea":"Braced",62);
  if(sipping){text(192,130,"+",86);num(198,130,healed,86);}
 }else if(hits>1){
  num(131,130,hits,86);text(146,130,"hits",86);
  num(189,130,damage,62);text(205,130,"DMG",94);
 }else{
  text(131,130,"Damage",94);num(213,130,damage,62);
 }
 if(mode==RHYTHM){
  text(131,143,hits==sound_battle::limit?"Perfect!":finishedBlow()?"Finishing blow!":hits>=matchup::file(enemyKind).stability?"Off balance!":critical?"Critical hit!":shooting?"Direct hit":"Solid hit",hits==sound_battle::limit?62:86);
 }else if(win)text(131,143,"Clear!",86);
 else if(interrupted)text(131,143,"Interrupted!",86);
 else if(stun&&resultAge()>=impactAge()){
  text(131,143,bracing&&focusReady?"Focused":guarded?"Guarded":"HP loss",94);
  num(213,143,stun,guarded?86:126);
 }else if(stun)text(131,143,bracing?"Standing firm":"Counterattack",126);
 else text(131,143,"No counter",86);
}
void battleScreen(){
 if(mode==INTERLUDE){surprise();return;}
 if(room==Highway&&coast::flying){coast::skyScreen();return;}
 if(hunterFight)hunterArt();
 else if(room==Highway||room==LowTide)coast::antScreen();
 else if(room==Raven)raven::battle();
 else{
  interference();
  screen+=14*120;
  if(blade)cutterEnemy();else if(patrol)batonEnemy();else scanner();
  screen-=14*120;
 }
 const char* name=hunterFight?"Hunter-Chopper":(room==Highway||room==LowTide)?"Antlion":room==Raven?raven::enemyName():blade?"Manhack":patrol?"Metrocop":"City Scanner";
 int left=mode==RHYTHM?clampI(foe-damage,base):foe;
 battleHeader(name,left);
 gordonCard();
 panel(123,123,112,36,92);
 if(hunterFight){
  using namespace matchup;
  bool bombs=approachKind==Mines,run=approachKind==Strafe;
  if(mode==FIGHT){
   orderRow("Burst","Bank","Sweep");
   text(131,130,run?"Strafing run":bombs?"Bomb bay open":"Cooling down",run?126:bombs?110:86);
   text(131,143,selected==Bank?"Dodge fire, boost":selected==Sweep?"Shoot the mines":braced?"Boosted salvo":"Aim at engine",94);
  }else{
   panel(5,102,229,20,92);
   text(13,109,win?"It spirals into the water!":gunAge<38?(salvo==Bank?"Gordon leans into the turn.":salvo==Sweep&&bombs?"The mines go up in a chain!":"Pulse fire rattles the hull."):!stun?(run?"The tracers miss by inches!":bombs?"Nothing left to drop.":"Steam pours out of the vents."):(run?"The cannon rakes the boat!":"A mine bursts in the wake!"),94);
   text(131,130,win?"Going down!":salvo==Bank?"Banking":salvo==Sweep?"Mine sweep":"Pulse burst",62);
   if(gunAge>=22&&damage){text(131,143,"Dealt");num(159,143,damage,86);}
   if(gunAge>=62&&stun){text(184,143,"Hit");num(204,143,stun,125);}
  }
  return;
 }
 if(mode==FIGHT){
  actionStrip();battleDetails();return;
 }
 panel(5,102,229,20,92);
 if(mode==RHYTHM){
  const char* line=hits==sound_battle::limit?"All sixteen hits connected!":
   hits>1?"Another hit!":shooting?(shotgunBlast?"Gordon fires the shotgun.":"Gordon fires the pistol."):"Gordon swings the crowbar.";
  text(13,109,line,cascadeMoment()?62:94);
 }else text(13,109,note,94);
 impactCard();
}
