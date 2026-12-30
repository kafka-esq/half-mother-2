#pragma once
#include "bn_music.h"
#include "bn_sound.h"
#include "bn_sound_handle.h"
#include "bn_music_items.h"
#include "bn_sound_items.h"
// Maxmod keeps the song running when an interaction or footfall plays.
#define FX(x) bn::sound_items::x.play()
#define SCORE(x) bn::music_items::x.play(1,false)
#define BED(x) bn::music_items::x.play(1,true)
void ping(int id,int=2){
 if(id==1650||id==1740)FX(cursorfx);
 else if(id==1660)FX(clickfx);
 else if(id==800)FX(stepfx);
 else if(id==1690)FX(tickfx);
 else if(id==720)FX(failfx);
 else if(id==1600||id==1070||id==1210)FX(hitfx);
 else FX(acceptfx);
}
