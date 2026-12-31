#pragma once
// The gauge and floating damage use the same cut of type. Each wheel has
// ten rows of ink, with five rows of clear stock before the next number.
namespace fight_type {
constexpr u8 figures[][10]={
 {0x3c,0x7e,0xe7,0xe7,0xe7,0xe7,0xe7,0xe7,0x7e,0x3c},
 {0x18,0x38,0x78,0x38,0x38,0x38,0x38,0x38,0x7e,0x7e},
 {0x7c,0xfe,0xc7,0x07,0x0e,0x1c,0x38,0x70,0xff,0xff},
 {0xfc,0xfe,0x07,0x07,0x3e,0x3e,0x07,0x07,0xfe,0xfc},
 {0x0e,0x1e,0x3e,0x76,0xe6,0xe6,0xff,0xff,0x06,0x06},
 {0xff,0xff,0xe0,0xe0,0xfc,0xfe,0x07,0xc7,0xfe,0x7c},
 {0x3e,0x7e,0xe0,0xe0,0xfc,0xfe,0xe7,0xe7,0x7e,0x3c},
 {0xff,0xff,0x07,0x0e,0x1c,0x1c,0x38,0x38,0x70,0x70},
 {0x7e,0xff,0xe7,0xe7,0x7e,0x7e,0xe7,0xe7,0xff,0x7e},
 {0x3c,0x7e,0xe7,0xe7,0x7f,0x3f,0x07,0x07,0x7e,0x7c}
};
// Stamp the extrusion before the rim. All faces are compiled directly to
// indexed, aligned scanlines to keep the animation off the CPU.
template<int W> constexpr void stamp(u8* data,int pass,int x,int y,int color){
 if(pass==0){
  for(int j=0;j<4;j++)for(int i=-1;i<=1;i++)data[(y+j-1)*W+x+i]=112;
 }else data[y*W+x]=color;
}
struct Digits{
 alignas(4) u8 cells[4][10][12*14]{};
 constexpr Digits(){
  // Ordinary hit, critical hit, HP loss and recovery.
  constexpr u8 colors[][3]={{119,95,85},{95,62,61},{95,126,125},{95,54,84}};
  for(int p=0;p<4;p++)for(int d=0;d<10;d++)for(int pass=0;pass<2;pass++)
   for(int y=0;y<10;y++)for(int x=0;x<8;x++)if(figures[d][y]&(128>>x))
    stamp<12>(cells[p][d],pass,2+x,1+y,colors[p][y<2?0:y<7?1:2]);
 }
};
constexpr Digits digits{};
// A wide, forward-leaning display face with a two-step gold bevel.
constexpr u8 cap[][8]={
 {30,63,115,112,112,115,63,30}, // C
 {28,62,119,99,127,127,115,115}, // A
 {62,127,112,126,63,7,127,62}, // S
 {124,126,103,103,103,103,126,124}, // D
 {127,127,96,126,126,96,127,127}, // E
 {112,112,112,112,96,0,96,96} // !
};
struct Display{
 alignas(4) u8 cells[6][20*20]{};
 constexpr Display(){
  for(int c=0;c<6;c++)for(int pass=0;pass<2;pass++)
   for(int y=0;y<16;y++)for(int x=0;x<14;x++){
    if(!(cap[c][y/2]&(64>>(x/2))))continue;
    int shade=y<2?95:y<7?63:y==7?127:y<13?62:y<15?61:60;
    stamp<20>(cells[c],pass,1+x+(15-y)/4,1+y,shade);
   }
 }
};
constexpr Display banner{};
void burstWord(int t){
 constexpr int glyph[]={0,1,2,0,1,3,4,5};
 constexpr int bounce[]={8,2,-3,-5,-3,-1,1,1,0};
 for(int i=0;i<8;i++){
  int f=t-i/2;
  if(f<0||f>=23)continue;
  int y=0+(i-3)*(i-4)/4;
  if(f<9)y+=bounce[f];
  if(f>18)y-=(f-18)*2;
  y=clampI(y+3,11);
  draw(52+18*i,y,banner.cells[glyph[i]],20,20);
 }
}
// Rise, a short rebound on landing, then drift apart. Avoid scaling text
// at runtime, including on three-digit totals.
void pop(int cx,int y,int value,int age,int tint){
 if(age<0||age>=28||!value)return;
 constexpr int lift[]={0,4,7,10,12,14,15,16,16,15,14,12,10,8,5,2,0,3,5,6,6,5,3,0,1,1,0,0};
 int count=value>=100?3:value>=10?2:1;
 for(int n=count-1;n>=0;n--){
  int t=clampI(age-n,27);
  int x=cx-count*5+10*n+(t>23?(2*n-count+1)*(t-23):0);
  draw(x&~1,y-lift[t],digits.cells[tint][value%10],12,14);
  value/=10;
 }
}
}
