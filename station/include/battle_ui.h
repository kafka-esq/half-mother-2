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
  if(mode==RHYTHM&&hitAge<8)x+=hits%2?-4:4;
  // The rotor loses momentum, pitches and sheds its two blades first.
  if(win){
   int u=age<6?2:age<12?-3:1;
   x=88+u;y=24-(age>>2);
   pose=age<8?(age/4)&1:0;
  }
  fighterShadow(x+32,83,18+(y-24));
  draw(x,y,kkBlade+3584*pose,64,56);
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
void gordonCard(){
 ivory(5,123,117,36);
 bool falling=rolling();
 bool hurt=hunterFight?(mode==RESULT&&stun&&gunAge>=62&&gunAge<72):
      (mode==RESULT&&!ran&&!win&&stun&&resultAge()>=impactAge()&&resultAge()<impactAge()+10);
 bool brace=!hunterFight&&((guardReady&&guardWindow)||(braking&&falling));
 auto art=suited?(hurt||brace?hevWindup+560*int(hurt):frameNo%181<4?hevBlink:hevSteps):stepsArt;
 rect(11,153,18,1,92);rect(14,152,12,1,92);
 draw(10,127,art,20,28);
 text(34,129,"Gordon",40);
 text(34,144,"HP",41);
 int d=falling?(hunterFight?frameNo%6*10/6:reelPhase*10/16):0;
 int ink=hp<13?125:falling?62:95;
 reelDigit(49,139,hp/10,hp%10?0:d,ink);reelDigit(60,139,hp%10,d,ink);
 text(72,144,"/48",64);
 if(hunterFight){
  text(79,129,braced?"Boost":"HEV",braced?99:65);
  if(plated)text(94,144,"+4",50);
 }else if(room==Highway&&coast::flying){text(82,129,"RPG",64);}
 else if(hasPistol){
  text(76,129,arsenal()&&raven::armedShot()?"Shells":"Ammo",64);num(104,129,arsenal()&&raven::armedShot()?raven::shells():ammo,40);
 }
 if(!coast::flying&&arsenal()&&mode==FIGHT&&selected==1&&ammo&&raven::shells()&&!falling)text(93,144,"} Swap",65);
 if(!hunterFight&&falling){
  // Keep the number legible. Tiny chevrons indicate that damage is still rolling.
  if(braking)text(93,144,"Slow",50);
  else{
   int y=142+(frameNo/5)%3;
   for(int n=0;n<2;n++)for(int k=0;k<3;k++)
    rect(99+k,y+n*4+k,6-k*2,1,target<=0?122:107);
  }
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
 "............"
};
constexpr auto icons(){
 struct Sheet{alignas(4) u8 c[2][6][144]{};};
 Sheet sheet;
 for(int a=0;a<2;a++)for(int n=0;n<6;n++)for(int i=0;i<144;i++){
  char ch=signs[n][i];
  sheet.c[a][n][i]=ch=='#'?(a?40:113):ch=='+'?(a?107:62):ch=='*'?(a?51:86):0;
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
void monitor(){
 if(hunterFight||!((mode==FIGHT&&selected==0)||(mode==RHYTHM&&!shooting)))return;
 if(!hearing){
  if(!turn&&mode==FIGHT)text(80,8,"} Listen",86);
  return;
 }
 int phase=sound_battle::phase(pulseTick);
 int pulse=phase<4?3:phase<8?2:phase>20?1:0;
 int x=88,y=9;
 int c=pulse>1?126:125;
 for(int k=0;k<4;++k)rect(x+k,y+2+k,8-2*k,1,c);
 rect(x,y,3,2,c);rect(x+5,y,3,2,c);
 for(int k=0;k<3;k++){
  rect(x-4-3*k,11-k,2,1+2*k,k<pulse?86:82);
  rect(x+10+3*k,11-k,2,1+2*k,k<pulse?86:82);
 }
}
void battleScreen(){
 if(mode==INTERLUDE){surprise();return;}
 if(room==Highway&&coast::flying){coast::skyScreen();return;}
 if(hunterFight)hunterArt();
 else if(room==Highway)coast::antScreen();
 else if(room==Raven)raven::battle();
 else{
  interference();
  screen+=14*120;
  if(blade)cutterEnemy();else if(patrol)batonEnemy();else scanner();
  screen-=14*120;
 }
 panel(5,2,230,19,92);
 text(13,8,hunterFight?"Hunter-Chopper":room==Highway?"Antlion":room==Raven?raven::enemyName():blade?"Manhack":patrol?"Metrocop":"City Scanner",94);
 int left=mode==RHYTHM?clampI(foe-damage,base):foe;
 monitor();
 rect(131,9,76,5,112);
 if(left)rect(131,9,(76*left+base-1)/base,5,left<=base/4?125:52);
 if(left)rect(131,9,(76*left+base-1)/base,1,left<=base/4?126:86);
 for(int i=1;i<4;i++)pixel(130+i*19,13,112);
 num(214,8,left,94);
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
  bool gun=hasPistol&&(ammo||(arsenal()&&raven::shells()));
  orderRow("Crowbar",gun?(arsenal()&&raven::armedShot()?"Shotgun":"Pistol"):"Escape",gun?"Escape":nullptr);

  if(selected==(gun?2:1))text(131,130,"Leave safely",86);
  else{
   text(131,130,room==Highway?(selected?(raven::armedShot()?"Buckshot":"Carapace"):"Stagger"):room==Raven?raven::attackName():selected?(blade?"Deflected":patrol?"Piercing":"Lens shot"):(blade?"Jam blades":patrol?"Blunt":"Short reach"),62);
   num(213,130,primaryDamage(selected),94);
  }
  int risk=enemy_intent::power(enemyMove);
  if(risk){
   text(131,143,room==Highway?"Sting":room==Raven?raven::riskName():blade?(risk==8?"Dive":"Flyby"):patrol?(risk==6?"Sweep":"Baton"):"Flash",94);
   num(167,143,risk,126);text(183,143,"{ Guard",86);
  }else text(131,143,enemyMove==enemy_intent::Move::Caught?"Surprise attack!":arsenal()?"Catching breath":blade?"Blades snagged":patrol?"Recharging":"Focusing",86);
  return;
 }
 if(mode==RHYTHM){
  // Give the strike the stage. The command row is gone and the damage
  // travels with the contact, with the total retained on the lower card.
  text(131,130,hits>1?"Combo":shooting?"Shot":"Strike",94);
  num(170,130,damage,62);
  if(hits>1){
   num(192,130,hits,86);text(205,130,"hits",86);
   text(131,143,hits==16?"Perfect!":finishedBlow()?"Finishing blow!":hits>=matchup::file(enemyKind).stability?"Off balance!":"In step!",hits==16?62:86);
  }else text(131,143,shooting?(arsenal()&&raven::armedShot()?"Shotgun":"Pistol"):"Crowbar",86);
  return;
 }
 panel(5,102,229,20,92);
 text(13,109,note,94);
 if(ran){text(131,136,"Escaped!",86);return;}
 text(131,130,"Damage",94);num(170,130,damage,62);
 if(hits>1){num(192,130,hits,86);text(205,130,"hits",86);}
 if(win)text(131,143,"Clear!",86);
 else if(mode==RESULT&&guardWindow)text(131,143,guardReady?"Guard ready":"{ Guard",guardReady?86:94);
 else if(mode==RESULT&&stun){
  if(rolling()&&!guarded){text(131,143,braking?"HP slowing":"Hold { Slow HP",86);num(212,143,stun,125);}
  else{text(131,143,guarded?"Guarded":"HP loss",94);num(185,143,stun,guarded?86:125);}
 }
 else if(interrupted)text(131,143,"Interrupted!",86);
 else if(mode==RESULT)text(131,143,"No counter",86);
}
