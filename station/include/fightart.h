// Small repeat plates for the two industrial opponents. Two 64x32 designs
// baked into long scanlines so the game can still scroll in one DMA per row.
namespace signalPlate {
constexpr int sample(int x,int y,bool blade){
 if(blade){
  // Alternating teeth, lit at the cutting edge and dull at the root.
  int edge=y<16?y:31-y;
  int d=(x+64-2*edge)&63;
  if(d<2&&edge>10)return 108;
  if(d<4&&edge>6)return 106;
  if(d<8)return 105;
  if(d<16)return 104;
  if(d<25&&edge<10)return 81;
  if(d>=51&&d<54&&edge<6)return 104;
  return 80;
 }
 // Linked lozenges in cold blue. A short glint runs across one bevel.
 int k=y<16?y:31-y;
 int v=x<32?x:63-x;
 int d=v-2*k;
 if(d==0||d==1)return k>=10?83:82;
 if(d>=-5&&d<=-1)return 81;
 if(d>1&&d<=8)return k<5?82:81;
 if(d>=16&&d<19&&k<=3)return 81;
 return 80;
}
struct Field {
 alignas(4) u8 cells[64][304]{};
 constexpr Field(){
  for(int y=0;y<64;y++)for(int x=0;x<304;x++)
   cells[y][x]=sample(x%64,y%32,y>=32);
 }
};
constexpr Field field{};
}
// Two independent, wrapping maps. Each byte holds one contribution to an indexed colour.
FAST void interference(){
 screen=(volatile u16*)(0x6000000+page*0xa000);
 int t=frameNo;
 // The command strip and header will paint these rows themselves.
 if(mode==INTERLUDE)rect(0,0,240,21,80);
 if(mode==FIGHT)rect(0,123,240,37,80);
 else rect(0,102,240,58,80);
 if(patrol||blade){
  auto dma=(volatile unsigned*)0x40000d4;
  for(int y=21;y<102;y++){
   int wave=(sineLut[(y*(blade?7:4)+t*2)&255]-127)>>(blade?3:4);
   int v=blade?y+t/5:y-t/5;
   int row=(v&31)+(blade?32:0);
   int off=(wave+(blade?((v&32)?t:-t):t/2))&62;
   const u8* strip=signalPlate::field.cells[row];
   dma[0]=(unsigned)(strip+off);dma[1]=(unsigned)(screen+y*120);
   dma[2]=0x80000000+120;
   asm volatile("nop; nop; nop":::"memory");
  }
  return;
 }
 auto pal=(volatile u16*)0x5000000+128;
 for(int i=0;i<48;i++)pal[i]=lensPalette[48*((t/3)&31)+i];
 for(int y=21;y<102;y++){
  int shift=(int(sineLut[(3*y+2*t)&255])-127)*(turn%3==2?18:8)/128;
  int bend=(int(sineLut[(2*y-t)&255])-127)/13;
  int x1=(8+shift+256)&254;
  int x2=(t/2+256+bend)&254;
  const unsigned* first=(const unsigned*)(optics+(x1&2)*32768+(((y+12+bend)&127)*512)+(x1&252));
  const unsigned* second=(const unsigned*)(graticule+(x2&2)*32768+(((y-t/3)&127)*512)+(x2&252));
  auto dest=(volatile unsigned*)(screen+y*120);
  for(int i=0;i<60;i+=4){
   dest[i]=first[i]+second[i];dest[i+1]=first[i+1]+second[i+1];
   dest[i+2]=first[i+2]+second[i+2];dest[i+3]=first[i+3]+second[i+3];
  }
 }
}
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
 alignas(4) u8 ink[40*28]{};
 constexpr Sleeve(){
  for(int y=0;y<28;y++)for(int i=0;i<22;i++){
   int x=2+(y>>1)+i;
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
 if(t<17){
  // The hooked tip crosses the contact on the first cel, then carries
  // down through the target. The grip withdraws toward the right corner.
  int pose=t<4?1:t<9?2:t<13?3:0;
  int u=shooting?168+clampI(9-t,9)*2:t<4?x+2:t<9?x+6+(t-4)*4:158+(t-9)*4;
  int v=shooting?48:t<4?y-18+t*2:t<9?y-16+(t-4)*2:48;
  if(v<48)draw((u&~1)+24,v+39,sleeve.ink,40,49-v);
  draw(u&~1,v,(shooting?kkShot:kkSwat)+1920*pose,48,40);
  if(shooting&&t<4){
   for(int i=0;i<6;i++)rect(x+5+8*i,y+(i*3>>1),8,2,63);
   if(shotgunBlast)for(int j:{-1,1})for(int i=0;i<5;i++)
    rect(x+6+9*i,y+j*(13-i*3)+i,7,1,62);
  }
  if(shooting&&t>=4&&t<14){
   int dt=t-4;
   rect(203+dt*3,52-dt*(11-dt)/2,5,3,112);
   rect(204+dt*3,53-dt*(11-dt)/2,3,1,62);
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
 if(sipping&&healed)fight_type::pop(49,71,healed,age,3);
 if(!win){
  int t=age-impactAge();
  if(stun&&t>=0){
   fight_type::pop(55,69,stun,t,guarded?0:2);
   if(guarded&&t<12){
    for(int k=-1;k<=1;k++)glint(91+27*k,74-k*k*5-t/2,1+(12-t)/3,86);
   }
  }
  return;
 }
 // Organic enemies already play their own burrow / release sequences.
 if(!blade&&!arsenal()&&age>=18&&age<60){
  int n=clampI((age-18)/8,4);
  int u=age-18;
  draw(96+((u/4)&~1),31-u*(56-u)/70,(patrol?flyGuard:flyDrone)+1920*n,48,40);
 }
 if(age>=12&&age<48){
  int t=age-12;
  if(t<8&&!arsenal())draw(102,33,contact_art::spark.cells[t<5],36,34);
  for(int i=0;i<9;i++){
   int x=121+(i-4)*t*2/3,y=54+(t*(t-22-(i%4)*5))/14;
   if(y<12||y>82)continue;
   int c=i&1?62:116;
   if(t<17){rect(x-1,y-1,4,3,112);rect(x,y,2,1,c);pixel(x+i%3,y-1,119);}
   else if(t<29)pixel(x,y,c);
  }
 }
 if(age>=58&&age<73&&!arsenal())glint(131,43,7-(age-58)/2,119);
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
  }else if(stun>0&&!win){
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
 int age=resultAge();
 using enemy_intent::Move;
 int key=(frameNo/7)%5==0?0:1;
 if(mode==RHYTHM||ran)key=2;
 else if(!win){
  if(enemyMove==Move::Recharge||enemyMove==Move::Caught||interrupted)key=0;
  else if(mode==RESULT&&stun){
   int t=age-impactAge();
   key=t<-9?1:t<0?2:t<(guarded?5:11)?3:0;
  }else if(enemyMove==Move::Sweep)key=1;
 }
 if(!(win&&age>=18)){
  int x=76+(mode==RESULT&&!ran&&hits&&age<12?(age%6<3?3:-3):0);
  if(mode==RESULT&&guarded&&age>=impactAge())x-=clampI(impactAge()+9-age,8);
  x+=contact_art::entrance()+contact_art::kick();
  int advance=mode==RESULT&&!win&&!ran&&stun?clampI(7-distanceI(age-impactAge()),7):0;
  int lift=mode==RHYTHM?clampI(6-hitAge,4):0;
  fighterShadow(x+44,79+advance/2,21+advance);
  draw(x&~1,18+advance/2-lift,patrolBattle+5632*key,88,64);
 }
 impactFx();
}
