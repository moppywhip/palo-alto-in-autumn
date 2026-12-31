// Compile repeated models, the surveyed city and layered street meshes.
// No Metal device is needed by this command-line build step.
#include "City.hh"
struct BlockWriter {
 using Item=MeshArchive::Item;
 struct Page {Item item;vector<uint8_t> encoded;};
 vector<shared_ptr<Page>> pages;
 dispatch_group_t work=dispatch_group_create();
 dispatch_semaphore_t room=dispatch_semaphore_create(6);
 static void plane(uint8_t* dst,const void* input,uint32_t n,int stride){
  const uint8_t* src=(const uint8_t*)input;
  uint32_t last=0;
  for(uint32_t i=0;i<n;i++){
   uint32_t w;memcpy(&w,src+stride*i*4,4);
   auto code=w-last;last=w;
   dst[i]=code;dst[i+n]=code>>8;dst[i+2*n]=code>>16;dst[i+3*n]=code>>24;
  }
 }
 static const void* bytes(JSValue* v){
  auto p=City::raw(v);
  if(!p)throw std::runtime_error("Missing scene compiler output.");
  return p;
 }
 // Compression may still be in flight if another lane throws.
 ~BlockWriter(){dispatch_group_wait(work,DISPATCH_TIME_FOREVER);}
 void add(size_t slot,MeshArchive::Family family,int key,int lod,JSValue* batch){
  auto page=make_shared<Page>();
  auto n=[batch[0] toUInt32],m=[batch[1] toUInt32];
  auto extra=family==MeshArchive::Block?[batch[6] toUInt32]*9:family==MeshArchive::Tree?[batch[6] toUInt32]:0;
  Item item={family,uint32_t(key),uint32_t(lod),n,m,extra};
  if(!item.valid()||batch.context.exception)throw std::runtime_error("Invalid scene compiler output.");
  page->item=item;
  pages[slot]=page;
  if(!item.words())return;
  dispatch_semaphore_wait(room,DISPATCH_TIME_FOREVER);
  auto raw=make_shared<vector<uint8_t>>(item.words()*4);
  auto out=raw->data();
  if(n){
   const auto start=(const uint8_t*)bytes(batch[2]);
   for(int k=0;k<5;k++)plane(out+k*4*n,start+k*4,n,5);
   memcpy(out+20*n,bytes(batch[3]),4*n);
   memcpy(out+24*n,bytes(batch[4]),4*n);
  }
  if(m)plane(out+28*n,bytes(batch[5]),m,1);
  if(extra)memcpy(out+28*n+m*4,bytes(batch[7]),extra*4);
  dispatch_group_async(work,dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0),^{
   vector<uint8_t> packed(raw->size()+4096);
   size_t length=compression_encode_buffer(packed.data(),packed.size(),raw->data(),raw->size(),nullptr,COMPRESSION_LZFSE);
   if(length)page->encoded.assign(packed.begin(),packed.begin()+length);
   dispatch_semaphore_signal(this->room);
  });
 }
 void planned(NSString* snapshot){
  NSData* data=[snapshot dataUsingEncoding:NSUTF8StringEncoding];
  auto words=uint32_t((data.length+3)/4+1);
  auto page=make_shared<Page>();
  page->item={MeshArchive::Survey,0,0,0,0,words};
  if(!data.length||!page->item.valid())throw std::runtime_error("Survey snapshot size");
  vector<uint32_t> raw(words);
  raw[0]=uint32_t(data.length);memcpy(raw.data()+1,data.bytes,data.length);
  page->encoded.resize(4*words+4096);
  auto n=compression_encode_buffer(page->encoded.data(),page->encoded.size(),(const uint8_t*)raw.data(),words*4,nullptr,COMPRESSION_LZFSE);
  if(!n)throw std::runtime_error("Unable to pack survey.");
  page->encoded.resize(n);
  pages.push_back(page);
 }
 void save(NSString* root){
  dispatch_group_wait(work,DISPATCH_TIME_FOREVER);
  MeshArchive::Header header={MeshArchive::format,uint32_t(pages.size())};
  NSData* key=[NSData dataWithContentsOfFile:path(root,@"mesh-key")];
  if(key.length!=32)throw std::runtime_error("Missing mesh input key.");
  memcpy(header.key,key.bytes,32);
  uint64_t offset=sizeof(header)+pages.size()*sizeof(Item);
  uint64_t raw[6]={},packed[6]={};
  for(auto& page:pages){
   auto& item=page->item;
   if(bool(item.words())!=bool(page->encoded.size()))throw std::runtime_error("Unable to compress mesh.");
   item.offset=offset;
   offset+=item.size=page->encoded.size();
   raw[item.family]+=item.words()*4;packed[item.family]+=item.size;
  }
  NSString* dest=path(root,@"streets.pack"),*temp=[dest stringByAppendingString:@".partial"];
  FILE* fp=fopen(temp.fileSystemRepresentation,"wb");
  if(!fp)throw std::runtime_error("Unable to open geometry package.");
  auto write=[&](const void* data,size_t size){if(size&&fwrite(data,1,size,fp)!=size)throw std::runtime_error("Incomplete geometry output.");};
  write(&header,sizeof(header));
  for(auto& page:pages)write(&page->item,sizeof(Item));
  for(auto& page:pages)write(page->encoded.data(),page->encoded.size());
  if(fclose(fp)||rename(temp.fileSystemRepresentation,dest.fileSystemRepresentation))throw std::runtime_error("Unable to finish geometry package.");
  const char* family[]={"","gardens","actors","trees","districts","survey"};
  for(int j=1;j<=5;j++)printf("%s %.1f -> %.1f MB\n",family[j],raw[j]/1e6,packed[j]/1e6);
  printf("%zu pages, %.1f MB packed\n",pages.size(),offset/1e6);
 }
};
// Each JavaScriptCore VM owns its scene, temporary vertex arrays and
// model caches. Plan the page directory on one lane first. Finishing a
// block early must never change its index, LOD, or physical file order.
struct PageJob {
 MeshArchive::Family family;
 int key,lod;
 int kind=0,variant=0;
 JSValue* evaluate(JSValue* game)const{
  switch(family){
   case MeshArchive::Plant:return [game invokeMethod:@"shrub" withArguments:@[@(key),@(lod)]];
   case MeshArchive::Actor:return [game invokeMethod:@"asset" withArguments:@[@(key),@(lod)]];
   case MeshArchive::Tree:return [game invokeMethod:@"tree" withArguments:@[@(kind),@(variant),@(lod)]];
   case MeshArchive::Block:return [game invokeMethod:@"make" withArguments:@[@(key),@(lod)]];
   default:throw std::runtime_error("Unexpected page family.");
  }
 }
};

static unsigned buildLanes(){
 NSProcessInfo* system=NSProcessInfo.processInfo;
 // Leave cores for LZFSE. A separate survey and VM per lane also
 // consumes memory, so keep the default small on lower-memory Macs.
 unsigned cpus=std::max(1u,unsigned(system.activeProcessorCount)/2);
 unsigned memory=std::max(1u,unsigned(system.physicalMemory>>32));
 unsigned jobs=std::min({8u,cpus,memory});
 const char* value=getenv("AUTUMN_MESH_JOBS");
 if(!value)return jobs;
 char* end=nullptr;
 long requested=strtol(value,&end,10);
 if(*end||requested<1||requested>12)throw std::runtime_error("AUTUMN_MESH_JOBS must be between 1 and 12.");
 return unsigned(requested);
}

struct MeshBuild {
 City& city;
 BlockWriter& writer;
 bool early;
 vector<PageJob> jobs;
 std::atomic<size_t> next{0};
 std::exception_ptr error;
 std::mutex lock;
 MeshBuild(City& city,BlockWriter& writer,bool early):city(city),writer(writer),early(early){}

 void run(double t){
  const size_t first=writer.pages.size();
  writer.pages.resize(first+jobs.size());
  const unsigned lanes=buildLanes();
  printf("%zu model and street pages on %u lanes\n",jobs.size(),lanes);fflush(stdout);
  dispatch_apply(lanes,DISPATCH_APPLY_AUTO,^(size_t lane){
   CampusWalk terrain;
   @autoreleasepool{try{
    // The primary VM also made the authoritative survey. Other VMs
    // use the same immutable inputs as the on-demand scene compiler.
    JSValue* game=lane?city.make([JSContext new],&terrain):city.game;
    if(lane&&!early)[game invokeMethod:@"tabletops" withArguments:@[readFile(city.base,@"tabletops.json")]];
    if(game.context.exception)throw std::runtime_error("Cannot initialise page compiler.");
    for(;;){
     size_t j=next.fetch_add(1);
     if(j>=jobs.size())break;
     const auto& page=jobs[j];
     @autoreleasepool{
      JSValue* result=page.evaluate(game);
      if(game.context.exception||!result||result.isUndefined)throw std::runtime_error("Scene compiler failed for page "+std::to_string(j));
      if(result.isNull&&early&&page.family==MeshArchive::Actor)continue;
      writer.add(first+j,page.family,page.key,page.lod,result);
     }
     if((j+1)%1500==0){printf("%zu pages assigned at %.1f s\n",j+1,seconds()-t);fflush(stdout);}
    }
   }catch(...){
    next.store(jobs.size());
    std::lock_guard<std::mutex> hold(lock);
    if(!error)error=std::current_exception();
   }}
  });
  if(error)std::rethrow_exception(error);
  // Unprinted actors with artwork are deliberately absent in previews.
  auto& pages=writer.pages;
  if(early)pages.erase(std::remove(pages.begin(),pages.end(),nullptr),pages.end());
 }
};

int main(int argc,char** argv){
 @autoreleasepool{try{
  NSString* folder=@"build/ready";
  const bool early=argc==2&&!strcmp(argv[1],"--models");
  double t=seconds();
  City city(nil,folder,early?City::Inputs::Unprinted:City::Inputs::All);
  BlockWriter writer;
  writer.planned([[city.game invokeMethod:@"surveyed" withArguments:@[]]toString]);
  MeshBuild build(city,writer,early);
  auto& jobs=build.jobs;
  for(int i=0;i<city.varieties;i++)for(int l=0;l<City::grades;l++)
   jobs.push_back({MeshArchive::Plant,i,l});
  for(NSNumber* ident in city.catalog)for(int l=0;l<3;l++)
   jobs.push_back({MeshArchive::Actor,ident.intValue,l});
  for(auto [k,v]:city.treeKeys)for(int l=0;l<3;l++)
   jobs.push_back({MeshArchive::Tree,Tree::model(k,v),l,k,v});
  if(early){
   build.run(t);
   writer.save(@"build/models");
   return 0;
  }
  const bool all=argc>1&&!strcmp(argv[1],"--all");
  // The smaller download contains the distant city and the most common
  // arrival views. Include each view on every graphics setting. For all
  // other blocks, compile the same geometry on the player's Mac.
  vector<float2> stops;
  if(!all){
   NSMutableSet* entries=[NSMutableSet setWithArray:@[@"theatre",@"local271",@"wildseed",@"whole",@"paly",@"lincoln",@"village",@"creek"]];
   for(NSDictionary* spot in city.places)if([spot[@"id"] isEqualToString:@"shopping-center"])[entries addObject:spot[@"id"]];
   for(NSDictionary* spot in city.places)if([entries containsObject:spot[@"id"]]){
    stops.push_back(float2{[spot[@"x"] floatValue],[spot[@"z"] floatValue]});
   }
   if(stops.size()!=entries.count)throw std::runtime_error("An arrival view is missing.");
  }
  for(size_t i=0;i<city.cells.size();i++)@autoreleasepool{
   auto& c=city.cells[i];
   int needed=all?7:1;
   for(auto spot:stops){
    float d=hypotf(c.x-spot.x,c.z-spot.y)-c.extra;
    for(int q=0;q<=3;q++)if(d<=City::radiusFor(q))needed|=1<<City::levelFor(d,q);
   }
   for(int l=2;l>=0;l--)if(needed&(1<<l))
    jobs.push_back({MeshArchive::Block,int(i),l});
  }
  build.run(t);
  writer.save(folder);
  printf("Compiled geometry in %.2f s\n",seconds()-t);
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Scene staging failed: %s\n",e.what());return 1;}}
}
