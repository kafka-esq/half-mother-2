#pragma once
#include "kinetics.h"
#include "precision.h"
// The beam occupies a shallow cone. A moving ball gets a wider capture
// area than a stationary load. No analogue aiming or velocity threshold.
namespace workshop {
using field::Tile;
constexpr int dist(int n){return n<0?-n:n;}
constexpr int bound(int v,int lo,int hi){return v<lo?lo:v>hi?hi:v;}
constexpr bool inReach(Tile feet,int face,Tile prop,int reach){
 auto dir=field::direction[face];
 int x=prop.x-feet.x,y=prop.y-feet.y;
 int forward=x*dir.x+y*dir.y,side=dist(x*dir.y-y*dir.x);
 return dist(x)+dist(y)<=31 || (forward>=0&&forward<=reach&&side<=22+forward/2);
}
struct Arc {int x,y,ticks;};
struct Magnet {
 kinetics::Body body;
 bool pulling=false,held=false;
 int frames=0,spin=0;
 precision::Aim aim;
 void reset(int x,int y){*this={};body.place(x,y,0);}
 void take(){pulling=true;frames=0;body.asleep=true;}
 void release(int x,int y,int z,int time){
  aim.clear();pulling=held=false;
  body.age=body.impacts=0;body.launch(x,y,z,time);
 }
 void launch(Arc arc){release(arc.x,arc.y,0,arc.ticks);}
 void tether(Tile feet,int face,int minX,int maxX,bool sphere,int t){
  auto d=field::direction[face];
  int x=bound(feet.x+31*d.x,minX,maxX),y=bound(feet.y+22*d.y,78,143);
  // A slight lift on the way in, then damped motion. Track the *current*
  // hand even when the holder is walking or turns in the same frame.
  int h=(sphere?7:4)+(face==0?10:face==1?0:3)+((t/10)&1);
  if(frames<32)++frames;
  if(pulling&&frames<10)h+=10-frames;
  auto spring=[](int at,int target,int rate){
   int gap=target-at;
   return at+bound(gap,-rate,rate);
  };
  int rate=held?10:12;
  body.place(spring(body.left(),x,rate),spring(body.foot(),y,rate),
             spring(body.elevation(),h,3));
  if(pulling&&x==body.left()&&y==body.foot()&&frames>=5){pulling=false;held=true;}
 }
 bool fly(int minX,int maxX,bool ball){
  using namespace kinetics;
  if(body.asleep)return false;
  if(ball&&body.age%2==0)spin=(spin+1)&3;
  bool impact=body.step(ball?146:64);
  auto wall=[](int& pos,int& v,int low,int high){
   if(pos<low*unit||pos>high*unit){
    pos=bound(pos,low*unit,high*unit);v=-v/2;return true;
   }
   return false;
  };
  bool side=wall(body.x,body.vx,minX,maxX);
  bool end=wall(body.y,body.vy,78,143);
  return (impact&&body.impacts==1)||side||end;
 }
 // Same integrator, bounds and scripted contacts as real play. Piercing
 // hits do not interrupt the flight. This copy never triggers effects.
 template<class Solid>
 Tile firstContact(Arc arc,int minX,int maxX,bool ball,Solid solid)const{
  Magnet probe=*this;
  probe.launch(arc);
  for(int i=0;i<arc.ticks;++i){
   if(probe.fly(minX,maxX,ball)||solid(probe.body.left(),probe.body.foot()))break;
  }
  return {probe.body.left(),probe.body.foot()};
 }
};
}
