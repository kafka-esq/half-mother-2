#pragma once
// The JS background painter and the ROM both consume these world rectangles.
namespace waterway{
struct Bank{int x,y,w,h,style;};
constexpr Bank banks[]={
 {272,184,176,96,1},
 {504,60,112,79,2},
 {612,336,156,104,2},
 {788,64,148,120,3},
 {992,64,48,128,4},
 {992,304,48,136,4},
 {1184,206,144,96,1},
 {1408,64,108,102,5},
 {144,365,128,75,2},
 {1352,376,160,64,2},
};
struct Dot{int x,y;};
constexpr Dot stops[]={{360,296},{862,200},{1256,318}};
constexpr Dot beacons[]={{198,115},{554,390},{1312,115}};
constexpr Dot raiders[]={{161,232},{471,320},{658,237},{840,322},{1119,225},{1328,175}};
constexpr bool touches(int x,int y,Bank b){
 return x>b.x-14&&x<b.x+b.w+14&&y>b.y-9&&y<b.y+b.h+10;
}
constexpr bool pass(int x,int y,bool open){
 if(x<36||x>1490||y<80||y>425)return false;
 if(!open&&x>978&&x<1054)return false;
 for(auto e:banks)if(touches(x,y,e))return false;
 return true;
}
constexpr int mag(int v){return v<0?-v:v;}
constexpr int landing(int x,int y){
 for(int i=0;i<3;++i)
  if(mag(x-stops[i].x)<=44&&mag(y-stops[i].y)<=38)return i;
 return -1;
}
constexpr int axis(int v,int desired){
 if(!desired)return v>3?v-3:v<-3?v+3:0;
 if(v*desired<0)return 0;
 if(v<desired)return v+2>desired?desired:v+2;
 return v-2<desired?desired:v-2;
}
// Speed and position use quarter pixels. A blocked axis never prevents
// sliding along a bank. The boat has no damage, fuel or reversal penalty.
struct Hull{
 int u=320,v=928,dx=0,dy=0,look=2;
 int x()const{return u/4;}
 int y()const{return v/4;}
 int speed()const{return mag(dx)>mag(dy)?mag(dx):mag(dy);}
 void stop(){dx=dy=0;}
 template<class Can> void glide(int a,int b,bool fast,Can can){
  int limit=fast?22:14;
  if(a&&b)limit=fast?16:10;
  dx=axis(dx,limit*a);dy=axis(dy,limit*b);
  if(a&&!b)look=a>0?2:3;
  else if(b&&!a)look=b>0?0:1;
  else if(a&&b&&look!=(a>0?2:3)&&look!=(b>0?0:1))look=a>0?2:3;
  int next=u+dx;
  if(can(next/4,y()))u=next;
  else {dx=0;if(b)look=b>0?0:1;}
  next=v+dy;
  if(can(x(),next/4))v=next;
  else{dy=0;if(a)look=a>0?2:3;}
 }
 void run(int a,int b,bool fast,bool open){glide(a,b,fast,[open](int x,int y){return pass(x,y,open);});}
};
}
