#pragma once
// Units are 1/256 of an LCD pixel, time is a 30 Hz field tick. The footprint
// and elevation are independent. Only the rendered anchor is rounded.
// Bounds are the 720x256 largest room, not an unbounded simulation.
namespace kinetics {
constexpr int unit=256;
constexpr int px(int q){return (q+128)>>8;}
constexpr int eased(int tick){
 constexpr int weight[]={0,1,2,4,7,10,13,15,16};
 return weight[tick<0?0:tick>=8?8:tick];
}
struct Body {
 int x=0,y=0,z=0,vx=0,vy=0,vz=0;
 int age=0,impacts=0;
 bool asleep=true;
 void place(int u,int v,int h){
  x=u*unit;y=v*unit;z=h*unit;
  vx=vy=vz=age=impacts=0;asleep=true;
 }
 // Choose the initial impulse for a known target. The item is then
 // integrated freely. Targets test for contact after n steps.
 void launch(int X,int Y,int Z,int n){
  vx=(unit*X-x)/n;vy=(unit*Y-y)/n;
  // Round a downward impulse toward the floor. Truncation toward zero
  // left a fractional height on tick n, carrying the load one step too far.
  int dz=unit*Z-z;
  vz=(dz<0?dz-n+1:dz)/n+(n+1)*unit/2;
  asleep=false;
 }
 bool step(int restitution){
  if(asleep)return false;
  ++age;x+=vx;y+=vy;vz-=unit;z+=vz;
  if(z>0)return false;
  z=0;++impacts;vz=(-vz*restitution)>>8;vx/=2;vy/=2;
  if(vz<330||impacts>=3){vx=vy=vz=0;asleep=true;}
  return true;
 }
 int left()const{return px(x);}
 int foot()const{return px(y);}
 int elevation()const{return px(z);}
};
}
