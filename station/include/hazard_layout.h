#pragma once
#include "river_layout.h"
namespace locks {
using waterway::Bank;
using waterway::Dot;
using waterway::mag;
enum Landing {Barn, Float, Post, Nest, Garage, Hulk, Dam};
constexpr int width=2688,height=480;
// The first seven quays have a mooring at the middle of the south lip.
// Keep the arrays in sync with the indexed painter in hazard.js.
constexpr Bank quays[]={
 {80,60,128,104,0},
 {376,266,112,72,1},
 {784,60,160,108,2},
 {1184,60,112,70,3},
 {1384,248,160,88,4},
 {1752,66,176,98,5},
 {2392,60,144,108,6},
 {592,60,48,136,7},
 {592,284,48,175,7},
 {1056,60,48,136,8},
 {1056,284,48,175,8},
 {2000,300,128,164,9},
 {2136,60,80,107,9},
 {2536,60,48,136,8},
 {2536,284,48,175,8},
 {688,364,144,88,9},
 {968,314,88,132,9},
 {1576,60,124,104,9},
 {1680,330,136,112,9},
 {260,60,80,128,9},
};
constexpr Dot pier(int id){
 auto d=quays[id];return {d.x+d.w/2,d.y+d.h+19};
}
constexpr int nearby(int x,int y){
 for(int i=Barn;i<=Dam;++i){
  Dot d=pier(i);
  if(mag(x-d.x)<=50&&mag(y-d.y)<=40)return i;
 }
 return -1;
}
enum Flag {Port=1,Starboard=2,Raised=3,Officer=4,Breach=8,Coil=16,Mounted=32,Plating=64,
           Fallen=128,Sluice=256,Stash=512,Log=1024,Warning=4096,
           Mine=8192};
constexpr Dot mines[]={{1608,272},{1730,242},{1882,333},{1996,224},{2110,264},{2188,209}};
constexpr bool clear(int x,int y,int flags){
 if(x<30||x>width-32||y<84||y>414)return false;
 if(x>576&&x<656&&((flags&Raised)!=Raised||y<214||y>266))return false;
 if(x>1040&&x<1120&&!(flags&Breach))return false;
 if(x>1936&&!(flags&Mounted))return false;
 if(x>2520&&x<2600&&!(flags&Sluice))return false;
 for(auto d:quays)if(waterway::touches(x,y,d))return false;
 return true;
}
}
