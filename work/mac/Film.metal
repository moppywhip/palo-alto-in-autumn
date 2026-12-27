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

inline float3 printFilm(float3 linear,constant Frame& f){
 // Soft film shoulder and a dark toe with slightly cool open shadows.
 float3 x=max(linear,0.f)*float3(1.012,1.017,1.042)*f.film.x;
 float Y=luma(x);
 float shoulder=smoothstep(.31f,4.2f,Y);
 x=mix(x,float3(Y),.221f*shoulder);
 float3 c=sqrt(x+.000006f);
 c=c*(1.107f-.123f*f.mood.x)-.043f+.041f*f.mood.x;
 float3 toe=1-smoothstep(float3(.006),float3(.267),c);
 c+=toe*float3(.026,.031,.038);
 float3 over=max(c-.68f,0.f);
 c=min(c,.68f)+.32f*(1-exp(-over*3.125f));
 float tone=luma(c);
 c=mix(float3(tone),c,1.043f-.13f*smoothstep(.714f,.994f,tone));
 return c;
}
