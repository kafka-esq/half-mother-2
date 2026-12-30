#pragma once
#include "motion.h"
namespace concourseAI {
using namespace field;
// One source of truth for solid ground footprints. The camera has no collision logic.
constexpr bool solid(Tile p){
 if(p.x<1||p.x>43||p.y<5||p.y>13)return true;
 if(p.x>=38&&p.y!=6)return true;
 if((p.x==12||p.x==27||p.x==36)&&p.y==9)return true;
 if(p.y==11&&((p.x>=4&&p.x<=8)||(p.x>=23&&p.x<=26)||(p.x>=32&&p.x<=36)))return true;
 if(p.y==12&&((p.x>=12&&p.x<=15)||(p.x>=17&&p.x<=20)))return true;
 if(p.y==8&&p.x>=21&&p.x<=23)return true;
 if(p.y==5&&(p.x==18||p.x==19||p.x==28))return true;
 return p==Tile{5,5}||p==Tile{9,7}||p==Tile{36,5};
}
constexpr int width=45,height=16;
constexpr Map<width,height> floorPlan(){
 Map<width,height> map{};
 for(int y=0;y<height;y++)for(int x=0;x<width;x++){
  // Keep the main east/west aisle clear. Ticket holders alone can step to the grille.
  bool open=x>=3&&x<=37&&y!=6&&!solid({x,y});
  if(y==4&&(x==17||x==20))open=true;
  map.wall[y*width+x]=!open;
 }
 return map;
}
// Job order maps to script records 34..44. Stop = destination, gaze, dwell in field ticks.
// Each routine begins at a landmark. The engine fills in the steps and corner turns.
constexpr Job jobs[]={
 {3,1,{{{4,7},North,19},{{7,8},East,14},{{10,8},North,54},{{4,8},West,16}},4}, // Arrivals
 {0,2,{{{16,5},East,40},{{17,4},North,130},{{17,5},East,38},{{15,5},North,105}},4}, // Tickets
 {2,1,{{{25,5},North,9},{{20,4},North,76},{{22,5},North,34},{{26,5},East,68}},4}, // Forms
 {1,2,{{{26,8},North,46},{{30,8},East,31},{{30,10},West,123},{{28,8},North,65}},4}, // Seat
 {4,1,{{{37,8},West,13},{{32,7},South,53},{{32,9},West,44},{{35,9},East,24}},4}, // Gate
 {1,2,{{{6,10},North,120},{{5,9},West,57},{{8,9},South,73},{{8,10},West,80}},4}, // Bench
 {2,2,{{{18,10},West,42},{{25,10},West,101}},2,3}, // Baggage, fixed handle at right
 {2,1,{{{22,12},West,38},{{27,12},North,82},{{22,11},West,68}},3}, // Lost luggage
 {3,2,{{{8,13},East,20},{{13,13},North,110},{{6,13},North,100}},3}, // Papers
 {2,2,{{{11,5},North,62},{{7,5},North,147},{{12,5},North,90}},3}, // Train
 {3,1,{{{30,12},North,68},{{31,10},East,21},{{35,10},North,87},{{31,12},West,25}},4} // Exit
};
constexpr int count=sizeof(jobs)/sizeof(jobs[0]);
using Schedule=Routes<width,height,count>;
using People=Crowd<width,height,count>;
constexpr Schedule plan(floorPlan(),jobs);
static_assert(plan.valid(),"A stop is unreachable or its load clips a solid");
}
