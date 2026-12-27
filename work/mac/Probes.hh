#pragma once
#include <cstdint>
// World-space light grid. Three by four bake regions span the whole
// playable map. Each includes a margin wider than the largest emitter
// radius. Lighting stored at each edge can therefore see the next region.
inline constexpr int ProbeSpan=32, ProbeHeight=24, ProbeHalo=24;
inline constexpr int ProbeAcross=40, ProbeDown=48, ProbeColumns=3, ProbeBands=4;
inline constexpr float ProbeX=-608.f, ProbeZ=-960.f, ProbeY=-.2f, ProbeSpacing=.4f;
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
 uint32_t width=ProbeAcross, rows=ProbeDown, height=ProbeHeight, reserved=0;
 bool valid(unsigned index)const{
  return signature==RegionHeader{}.signature&&region==index&&count<=PageCount&&
    side==PageSide&&width==ProbeAcross&&rows==ProbeDown&&height==ProbeHeight;
 }
};
static_assert(sizeof(ProbePage)==4&&sizeof(RegionHeader)==32&&sizeof(SkyLamp)==4);
