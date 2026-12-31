// Match the metre frame in geo/stanford/anderson_plan.py. The north
// and south faces change direction independently before the rear bay.
constant float2 andersonU=float2(.917716116f,-.397236870f);
constant float2 andersonV=float2(.397236870f,.917716116f);

inline float2 andersonPlan(float2 p){
 float2 d=p-float2(-1443.273f,273.151f);
 return float2(dot(d,andersonU),dot(d,andersonV));
}

inline float4 andersonWalls(float2 q){
 // Distances in plan from the glass entrance, rear, south and north.
 float x=q.x,z=q.y;
 return float4(.07261f*x-28.11671f-z,z+.08581f*x+69.93705f,
               x-min(64.17995f-.07239f*z,72.78587f+.08875f*z),
               max(97.06192f+.096f*z,91.06907f-.00664f*z)-x);
}

inline float andersonLightwell(float2 q){
 return min(min(.07014f*q.x-27.63757f-q.y,q.y+.08841f*q.x+69.18133f),
            min(q.x-67.33092f-.00065f*q.y,96.88236f+.09567f*q.y-q.x));
}

inline bool nearAnderson(float3 p){
 if(p.x< -1416.f||p.x> -1361.f||p.z<162.f||p.z>229.f||p.y<3.028f||p.y>14.95f)return false;
 float2 q=andersonPlan(p.xz);
 if(p.y>12.674f)return andersonLightwell(q)>-.061f;
 float4 w=andersonWalls(q);
 // Restrict to the inner lining of the overhang on the upper level.
 // The path from Lomita and the walk to Cantor remain outdoors.
 return min(min(w.x,w.y),min(w.z,w.w))>(p.y>6.88f?-1.596f:.001f);
}

inline float3 andersonLight(float3 p,float3 n,float3 eye,float3 base,float3 rgb,
                            int m,float ao,float dusk,float obstruction){
 float2 q=andersonPlan(p.xz);
 float x=q.x,z=q.y,y=p.y;
 float4 w=andersonWalls(q);
 float well=andersonLightwell(q);
 float3 N=float3(dot(n.xz,andersonU),n.y,dot(n.xz,andersonV));
 float3 warm=float3(1.103f,.933f,.761f);
 float3 airlight=float3(.864f,.954f,1.121f);
 float day=1.f-.847f*dusk;
 // The inner diffuser is 134 mm behind the exterior fins. The lower
 // edge picks up some spill from the tracks as the sky fades to blue.
 if(m==1&&y>12.57f&&abs(well-.134f)<.006f){
  float sill=1.f-smoothstep(12.57f,14.41f,y);
  float edge=smoothstep(12.565f,12.91f,y)*(1.f-smoothstep(14.52f,14.85f,y));
  float3 sky=mix(float3(1.44f,1.48f,1.55f),float3(.364f,.451f,.637f),smoothstep(.024f,.9f,dusk));
  float3 opal=sky*(.872f+.128f*edge)+warm*(.08f+.184f*dusk)*sill;
  return opal*(.867f+.133f*ao);
 }
 if(y>12.815f&&abs(well)<.084f){
  // The frosted outer lantern is a diffuse source behind silver fins.
  float edge=smoothstep(12.845f,13.103f,y)*(1.f-smoothstep(14.72f,14.975f,y));
  float3 glow=mix(airlight,warm,dusk)*edge*(.163f+.85f*dusk);
  return rgb+base*ao*glow;
 }
 float upper=smoothstep(5.58f,7.24f,y);
 float wall=1.f-smoothstep(.087f,.574f,abs(N.y));
 float floorFace=saturate(N.y);
 float ceiling=saturate(-N.y);
 float facing=dot(N,float3(-.349f,.789f,.473f));
 float wellEdge=1.f-smoothstep(.03f,4.892f,abs(well));
 float cove=wellEdge*smoothstep(9.84f,12.74f,y);
 float stair=smoothstep(-.81f,1.12f,min(min(x-76.21f,85.75f+.0808f*z-x),min(-25.74f-z,z+51.53f)));
 float shaft=stair*(.36f+.64f*upper);
 // Two window boxes at gallery level. At the bottom the windows turn
 // the corner alongside the study, with another bank facing the oaks.
 float front=1.f-smoothstep(1.12f,7.457f,abs(x-80.724f));
 float side=1.f-smoothstep(4.18f,8.237f,abs(z+63.471f));
 float east=mix(1.f-smoothstep(8.6f,12.2f,abs(x-76.044f)),front,upper);
 float south=mix(1.f-smoothstep(6.96f,12.11f,abs(z+48.61f)),side,upper);
 float north=(1.f-upper)*(1.f-smoothstep(4.865f,8.674f,abs(z+36.54f)));
 float E=east*(1.f-smoothstep(-1.495f,9.364f,w.x));
 float S=south*(1.f-smoothstep(-1.485f,8.413f,w.z));
 float B=north*(1.f-smoothstep(-.014f,6.624f,w.w));
 float pane=saturate(E+S+B);
 float through=E*saturate(.368f+.602f*N.z)+S*saturate(.361f-.618f*N.x)
              +B*saturate(.357f+.623f*N.x);
 float3 light=float3(.217f,.206f,.193f)+.108f*saturate(.52f+.46f*facing);
 // Reflected daylight on the upturned edges of the shell. Warm oak
 // and cooler silver glass meet on the tall walls bordering the stair.
 light+=airlight*day*(.089f+.215f*upper+.156f*shaft+.332f*cove+.297f*through);
 light+=warm*(.126f+.048f*upper+.144f*dusk)*(.75f+.25f*N.y);
 light+=float3(1.f,.832f,.648f)*ceiling*(.082f+.118f*upper+.088f*shaft);
 // The heads along each track aim in opposing directions. Broad pools
 // overlap on the pictures and narrow toward the high slot in the wall.
 float stride=abs(N.z)>.65f?(x-69.91f)/3.338f:(z+26.17f)/4.198f;
 float above=y-mix(4.641f,8.978f,upper);
 float spread=.204f+.146f*saturate(.69f-.39f*above);
 float lobe=exp(-sqr((fract(stride+.5f)-.5f)/spread)-sqr(above*.55f));
 float wash=(.143f+.243f*lobe)*wall*exp(-sqr(.263f*above));
 float2 lamp=fract((q-float2(68.61f,-26.86f))/float2(3.173f,3.958f)+.5f)-.5f;
 float pool=exp(-5.832f*dot(lamp,lamp));
 light+=mix(warm,float3(1.023f,.987f,.956f),.702f)*wash;
 light+=warm*floorFace*(.079f+.165f*pool+.126f*shaft);
 light*=1.f-.481f*obstruction;
 float3 cast=base*light*ao;
 // Reflection of the east glass on the polished lobby slab. Intersect
 // the reflected sight line with the actual raked glazing, then blur the
 // vertical breaks and cut the broad image off below the head rail.
 if(floorFace>.92f&&abs(y-3.033f)<.013f){
  float3 r=reflect(-eye,n);
  float3 V=float3(dot(r.xz,andersonU),r.y,dot(r.xz,andersonV));
  float t=w.x/max(.012f,V.z-.07261f*V.x);
  float s=x+t*V.x;
  float h=y+t*V.y;
  float glass=(1.f-smoothstep(5.263f,6.461f,h))*(1.f-smoothstep(9.118f,10.48f,abs(s-76.17f)));
  float rail=smoothstep(.016f,.128f,abs(fract((s-72.49f)/1.407f+.5f)-.5f));
  float leak=.041f+.075f*sqr(1.f-saturate(dot(n,eye)));
  cast+=ao*airlight*(glass*leak*day*(.152f+.848f*rail));
  float2 hit=q+V.xz*((5.87f-y)/max(.01f,V.y));
  float2 spot=fract((hit-float2(68.61f,-26.86f))/float2(3.173f,3.958f)+.5f)-.5f;
  cast+=ao*warm*.036f*exp(-52.f*dot(spot,spot))*smoothstep(.12f,.76f,V.y);
 }
 if(m==17){
  float3 r=reflect(-eye,n);
  cast+=ao*warm*.056f*exp(-sqr((r.y-.636f)*6.36f));
 }
 // Keep the actual sun, contact shadows and reflected room colours
 // strongest next to the glass. Interior lighting also reaches visitors.
 return cast+rgb*(.137f+.483f*pane);
}
