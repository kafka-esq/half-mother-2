#pragma once
// Pursuit has 4 patterns, 64 rows / pattern, 3 ticks / row.
// The downbeat reaches the speakers about a tick after Maxmod reads it.
namespace sound_battle {
constexpr int period=24, loop=768, centre=1, window=4, limit=16;
constexpr int wrap(int t){return (t+loop)%loop;}
constexpr int difference(int t,int target){return wrap(t-target+loop/2)-loop/2;}
constexpr int phase(int t){return wrap(t-centre)%period;}
constexpr int after(int t){
 int lead=period-phase(t);
 return wrap(t+lead+(lead<10?period:0));
}
enum Verdict{Waiting,Hit,Early,Late};
constexpr Verdict judge(int tick,int due,bool pressed){
 int e=difference(tick,due);
 if(e>window)return Late;
 if(!pressed)return Waiting;
 return e < -window?Early:Hit;
}
constexpr int strike(int hit){return hit==1?9:hit==limit?5:hit%4==0?3:2;}
}
