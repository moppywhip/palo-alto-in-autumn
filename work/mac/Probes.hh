#pragma once
#include <cstdint>
#include <array>
#include <cstring>
#include <vector>
#include <sstream>
// World-space light grid. Two columns continue west through Amherst.
// Each region has a margin wider than the largest emitter radius so
// lighting stored at each edge can see the next region.
inline constexpr int ProbeSpan=32, ProbeHeight=24, ProbeHalo=24;
// A region covers 537.6 by 614.4 metres. Preserve the previous grid
// alignment so lighting stays registered to the same world coordinates.
inline constexpr int ProbeAcross=42, ProbeDown=48, ProbeColumns=7;
inline constexpr int ProbeTownBands=4, ProbeBands=7;
inline constexpr float ProbeX=-2297.6f, ProbeLegacyX=-1222.4f;
// Earlier bundles had no manifest, or just a row count with four columns.
// Keep the row stride explicit so that an old bake cannot silently move
// lighting from one block to another.
struct ProbeLayout{
 int bands=ProbeTownBands,cols=4;
 bool read(std::istream& s){
  if(!(s>>bands))return false;
  s>>std::ws;
  if(s.eof()){
   cols=4;
   return bands==ProbeTownBands||bands==6;
  }
  if(!(s>>cols))return false;
  return (s>>std::ws).eof()&&(cols==5||cols==ProbeColumns)&&(bands==ProbeTownBands||bands==ProbeBands);
 }
 float originX()const{return cols==ProbeColumns?ProbeX:ProbeLegacyX;}
 bool operator==(const ProbeLayout&)const=default;
};
inline constexpr float ProbeZ=-960.f, ProbeY=-.2f, ProbeSpacing=.4f;
inline constexpr int ProbeWidth=ProbeSpan*ProbeAcross+2*ProbeHalo;
inline constexpr int ProbeRows=ProbeSpan*ProbeDown+2*ProbeHalo;
inline constexpr int ProbeLayer=ProbeWidth*ProbeRows, ProbeCount=ProbeLayer*ProbeHeight;
// A one-texel collar keeps hardware trilinear filtering continuous between
// pages. Page kind 0 is unobstructed sky, 1 is RGBA, 2..5 select one sky
// channel when no lamp can affect a page. Each texel stores linear sky
// visibility and sqrt radiance. Nothing is selected by camera position.
inline constexpr int PageSide=ProbeSpan+2, PageCells=PageSide*PageSide*ProbeHeight;
inline constexpr int PageCount=ProbeAcross*ProbeDown;
struct SkyLamp{uint8_t r,g,b,sky;};
struct ProbePage{uint16_t slot;uint8_t kind,pad;};
struct RegionHeader{
 uint32_t signature=0x50414c31, region=0, count=0, side=PageSide;
 uint32_t width=ProbeAcross, rows=ProbeDown, height=ProbeHeight, encoding=0;
 bool valid(unsigned index)const{
  return signature==RegionHeader{}.signature&&region==index&&count<=PageCount&&
    side==PageSide&&width==ProbeAcross&&rows==ProbeDown&&height==ProbeHeight&&encoding<=1;
 }
};
static_assert(sizeof(ProbePage)==4&&sizeof(RegionHeader)==32&&sizeof(SkyLamp)==4);

// A page with lamps stores four channels of one sky volume. In unlit
// areas the same bytes hold four unrelated sky pages. In the former
// case store red and blue relative to green. Then predict each sample
// from the one immediately below it. Both operations use unsigned bytes
// and are reversible, including across the collars shared by two pages.
template<bool encode>
inline void transformLighting(SkyLamp* volume,unsigned count,const ProbePage* pages){
 std::array<bool,PageCount> lit{};
 for(int i=0;i<PageCount;i++)if(pages[i].kind==1&&pages[i].slot<count)lit[pages[i].slot]=true;
 std::vector<uint8_t> scratch(PageCells*sizeof(SkyLamp));
 constexpr int stride=PageSide*PageSide;
 for(unsigned k=0;k<count;k++){
  auto* values=volume+k*PageCells;
  auto* r=scratch.data();auto* g=r+PageCells;auto* b=g+PageCells;auto* sky=b+PageCells;
  if constexpr(encode){
   for(int j=0;j<PageCells;j++){
    const auto v=values[j];
    auto base=lit[k]?v.g:0;
    r[j]=uint8_t(v.r-base);g[j]=v.g;b[j]=uint8_t(v.b-base);sky[j]=v.sky;
   }
   for(auto* p:{r,g,b,sky})
    for(int j=PageCells-1;j>=stride;j--)p[j]-=p[j-stride];
   std::memcpy(values,r,scratch.size());
  }else{
   std::memcpy(r,values,scratch.size());
   for(auto* p:{r,g,b,sky})
    for(int j=stride;j<PageCells;j++)p[j]+=p[j-stride];
   for(int j=0;j<PageCells;j++){
    auto base=lit[k]?g[j]:0;
    values[j]={uint8_t(r[j]+base),g[j],uint8_t(b[j]+base),sky[j]};
   }
  }
 }
}
