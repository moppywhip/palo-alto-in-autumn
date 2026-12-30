// Four views per campus species. The textures store material color and
// camera-space normals separately, so the sun still moves across the crowns.
struct Portrait {
 float4 position [[position]];
 float3 local;
 half3 color;
 half3 normal;
 float2 uv;
 int slot [[flat]];
};
struct Pigment {
 half4 color [[color(0)]];
 half4 normal [[color(1)]];
};
vertex Portrait portraitVertex(device const Vertex* data [[buffer(0)]],constant float4& study [[buffer(1)]],uint id [[vertex_id]]){
 Vertex a=data[id];
 float2 side=study.zw,front=float2(-side.y,side.x);
 float3 p=a.p,n=float3(a.info.xyz)/126.f;
 Portrait o;
 o.position=float4(dot(p.xz,side)/(1.04f*study.x),(p.y/study.y-.5f)/.52f,
                   .5f+.478f*dot(p.xz,front)/study.x,1);
 o.local=p;o.uv=a.uv;
 o.color=half3(a.color.rgb)/255.h;
 o.normal=half3(dot(n.xz,side),n.y,dot(n.xz,front));
 o.slot=int(uchar(a.info.w))*256+int(a.color.a);
 return o;
}
fragment Pigment portraitFinish(Portrait i [[stage_in]],constant float& turn [[buffer(1)]],PLANT_TEXTURES){
 half4 texel=groveMap(i.slot,i.uv,-.3f,small,regular,large,strip,fan,tall);
 bool leaf=(i.slot&2048)!=0;
 if(leaf&&texel.a<.315h)discard_fragment();
 float3 ink=float3(texel.rgb),color=float3(i.color);
 float3 dye=leaf?plantDye(i.slot>>12,turn,ink,color,i.local):color*ink;
 if(!leaf&&(i.slot>>12)>=5)dye=palmStem(i.slot>>12,ink,color.r);
 float3 n=normalize(float3(i.normal)+float3(0,.0001f,0));
 if(n.z<0.f)n=-n;
 Pigment o;
 o.color=half4(half3(dye*.82f),1);
 o.normal=half4(half3(n*.5f+.5f),leaf?1.h:0.h);
 return o;
}

struct FarTree {float4 center,dimensions;};
struct TreeView {
 float4 position [[position]];
 float2 uv;
 float2 direction [[flat]];
 half intensity [[flat]];
 half fade [[flat]];
 int layer [[flat]];
};
vertex TreeView treeLine(device const FarTree* data [[buffer(0)]],constant Frame& f [[buffer(1)]],
 uint vi [[vertex_id]],uint t [[instance_id]]){
 FarTree tree=data[t];
 float3 delta=tree.center.xyz-f.eyeTime.xyz;
 float distance=length(delta);
 float limit=groveLimit(groveScale(int(f.film.w)),tree.dimensions.y);
 float v=1.f-smoothstep(.78f*limit,limit,distance);
 TreeView o;
 // A gap at the handoff reads as a popping tree. Quantize the cutoff
 // exactly as in Grove::paint and keep the opposite half of that mask.
 o.fade=half(round(v*2047.f)/2047.f);
 o.direction=-delta.xz/max(.001f,length(delta.xz));
 float2 side=float2(o.direction.y,-o.direction.x);
 float2 corner=float2(vi&1,vi>>1);
 o.uv=float2(corner.x,1.f-corner.y);corner=corner*2.f-1.f;
 delta.xz+=side*(corner.x*tree.dimensions.x);
 delta.y+=corner.y*tree.center.w;
 o.position=v>=1.f?float4(0,0,-1,1):projectEye(delta,f);
 o.layer=int(tree.dimensions.w);
 o.intensity=half(tree.dimensions.z);
 return o;
}
fragment GPixel treeLineFinish(TreeView i [[stage_in]],constant Frame& f [[buffer(1)]],
 texture2d_array<half> crowns [[texture(9)]],texture2d_array<half> normals [[texture(10)]]){
 half4 color=crowns.sample(card,i.uv,i.layer),normal=normals.sample(card,i.uv,i.layer);
 if(color.a<.269h)discard_fragment();
 if(i.fade>0.h&&dither(i.position.xy+f.shake.z*8.97f)<float(i.fade))discard_fragment();
 half4 shape=normal/color.a;
 float3 local=float3(shape.xyz)*2.f-1.f;
 float2 n=local.x*float2(i.direction.y,-i.direction.x)+local.z*i.direction;
 GPixel o;
 o.dye=half4(color.rgb*(i.intensity/color.a),.849h);
 o.shape=half4(half3(normalize(float3(n.x,local.y+.0001f,n.y))),shape.w>.5h?25.34h:10.45h);
 o.motion=half2(0);
 return o;
}
