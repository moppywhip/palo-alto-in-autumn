// Cubic reprojection using paired centre taps. Preserve fine stationary
// edges such as the theatre's reader board and the overhead wires.
inline float3 historySample(texture2d<half> past,float2 uv,constant Frame& f){
 float2 grid=uv*f.viewRect.xy-.5f;
 float2 t=fract(grid);
 float2 w0=t*(-.5f+t*(1.f-.5f*t));
 float2 w1=1.f+t*t*(-2.5f+1.5f*t);
 float2 w2=t*(.5f+t*(2.f-1.5f*t));
 float2 w3=t*t*(-.5f+.5f*t);
 float2 mid=w1+w2;
 float2 s=floor(grid)+.5f;
 float2 a=(s-1.f)*f.viewRect.zw,b=(s+w2/mid)*f.viewRect.zw,c=(s+2.f)*f.viewRect.zw;
 float3 sum=float3(past.sample(linearClamp,b).rgb)*(mid.x*mid.y);
 sum+=float3(past.sample(linearClamp,float2(a.x,b.y)).rgb)*(w0.x*mid.y);
 sum+=float3(past.sample(linearClamp,float2(c.x,b.y)).rgb)*(w3.x*mid.y);
 sum+=float3(past.sample(linearClamp,float2(b.x,a.y)).rgb)*(mid.x*w0.y);
 sum+=float3(past.sample(linearClamp,float2(b.x,c.y)).rgb)*(mid.x*w3.y);
 return max(0.f,sum/(mid.x+(w0.x+w3.x)*mid.y));
}

// Shape density in perceptual space. A shared toe keeps low-chroma
// detail in clothing and bark. Compress the three highlight channels
// gently into ivory while preserving the hue of a painted sign.
inline float3 printFilm(float3 linear,constant Frame& f){
 float dusk=f.mood.x,gold=f.mood.y*(1.f-dusk);
 float3 light=max(0.f,linear*f.film.x);
 float3 x=sqrt(light+float3(.000002f));
 float Y=luma(x);
 float foot=1.f-smoothstep(.036f,.425f,Y);
 float body=smoothstep(.076f,.416f,Y)*(1.f-smoothstep(.634f,1.12f,Y));
 float top=smoothstep(.439f,1.41f,Y);
 // Slightly cool skylit shadows with a warm bounce in the mid tones.
 float3 low=float3(.027f,.037f,.054f)+float3(.004f,.003f,.011f)*dusk;
 float3 high=float3(1.022f,1.004f,.974f);
 float3 gain=mix(float3(.938f,1.001f,1.08f),high,smoothstep(.081f,.633f,Y));
 x*=gain;
 x=x*(1.113f+.088f*body-.048f*dusk)-(.056f-.013f*dusk);
 x+=low*(1.f-smoothstep(float3(.001f),float3(.32f),x))+.018f*foot;
 float tone=luma(x);
 x=mix(float3(tone),x,1.083f+.036f*body-.12f*top-.096f*foot-.043f*gold);
 // The halation is already in linear light. Do not clip isolated lamps.
 float3 knee=float3(.652f,.634f,.616f);
 float3 d=max(x-knee,0.f);
 float3 span=1.f-knee;
 return min(x,knee)+span*(1.f-exp(-d/span));
}
