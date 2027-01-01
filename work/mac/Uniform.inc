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
 unsigned char action[92],pastAction[92]; // 88 piano keys, sustain, padding
 float4 breeze; // wind time, previous time, canopy blend span, half shadow width in texels
 float railOffset; // added to eyeTime.w only at the rail crossing
 unsigned int crossingLamps; // five bits per pedestrian beacon, matching calBeaconCycle
};
// A displaced ground leaf stays with its original block. Only leaves
// a traveller has touched need a pose. Both rotations are unit quaternions.
struct LeafPose {
 float4 origin,center,rotation,past,prior;
};
// Ray-only encodings occupy the high end of the material byte. Keep
// ordinary city finishes below them. The two grove bases must be
// multiples of eight, since SurveyRays.metal selects a bank with m & 7.
enum CampusRayCode { surveyTimber=235, surveyPaint=236, reflectedBark=240, reflectedLeaf=248 };
enum CampusRayLayout { reflectedPlant=7, shrubFlag=128, surveySlot=23, groveBanks=6, campusBanks=4 };
enum CampusRayRange { glassEnd=134, surveyReach=154 };
struct Instance {
 float4 center; // position, width
 float4 spin;   // cos, sin, height, category
 float4 pigment;
 float4 last; // on raster trees: crown offset XZ, stem scale (negative for path crowns), shoot transition
 float4 flex;
 float4 wallA,wallB; // normals toward façades, clearance, parapet height
};

// The CPU draws individual branches to this radius. Metal resolves a
// tree's distant image over the same last 22 percent of its range.
inline float groveScale(int quality){return quality>=3?1.f:quality==2?.79f:.62f;}
inline float groveLimit(float scale,float size){
 float range=61.f+55.f*size;
 return scale*(range<575.f?range:575.f);
}

// Street and courtyard broadleaves are raised on a clear stem. The old
// symmetric trim pushed the entire crown down to eye level below 5 m.
// A linear taper above the fork keeps the top at its surveyed height.
// Use this for geometry, shadows, reflections and branch visibility.
inline float pathCrownLift(float y,float sy){
 float f=(y-.075f)/2.41f;
 f=f<0.f?0.f:f>1.f?1.f:f;
 float fork=2.58f+.82f*(sy-.3f);
 return (fork-2.485f*sy)*(14.f-y)*(1.f/11.515f)*f*f*(3.f-2.f*f);
}

// A door stores its sensor position as |uv| minus a 4096-spaced tag.
// The third-person camera and visible panels must follow the same rail.
// Values below 10240 describe hinges or ceiling fans instead.
struct SlidingRail {float tag,x,z;};
inline SlidingRail slidingRail(float v){
 if(v>22528.f)return {22528.f,.40204550f,.91561969f}; // Green Library, east
 if(v>18432.f)return {18432.f,0,1};                   // Emerson Street
 if(v>14336.f)return {14336.f,1,0};                   // Homer Avenue
 return {10240.f,-.55303282f,.83315947f};             // Hummingbird Way
}
inline float slidingReach(float distance){
 float t=(distance-1.328f)/2.056f;
 t=t<0.f?0.f:t>1.f?1.f:t;
 return (1.f-t*t*(3.f-2.f*t))*1.067f;
}
