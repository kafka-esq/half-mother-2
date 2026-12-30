#include "kinetics.h"
#include <cassert>
#include <iostream>
using namespace kinetics;
int main(){
 for(int i=1;i<=8;i++)assert(eased(i)>eased(i-1));
 for(int n:{6,8,10,12})for(int dx:{-48,-16,0,16,48})for(int end:{0,14,21}){
  Body b;b.place(128,96,16);b.launch(128+dx,80,end,n);
  for(int i=1;i<n;i++){assert(!b.step(105));assert(b.z>=0);}
  b.step(105);
  assert(b.left()==128+dx&&b.foot()==80&&b.elevation()==end);
  for(int i=0;i<48;i++){b.step(105);assert(b.z>=0);}
  assert(b.asleep&&b.impacts<=3&&b.vz==0);
  auto x=b.x;assert(!b.step(105)&&b.x==x);
 }
 std::cout<<"PASS trajectories, mass response and bounded settling\n";
}
