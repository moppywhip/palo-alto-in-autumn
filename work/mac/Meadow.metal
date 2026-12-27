// Three tapering blades share a root in a square-metre tile. The integer
// hash is stable in world space. Never sample a jittered screen buffer
// when deciding where to grow; tufts survive a change of viewing angle.
struct LawnOut{
 float4 position [[position]];
 half3 normal;
 half4 dye;
 half2 motion;
};
inline uint lawnBits(uint x){
 x=(x^(x>>16))*0x7feb352du;
 x=(x^(x>>15))*0x846ca68bu;
 return x^(x>>16);
}
inline float2 seedPair(uint a){
 return float2(a&65535u,a>>16)*(1.f/65536);
}
vertex LawnOut grassVertex(uint id [[vertex_id]],uint tileIndex [[instance_id]],
 device const int4* sites [[buffer(0)]],constant Frame& f [[buffer(1)]],
 device const uchar* cover [[buffer(5)]],constant int& level [[buffer(6)]]){
 const int4 area=sites[tileIndex];
 const uint blade=level?id/3:id/9;
 const uint i=blade/3,j=blade%3;
 constexpr uint joint[9]={0,1,2,2,1,3,2,3,4};
 const uint k=level?(id%3==2?4:id%3):joint[id%9];
 uint seed=uint(area.x)*0xcc9e2d51u+uint(area.y)*0x873593bdu+i*0x1b873593u;
 uint hash=lawnBits(seed);
 float2 uv=seedPair(hash);
 int2 cell=area.zw+int2(uv*32);
 uint patch=uint(cover[cell.y*1024+cell.x]);
 float2 coord=float2(area.xy)+uv;
 float3 root=float3(coord.x,patch==2?.1277f:.1046f,coord.y);
 float l=distance(f.eyeTime.xyz,root);
 float fade=i>=354?1-smoothstep(i>900?1.34f:2.89f,i>900?3.87f:4.98f,l):i>=108?1-smoothstep(5.42f,8.276f,l):1-smoothstep(8.21f,12.54f,l);
 LawnOut o;
 if(patch==0||patch>3||fade<.016f){
  o.position=float4(0,0,-2,1);o.dye=0;o.normal=0;o.motion=0;return o;
 }
 float2 variation=seedPair(lawnBits(hash+1));
 uint h=lawnBits(seed+j*1597u+3239u);
 float2 tip=seedPair(h);
 float az=6.28318f*tip.x;
 float2 axis=float2(cos(az),sin(az));
 float2 across=float2(-axis.y,axis.x);
 float kink=variation.x-.5f;
 // A few longer blades in the rough grass. Paly's trimmed lawn is lower.
 float dry=smoothstep(.141f,.782f,noise(coord*.311f)*.47f+noise(coord*1.391f)*.53f);
 float tall=(.0161f+.0218f*variation.y+tip.y*.0131f)*(patch==3?.716f:1.f);
 tall*=fade*(.846f+.31f*dry);
 float projected=.5f+.5f*abs(dot(across,normalize(f.eyeTime.xz-coord+float2(.0001f))));
 float w=(.00083f+.001227f*tip.y)*min(2.42f,.9f+l*.261f)*fade/projected;
 float t=k==4u?1.f:k>=2?.481f:0.f;
 float lean=(.318f+variation.x*.916f)*tall;
 float gust=sin(dot(coord,float2(.43,1.371))+f.eyeTime.w*2.11f);
 float2 wind=(.22f*.63f*tall*f.mood.w)*float2(gust,.314f*gust);
 float2 flat=coord+axis*(.00884f+lean*t*(.169f+.831f*t))+t*wind;
 flat+=across*(.018f*kink*t+(k==4u?0.f:(k%2u==0u?-w:w)*(1.f-.57f*t)));
 float3 p=float3(flat.x,root.y+t*(1.331f-.331f*t)*tall,flat.y);
 o.position=projectEye(p-f.eyeTime.xyz,f);
 float2 tilt=axis*(-.337f+.521f*t)+.218f*across*(tip.x-.41f);
 float3 n=normalize(float3(tilt.x,.824f,tilt.y));
 float3 green=mix(float3(.329,.472,.163),float3(.539,.642,.292),variation.y);
 green=mix(green,float3(.734,.628,.369),dry*(.18f+.64f*tip.x));
 float bright=.961f+.164f*tip.y+.124f*t;
 if(patch==3)green*=float3(.91f,.996f,.978f);
 o.dye=half4(half3(green*bright*.82f),half(.748f+.117f*t));
 o.normal=half3(n);
 o.motion=half2(0);
 return o;
}
fragment GPixel grassShade(LawnOut i [[stage_in]]){
 GPixel q;q.dye=i.dye;q.shape=half4(normalize(i.normal),4.934h);q.motion=i.motion;return q;
}
