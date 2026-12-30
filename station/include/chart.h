#pragma once
// Select opens a folded map. The simulation does not advance while reading.
bool readingChart(){
 if(room!=Reach&&room!=River&&room!=Hazard)return false;
 if(chart){
  if(keypad::select_pressed()||keypad::a_pressed()||keypad::b_pressed()||keypad::start_pressed()){
   chart=false;arrivalKey=heldDir();FX(closefx);
  }
  return true;
 }
 if(keypad::select_pressed()&&!player.active()){
  chart=true;FX(clickfx);dash.reset();return true;
 }
 return false;
}
void pin(int x,int y,int c){
 rect(x-3,y-3,7,7,40);rect(x-2,y-2,5,5,c);pixel(x,y,119);
}
void hazardMap();
void paintChart(){
 if(room==Hazard){hazardMap();return;}
 panel(5,5,230,150,93);
 text(15,14,room==River?"CANAL CHART":"SPILLWAY",62);
 text(175,14,"~ Close",86);
 rect(15,27,210,81,48);
 if(room==River){
  using namespace waterway;
  for(auto b:banks)rect(22+b.x/8,31+b.y/7,b.w/8,b.h/7,68);
  for(int i=0;i<3;i++){
   auto m=stops[i];pin(22+m.x/8,31+m.y/7,62);
   auto v=beacons[i];pin(22+v.x/8,31+v.y/7,got(Buoy0<<i)?21:125);
  }
  if(!got(LockOpen))rect(148,58,3,17,124);
  text(108,30,"Lock",62);text(178,30,"Barn",62);
  pin(22+boat.x()/8,31+boat.y()/7,clockTime%2?93:94);
  text(15,114,"You",94);text(43,114,"Landing",62);text(90,114,"Beacons",125);
  num(137,114,beaconCount(),21);text(151,114,"/ 03",21);
  text(15,133,got(LockOpen)?"East past the red barn":"~ Land under the lock house",8);
 }else{
  rect(24,47,192,49,67);rect(102,47,35,49,48);
  rect(97,56,45,6,76);rect(97,80,45,6,21);
  rect(65,65,21,10,40);rect(162,60,21,10,40);
  text(35,33,"Workshop",62);text(155,33,"Tower",62);
  pin(61,46,got(Live)?21:62);pin(178,46,got(Fuse)?21:62);
  text(19,65,"<",8);text(215,65,">",8);
  if(scannerActive())pin(20+watch.x*7/16,23+watch.y*5/16,125);
  pin(interior?interior==Workshop?61:178:24+pip.x*7,interior?50:29+pip.y*5,94);
  text(15,114,"You",94);text(42,114,"Lower bridge",21);text(135,114,"East to drain",8);
  text(15,134,got(Live)?"Station 6 online. Lock open.":got(Fuse)?"Fuse found. Return to workshop.":"Check the signal tower for a fuse.",62);
 }
}
