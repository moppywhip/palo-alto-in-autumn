#pragma once
// The first slice of the 3-D texture is the page table. A page has one
// texture address irrespective of which direction it is approached from,
// even for a ray reflected in a window across the street.
static Texture skyAndLamps(GPU dev,NSString* base,int bands){
 if(bands!=ProbeTownBands&&bands!=ProbeBands)fail(@"Invalid illumination band count");
 constexpr int pitch=PageSide;
 const int n=ProbeColumns*bands;
 const int mapWidth=ProbeColumns*ProbeAcross,mapHeight=bands*ProbeDown;
 constexpr size_t headerBytes=sizeof(RegionHeader)+PageCount*sizeof(ProbePage);
 struct Source{NSData* data;RegionHeader h;unsigned first;};
 std::array<Source,ProbeColumns*ProbeBands> files;
 unsigned total=0;
 for(int i=0;i<n;i++){
  auto name=[NSString stringWithFormat:@"field%d.lzfse",i];
  auto &s=files[i];
  s.data=[NSData dataWithContentsOfFile:path(base,name) options:NSDataReadingMappedIfSafe error:nil];
  if(s.data.length<headerBytes)fail([@"Missing lighting data in " stringByAppendingString:name]);
  [s.data getBytes:&s.h length:sizeof(s.h)];
  if(!s.h.valid(i))fail([@"Invalid lighting data in " stringByAppendingString:name]);
  s.first=total;total+=s.h.count;
 }
 constexpr unsigned columns=56;
 unsigned levels=std::max(1u,(total+columns*columns-1)/(columns*columns));
 unsigned rows=std::max(unsigned((mapHeight+pitch-1)/pitch),(total+columns*levels-1)/(columns*levels));
 auto spec=[MTLTextureDescriptor new];
 spec.textureType=MTLTextureType3D;spec.pixelFormat=MTLPixelFormatRGBA8Unorm;
 spec.storageMode=Shared;spec.usage=MTLTextureUsageShaderRead;
 spec.width=columns*pitch;spec.height=rows*pitch;spec.depth=1+levels*ProbeHeight;
 auto field=[dev newTextureWithDescriptor:spec];
 if(!field)fail(@"Cannot allocate illumination probes");
 field.label=@"Palo Alto skylight and local illumination";
 using Index=std::array<uint8_t,4>;
 std::vector<Index> lookup(mapWidth*mapHeight);
 std::vector<SkyLamp> decoded;
 for(int i=0;i<n;i++){
  const auto &s=files[i];
  const auto* p=static_cast<const uint8_t*>(s.data.bytes);
  const auto* pages=reinterpret_cast<const ProbePage*>(p+sizeof(RegionHeader));
  auto address=[&](unsigned local,uint8_t kind)->Index{
   unsigned j=s.first+local;
   return {uint8_t(j%columns),uint8_t((j/columns)%rows),uint8_t(j/(columns*rows)),kind};
  };
  const int col=(i%ProbeColumns)*ProbeAcross,band=(i/ProbeColumns)*ProbeDown;
  for(int k=0;k<PageCount;k++){
   auto page=pages[k];
   if(!page.kind)continue;
   if(page.slot>=s.h.count||page.kind>5)fail(@"Invalid light page");
   lookup[col+k%ProbeAcross+(band+k/ProbeAcross)*mapWidth]=address(page.slot,page.kind);
  }
  if(!s.h.count)continue;
  size_t bytes=size_t(s.h.count)*PageCells*sizeof(SkyLamp);
  decoded.resize(size_t(s.h.count)*PageCells);
  size_t got=compression_decode_buffer(reinterpret_cast<uint8_t*>(decoded.data()),bytes,p+headerBytes,s.data.length-headerBytes,nullptr,COMPRESSION_LZFSE);
  if(got!=bytes)fail(@"Incorrect lighting volume size");
  if(s.h.encoding==1)transformLighting<false>(decoded.data(),s.h.count,pages);
  for(unsigned k=0;k<s.h.count;k++){
   auto d=address(k,1);
   MTLRegion area=MTLRegionMake3D(pitch*d[0],pitch*d[1],1+ProbeHeight*d[2],pitch,pitch,ProbeHeight);
   [field replaceRegion:area mipmapLevel:0 slice:0 withBytes:decoded.data()+k*PageCells
           bytesPerRow:pitch*sizeof(SkyLamp) bytesPerImage:pitch*pitch*sizeof(SkyLamp)];
  }
 }
 [field replaceRegion:MTLRegionMake3D(0,0,0,mapWidth,mapHeight,1) mipmapLevel:0 slice:0
    withBytes:lookup.data() bytesPerRow:mapWidth*4 bytesPerImage:mapWidth*mapHeight*4];
 return field;
}
