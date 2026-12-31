#pragma once
#include "motion.h"

namespace escape {
using namespace field;
enum Scene { Yard=5, Apartment, Roof, Loft, Lift, Passage, Research, Chamber, Substation, Tracks, Rail, Refuge, Drain, Hideout, Sluice, Dock, Reach, River, Hazard, Mesa, Raven, Highway, Arena, Lab, LowTide, Count };

constexpr bool blocked(int scene,Tile p){
 int x=p.x,y=p.y;
 if(y<4||y>8||x<1||x>13)return true;
 if(scene==Yard)return (y==4&&(x<=2||x==13))||(x>=6&&x<=8&&y<=5)||
                       p==Tile{4,4}||p==Tile{3,5};
 if(scene==Apartment)return (y==4&&(x<=2||(x>=4&&x<=7)))||(x==8&&y!=6&&y!=7);
 if(scene==Roof)return y==8||((x==7||x==8)&&y!=7)||
                       (y<=5&&((x>=3&&x<=4)||(x>=9&&x<=10)));
 if(scene==Loft)return (x>=4&&x<=5&&y<=5)||(x>=12&&y>=7);
 return true;
}
constexpr Map<15,10> ground(int scene){
 Map<15,10> grid{};
 for(int i=0;i<150;++i)grid.wall[i]=blocked(scene,{i%15,i/15});
 return grid;
}
constexpr Job neighbours[]={
 {1,2,{{{10,5},South,115},{{9,5},West,56},{{10,5},North,34}},3},
 {2,1,{{{11,6},West,46},{{9,6},North,84},{{12,6},West,48}},3}
};
constexpr Job tenants[]={
 {1,2,{{{4,5},North,90},{{2,5},North,45},{{6,5},West,44}},3},
 {2,1,{{{10,5},West,48},{{10,7},South,26},{{10,4},North,64}},3}
};
using Schedule=Routes<15,10,2>;
using People=Crowd<15,10,2>;
constexpr Schedule yardPlan(ground(Yard),neighbours),flatPlan(ground(Apartment),tenants);
static_assert(yardPlan.valid()&&flatPlan.valid());
constexpr const Schedule& route(int scene){return scene==Yard?yardPlan:flatPlan;}
constexpr bool populated(int scene){return scene==Yard||scene==Apartment;}
constexpr int period=192;
constexpr bool exposed(int phase,int x,int y){
 return phase>=80&&phase<108&&x>=112&&x<144&&y>=116;
}
}
