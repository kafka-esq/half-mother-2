#pragma once
void chaseArt(int x,int y){
 using waterway::mag;
 if(x<=1120||x>=2290||got(locks::Fallen))return;
 int k=whirl%145,px=x+151-k*2,py=y-19+(sineLut[(whirl*2)&255]-128)/9;
 // Shadow follows the light, never the depth of the helicopter itself.
 for(int j=0;j<16;j++)for(int i=0;i<56;i++)
  if(kkChopperShade[j*56+i])shadePixel(px-23+i-camX,py+14+j-camY,1);
 put(px-28,py-15,56,32,kkChopper+1792*((hour/2)&3),260);
 if(got(locks::Mounted)||k<65||k>=118)return;
 int sx=aimX-camX,sy=aimY-camY;
 if(k<100){
  int d=5+(100-k)/2;
  for(int i=0;i<4;i++)for(int v:{-1,1}){
   pixel(sx+v*(d-i),sy-d/2,126);pixel(sx+v*(d-i),sy+d/2,126);
  }
 }else for(int i=-5;i<=5;i++){
  int u=k-100;
  pixel(sx+i*u/2,sy-u*(19+mag(i)-u)/5,119);pixel(sx+i*u/3,sy-u*(17-u)/6,85);
 }
}
void hazArt(){
 namespace L=locks;
 if(shore>=0){interior10();return;}
 int x=boat.x(),y=boat.y(),sx=x-camX,sy=y-camY;
 for(int i=0;i<14;i++){
  int wx=camX/32*32+(i*113+hour/4)%288,wy=camY/32*32+(i*67)%191;
  if(!L::clear(wx,wy,0xffff))continue;
  for(int k=0;k<=i%5;k++)pixel(wx-camX+k,wy-camY,(hour/9+i)%4?52:86);
 }
 for(int gate=0;gate<3;gate++){
  int gx=gate==0?592:gate==1?1056:2536;
  bool shut=!got(gate==0?L::Raised:gate==1?L::Breach:L::Sluice);
  if(shut)for(int j=0;j<6;j++)put(gx,211+j*16,48,16,kkGate,1);
  else if(gate!=0)for(int j:{196,300})put(gx,j,48,16,kkGate+768,1);
 }
 for(int i=0;i<6;++i){
  auto p=L::mines[i];
  if(!got(L::Mine<<i))put(p.x-10,p.y+10,20,20,kkBuoyMine+400*((hour/5+i)&3));
 }
 if(!got(L::Mounted)){
  for(int j=0;j<8;j++)put(1950,96+j*45,20,24,kkBeacon+480*((hour/5+j)%3));
  if(x>1790)for(int i=0;i<7;i++)for(int j=0;j<45;j++)
   pixel(1960-camX,94+i*45+j+(sineLut[(hour+2*j)&255]-128)/58-camY,j%7<5?109:40);
 }
 int z=seq==Sequence::Jump?ht*(27-ht)/8:0;
 if(boat.speed()||burst){
  int a=(boat.dx>0)-(boat.dx<0),d=(boat.dy>0)-(boat.dy<0);
  for(int i=0;i<19;i++){
   int t=(foam+i*13)%29;
   if(!burst&&t>5+boat.speed())continue;
   for(int sign:{-1,1}){
    int dx=sign*d*(7+t/3)-a*(11+t),dy=sign*a*(7+t/4)-d*(9+t);
    if(burst){dx=sign*(9+i);dy=2-(13-burst)*(burst+i%5)/4;}
    int c=i%2?85:i%3?86:119;
    pixel(sx+dx,sy+dy,c);pixel(sx+dx+1,sy+dy,c);
   }
  }
 }
 if(z)for(int j=-4;j<=4;j++)for(int i=-13;i<=13;i++)
  if(i*i+j*j*10<178)shadePixel(sx+i+2,sy+j+7,2);
 int phase=hour/(boat.speed()||z?1:6)%3;
 const u8* boatArt=got(L::Mounted)?kkArmedSkiff:kkSkiff;
 put(x-20,y+16-z+(sineLut[(hour*3)&255]-128)/112,40,32,boatArt+1280*(boat.look*3+phase));
 chaseArt(x,y);
 if(flashAt>=4){
  constexpr int mx[]={-14,13,18,-19},my[]={14,-15,1,1};
  int ax=x+mx[boat.look],ay=y+my[boat.look];
  for(int j=0;j<24;j++)if((j+flashAt)%6<4)
   pixel(ax-camX+(aimX-ax)*j/24,ay-camY+(aimY-ay)*j/24,119);
  glint(ax-camX,ay-camY,4,62);
 }
 if(smoke)put(rippleX-16,rippleY+12,32,32,kkBlasts+1024*((22-smoke)/4),180);
}
const char* hazHelp(){
 if(shore==locks::Float)return "@ Lift a blue drum. Walk north.\n@ Toss it into the striped basket.\n{ Put down. Leave at the south edge.";
 if(shore>=0)return "@ Inspect or talk. Down to board.\n% Chart while exploring.\n^ Close    % here to reset";
 return "D-pad steer   @ Boost   ~ Land / park\n} Fire after the gun is fitted\n% Chart and current goal";
}
void hazOverlay(){
 namespace L=locks;
 if(mode!=FIELD||seq!=Sequence::Rest)return;
 if(shore>=0){
  if(carried>=0){tipK(pip.y<=5&&distanceI(pip.x-7)<=1?"@ Toss into basket":"Bring the drum to the stripes");return;}
  if(pip==Pt{7,8}&&kanalIdle>8&&kanalIdle<95){
   const char* titles[]={"Station 7   /   Red barn","The floating ramp","Checkpoint 02","Keeper's lookout","Machine shop","The cat's trawler","Dam control"};
   tipK(titles[shore],5);return;
  }
  if(pip==Pt{7,4}&&face==1){
   if(shore==L::Post&&got(L::Officer)&&!got(L::Breach))tipK("} Shoot the hanging drum");
   else if(shore==L::Dam&&!got(L::Sluice))tipK("@ Open the dam");
   else if(shore==L::Garage&&!got(L::Mounted))tipK("@ Check the gun");
   else if(kanalIdle<60)tipK("@ Inspect");
   return;
  }
  if(shore==L::Float&&!got(L::Raised)&&kanalIdle>30&&kanalIdle<119)tipK("Lift both drums into the basket");
  else if(shore==L::Hulk&&pip==Pt{4,4}&&face==1&&kanalIdle<60)tipK("@ Pet");
  return;
 }
 if(anchored){tipK("@ Resume    % Chart");return;}
 if(damageTime){tipK(got(L::Mounted)?"Mine hit!  } Fire ahead":"Keep moving!",4);return;}
 int dock=L::nearby(boat.x(),boat.y()),x=boat.x();
 if(dock>=0&&landingTime<110){
  const char* names[]={"~ Red barn","~ Ramp pontoon","~ Checkpoint","~ Lookout","~ Gun workshop","~ Explore wreck","~ Dam control"};
  tipK(names[dock]);return;
 }
 if(x>510&&x<580)tipK(!got(L::Raised)?"Blue drums on the south pontoon":"Line up with the ramp",5);
 else if(x>970&&x<=1040&&!got(L::Breach))tipK("Checkpoint on the north bank",5);
 else if(x>=1840&&!got(L::Mounted))tipK("Gun workshop southwest",5);
 else if(x>2460&&!got(L::Sluice))tipK("Land at dam control",5);
 else if(x>=2390&&got(L::Sluice))tipK("Through the gate, then east",5);
 else if(brief<71&&x<260)tipK("@ Boost   ~ Land   % Chart");
 else if(brief<56&&x>1390&&x<1670&&got(L::Mounted))tipK("Hold } to clear mines");
}
void hazardMap(){
 namespace L=locks;
 panel(4,5,232,150,93);
 text(14,14,"WATER HAZARD",62);text(182,14,"~ Close",86);
 rect(14,29,212,75,48);
 for(auto d:L::quays)rect(16+d.x/13,29+d.y/6,d.w/13,d.h/6,66);
 const char* names[]={"Barn","Ramp","Post","Coil","Gun","Hull","Dam"};
 int flags[]={L::Stash,L::Raised,L::Breach,L::Coil,L::Mounted,L::Plating,L::Sluice};
 for(int i=0;i<7;i++){
  auto d=L::pier(i);int u=16+d.x/13,v=29+d.y/6;
  pin(u,v,got(flags[i])?21:62);text(u-9,v+(d.y>250?6:-18),names[i],94);
 }
 int x=16+boat.x()/13,y=29+boat.y()/6;
 pin(x,y+4,119);pixel(x,y+4,48);
 if(!got(L::Fallen))text(184,67,"!",126);
 text(14,110,"You",94);text(42,110,"Landing",62);text(91,110,"Done",21);
 text(14,128,!got(L::Raised)?"Float the ramp with two drums.":!got(L::Breach)?"Open the checkpoint gate.":!got(L::Mounted)?"Meet the gun crew on the south bank.":!got(L::Fallen)?"Face the chopper in the east basin.":!got(L::Sluice)?"Land at the dam control room.":"Take the east channel to Eli.",94);
 text(14,140,got(L::Coil)?"Coil   +4 attack":"Coil   Lookout",86);
 text(119,140,got(L::Plating)?"Hull   +4 armour":"Hull   Trawler",86);
}
