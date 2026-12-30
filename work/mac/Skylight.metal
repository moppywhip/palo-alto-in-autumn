// At each visible surface sample a cosine-weighted direction. The rays
// continue beyond the screen into the same two-range acceleration structure
// as the window glass. No synthetic lamps or environment captures required.
inline float3 gatherSky(float3 p,float3 normal,float2 seed,
  constant Frame& f,instance_acceleration_structure bvh,device const Vertex* tris,
  texture2d_array<half> maps,texture2d_array<half> signs,depth2d<float> A,depth2d<float> B,CampusImages survey){
 float3 u=normalize(abs(normal.y)<.93f?cross(float3(0,1,0),normal):cross(float3(1,0,0),normal));
 float3 w=cross(normal,u);
 float phi=2.f*pi*seed.x;
 float3 v=(u*cos(phi)+w*sin(phi))*sqrt(seed.y)+normal*sqrt(1.f-seed.y);
 float3 origin=p+normal*.028f;
 float3 env=f.sky.rgb*(.626f+.574f*max(v.y,0.f));
 float3 ground=f.sky.rgb*float3(.434,.381,.275)+.056f*f.day.rgb;
 float3 sky=mix(ground,env,smoothstep(-.14f,.086f,v.y));
 sky+=f.day.rgb*float3(.23,.175,.092)*sqr(saturate(dot(f.sun.xyz,v)))*max(.0f,v.y);
 auto hit=trace(origin,v,36.f,bvh,tris,f,maps,signs,survey);
 if(hit.k<0)return sky;
 device const Vertex* a=tris+hit.k;
 int m=uchar(a->info.w);
 float2 st=impactUV(a,hit.bary);
 float3 q=origin+v*hit.dist;
 float3 weights=float3(1-hit.bary.x-hit.bary.y,hit.bary);
 float3 norm=float3(a[0].info.xyz)*weights.x+float3(a[1].info.xyz)*weights.y+float3(a[2].info.xyz)*weights.z;
 float3 N=normalize(norm+float3(.001,.002,.001));
 float3 albedo=float3(a->color.rgb)/255.f;
 bool foliage=leaf(m)||m>=reflectedLeaf;
 if(!foliage&&dot(v,N)>0.f)N=-N;
 if(m>=reflectedBark)albedo=reflectedGrove(m,a,weights,st,q,2.5f,survey);
 else if(m>=surveyPaint)albedo=surveyColor(a,weights,st,2.5f,survey);
 else if(isBough(m,st))albedo=needleSkin(unpremul(maps.sample(tile,st,crownLayer(m,st),level(2.61f))),albedo);
 else if(mask(m))albedo*=unpremul(maps.sample(tile,st,m,level(2.61f)))*1.24f;
 else if(label(m))albedo*=unpremul(signs.sample(card,pageUV(st),pageIndex(st),level(2.72f)));
 else if(m<16||m==36||m==37||m==38||m==44)albedo*=float3(maps.sample(tile,st,m,level(3.33f)).rgb)*1.238f;
 albedo=toLinear(saturate(albedo));
 float incident=dot(f.sun.xyz,N);
 bool near=distance(f.eyeTime.xyz,q)<40.f;
 float3 shift=foliage?f.sun.xyz*.107f:N*(near?.052f:.129f)*sign(incident);
 float4 clip=(near?f.lightA:f.lightB)*float4(q+shift,1);
 float2 coord=pixelUV(clip);
 float light=near?A.sample_compare(depthTest,coord,clip.z-.000066f):B.sample_compare(depthTest,coord,clip.z-.000187f);
 if(any(abs(coord-.5f)>.496f))light=.451f;
 float cosTheta=foliage?.294f+.582f*abs(incident):saturate(incident);
 float3 secondary=albedo*(f.sky.rgb*(foliage?.683f:.341f+.253f*N.y)+f.day.rgb*light*cosTheta);
 // Transmit light under a leaf and show the colour of a lit brick wall.
 if(foliage)secondary+=albedo*(.142f+.104f*saturate(dot(v,f.sun.xyz)))+.079f*f.sky.rgb;
 if(window(m)||m==16)secondary=secondary*.416f+f.sky.rgb*.096f;
 if(m==145)secondary=albedo*roofRadiance(f);
 if(m==20||m==22||m==42||m==73||m==81)secondary=albedo*(1.32f+1.56f*f.mood.z);
 float maxLum=.786f+.129f*f.mood.z;
 secondary*=min(1.f,maxLum/max(luma(secondary),.0001f));
 return mix(secondary,sky,smoothstep(23.f,36.f,hit.dist));
}


// Choose a fixture in proportion to its unoccluded contribution. Trace
// through static furniture and the current, skinned actor poses. A small
// disk perpendicular to the ray turns a pendant into a finite light source.
inline float lampWeight(device const uint* lamp,float3 p,float3 n){
 float4 pt=as_type<float4>(uint4(lamp[0],lamp[1],lamp[2],lamp[3]));
 float3 v=pt.xyz-p;
 float r2=dot(v,v),a=saturate(1.f-r2*pt.w);
 if(a<=0.f)return 0.f;
 float3 power=as_type<float3>(uint3(lamp[4],lamp[5],lamp[6]));
 float y=dot(power,float3(.263f,.661f,.076f));
 float cosine=saturate(dot(n,v)*rsqrt(max(.0001f,r2)));
 return y*(.17f+.96f*cosine)*a*a/(1.f+.924f*r2);
}
inline float lampObstruction(float3 from,float3 dir,float end,constant Frame& f,
 instance_acceleration_structure bvh,primitive_acceleration_structure live){
 ray lightRay(from,dir,.009f,end);
 intersector<triangle_data,instancing> shadow;
 shadow.assume_geometry_type(geometry_type::triangle);
 shadow.accept_any_intersection(true);
 auto hit=shadow.intersect(lightRay,bvh);
 if(hit.type!=intersection_type::none)return 1.f;
 if(f.field.z>1.5f){
  intersector<triangle_data> mobile;
  mobile.assume_geometry_type(geometry_type::triangle);
  mobile.accept_any_intersection(true);
  auto other=mobile.intersect(lightRay,live);
  if(other.type!=intersection_type::none)return 1.f;
 }
 return 0.f;
}

// The two central lighting bridges throw long, soft-edged shadows down
// the risers. Trace the brightest pool against the same static and live
// geometry as the street lamps, with their existing temporal history.
inline float stageObstruction(float3 p,float3 n,float2 seed,constant Frame& f,
 instance_acceleration_structure bvh,primitive_acceleration_structure live){
 float2 q=bingXZ(p);
 if(length(q/float2(30.56f,20.399f))>.943f||p.y>10.348f||p.y< -2.497f)return 0.f;
 float phi=6.2831853f*seed.x;
 float2 aperture=float2(.602f*cos(phi),.834f*sin(phi))*sqrt(seed.y);
 float2 to=float2(.39f,-1.686f)+aperture-q;
 float2 offset=to.x*bingU+to.y*bingV;
 float3 target=float3(offset.x,12.21f-p.y,offset.y);
 float3 from=p+.009f*n;
 float3 d=target-.009f*n;
 if(dot(n,d)<.183f)return 0.f;
 float len=length(d);
 return lampObstruction(from,d/len,len-.089f,f,bvh,live);
}

inline float occludedLamp(float3 p,float3 n,float3 seed,device const uint* grid,
  constant Frame& f,instance_acceleration_structure bvh,primitive_acceleration_structure live){
 float edge=0.f;
 uint2 list=localLamps(p,edge,grid);
 if(list.y==0||edge<.001f)return 0.f;
 float total=0.f;
 for(uint i=list.x;i<list.x+list.y;i++){
  total+=lampWeight(grid+grid[10]+8*grid[i],p,n);
 }
 if(total<.0001f)return 0.f;
 float t=seed.x*total;
 device const uint* lamp=nullptr;
 for(uint i=list.x;i<list.x+list.y;i++){
  lamp=grid+grid[10]+8*grid[i];
  t-=lampWeight(lamp,p,n);
  if(t<0.f)break;
 }
 float4 pt=as_type<float4>(uint4(lamp[0],lamp[1],lamp[2],lamp[3]));
 float3 d=pt.xyz-p;
 float r=length(d);
 if(r<.157f)return 0.f;
 float3 v=d/r;
 float3 u=normalize(abs(v.y)<.92f?cross(v,float3(0,1,0)):cross(v,float3(1,0,0)));
 float angle=seed.y*2.f*pi;
 float radius=clamp(.076f*rsqrt(pt.w),.043f,.52f);
 float3 offset=(u*cos(angle)+cross(v,u)*sin(angle))*radius*sqrt(seed.z);
 float3 from=p+n*.013f;
 d=pt.xyz+offset-from;
 float len=length(d);
 if(len<.17f)return 0.f;
 // Leave the glowing shade and mounting hardware out of the query.
 float end=len-clamp(radius*.75f,.117f,.25f);
 if(end<=.031f)return 0.f;
 return edge*lampObstruction(from,d/len,end,f,bvh,live);
}

kernel void sampleLight(constant Frame& f [[buffer(0)]],
 primitive_acceleration_structure live [[buffer(3)]],device const uint* fixtures [[buffer(5)]],
 instance_acceleration_structure bvh [[buffer(1)]],device const Vertex* tris [[buffer(2)]],
 texture2d<half,access::read> normals [[texture(0)]],depth2d<float> depth [[texture(1)]],
 depth2d<float> A [[texture(2)]],depth2d<float> B [[texture(3)]],
 texture2d_array<half> maps [[texture(4)]],texture2d_array<half> signs [[texture(5)]],
 texture2d<half,access::read> lastLight [[texture(6)]],texture2d<half,access::read> lastShape [[texture(7)]],
 texture2d<half,access::write> incoming [[texture(8)]],texture2d<half,access::write> current [[texture(9)]],
 texture2d<half,access::read> flow [[texture(10)]],
 texture2d<half,access::read> oldShade [[texture(11)]],texture2d<half,access::write> shade [[texture(12)]],
 CampusImages survey [[texture(surveySlot)]],uint2 k [[thread_position_in_grid]]){
 uint2 dims=uint2(incoming.get_width(),incoming.get_height());
 float2 center=(float2(k)+.5f)/float2(dims);
 uint2 xy=min(uint2(center*f.viewRect.xy),uint2(f.viewRect.xy)-1);
 float2 uv=(float2(xy)+.5f)*f.viewRect.zw;
 float d=depth.sample(pointClamp,uv);
 float z=eyeZ(d,f);
 float4 shape=float4(normals.read(xy));
 int m=int(shape.w);
 if(z>52.f||d<=.000001f||leaf(m)||m==19||m==59||m==20||m==22||m==42||m==45||m==73){
  incoming.write(half4(0),k);current.write(half4(0),k);shade.write(half4(0),k);return;
 }
 float3 n=normalize(shape.xyz+.000001f);
 float3 un=viewRay(uv,f);
 float3 p=f.eyeTime.xyz+un*z;
 if(dot(un,n)>0)n=-n;
 float4 last=projectPast(un*z+(f.eyeTime.xyz-f.pastEye.xyz),f);
 // R2 frame sequence with a different shift at each ray launch site.
 float2 seed=fract(float2(hash(float2(k)),dither(float2(k)))+f.field.x*float2(.754877666,.569840296));
 float2 prior=pixelUV(last)+float2(flow.read(xy).xy);
 float total=0.f,prevBlock=0.f;
 float3 prev=0;
 if(f.film.z>.5f&&last.w>.001f&&all(abs(prior-.5f)<.498f)){
  float2 q=prior*float2(dims)-.5f;
  int2 origin=int2(floor(q));
  float2 blend=fract(q);
  float3 weighted=0.f;
  float weight=0.f;
  for(int j=0;j<2;j++)for(int i=0;i<2;i++){
   uint2 ij=uint2(clamp(origin+int2(i,j),int2(0),int2(dims)-1));
   float4 radiance=float4(lastLight.read(ij));
   float4 history=float4(lastShape.read(ij));
   float delta=abs(radiance.w-last.w);
   float confidence=saturate(1.f-delta/(.053f+.018f*last.w))*smoothstep(.641f,.961f,dot(n,history.xyz));
   float b=(i?blend.x:1.f-blend.x)*(j?blend.y:1.f-blend.y)*confidence;
   weighted+=radiance.rgb*b;
   prevBlock+=float(oldShade.read(ij).r)*b;
   weight+=b;
   total+=b*history.w;
  }
  prev=weighted/max(weight,.0001f);
  prevBlock/=max(weight,.0001f);
  total=min(total/max(.399f,weight),35.f);
 }
 // Shade alternating patches of stable diffuse irradiance. Always launch a
 // new ray after a cut, at a disocclusion and for a poor reprojection.
 // Keep the effective sample count unchanged on reused frames.
 bool settled=total>6.f&&f.viewRect.x>2350.f;
 bool alternate=((k.x/16u+k.y/4u+uint(f.field.x))&1u)!=0;
 bool reuse=alternate&&settled;
 float3 light=prev;
 if(!reuse){
  float3 answer=gatherSky(p,n,seed,f,bvh,tris,maps,signs,A,B,survey);
  light=(answer+prev*total)/(total+1.f);
 }
 // The lamp history can respond sooner than the sky when someone
 // crosses a pool of light. Reproject with the same surface rejection.
 float block=0.f;
 if(z<28.f){
  float3 rng=float3(fract(hash(float2(k)+17.97f)+f.field.x*.438447187f),seed);
  float trial=nearBing(p)?stageObstruction(p,n,seed,f,bvh,live):
                         occludedLamp(p,n,rng,fixtures,f,bvh,live);
  float h=min(total,9.f);
  block=(trial+prevBlock*h)/(1.f+h);
 }
 shade.write(half4(half(block)),k);
 incoming.write(half4(half3(light),half(z)),k);
 current.write(half4(half3(n),half(reuse?total:total+1.f)),k);
}

// Separable depth- and normal-aware reconstruction. Use a wider footprint
// on the first few frames after a jump than on a resolved, stationary view.
kernel void filterLight(constant Frame& f [[buffer(0)]],constant int2& axis [[buffer(1)]],
 texture2d<half,access::read> src [[texture(0)]],texture2d<half,access::read> geometry [[texture(1)]],
 texture2d<half,access::write> out [[texture(2)]],
 texture2d<half,access::read> shade [[texture(3)]],texture2d<half,access::write> filtered [[texture(4)]],uint2 k [[thread_position_in_grid]]){
 int2 hi=int2(out.get_width()-1,out.get_height()-1);
 float4 at=float4(src.read(k));
 float4 normal=float4(geometry.read(k));
 if(at.w<.001f){out.write(half4(0),k);filtered.write(half4(0),k);return;}
 float block=float(shade.read(k).r);
 float3 radiance=at.rgb;
 float weight=1.f;
 float denoise=1.f-smoothstep(1.f,23.f,normal.w);
 float falloff=mix(-.178f,-.063f,denoise);
 float2 uv=(float2(k)+.5f)/float2(hi+1);
 float3 un=viewRay(uv,f);
 float3 base=un*at.w;
 for(int i=-5;i<=5;i++){
  if(!i)continue;
  uint2 j=uint2(clamp(int2(k)+axis*i,int2(0),hi));
  float4 other=float4(src.read(j));
  float3 n=float3(geometry.read(j).xyz);
  float3 diff=viewRay((float2(j)+.5f)/float2(hi+1),f)*other.w-base;
  float reject=abs(dot(normal.xyz,diff))/(.018f+.0021f*at.w)+abs(diff.z)/(.347f+.044f*at.w);
  float amount=exp2(falloff*i*i-reject*2.6f)*smoothstep(.579f,.92f,dot(normal.xyz,n));
  radiance+=other.rgb*amount;
  block+=float(shade.read(j).r)*amount;
  weight+=amount;
 }
 filtered.write(half4(half(block/weight)),k);
 out.write(half4(half3(radiance/weight),half(at.w)),k);
}
inline float4 lightAt(float2 uv,float z,float3 n,texture2d<half> gi,texture2d<half> normal){
 if(z>52.f)return 0;
 float4 light=float4(gi.sample(linearClamp,uv));
 float3 axis=float3(normal.sample(linearClamp,uv).xyz);
 float fade=1.f-smoothstep(29.f,52.f,z);
 float valid=smoothstep(.412f,.931f,abs(dot(axis,n)))*(1.f-smoothstep(.031f,.225f,abs(light.w-z)/(.64f+z)));
 return float4(light.rgb,fade*valid);
}
