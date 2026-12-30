// Run against the same bin the game reads, without a display or a Metal
// device. A test can visit an entire route without moving the user's camera.
#include "../mac/CampusReader.hh"
#include <cstdio>
#include <chrono>
int main(int argc,char** argv){
 @autoreleasepool{try{
  auto started=seconds();
  NSString* dir=argc<2?@"build/ready":[NSString stringWithUTF8String:argv[1]];
  __attribute__((objc_precise_lifetime)) NSData* mesh=mapFile(dir,@"campus.bin");
  CampusWalk c;loadSurvey(mesh,c);
  loadPlants(mapFile(dir,@"grove.bin"),c);
  campusParking(dir,c);
  printf("%zu trunks, ",c.trunks.size());
  printf("%zu runs, %zu cells. %.1f ms init\n",c.runs.size(),c.cells.size(),(seconds()-started)*1000.);
  char line[1000];
  while(fgets(line,sizeof line,stdin)){
   char mode='?';float x,z,X,Z,width=.286f,seed=-1000,interval=.12f;
   int fields=sscanf(line," %c %f %f %f %f %f %f %f",&mode,&x,&z,&X,&Z,&width,&seed,&interval);
   if(fields<3)continue;
   if(fields<5){X=x;Z=z;}
   int n=int(ceilf(hypotf(X-x,Z-z)/interval));
   float last=seed;int faults=0,first=-1;
   double start=seconds(),peak=0;
   float largest=0,prior=seed;
   for(int i=0;i<=n;i++){
    float a=n?float(i)/n:0;
    float u=x+a*(X-x),v=z+a*(Z-z);
    const auto t=seconds();
    int skin=-1;
    float y=c.grade(u,v,last,&skin);
    bool wall=c.solid(u,v,y,width);
    if(mode=='b')c.camera({u,y+1.55f,v},{.2f,.35f,3.2f});
    peak=std::max(peak,seconds()-t);
    float delta=last<=-100?0:y-last;
    bool issue=y< -100||wall||delta>.295f||delta<-.467f;
    if(issue){faults++;if(first<0)first=i;}
    if(!i)prior=y;
    largest=std::max(largest,fabsf(delta));
    if(mode=='f'||n==0||(mode!='s'&&issue&&faults<5))
     printf("%.2f %.2f  y %.3f  dy %+.3f  kind %d%s\n",u,v,y,delta,skin,wall?"  BLOCKED":"");
    last=y;
   }
   if(n)printf("%.1f %.1f to %.1f %.1f | %.3f to %.3f | %d/%d blocked first %.2fm, max dY %.3f | %.1f us/step peak %.2fms\n",x,z,X,Z,prior,last,faults,n+1,first<0?-1:first*interval,largest,(seconds()-start)*1e6/(n+1),peak*1e3);
   fflush(stdout);
  }
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Survey test failed: %s\n",e.what());return 1;}}
}
