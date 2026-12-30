// Verify staged assets with the same JSC compiler, without a Metal device.
// Pass --full to require all three detail levels of every block and
// --compare to reconstruct and byte-check even the most distant cells.
#include "../mac/City.hh"
static void check(bool condition,const char* why){if(!condition)throw std::runtime_error(why);}
int main(int argc,char** argv){
 @autoreleasepool{try{
  bool full=false,compare=false;
  const bool preview=argc==2&&!strcmp(argv[1],"--models");
  for(int j=1;j<argc;j++){full|=!strcmp(argv[j],"--full");compare|=!strcmp(argv[j],"--compare");}
  auto root=@"build/ready";
  MeshArchive pack;
  pack.open(preview?@"build/models":root);check(pack.active()&&pack.survey(),"Missing archive or survey.");
  City w(nil,root);
  check([pack.survey() isEqual:[[w.game invokeMethod:@"surveyed" withArguments:@[]] toString]],"Stale survey.");
  using A=MeshArchive;
  uint64_t count=1,size=0,tris=0,checks=0;
  auto page=[&](A::Family type,int key,int lod,NSString* fn,NSArray* args,bool required){
   A::Item item={type,uint32_t(key),uint32_t(lod)};
   if(!required&&!pack.directory.count(item.index()))return;
   A::Record r;
   check(pack.read(type,key,lod,r),"Unreadable or invalid page.");
   size+=r.item.words()*4;count++;tris+=r.item.m/3;
   if(!compare&&type==A::Block&&key%97)return;
   JSValue* batch=[w.game invokeMethod:fn withArguments:args];
   auto n=[batch[0] toUInt32],m=[batch[1] toUInt32];
   auto extra=type==A::Block?[batch[6] toUInt32]*9:type==A::Tree?[batch[6] toUInt32]:0;
   check(!batch.context.exception&&n==r.item.n&&m==r.item.m&&extra==r.item.extra,"Different geometry counts.");
   if(n){
    auto start=(const uint32_t*)City::raw(batch[2]);
    for(int k=0;k<5;k++){
     auto dest=r.channel(k);
     for(int j=0;j<n;j++)if(dest[j]!=start[5*j+k]){
      fprintf(stderr,"page %u %d L%d at point %d channel %d\n",type,key,lod,j,k);
      throw std::runtime_error("Different positions or UVs.");
     }
    }
    check(!memcmp(r.channel(5),City::raw(batch[3]),4*n),"Different colors.");
    check(!memcmp(r.channel(6),City::raw(batch[4]),4*n),"Different normals.");
   }
   if(m)check(!memcmp(r.indices(),City::raw(batch[5]),4*m),"Different triangles.");
   if(extra)check(!memcmp(r.extras(),City::raw(batch[7]),4*extra),"Different vegetation.");
   checks++;
  };
  for(int i=0;i<w.varieties;i++)for(int l=0;l<w.grades;l++)@autoreleasepool{
   page(A::Plant,i,l,@"shrub",@[@(i),@(l)],true);
  }
  for(NSNumber* ident in w.catalog)for(int l=0;l<3;l++)@autoreleasepool{
   int k=ident.intValue;
   bool car=k<12&&[NSFileManager.defaultManager fileExistsAtPath:path(root,[NSString stringWithFormat:@"%02d.car",k])];
   page(A::Actor,k,l,@"asset",@[ident,@(l),@(car)],!preview);
  }
  for(auto [k,v]:w.treeKeys)for(int l=0;l<3;l++)@autoreleasepool{
   page(A::Tree,Tree::model(k,v),l,@"tree",@[@(k),@(v),@(l)],true);
  }
  if(preview){
   check(count==pack.directory.size(),"Unexpected street data in preview");
   printf("%llu preview pages match the fully printed scene\n",(unsigned long long)count);
   return 0;
  }
  w.go(0);
  for(int i=0;i<w.cells.size();i++)@autoreleasepool{
   auto& c=w.cells[i];
   auto d=hypotf(c.x-w.p.x,c.z-w.p.z)-c.extra;
   for(int l=2;l>=0;l--){
    bool required=full;
    for(int q=0;q<=3;q++)required|=(d<=City::radiusFor(q)&&l==City::levelFor(d,q));
    page(A::Block,i,l,@"make",@[@(i),@(l)],required);
   }
  }
  check(count==pack.directory.size(),"Unexpected pages.");
  printf("%llu validated pages, %llu source comparisons, %.2f M triangles, %.2f MB expanded geometry\n",
    (unsigned long long)count,(unsigned long long)checks,tris/1e6,size/1e6);
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Archive: %s\n",e.what());return 1;}}
}
