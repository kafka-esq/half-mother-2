#pragma once
// A normal encounter can grant opening damage. Only foes explicitly marked
// minor can be cleared on the field. Story triggers use the default battle path.
namespace initiative {
constexpr int cap=30;
constexpr int power(int ticks,int level){
 int bounded=ticks<0?0:ticks>cap?cap:ticks;
 return 3+3*(level-1)+9*bounded/cap;
}
constexpr bool clearable(bool minor,int level,int enemyLevel,int damage,int life){
 return minor&&level>enemyLevel&&damage>=life;
}
struct Enemy {
 int hp,level;
 bool minor;
};
constexpr Enemy officer{34,3,false},scout{15,1,true};
static_assert(power(0,1)==3&&power(100,1)==12&&power(30,3)==18);
static_assert(!clearable(false,5,2,40,34)&&clearable(true,3,1,18,15));
}
