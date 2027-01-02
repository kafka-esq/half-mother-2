#pragma once
const char* fieldAdvice(){
 if(room==Arena)return "Hold ~ to wind up. Move as you charge.\nRelease beside the officer. Watch left!\n% Lv 1 / Lv 3     ^ Help";
 if(room==Lab)return "Hold ~ then release to dash. ~ stops.\n{ Hold / drop    @ Use    } Push\nOrange lane   { Lift or hold ~ for gun\nHold @ for range. Release to throw.";
 if(inKanal())return kanalHelp();
 if(redRoom())return redHelp();
 if(room>=Yard)return districtHelp();
 if(room==4)return "Follow the road east. Keep moving\nwhen the scanner starts to focus.";
 if(room==3)return cleared?"The gate is open. Head east.":"Face the can and press @ to pick it up.\nAim at the bin or the officer.\nHold @ for range. Release to throw.\nD-pad to turn.   { Put down";
 if(room==2)return !called?"Go to Barney by the back wall.\nFace him and press @ to talk.":"Build steps under the open window.\n@ Push onto a crate     { Pull the top\nFace the low step. @ Climb";
 if(room==1)return "Head east. @ Talk. Move to dodge.\nHold ~ then release to dash.";
 return "@ or { Talk / examine\nHold ~ then release to dash.\nTap % for a quick HP check.";
}
void lifeCard(int x,int y){
 ivory(x,y,118,37);
 rect(x+7,y+30,17,1,92);
 draw(x+6,y+4,suited?(frameNo%157<3?hevBlink:hevSteps):(frameNo%157<3?stepsBlink:stepsArt),20,28);
 text(x+30,y+7,"Gordon",40);
 if(suited)text(x+88,y+7,"HEV",65);
 text(x+30,y+21,"HP",64);
 int color=hp<=12?125:95;
 reelDigit(x+46,y+16,hp/10,0,color);reelDigit(x+57,y+16,hp%10,0,color);
 text(x+70,y+21,"/48",64);
}
void flask(int x,int y,bool full){
 rect(x+4,y,8,2,40);rect(x+5,y,6,2,92);
 rect(x+3,y+2,10,4,40);rect(x+4,y+2,8,3,full?60:90);
 rect(x+5,y+2,3,2,full?62:92);
 rect(x+2,y+6,12,13,40);rect(x+3,y+5,10,14,114);
 rect(x+5,y+5,5,13,116);rect(x+6,y+6,2,11,118);
 rect(x+3,y+9,10,6,full?75:90);rect(x+5,y+9,5,6,full?77:92);
 rect(x+4,y+18,8,2,40);
}
void fieldBook(){
 lifeCard(6,8);
 panel(125,8,109,37,94);
 if(armed){
  bool gun=arsenal()||(room==Mesa&&eastGun()),pulse=room==Hazard&&got(locks::Mounted);
  if(gun)text(135,16,"Gravity gun",62);
  else{
   draw(133,13,orders::atlas.c[0][pulse?3:0],12,12);
   text(150,16,pulse?"Pulse gun":"Crowbar",62);
  }
 }else text(135,16,suited?"HEV Mk V":"Plain clothes",94);
 if(hasPistol){
  draw(133,26,orders::atlas.c[0][1],12,12);
  text(150,30,arsenal()&&raven::armedShot()?"Shells":"Ammo",93);num(209,30,arsenal()&&raven::armedShot()?raven::shells():ammo,86);
 }else text(135,30,armed?(late17::active()?"Charged":room>=Arena?"Practice":"Melee"):"Unarmed",86);
 panel(6,46,228,83,94);
 rect(14,65,212,1,82);rect(14,65,24,1,62);
 text(15,54,late17::active()?late17::title():labels[room],62);
 text(166,54,pocketOpen?"< Notes >":"< Pocket >",86);
 if(pocketOpen){
  ivory(14,72,30,30);flask(21,77,tea);
  text(52,74,tea?"Hot tea":"Empty flask",94);
  text(52,89,tea?"Restores up to 24 HP.":"Just a few leaves at the bottom.",86);
  text(15,111,teaMessage==1?"You're at full health.":teaMessage==3?"You feel warm again.":tea?"@ Drink tea":"No tea left.",62);
 }else text(15,73,fieldAdvice());
 panel(6,130,228,23,92);
 text(15,138,"% Reset",94);
 if(rehearsal)text(102,138,"} Rooms",86);
 text(184,138,"~ Back",94);
}
