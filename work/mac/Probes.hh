#pragma once
#include <cstdint>
// Meters. The shader uses dimensions from the actual texture. Coordinates
// in the volume are x,z,y so walking peers along the first two dimensions.
inline constexpr int ProbeWidth=1600,ProbeRows=800,ProbeHeight=24;
inline constexpr float ProbeSpacing=.4f,ProbeX=-144.f,ProbeZ=-144.f,ProbeY=-.2f;
inline constexpr int ProbeLayer=ProbeWidth*ProbeRows;
inline constexpr int ProbeCount=ProbeLayer*ProbeHeight;
struct SkyLamp{uint8_t r,g,b,sky;};

