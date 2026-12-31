#pragma once
#include "motion.h"

namespace precision {
using field::Tile;
// One field tick is 1/30 s. Give a real tap a generous short-range window.
// The release tick consumes exactly the setting shown on the previous frame.
struct Aim {
 static constexpr int cap=24,grace=4;
 int ticks=0;
 bool active()const{return ticks!=0;}
 bool full()const{return ticks==cap;}
 void clear(){ticks=0;}
 void hold(){if(!full())++ticks;}
 int reach(int low,int high)const{
  constexpr int span=cap-grace;
  return ticks<=grace?low:low+((high-low)*(ticks-grace)+span/2)/span;
 }
};

enum Contact { Blocked, Ground, Bin, Officer };
struct Target {Tile at; Contact hit;};
template<class Check>
Target trace(Tile start,int face,int range,Check check){
 Target best={start,Blocked};
 for(int n=1;n<=range;++n){
  Tile p=field::step(start,face,n);
  Contact hit=check(p);
  if(hit==Blocked)break;
  best={p,hit};
  if(hit!=Ground)break;
 }
 return best;
}
inline Tile foot(Tile tile){return {16*tile.x+8,16*tile.y+16};}

inline int ironTile(const Aim& aim,int x,int dx,bool byHand){
 int n=x+dx*(byHand?aim.reach(1,2):aim.reach(3,6));
 return n<6?6:n>12?12:n;
}
}
