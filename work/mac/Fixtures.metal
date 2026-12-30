// Per-pixel direct light from individual fixtures. The baked field also
// contains the broad bounce from these surfaces. This sharper term adds
// direction to faces, tableware, reflective trim and the undersides of beams.
// The grid lives in a read-only device buffer. Adding a room changes
// the scene resource and leaves the compiled illumination kernels intact.
inline bool inLightFootprint(float2 p,device const uint* ring,thread float& gap){
 uint n=ring[0];
 float2 a=as_type<float2>(uint2(ring[2*n-1],ring[2*n]));
 float nearest=gap*gap;
 bool inside=false;
 for(uint i=0;i<n;i++){
  float2 b=as_type<float2>(uint2(ring[2*i+1],ring[2*i+2]));
  float2 d=b-a,q=p-a;
  if((a.y>p.y)!=(b.y>p.y))
   inside^=q.x<d.x*q.y/d.y;
  float2 delta=q-d*saturate(dot(q,d)/max(dot(d,d),1.e-9f));
  nearest=min(nearest,dot(delta,delta));
  a=b;
 }
 gap=sqrt(nearest);
 return inside;
}
inline uint2 localLamps(float3 p,thread float& edge,device const uint* grid){
 int2 tile=int2(floor(p.xz*(1.f/16.f)))-int2(int(grid[2]),int(grid[3]));
 uint2 q=uint2(tile);
 if(q.x>=grid[4]||q.y>=grid[5])return uint2(0);
 uint at=16+2*(q.x+q.y*grid[4]);
 uint start=grid[6]+grid[at],stop=start+grid[at+1];
 for(uint i=start;i<stop;i++){
  device const uint* room=grid+grid[7]+12*grid[i];
  float low=as_type<float>(room[6]),high=as_type<float>(room[7]);
  if(p.y<=low||p.y>=high)continue;
  float2 d=p.xz-as_type<float2>(uint2(room[0],room[1]));
  float2 axis=as_type<float2>(uint2(room[2],room[3]));
  float2 size=as_type<float2>(uint2(room[4],room[5]));
  float2 uv=float2(dot(d,axis)+size.x,d.x*axis.y-d.y*axis.x);
  float2 gap=min(uv,float2(size.x*2.f,size.y)-uv);
  if(any(gap<=0.f))continue;
  uint2 dims=uint2(room[9],room[10]);
  uint2 cell=min(uint2(uv*as_type<float>(room[8])),dims-1u);
  uint index=room[11]+cell.y*dims.x+cell.x;
  uint slot=grid[8]+2*index;
  float distance=min(gap.x,gap.y);
  uint masks=grid[10]+8*grid[12];
  if(masks<grid[1]){
   uint ring=grid[masks+index];
   if(ring==1u)continue;
   if(ring>1u&&!inLightFootprint(p.xz,grid+ring,distance))continue;
  }
  edge=smoothstep(0.f,.161f,distance)*smoothstep(low,low+.072f,p.y)*(1.f-smoothstep(high-.21f,high,p.y));
  return uint2(grid[9]+grid[slot],grid[slot+1]);
 }
 return uint2(0);
}
inline void fixtureLight(float3 p,float3 n,float3 eye,float ao,int m,
                         thread float3& ambient,thread float3& specular,device const uint* grid){
 float edge=0;
 uint2 span=localLamps(p,edge,grid);
 if(!span.y)return;
 bool metal=m==17||m==19;
 float glossy=metal?.39f:m==128?.348f:m==76?.034f:m==80||m==95||m==96?.09f:.013f;
 float exponent=metal?41.f:m==128?59.f:m==76?15.f:21.f;
 if(m==142){glossy=.284f;exponent=51.f;}
 if(m==139){glossy=.229f;exponent=37.f;}
 if(m==141){glossy=.121f;exponent=21.f;}
 if(m==174||m==175){
  glossy=m==174?.378f:.232f;
  exponent=m==174?51.f:34.f;
 }
 if(m>=130&&m<=138){
  glossy=m==130?.349f:m==132?.568f:m==134?.281f:m==133?.139f:m==135?.253f:.038f;
  exponent=m==130?29.f:m==132?62.f:m==134?104.f:26.f;
 }
 float3 fill=0,shine=0;
 for(uint i=span.x;i<uint(span.x)+span.y;i++){
  device const uint* lamp=grid+grid[10]+grid[i]*8;
  float4 point=as_type<float4>(uint4(lamp[0],lamp[1],lamp[2],lamp[3]));
  float3 d=point.xyz-p;
  float r2=dot(d,d),f=max(0.f,1.f-r2*point.w);
  if(f<=0.f)continue;
  float3 l=d*rsqrt(max(r2,.0001f));
  float facing=saturate(dot(l,n));
  float falloff=f*f*(2.86f/(1.f+.924f*r2));
  // Opal shades emit in all directions. A recessed lamp has a broad
  // downward lobe with only a low diffuse return onto the ceiling.
  float down=as_type<float>(lamp[7]);
  falloff*=mix(1.f,.224f+1.04f*smoothstep(-.231f,.753f,l.y),down);
  float3 energy=as_type<float3>(uint3(lamp[4],lamp[5],lamp[6]))*falloff;
  fill+=energy*(.17f+.96f*facing);
  float3 h=eye+l;
  float nh=saturate(dot(n,h)*rsqrt(max(dot(h,h),.0001f)));
  shine+=energy*facing*pow(nh,exponent);
 }
 ambient+=edge*ao*fill;
 specular+=edge*glossy*ao*shine;
}

// Project a rectangular opening onto a diffuse surface, and convolve
// the reflection with a soft edge that widens with travel distance.
// In this frame the opening is parallel to xy, in front of the point.
inline float2 windowEnergy(float3 d,float3 n,float3 ray,float2 size,float width){
 float r2=max(.04f,dot(d,d));
 float a=4.f*size.x*size.y;
 float fill=a/(a+3.141593f*r2)*saturate(d.z*rsqrt(r2));
 float diffuse=fill*(.11f+.89f*saturate(dot(d,n)*rsqrt(r2)));
 float z=max(.01f,ray.z);
 float2 edge=abs(ray.xy*d.z-d.xy*z)-size*z;
 float w=.048f+width*length(d);
 float sheen=(1.f-smoothstep(-w,w,max(edge.x,edge.y)))*smoothstep(.015f,.171f,ray.z);
 return float2(diffuse,sheen);
}

// Opal diffusers transmit skylight plus sunlight on the horizontal
// collector. The same incident radiance reaches the camera, a mirror
// ray or a diffuse ray. Electric lights keep their own dimmer.
inline float3 roofRadiance(constant Frame& f){
 float3 light=f.sky.rgb*2.13f+f.day.rgb*(.361f+1.046f*saturate(f.sun.y));
 return light*(1.f-.544f*f.mood.x);
}

// The lobby lies eight metres below the roof of the Cardinal. Diffuse
// sunlight on the milk glass and its broad highlight on the tile are
// integrated over the same 4.358 by 5.68 m rectangle. The room lights
// stay warm as skylight falls away at dusk.
inline void cardinalLight(float3 p,float3 n,float3 eye,float ao,int m,constant Frame& f,
                          thread float3& ambient,thread float3& shine){
 float3 offset=float3(59.89f,4.995f,114.812f)-p;
 if(abs(offset.x)>6.961f||offset.z< -6.957f||offset.z>7.548f||abs(offset.y-2.494f)>2.47f)return;
 float edge=smoothstep(0.f,.49f,min(6.957f-abs(offset.x),min(7.542f-offset.z,offset.z+6.952f)));
 float3 ray=reflect(-eye,n);
 bool lid=m==166;
 float2 incoming=windowEnergy(offset.xzy,n.xzy,ray.xzy,float2(2.179f,2.84f),lid?.156f:.226f);
 float3 day=roofRadiance(f)*edge*ao;
 ambient+=day*(1.32f*incoming.x);
 shine+=day*incoming.y*(lid?.134f:m==17||m==19?.152f:.007f);
}

// Central ridge at the Stanford Bookstore. The horizontal daylight
// opening is long compared with its height above a shirt rack. Integrate
// several strips of it separately, clipping the path to each through
// the rectangular hole in the mezzanine. A chair under the gallery sees
// less sky than one next to a rail. The arcade admits warmer light below.
inline void bookstoreDay(float3 p,float3 n,float3 eye,float ao,int m,constant Frame& f,
                         thread float3& ambient,thread float3& shine){
 float3 a=p-float3(-2066.196f,11.23f,933.353f);
 float2 u=float2(-.91745533f,.39783881f),v=float2(-u.y,u.x);
 float3 b=float3(dot(a.xz,u),a.y,dot(a.xz,v));
 if(abs(b.x)>22.97f||b.z>.017f||b.z< -27.63f||b.y< -.036f||b.y>8.24f)return;
 n=float3(dot(n.xz,u),n.y,dot(n.xz,v));
 eye=float3(dot(eye.xz,u),eye.y,dot(eye.xz,v));
 float3 ray=reflect(-eye,n);
 bool oak=m==80||m==144;
 float gloss=m==17||m==19||m==128?.139f:oak?.057f:.004f;
 float width=oak?.178f:.101f;
 float2 roof=0;
 float h=8.203f-b.y;
 float t=saturate((3.511f-b.y)/max(h,.02f));
 float2 center=float2(b.x,b.z+13.8f);
 for(int i=-2;i<=2;i++){
  float2 d=float2(5.81f*float(i),.292f)-center;
  float2 outside=abs(center+t*d)-float2(12.393f,4.991f);
  float gate=1.f-smoothstep(-1.51f,.405f,max(outside.x,outside.y));
  float access=mix(gate,1.f,smoothstep(3.24f,3.61f,b.y));
  // The pitched ceiling over the outer rooms hides the ridge.
  access*=1.f-smoothstep(5.73f,6.26f,b.y)*smoothstep(3.68f,5.14f,abs(center.y));
  roof+=access*windowEnergy(float3(d,h),n.xzy,ray.xzy,float2(2.836f,2.548f),width);
 }
 float2 door=0;
 if(b.z> -12.7f&&b.y<3.21f){
  float dx=clamp(round(b.x/4.4f),-3.f,3.f)*4.4f;
  for(int i=-1;i<=1;i++){
   float x=dx+float(i)*4.4f;
   if(abs(x)<15.f)door+=windowEnergy(float3(x-b.x,1.288f-b.y,-b.z),n,ray,float2(1.979f,1.187f),width);
  }
  door*=1.f-smoothstep(2.86f,3.177f,b.y);
 }
 float edge=max(abs(b.x)-22.45f,max(b.z+.5f,-27.12f-b.z));
 float inside=ao*(1.f-smoothstep(0.f,.521f,edge));
 float3 sky=roofRadiance(f)*inside;
 float3 street=(f.horizon.rgb*.547f+f.sky.rgb*.271f)*inside;
 ambient+=sky*(1.246f*roof.x)+street*door.x;
 shine+=gloss*(sky*roof.y+street*door.y*.691f);
}

// Project the window or the roof opening through the first plaster
// arch in its direction. Near the crown the reveal hides a portion of
// the sky. The half-depth of the opening softens the cut on the wall.
inline float archLight(float3 p,float z,float y,float rib,float radius){
 float t=(rib-p.z)/((z-p.z)+copysign(.0001f,z-p.z));
 float x=p.x*(1.f-saturate(t));
 float soffit=5.399f-x*x*(.0538f+.00268f*x*x);
 float width=.058f+radius*saturate(t);
 float hit=smoothstep(.001f,.034f,t)*(1.f-smoothstep(.949f,1.f,t));
 return 1.f-hit*.914f*smoothstep(-width,width,mix(p.y,y,saturate(t))-soffit);
}

// University Avenue enters through the low folding doors and the five
// steel casements. The three skylights read separately on the oak floor,
// even when the lamp grid and low resolution bounce share a cell.
inline void unionWindows(float3 p,float3 n,float3 eye,float ao,int m,constant Frame& f,
                         thread float3& ambient,thread float3& shine){
 float3 room=float3(p.x-134.93f,p.y,-11.43f-p.z);
 if(abs(room.x)>3.58f||room.z<.33f||room.z>20.535f||room.y<.14f||room.y>5.95f)return;
 float fade=smoothstep(.33f,1.09f,room.z)*(1.f-smoothstep(19.975f,20.535f,room.z));
 float3 ray=reflect(-eye,n);
 bool hardware=m==17||m==19||m==128;
 bool wood=m==80||m==12||m==139;
 float spread=hardware?.043f:m==79?.086f:wood?.063f:.156f;
 float response=hardware?.232f:wood?.103f:m==79?.121f:m==76?.011f:.004f;
 float grazing=pow(1-saturate(dot(eye,n)),4.f);
 // These are the spring lines of the plaster ribs in unionTables.js.
 float2 bay=room.z<4.595f?float2(.0f,4.595f):
            room.z<8.867f?float2(4.595f,8.867f):
            room.z<13.133f?float2(8.867f,13.133f):
            room.z<17.404f?float2(13.133f,17.404f):float2(17.404f,24.f);
 float a=bay.x,b=bay.y;
 float bayDistance=min(abs(a-room.z),abs(b-room.z));
 float cornice=1.f-smoothstep(.15f,1.135f,bayDistance);
 float pier=smoothstep(2.603f,3.521f,abs(room.x));
 float under=smoothstep(3.045f,5.253f,room.y);
 float2 doors=windowEnergy(float3(-room.x,1.67f-room.y,room.z-.24f),n,ray,float2(3.051f,1.428f),spread);
 float2 upper=windowEnergy(float3(-room.x,4.68f-room.y,room.z-.16f),n,ray,float2(2.918f,.91f),spread);
 upper*=archLight(room,.16f,4.68f,a,.91f);
 // Inside edges from wells271, in the same frame as the fixtures.
 float2 top=0;
 for(int i=0;i<3;i++){
  float z=i==0?7.887f:i==1?10.333f:18.555f;
  float x=i==0?-.091f:-.145f;
  float2 opening=i==0?float2(2.134f,.986f):float2(1.913f,.884f);
  float gate=archLight(room,z,5.947f,z>room.z?b:a,opening.y);
  top+=windowEnergy(float3(x-room.x,room.z-z,5.947f-room.y),n.xzy,ray.xzy,opening,spread)*gate;
 }
 // Cool direct skylight, warmer reflected light from the sidewalk
 // and the oak floor. The waxed boards spread each window at grazing angles.
 float3 sky=f.sky.rgb*1.491f+f.day.rgb*.132f;
 float3 street=f.horizon.rgb*.534f+f.sky.rgb*.173f;
 float3 paneLight=roofRadiance(f);
 float3 diffuse=street*doors.x*1.089f+sky*upper.x*1.88f+paneLight*top.x*.833f;
 float3 spec=street*doors.y*.477f+sky*upper.y*.986f+paneLight*top.y*.33f;
 float deck=m==80?smoothstep(.93f,1.f,n.y)*(1.f-smoothstep(.169f,.21f,p.y)):0.f;
 float pane=ray.x*(room.z-.163f)/max(.041f,ray.z)+room.x;
 float mullion=abs(pane-clamp(round(pane/1.274f),-2.f,2.f)*1.274f);
 float gloss=.21f+.79f*(1.f-smoothstep(.293f,.678f,mullion));
 spec+=sky*deck*(upper.y*1.55f*gloss+doors.y*.316f+top.y*.31f);
 float daylight=1.f-.348f*f.mood.x;
 float cove=under*(.49f+.51f*pier);
 float shade=1.f-cornice*(.248f*pier+.395f*cove);
 float plaster=m==1||m==143?1.f:0.f;
 float back=smoothstep(12.966f,19.269f,room.z);
 float3 bounce=float3(.779f,.769f,.756f)*(1.f-.223f*cove);
 bounce*=1.f-plaster*(.105f+.277f*back);
 bounce=mix(bounce,float3(.532f,.588f,.671f),deck);
 float3 indirect=mix(float3(1),bounce,daylight)*shade;
 float3 spill=float3(1.f,.995f,.989f)*(.804f-.21f*plaster+deck*.575f);
 // Wide reflected component reaches the back and the ceiling
 // beside each well, and fades to blue with the sky.
 float scatter=.058f+.056f*under-.017f*back;
 float reveal=plaster*(1.f-.71f*cornice)*smoothstep(3.11f,4.6f,room.y);
 scatter+=reveal*(.066f+.068f*back);
 // Light under the upper windows and on the board-formed wall as
 // the sun clears the roof. Keep warm pools around the sconces.
 scatter+=.057f*plaster*pier*smoothstep(1.52f,3.28f,room.y);
 // At the polished hardwood the clear coat resolves the reflected
 // street separately. Let some cool light through along the glass.
 float3 undercoat=ambient*indirect+(diffuse+paneLight*scatter)*ao*spill*shade;
 ambient=mix(ambient,undercoat,fade);
 shine+=spec*(fade*response*(.52f+1.22f*grazing)*ao);
}


// Meter a street view for the interior as the camera walks inside.
// Work on scene luminance before exposure and bloom. Test the aperture
// in world space so the effect stops at the window jambs, people and
// furniture. At dusk the room is brighter than the street.
inline float3 throughUniversity(float3 rgb,float3 dir,float depth,constant Frame& f){
 float3 from=f.eyeTime.xyz-float3(134.93f,0,-11.43f);
 if(dir.z<.01f||abs(from.x)>3.57f||from.z>-.58f||from.z< -19.5f||from.y>5.9f)return rgb;
 float exposure=smoothstep(.68f,4.8f,-from.z)*(1-smoothstep(3.31f,3.56f,abs(from.x)));
 float t=(-.31f-from.z)/dir.z;
 if(depth<t||t<=0.f)return rgb;
 float2 at=from.xy+dir.xy*t;
 if(abs(at.x)>3.22f||at.y>5.7f||at.y<.12f)return rgb;
 float day=exposure*(1.f-f.mood.x)*smoothstep(.31f,2.418f,depth-t);
 float high=smoothstep(3.4f,4.247f,at.y);
 float3 light=f.sky.rgb*float3(.823f,1.06f,1.323f)*(.519f+high*.741f)+.196f*f.horizon.rgb;
 float scatter=smoothstep(1.279f,11.25f,depth-t);
 return rgb*(1.f+day*(2.27f+high*3.28f))+light*day*scatter*(.238f+.752f*high);
}


// The open side of Building 4 faces the oaks. Measure from the outside
// corner, x into the restaurant, z away from the low bank of windows.
// Keep this in the same frame as wildPlan and the Village storefronts.
inline float3 wildAxes(float3 v){
 float2 u=turn(v.xz,float2(.83315947f,.55303282f));
 return float3(u.x,v.y,-u.y);
}
inline float3 wildLocal(float3 p){
 return wildAxes(p-float3(-349.334425f,.29f,729.100974f));
}
inline bool inWildseed(float3 p){
 return all(abs(p-float3(9.22f,2.02f,8.12f))<float3(9.16f,2.04f,8.01f));
}
// Integrate each run of glazing separately. The header over the planter
// cuts off most of the borrowed light on the kitchen side.
inline void wildWindows(float3 p,float3 n,float3 eye,float ao,int m,constant Frame& f,
                        thread float3& ambient,thread float3& shine){
 if(abs(p.x+337.f)>13.f||abs(p.z-728.f)>13.f||p.y>4.35f)return;
 float3 q=wildLocal(p);
 if(!inWildseed(q))return;
 float edge=smoothstep(.067f,.31f,min(q.x,q.z))*(1.f-smoothstep(18.13f,18.39f,q.x));
 float room=1.f-smoothstep(5.14f,5.94f,q.z);
 float3 r=wildAxes(reflect(-eye,n)),a=wildAxes(n);
 bool cut=m==17||m==19||m==128||m==142;
 bool polished=m==139||m==80||m==141;
 float width=cut?.035f:polished?.062f:.171f;
 float reflectance=cut?.282f:polished?.144f:m==76?.016f:.007f;
 float rim=pow(1.f-saturate(dot(n,eye)),4.f);
 float2 terrace=0;
 for(int i=0;i<5;i++){
  float x=i?4.135f+4.054f*(i-1):1.05f;
  terrace+=windowEnergy(float3(x-q.x,1.452f-q.y,q.z-.102f),a*float3(1,1,-1),
           r*float3(1,1,-1),float2(i?1.846f:.886f,.649f),width);
 }
 float2 entrance=windowEnergy(float3(2.82f-q.z,1.241f-q.y,q.x-.125f),a.zyx*float3(1,1,-1),
                  r.zyx*float3(1,1,-1),float2(1.91f,1.132f),width);
 float2 arcade=windowEnergy(float3(10.462f-q.z,1.473f-q.y,q.x-.092f),a.zyx*float3(1,1,-1),
                r.zyx*float3(1,1,-1),float2(5.102f,.69f),width);
 float2 key=(terrace+entrance*.82f)*(.125f+.875f*room)+arcade*(.81f-.714f*room);
 float3 cool=f.sky.rgb*1.698f+f.horizon.rgb*float3(.315f,.451f,.639f);
 float3 light=cool+f.day.rgb*.213f;
 // Preserve the glaze on the plates and the pale maple at the sill.
 float top=smoothstep(.49f,.96f,n.y);
 float3 fill=light*key.x*(1.62f-.555f*top);
 // A second, broad bounce off the white painted rafters. Include a
 // little of the canopy colour at the window seats.
 float canopy=room*(1.f-smoothstep(.24f,2.79f,q.z));
 float reflected=(.062f+.193f*room+.119f*canopy)*(.62f+.38f*saturate(a.y));
 fill+=reflected*(cool+f.day.rgb*float3(.119f,.14f,.098f));
 float3 spec=light*key.y*reflectance*(.424f+1.819f*rim);
 if(q.y<.022f)spec*=.57f;
 ambient+=fill*ao*edge;
 shine+=spec*edge*ao;
}

// Return the first opening crossed by a ray. The sill, header and doorway
// heights differ between the arcade and terrace. Stay clear of the jambs.
inline float2 wildAperture(float3 q,float3 d){
 float t=(q.z-.097f)/max(.0001f,-d.z);
 float u=(q.x-.097f)/max(.0001f,-d.x);
 bool longSide=t<u;
 float v=min(t,u);
 float s=longSide?q.x+v*d.x:q.z+v*d.z;
 float y=q.y+v*d.y;
 if(s<.13f||s>(longSide?18.237f:15.337f)||v<=0.f||v>41.f)return float2(0);
 bool entry=!longSide&&abs(s-2.82f)<.956f;
 if(y<(entry?.054f:.742f)||y>(longSide?2.18f:entry?2.421f:2.253f))return float2(0);
 float b=longSide?abs(s-2.108f-4.054f*round((s-2.108f)/4.054f)):
                  min(abs(s-7.729f),abs(s-12.116f));
 float beam=smoothstep(.09f,.174f,b);
 return float2(v,beam);
}
inline float3 wildView(float3 rgb,float3 from,float3 dir,float depth,constant Frame& f){
 if(abs(from.x+337.f)>13.f||abs(from.z-728.f)>13.f||from.y>4.35f)return rgb;
 float3 q=wildLocal(from);
 if(!inWildseed(q))return rgb;
 float2 gap=wildAperture(q,wildAxes(dir));
 if(gap.x<=0.f||gap.x>=depth)return rgb;
 float day=(1.f-f.mood.x)*smoothstep(.15f,2.37f,min(q.x,q.z));
 float fade=gap.y*day*smoothstep(.188f,1.68f,depth-gap.x);
 float3 light=f.sky.rgb*float3(.751f,1.037f,1.397f)+.289f*f.horizon.rgb;
 return rgb*(1.f+fade*1.47f)+light*fade*.321f*smoothstep(.68f,8.67f,depth-gap.x);
}

// Small lights seen through a curved patch cover only a fraction of a
// pixel. Integrate a core and a wider lobe over that patch. Broad glass
// panels continue to use the resolved reflection of the actual fixture.
inline float3 lampGlint(float3 p,float3 ray,float distance,device const uint* grid){
 float edge=0;
 uint2 span=localLamps(p,edge,grid);
 float3 sum=0;
 for(uint i=span.x;i<span.x+span.y;i++){
  device const uint* lamp=grid+grid[10]+grid[i]*8;
  float4 point=as_type<float4>(uint4(lamp[0],lamp[1],lamp[2],lamp[3]));
  float3 d=point.xyz-p;
  float r2=dot(d,d),along=dot(d,ray);
  if(r2*point.w>1.f||along<=0.f)continue;
  float blur=.0036f+min(.007f,.00019f*distance*distance);
  float err=max(0.f,r2-along*along)/(.0054f+blur*r2);
  float flare=5.6f/((1.f+err)*(1.f+err))+.48f/(1.f+.326f*err);
  sum+=as_type<float3>(uint3(lamp[4],lamp[5],lamp[6]))*flare*(1.f-r2*point.w);
 }
 return sum*edge;
}

// One-sided diffuse light from lit rooms and open doors. Sum solid angle
// and cosine terms at the receiving surface, so the same pool reaches a
// moving coat, a paving slab or the underside of an awning. A broader
// penumbra at a distance keeps the light soft across the sidewalk.
inline float3 frontLight(float3 p,float3 n,float dist,float warmth,device const uint* grid){
 if(warmth<.239f||dist>68.f||p.y<-.38f||p.y>12.f)return 0;
 uint2 q=uint2(int2(floor(p.xz*.25f))-int2(int(grid[2]),int(grid[3])));
 if(q.x>=grid[4]||q.y>=grid[5])return 0;
 uint at=12+2*(q.x+q.y*grid[4]);
 uint start=grid[6]+grid[at],end=start+grid[at+1];
 float sum=0;
 for(uint i=start;i<end;i++){
  device const uint* lamp=grid+grid[7]+8*grid[i];
  float3 d=as_type<float3>(uint3(lamp[0],lamp[1],lamp[2]))-p;
  float2 axis=as_type<float2>(uint2(lamp[3],lamp[4]));
  float power=as_type<float>(lamp[7]);
  float reach=2.625f+min(1.f,power)*1.933f;
  float z=-dot(d.xz,axis);
  if(z<=0.f||z>=reach)continue;
  float2 size=as_type<float2>(uint2(lamp[5],lamp[6]));
  float x=d.x*axis.y-d.z*axis.x;
  float2 off=abs(float2(x,d.y))-size;
  float spread=.287f+z*.437f;
  if(off.x>spread||off.y>reach*.612f)continue;
  float edge=(1.f-smoothstep(-.245f*spread,spread,off.x))*
             (1.f-smoothstep(.337f,reach*.612f,off.y));
  float range=(1.f-smoothstep(reach*.426f,reach,z))*smoothstep(.006f,.206f,z);
  // A wide shop window spans several receivers. Integrate with a
  // representative point near each one, limiting effective breadth.
  float a=min(size.x,1.19f+z*.425f);
  d.xz-=float2(axis.y,-axis.x)*clamp(x,a-size.x,size.x-a);
  float r2=max(.183f,length_squared(d)),inv=rsqrt(r2);
  float area=4.f*a*size.y;
  float fraction=area/(area+2.49f*r2);
  float facing=.118f+.882f*saturate(dot(n,d)*inv);
  sum+=power*edge*range*facing*fraction*(.416f+.584f*z*inv);
 }
 float dimmer=smoothstep(.214f,.954f,warmth)*(1.f-smoothstep(44.f,68.f,dist));
 dimmer*=smoothstep(-.38f,.061f,p.y)*(1.f-smoothstep(10.f,12.f,p.y));
 return float3(1.34f,.684f,.296f)*dimmer*sum/(.65f+.47f*sum);
}
