#pragma once
#include <cstdint>
// Meters. The shader uses dimensions from the actual texture. Coordinates
// in the volume are x,z,y so walking peers along the first two dimensions.
inline constexpr int ProbeWidth=1600,ProbeRows=800,ProbeHeight=24;
inline constexpr float ProbeSpacing=.4f,ProbeX=-144.f,ProbeZ=-144.f,ProbeY=-.2f;
// The fields do not intersect. Their 333 m gap is wider than twice
// the shader's 95 m light radius, including when riding or on the train.
inline constexpr float ProbeVillageX=-596.f,ProbeVillageZ=509.f;
inline constexpr float ProbeSwitch=(ProbeZ+ProbeSpacing*ProbeRows+ProbeVillageZ)*.5f;
inline constexpr int ProbeLayer=ProbeWidth*ProbeRows;
inline constexpr int ProbeCount=ProbeLayer*ProbeHeight;
struct SkyLamp{uint8_t r,g,b,sky;};

