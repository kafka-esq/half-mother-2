#pragma once
// Integer field motion. All coordinates below refer to feet, never to the camera.
namespace field {
struct Tile {
 int x,y;
 constexpr bool operator==(Tile b) const { return x==b.x && y==b.y; }
};
enum Heading { South, North, East, West };
inline constexpr Tile direction[]={{0,1},{0,-1},{1,0},{-1,0}};
constexpr Tile step(Tile a,int h,int n=1){
 return {a.x+direction[h].x*n,a.y+direction[h].y*n};
}
constexpr int absI(int i){ return i<0?-i:i; }
constexpr int look(Tile a,Tile b){
 if(absI(a.x-b.x)>absI(a.y-b.y))return b.x>a.x?East:West;
 return b.y>a.y?South:North;
}
// One command always travels exactly one adjacent cell. Progress also drives gait.
// from and to remain claimed until the final pixel has been travelled.
struct Step {
 Tile from,to;
 int progress,heading;
 void reset(Tile p,int f){from=to=p;progress=0;heading=f;}
 void start(Tile p,int f){from=p;to=step(p,f);progress=0;heading=f;}
 bool active() const {return !(from==to);}
 void advance(int pixels){
  progress+=pixels;
  if(progress>=16){from=to;progress=0;}
 }
 Tile foot() const {
  return {16*from.x+8+direction[heading].x*progress,16*from.y+16+direction[heading].y*progress};
 }
};

struct Stop { Tile at; int face,wait; };
struct Job {
 int kind,period; // ticks between consecutive pixels
 Stop stops[4];
 int count;
 int cart=0; // number of attached cells west of a trolley handle
};
struct Walker {
 Step leg;
 int goal,rest,heading,gait,delay,blocked,turn;
 int pose() const {
  constexpr int bases[]={10,15,0,5};
  return bases[heading]+(leg.active()||(!rest&&!turn&&!blocked)?gait/3:4);
 }
};

// Compile one breadth-first distance map per stop into ROM. The GBA only compares
// the four neighbours at a junction. Sheet indices, camera and timers stay out.
template<int W,int H> struct Map {
 unsigned char wall[W*H]{};
 static constexpr int index(Tile t){return W*t.y+t.x;}
 static constexpr bool inside(Tile t){return unsigned(t.x)<W&&unsigned(t.y)<H;}
 constexpr bool open(Tile t,int load=0)const {
  if(!inside(t)||t.x<load)return false;
  for(int k=0;k<=load;k++)if(wall[index(t)-k])return false;
  return true;
 }
 struct Distances {
  unsigned char value[W*H]{};
  constexpr int cost(Tile a)const{return inside(a)?value[index(a)]:0;}
 };
 constexpr Distances flood(Tile dest,int load)const{
  Distances d;
  if(!open(dest,load))return d;
  Tile queue[W*H];int head=0,tail=0;
  queue[tail++]=dest;d.value[index(dest)]=1;
  while(head!=tail){
   Tile p=queue[head++];int v=d.cost(p);
   for(int f=0;f<4;f++){
    Tile q=step(p,f);
    if(open(q,load)&&!d.cost(q)&&v<255){
     d.value[index(q)]=v+1;queue[tail++]=q;
    }
   }
  }
  return d;
 }
};
template<int W,int H,int N> struct Routes {
 using Grid=Map<W,H>;
 Grid grid;
 Job jobs[N];
 typename Grid::Distances fields[N][4]{};
 constexpr Routes(const Grid& m,const Job (&js)[N]):grid(m),jobs{}{
  for(int i=0;i<N;i++){
   jobs[i]=js[i];
   for(int j=0;j<js[i].count;j++)fields[i][j]=grid.flood(js[i].stops[j].at,js[i].cart);
  }
 }
 constexpr bool valid()const{
  for(int i=0;i<N;i++){
   const auto& j=jobs[i];
   if(j.count<1||j.count>4||j.period<1)return false;
   for(int s=0;s<j.count;s++){
    if(!fields[i][s].cost(j.stops[s?s-1:j.count-1].at))return false;
   }
  }
  return true;
 }
};
template<int W,int H,int N> struct Crowd {
 using Plan=Routes<W,H,N>;
 using Grid=Map<W,H>;
 Walker walkers[N];
 unsigned char claims[W*H]; // free=0, player=1, pedestrian=i+2
 int request,pressure;
 int owner(Tile p)const{return Grid::inside(p)?claims[Grid::index(p)]:0;}
 void mark(Tile p,int span,int who){
  for(int x=0;x<=span;x++)claims[Grid::index(p)-x]=who;
 }
 void reset(const Plan& plan,Tile player){
  for(auto& c:claims)c=0;
  request=pressure=0;mark(player,0,1);
  for(int i=0;i<N;i++){
   auto& w=walkers[i];w={};
   const auto& j=plan.jobs[i];const auto& s=j.stops[0];
   w.leg.reset(s.at,s.face);w.heading=s.face;w.rest=s.wait;
   w.goal=j.count>1?1:0;
   mark(s.at,j.cart,i+2);
  }
 }
 bool free(const Plan& plan,Tile p,int span,int id)const{
  if(!plan.grid.open(p,span))return false;
  for(int x=0;x<=span;x++){
   int c=claims[Grid::index(p)-x];if(c&&c!=id+2)return false;
  }
  return true;
 }
 // Holding a direction into a pedestrian requests room. Tapping to talk doesn't.
 void ask(int ownerId){
  if(ownerId!=request){request=ownerId;pressure=0;}
  if(ownerId>=2&&pressure<12)++pressure;
 }
 void update(const Plan& plan){
  for(int i=0;i<N;i++){
   auto& w=walkers[i];const auto& j=plan.jobs[i];
   int load=j.cart;
   if(w.leg.active()){
    if(--w.delay>0)continue;
    w.delay=j.period;w.leg.advance(1);
    if(++w.gait==12)w.gait=0;
    if(!w.leg.active()){
     mark(step(w.leg.to,w.leg.heading^1),load,0);mark(w.leg.to,load,i+2);
     const auto& stop=j.stops[w.goal];
     if(w.leg.to==stop.at){
      w.rest=stop.wait;w.turn=4;w.gait=0;
      if(++w.goal==j.count)w.goal=0;
     }
    }
    continue;
   }
   bool yield=!load&&request==i+2&&pressure>=5;
   if(w.rest&&!yield){
    if(w.turn&&!--w.turn)w.heading=j.stops[w.goal?w.goal-1:j.count-1].face;
    --w.rest;continue;
   }
   Tile at=w.leg.from;
   const auto& dist=plan.fields[i][w.goal];
   int cost=dist.cost(at),best=1000,go=-1;
   if(cost==1&&!yield){
    w.rest=j.stops[w.goal].wait;w.heading=j.stops[w.goal].face;
    if(++w.goal==j.count)w.goal=0;
    continue;
   }
   // Prefer continuing straight. Never oscillate between cells to dodge a body.
   // If all downhill choices are taken, wait for a vacancy or a yield request.
   for(int f=0;f<4;f++){
    Tile q=step(at,f);int c=dist.cost(q);
    if(!c||(!yield&&c>=cost)||!free(plan,q,load,i))continue;
    int rank=c*4+(f!=w.heading);
    if(rank<best){go=f;best=rank;}
   }
   if(go<0){w.blocked=1;w.rest=6;continue;}
   w.blocked=0;w.turn=0;w.rest=0;w.heading=go;w.delay=j.period;
   w.leg.start(at,go);mark(w.leg.to,load,i+2);
  }
 }
};
}
