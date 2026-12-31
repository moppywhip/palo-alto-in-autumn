// Compare decoded geometry for the same scene before and after a format
// change. Pass the older and newer Contents/Resources folders, in order.
#include "../mac/SurveyData.hh"
#include "../mac/MeshArchive.hh"
static NSData* survey(NSString* dir){
 auto data=[NSData dataWithContentsOfFile:path(dir,@"campus.bin") options:NSDataReadingMappedAlways error:nil];
 if(!data)fail(@"Cannot map survey");
 return data;
}
static void campus(NSString* a,NSString* b){
 __attribute__((objc_precise_lifetime)) NSData* first=survey(a);
 __attribute__((objc_precise_lifetime)) NSData* second=survey(b);
 CampusData old(first),now(second);
 auto prefix=old.src.begin-(const uint8_t*)first.bytes;
 if(prefix!=now.src.begin-(const uint8_t*)second.bytes||
    memcmp((const uint8_t*)first.bytes+8,(const uint8_t*)second.bytes+8,prefix-8))
  fail(@"Campus finishes changed");
 size_t count=0;
 for(unsigned i=0;i<old.count;i++){
  auto u=old.src.begin,v=now.src.begin;
  auto p=old.tile(),q=now.tile();
  if(memcmp(u,v,36)||memcmp(p.vertices,q.vertices,p.n*sizeof(Vertex))||memcmp(p.indices,q.indices,p.m*4))
   throw std::runtime_error("Survey differs at tile "+std::to_string(i));
  count+=p.n*sizeof(Vertex)+p.m*4;
 }
 old.src.finish();now.src.finish();
 printf("%u identical survey tiles (%zu bytes)\n",old.count,count);
}
static void streets(NSString* a,NSString* b){
 using Archive=MeshArchive;
 Archive old,now;
 old.open(a);now.open(b);
 if(!old.active()||!now.active()||old.directory.size()!=now.directory.size())fail(@"Different or invalid archives");
 uint64_t count=0;
 for(const auto& [index,item]:old.directory){
  Archive::Record p,q;
  auto family=Archive::Family(item.family);
  if(!old.read(family,item.key,item.lod,p)||!now.read(family,item.key,item.lod,q)||
     item.n!=q.item.n||item.m!=q.item.m||item.extra!=q.item.extra||p.data!=q.data)
   throw std::runtime_error("Page differs in family "+std::to_string(item.family)+
     " key "+std::to_string(item.key)+" level "+std::to_string(item.lod));
  count+=item.words()*4;
 }
 printf("%zu identical street and model pages (%llu bytes)\n",old.directory.size(),count);
}
int main(int argc,char** argv){
 @autoreleasepool{try{
  if(argc!=3)fail(@"Usage: archiveParity old-resources new-resources");
  auto a=[NSString stringWithUTF8String:argv[1]],b=[NSString stringWithUTF8String:argv[2]];
  campus(a,b);
  streets(a,b);
  return 0;
 }catch(const std::exception& error){fprintf(stderr,"%s\n",error.what());return 1;}}
}
