// Layer pairs in the terrain array. Color & opacity are premultiplied.
// The second layer stores the two normal components and a transmission mask.
inline bool blade(int m){return m>=99&&m<=124;}
// Layers 48…99 hold 26 pairs of scans. 100…147 hold 24 species
// studies. Each pair is one integer material slot, with an extra bank
// encoded by a constant even offset on U for the new botanical maps.
inline int bladeOffset(int m,float2 st){
 return m==99?clamp(int(floor(.5f*st.x+.18f)),0,24):0;
}
inline int bladeLayer(int m,int offset){
 return offset?98+offset*2:48+(m-99)*2;
}
inline float2 bladeUV(float2 st,int offset){
 return st-float2(float(offset*2),0);
}
constexpr sampler botanic(filter::linear,mip_filter::linear,address::clamp_to_edge,max_anisotropy(4));
inline float3 leafSkin(texture2d_array<half> maps,int layer,float2 st,float3 p,float3 eye,
 thread float3& n,float3 hue,float3 leafColor,thread float& scatter){
 float3 sample=float3(maps.sample(botanic,st,layer+1).rgb);
 float2 normal=sample.rg*2-1;
 float3 X=dfdx(p),Y=dfdy(p);
 float2 U=dfdx(st),V=dfdy(st);
 float det=U.x*V.y-U.y*V.x;
 float3 t=V.y*X-U.y*Y,b=V.x*X-U.x*Y;
 float3 tangent=t*rsqrt(max(dot(t,t),1.e-18f));
 float3 bitan=b*rsqrt(max(dot(b,b),1.e-18f));
 n=normalize(n+(normal.x*tangent+normal.y*bitan)*(.814f*sign(det)));
 if(dot(n,eye-p)<0)n=-n;
 float v=max(.02f,max(leafColor.r,max(leafColor.g,leafColor.b)));
 float strength=saturate((v-.39f)*1.94f);
 // Preserve weathered spots, translucent margins and paler midribs.
 float3 paper=leafColor/(v+.06f);
 // Keep brown mottling and fine veins even when a green scan is
 // instanced as a red leaf. Prevent abrupt neon green tips on sweetgum.
 float autumn=smoothstep(.02f,.36f,hue.r-hue.g);
 float green=smoothstep(-.02f,.132f,leafColor.g-leafColor.r);
 float replace=autumn*green;
 paper=mix(paper,hue,replace);
 leafColor=mix(leafColor,hue*(.46f+v*.922f),replace);
 float3 dry=mix(hue*(.34f+v*.96f),paper*v,.327f);
 float3 col=mix(dry,mix(leafColor,hue*(.37f+.86f*v),.43f),.64f*strength);
 scatter=clamp(sample.b*.637f+v*.28f,.112f,.934f);
 return col;
}
// Gusts travel through the branch. A smaller torsional flutter grows away
// from each attachment and does not affect the base of the petiole.
inline float3 canopyShift(float3 p,float2 uv,int m,float time,float wind){
 float s=dot(p,float3(.451,.57,.329));
 float flutter=sin(3.773f*p.x+2.72f*p.z+time*5.912f)*.0113f;
 float crest=sin(s+time*.927f)*.103f+sin(time*1.793f+s*2.167f)*.048f;
 float3 delta=float3(crest,.024f*cos(s*3.197f+2.83f*time),crest*.342f);
 if(blade(m)){
  float2 st=bladeUV(uv,bladeOffset(m,uv));
  float torsion=1.f+.423f*(st.x-.5f);
  delta+=float3(flutter,flutter*.781f,-flutter*.47f)*st.y*torsion;
 }
 return delta*clamp(p.y*.079f,.25f,1.f)*wind;
}


// The same world-space gust moves the end of a limb and all its
// daughter shoots. Suppress motion at the boles and the light cords.
inline float flexibility(float3 local){
 float radial=smoothstep(.436f,2.039f,length(local.xz));
 float height=smoothstep(4.63f,7.06f,local.y);
 return max(height,radial*smoothstep(.66f,2.449f,local.y));
}

// Needle maps share m28. The integer pair on u selects 16..24.
// Keep derivatives of UV continuous across each shoot.
inline bool isBough(int m,float2 uv){return (m==28||m==30)&&uv.x>1.5f;}
inline int crownLayer(int m,float2 uv){
 return isBough(m,uv)?(m==30?147:15)+int(floor(uv.x*.5f+.125f)):m;
}
inline float3 needleSkin(float3 tex,float3 col){
 return col*(float3(.996,1.037,.976)*(.26f+tex.r*1.044f));
}
inline float3 shootNormal(float3 n,float3 p,float2 uv,float3 tex,float3 camera){
 float3 X=dfdx(p),Y=dfdy(p);
 float2 U=dfdx(uv),V=dfdy(uv);
 float3 t=V.y*X-U.y*Y,b=V.x*X-U.x*Y;
 float3 n1=t*rsqrt(max(dot(t,t),1.e-18f));
 float3 n2=b*rsqrt(max(dot(b,b),1.e-18f));
 float2 offset=(tex.gb-.5f)*sign(U.x*V.y-U.y*V.x);
 float3 N=normalize(n+(n1*offset.x-n2*offset.y)*1.29f);
 if(dot(N,camera-p)<0)N=-N;
 return N;
}

// The negative band on V carries a one-based index within this block.
// Decode it before sampling the botanical color and thickness maps. The
// shadow and surface passes rotate the same folded mesh about its midrib.
inline float3 bladeRotation(float3 p,float4 q){
 return p+2.f*cross(q.xyz,cross(q.xyz,p)+q.w*p);
}
inline float3 sweepBlade(thread Vertex& a,thread float3& p,thread float3& n,
 device const Instance& ob,device const LeafPose* loose,device const uint* links){
 uint id=uint(.5f-.5f*a.uv.y);
 a.uv.y+=2.f*float(id);
 if(ob.last.x==0.f)return float3(0);
 uint at=links[uint(ob.last.x)+id-2u];
 if(at==0u)return float3(0);
 device const LeafPose& m=loose[at-1u];
 float3 rel=p-m.origin.xyz;
 p=m.center.xyz+bladeRotation(rel,m.rotation);
 n=bladeRotation(n,m.rotation);
 return p-(m.past.xyz+bladeRotation(rel,m.prior));
}
