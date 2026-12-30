void cutterEnemy(){
 using enemy_intent::Move;
 int age=resultAge();
 if(!win||age<18){
  int pose=(frameNo/3)&1;
  int x=88+(sineLut[(frameNo*5)&255]-127)/14;
  int y=24+(sineLut[(frameNo*3)&255]-127)/48;
  if((mode==FIGHT||mode==RESULT)&&!ran&&!win){
   if(enemyMove==Move::Coast||interrupted||enemyMove==Move::Caught){
    pose=(frameNo/12)&1;
    y=26+(sineLut[(frameNo*2)&255]-127)/90;
   }else if(mode==RESULT&&stun){
    // The flyby crosses the screen. The dive hangs back for a longer
    // windup, then comes straight down. Both recoil on a successful guard.
    int t=age-impactAge();
    pose=t<0?2:t<9?3:pose;
    if(enemyMove==Move::Clip){
     int u=t<-10?-clampI(20+t,10):t>10?clampI(20-t,10):t;
     x+=u*(t>=0&&guarded?-2:2);
    }else{
     int u=t<-4?-clampI(t+16,7):t<0?9+4*t:clampI(9-t,9);
     y+=u;
     if(guarded&&t>=0)x-=clampI(13-t,11);
    }
   }else if(enemyMove==Move::Spin)pose=2;
  }
  if(mode==RHYTHM&&hitAge<8)x+=hits%2?-4:4;
  draw(x,y,kkBlade+3584*pose,64,56);
 }
 impactFx();
}
// Commandless close-ups keep the field score and pause the entire field simulation.
void surprise(){
 int t=encounter;
 interference();
 rect(0,84,240,76,80);
 if(patrol){
  int pose=t<25?0:t<43?1:t<64?2:3;
  draw(76+(t<12?12-t:0),18,patrolBattle+5632*pose,88,64);
  if(t>60){
   for(int i=0;i<4;++i){
    int px=i*57+12;
    for(int j=0;j<35;++j){
     int off=(sineLut[(j*23+t*13+i*31)&255]-127)/16;
     pixel(px+off,60+j,94);pixel(px+off+1,60+j,119);
    }
   }
  }
 }else{
  bool left=focusId<0||drones[focusId].x>player.foot().x;
  int pose=t<12?(left?7:8):t<24?(left?1:6):t<40?0:t<54?2:t<68?3:t<73?4:5;
  int offset=clampI(24-t,24);
  draw(88+(left?offset:-offset),23+(t<40?offset/8:0),battleDrone+3584*pose,64,56);
 }
 panel(10,91,220,49,patrol?92:62);
 text(20,100,patrol?"Civil Protection":"City Scanner",patrol?94:62);
 rect(20,111,199,1,49);
 text(20,120,patrol?(t<50?"The baton crackles.":"You're stunned!"):(t<50?"The lens locks onto you.":"A blinding flash!"),8);
}
void heart(int x,int y){
 int t=sound_battle::phase(pulseTick);
 // Bring the accents inward before the beat. The bright heart is
 // inside the playable window, even along the leading edge.
 bool lit=t>=sound_battle::period-2||t<=2;
 if(t>=13&&t<sound_battle::period-2){
  int d=6+(sound_battle::period-2-t)/2;
  for(int sign:{-1,1}){
   pixel(x+3+sign*d,y+2,62);
   pixel(x+3+sign*(d+1),y+1,94);
   pixel(x+3+sign*(d+1),y+3,94);
  }
 }
 int c=lit?62:125;
 if(lit){
  rect(x-1,y-2,4,1,c);rect(x+4,y-2,4,1,c);
  rect(x-2,y-1,5,3,c);rect(x+4,y-1,5,3,c);
  for(int i=0;i<6;i++)rect(x-2+i,y+2+i,11-2*i,1,c);
 }
 rect(x,y,3,2,c);rect(x+4,y,3,2,c);
 for(int i=0;i<4;i++)rect(x+i,y+2+i,7-2*i,1,c);
 if(lit)pixel(x,y,119);
}
void battleScreen(){
 if(mode==INTERLUDE){surprise();return;}
 interference();
 panel(44,2,152,19,92);text(52,7,blade?"Manhack":patrol?"Metrocop":"Scanner");
 rect(132,9,54,4,3);int left=mode==RHYTHM?clampI(foe-damage,base):foe;
 if(left)rect(132,9,(54*left+base-1)/base,4,60);
 for(int i=0;i<6;i++)rect(132+i*9,9,1,4,1);
 if(blade)cutterEnemy();else if(patrol)batonEnemy();else scanner();
 panel(3,83,234,19);const char* message=note;
 if(mode==RHYTHM)message=shooting?"Gordon fires a round!":hits==16?"Perfect!":hits<2?"Tap @ with the kick and snare.":"Keep time with the drums!";
 if(mode==RESULT&&!ran&&!win&&!interrupted&&resultAge()<15&&!shooting&&hits==1)
  message=early?"A little early. Watch the heart.":"One hit! Tap @ as the heart lights.";
 text(10,89,message,8);
 if(room==Arena&&turn==0&&mode==FIGHT&&openingDamage){
  text(104,89,"-",62);num(110,89,openingDamage,62);text(154,89,"Foe HP");num(198,89,foe,13);
 }
 panel(3,104,76,54,20);text(11,110,"Gordon",20);text(11,124,"HP");num(31,124,hp,hp>target?33:8);text(45,124,"/48");
 if(hasPistol){text(11,140,"Ammo",21);num(46,140,ammo,62);}else text(11,140,"Crowbar",62);
 panel(81,104,156,54,94);
 if(mode==FIGHT){
  int lastOption=hasPistol&&ammo?2:1;
  for(int k=0;k<=lastOption;k++)text(100,110+k*12,k==0?"Crowbar":k==lastOption?"Run away":"Pistol",selected==k?62:8);
  text(89,110+selected*12,">",13);heart(209,117);
  int risk=enemy_intent::power(enemyMove);
  if(risk){
   text(153,111,"Risk",21);num(179,111,risk,62);
   text(153,129,"{ Guard",94);
  }else text(153,129,"Safe turn",21);
  text(91,146,selected==0?(turn&&hits==1&&!shooting?"Tap @ on each pulse":"@ Hit   Tap on the beat"):selected==1&&ammo?"@ Fire   1 round":"@ Escape",21);
 }else if(mode==RHYTHM){
  heart(211,115);
  num(95,114,hits,62);text(112,114,hits==1?"HIT":"HITS");
  num(152,114,damage,13);text(169,114,"DMG");
  for(int i=0;i<16;i++)rect(95+i*8,130,6,4,i<hits?(i%4==3?62:94):82);
  text(95,142,shooting?"Pistol":hits==16?"Full combo!":"Crowbar",21);
 }else{
  if(ran){text(93,120,"Got away safely!",62);return;}
  text(94,113,blade?"Manhack":patrol?"Metrocop":"Scanner");text(149,113,"-");num(156,113,damage,13);
  num(181,113,hits,62);text(197,113,hits==1?"hit":"hits");
  if(win){if(resultAge()>=18)text(94,135,"CLEAR!",21);}
  else if(!stun)text(94,135,interrupted?"Interrupted!":"No counter",21);
  else if(guardWindow){
   text(94,131,guardReady?"Guard ready!":"Hold { to guard",guardReady?21:62);
   rect(94,144,126,2,82);
   int guardLength=126*(impactAge()-resultAge())/impactAge();
   rect(94,144,guardLength,2,guardReady?21:62);
  }else{
   text(94,135,guarded?"Guarded":"Gordon",21);
   text(149,135,"-");num(156,135,stun,guarded?21:33);
  }
 }
}
