#pragma once
namespace stage16 {
// Clear separation between the panorama and the one instrument in the
// foreground. Everything below the rail is tied to the same 44px portrait.
// One contiguous DMA lays down both cards. Their backgrounds never depend on
// the turn. Draw only the face, wheels, lamps and changing text over them.
struct Console {
 alignas(4) u8 ink[240*53]{};
 constexpr void fill(int x,int y,int w,int height,int value){
  for(int v=0;v<height;v++)for(int u=0;u<w;u++)ink[(y+v-107)*240+x+u]=value;
 }
 constexpr Console(){
  fill(0,107,240,53,112);fill(0,107,240,1,82);
  fill(4,109,101,50,40);fill(1,112,107,44,40);fill(2,111,105,46,40);
  fill(3,110,103,48,68);fill(3,112,103,44,94);
  fill(4,111,101,2,95);fill(4,155,101,2,92);
  fill(4,112,46,44,113);
  for(int y=0;y<44;y+=4)fill(4,112+y,46,2,82);
  fill(50,112,1,44,68);fill(52,112,52,12,40);
  fill(54,145,47,7,40);fill(55,146,45,5,64);
  fill(111,110,125,1,83);fill(110,111,127,46,80);
  fill(109,112,1,44,83);fill(237,112,1,44,83);fill(111,157,125,1,83);
 }
};
constexpr Console basePlate{};
void plate(int x,int y,int w,int h,int edge,int shade){
 rect(x+3,y,w-6,h,112);rect(x+1,y+1,w-2,h-2,112);rect(x,y+3,w,h-6,112);
 rect(x+3,y+1,w-6,1,edge);rect(x+2,y+2,w-4,h-4,shade);
 rect(x+1,y+3,1,h-6,edge);rect(x+w-2,y+3,1,h-6,edge);
 rect(x+3,y+h-2,w-6,1,edge);
}
void numSingle(int x,int y,int value,int shade){
 char str[]={char('0'+value),0};text(x,y,str,shade);
}
void label(int cx,int y,const char* s,int ink){
 int x=cx-battleWidth(s)/2;
 text(x+1,y+1,s,112);text(x,y,s,ink);
}
const char* tell(){
 using enum enemy_intent::Move;
 if(guardOpen())return "Shell open";
 switch(enemyMove){
  case Ram:return "Charging";
  case Caught:return "Caught off guard";
  case Recharge:return "Baton cooling";
  case Sweep:return "Low sweep";
  case Baton:return "Baton raised";
  case Coast:return "Blades snagged";
  case Clip:return "Flyby";
  case Spin:return "Rotor dive";
  case Focus:return "Focusing";
  case Flash:return "Lens flaring";
  case Sting:return "Claws drawn";
  case Lurch:return "Reaching";
  case Pounce:return "About to leap";
  case Venom:return "Poison bite";
  default:return "Out of breath";
 }
}
void marquee(const char* name){
 bool danger=enemy_intent::power(enemyMove)>0;

 if(mode==FIGHT){
  int w=battleWidth(name)+20;
  plate(4,3,w,17,83,112);
  text(16,8,name,95);rect(10,9,3,5,85);
  // Intention comes before damage. No omniscient enemy health gauge.
  const char* message=tell();
  int n=battleWidth(message)+15;
  if(danger)n+=13;
  int x=236-n;
  plate(x,3,n,17,danger?106:50,112);
  text(x+7,8,message,danger?127:86);
  if(danger){
   int force=enemy_intent::power(enemyMove);
   if(force>=10)num(219,8,force,126);else numSingle(222,8,force,126);
  }
 }else if(mode==RESULT&&guardWindow){
  int d=impactAge()-resultAge();
  if(d>0){
   int x=clampI(d,16),ink=d<=6?62:84;
   if(!guardReady){
    for(int a:{-1,1})for(int j=0;j<4;j++){
     int u=120+a*(7+2*x+j),v=91-j;
     rect(u-1,v-1,3,3,112);rect(u-1,182-v-1,3,3,112);
    }
    for(int a:{-1,1})for(int j=0;j<4;j++){
     int u=120+a*(7+2*x+j),v=91-j;
     pixel(u,v,ink);pixel(u,182-v,ink);
    }
    if(d<=11)draw(114,85,buttons+288,12,12);
   }else{
    for(int a:{-1,1})for(int j=0;j<8;j++)rect(119+j*a,90-j/2,2,2,85);
   }
  }
 }
 // A three-stroke fracture opens up as the guard reveals its joint.
 if(mode==FIGHT&&guardOpen()){
  int a=clampI(choiceAge,7);
  for(int sign:{-1,1})for(int k=0;k<=3;k++){
   int x=123+sign*(8+a-k),y=58+k;
   pixel(x,y+1,112);pixel(x,y,62);pixel(x,64-k,62);
  }
 }
 if(mode==FIGHT&&foe*3<=base&&battleAge>8){
  // A visibly tired opponent gives an opening without exposing an exact HP count.
  int n=frameNo%45;
  if(n<21){
   int y=49-n/2;
   for(int i=0;i<3;i++)rect(152+i*3,y-i*2,3,1,85);
  }
 }
}
void identity(){
 bool fall=rolling();
 int dt=resultAge()-impactAge();
 bool hit=mode==RESULT&&!ran&&!win&&stun&&!guarded&&unsigned(dt)<12;
 bool guard=mode==RESULT&&!ran&&!win&&(bracing||guarded);
 int trim=hit?125:focusReady?62:fall&&target<=0?126:85;
 int expression=hit?1:guard?2:focusReady||mode==RHYTHM?3:frameNo%187<5?1:0;
 draw(6,112,combatFace16+1936*expression,44,44);
 text(56,115,"Gordon",95);
 if(focusReady)glint(96,118,3,62);
 else if(guard)draw(90,112,orders::atlas.c[0][6],12,12);
 else rect(98,116,3,4,trim);
 text(54,131,"HP",40);
 int d=fall?(reelPhase*15)>>4:0;
 int shade=hp<=12||(fall&&target<=0)?2:fall?1:0;
 gauge::drum(74,126,hp/10,hp%10?0:d,shade);
 gauge::drum(88,126,hp%10,d,shade);
 // The red tail is still rolling. It can be saved by tea or a winning blow.

 int n=clampI((hp*45+47)/48,45),m=clampI((target*45+47)/48,45);
 if(n)rect(55,146,n,5,125);
 if(m){rect(55,146,m,5,shade==2?124:18);rect(55,146,m,2,shade==2?126:20);}
 for(int i=1;i<4;i++)pixel(54+12*i,150,40);
 if(braking&&fall){rect(67,131,2,6,107);rect(70,131,2,6,107);}
}
void ordersPanel(){
 bool shotgun=arsenal()&&raven::armedShot();
 const char* names[]={"Crowbar",shotgun?"Shotgun":"Pistol","Brace","Tea","Run"};
 const int icons[]={0,shotgun?8:1,6,7,2};

 int step=clampI(4-choiceAge,4);
 for(int i=0;i<5;i++){
  int x=112+i*25,y=115;
  bool chosen=i==selected;
  bool disabled=(i==1&&!gunAvailable())||(i==3&&(!tea||target>=48));
  if(chosen){
   y-=2-step/2;
   int ink=disabled?92:i==0&&focusReady?62:94;
   rect(x+2,y,19,19,ink);rect(x,y+2,23,15,ink);
   rect(x+2,y+1,19,1,95);rect(x+2,y+17,19,1,disabled?90:61);
   for(int n=0;n<3;n++)rect(x+8+n,y+19+n,7-n*2,1,ink);
  }else{
   rect(x+1,y+2,21,15,81);rect(x+3,y+1,17,1,82);
  }
  draw(x+6,y+3,orders::atlas.c[disabled&&!chosen?2:chosen?1:0][icons[i]],12,12);
  if(disabled){rect(x+15,y+11,7,6,112);rect(x+17,y+9,4,3,113);pixel(x+18,y+14,92);}
 }
 int at=selected;
 text(115,137,names[at],95);
 if(at==0){
  if(focusReady)text(165,137,"x2",62);
  if(hearing){
   int phase=sound_battle::phase(pulseTick);
   for(int i=-3;i<=3;i++){
    int n=clampI(7-distanceI(i)-phase/2,6);
    rect(210+i*3,151-n/2,2,n?n:1,n>3?62:85);
   }
  }
  text(115,148,focusReady?"Charged strike":guardOpen()?"Exposed joint":hearing?"Suit pulse":"} Listen",focusReady?62:85);
 }else if(at==1){
  if(!hasPistol)text(115,148,"Not equipped",84);
  else{
   int rounds=shotgun?raven::shells():ammo;
   if(rounds>=10)num(165,137,rounds,62);else numSingle(165,137,rounds,62);
   text(115,148,!gunAvailable()?"No rounds":late17::guardFight()?(guardOpen()?"Exposed joint":"Armoured shell"):arsenal()&&ammo&&raven::shells()?"} Switch weapon":shotgun?"Wide burst":blade?"Dense armour":"Single shot",85);
  }
 }else if(at==2)text(115,148,enemy_intent::power(enemyMove)?"Catch it. Charge up.":"No blow to catch",86);
 else if(at==3){num(144,137,tea,62);text(115,148,!tea?"Empty flask":target>=48?"At full health":"Restore up to 24 HP",85);}
 else text(115,148,"Back to the field",85);
 if(at<=1&&(at==0||gunAvailable())){
  int strength=primaryDamage(at==1)*(at==0&&focusReady?2:1);
  text(187,137,"DMG",84);if(strength>=10)num(212,137,strength,62);else numSingle(218,137,strength,62);
 }
}
void exchange(){
 int age=resultAge();
 bool counter=mode==RESULT&&guardWindow;
 bool hit=mode==RESULT&&!win&&!ran&&(stun||reversed)&&age>=impactAge();
 bool loaded=mode==RHYTHM&&hits==16;
 if(reversed||loaded){rect(111,110,125,1,62);rect(111,157,125,1,62);}
 if(mode==RHYTHM){
  if(hits>=10)num(116,118,hits,95);else numSingle(121,118,hits,95);text(131,118,hits==1?"hit":"hits",94);
  text(183,118,"DMG",84);if(damage>=10)num(212,118,damage,62);else numSingle(218,118,damage,62);
  if(shooting){
   rect(119,130,109,1,82);
   label(173,138,shotgunBlast?"Buckshot":"Single shot",86);
   return;
  }
  int pulse=sound_battle::phase(pulseTick);
  for(int i=0;i<16;i++){
   int x=117+7*i;
   int lit=hits>i;
   int h=lit&&i==hits-1?clampI(6-hitAge/2,6):0;
   rect(x,132-h,5,6+h,lit?(i%4==3?61:84):113);
   rect(x,132-h,5,2,lit?(i%4==3?62:86):82);
  }
  if(loaded)label(173,145,"Perfect chain!",62);
  else if(finishedBlow())text(116,145,"~ Finish",62);
  else if(hits>=2&&target<48)text(116,145,"~ Recover",86);
  else if(hits>=breakCount())label(173,145,"Knocked off guard",86);
  else if(hearing)label(173,145,"Suit pulse",85);
  else if(hits>1)label(173,145,"In sync",86);
  else label(173,145,"Contact!",94);
  // A small speaker flickers with the track only while listening.
  if(hearing&&pulse<6)glint(222,148,4-pulse/2,85);
  return;
 }
 const char* title=ran?"Escaped":win?"All clear":reversed?"Reversal!":guarded?(bracing?"Charged!":"Guarded"):counter?(bracing?"Braced":"Incoming!"):interrupted?"Interrupted":sipping?"Hot tea":banked?"Reclaimed":hit?"Hit!":"Opening";
 const char* body=ran?"Back to the field":win?(enemyKind==enemy_intent::Kind::Officer?"The baton falls.":arsenal()?"The way is clear.":"The motor fades."):reversed?"Next swing x2":hit?(bracing?"Next swing x2":guarded?"A glancing hit":"The suit takes it."):counter?tell():interrupted?"A free moment.":sipping?"The flask is warm.":tell();
 label(173,116,title,counter&&!bracing?126:reversed||win||bracing?62:95);
 rect(119,127,109,1,82);
 label(173,132,body,86);
 if(ran)return;
 if(hit){
  text(119,145,"HP",94);
  if(reversed)text(163,145,"No damage",85);
  else{ text(201,145,"-",126);if(stun>=10)num(210,145,stun,126);else numSingle(210,145,stun,126);}
 }else if(sipping||bankHeal){
  text(119,145,"HP",94);text(201,145,"+",85);num(210,145,sipping?healed:bankHeal,85);
 }else if(damage){
  if(hits>=10)num(119,145,hits,94);else numSingle(124,145,hits,94);text(135,145,hits==1?"hit":"hits",86);
  text(181,145,"DMG",84);if(damage>=10)num(209,145,damage,62);else numSingle(215,145,damage,62);
 }else if(counter&&bracing)label(173,145,"Hold steady",94);
}
void paint(const char* name){
 marquee(name);
 auto dma=(volatile unsigned*)0x40000d4;
 dma[0]=(unsigned)basePlate.ink;dma[1]=(unsigned)(screen+107*120);
 dma[2]=0x84000000+3180;
 asm volatile("nop; nop; nop":::"memory");
 identity();
 if(mode==FIGHT)ordersPanel();else exchange();
}
}
