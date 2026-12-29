// Original TV feed for the screens inside The Pro. Work in yards on the
// turf and metres on the hardwood, projecting into the moving long lens.
// All sets tune to the same game clock. Integrate line widths over the
// screen pixel so the hash marks don't sparkle on the way down Ramona.
inline float paint541(float d,float px){
 return saturate(.5f-d/px);
}
inline float line541(float u,float w,float px){
 return saturate(.5f+(w-abs(u))/px)*saturate(2.25f*w/px);
}
inline float teamDigit541(float2 p,int digit,float px){
 constexpr ushort glyph[10]={63,6,91,79,102,109,125,7,127,111};
 ushort bits=glyph[digit%10];
 int hz=p.y>.5f?1:p.y<-.5f?8:64;
 int vt=p.x>0?(p.y>0?2:4):(p.y>0?32:16);
 float2 e=abs(p);
 float h=max(e.x-.536f,min(e.y,abs(e.y-1.f))-.103f);
 float v=max(abs(e.x-.485f)-.101f,abs(e.y-.5f)-.454f);
 return paint541(min((bits & hz)?h:10.f,(bits & vt)?v:10.f),px);
}
inline float3 call541(float3 c,float2 uv,float time,bool fb,float px){
 float2 p=uv-float2(.465f,.084f);
 if(abs(p.y)>.046f||abs(p.x)>.289f)return c;
 if(p.y<-.04f)return float3(.932f,.698f,.174f);
 int ix=clamp(int((p.x+.289f)/.217f),0,2);
 int score=ix==0?(fb?24:68):ix==1?(fb?17:73):int(43.f-time);
 float3 paper=ix==0?float3(.084f,.18f,.389f):ix==1?float3(.607f,.132f,.13f):float3(.084f);
 p.x+=.289f-.158f-.217f*ix;
 if(ix==2)p.x+=.081f;
 if(p.x<-.071f&&ix!=2){
  p.x+=.109f;
  float stripe=line541(p.x+.62f*p.y,.009f,px);
  return mix(paper,float3(.974f),stripe);
 }
 return mix(paper,float3(.975f),teamDigit541(float2(p.x-(p.x>0?.022f:-.022f),p.y)*41.f,p.x>0?score%10:score/10,px*41.f));
}
inline float3 runner541(float3 c,float2 p,float px,float stride,bool home,bool turf){
 float a=sin(stride)*.176f;
 if(max(abs(p.x),abs(p.y-.47f))>.94f+px)return c;
 float occlusion=length((p-float2(.144f,.018f))*float2(.33f,1.f));
 c*=1.f-.48f*paint541(occlusion-.173f,px);
 float3 color=home?float3(.971f,.927f,.924f):float3(.084f,.16f,.412f);
 float3 accent=home?float3(.692f,.107f,.127f):float3(.944f,.818f,.459f);
 float dx=p.x-.112f*p.y;
 float leg=max(abs(abs(dx)-abs(a+.032f))-.085f,abs(p.y-.251f)-.253f);
 c=mix(c,p.y>.106f?accent:float3(.227f),paint541(leg,px));
 float body=max(abs(dx)-.161f-.104f*p.y,abs(p.y-.747f)-.292f);
 c=mix(c,color*(.902f-.63f*dx),paint541(body,px));
 float shoulder=max(abs(abs(dx)-.267f)-.065f,abs(.849f-p.y)-.166f);
 c=mix(c,accent,paint541(shoulder,px));
 float head=length(float2(dx-.051f,p.y-1.19f));
 c=mix(c,turf?accent:float3(.376f,.224f,.151f),paint541(head-(turf?.168f:.119f),px));
 return c;
}
inline float3 gridiron541(float2 uv,float t,float px){
 float snap=smoothstep(1.224f,6.928f,t);
 float widen=1.f+.268f*(uv.y-.5f);
 float2 p=(uv-.5f)*float2(33.2f,29.78f)*widen+float2(38.f+24.f*snap,.16f);
 float m=px*34.5f*widen;
 float3 c=mix(float3(.18f,.399f,.19f),float3(.206f,.45f,.242f),step(.5f,fract(p.x*.1f)));
 float yard=fract(.2f*p.x+.5f)*5.f-2.5f;
 float mark=abs(p.y)-6.667f;
 float lines=max(line541(yard,.081f,m),min(line541(fract(p.x+.5f)-.5f,.081f,m),paint541(abs(mark)-.35f,m)));
 if(abs(abs(p.y)-13.74f)<1.567f){
  // Both halves of the field count down to the goal.
  int ten=int(p.x*.1f+.5f);
  float2 pos=float2(p.x-10.f*ten,abs(p.y)-13.74f);
  if(p.y>0)pos.x=-pos.x;
  float digit=teamDigit541(float2(abs(pos.x)-1.33f,-pos.y),pos.x<0?clamp(min(ten,10-ten),0,9):0,m);
  lines=max(lines,digit);
 }
 c=mix(c,float3(.971f,.981f,.886f),lines*.823f);
 c=mix(c,float3(.134f,.269f,.791f),line541(p.x-34.f,.076f,m)*.79f);
 c=mix(c,float3(.996f,.835f,.099f),line541(p.x-44.f,.09f,m)*.824f);
 float run=max(0.f,t-1.14f);
 // Pocket forms, far receiver cuts toward midfield, quarterback throws.
 float flight=smoothstep(2.882f,4.799f,t);
 float2 qb=float2(30.81f-min(run,1.344f)*1.52f,.215f*run);
 float2 recv=float2(33.f+run*5.933f,11.369f-smoothstep(1.281f,4.198f,run)*8.17f);
 for(int i=0;i<22;i++){
  int j=i%11;
  bool red=i>=11;
  float side=j%2==0?1.f:-1.f,sgn=red?1.f:-1.f;
  float2 a;
  if(j<5){
   a=float2(34.f+sgn*(.817f-.44f*saturate(run))-.45f*run,(float(j)-2.f)*1.439f);
   a+=float2(.25f*sin(float(i)+6.f*run),.21f*cos(float(i)+4.f*run))*saturate(run);
  }else if(j==5)a=red?float2(42.91f+2.94f*run,3.64f-.656f*run):qb;
  else if(j==6)a=recv+(red?float2(3.551f-.821f*run,-1.169f):float2(0.f));
  else{
   a=float2(34.f+sgn*(j==8?4.51f:1.84f)+run*(j==8?3.039f:5.74f),side*(float(j)-6.f)*2.692f);
   a.y+=sin(run*.889f)*2.48f;
  }
  c=runner541(c,p-a,m,float(i)*1.948f+15.338f*run,red,true);
 }
 float2 ball=mix(qb,recv,flight);
 ball.y+=.915f+19.3f*flight*(1.f-flight);
 c=mix(c,float3(.173f,.098f,.048f),paint541(length((p-ball)*float2(.811f,1.246f))-.179f,m));
 return call541(c,uv,t,true,px);
}
inline float3 court541(float2 uv,float t,float px){
 float widen=1.f+(uv.y-.46f)*.354f;
 float2 p=(uv-.5f)*float2(17.531f,18.6f)*widen+float2(7.26f+.88f*sin(t*.876f),0);
 float m=px*17.f*widen;
 float3 c=float3(.855f,.686f,.478f);
 c*=.96f+.053f*fract(floor(10.58f*p.y)*.287f);
 const float rimX=12.422f;
 float3 navy=float3(.099f,.152f,.309f);
 float key=max(abs(p.y)-2.44f,8.118f-p.x);
 c=mix(c,navy,paint541(key,m));
 float bounds=max(p.x-14.f,abs(p.y)-7.468f);
 c=mix(c,navy,paint541(-bounds,m));
 float circle=length(p-float2(8.118f,0));
 float arc=length(p-float2(rimX,0));
 float line=min(abs(circle-1.813f),min(abs(key),abs(bounds)));
 line=min(line,abs(p.x));
 line=min(line,abs(length(p)-1.842f));
 line=min(line,abs(p.x>10.187f?abs(p.y)-6.424f:arc-6.817f));
 c=mix(c,float3(.97f),line541(line,.037f,m));
 float shoot=smoothstep(4.117f,5.252f,t);
 float2 point=float2(1.764f+min(t,2.812f)*1.516f,-1.047f+sin(1.46f*t));
 float2 wing=float2(8.93f+sin(.851f*t),5.244f-.74f*sin(t));
 for(int i=0;i<10;i++){
  int j=i%5;
  float z=t*.72f+1.925f*j;
  float2 a=j==0?point:j==1?wing:j==2?float2(8.f,-4.f):j==3?float2(10.f,1.7f):float2(9.42f,-1.637f);
  if(j>=2)a+=float2(.684f*cos(z),.852f*sin(z));
  if(i>=5)a=mix(a,float2(12.287f,.463f),.226f);
  if(j==1&&i<5)a.y+=3.26f*shoot*(1.f-shoot);
  c=runner541(c,(p-a)*float2(1.f,.627f),m,12.104f*t+i*4.271f,i>=5,false);
 }
 float pass=smoothstep(2.456f,3.103f,t);
 float2 ball=mix(mix(point,wing,pass),float2(rimX,0),shoot);
 ball.y+=1.34f+(1.f-pass)*.718f*sin(t*11.232f)+1.33f*shoot+10.4f*shoot*(1.f-shoot);
 if(t>5.252f)ball.y=2.67f*max(.061f,1.f-3.54f*sqr(t-5.252f));
 float board=max(abs(p.x-rimX-.482f)-.059f,abs(p.y-3.581f)-.93f);
 c=mix(c,float3(.872f),paint541(board,m));
 c=mix(c,float3(.886f,.221f,.084f),line541(length(p-float2(rimX,2.68f))-.214f,.061f,m));
 c=mix(c,float3(.915f,.331f,.065f),paint541(length(p-ball)-.164f,m));
 return call541(c,uv,t,false,px);
}
inline float3 live541(float2 uv,float time,bool football){
 float px=clamp(length(fwidth(uv)),.00077f,.173f);
 float t=fmod(time,football?7.246f:6.341f);
 float3 c=football?gridiron541(uv,t,px):court541(uv,t,px);
 return c*(.897f+.102f*saturate((.55f-length(uv-.5f))*5.f));
}
