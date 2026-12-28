#pragma once
#include "Support.hh"
// All addresses in fixtures.bin are 32-bit word indices. Verify each
// level of the lookup before using the resource from either ray path.
static bool validFixtureGrid(const uint32_t* p,size_t n){
 if(!p||n<16||p[0]!=0x50414c31||p[1]!=n||!p[4]||!p[5])return false;
 size_t tiles=size_t(p[4])*p[5],venues=p[11],lights=p[12],cells=p[13],keys=p[14],refs=p[15];
 if(tiles>1048576||!venues||!lights||!keys||!cells||!refs)return false;
 if(p[6]!=16+2*tiles||p[7]!=p[6]+refs||p[8]!=p[7]+12*venues||
    p[9]!=p[8]+2*cells||p[10]!=p[9]+keys||n!=p[10]+8*lights)return false;
 auto spans=[&](size_t base,size_t count,size_t limit){
  for(size_t i=base;i<base+2*count;i+=2)if(size_t(p[i])+p[i+1]>limit)return false;
  return true;
 };
 if(!spans(16,tiles,refs)||!spans(p[8],cells,keys))return false;
 for(size_t i=p[6];i<p[7];i++)if(p[i]>=venues)return false;
 for(size_t i=p[7];i<p[8];i+=12){
  const size_t w=p[i+9],h=p[i+10],start=p[i+11];
  if(!w||!h||start>=cells||w*h>cells-start)return false;
 }
 for(size_t i=p[9];i<p[10];i++)if(p[i]>=lights)return false;
 return true;
}
static Buffer readFixtures(GPU gpu,NSString* base){
 NSData* data=[NSData dataWithContentsOfFile:path(base,@"fixtures.bin")];
 if(data.length%4||!validFixtureGrid(static_cast<const uint32_t*>(data.bytes),data.length/4))
  fail(@"Missing or invalid indoor light data. Rebuild the game assets.");
 Buffer result=buffer(gpu,data.length,@"Indoor lights and room grid");
 memcpy(result.contents,data.bytes,data.length);
 return result;
}
