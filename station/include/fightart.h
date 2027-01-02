#include "phase16.h"
// A miss or ordinary hit never swaps in a dead enemy. Keep a common
// impact clock for the two actors, then send only a defeated foe away.
int resultAge(){return mode==RESULT?(win?88:ran?38:50)-delay:0;}
void glint(int x,int y,int size,int color){
 for(int k=-size;k<=size;k++){pixel(x+k,y,color);pixel(x,y+k,color);}
 if(size>=3)rect(x-1,y-1,3,3,119);
}
// Draw into the moving background before the enemy body, even during a hit.
void fighterShadow(int x,int y,int width){
 for(int r=-2;r<=2;r++){
  int w=width-(width*r*r>>3);
  rect(x-w,y+r,w*2,1,112);
 }
}
#include "battle_type.h"
namespace contact_art {
// The warm core breaks into eight tapered rays. Cache both sizes so even
// the heaviest strike only needs one transparent blit at the contact.
struct Spark {
 alignas(4) u8 cells[2][36*34]{};
 constexpr Spark(){
  for(int k=0;k<2;k++)for(int y=-16;y<=16;y++)for(int x=-17;x<=17;x++){
   int u=x<0?-x:x,v=y<0?-y:y;
   int ray=u+v*5;
   if(v+u*5<ray)ray=v+u*5;
   int diag=u+v+4*(u>v?u-v:v-u);
   if(diag<ray)ray=diag;
   int d=ray+u+v-10*k;
   int c=d<6?119:d<13?63:d<19?62:d<22?60:0;
   cells[k][(16+y)*36+x+18]=c;
  }
 }
};
constexpr Spark spark{};
// Continue the orange forearm to the bottom of the scene even on high
// swings. The original hand cel covers the joint at the cuff.
struct Sleeve {
 alignas(4) u8 ink[40*36]{};
 constexpr Sleeve(){
  for(int y=0;y<36;y++)for(int i=0;i<22;i++){
   int x=2+(y*4/9)+i;
   int edge=y-i/3;
   int c=i==0||i==21?112:i<=2?113:i>=18?97:
         edge==7?98:edge==8?112:edge==9?61:i<7?61:i<12?60:i<16?59:98;
   ink[40*y+x]=c;
  }
 }
};
constexpr Sleeve sleeve{};
int kick(){
 static constexpr int offset[]={8,8,6,4,-4,-4,-2,2,2,0};
 if(mode!=RHYTHM||unsigned(hitAge)>=10)return 0;
 int recoil=offset[hitAge];
 if(cascadeMoment())recoil+=recoil/2;
 return hits&1?-recoil:recoil;
}
int entrance(){
 if(mode!=FIGHT||battleAge>=13)return 0;
 int d=12-battleAge;
 return (d*d/4)&~1;
}
void connect(int t){
 bool big=cascadeMoment();
 int side=hits&1?1:-1;
 int x=120+side*(hits%3==2?4:12),y=hits%3==2?39:50;
 if(t<(shooting?16:23)){
  // Follow through with the same hand. As the elbow drops, the cuff
  // stays joined to the forearm down to the rail on every pose.
  int pose=t<4?1:t<9?2:t<14?3:0;
  int u=shooting?168+clampI(9-t,9)*2:x+2+(t<4?0:(t-3)*3);
  int v=shooting?48+(t>10?(t-10)*3:0):y-18+t*2+(t>14?(t-14)*3:0);
  u&=~1;
  if(shotgunBlast){
   int back=clampI(10-t,8);
   draw(156+back*2,45+clampI(t-10,5)*3,buck16+3072*pose,64,48);
  }else{
   if(v<54)draw(u+24,v+39,sleeve.ink,40,54-v);
   draw(u,v,(shooting?kkShot:kkSwat)+1920*pose,48,40);
  }
  if(shooting&&t<4){
   for(int i=0;i<6;i++)rect(x+5+8*i,y+(i*3>>1),8,2,63);
   if(shotgunBlast)for(int j:{-1,1})for(int i=0;i<5;i++)
    rect(x+6+9*i,y+j*(13-i*3)+i,7,1,62);
  }
  if(shooting&&t>=4&&t<14){
   int dt=t-4;
   rect(203+dt*3,52-dt*(11-dt)/2,shotgunBlast?8:5,4,112);
   rect(204+dt*3,53-dt*(11-dt)/2,shotgunBlast?6:3,2,62);
   if(shotgunBlast)rect(206+dt*3,53-dt*(11-dt)/2,4,2,125);
  }
 }
 if(t<8)draw(x-18,y-16,spark.cells[t<3||big],36,34);
 if(t<16){
  for(int i=0;i<8;i++){
   int theta=(i*32+hits*7)&255;
   int r=(big?9:6)+t*(2+(i&1));
   int u=x+((sineLut[theta]-127)*r>>7);
   int v=y+((sineLut[(theta+64)&255]-127)*r>>8);
   if(t<8)glint(u,v,(big?3:2)-t/4,i&1?62:119);
   else rect(u,v,t<12?3:1,1,i&1?61:95);
  }
 }
 if(big){
  fight_type::burstWord(t);
  if(t>=3&&t<21){
   glint(44-t/2,30-t/3,1+(t/3)%4,62);
   glint(194+t/2,18+t/3,4-(t/3)%4,63);
  }
 }
 fight_type::pop(65-t/2,59,hitValue,t,big?1:0);
 if(hits>=2&&!big&&t<21){
  // A note only appears after a successful follow-up.
  int nx=156+t,ny=46-t;
  int c=hits%2?62:86;
  rect(nx-1,ny,7,4,112);rect(nx+3,ny-8,3,11,112);
  rect(nx,ny,5,3,c);rect(nx+4,ny-7,1,8,c);rect(nx+5,ny-6,3,2,c);
 }
}
}
void impactFx(){
 if(mode==RHYTHM&&hitAge<28)contact_art::connect(hitAge);
 if(mode!=RESULT||ran)return;
 int age=resultAge();
 if(hits>1)fight_type::pop(174+age/2,45,damage,age,1);
 if(bankHeal)fight_type::pop(49,71,bankHeal,age,3);
 if(sipping&&healed)fight_type::pop(49,71,healed,age,3);
 if(!win){
  int t=age-impactAge();
  if(reversed&&t>=0&&t<17){
   for(int i=0;i<8;++i){
    int size=(17-t)/5+1;
    glint(120+(2*i-7)*(4+t/3),68-t*2-((i*3+t)%5),size,i&1?85:62);
   }
  }
  if((stun||reversed)&&t>=0){
   fight_type::pop(55,69,stun,t,guarded?0:2);
   if(guarded&&t<12){
    for(int k=-1;k<=1;k++)glint(91+27*k,74-k*k*5-t/2,1+(12-t)/3,86);
   }
  }
  return;
 }
 // Organic enemies already play their own burrow / release sequences.
 if(!blade&&(!arsenal()||patrol)&&age>=18&&age<60){
  int n=clampI((age-18)/8,4);
  int u=age-18;
  draw(96+((u/4)&~1),31-u*(56-u)/70,(patrol?flyGuard:flyDrone)+1920*n,48,40);
 }
 if(age>=12&&age<48){
  int t=age-12;
  if(t<8&&(!arsenal()||patrol))draw(102,33,contact_art::spark.cells[t<5],36,34);
  for(int i=0;i<9;i++){
   int x=121+(i-4)*t*2/3,y=54+(t*(t-22-(i%4)*5))/14;
   if(y<12||y>82)continue;
   int c=i&1?62:116;
   if(t<17){rect(x-1,y-1,4,3,112);rect(x,y,2,1,c);pixel(x+i%3,y-1,119);}
   else if(t<29)pixel(x,y,c);
  }
 }
 if(age>=58&&age<73&&(!arsenal()||patrol))glint(131,43,7-(age-58)/2,119);
}
void scanner(){
 int age=resultAge(),cycle=frameNo%174;
 int pose=cycle<22?0:cycle<35?1:cycle<61?7:cycle<73?1:cycle<110?0:cycle<122?6:cycle<147?8:cycle<160?6:0;
 int dx=(sineLut[(frameNo*2)&255]-127)/30;
 int dy=(sineLut[(frameNo*3)&255]-127)/56;
 dx+=contact_art::entrance();
 if(mode==RHYTHM){pose=2;dx+=contact_art::kick();dy-=clampI(6-hitAge,5);}
 if(mode==FIGHT&&enemyMove==enemy_intent::Move::Flash){
  pose=2;dy=0;
 }
 if(mode==RESULT){
  if(ran){pose=age<12?6:8;dx+=age/2;}
  else if(age<18&&hits){
   pose=age<7?0:2;
   dx=(18-age)/3*(age%6<3?1:-1);dy=-clampI(age/4,3);
  }else if((stun>0||reversed)&&!win){
   pose=age<23?2:age<34?3:age<38?4:age<46?5:0;
   dy=age>=38&&age<46?3:0;
  }else if(interrupted||enemyMove==enemy_intent::Move::Caught)pose=5;
  else pose=enemyMove==enemy_intent::Move::Focus?2:0;
 }
 if(!(win&&age>=18)){
  fighterShadow(120+dx,83,15+dy);
  draw((88+dx)&~1,24+dy,battleDrone+3584*pose,64,56);
 }
 impactFx();
}
void batonEnemy(){
 using enemy_intent::Move;
 int age=resultAge(),n=battleAge%112;
 bool low=enemyMove==Move::Sweep;
 // The feet stay planted. Glove, mask and rear hand absorb the blow.
 int flinch=hits&1?21:22;
 int key=0;
 int x=76+contact_art::entrance(),y=18;
 if(mode==FIGHT){
  if(enemyMove==Move::Baton){
   key=n<35?1:n<41?31:n<49?3:n<55?31:n<67?1:n<89?2:1;
  }else if(low)key=n<34||n>85?15:16;
  else key=n<20?30:0;
 }else if(mode==RHYTHM){
  key=hitAge<7?flinch:hitAge<13?23:hitAge<19?30:low?15:1;
 }else if(win){
  // Knees buckle, then both heels clear the ground at takeoff.
  key=age<4?23:age<8?24:age<13?25:age<15?26:27;
  if(age>=15)y-=2+(age-15)*2;
 }else if(ran){
  key=age<5?1:age<10?4:age<18?5:6;
 }else if(stun||reversed){
  // Both attacks reach the player at the same contact event. Only the
  // bright arcs and their follow-through may come after that instant.
  int t=age-impactAge();
  if(t<0){
   if(low)key=t<-17?15:t<-11?16:t<-2?17:18;
   else key=t<-17?3:t<-14?4:t<-11?5:t<-4?6:t<-2?7:8;
  }else if(guarded){
   key=t<2?(low?19:9):t<5?28:t<9?29:t<12?21:t<17?23:t<21?30:0;
  }else{
   key=t<2?(low?19:9):t<5?(low?20:10):t<8?11:t<11?12:t<14?13:t<17?14:t<22?30:0;
  }
 }else if(interrupted){
  key=age<5?23:age<10?26:age<23?24:age<32?26:age<39?30:0;
 }else key=age<8&&hits?23:age<18?30:0;
 if(!win||age<18){
  fighterShadow(x+44,80,win&&age>=15?17:21);
  draw(x,y,baton17+5632*key,88,64);
 }
 impactFx();
 if(win&&age>=26&&age<63){
  // Leaving the retreat cel's hand, then contacting the floor at 40.
  int d=age-26;
  static constexpr int tx[]={92,90,88,86,84,82,80,78,76,74,72,70,68,66,64,64,62,62,62,60,60};
  static constexpr int ty[]={17,15,14,14,15,17,19,22,26,31,36,43,51,60,70,67,65,65,66,68,70};
  int i=clampI(d,20);
  int k=d<3?0:d<6?1:d<9?2:d<12?3:d<14?4:5;
  fighterShadow(tx[i]+15,81,d<10?5:10);
  draw(tx[i],ty[i],dropped17+768*k,32,24);
  if(d>=14&&d<19)glint(88+d-14,79-(d-14),2-(d-14)/2,86);
 }
}
