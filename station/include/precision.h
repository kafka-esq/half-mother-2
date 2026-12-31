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

// The pin marks the destination. Its surround follows charge at pixel
// resolution, independent of tile quantization. Stops cap it at the actual
// wall or target. Neither the pin nor the flight is derived from a filter.
inline Tile track(Tile origin,int heading,int pixels,int limit){
 return field::step(origin,heading,pixels>limit?limit:pixels);
}
struct Cursor {
 Tile pen{},old{},previous{};
 unsigned last=0;
 int turn=0,heading=-1;
 Tile advance(Tile destination,int direction,unsigned frame){
  if(heading==-1||frame-last>1){
   pen=destination;turn=0;
  }else if(heading!=direction){
   old=pen;turn=4;
  }else if(!turn&&(field::absI(destination.x-previous.x)>15||
                  field::absI(destination.y-previous.y)>15)){
   old=pen;turn=3;
  }
  heading=direction;last=frame;previous=destination;
  if(turn){
   // Ease through a direction change. Never spend a frame pointing
   // at a false lock. The precise pin is drawn separately.
   constexpr int ease[]={16,15,11,6,2};
   int k=ease[turn--];
   pen={ (old.x*(16-k)+destination.x*k+8)>>4,
         (old.y*(16-k)+destination.y*k+8)>>4 };
  }else pen=destination;
  return pen;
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
