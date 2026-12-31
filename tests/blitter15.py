"""Compare the exact shipping blitter with a per-pixel reference on the host."""
from pathlib import Path
import subprocess, os, tempfile
root=Path(__file__).resolve().parents[1]
main=(root/'station/src/main.cpp').read_text()
stage=(root/'station/include/platform.h').read_text()
source='''#include <cstdint>
#include <random>
#include <cassert>
#include <cstdio>
using u8=unsigned char;
using u16=unsigned short;
#define FAST
u16 actual[19200],expected[19200];
volatile u16* screen=actual;
''' + main[main.index('FAST void pixel'):main.index('FAST void panel')].replace('(unsigned)data','(uintptr_t)data')
source+=stage[stage.index('struct Actor'):stage.index('Actor people')]
source+=stage[stage.index('FAST void clipped'):stage.index('FAST void landscape')].replace('(unsigned)data','(uintptr_t)data')
source+='''
int main(){
 std::mt19937 gen(799);
 alignas(4) u8 data[240*160+1];
 for(auto& c:data)c=gen()%3?0:1+gen()%127;
 for(int i=0;i<19200;++i)actual[i]=expected[i]=gen()&0x7f7f;
 int n=0;
 for(int w:{3,4,7,8,12,16,20,24,28,31,36,40,44,46,64,100,240}){
  for(int h:{1,4,14,28,36,64,76,160}){
   for(int x:{1-w,-3,-2,-1,0,1,2,239-w,240-w,241-w,237,238,239}){
    if(x+w<=0)continue;
    for(int y:{1-h,0,1,160-h,159}){
     for(int skew=0;skew<2;++skew){
      const auto src=data+skew;
      clipped(Actor{x,y,0,w,h,src});
      for(int j=0;j<h;++j)for(int i=0;i<w;++i){
       int v=src[j*w+i];
       if(v&&unsigned(x+i)<240&&unsigned(y+j)<160)
        ((u8*)expected)[(y+j)*240+x+i]=v;
      }
      for(int k=0;k<19200;k++)assert(actual[k]==expected[k]);
      ++n;
     }
    }
   }
  }
 }
 printf("PASS %d transparent blits, odd positions, odd source offsets and screen edges\\n",n);
}
'''
with tempfile.TemporaryDirectory() as d:
    file=Path(d)/'check.cpp'
    file.write_text(source)
    subprocess.run([os.environ.get('CXX','c++'),'-std=c++20','-O2','-fno-strict-aliasing',str(file),'-o',d+'/test'],check=True)
    subprocess.run([d+'/test'],check=True)
