// Markers for controller buttons use spare ASCII characters in UI strings.
FAST void text(int x,int y,const char*s,int c=8,int scale=1,int remaining=1024){
 const int start=x;
 while(*s&&remaining-- > 0){
  int ch=*s++;
  if(ch=='\n'){y+=11*scale;x=start;continue;}
  int key=ch=='@'?0:ch=='~'?1:ch=='{'?2:ch=='}'?3:ch=='^'?4:ch=='%'?5:-1;
  if(key>=0){
   int width=key<4?12:key==4?26:30;
   if(x+width<=240&&y>0&&y<=149)draw(x,y-2,buttons+(key<5?key*144:888),width,12);
   x+=width+2;continue;
  }
  for(int i=0;i<5;i++){
   int bits=printBits[ch*6+i];
   for(int j=0;bits;j++,bits>>=1)if(bits&1){
    if(scale==1)pixel(x+i,y+j,c);
    else if(x+i*scale+scale<=240&&y+j*scale+scale<=160)rect(x+i*scale,y+j*scale,scale,scale,c);
   }
  }
  x+=advanceBy[ch]*scale;
 }
}
