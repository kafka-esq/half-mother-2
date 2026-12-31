#pragma once
// Painted rows move at independent speeds. A single palette bias produces
// the pulse on the downbeat. No per-frame bitmap transforms or stretching.
namespace phase16 {
constexpr int rgb(int r,int g,int b){return r+32*g+1024*b;}
constexpr int inks[7][6]={
 {rgb(1,2,7),rgb(3,4,11),rgb(4,7,15),rgb(6,10,18),rgb(9,15,20),rgb(16,12,14)},
 {rgb(4,2,7),rgb(7,3,9),rgb(9,4,9),rgb(12,5,10),rgb(15,8,10),rgb(17,10,7)},
 {rgb(1,4,6),rgb(2,7,9),rgb(3,9,10),rgb(3,11,12),rgb(5,14,15),rgb(8,16,14)},
 {rgb(3,1,5),rgb(6,2,7),rgb(8,3,8),rgb(11,4,8),rgb(13,6,10),rgb(15,8,10)},
 {rgb(3,2,6),rgb(6,3,10),rgb(9,4,13),rgb(11,6,15),rgb(14,7,16),rgb(14,10,17)},
 {rgb(3,3,5),rgb(5,6,6),rgb(6,8,6),rgb(9,10,7),rgb(11,13,7),rgb(16,13,8)},
 {rgb(4,2,7),rgb(8,4,8),rgb(11,6,10),rgb(13,7,11),rgb(16,9,11),rgb(17,12,11)}
};
constexpr u8 ramp[32]={0,1,2,2,2,1,1,0,0,0,0,0,1,2,3,4,5,2,2,1,2,2,2,1,0,0,1,2,2,2,1,0};
}
FAST void interference(){
 screen=(volatile u16*)(0x6000000+page*0xa000);
 int t=frameNo;
 int k=int(enemyKind);
 int pulse=mode==INTERLUDE?0:clampI(6-sound_battle::phase(pulseTick),6);
 int impact=mode==RHYTHM?clampI(6-hitAge,6):0;
 auto pal=(volatile u16*)0x5000000+128;
 for(int i=0;i<32;i++){
  int n=phase16::ramp[i];
  int kick=n>2?pulse/2+impact:n==2?impact/2:0;
  pal[i]=phase16::inks[k][n]+kick*1057;
 }
 int roll=k==4?-t:k==1?t:(k==2?-t/3:t/4);
 int amplitude=k==4?15:k==2?10:k==0?7:12;
 int velocity=k==1||k==4?3:2;
 int pitch=k==6?3:k==3?2:4;
 const u8* baseLine=ringPlate16+k*368*128;
 auto dma=(volatile unsigned*)0x40000d4;
 int rows=mode==INTERLUDE?84:107;
 for(int y=0;y<rows;y++){
  int a=int(sineLut[(pitch*y+t*velocity)&255])-127;
  int b=int(sineLut[(y*2-t)&255])-127;
  int dx=roll+((a*(amplitude+impact*2)+b*4)>>7);
  int row=y+(k==1?t/2:k==2?t/4:-t/5)+(b>>5);
  dma[0]=(unsigned)(baseLine+(row&127)*368+(dx&126));dma[1]=(unsigned)(screen+y*120);
  dma[2]=0x80000000+120;
  asm volatile("nop; nop; nop":::"memory");
 }

}
