#pragma once
// Script time advances at the field rate. Text pauses cues. Advance() consumes
// one page at a time, never the press which started a sequence.
enum Cue { Quiet, Opening, Pounce, SuitUp, Loose, SendAlyx, Snag, Misfire, Toss, Pickup };
Cue cue;
int cueTime,redStep,redWait;
bool redRoom(){return room>=Passage&&room<=Tracks;}
int redPortrait(){
 char c=redRoles[idx-83];
 return c=='A'?4:c=='B'?3:c=='K'?5:-1;
}
void cueStart(Cue c){
 cue=c;cueTime=redWait=0;pending=0;queuedDir=-1;motionFrame=false;dash.reset();
}
void startRed(){
 cueStart(Quiet);redStep=0;
 suited=(room>=Chamber&&room<=Highway)||room==LowTide;
 if(room==Passage)begin(83,84);
 if(room==Research)begin(86,93);
 if(room==Chamber)begin(104,106);
 if(room==Substation)begin(117,118);
 if(room==Tracks)begin(119,119);
}
bool redBlock(Pt p){
 if(p.y<4||p.y>8||p.x<1||p.x>13)return true;
 if(p.y!=4&&room!=Substation)return false;
 if(room==Passage)return p.x==6||p.x==7||p.x==13;
 if(room==Research)return p.x==2||p.x==7||p.x==9;
 if(room==Chamber)return p.x==2||p.x==4||p.x==5||p.x==9||(p.x==7&&redStep<3);
 if(room==Substation)return p.y<=5&&((p.x>=3&&p.x<=5)||p.x==9||p.x==10);
 return false;
}
void advanceRed(){
 redWait=0;
 if(idx==84){cueStart(Opening);FX(clickfx);}
 else if(idx==93){cueStart(Pounce);FX(gate);}
 else if(idx==106){cueStart(Loose);FX(shortout);}
 else if(idx==115){cueStart(Misfire);FX(coil);}
 else if(idx==123){cueStart(Toss);FX(wash);}
}
int redGlow(){
 if(cue==SuitUp)return clampI(12-distanceI(cueTime-145),12);
 if(cue==SendAlyx)return clampI(14-distanceI(cueTime-68)/2,14);
 if(cue==Misfire){
  int strength=0;
  for(int cutAt:{38,90,119,155,182})strength+=clampI(11-distanceI(cueTime-cutAt),11);
  return strength;
 }
 return 0;
}
bool redSequence(){
 if(cue==Quiet){
  if(player.active())redWait=0;
  if(!player.active()){
   if(room==Chamber&&redStep==3&&pip==Pt{7,4}){
    face=0;cueStart(Snag);FX(coil);return true;
   }
   if(room==Tracks&&redStep==1&&pip==Pt{6,6}){
    redStep=2;armed=true;face=0;cueStart(Pickup);FX(acceptfx);return true;
   }
   if(redWait<600)++redWait;
  }
  return false;
 }
 const int t=++cueTime;
 switch(cue){
 case Opening:
  if(t==12)FX(tickfx);
  if(t==22)FX(gate);
  if(t==56){redStep=1;cueStart(Quiet);begin(85,85);}
  break;
 case Pounce:
  if(t==17)FX(wash);
  if(t==32)FX(hitfx);
  if(t==53)FX(tin);
  if(t==74){redStep=1;cueStart(Quiet);begin(94,99);}
  break;
 case SuitUp:
  if(t==16)SCORE(suit);
  if(t==89)FX(seal);
  if(t==145){suited=true;hp=48;FX(acceptfx);}
  if(t==178||t==185)FX(clickfx);
  if(t==207)FX(ding);
  if(t==240){face=0;cueStart(Quiet);begin(100,102);}
  break;
 case Loose:
  if(t==19)FX(tin);
  if(t==29){cueStart(Quiet);begin(107,108);}
  break;
 case SendAlyx:
  if(t==55)FX(wash);
  if(t==68)redStep=3;
  if(t==92)FX(radio);
  if(t==119){cueStart(Quiet);begin(110,113);}
  break;
 case Snag:
  if(t==36)FX(wash);
  if(t==51)FX(shortout);
  if(t==67){redStep=4;cueStart(Quiet);begin(114,115);}
  break;
 case Misfire:
  if(t==28||t==108||t==171)FX(wash);
  if(t==45)FX(radio);
  if(t==121)FX(pounding);
  if(t==182){enter(Substation);FX(shortout);return true;}
  break;
 case Toss:
  if(t==39||t==48)FX(barclang);
  if(t==60){redStep=1;cueStart(Quiet);}
  break;
 case Pickup:
  if(t==42){cueStart(Quiet);begin(124,124);}
  break;
 default:break;
 }
 return true;
}
bool redAction(Pt p,int action,bool walking){
 bool use=action==1,grasp=action==3;
 if(!walking&&!use&&!grasp)return false;
 if(room==Passage){
  if(p==Pt{11,3}&&redStep){enter(Research);return true;}
  if(use&&p==Pt{13,4}){begin(130,130);return true;}
 }else if(room==Research){
  if(p==Pt{12,3}){
   if(suited)enter(Chamber);else begin(103,103);
   return true;
  }
  if(use&&!suited&&pip.y==4&&pip.x>=3&&pip.x<=5){
   face=1;cueStart(SuitUp);music::stop();FX(seal);return true;
  }
  if(use&&(p==Pt{7,4}||p==Pt{9,4}||p==Pt{2,4})){
   if(suited)begin(129,129);else begin(99,99);
   return true;
  }
 }else if(room==Chamber){
  if(walking&&redStep==1&&!(p==Pt{11,4})&&!(p==Pt{11,3})&&!redBlock(p))redStep=0;
  if((grasp||use)&&(p==Pt{11,4}||pip==Pt{11,4})&&redStep==0){
   redStep=1;face=1;redWait=0;FX(clickfx);return true;
  }
  if((use||grasp)&&redStep==1&&(pip==Pt{11,4}||p==Pt{11,4})){
   redStep=2;face=1;FX(acceptfx);begin(109,109);return true;
  }
  if(use&&pip.y==4&&pip.x==13){
   if(redStep==2){face=1;cueStart(SendAlyx);FX(coil);}
   else if(redStep<2)begin(126,126);else begin(113,113);
   return true;
  }
  if(use&&(p==Pt{7,4}||p==Pt{4,4}||p==Pt{2,4})){
   int line=redStep<2?108:redStep==2?109:113;begin(line,line);return true;
  }
 }else if(room==Substation){
  if(p==Pt{12,3}){enter(Tracks);return true;}
  if(use&&p.y==3){begin(127,127);return true;}
 }else if(room==Tracks){
  if(p.y==3&&(p.x==11||p.x==12)){
   if(splintered){enter(Rail);FX(whistle);}
   else if(use)begin(armed?124:128,armed?124:128);
   return true;
  }
  if(use&&(pip.x==6||p.x==6)&&pip.y<=5){
   if(!redStep){face=1;begin(120,123);}
   else if(redStep==1)begin(131,131);else begin(125,125);
   return true;
  }
  if(use&&redStep==1&&p==Pt{6,6}){
   redStep=2;armed=true;face=0;cueStart(Pickup);FX(acceptfx);return true;
  }
 }
 if(use||grasp){FX(cursorfx);return true;}
 return false;
}
void barSwing(){
 if(++swing==9){splintered=true;FX(crack);}
 if(swing==21){swing=0;begin(125,125);}
}
const char* redHelp(){
 if(room==Passage)return "Walk up through the passage behind\nthe blue vending machine on the right.";
 if(room==Research)return suited?"Use the door to the right of the desk.":"Walk up to the suit on the left.\nPress @ to open the cabinet.";
 if(room==Chamber)return redStep<2?"Stand on the loose plug. { picks it up.\nPress @ below the open socket.\nThen switch on the far right breaker.":redStep==2?"Stand below the far right breaker.\nPress @ to throw the switch.":"Walk onto the round pad from below.";
 if(room==Substation)return "Keep moving to shake the scanner.\nGo through the fence at the top right.";
 return !redStep?"Go up to the middle of the railing.\nPress @ to talk to Barney.":redStep==1?"Walk over the crowbar on the ground.":splintered?"Head up through the gap.":"Stand below the boards on the right.\nHold ~ until the bar fills, then let go.";
}
void redStar(int x,int y,int phase){
 int a=distanceI(phase%55-26);
 if(a>7)return;
 for(int i=-a/2;i<=a/2;i++){pixel(x+i,y,62);pixel(x,y+i,62);}
 pixel(x,y,119);
}
bool hideGordon(){return cue==Misfire&&cueTime>=38;}
void redArt(){
 int t=cueTime,blink=frameNo%145<5?2:mode==TALK&&frameNo%23<6?1:0;
 if(room==Passage){
  int width=redStep?3:28-clampI(t-21,25);
  if(width<28){
   draw(170,20,passageOpenRed,28,44);
   for(int y=0;y<44;y++)for(int x=0;x<width;x++)pixel(170+x,20+y,vendingRed[y*28+28*x/width]);
  }
  int reach=cue==Opening?clampI(t,10)-clampI(t-25,10):0;
  put(202-reach,80,28,28,visitor15+784*(reach?19:9));
 }else if(room==Research){
  draw(48,0,suited?cabinetEmpty:redStep||t>=12?cabinetOpen:cabinetClosed,48,64);
  put(26,80,28,28,mate+784*blink);
  put(106,80,28,28,kleinerWalk+784*(mode==TALK&&idx==86?3:1));
  put(138,80,28,28,visitor15+784*9);
  if(cue==Pounce&&t>=13){
   int n=clampI(t-13,19),m=clampI(t-38,24);
   int x=72-32*n/19+65*m/24,y=46+11*n/19-n*(19-n)/5-m*(24-m)/6-20*m/24;
   put(x-10,y,20,16,lamarr+320*(n<19||m>0?2:0),95);
  }else if(redStep)put(95,37,20,16,lamarr+320*(clockTime/29%2),95);
  if(!suited&&redStep)redStar(76,19,clockTime);
 }else if(room==Chamber){
  if(cue==Misfire&&t>=38){
   backdrop(t<90?officeRed:t<119?teleportRoom:t<155?deepRed:substationRed);
   return;
  }
  if(cue==SendAlyx||cue==Snag||cue==Misfire||redStep>=3)draw(80,0,teleportLit,80,92);
  if(redStep>=2||(mode==TALK&&idx<=106))draw(156,32,labPlugged,40,40);
  else{
   int end=cue==Loose?42+clampI(2*t,34):redStep==1?54:76;
   for(int i=0;i<25;i++){
    int y=55+(end-55)*i/24+i*(24-i)/15;
    rect(160+i,y,2,3,112);pixel(160+i,y,115);
   }
   rect(180,end-4,9,8,112);rect(181,end-3,7,4,51);rect(182,end-6,2,3,62);rect(186,end-6,2,3,62);
   redStar(185,end-5,clockTime);
  }
  if(cue==SendAlyx||redStep>=3)draw(208,30,labSwitchOn,16,24);
  if(redStep==2)redStar(219,38,clockTime);
  if(redStep<3)put(106,77-clampI(t/6,9),28,28,visitor15+784*14);
  put(26,80,28,28,mate+784*blink);
  put(58,80,28,28,kleinerWalk);
  if((cue==Snag&&t>=22)||redStep==4){
   int n=cue==Snag?clampI(t-22,30):30;
   put(62+2*n,29+22*n/30-n*(30-n)/15,20,16,lamarr+320*(n==30?0:2),100);
  }
 }else if(room==Tracks){
  if(!splintered)draw(182,36,railBoards,36,28);
  else if(swing)for(int i=0;i<6;i++){
   int u=swing-9;
   put(197+(2*i-5)*u/2,57-u*(11-u)/3-i,6,6,pryChips+36*i,60);
  }
  put(90,36,28,28,mate+784*blink);
  put(72,37,64,16,trackRailRed,1);
  if(cue==Toss){
   int n=clampI(t,39),m=clampI(t-39,10);
   put(92+12*(39-n)/39+n*(39-n)/16,31+91*n/39-n*(39-n)/13-m*(10-m)/3,24,24,barFlight+576*(t>=46?3:(t/4)%8),200);
  }else if(redStep==1)put(92,122,24,24,barFlight+576*3,-1);
  if(cue==Pickup)put(player.foot().x-12,player.foot().y-28-clampI(t,10),24,24,barFlight+576*3,200);
 }
}
// Start with a dark shell. A scanning bar exposes the actual armour one
// scanline at a time. The second shot returns to the room in first person.
void suitCinematic(int t){
 if(t<11)return;
 if(t<=145){
  backdrop(hevRack);draw(80,18,hevOff,80,120);
  int height=clampI((t-28)*2,120);
  if(height)draw(80,18,hevPlate,80,height);
  if(height&&height<120){
   rect(78,17+height,84,1,62);rect(96,16+height,48,1,119);
  }
  for(int k=0;k<12;k++)for(int x:{52,181}){
   rect(x,30+k*9,7,4,k*10<height?61:113);
   if(k*10<height)rect(x+1,30+k*9,5,1,63);
  }
  if(t>21){rect(8,35,41,30,112);rect(8,35,41,1,60);text(13,40,"H.E.V.",62);text(13,53,"MK V",119);}
  if(t>55){rect(191,80,41,30,112);rect(191,80,41,1,84);text(197,85,"AUX",86);text(197,98,t<96?"...":"ON",62);}
  if(t>89){
   rect(65,143,110,14,112);
   text(75,146,t<119?"    FITTING ARMOR":"  SYSTEMS ONLINE",t<119?85:62);
   redStar(108,36,t-76);
  }
 }else if(t<226){
  backdrop(hevInterior);
  int rise=clampI((t-144)*5,72),sink=clampI((t-207)*4,72);
  int y=160-rise+sink;
  clipped({22,y,0,72,72,gloveLeft+5184*(t>=178)});
  clipped({146,y+clampI(180-t,10),0,72,72,gloveRight+5184*(t>=185)});
  int total=clampI((t-158)*2,100);
  if(t>=158){
   rect(88,113,64,28,112);rect(89,114,62,1,60);
   text(94,120,"HEV",61);
   if(total==100)text(113,118,"100",62,2);else num(115,120,total,62);
   for(int i=0;i<10;i++)rect(96+5*i,135,4,2,total>i*10?62:114);
  }
 }
}
void redOverlay(){
 int t=cueTime;
 if(cue==SuitUp){suitCinematic(t);return;}
 if(room==Chamber){
  if(redStep<2&&pip==Pt{11,4}&&mode==FIELD&&cue==Quiet){
   // On this tile the loose plug would be hidden under Gordon's feet.
   // Shift it to his free hand and show the prongs lining up with the socket.
   int y=redStep?54:73;
   int x=redStep?184:171;
   rect(x-4,y-4,9,8,112);rect(x-3,y-3,7,4,51);
   rect(x-2,y-6,2,3,62);rect(x+2,y-6,2,3,62);
  }
  if(cue==SendAlyx||cue==Snag||cue==Misfire){
   if(cue!=Misfire||t<38)for(int i=0;i<3;i++){
    int y=76-(t*2+i*15)%46;
    for(int u=-23;u<=23;u++)pixel(120+u,y-u*u/92,((u+t+i*6)&7)<4?85:119);
   }
   if(cue==Misfire){
    for(int i=0;i<22;i++){
     int radius=55+(i*21+t*3)%72;
     for(int k=0;k<6+i%8;k++){
      int x=120+(sineLut[(i*47)&255]-127)*(radius+k)/106;
      int y=72+(sineLut[(i*47+64)&255]-127)*(radius+k)/146;
      pixel(x,y,k<6?85:t>=38&&t<90?62:119);
     }
    }
    if(t>=48&&t<88){panel(58,115,124,31);text(66,120,"Dr. Breen",62);text(66,131,lines[116]);}
   }
  }
  if(redStep==3&&(cue==SendAlyx?t>=91:mode==TALK&&idx<=113))draw(7,4,labFeed,64,44);
 }
 if(mode!=FIELD)return;
 if(room==Passage&&!redStep){panel(48,123,144,24,62);text(60,131,"02   A RED LETTER DAY",63);}
 if(room==Tracks&&cue==Quiet){
  if(!redStep)redStar(103,12,clockTime);
  if(redStep==1)redStar(109,99,clockTime);
 }
 if(cue==Quiet&&redWait>=25&&redWait<90&&!swing&&tool==Free&&!dash.charge){
  const char* tip=nullptr;
  if(room==Research&&!suited&&pip.y==4&&pip.x>=3&&pip.x<=5)tip="@ Suit up";
  if(room==Chamber&&redStep<2&&pip==Pt{11,4})tip=redStep?"@ Plug in":"{ Lift plug";
  if(room==Chamber&&redStep==2&&pip==Pt{13,4})tip="@ Switch";
  if(room==Tracks&&!redStep&&pip==Pt{6,4})tip="@ Talk";
  if(tip){panel(79,137,82,19);text(88,143,tip,8);}
 }
}
