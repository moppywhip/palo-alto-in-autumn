using CampusImages = array<texture2d_array<half>,groveBanks+campusBanks>;
// The first six slots are the grove banks. The four campus texture
// arrays follow them in ascending resolution. Preserve the survey UVs
// for massing, painted tile and ground cover even in a second bounce.
inline half4 surveyTexel(device const Vertex* a,float2 uv,float lod,CampusImages survey){
 uint bank=uchar(a->info.w)-surveyPaint;
 uint id=uint(a[0].color.a)+(uint(a[1].color.a)&7u)*256u;
 return survey[groveBanks+bank].sample(tile,uv,id,level(lod+float(bank)-1.f));
}
inline float3 surveyColor(device const Vertex* a,float3 weights,float2 uv,float lod,CampusImages survey){
 float3 tint=weights.x*float3(a[0].color.rgb)+weights.y*float3(a[1].color.rgb)+weights.z*float3(a[2].color.rgb);
 return unpremul(surveyTexel(a,uv,lod,survey))*(tint/255.f);
}
inline float3 reflectedGrove(int m,device const Vertex* a,float3 weight,float2 uv,float3 p,float lod,
                             CampusImages survey){
 int kind=a->color.b&15;
 float3 ink=float3(survey[m&7].sample(tile,uv,a->color.a,level(lod)).rgb);
 float tone=dot(weight,float3(a[0].color.r,a[1].color.r,a[2].color.r))/255.f;
 if(m<reflectedLeaf&&kind==hedgeKind)return .82f*hedgeDye(ink,float3(tone),false);
 if(m<reflectedLeaf&&kind>=5)return .82f*palmStem(kind,ink,tone);
 if(m<reflectedLeaf)return ink*tone*(kind==1?.46f:.82f);
 return .82f*plantDye(kind,float(a->color.g)/255.f,ink,float3(tone),p);
}

inline bool surveyCutout(device const Vertex* a,int m,float2 uv,float2 bary,constant Frame& f,CampusImages survey){
 if(m<reflectedBark)return surveyTexel(a,uv,1.8f,survey).a>=half(a[1].color.a>>3)/31.h;
 // Retire small bushes before the acceleration structure drops them.
 // This screen-independent pattern stays fixed when the camera turns.
 if(a->color.b&shrubFlag){
  float3 point=float3(a[0].p)*(1.f-bary.x-bary.y)+float3(a[1].p)*bary.x+float3(a[2].p)*bary.y;
  float d=distance(point,f.eyeTime.xyz);
  if(d>=35.f||(d>24.f&&hash(floor(point.xz*20.f))<smoothstep(24.f,35.f,d)))return false;
 }
 return m<reflectedLeaf||survey[m&7].sample(tile,uv,a->color.a,level(1.6f)).a>.326h;
}
