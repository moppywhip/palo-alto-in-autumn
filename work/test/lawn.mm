#include "../mac/Support.hh"
#include "../mac/Meadow.hh"
// Scan conversion should include a full metre square and preserve a path
// regardless of terrain draw order, position, and direction of triangulation.
int main(){
 Meadow lawn;
 lawn.dirt.resize(Meadow::size*Meadow::size);
 int total=0;
 for(int turn=0;turn<2;turn++)for(int order=0;order<2;order++)for(int x:{-417,0,188})for(int z:{-57,904,0}){
  lawn.originX=x-15;lawn.originZ=z-15;
  std::fill(lawn.dirt.begin(),lawn.dirt.end(),0);
  auto emit=[&](float X,float Z,float dx,float dz,uint8_t type){
   float2 a={X,Z},b={X+dx,Z},c={X+dx,Z+dz},d={X,Z+dz};
   if(turn)std::swap(b,d);
   lawn.raster({a,b,c,X,X+dx,Z,Z+dz,type});
   lawn.raster({a,c,d,X,X+dx,Z,Z+dz,type});
  };
  if(order)emit(float(x),float(z),1,1,1);
  emit(float(x)+.5f,float(z),.5f,1,255);
  if(!order)emit(float(x),float(z),1,1,1);
  for(int i=-1;i<=32;i++)for(int j=-1;j<=32;j++){
   int k=(15*32+j)*Meadow::size+15*32+i;
   int wanted=i<0||j<0||i>=32||j>=32?0:i>=16?255:1;
   if(wanted!=lawn.dirt[k])return 1;
   total++;
  }
 }
 printf("%d terrain and walk mask samples passed\n",total);
}
