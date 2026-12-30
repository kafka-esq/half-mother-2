#pragma once
// A detection test against the same stacks that block walking. All distances
// use floor coordinates, even while the scanner rises to its patrol height.
namespace spill {
struct Pos{int x,y;};
constexpr int abs(int n){return n<0?-n:n;}
constexpr bool cover(int x,int y){
 return (x>=7&&x<=9&&y>=8&&y<=9)||(x>=20&&x<=22&&y>=7&&y<=8);
}
constexpr bool floor(int x,int y){
 return x>=1&&x<=28&&y>=4&&y<=13&&!cover(x,y)&&
  (x<12||x>16||y==6||y==11)&&!(x==10&&y==12)&&!(x==24&&y==9);
}
constexpr bool sight(Pos a,Pos b){
 // The lower towpath stays under the bridge's shadow.
 if(b.y>=192||abs(a.x-b.x)>82||abs(a.y-b.y)>64)return false;
 for(int i=1;i<12;++i){
  int x=a.x+(b.x-a.x)*i/12,y=a.y+(b.y-a.y)*i/12;
  if(cover(x/16,(y-1)/16))return false;
 }
 return true;
}
struct Watch{
 int x=296,y=112,alt=32,way=0,alarm=0,grace=45,rest=0,turn=-2;
 static constexpr Pos path[]={{184,112},{164,135},{264,112},{345,99},{303,138}};
 static void approach(int& x,int target,int speed=1){
  if(abs(target-x)<=speed)x=target;else x+=x>target?-speed:speed;
 }
 bool tick(Pos player,bool running,int tick){
  if(grace)--grace;
  bool visible=!grace&&sight({x,y},player);
  int aim;
  if(visible){
   // Look, descend, then close. Losing line of sight cools suspicion.
   alarm+=running?3:1;
   if(alarm>55)alarm=55;
   if(alarm>=14){
    if(abs(player.x-x)>27)approach(x,player.x,2);
    if(abs(player.y-y)>12)approach(y,player.y);
    approach(alt,13);
   }
   aim=x>player.x?-1:1;
  }else {
   alarm=alarm>4?alarm-4:0;
   approach(alt,32);
   Pos p=path[way];
   if(rest)--rest;
   else if(x==p.x&&y==p.y){rest=18;way=(way+1)%5;}
   else {approach(x,p.x);if(tick%2==0)approach(y,p.y);}
   aim=rest?0:x<p.x?2:-2;
  }
  if(tick%3==0)approach(turn,aim);
  return alarm==55;
 }
 void lose(){alarm=0;grace=165;way=x>236?0:3;rest=0;}
};
}
