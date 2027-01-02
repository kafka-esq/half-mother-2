#pragma once
// An enemy commits to a move before the command menu opens. The player can
// plan around it. Only the NEXT move reacts to a parry or an interrupt.
namespace enemy_intent {
enum class Kind { Officer, Manhack, Scanner, Zombie, Runner, Carrier, Antlion };
enum class Move { Caught, Baton, Recharge, Sweep, Clip, Spin, Coast, Focus, Flash, Lurch, Pounce, Venom, Breath, Sting, Ram };

constexpr Move first(Kind who,bool surprised=false){
 if(surprised)return Move::Caught;
 if(who==Kind::Antlion)return Move::Sting;
 if(who>=Kind::Zombie)return who==Kind::Zombie?Move::Lurch:who==Kind::Runner?Move::Pounce:Move::Venom;
 return who==Kind::Officer?Move::Baton:who==Kind::Manhack?Move::Clip:Move::Focus;
}
constexpr Move next(Kind who,Move move,bool disrupted){
 if(who>=Kind::Zombie)return disrupted||move==Move::Venom||move==Move::Lurch||move==Move::Sting?Move::Breath:first(who);
 if(disrupted)return who==Kind::Officer?Move::Recharge:who==Kind::Manhack?Move::Coast:Move::Focus;
 switch(move){
 case Move::Caught:return first(who);
 case Move::Baton:return Move::Recharge;
 case Move::Recharge:return Move::Sweep;
 case Move::Sweep:return Move::Baton;
 case Move::Clip:return Move::Spin;
 case Move::Spin:return Move::Coast;
 case Move::Coast:return Move::Clip;
 case Move::Focus:return Move::Flash;
 case Move::Flash:return Move::Focus;
 default:return first(who);
 }
}
constexpr int power(Move move){
 switch(move){
 case Move::Baton:return 12;
 case Move::Sweep:return 6;
 case Move::Clip:return 5;
 case Move::Spin:return 8;
 case Move::Flash:return 5;
 case Move::Sting:return 8;
 case Move::Ram:return 14;
 case Move::Lurch:return 9;
 case Move::Pounce:return 7;
 case Move::Venom:return 15;
 default:return 0;
 }
}
// In battle updates. The lens stays bright while the scanner winds up.
// The heavy spin gives more time to react than the passing swipe.
constexpr int contact(Move move){
 return move==Move::Ram?31:move==Move::Flash?34:move==Move::Spin?28:21;
}
constexpr int interruptAt=4;
constexpr int incoming(Move move,int hits,bool guarded){
 if(!power(move)||hits>=interruptAt)return 0;
 return guarded?1:power(move);
}
constexpr const char* forecast(Move move){
 switch(move){
 case Move::Caught:return "Caught off guard! A free turn.";
 case Move::Baton:return "The officer lifts his baton high.";
 case Move::Recharge:return "The baton is recharging. Go for it!";
 case Move::Sweep:return "The officer aims low for a sweep.";
 case Move::Clip:return "The Manhack lines up a flyby.";
 case Move::Spin:return "The blades whine. A dive is coming!";
 case Move::Coast:return "The blades snag. Now's your chance!";
 case Move::Focus:return "Focusing... No flash this turn.";
 case Move::Flash:return "The scanner is about to flash!";
 case Move::Ram:return "It lowers its shell. A charge!";
 case Move::Sting:return "Its forelegs fold for a strike.";
 case Move::Lurch:return "The dead man reaches for your collar.";
 case Move::Pounce:return "It crouches to spring!";
 case Move::Venom:return "Something stirs on its shoulder.";
 case Move::Breath:return "It catches its breath.";
 default:return "";
 }
}
constexpr const char* impact(Move move){
 switch(move){
 case Move::Baton:return "The baton catches your arm!";
 case Move::Sweep:return "The officer sweeps your legs!";
 case Move::Clip:return "Blades scrape the suit!";
 case Move::Spin:return "The Manhack dives at you!";
 case Move::Flash:return "The flash blinds you!";
 case Move::Ram:return "The shell slams into your chest!";
 case Move::Sting:return "A claw finds a seam in the suit!";
 case Move::Lurch:return "It grabs you by the collar!";
 case Move::Pounce:return "Claws rake across the visor!";
 case Move::Venom:return "A poison headcrab bites you!";
 default:return forecast(move);
 }
}
}
