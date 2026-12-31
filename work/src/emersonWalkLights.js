// Painted casings, dark top lights and small leaded panes from the street
// elevations of 1027 and 1035 Emerson. All the glass sits behind the stops.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {unit} from './mesh.js'

const lead=0x615d52,pane=0xa6b7b4
// The lower panes are shaded by cream cafe curtains below a clear
// upper row. Small changes of width and height interrupt the pleats.
export function curtains(q,width,low,high,depth,l,lace=false){
 const fabric=lace?0xabaea6:0xc3c3af
 if(l<2){
  q.front(0,(high+low)/2,depth,width,high-low,fabric,M.FABRIC)
  return
 }
 const w=width/2,n=Math.max(7,2*Math.round(width/.086))
 const y=i=>high-.013*(i%2)-.017*(1-Math.cos(pi*i*6/n))
 const p=(i,j,z=0)=>q.p((i/n-.5)*w*(j?.973:1)*2,j?y(i):low+.006*sin(i),depth+.012*(i%2)+z)
 for(let j=0;j<n;j++){
  const odd=j%2
  const tone=tint(fabric,(odd?.984:.929)-.024*cos(j*.72))
  const a=odd?.087:-.087
  q.b.quad(p(j,0),p(j+1,0),p(j+1,1),p(j,1),tone,M.FABRIC,
   unit(-q.v+q.u*a,.091,q.u+q.v*a),null,[.742,.864,1,.937])
  if(!lace)continue
  const pt=(t,Y)=>q.p((t/n-.5)*width*.973,Y,depth+.015)
  q.b.tri(pt(j,y(j)-.006),pt(j+1,y(j+1)-.006),pt(j+.5,y(j)+.038),tint(tone,1.078),M.FABRIC)
 }
}

function roundel(q,w,h,l){
 const r=Math.min(w,h)*.27
 if(l===2){
  // Lead came around a round centre, with four straight ties to the sash.
  const point=(i,R,d)=>q.p(R*cos(pi*i/8),R*sin(pi*i/8),d)
  for(let i=0;i<16;i++){
   for(let [R,z,c] of [[r+.003,.07,lead],[r,.073,0xc5bca3]])
    q.b.quad(point(i,R,z),point(i+1,R,z),point(i+1,R-.021,z),point(i,R-.021,z),c,M.METAL)
  }
 }
 for(let s of [-1,1]){
  const a=l===2?r:0
  q.front(s*(w/2+a)/2,0,.069,w/2-a,.018,0xb0a58f,M.METAL)
  q.front(0,s*(h/2+a)/2,.069,.018,h/2-a,0xb0a58f,M.METAL)
 }
}

// Eight small upper panes on each dark sash at 1027. A single roundel
// replaces the grid at each of the three banks on 1035 and its upper pair.
export function topLights(f,x,y,w,h,count,l,casing,sash,leaded=false,shade=0){
 const q=f.sub(x,0,0,y),W=w/count,Y=h*.5,line=h*(leaded?.137:.173)
 q.box(0,0,-.066,w+.144,h+.149,.192,casing,M.PLANK)
 for(let i=0;i<count;i++){
  const t=q.sub((i+.5)*W-w/2,0),top=(line+Y)/2,bot=(line-Y)/2
  t.front(0,top,.046,W-.097,Y-line,pane,M.WINDOW)
  t.front(0,bot,.047,W-.097,Y+line,pane,leaded?M.BLINDS:M.WINDOW)
  if(shade===2||shade===1&&i===count-1)
   curtains(t,W-.139,-Y+.054,line-.076,.054,l,true)
  if(!l)continue
  for(let s of [-1,1]){
   t.box((W/2-.039)*s,0,.059,.078,h,.065,sash,M.PLANK,29)
   t.box(0,(Y-.034)*s,.063,W-.121,.068,.068,sash,M.PLANK,29)
  }
  t.box(0,line,.071,W-.098,.059,.079,sash,M.PLANK,29)
  if(leaded)roundel(t.sub(0,0,0,top),W-.11,Y-line-.081,l)
  else{
   for(let u of [-1,0,1])t.front(u*(W-.11)/4,top,.061,.021,Y-line-.055,sash,M.PLANK)
   t.front(0,top,.062,W-.114,.023,sash,M.PLANK)
  }
  if(i)t.box(-W/2,0,.099,.071,h+.018,.081,casing,M.PLANK,29)
 }
 if(!l)return
 for(let s of [-1,1]){
  q.box(s*(w/2+.051),0,.067,.126,h+.164,.162,casing,M.PLANK,29)
  q.box(0,s*(Y+.041),.074,w+.227,.101,.166,casing,M.PLANK,29)
 }
 q.box(0,-Y-.093,.092,w+.303,.063,.222,casing,M.PLANK,31)
 q.box(0,Y+.107,.085,w+.299,.047,.184,tint(casing,1.065),M.PLANK,31)
 if(l===2)q.box(0,-Y-.13,.059,w+.238,.024,.13,tint(casing,.79),M.PLANK,29)
}

export function archedVent(f,y,h,w,l,paint){
 // The outer return reaches the leaning plane of the cross gable at 1027.
 const q=f.sub(0,0,0,y),r=w*.5
 q.box(0,h/2-r/2,-.097,w+.133,h-r,.34,paint,M.PLANK)
 q.arch(0,0,.08,w+.129,h+.071,paint,M.PLANK)
 q.arch(0,0,.089,w,h,0x363633,M.IRON)
 q.box(0,.008,-.021,w+.333,.071,.299,paint,M.PLANK)
 if(!l)return
 for(let i=1;i<=9;i++)q.box(0,(h-r)*i/10,.091,w,.02,.032,tint(paint,.535),M.PLANK,29)
 // Curved stop. The wedge-shaped side pieces are visible from the walk.
 for(let j=0;j<10;j++){
  const p=(a,R,v)=>q.p(R*cos(a*pi/10),h-r+R*sin(a*pi/10),v)
  q.b.quad(p(j,r+.068,.094),p(j+1,r+.068,.094),p(j+1,r,.094),p(j,r,.094),paint,M.PLANK)
  q.b.quad(p(j,r+.068,-.222),p(j+1,r+.068,-.222),p(j+1,r+.068,.094),p(j,r+.068,.094),paint,M.PLANK)
 }
 q.box(0,-.046,-.043,w+.246,.051,.237,tint(paint,.865),M.PLANK)
}

// The fish-scale courses belong only to the crown of the west gable.
// Follow the 19:1 face, holding the lower lip proud of the course below.
export function shingledPeak(loft,l,paint){
 const w=.169,h=.121,y0=5.96,apex=7.805
 const depth=y=>-.116-(y-5.873)/19
 const p=(x,y,d)=>loft.p(x,y,depth(y)+d)
 const half=y=>(apex-y)/1.213
 loft.b.tri(p(-half(y0),y0,.018),p(half(y0),y0,.018),p(0,apex,.018),tint(paint,.941),M.PLANK)
 if(!l)return
 const r=rng(1027)
 for(let j=0;j<15;j++){
  const y=y0+j*h,W=half(y+h*.752)
  for(let i=-9;i<=9;i++){
   const x=(i+j%2*.5)*w
   if(Math.abs(x)+w/2>W)continue
   let tone=tint(paint,r.b(.961,1.041))
   // One board. First build the rectangular upper part, then the small
   // curved lip, including a dark bevel under the exposed bottom edge.
   const v=y+.052,X=x-w/2+.002,R=w/2-.002
   loft.b.quad(p(X,v,.044),p(x+R,v,.044),p(x+R,y+h+.027,.024),p(X,y+h+.027,.024),tone,M.PLANK)
   const arc=(i,d,dy)=>p(x+R*cos(pi*i/4),v-.052*sin(pi*i/4)+dy,d)
   for(let k=0;k<4;k++){
    loft.b.tri(p(x,v,.044),arc(k+1,.044,0),arc(k,.044,0),tone,M.PLANK)
    if(l===2)loft.b.quad(arc(k,.044,0),arc(k+1,.044,0),arc(k+1,.023,-.008),arc(k,.023,-.008),tint(tone,.779),M.PLANK)
   }
  }
 }
}
