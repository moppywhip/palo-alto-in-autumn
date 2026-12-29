// Shared CPU / Metal layout. Render-space positions are in metres. The camera
// stores orientation separately to reconstruct world positions at street scale.
struct Frame {
 float4x4 clip,previous,lightA,lightB,lightMotion;
 float4 eyeTime,sun,day,sky,horizon,zenith,fog;
 float4 forward,right,up;
 float4 viewRect,proj,texels,mood;
 float4 sunXY,film,field;
 float4 display; // backing width and height, resolution scale and label mip bias
 float4 pastEye,shake,probe,probeGrid,walker,pastWalker;
 float4 breeze; // wind time, previous time, canopy blend span, half shadow width in texels
};
// A displaced ground leaf stays with its original block. Only leaves
// a traveller has touched need a pose. Both rotations are unit quaternions.
struct LeafPose {
 float4 origin,center,rotation,past,prior;
};
struct Instance {
 float4 center; // position, width
 float4 spin;   // cos, sin, height, category
 float4 pigment;
 float4 last; // on raster trees: crown offset XZ, stem scale, shoot transition
 float4 flex;
 float4 wallA,wallB; // normals toward façades, clearance, parapet height
};
