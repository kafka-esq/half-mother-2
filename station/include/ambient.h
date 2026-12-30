#pragma once
extern int stepK;
// Optional remarks. No input handling, script advance or changes to the
// speaker's itinerary. Time is measured in 30 Hz field updates.
namespace ambient {
struct Remark {
 int scene;
 int x,y;      // World foot position for a stationary actor.
 int walker;   // Otherwise resolve the current stop from the room's schedule.
 const char* line;
 const char* alternate=nullptr;
 bool occasional=false;
};
constexpr Remark remarks[]={
 {0,152,128,-1,"Which side opens?","I knew that bridge."},
 {0,360,96,-1,"My stop's gone.",nullptr,true},
 {1,88,96,-1,"Keep your head down.","Hear that hiss?"},
 {1,344,78,-1,"Next window, please.","One ticket each."},
 {1,456,96,-1,"Where are you taking me?",nullptr,true},
 {1,0,0,5,"My third transfer this year.",nullptr,true},
 {Yard,0,0,0,"That's my neighbour.","Whose door is that?"},
 {Yard,72,80,-1,"Open the door.",nullptr,true},
 {Apartment,0,0,0,"Quiet!","Keep low."},
 {Apartment,0,0,1,"Lights out!",nullptr,true},
 {Research,120,80,-1,"Lamarr, drop that."},
 {Research,152,80,-1,"Orange suits you."},
 {Refuge,88,96,-1,"Keep your voice down.","Another train."},
 {Hideout,88,96,-1,"Come in, Twelve.","Is anyone there?"},
 {Dock,120,96,-1,"Tank's full.","Watch that current."}
};
constexpr int count=sizeof(remarks)/sizeof(*remarks);
static_assert(count<=32);
struct Speech {
 unsigned heard,alternates,seed;
 int last,wait,idle,active,remaining,left,width,tail;
 const char* line;
 // Chatter timing must not change the scanner's flight or encounter rolls.
 unsigned roll(){seed=1664525u*seed+1013904223u;return seed>>24;}
 void end(){active=-1;wait=57+(roll()>>2);}
};
Speech speech{};

// Only start a line if the speaker is already standing still for long
// enough. Yielding to the player can still end a scheduled stop early.
const Actor* speakerAt(const Remark& line,int duration){
 Pt foot={line.x,line.y};
 if(line.walker>=0){
  const auto& w=room==1?crowd.walkers[line.walker]:locals.walkers[line.walker];
  if(w.leg.active()||w.turn||w.rest<duration)return nullptr;
  foot=w.leg.foot();
 }
 int x=foot.x-camX,y=foot.y-camY;
 if(x<16||x>224||y<51||y>157)return nullptr;
 if(room<2&&distanceI(foot.x-player.foot().x)>(duration==1?144:120))return nullptr;
 for(int i=0;i<numPeople;i++){
  const Actor& v=people[i];
  if(v.h==28&&v.w==28&&v.x+14==x&&v.y+28==y)return &v;
 }
 return nullptr;
}

bool fits(const Actor& speaker,int x,int width){
 int y=speaker.y-20;
 if(x<3||x+width>237||y<3||y+18>136)return false;
 // The actor queue includes Gordon, upright props, Lamarr, passing birds
 // and airborne scanners. Reserve both the balloon and its tail.
 for(int i=0;i<numPeople;i++){
  const Actor& a=people[i];
  if(x<a.x+a.w&&x+width>a.x&&y<a.y+a.h&&y+18>a.y)return false;
 }
 if(room==Apartment&&x<87&&x+width>68&&y<58&&y+18>43)return false;
 if(room<2){
  int ex=(room?700:416)-camX,ey=102-camY;
  if(x<ex+12&&x+width>ex&&y<ey+16&&y+18>ey)return false;
  if(x+width>222&&y<112&&y+18>94)return false;
 }
 return true;
}
void balloon(const Actor& speaker){
 const int x=speaker.x+14+speech.left,y=speaker.y-20,w=speech.width;
 // Keep the chosen offset in world space. If the camera cuts it off,
 // stop speaking instead of pinning a line to the edge of the screen.
 if(!fits(speaker,x,w)){speech.end();return;}
 constexpr int ink=112,paper=119;
 rect(x+2,y,w-4,14,ink);rect(x,y+2,w,10,ink);
 rect(x+2,y+1,w-4,12,paper);rect(x+1,y+2,w-2,10,paper);
 int tx=speaker.x+14+speech.tail;
 for(int j=0;j<4;j++){
  rect(tx-3+j,y+13+j,7-2*j,1,ink);
  if(j<3)rect(tx-2+j,y+13+j,5-2*j,1,paper);
 }
 text(x+5,y+3,speech.line,ink);
 if(!--speech.remaining)speech.end();
}
}
void resetAmbient(int n){
 ambient::speech={};
 auto& s=ambient::speech;
 s.active=-1;s.last=frameNo-1;
 s.seed=unsigned(frameNo)*2654435761u+unsigned(n)*17u+31u;
 s.wait=13+(s.roll()>>4);
 // Choose the variation once. A blocked or off-screen remark never
 // rerolls as the camera follows Gordon.
 for(int i=0;i<ambient::count;i++){
  const auto& line=ambient::remarks[i];
  if(line.scene!=n)continue;
  if(line.occasional&&s.roll()<77)s.heard|=1u<<i;
  if(line.alternate&&s.roll()<128)s.alternates|=1u<<i;
 }
}
void ambientSpeech(){
 using namespace ambient;
 if(mode!=FIELD||(room!=0&&room!=1&&room!=Yard&&room!=Apartment&&room!=Research&&room!=Refuge&&room!=Hideout&&room!=Dock))return;
 Speech& s=speech;
 if(s.last!=frameNo-1){
  if(s.active>=0)s.end();
  s.idle=0;
 }
 s.last=frameNo;
 if((room==Hideout&&stepK<4)||cue!=Quiet||focusId>=0||returnLight||dash.charge||dash.running||
    tool!=Free||swing||field_tips::state.shown){
  if(s.active>=0)s.end();
  s.idle=0;return;
 }
 if(motionFrame||player.active())s.idle=0;
 else if(s.idle<180)++s.idle;
 if(s.active>=0){
  if(const Actor* a=speakerAt(remarks[s.active],1))balloon(*a);
  else s.end();
  return;
 }
 if(s.wait){--s.wait;return;}
 if(room==Research&&s.idle<150)return;
 for(int i=0;i<count;i++){
  const Remark& line=remarks[i];
  if(line.scene!=room||(s.heard&(1u<<i)))continue;
  if(room==Research&&((line.x==152)!=suited))continue;
  if(room==Yard&&line.walker<0&&clockTime<240)continue;
  const Actor* a=speakerAt(line,54);
  if(!a)continue;
  const char* words=(s.alternates&(1u<<i))?line.alternate:line.line;
  int width=10;
  for(const char* p=words;*p;p++)width+=advanceBy[unsigned(*p)];
  int x=a->x+14;
  // A short aside can point to the edge of the head to clear the TV.
  for(int dx:{-width/2,-width/3,5-width,-5,-width-5}){
   if(!fits(*a,x+dx,width))continue;
   s.heard|=1u<<i;s.active=i;s.left=dx;s.width=width;s.line=words;
   s.tail=dx==-width-5?-10:0;
   int duration=54+clampI((width-40)/4,21);
   if(line.walker>=0){
    int stop=room==1?crowd.walkers[line.walker].rest:locals.walkers[line.walker].rest;
    if(duration>stop)duration=stop;
   }
   s.remaining=duration;
   balloon(*a);return;
  }
 }
}
