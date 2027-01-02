#pragma once
// The public address is an independent foley channel. Once a page closes,
// no further mouth sounds are scheduled for that line. Individual tails
// decay in under 155 ms. Rehearsal, reset and a rapid read need no queue.
namespace pa16 {
enum Mouth { Key, Wu, Um, Eh, Ah, Sho, Ih, Or, En };
constexpr bn::sound_item sounds[]={
 bn::sound_items::zpakey,bn::sound_items::zpawu,bn::sound_items::zpaum,
 bn::sound_items::zpaeh,bn::sound_items::zpaah,bn::sound_items::zpasho,
 bn::sound_items::zpaih,bn::sound_items::zpaor,bn::sound_items::zpaen
};
struct Cue { unsigned char at,mouth,rate,volume; };
// Time in dialogue updates. A hard consonant marks a stressed syllable,
// then the voice trails lower as the phrase runs out of air.
constexpr Cue welcome[]={
 {0,Key,100,72},{1,Wu,104,88},{4,Um,97,71},
 {8,Wu,99,79},{11,Ih,100,67},{14,Or,95,74}
};
constexpr Cue relocate[]={
 {0,Wu,95,82},{3,Ah,103,74},{6,Sho,97,78},
 {10,Or,103,69},{13,Eh,98,76},{16,Um,100,61},
 {20,Ih,103,76},{23,Ah,94,73},{26,Or,98,68},
 {30,Sho,102,82},{33,Eh,96,67},{36,Ih,97,71},
 {39,Ah,99,78},{42,En,96,69}
};
constexpr Cue safer[]={
 {0,Ih,94,75},{3,Sho,96,79},{6,En,95,71},{11,Key,83,45}
};
constexpr Cue distant[]={
 {0,Key,90,40},{2,Or,96,37},{6,Eh,94,35},{9,Um,95,31},
 {16,Ah,96,39},{20,Wu,93,34},{23,En,90,30}
};
template<unsigned N>
inline void speak(const Cue(&phrase)[N],int age,bn::fixed pan){
 if(unsigned(age)>phrase[N-1].at)return;
 for(const Cue& q:phrase){
  if(q.at>age)return;
  if(q.at==age){
   sounds[q.mouth].play_with_priority(-3,bn::fixed(q.volume)/100,bn::fixed(q.rate)/100,pan);
   return;
  }
 }
}
inline void update(){
 if(mode==TALK&&room==LowTide&&idx==late17::line0+28){
  speak(welcome,pageAge,bn::fixed(-0.10));
 }else if(mode==TALK&&room==1){
  if(idx==6)speak(welcome,pageAge,0);
  else if(idx==7)speak(relocate,pageAge,0);
  else if(idx==8)speak(safer,pageAge,0);
 }else if(mode==FIELD&&focusId<0&&!returnLight){
  // One brief, off-axis fragment per location. It can be missed. Keep
  // the scanner approach, menus and civilian conversations intelligible.
  if(room==4)speak(distant,clockTime-11,bn::fixed(0.24));
  else if(room==1)speak(distant,clockTime-279,bn::fixed(-0.22));
 }
}
}
