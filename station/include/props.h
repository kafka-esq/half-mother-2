#pragma once
// The fixture room deliberately calls the story interactions directly.
constexpr Pt packing={3,8},binTile={10,4};
Pt canTile;
int swing;
bool splintered;
bool hasCase(){return (room==Loft||room==Lab)&&!splintered;}
bool canRoom(){return room==3||room==Lab;}
bool looseTin(){return canRoom()&&!cleared&&!carrying;}
bool obstacle(Pt p);
void initProps(){
 dash.reset();swing=0;splintered=false;
 canTile=room==Lab?Pt{8,5}:Pt{6,6};
 if(room==Lab){
  armed=called=true;cells[0]={4,5};cells[1]={-8,-8};
  airCount=1;drones[0]={208,84,57,208,84,0,false};
 }
}
bool grip(Pt p,int action){
 if(!canRoom()||cleared||!action)return false;
 if((action==3||action==1)&&!carrying&&p==canTile){
  carrying=1;if(room==3)begin(19,19);FX(tin);return true;
 }
 if(carrying&&action==3){
  if(obstacle(p)||(room==Lab&&p.y==7&&p.x>=6&&p.x<=12)){FX(failfx);return true;}
  canTile=p;carrying=0;FX(tin);return true;
 }
 if(action!=1)return false;
 if(carrying&&p==binTile){
  cleared=true;guardY=pip==Pt{11,7}?5:7;retreat=room==3?16:0;lob=12;
  if(room==3)begin(20,20);
  else carrying=0;
  return true;
 }
 if(room==3){
  if(carrying&&p==Pt{11,6}){carrying=2;lob=12;begin(21,21);}
  else begin(carrying?19:18,carrying?19:18);
  return true;
 }
 return false;
}
void renderTin(int x,int y){
 if(looseTin()){
  int sx=16*canTile.x,sy=16*canTile.y;
  put(sx,sy+16,16,16,soda);
  if(frameNo%107<8){rect(sx+10,sy,1,5,9);rect(sx+8,sy+2,5,1,9);}
 }
 put(160,80,16,20,trash);
 if(lob){
  int endX=cleared?160:176,endY=cleared?74:104;
  int u=(x*lob+endX*(12-lob))/12;
  int v=((y+7)*lob+endY*(12-lob))/12-lob*(12-lob)/2;
  put(u,v,16,16,soda,400);
 }
}
bool inspectCase(Pt p,int action){
 if(!hasCase()||p!=packing||!action)return false;
 begin(armed?81:80,armed?81:80);
 return true;
}
void toolTime(){
 if(++swing==9){
  splintered=true;FX(crack);hp=clampI(hp+6,48);
 }
 if(swing==21){swing=0;begin(82,82);}
}
void caseArt(){
 if(!splintered)put(44,144,24,24,pryCase);
 else{
  draw(44,120,pryCase+576,24,24);
  if(swing){
   int t=swing-9;
   for(int i=0;i<6;++i){
    int dx=(2*i-5)*t/3,dy=t*(12-t)/2;
    put(53+dx,139-dy-(i%3)*2,6,6,pryChips+36*i,60);
   }
  }
 }
}
void labStage(){
 for(int i=0;i<7;++i){
  const u8* figure=i==6?rescueWalk+784*14:i==5?mate:passenger(i,14);
  put(i*32+10,48,28,28,figure);
 }
 if(activeBox<0)put(16*cells[0].x,16*cells[0].y+16,16,18,boxA);
 else{Pt xy=boxStep.foot();put(xy.x-8,xy.y,16,18,boxA);}
 drones[0].x=22+distanceI(clockTime%384-192);
 drawAir();
}
bool labTalk(Pt p){
 if(p.y!=2||p.x<1||p.x>13||p.x%2==0)return false;
 constexpr int sample[]={9,10,34,41,11,15,29};
 int line=sample[p.x/2];begin(line,line);return true;
}
bool labBlock(Pt p){
 return p.y<2||p.y>8||p.x<1||p.x>13||(p.y==2&&(p.x&1))||
        p==binTile||boxAt(p)>=0;
}
