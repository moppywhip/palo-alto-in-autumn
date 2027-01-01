// The youth pitches run across the long fields. All inlaid lines are
// evaluated on one turf surface, including intersections and penalty arcs.
// Integrate the 11 cm stripe across the projected pixel. Take derivatives
// of the coordinates *before* folding them at a line. Using fwidth(abs(d))
// makes a fine line break up when two adjacent pixels straddle its centre.
inline float turfCoverage(float d,float pixel){
 float w=max(.002f,pixel*.564f);
 return saturate(min(.11f,.055f+w-d)/(2.f*w));
}
inline float turfBox(float2 p,float2 halfSize,float2 pixel){
 float2 d=p-halfSize;
 float x=turfCoverage(abs(d.x),pixel.x)*saturate(.5f+(.055f-d.y)/pixel.y);
 float y=turfCoverage(abs(d.y),pixel.y)*saturate(.5f+(.055f-d.x)/pixel.x);
 return max(x,y);
}
// q is in metres from halfway, along and across the direction of play.
inline float mayfieldLines(float2 q,float2 pixel,float2 size,float circle,float spot,
                           float2 penalty,float2 goal,float buildOut){
 float2 corner=size-q;
 float2 box=float2(corner.x,q.y);
 float2 endCap=saturate(.5f+(corner+.055f)/pixel);
 float ink=turfBox(q,size,pixel);
 ink=max(ink,turfCoverage(min(q.x,abs(q.x-buildOut)),pixel.x)*endCap.y);
 float boxes=max(turfBox(box,penalty,pixel),turfBox(box,goal,pixel));
 float r=length(box-float2(spot,0));
 float a=turfCoverage(abs(r-circle),fwidth(r))*saturate(.5f+(box.x-penalty.x)/pixel.x);
 boxes=max(boxes,max(a,turfCoverage(r-.021f,fwidth(r))));
 float cornerRadius=length(corner);
 float flag=turfCoverage(abs(cornerRadius-.918f),fwidth(cornerRadius));
 ink=max(ink,max(boxes,flag)*min(endCap.x,endCap.y));
 float centre=length(q);
 ink=max(ink,turfCoverage(min(centre,abs(centre-circle)),fwidth(centre)));
 // Maintain a trace of the inlaid fibre colour at shallow view angles.
 return pow(ink,.714f);
}

inline void playingFields(float2 uv,thread float3& base,thread float3& n){
 bool south=uv.y>45.f;
 float2 q=south?uv+float2(4.785f,-87.533f):uv;
 float2 st=q+.0024f*float2(q.y,-q.x);
 float2 pixel=max(fwidth(st),float2(.003f));
 float2 k=abs(st);
 float2 size=south?float2(45.66f,27.37f):float2(50.236f,31.944f);
 float white=mayfieldLines(k,pixel,size,9.144f,10.97f,float2(16.42f,20.07f),float2(5.43f,9.13f),200.f);
 float2 youth=float2(k.y,abs(k.x-(south?18.43f:24.315f)));
 float2 smallSize=float2(size.y,south?14.58f:20.49f);
 float yellow=mayfieldLines(youth,pixel.yx,smallSize,7.28f,9.098f,
   south?float2(10.94f,10.94f):float2(12.73f,16.43f),
   south?float2(3.61f,3.64f):float2(5.43f,7.28f),south?8.246f:11.939f);
 // Different fibre lengths, fine rubber granules, and a change in nap
 // between neighbouring 15 ft rolls. Filter each scale separately so
 // the foreground doesn't turn into elongated bands on the far side.
 float px=length(pixel);
 float fine=1.f-smoothstep(.0025f,.014f,px);
 float mid=1.f-smoothstep(.009f,.062f,px);
 float broad=1.f-smoothstep(.06f,.26f,px);
 float pile=noise(uv*float2(61.2f,86.6f))-.5f;
 float crumb=noise(uv.yx*128.2f)-.5f;
 float rake=noise(st*float2(14.1f,21.7f))-.5f;
 float grain=noise(uv*4.21f)-.5f;
 float phase=sin(st.x*.6871f);
 float stripe=.5f+.5f*tanh(phase*11.f);
 float seam=1.f-smoothstep(.001f,.019f,abs(phase));
 float wear=1.f-smoothstep(0.f,3.84f,length(float2((k.x-size.x+1.08f)*1.36f,k.y*.677f)));
 base*=mix(float3(.802f,.860f,1.024f),float3(.847f,.907f,1.070f),stripe);
 base*=1.f+.057f*(noise(uv*.316f)-.5f)-.096f*wear-.053f*seam*mid;
 base=mix(base,float3(.950f,.739f,.264f),yellow*.964f);
 base=mix(base,float3(.961f,.959f,.895f),white*.987f);
 base*=1.f+broad*grain*.061f+mid*rake*.125f+fine*(pile*.264f+crumb*.248f);
 n=normalize(n+float3(pile,0,crumb)*fine*.315f+float3(grain*broad*.048f,0,rake*mid*.136f));
}
