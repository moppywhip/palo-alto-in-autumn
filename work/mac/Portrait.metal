inline float3 corneaUV(float3 rest,uchar span,float forwardY,float compression,float t){
 float side=sign(rest.z);
 float2 origin=span?float2((26.f+.04f*span)*side,1611.f):float2(31.65f*side,1590.f);
 float2 p=1000.f*rest.zy-origin;
 float shade=(.933f-.437f*smoothstep(.3f,5.37f,p.y)-.131f*smoothstep(2.f,4.2f,-p.y));
 // Bone 16 closes downwards. Recover the height on the sphere from
 // the compressed lid, so a half-blink leaves a round pupil.
 p.y=p.y*compression-(1.f-compression)*(1.54f/.973f);
 float down=smoothstep(.08f,.41f,-forwardY);
 // Shared between the eyes, offset between diners.
 t+=float(span)*.271f;
 float turn=smoothstep(.767f,.931f,sin(2.113f*t+.1f))-.69f*smoothstep(.63f,.739f,cos(1.611f*t));
 p-=float2(.49f*turn-side*(.11f+.319f*down),.877f-1.91f*down+.17f*sin(.947f*t));
 return float3(p,shade);
}

inline float3 eyeColor(float2 p,float3 pigment,constant Frame& f){
 float r=length(p);
 float2 delta=fwidth(p);
 float aa=clamp(.469f*max(delta.x,delta.y),.162f,3.75f);
 float fill=1-smoothstep(5.84f-aa,5.84f+aa,r);
 float light=.55f-.435f*saturate(p.y/5.49f+.461f);
 float angle=atan2(p.y,p.x);
 float fibre=(.42f*sin(34.f*angle+r*.52f)+.29f*cos(57.f*angle-.271f*r))*(1.f-smoothstep(.19f,.57f,aa));
 float3 sclera=mix(float3(.87f,.834f,.756f),float3(.622f,.417f,.351f),.231f+.664f*smoothstep(6.2f,15.44f,r));
 float3 iris=pigment*(.938f+light*.732f+fibre*.346f);
 iris=mix(iris,float3(.121f,.088f,.078f),smoothstep(4.41f-aa,5.41f+aa,r));
 float pupil=2.31f+.716f*f.mood.x;
 iris=mix(float3(.058f,.046f,.041f),iris,smoothstep(pupil-aa,pupil+.238f+aa,r));
 float3 color=mix(sclera,iris,fill);
 float streak=length((p-float2(1.697f,1.69f))*float2(.867f,1.14f));
 float point=length(p+float2(1.58f,1.37f));
 float reflection=.932f*(1-smoothstep(.688f-aa,.769f+aa,streak))+.276f*(1-smoothstep(.36f-aa,.368f+aa,point));
 return mix(color,float3(1.f,.99f,.962f),reflection/(1+aa*aa*.789f));
}

inline float3 hairLight(float3 color,float3 n,float3 eye,float spec,float shadow,float dist,constant Frame& f){
 float rim=pow(1.f-saturate(dot(n,eye)),3.174f);
 float back=pow(saturate(dot(-eye,f.sun.xyz)),2.841f);
 float depth=1.f-smoothstep(4.23f,27.f,dist);
 float3 gloss=mix(float3(1.f),color,.371f)*spec*.075f;
 float3 trans=(color+float3(.311f,.177f,.103f))*(.117f+.396f*back)*rim;
 float3 skylight=f.sky.rgb*(.015f+.052f*rim)*(.37f+.63f*saturate(n.y+.241f));
 return (skylight+f.day.rgb*shadow*(gloss+trans))*depth;
}
