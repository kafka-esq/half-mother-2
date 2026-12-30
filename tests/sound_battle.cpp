// Host timing checks for Pursuit, independent of the emulator and audio driver.
#include "sound_battle.h"
#include <cassert>
#include <iostream>

using namespace sound_battle;
int main(){
    static_assert(loop == 4*64*3 && period == 8*3 && limit == 16);
    static_assert(centre == 1 && window == 4);
    static_assert(after(759) == 1 && after(760) == 25);
    static_assert(difference(0,767) == 1 && difference(767,0) == -1);
    // Try a menu press at every possible point in the XM order list.
    for(int start=0;start<loop;++start){
        int due=after(start);
        int lead=difference(due,start);
        assert(lead>=10 && lead<10+period);
        assert(phase(due)==0 && phase(due-1)==period-1);
        assert(judge(start,due,true)==Early);
        assert(judge(start,due,false)==Waiting);
        int damage=strike(1);
        for(int hit=2;hit<=limit;++hit){
            // Missing the note times out only after the late edge. Every tap
            // through the inclusive window advances by one whole beat.
            for(int d=-period;d<=period;++d){
                int t=wrap(due+d);
                assert(difference(t,due)==d);
                assert(judge(t,due,false)==(d<=window?Waiting:Late));
                assert(judge(t,due,true)==(d < -window?Early:d>window?Late:Hit));
            }
            assert(phase(due)==0);
            damage+=strike(hit);
            due=wrap(due+period);
        }
        assert(damage==45);
    }
    std::cout<<"PASS Pursuit pickup, hit windows, full chains and loop edges\n";
}
