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
 rect(0,0,240,21,80);rect(0,102,240,58,80);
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
void impactFx(){
 int age=resultAge();
 if(mode==RHYTHM&&hitAge<19){
  int t=hitAge,side=hits&1?1:-1;
  int x=120+side*(shooting?19:27),y=hits%3==2?56:42;
  if(t<11){
   glint(x,y,6-t/2,shooting?119:62);
   for(int k=0;k<4;k++)pixel(x+(k&1?1:-1)*(t+3),y+(k&2?1:-1)*(t/2+3),119);
  }
  if(t<16)draw(169,43,(shooting?kkShot:kkSwat)+1920*(t/4),48,40);
  x+=side*17-6;y=51-t*(34-t)/12;
  if(hitValue>=10){
   num(x+1,y+1,hitValue,112);num(x-1,y-1,hitValue,112);num(x,y,hitValue,119);
  }else{
   char digit[]={char('0'+hitValue),0};
   text(x+1,y+1,digit,112);text(x-1,y-1,digit,112);text(x,y,digit,119);
  }
  if(hits>=2){
   x=114-side*(30+t);y=63-2*t;
   int c=hits%2?62:94;
   rect(x,y,5,3,c);rect(x+4,y-7,1,8,c);rect(x+5,y-6,3,2,c);
  }
 }
 if(mode!=RESULT||ran)return;
 if(hits>1&&age<36){
  int x=163+age/2,y=46-age*(36-age)/18;
  num(x+1,y+1,damage,112);num(x-1,y-1,damage,112);num(x,y,damage,119);
 }
 if(!win){
  // Feedback stays clear of the glass and of the moving damage number.
  int t=age-impactAge();
  if(guarded&&t>=0&&t<12){
   for(int k=-1;k<=1;k++){
    int x=91+27*k,y=74-k*k*5-t/2;
    glint(x,y,1+(12-t)/3,94);
   }
  }
  return;
 }
 if(!blade&&age>=18&&age<60){
  int n=clampI((age-18)/8,4);
  int u=age-18;
  draw(96+u/4,31-u*(56-u)/70,(patrol?flyGuard:flyDrone)+1920*n,48,40);
 }
 if(age>=15&&age<49){
  int t=age-15;
  for(int i=0;i<7;i++){
   int x=121+(i-3)*t*2/3,y=54+(t*(t-22-(i%4)*5))/14;
   if(y<24||y>79)continue;
   int c=i&1?62:116;
   if(t<17){rect(x-1,y-1,4,3,112);rect(x,y,2,1,c);pixel(x+i%3,y-1,119);}
   else if(t<29)pixel(x,y,c);
  }
 }
 if(age>=58&&age<73)glint(131,43,7-(age-58)/2,119);
}
void scanner(){
 int age=resultAge(),cycle=frameNo%174;
 int pose=cycle<22?0:cycle<35?1:cycle<61?7:cycle<73?1:cycle<110?0:cycle<122?6:cycle<147?8:cycle<160?6:0;
 int dx=(sineLut[(frameNo*2)&255]-127)/30;
 int dy=(sineLut[(frameNo*3)&255]-127)/56;
 if(mode==RHYTHM){pose=2;if(hitAge<8)dx+=hits%2?-4:4;}
 if(mode==FIGHT&&enemyMove==enemy_intent::Move::Flash){
  pose=2;dy=0;
 }
 if(mode==RESULT){
  if(ran){pose=age<12?6:8;dx+=age/2;}
  else if(age<18){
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
  draw(88+dx,24+dy,battleDrone+3584*pose,64,56);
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
  int x=76+(mode==RESULT&&!ran&&age<12?(age%6<3?3:-3):0);
  if(mode==RESULT&&guarded&&age>=impactAge())x-=clampI(impactAge()+9-age,8);
  if(mode==RHYTHM&&hitAge<8)x+=hits%2?-3:3;
  fighterShadow(120,79,21);
  draw(x,18,patrolBattle+5632*key,88,64);
 }
 impactFx();
}
