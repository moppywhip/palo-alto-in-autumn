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
 void add(MeshArchive::Family family,int key,int lod,JSValue* batch){
  auto page=make_shared<Page>();
  auto n=[batch[0] toUInt32],m=[batch[1] toUInt32];
  auto extra=family==MeshArchive::Block?[batch[6] toUInt32]*9:family==MeshArchive::Tree?[batch[6] toUInt32]:0;
  Item item={family,uint32_t(key),uint32_t(lod),n,m,extra};
  if(!item.valid()||batch.context.exception)throw std::runtime_error("Invalid scene compiler output.");
  page->item=item;
  pages.push_back(page);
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
int main(int argc,char** argv){
 @autoreleasepool{try{
  NSString* folder=@"build/ready";
  const bool early=argc==2&&!strcmp(argv[1],"--models");
  double t=seconds();
  City city(nil,folder,early?City::Inputs::Unprinted:City::Inputs::All);
  BlockWriter writer;
  writer.planned([[city.game invokeMethod:@"surveyed" withArguments:@[]]toString]);
  for(int i=0;i<city.varieties;i++)for(int l=0;l<City::grades;l++)@autoreleasepool{
   writer.add(MeshArchive::Plant,i,l,[city.game invokeMethod:@"shrub" withArguments:@[@(i),@(l)]]);
  }
  for(NSNumber* ident in city.catalog)for(int l=0;l<3;l++)@autoreleasepool{
   const int k=ident.intValue;
   auto model=[city.game invokeMethod:@"asset" withArguments:@[ident,@(l)]];
   if(early&&model.isNull&&!city.logic.exception)continue;
   writer.add(MeshArchive::Actor,k,l,model);
  }
  for(auto [k,v]:city.treeKeys)for(int l=0;l<3;l++)@autoreleasepool{
   writer.add(MeshArchive::Tree,Tree::model(k,v),l,[city.game invokeMethod:@"tree" withArguments:@[@(k),@(v),@(l)]]);
  }
  printf("Compiled models in %.2f s\n",seconds()-t);fflush(stdout);
  if(early){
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
   if(i%500==0){printf("%zu blocks at %.1f s\n",i,seconds()-t);fflush(stdout);}
   int needed=all?7:1;
   for(auto spot:stops){
    float d=hypotf(c.x-spot.x,c.z-spot.y)-c.extra;
    for(int q=0;q<=3;q++)if(d<=City::radiusFor(q))needed|=1<<City::levelFor(d,q);
   }
   for(int l=2;l>=0;l--)if(needed&(1<<l))
    writer.add(MeshArchive::Block,int(i),l,[city.game invokeMethod:@"make" withArguments:@[@(i),@(l)]]);
  }
  writer.save(folder);
  printf("Compiled geometry in %.2f s\n",seconds()-t);
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Scene staging failed: %s\n",e.what());return 1;}}
}
