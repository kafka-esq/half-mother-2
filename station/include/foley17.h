#pragma once
#include "bn_sound.h"
#include "bn_sound_handle.h"
#include "bn_sound_items.h"
// One mechanical event per call. Keep the attack from drowning out the
// next downbeat, including when the charged-hit crack plays alongside it.
// Sound item data is built in the final block of score.py.
namespace foley17 {
inline void enter(){bn::sound_items::zqenter.play_with_priority(1,bn::fixed(0.81));}
inline void strike(){bn::sound_items::zqstrike.play_with_priority(1,bn::fixed(0.78),1,bn::fixed(0.06));}
inline void guard(){bn::sound_items::zqguard.play_with_priority(1,bn::fixed(0.83));}
inline void counter(){bn::sound_items::zqcounter.play_with_priority(2,bn::fixed(0.82));}
inline void exit(){bn::sound_items::zqexit.play_with_priority(-1,bn::fixed(0.86));}
inline void dash(){bn::sound_items::zqdash.play_with_priority(0,bn::fixed(0.79));}
}
