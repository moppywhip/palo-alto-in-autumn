// The parking entrances go downhill. The cut in the street survey follows
// the width between the retaining walls. Both grade and mesh include a
// short level part extending past each edge of the cut.
import {M,pi,cos,sin,mix} from './palette.js'
import {guard} from './calBirchJoinery.js'
import {facet} from './willowApproachCraft.js'

const rail=0xc2bfb4,cap=0xe4ddcd,curb=0xbfb29f,steel=0x342f2b
function balusters(q,l,x,d){
 const p=q.sub(x,0),n=Math.ceil(d/1.433)
 for(let i=0;i<=n;i++){
  const z=.067+(d-.131)*i/n
  p.box(0,.878,z,.049,1.038,.049,rail,M.METAL,15)
 }
 if(l){
  const m=l===2?10:5
  for(let i=0;i<n*m;i++){
   if(!(i%m))continue
   const z=.067+(d-.131)*i/(n*m)
   p.box(0,.891,z,.023,.768,.023,rail,M.METAL,15)
  }
 }
 for(let y of [.519,1.271,1.403])p.box(0,y,d/2,.069,.059,d,cap,M.METAL)
}
function gate(q,l,w,y,Y,deep){
 const h=Y-y,r=w/2
 // A narrow top lip and slatted security shutter, seen behind the
 // concrete opening. The grade below it stays outside the walking area.
 q.front(0,y+h/2,-.057,w+.065,h+.142,0x201d1c,M.MATTE)
 for(let i=0;i<5;i++)q.front(0,y+(i+.5)*h/5,0,w,.084,0x49433b,M.METAL)
 if(l){
  const n=Math.ceil(w/(l===2?.144:.218))
  for(let i=0;i<n;i++){
   const a=w*((i+.5)/n-.5)
   q.box(a,y+h/2,.034,.023,h,.029,steel,M.METAL,13)
  }
 }
 for(let s of [-1,1]){
  q.box(s*r,y+h/2,.144,.188,h+.131,.447,curb,M.STUCCO,13)
  q.box(s*(r-.104),y+.22,.312,.034,.331,.069,0xbc8442,M.METAL,31)
 }
 if(deep){
  q.box(0,Y+.211,.279,w+.378,.422,2.135,0xa89678,M.STUCCO,45)
  q.box(0,Y-.025,.746,1.453,.061,.163,0xffd291,M.GLOW,47)
  q.box(0,.243,1.222,w+.275,.278,.211,curb,M.STUCCO,15)
  q.box(0,.396,1.222,w+.304,.046,.233,cap,M.STONE,31)
  const cross=q.sub(-w*.5-.053,1.21,-pi/2)
  balusters(cross,l,0,w+.106)
 }
}
function entry(x,z,a,width,profile,head,deep=false){
 const c=cos(a),s=sin(a),w=width*.5,d=profile.at(-1)[0]
 const passes=[[[-.211,profile[0][1]],profile[0]]]
 for(let i=0;i+1<profile.length;i++)passes.push([profile[i],profile[i+1]])
 passes.push([profile.at(-1),[d+.127,profile.at(-1)[1]]])
 function grade(u,v){
  const x0=(u-x)*c+(v-z)*s,v0=(v-z)*c-(u-x)*s
  if(Math.abs(x0)>w+.092)return null
  for(let [[a,h],[b,H]]of passes){
   if(v0>=a&&v0<=b)return mix(h,H,(v0-a)/(b-a))
  }
  return null
 }
 function draw(f,l){
  const p=f.sub(x,z,a)
  for(let [[a,h],[b,H]]of passes){
   const y=(x,z)=>mix(h,H,(z-a)/(b-a)),u=w+.092
   facet(p,[-u,a,u,a,u,b,-u,b],y,deep?0xab9e89:0x807669,M.CONCRETE)
   if(l&&a>=0&&b<=d){
    const count=Math.ceil((b-a)/2.339)
    for(let j=0;j<count;j++){
     const v=a+(b-a)*(j+.226)/count
     facet(p,[-w,v,w,v,w,v+.022,-w,v+.022],(x,z)=>y(x,z)+.003,0x605c50,M.MATTE)
    }
   }
  }
  const h=deep?.391:.343
  for(let side of [-1,1]){
   const x0=side*(w+.001)
   for(let [[a,y],[b,Y]]of passes){
    const pts=[p.p(x0,y-.044,a),p.p(x0,Y-.044,b),p.p(x0,h,b),p.p(x0,h,a)]
    p.b.quad(...(side<0?pts.reverse():pts),curb,M.STUCCO)
   }
   p.box(x0+side*.113,(h+.091)/2,d/2,.226,h-.091,d+.249,curb,M.STUCCO,side<0?27:23)
   p.box(x0+side*.112,h+.009,d/2,.256,.054,d+.287,cap,M.STONE,31)
   if(deep&&side===1)balusters(p,l,x0+.131,d-.773)
  }
  const bottom=profile.at(-1)[1]
  const wall=p.sub(0,d-.031,pi)
  gate(wall,l,width,bottom,head,deep)
  if(!deep&&l){
   wall.box(0,head-.176,.329,1.118,.136,.066,0xdfd6c0,M.METAL,61)
   for(let j=0;j<9;j++)wall.front((j-4)*.119,head-.176,.367,.042,.095,0x5b5240,M.METAL)
  }
 }
 function block(g,f){
  const p=f.sub(x,z,a)
  for(let i of [-1,1])guard(g,p,w*i,-.124,w*i,d,.069)
  const end=d-(deep?.137:.219)
  guard(g,p,-w,end,w,end,deep?.162:.096)
 }
 return {draw,grade,block,x,z,width,profile}
}

export const eastCourtDrive=entry(-7.889,233.516,pi/2,5.394,[[0,.152],[1.191,.052],[6.218,-.763],[7.046,-.824]],1.465)
export const westCourtDrive=entry(-79.549,210.212,0,5.446,[[0,.152],[1.458,.102],[5.238,-.284],[5.937,-.326]],1.586)
export const birchPlazaDrive=entry(95.564,211.124,0,6.654,[[0,.152],[2.846,-.126],[13.411,-2.216],[17.311,-2.851],[18.958,-3.012]],-.284,true)
