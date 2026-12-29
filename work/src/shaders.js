export const vs=`
precision highp float;
precision highp int;
in vec3 position;
in vec2 uv;
in vec4 info;
in vec4 pigment;
#ifdef INSTANCE
in mat4 instanceMatrix;
in vec3 instanceColor;
in vec4 crown,lobes;
#endif
uniform mat4 projectionMatrix,modelViewMatrix,modelMatrix,viewMatrix;
uniform float clockT,breeze;
uniform bool shadowPass;
out vec3 wp,wn;
out vec4 dye;
out vec2 coord;
flat out int mat;
void main(){
 mat=int(info.w);
 if(mat==-93||mat==-92)mat=14;
 if(mat==-91)mat=15;
 if(mat==-90||mat==-89)mat=8;
 if(mat==-88)mat=19;
 if(mat==-87)mat=14;
 if(mat==-86)mat=18;
 if(mat==-128)mat=18;
 if(mat==127){mat=8;}
 if(mat>=99&&mat<=124)mat=mat>112?34:33;
 coord=uv;if((mat==33||mat==34)&&coord.x>1.5)coord.x-=floor(coord.x*.5+.18)*2.;dye=pigment;
 dye.a*=1.14865;
 if((mat==21||mat==22)&&uv.y>2048.&&abs(uv.x)>2048.){
  uvec4 code=uvec4(round(pigment*255.));
  uint p=code.x|(code.y<<8u)|(code.z<<16u)|(code.w<<24u);
  coord=vec2(p&8191u,(p>>13u)&8191u)/8192.;
  dye=vec4(1.);
 }
 vec4 P=vec4(position,1);
 vec3 N=info.xyz*(1./126.);
 #ifdef INSTANCE
 P=instanceMatrix*P;
 vec2 d=P.xz-instanceMatrix[3].xz;
 vec2 a=d*inversesqrt(max(.00001,dot(d,d)));
 vec2 b=vec2(a.x*a.x-a.y*a.y,2.*a.x*a.y);
 vec2 e=vec2(a.x*b.x-a.y*b.y,a.y*b.x+a.x*b.y);
 float radius=mix(crown.z,1.+dot(lobes,vec4(b,e)),smoothstep(1.68,4.469,position.y));
 P.xz+=d*(radius-1.)+crown.xy*smoothstep(2.18,8.34,position.y);
 // Trim the lower crown of small street trees without stretching the roots.
 float sy=instanceMatrix[1].y;
 float lift=min(4.04*max(-.644,1.-sy),3.48*sy-.239)*smoothstep(.16,3.8,position.y)*(1.-smoothstep(4.,13.74,position.y));
 P.y+=lift;
 N=mat3(instanceMatrix)*N;
 N.y*=crown.w/sy*clamp(radius*crown.w/sy,.47,1.961);
 if((mat>=25&&mat<=32)||mat==126)dye.rgb*=instanceColor;
 #endif
 if(uv.y< -4090.&&(mat==17||mat==20)){
  float t=min(mod(clockT-103.,207.),mod(clockT-143.,207.))-24.;
  bool tip=uv.y< -4104.;
  bool show=uv.y< -4152.?(fract(clockT*1.13)<.5)==(uv.x<0.):(fract(clockT*1.13)<.5)==tip;
  if(mat==20)dye.rgb*=t<10.67&&show?2.14:.081;
  if(uv.y> -4152.){
   float a=1.474*(1.-smoothstep(-18.,-12.31,t)+smoothstep(6.62,10.61,t));
   float d=sign(uv.x),c=cos(a),s=d*sin(a);
   if(tip)P.yz+=4.032*vec2(d*s,d*(c-1.));
   else{
    mat2 turn=mat2(c,-s,s,c);
    vec2 centre=vec2(1.364,-abs(uv.x));
    P.yz=centre+turn*(P.yz-centre);
    N.yz=turn*N.yz;
   }
  }
 }
 P=modelMatrix*P;
 wn=normalize(mat3(modelMatrix)*N);
 if(!shadowPass && mat>=25 && mat<=32){
  float t=clockT*.85;
  float phase=dot(P.xz,vec2(.52,.32))+P.y*.54;
  float off=(sin(t+phase)*.115+sin(2.31*t+phase*2.2)*.055+sin(t*4.1+phase*4.)*.024);
  float weight=clamp(P.y*.066,.12,1.)*(.54+.46*uv.y)*breeze;
  P.xz+=vec2(off,off*.36)*weight;
  P.y+=.034*cos(phase*3.+t*2.67)*weight;
 }
 if(mat==49&&!shadowPass){
  P.x+=.011*sin(P.y*19.+clockT*8.);
  P.y+=.048*sin(P.x*8.+clockT*7.5);
  P.z+=.013*sin(P.x*8.+clockT*6.1);
 }
 wp=P.xyz;
 gl_Position=projectionMatrix*viewMatrix*P;
}`
export const atmosphere=`
uniform vec3 sunDir,horizon,zenith,skyLight,sunLight,fogShade;
uniform float evening,goldHour,clockT;
float hash12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise2(vec2 p){
 vec2 s=floor(p),t=fract(p);t=t*t*(3.-2.*t);
 return mix(mix(hash12(s),hash12(s+vec2(1,0)),t.x),mix(hash12(s+vec2(0,1)),hash12(s+vec2(1)),t.x),t.y);
}
float sq(float f){return f*f;}
vec3 air(vec3 v){
 float h=max(0.,v.y);
 float sun=max(dot(v,sunDir),0.);
 vec3 tint=mix(horizon,zenith,pow(smoothstep(-.125,.96,h),.53));
 return tint+vec3(1.,.63,.32)*pow(sun,5.)*(.29+.22*goldHour)*(1.-evening*.91);
}
vec3 landscape(vec3 rgb,vec3 ray,float d){
 float sun=max(0.,dot(ray,sunDir));
 float inLight=pow(sun,7.);
 float haze=1.-exp(-max(0.,d-3.5)*(.0069+.003*goldHour)*(1.+inLight*.49));
 float k=smoothstep(122.,241.,d);
 vec3 fog=mix(fogShade,air(ray)*.94,k);
 fog=mix(fog,vec3(1.24,.804,.422),inLight*.61*(1.-evening));
 return mix(rgb,fog,clamp(haze*.73+k*.53,0.,1.));
}`
export const fs=`
precision highp float;
precision highp int;
precision highp sampler2DArray;
precision highp sampler2DShadow;
in vec3 wp,wn;
in vec2 coord;
in vec4 dye;
flat in int mat;
uniform sampler2DArray tex;
uniform sampler2D printTex,interiorTx,bounceTx;
uniform vec2 bounceCenter;
uniform sampler2DShadow shadowA,shadowB;
uniform mat4 toA,toB;
uniform vec3 cameraPosition;
uniform vec2 texel;
uniform bool shadowPass;
uniform float warmWindows;
out vec4 fragColor;
`+atmosphere+`
float pcfs(sampler2DShadow sh,mat4 matx,vec3 p,float size,float offset){
 vec3 q=(matx*vec4(p,1)).xyz*.5+.5;
 q.z-=offset;
 if(any(greaterThan(abs(q.xy-.5),vec2(.498))))return 1.;
 vec2 o=vec2(size*.95,0.);
 return .2*(texture(sh,q)+texture(sh,q+vec3(o,0))+texture(sh,q-vec3(o,0))+texture(sh,q+vec3(o.yx,0))+texture(sh,q-vec3(o.yx,0)));
}
float shadowing(float d,vec3 N,float sd,bool canopy){
 float slope=1.-abs(sd);
 vec3 off=N*(sd>0.?1.:-1.)*(.014+.028*slope);
 if(canopy)off=sunDir*.054;
 vec3 p=wp+off;
 float f=smoothstep(27.,38.,d);
 float a=1.,b=1.;
 if(f<.999)a=pcfs(shadowA,toA,p,texel.x,.000046+.000041*slope);
 if(f>.001)b=pcfs(shadowB,toB,p+off*2.1,texel.y,.00016+.000091*slope);
 return mix(mix(a,b,f),.64,smoothstep(87.,126.,d));
}
vec3 glazing(vec3 base,vec3 N,vec3 V,float sun,float shade,float dist){
 vec3 R=reflect(-V,N);
 float facing=abs(dot(N,V));
 float F=pow(1.-facing,3.0);
 vec2 r=R.xz*.36;
 float a=R.y+noise2(r*13.+wp.xz*.047)*.21;
 float trees=smoothstep(.12,.68,a+noise2(r*27.)*.24);
 vec3 env=mix(vec3(.12,.148,.146),air(R),trees);
 env+=vec3(.48,.34,.16)*(1.-trees)*noise2(r*27.+R.y*7.)*(.35+.6*shade);
 float spec=pow(max(0.,dot(R,sunDir)),60.)*sun*shade;
 if(mat==19)return mix(env,base,.37)+spec*.7;
 if(mat==16)return mix(base,env,.30+.45*F)+vec3(.74,.57,.33)*spec;
 float Vx=dot(V,vec3(N.z,0,-N.x))/max(.24,facing);
 vec2 st=coord-vec2(Vx,V.y/max(facing,.24))*.145;
 if(mat>=50){
   vec2 tile=vec2(float((mat-50)%2),float(3-(mat-50)/2));
   vec2 behindUV=(coord-.5)*.797+.5;
   behindUV-=vec2(Vx,V.y/max(facing,.3))*.118;
   float clipD=max(abs(behindUV.x-.5),abs(behindUV.y-.5));
   vec2 uv=(tile+clamp(behindUV,.015,.985))*vec2(.5,.25);
   vec3 interior=texture(interiorTx,uv).rgb;
   interior*=.81+warmWindows*.44;
   interior*=1.-.43*smoothstep(.46,.66,clipD);
   float refl=.221+.489*F+.12*smoothstep(.35,1.,coord.y);
   env*=1.-evening*.34;
   return mix(interior*base,env,refl)+spec*vec3(.45,.29,.134)+vec3(.012,.023,.028);
 }
 float room=hash12(floor(wp.xz*.17)+floor(wp.y*.25));
 float lit=smoothstep(.52,.61,room);
 float stripe=smoothstep(.12,.43,fract(14.*st.y));
 float curtain=smoothstep(.22,.46,abs(st.x-.5)+.06*sin(st.y*11.+room))*mix(.52,1.,sin(st.x*61.));
 vec3 behind=mix(vec3(.050,.057,.06),vec3(.43,.21,.075)*(1.+warmWindows*1.75),lit*(.39+.55*warmWindows));
 behind+=stripe*.034+curtain*vec3(.19,.145,.113);
 float k=smoothstep(.41,.53,max(abs(coord.x-.5),abs(coord.y-.5)));
 vec3 b=mix(behind*base,env*base,.49+.37*F);
 return b*(1.-.42*k)+spec*vec3(.57,.34,.19);
}
void main(){
 bool canopy=mat>=25&&mat<=32;
 bool blade=mat==33||mat==34||mat==35;
 bool perforated=canopy||blade||mat==47;
 bool lettering=mat==21||mat==22||mat==45;
 vec4 tx=vec4(.792,.792,.792,1.);
 if(perforated){
  bool needle=mat==28&&coord.x>1.5;
  float layer=needle?15.+floor(coord.x*.5+.125):float(mat);
  tx=texture(tex,vec3(coord,layer));
  if(tx.a<(needle?.315:.267))discard;
  if(needle)tx.rgb=vec3(.996,1.037,.976)*(.26+tx.r*1.044)/1.257;
 }
 if(shadowPass){
  if(lettering||mat==42||mat==43)discard;
  fragColor=vec4(1.);
  return;
 }
 if(lettering){tx=texture(printTex,coord);if(tx.a<.31)discard;}
 if(mat<16 || mat==36 || mat==37 || mat==38 || mat==44)tx=texture(tex,vec3(coord,float(mat)));
 vec3 V=cameraPosition-wp;
 float d=length(V);
 V/=max(.0001,d);
 vec3 N=normalize(wn);
 vec3 color=dye.rgb*tx.rgb*(lettering?1.:1.256);
 if(mat==13&&coord.x< -3000.)color=dye.rgb*texture(tex,vec3(wp.xz*.861,13.)).rgb*1.254;
 if(mat==35)color*=.846;
 if(mat==2||mat==3||mat==4||mat==38||mat==44){
  vec3 h=texture(tex,vec3(wp.xz*.021,36.)).rgb;
  color*=.73+h*.36;
  if(mat==4){
   float dryness=noise2(wp.xz*.16);
   color=mix(color,color*vec3(1.35,1.04,.98),dryness*dryness);
  }
 }
 if(mat==48){
  vec2 p=wp.xz*5.;
  float a=noise2(p+clockT*.523)+noise2(p*2.9+clockT*.67)*.46;
  vec3 reflection=reflect(-V,normalize(vec3((a-.78)*.23,1.,(noise2(p-clockT*.42)-.46)*.24)));
  vec3 sky=air(reflection);
  vec3 caustic=vec3(.347,.487,.579)*pow(max(0.,cos(10.*a)),14.);
  vec3 water=mix(dye.rgb*(.56+.34*a),sky,.246+.371*pow(1.-V.y,4.))+caustic*.32;
  fragColor=vec4(landscape(water*(1.-evening*.342),-V,d),1.);
  return;
 }
 if(mat==49){
  vec3 water=mix(dye.rgb,air(-V),.318)*(.89+.363*sin(wp.y*39.+clockT*6.75));
  fragColor=vec4(landscape(water,-V,d),1.);
  return;
 }
 float ao=dye.a;
 float sunDot=dot(N,sunDir);
 float sun=max(sunDot,0.);
 float ndy=N.y*.5+.5;
 float shadow=shadowing(d,N,sunDot,canopy);
 float sheen=pow(max(dot(reflect(-V,N),sunDir),0.),48.);
 vec3 shade=mix(vec3(.24,.195,.173),skyLight,ndy);
 vec3 direct=sunLight*sun*shadow;
 vec3 light=shade*ao*ao+direct*min(1.,ao*1.26);
 vec2 bounceST=(wp.xz-bounceCenter)/128.;
 if(wp.y<4.6 && wp.y>-.05 && d<65.){
  float fade=1.-smoothstep(.361,.496,max(abs(bounceST.x),abs(bounceST.y)));
  vec2 scatter=texture(bounceTx,bounceST+.5).rg;
  float ambient=(1.-scatter.r)*(1.-smoothstep(.135,1.36,wp.y));
  light*=1.-fade*ambient*(.92-.28*shadow*sun);
  light+=fade*vec3(1.11,.551,.136)*scatter.g*warmWindows*warmWindows*(1.-smoothstep(2.78,4.59,wp.y));
 }
 float gloss=0.;
 if(canopy||blade){
  float trans=pow(max(dot(-V,sunDir),0.),4.);
  float soil=(mat==32||blade)?1.:0.;
  float sky=mix(.69,1.,ndy);
  shade=skyLight*sky*vec3(.99,1.,.93);
  float q=.41+sun*.68;
  float rim=trans*.67+.28*max(0.,-sunDot);
  direct=sunLight*(q+rim)*(shadow*.85+.15);
  light=mix(shade*ao*ao+direct*ao,light,soil*.77);
  color*=1.+.074*trans;
 }else if(mat==16||mat==19||mat==23||mat==24||mat==41||mat>=50){
  vec3 rgb=glazing(color,N,V,max(0.,sunDot),shadow,d);
  fragColor=vec4(landscape(rgb*ao,-V,d),1.);
  return;
 }else if(mat==17||mat==15){gloss=sheen*.32*shadow;}
 else if(mat==2||mat==3||mat==38){
  float spec=pow(max(dot(N,normalize(sunDir+V)),0.),8.);
  gloss=spec*.102*shadow;
 }
 vec3 rgb=color*sqrt(max(vec3(.001),light))+sunLight*gloss;
 if(wp.y<-.28){
  float down=smoothstep(-.28,-3.3,wp.y);
  float roof=smoothstep(-211.,-193.,wp.x)*smoothstep(-155.,-175.,wp.x);
  float inset=fract((wp.x+200.46)/6.96+.5)-.5;
  float tubeLight=.57+smoothstep(.52,.01,abs(inset))*.43;
  rgb=mix(rgb,rgb*vec3(.56,.54,.58)+color*vec3(.34,.232,.117)*tubeLight,roof*down);
  rgb*=1.-down*.094;
 }
 if(mat==-85||mat==-84){
  bool turf=mat==-85;
  vec2 q=(coord-.5)*vec2(30.,21.);
  float b=mod(clockT,6.);
  q.x+=turf?smoothstep(1.,5.,b)*12.:0.;
  float line=turf?abs(fract(q.x*.2)-.5)*5.:min(abs(length(q-vec2(11,0))-7.),abs(q.x));
  rgb=mix(turf?vec3(.19,.43,.17):vec3(.87,.68,.47),vec3(1.),1.-smoothstep(.05,.18,line));
  for(int n=0;n<12;n++){
   float j=float(n);
   vec2 a=vec2((mod(j,2.)-.5)*2.+(turf?(b-2.)*2.54:5.+3.*sin(.54*j+b)),(floor(j*.5)-2.5)*2.26+sin(5.*j+b));
   rgb=mix(rgb,n%2==0?vec3(.92,.84,.82):vec3(.63,.12,.09),1.-smoothstep(.24,.56,length((q-a)*vec2(1.,.61))));
  }
 }
 if(mat==20||mat==22||mat==42)rgb=color*(1.03+.42*warmWindows);
 if(mat==40)rgb=color*(.81+.3*warmWindows);
 if(mat==46)rgb=color*sqrt(light)*(.91+.13*texture(tex,vec3(wp.xz*.32,2.)).r);
 if(mat==45)rgb=color*sqrt(light)*(.94+warmWindows*.46);
 float coverage=perforated?smoothstep(.214,.679,tx.a):1.;
 fragColor=vec4(landscape(rgb,-V,d),coverage);
}`
export const screenVs=`
precision highp float;
in vec3 position;
in vec2 uv;
out vec2 tap;
void main(){tap=uv;gl_Position=vec4(position.xy,0.99999995,1.);}`
export const skyFs=`
precision highp float;
in vec2 tap;
out vec4 fragColor;
uniform mat4 rayView;
`+atmosphere+`
void main(){
 vec3 ray=normalize((rayView*vec4(tap*2.-1.,1.,1.)).xyz);
 vec3 color=air(ray);
 float d=max(dot(ray,sunDir),0.);
 vec2 plane=(ray.xz/max(ray.y+.065,.075))*.64;
 plane.x+=clockT*.008;
 float cloud=noise2(plane*1.6)*.53+noise2(plane*3.8)*.249+noise2(plane*8.5)*.13+noise2(plane*19.)*.071+noise2(plane*44.)*.02;
 cloud=smoothstep(.46,.77,cloud)*smoothstep(.018,.335,ray.y)*.54;
 color=mix(color,mix(vec3(1.,.97,.9),vec3(.788,.515,.496),evening),cloud);
 color+=vec3(1.,.737,.42)*(pow(d,54.)*.53+pow(d,320.)*.77+smoothstep(.99968,.999875,d)*1.2)*(1.-evening);
 color=mix(color,horizon,smoothstep(.05,-.10,ray.y));
 fragColor=vec4(color,1.);
}`
export const bloomFs=`
precision highp float;
uniform sampler2D sceneTx;
uniform vec2 direction;
uniform float extract;
in vec2 tap;
out vec4 fragColor;
void main(){
 vec3 c=vec3(0.);
 for(int i=-5;i<=5;i++){
  vec3 s=texture(sceneTx,tap+float(i)*direction).rgb;
  float hi=max(max(s.r,s.g),s.b);
  c+=s*mix(1.,smoothstep(.76,1.18,hi),extract)*exp(float(-i*i)*.088);
 }
 fragColor=vec4(c*.171,1.);
}`
export const filmFs=`
precision highp float;
precision highp sampler2D;
uniform sampler2D sceneTx,depthTx,glowTx;
uniform vec2 pixel,lens,sunScreen,clipAB;
uniform float glare,evening,goldHour,contrast,softness,ssao;
in vec2 tap;
out vec4 fragColor;
float rnd(vec2 p){return fract(52.982*fract(.06711056*p.x+.00583715*p.y));}
float h(vec2 xy){return clipAB.x/(clipAB.y-texture(depthTx,xy).r);}
vec3 pos(vec2 xy){float d=h(xy);return vec3((xy*2.-1.)*lens,-1.)*d;}
float ao(vec3 p){
 vec3 v0=pos(tap+vec2(pixel.x,0))-p,v1=p-pos(tap-vec2(pixel.x,0));
 vec3 v2=pos(tap+vec2(0,pixel.y))-p,v3=p-pos(tap-vec2(0,pixel.y));
 vec3 N=normalize(cross(abs(v0.z)<abs(v1.z)?v0:v1,abs(v2.z)<abs(v3.z)?v2:v3));
 float r=rnd(gl_FragCoord.xy)*6.283185;
 vec2 v=vec2(cos(r),sin(r));
 float sum=0.;
 float span=clamp(245./-p.z,3.,76.);
 float radius=min(1.45,.465-p.z*.056);
 for(int i=0;i<12;i++){
  float j=(float(i)+1.)/12.;
  vec3 P=pos(tap+v*pixel*(2.+span*j*j));
  vec3 D=P-p;
  float d=length(D);
  sum+=max(0.,dot(D,N)/max(d,.000001)-.093)*max(0.,1.-d/radius);
  v=mat2(-.7374,.6755,-.6755,-.7374)*v;
 }
 return clamp(sum*.109,0.,.47)*(1.-smoothstep(44.,95.,-p.z));
}
void main(){
 vec3 p=pos(tap);
 vec3 c=texture(sceneTx,tap).rgb;
 if(ssao>0.&&p.z>-96.)c*=1.-ao(p)*ssao;
 c+=texture(glowTx,tap).rgb*softness;
 if(glare>.001){
  vec2 d=sunScreen-tap;
  float rad=length(d*lens);
  float light=0.;
  vec2 stepD=d*.029;
  vec2 q=tap+stepD*rnd(gl_FragCoord.xy);
  for(int j=0;j<18;j++){
   float z=texture(depthTx,q).r;
   light+=smoothstep(.99939,.999927,z);
   q+=stepD;
  }
  c+=vec3(1.,.692,.304)*(.009*light+.055)*glare*exp(-rad*3.6);
 }
 vec2 t=tap-.5;
 c=c*(1.-.32*dot(t,t));
 c=(c-.44)*contrast+.44;
 vec3 low=vec3(.018,.023,.038);
 c=max(c,vec3(0.));
 c+=low*(1.-smoothstep(vec3(.025),vec3(.39),c));
 c=mix(c,vec3(.82)+.18*(1.-exp(-max(vec3(0.),c-.82)*5.555)),step(.82,c));
 c+=vec3((rnd(gl_FragCoord.xy)-.5)*.0085);
 fragColor=vec4(clamp(c,0.,1.),1.);
}`
export const depthFs=`
precision highp float;
precision highp int;
precision highp sampler2DArray;
uniform sampler2DArray tex;
flat in int mat;
in vec2 coord;
out vec4 fragColor;
void main(){
 if((mat>=25&&mat<=34)||mat==47){
  bool needle=mat==28&&coord.x>1.5;
  float layer=needle?15.+floor(coord.x*.5+.125):float(mat);
  if(texture(tex,vec3(coord,layer)).a<(needle?.306:.424))discard;
 }
 if(mat==21||mat==22||mat==35||mat==42||mat==43||mat==45)discard;
 fragColor=vec4(1.);
}`
