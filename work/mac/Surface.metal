// PBR surface data from Poly Haven, CC0. The original scanned colours
// are normalized once per material so the parcel's timber, masonry and
// paint colours stay in control. Scale is in metres, including bark UVs.
struct Coating{float3 rgb;float3 slope;float rough;};
constant float3 dyeLevel[10]={
 float3(174,173,170),float3(91,90,85),float3(106,93,76),float3(151,132,90),
 float3(95,86,64),float3(87,72,60),float3(110,96,62),float3(66,48,33),
 float3(80,56,27),float3(120,110,91)};
inline Coating scanMaterial(texture2d_array<half> surfaces,texture2d_array<half> arm,int k,float2 uv){
 float3 c=float3(surfaces.sample(tile,uv,k*2).rgb);
 float3 slope=float3(surfaces.sample(tile,uv,k*2+1).xyz)*2.f-1.f;
 float2 reflectance=float2(arm.sample(tile,uv,k).rg);
 float base=mix(.611f,1.046f,sqrt(reflectance.x));
 return {clamp(c*255.f/dyeLevel[k],.21f,2.03f)*base,slope,reflectance.y};
}
// Exfoliating London plane bark. Develop plates on the original
// cylinder, rather than in screen space. The scan provides the narrow
// cracks and granular relief. The outer rind breaks into irregular,
// muted green and ochre scales, exposing the paler inner layers.
inline void sycamore(float2 uv,float y,float distance,thread Coating& coat){
 float2 grain=uv*float2(8.16f,5.75f);
 float2 flow=float2(noise(grain*.707f),noise(grain.yx*1.17f+31.f));
 grain+=flow*.582f+.143f*float2(noise(grain*3.61f+1.f),noise(grain.yx*3.91f));
 float wear=.557f*noise(grain)+.24f*noise(grain*2.61f)+.135f*noise(grain*5.43f)+.068f*noise(grain*12.21f);
 float pale=smoothstep(.85f,6.74f,y);
 wear+=.234f*pale-.092f+.065f*(coat.rgb.g-.931f);
 float aa=clamp(fwidth(wear)*.638f,.009f,.24f);
 float lower=smoothstep(.32f-aa,.32f+aa,wear);
 float olive=smoothstep(.452f-aa,.452f+aa,wear);
 float fawn=smoothstep(.562f-aa,.562f+aa,wear);
 float parchment=smoothstep(.652f-aa,.652f+aa,wear);
 float3 plate=mix(float3(.611,.624,.645),float3(.811,.814,.776),lower);
 plate=mix(plate,float3(.898,.992,.838),olive);
 plate=mix(plate,float3(1.153,1.103,.988),fawn);
 plate=mix(plate,float3(1.367,1.372,1.324),parchment);
 float rim=.012f/(.012f+aa)*max(olive*(1-olive),parchment*(1-parchment));
 float fade=1.f-smoothstep(14.f,42.f,distance);
 float3 grainColor=mix(coat.rgb,float3(1),.384f+.401f*parchment);
 coat.rgb=mix(coat.rgb,plate*grainColor*(1.f-.657f*rim),fade);
 coat.rough=mix(coat.rough,.712f,.712f*parchment*fade);
 coat.slope.xy*=1.f-(.162f+.629f*parchment)*fade;
}
inline float dressSurface(float3 p,float2 st,int m,thread float3& rgb,thread float3& n,float3 geometric,
  texture2d_array<half> scans,texture2d_array<half> arm,float3 eye){
 bool paving=m==3||m==38,road=m==2,grass=m==4,bark=m==10||m==11;
 bool wood=m==12||m==6||m==7,soil=m==44;
 float dist=length(eye-p);
 if(!(paving||road||grass||bark||wood||soil||m==1)||dist>69.f)return 0.f;
 if((grass||road)&&st.x< -3000.f){
  Coating b=scanMaterial(scans,arm,grass?6:0,p.xz*(grass?.787f:1.763f));
  float fade=1.f-smoothstep(9.f,43.f,dist);
  rgb*=mix(float3(1),b.rgb,fade*(grass?.339f:.413f));
  n=normalize(n+float3(b.slope.x,0,-b.slope.y)*fade*(grass?.741f:.664f));
  return grass?.67f+.13f*b.rough:.558f+.16f*b.rough;
 }
 // Texture coordinates follow the wall plane. The perturbed lighting
 // normal can vary from pixel to pixel and cannot serve as a UV axis.
 bool flat=abs(geometric.y)>.796f;
 int k=road?1:paving?(flat?2:9):m==10?4:m==11?5:wood?7:soil?8:grass?3:0;
 float2 side=float2(geometric.z,-geometric.x);
 side*=rsqrt(max(1.e-5f,dot(side,side)));
 float2 uv=flat?p.xz:float2(dot(side,p.xz),-p.y);
 bool plane=m==11&&st.x>23.f;
 if(bark)uv=(st-float2(plane?24.f:0.f,0))*float2(1.413,1.62)/(m==10?1.12f:1.5f);
 else if(road){
  // Do not run a crack through every three metres of the street.
  uv=float2(.919f*p.x+.394f*p.z,-.394f*p.x+.919f*p.z)/3.f;
  uv+=.168f*float2(noise(p.xz*.492f),noise(p.zx*.622f));
 }
 else if(paving)uv*=.5f;
 else if(grass||soil)uv=p.xz*.5f;
 else if(wood)uv=st*float2(3.184f,2.166f);
 else uv/=1.8f;
 Coating a=scanMaterial(scans,arm,k,uv);
 if(plane&&dist<42.f)sycamore(uv,p.y,dist,a);
 if(grass){
  float seed=noise(p.xz*.239f);
  float dry=smoothstep(.29f,.789f,.6f*seed+.4f*noise(p.xz*.746f));
  Coating b=scanMaterial(scans,arm,6,p.xz*(1.f/2.51f));
  a.rgb=mix(b.rgb*float3(.984,1.029,.876),a.rgb*float3(1.272,1.01,1.039),dry);
  a.slope=mix(b.slope,a.slope,dry);
  a.rough=mix(b.rough,a.rough,dry);
 }
 if(paving&&flat){
  // Restrained gradual variation in age between adjacent sidewalk pours.
  float2 panel=floor(p.xz/1.5f);
  float hue=hash(panel);
  a.rgb*=mix(float3(.928,.92,.897),float3(1.035,1.033,1.046),hue);
 }
 if(road){
  float wear=noise(p.xz*.419f);
  float2 other=float2(uv.y,-uv.x)*.852f+float2(.66,.19);
  float mask=smoothstep(.344f,.673f,.761f*noise(p.xz*.84f)+.239f*noise(p.xz*2.364f));
  Coating alt=scanMaterial(scans,arm,k,other);
  a.rgb=mix(a.rgb,alt.rgb,mask);
  a.rough=mix(a.rough,alt.rough,mask);
  a.slope=mix(a.slope,float3(alt.slope.y,-alt.slope.x,alt.slope.z),mask);
  a.rgb*=.833f+.192f*wear+.129f*noise(p.xz*1.173f);
  a.rough*=.991f-.184f*wear;
 }
 float fade=1.f-smoothstep(31.f,69.f,dist);
 // Painted clapboard seals the rough grain on a bright exterior. Retain
 // the individual lap edges under a much thinner coat of surface detail.
 float sealed=wood?smoothstep(.49f,.846f,luma(rgb)):0.f;
 float amount=wood?.361f-.309f*sealed:paving?.428f:m==1?.49f:road?.835f:.814f;
 rgb*=mix(float3(1),a.rgb,amount*fade);
 // Construct the derivative basis in view-independent world space.
 // The V coordinate in the OpenGL normal maps points up in the image.
 float2 du=dfdx(uv),dv=dfdy(uv);
 float3 dp=dfdx(p),dq=dfdy(p);
 float3 A=cross(dq,geometric),B=cross(geometric,dp);
 float3 tangent=A*du.x+B*dv.x,bitangent=-(A*du.y+B*dv.y);
 float s=sign(dot(dp,A))*rsqrt(max(.00000000001f,max(dot(tangent,tangent),dot(bitangent,bitangent))));
 float strength=grass?.814f:bark?.885f:paving?.465f:road?.749f:wood?.412f-.304f*sealed:soil?.849f:.342f;
 n=normalize(n*max(.63f,a.slope.z)+(tangent*a.slope.x+bitangent*a.slope.y)*strength*fade*s);
 return clamp(a.rough,.257f,.982f);
}

inline float3 microfacet(float3 n,float3 eye,float3 base,float rough,float sunVisibility,float3 indirect,
                        constant Frame& f,int m){
 // GGX distribution and height-correlated Smith visibility. Lighting
 // stays energy limited at grazing angles on gritty pavement.
 float3 sun=f.sun.xyz,h=normalize(sun+eye);
 float nl=saturate(dot(n,sun)),nv=max(.006f,dot(n,eye));
 float nh=saturate(dot(h,n)),vh=saturate(dot(eye,h));
 float a=max(.056f,rough*rough),a2=a*a;
 float den=nh*nh*(a2-1.f)+1.f;
 float D=a2/(pi*den*den);
 float V=.5f/max(.006f,nl*sqrt(nv*nv*(1.f-a2)+a2)+nv*sqrt(nl*nl*(1.f-a2)+a2));
 float f0=m==4?.024f:m==2?.052f:.036f;
 float fr=f0+(1.f-f0)*pow(1.f-vh,5.f);
 float3 spec=min(1.72f,pi*D*V*fr)*f.day.rgb*nl*sunVisibility;
 float glint=pow(1.f-saturate(nv),4.21f)*(.218f-.151f*rough);
 float3 sheen=indirect*(glint+.33f*f0);
 return spec+sheen;
}

// Cedar in staggered courses. Vary the width of individual shingles
// while keeping adjacent edges shared. Use a metric antialiased line
// integral so the narrow rain gaps disappear cleanly in the distance.
inline float seamCover(float x,float d,float width){
 float r=max(.00052f,d*.525f);
 return saturate((min(x+r,width)-max(x-r,-width))/(2.f*r));
}
inline void cedarSiding(float3 p,thread float3& base,thread float3& n){
 float3 tangent=normalize(float3(n.z,0,-n.x));
 float2 st=float2(dot(p,tangent),p.y-.043f);
 float paint=smoothstep(.417f,.787f,luma(base));
 float2 fw=max(float2(.0003f),fwidth(st));
 float show=1.f-smoothstep(.037f,.157f,max(fw.x,fw.y));
 float split=1.f-smoothstep(.0025f,.027f,max(fw.x,fw.y));
 const float height=.153f,step=.169f;
 float row=floor(st.y/height);
 float u=st.x/step+row*.5f+(hash(float2(5.2f,row))-.5f)*.471f;
 float edge=floor(u+.5f);
 float gap=(u-edge-(hash(float2(edge,row))-.5f)*.547f)*step;
 float id=edge+(gap>0.f?1.f:0.f);
 float seed=hash(float2(id+31.51f,row+19.71f));
 float shade=hash(float2(id,row+49.f));
 float lap=fract(st.y/height)*height;
 // Fine vertical striations are distinct from the board’s edge.
 float drift=split*(noise(st*float2(22.f,5.1f))-.5f)*.0073f;
 float fibre=noise(float2((st.x+drift)*667.f+shade*97.77f,st.y*8.2f))-.5f;
 gap+=drift*.193f;
 float crack=seamCover(gap,fw.x,.00206f-.00066f*paint);
 float bevel=seamCover(gap,fw.x,.00462f);
 float ledge=seamCover(min(lap,height-lap),fw.y,.00233f);
 float under=1.f-smoothstep(0.f,.018f+.005f*shade,height-lap);
 float relief=show*(.091f-.058f*paint);
 float grain=split*fibre*(.129f-.085f*paint);
 float3 pigment=mix(float3(1.062,1,.918),float3(.96,1,1.024),shade);
 base*=mix(float3(.968),mix(pigment,float3(1),.47f+.431f*paint),show);
 base*=.967f+(seed-.52f)*show*(.243f-.2f*paint)+grain;
 base*=1.f-show*(crack*(.493f-.22f*paint)+under*.106f+ledge*.284f+.052f*bevel);
 n=normalize(n+tangent*(.591f*grain+sign(gap)*.179f*bevel*show)
                +float3(0,relief-.287f*show*ledge,0));
}

// Sub-centimetre materials for table service. Work in plate space, fading
// out the fine crumb, sugar crystals and cloth fibres below pixel scale.
inline bool tableMaterial(int m){
 return (m>=130&&m<=138)||m==174||m==175||m==195||m==196;
}
inline void tableSurface(float2 uv,int m,thread float3& pigment,thread float3& n){
 float2 q=uv*1000.f;
 float footprint=max(length(dfdx(q)),length(dfdy(q)));
 float small=1.f-smoothstep(.52f,2.5f,footprint);
 float crisp=1.f-smoothstep(.21f,.991f,footprint);
 float a=noise(q*.067f);
 float2 bend=float2(noise(q*.13f),noise(q.yx*.119f+34.2f))-.5f;
 float2 p=q+bend*1.78f;
 float s=noise(p*.271f);
 float v=(noise(p*.968f)-.5f)*small;
 float r=(hash(floor(p*2.4f))-.5f)*crisp;
 float fill=.6f*a+.4f*s;
 float strength=.032f;
 if(m==195){
  // Cut the pinstripes through each slice in its own coordinates.
  // Use the original pigment to keep the tuna darker than the salmon.
  float u=q.y+.432f*q.x+.0092f*q.x*q.x+1.695f*sin(.157f*q.x+.079f*q.y)+1.126f*(a-.5f);
  float band=abs(fract(u*.127f)-.5f);
  float width=clamp(.051f+.038f*a,.04f,.117f);
  float edge=clamp(.54f*fwidth(u)*.127f,.012f,.46f);
  float seam=(1.f-smoothstep(width-edge,width+edge,band))*small;
  float fibrous=noise(float2(q.x*.116f,u*1.35f))-.5f;
  float marbling=smoothstep(.042f,.179f,pigment.g)*(1.f-smoothstep(.45f,.87f,pigment.g));
  pigment=mix(pigment,float3(.973f,.747f,.552f),seam*(.083f+.598f*marbling));
  pigment*=1.f+.215f*fibrous*small+.137f*(fill-.5f)+.119f*v;
  strength=.138f;
 }else if(m==196){
  // Stagger pearly grains at the scale of cooked short-grain rice.
  // The geometry handles the silhouette. Filter out the finer gaps
  // before a photograph of the tabletop starts to sparkle in motion.
  float2 g=(q+.89f*bend)*float2(.261f,.492f);
  g.x+=.52f*floor(g.y);
  float bead=length(fract(g)-.5f);
  float grain=smoothstep(.31f,.565f,bead)*small;
  pigment*=1.043f-.204f*grain+.143f*(fill-.5f)+.139f*v;
  strength=.223f;
 }else if(m==174){
  // Blistered Gruyère. The broad brown areas follow the high spots
  // over the croutons. Small collapsed bubbles have darker edges.
  float patches=.57f*a+.33f*s+.1f*noise(q*.45f)+.12f*v;
  float bead=length(fract((q+bend*2.37f)/3.791f)-.5f);
  float burst=(1.f-smoothstep(.015f,.126f,abs(bead-.272f)))*small;
  float toasted=smoothstep(.532f,.737f,patches+.115f*burst);
  float blister=smoothstep(.732f,.84f,patches+.136f*burst);
  pigment=mix(pigment*float3(1.08f,1.113f,1.271f),float3(.393f,.142f,.028f),toasted);
  pigment=mix(pigment,float3(.052f,.015f,.007f),blister);
  pigment*=1.f+.134f*v+.186f*(s-.5f)+.059f*r;
  strength=.242f;
 }else if(m==175){
  // Short fibres across the pink cut. Only the cut face sees
  // marbling. The seared outside has its own much rougher response.
  float2 t=float2(p.x-.327f*p.y,p.y+.327f*p.x);
  float fibers=noise(t*float2(1.14f,.33f))-.5f;
  float seam=smoothstep(.622f,.83f,.64f*noise(t*float2(.21f,.082f))+.39f*a+fibers*.171f);
  float juicy=smoothstep(.091f,.235f,pigment.r);
  pigment*=1.f+(.305f*fibers+.219f*v)*small+.298f*(fill-.5f);
  pigment=mix(pigment,float3(.837f,.502f,.293f),.326f*seam*juicy);
  strength=.258f;
 }else if(m==130||m==131||m==135||m==138){
  bool soft=m==130;
  float c=(a-.51f)*.42f+(s-.5f)*.356f+.447f*v+.215f*r;
  float pores=smoothstep(.152f,.401f,v+.5f*r+.12f*s)*small;
  float scorch=smoothstep(.608f,.853f,fill+.237f*v+.115f*r);
  float weight=soft?.38f:m==131?.993f:m==138?1.174f:1.236f;
  pigment*=1.f+weight*(c*float3(.735f,1.183f,1.262f)-pores*.248f-scorch*float3(.406f,.593f,.473f));
  if(soft)pigment+=float3(.097f,.072f,.014f)*saturate(n.y)*(.53f+.46f*a);
  if(m==138){
   float sugar=smoothstep(.195f,.469f,r+.34f*v+.093f*s+.249f*a-.158f);
   pigment=mix(pigment,float3(.992f,.962f,.901f),sugar*smoothstep(.21f,.79f,n.y));
  }
  strength=soft?.092f:m==135?.469f:.309f;
 }else if(m==137){
  float2 weave=sin(q*float2(7.6f,9.47f));
  pigment*=1.f+(weave.x+weave.y)*.052f*small+.176f*r+.108f*v;
  strength=.11f;
 }else if(m==134){
  float freckles=smoothstep(.3f,.45f,v+.344f*r);
  pigment*=1.f-.163f*freckles+.037f*r+.022f*(a-.5f);
  strength=.015f;
 }else{
  pigment*=1.f+.136f*(fill-.5f)+.139f*v+.083f*r;
  strength=m==132?.101f:.176f;
 }
 float3 grain=float3(v+r*.632f,bend.x*.603f,bend.y*.731f-r);
 n=normalize(n+strength*(grain-n*dot(grain,n)));
 pigment=clamp(pigment,.001f,1.096f);
}


// A slab sawn lengthwise. Use metres throughout so the winding pores
// run continuously around the edge. Fade tiny grooves past the aisle.
inline void walnutSurface(float3 p,thread float3 &base,thread float3 &n,float px){
 float2 wood=p.xz;
 if(p.x< -300.f&&p.z>700.f){
  // In the Village, the short window tables turn ninety degrees
  // across the aisle from the banquette.
  float2 d=wood-float2(-447.73f,567.12f);
  wood=float2(.83315947f*d.x+.55303282f*d.y,.83315947f*d.y-.55303282f*d.x);
  if(wood.y>78.6f)wood=wood.yx;
 }
 float2 q=wood+float2(.54f,.17f)*p.y;
 float warp=2.18f*noise(q*float2(1.82f,4.96f))+.391f*noise(q*float2(5.72f,29.7f));
 float2 grain=float2(q.x*5.1f,q.y*96.f+warp);
 float wave=noise(grain)-.5f;
 float ring=grain.y*.347f+noise(grain*.31f)*.187f;
 float bands=1.f-smoothstep(.014f,.154f+px*12.f,abs(fract(ring)-.5f));
 float curl=noise(grain*float2(1.3f,2.91f))-.5f;
 float pores=noise(grain*float2(13,8.4f))-.5f;
 float detail=1.f-smoothstep(.00028f,.0036f,px);
 float shade=(.151f*wave+.116f*curl-.129f*bands+.032f)*(1.f-smoothstep(.005f,.021f,px));
 shade+=detail*(.152f*pores-.14f*smoothstep(.31f,.44f,-pores));
 base*=1.f+float3(.895f,1.125f,1.31f)*shade;
 float3 dn=float3(.013f*pores,0,.028f*curl+.015f*wave);
 n=normalize(n+(dn-dot(n,dn)*n)*detail);
}
// Broad limewashed headers and lightly tooled mortar. Paint softens the
// edge of every course but the low relief still catches the skylights.
inline void paintedBrick(float3 p,thread float3 &base,thread float3 &n){
 float3 side=float3(n.z,0,-n.x);
 float2 q=float2(dot(side,p),p.y);
 float fw=max(.0001f,length(fwidth(q)));
 float detail=1.f-smoothstep(.004f,.03f,fw);
 float grain=noise(q*94.f)-.5f,chip=noise(q*232.f)-.5f;
 float2 u=(q+.003f*grain+.002f*chip)/float2(.215f,.077f);
 u.x+=.5f*floor(u.y);
 float2 e=fract(u+.0001f)-.5f;
 float2 d=(.5f-abs(e))*float2(.215f,.077f);
 float2 edge=1.f-smoothstep(float2(.0007f),float2(.0061f+fw*.43f),d);
 float bed=max(edge.x,edge.y);
 float2 lip=edge*(1.f-edge)*sign(e);
 base*=1.f+.052f*(hash(floor(u))-.5f)+.034f*(noise(q*4.f)-.5f)+detail*(grain*.096f+chip*.049f-.145f*bed);
 n=normalize(n+detail*(side*(lip.x*.639f+chip*.117f)+float3(0,lip.y*.803f+.147f*grain,0)));
}


// Whitewash on the imprints of full-length forms. Occasional exposed
// aggregate along a horizontal joint is much coarser than the grain.
inline void castConcrete(float3 p,thread float3 &base,thread float3 &n){
 float3 side=float3(n.z,0,-n.x);
 float2 q=float2(dot(side,p),p.y-.161f);
 float fw=max(.0001f,length(fwidth(q)));
 float detail=1.f-smoothstep(.004f,.035f,fw);
 float grain=noise(q*128.f)-.5f,chip=noise(q*215.f)-.5f;
 float grit=noise(q*float2(7.91f,48.f))-.5f;
 float y=q.y+.006f*grain+.003f*chip+.004f*grit;
 float e=fract(y/.286f)-.5f;
 float d=(.5f-abs(e))*.286f;
 float joint=1.f-smoothstep(.0001f,.0049f+fw*.53f,d);
 float rise=(1.f-smoothstep(.002f,.018f+fw,d))*sign(e);
 // Whitewash flakes first along the lower arris of the beam over
 // the menu rail, then in small patches across the form joints.
 float fleck=noise(q*float2(36.7f,82.f))-.5f;
 float streak=noise(q*float2(2.31f,26.17f))-.5f;
 float edge=1.f-smoothstep(.012f,.118f,abs(q.y-2.91f));
 float line=1.f-smoothstep(.001f,.043f+fw,d);
 float wear=.29f+.71f*noise(float2(q.x*1.9f,floor(y/.286f)));
 float exposure=(.077f+.11f*grit+.238f*line*wear+.48f*edge)
               *(.946f+.768f*streak+.246f*fleck);
 float pores=smoothstep(.313f,.467f,chip+.286f*fleck)*(.31f+abs(rise)*.273f);
 float stone=smoothstep(.271f,.535f,exposure+.353f*fleck+.457f*grain+.211f*grit);
 float spall=stone*(.53f+.33f*chip+.11f*fleck);
 float scatter=1.f-smoothstep(.019f,.097f,fw);
 float grainFade=1.f-smoothstep(.001f,.018f,fw);
 float value=1.f+.044f*(hash(float2(.471f,floor(y/.286f)))-.5f)+.054f*(noise(q*4.f)-.5f)
       +scatter*(.074f*streak+.072f*grit-.105f*joint-.032f*line)
       +detail*(grain*.141f+chip*.07f-grainFade*pores);
 base*=value;
 base*=1.f-float3(.73f,.76f,.82f)*mix(.264f*exposure,spall,detail);
 n=normalize(n+detail*(side*(.113f*chip+spall*fleck)+
     float3(0,.178f*grain+rise*(.239f+chip*.246f)+spall*grit,0)));
}

// Short, staggered oak strips laid across the dining room. Use metre
// distances, filtering the narrow bevel at grazing angles.
inline float2 stripOak(float3 p,thread float3 &base,thread float3 &n){
 float2 q=p.zx;
 float2 fw=max(float2(.00001f),fwidth(q));
 float row=floor(q.x/.151f);
 float span=1.116f+.718f*hash(float2(.1f,row));
 float2 uv=float2(q.x/.151f,q.y/span+hash(float2(row,.21f))*.901f);
 float2 m=fract(uv)-.5f;
 float2 dist=(.5f-abs(m))*float2(.151f,span);
 float2 edge=(1.f-smoothstep(float2(.0005f),.00194f+fw*.48f,dist))*min(1.f,.0049f/fw);
 float2 bevel=(1.f-smoothstep(float2(.0003f),.00363f+fw*.5f,dist))*min(1.f,.0048f/fw);
 float variation=(hash(floor(uv))-.5f)*(1.f-smoothstep(.031f,.22f,fw.x));
 float dim=1.f-.397f*max(edge.x,edge.y);
 base*=dim*(1.f+float3(.212f,.298f,.37f)*variation);
 n=normalize(n+float3(sign(m.y)*bevel.y,0,sign(m.x)*bevel.x)*.136f);
 return q+variation*1.11f;
}

inline void subwayTile(float3 p,thread float3 &base,thread float3 &n){
 float3 axis=float3(n.z,0,-n.x);
 float2 q=float2(dot(p,axis)+.033f,p.y-.016f)/float2(.224f,.091f);
 float2 fw=fwidth(q);
 q.x+=.5f*floor(q.y);
 float2 cell=fract(q)-.5f;
 float2 edge=.5f-abs(cell);
 float2 d=1.f-smoothstep(float2(.0003f),float2(.013f,.031f)+fw*.58f,edge);
 float2 roll=1.f-smoothstep(float2(.001f),float2(.056f,.143f)+fw*.58f,edge);
 float fade=1.f-smoothstep(.06f,.47f,max(fw.x,fw.y));
 float2 bevel=(roll-d)*sign(cell)*fade;
 n=normalize(n+.239f*(axis*bevel.x+float3(0,bevel.y,0)));
 base*=1.f+fade*(.083f*(hash(floor(q))-.5f)-.238f*max(d.x,d.y));
}
