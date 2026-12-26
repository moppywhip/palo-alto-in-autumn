import {Frame,segment,up,unit} from './mesh.js'
import {M,pi,TAU,abs,atan2,clamp,cos,sin,hypot,min,max,ceil,floor,smooth,rng,mix,rail,cream,gold,tint} from './palette.js'
import {sign} from './atlas.js'

class Passage{
 constructor(x,z,X,Z,street){
  Object.assign(this,{x,z,X,Z,street})
  this.angle=atan2(Z-z,X-x);this.U=cos(this.angle);this.V=sin(this.angle)
  this.length=hypot(X-x,Z-z)
  this.lowL=this.at(-214);this.lowR=this.at(-153)
 }
 at(x,t=0){return (x-this.x+this.V*t)/this.U}
 pos(u,t){return[this.x+this.U*u-this.V*t,this.z+this.V*u+this.U*t]}
 local(x,z){const A=x-this.x,B=z-this.z;return [A*this.U+B*this.V,-A*this.V+B*this.U]}
 y(u){return -5.785*smooth(1,this.lowL,u)*smooth(this.length-8,this.lowR,u)}
 inside(x,z,extra=0){
  if(x<this.x-8-extra||x>this.X+8+extra||z<this.z-12-extra||z>this.Z+12+extra)return false
  const [u,t]=this.local(x,z)
  return u>=0&&u<=this.length&&abs(t)<10.56+extra
 }
}
export const portals=[new Passage(-302,829.72,-78,973.08,'Embarcadero Road'),new Passage(-303,0,-96,0,'University Avenue')]
export const isOver=x=>x>-204&&x<-163
export const passageAt=(x,z)=>portals.find(p=>p.inside(x,z))||null
export function pavementHeight(portal,x,z){
 const [u,t]=portal.local(x,z)
 return portal.y(u)+(abs(t)>6.8?.148:0)
}
function incline(b,p,level){
 const f=new Frame(b,p.x,p.z,p.angle)
 const n=ceil(p.length/2.25),du=p.length/n
 const surface=(a,k,t,Y)=>f.p(a,p.y(a)+Y,t)
 const dark=0x414940
 const road=0x56565e
 for(let i=0;i<n;i++){
  let a=du*i,k=a+du,h=p.y(a),H=p.y(k)
  const sn=unit(-(H-h)*f.u,du,-(H-h)*f.v)
  const plate=(s,t,y,c,m,scale=5,ao=1)=>b.quad(f.p(a,h+y,t),f.p(k,H+y,t),f.p(k,H+y,s),f.p(a,h+y,s),c,m,sn,[a/scale,-t/scale,k/scale,-s/scale],ao)
  plate(-6.82,6.82,.003,road,M.ROAD,6.2)
  for(let d of [-1,1]){
   const strip=(s,t,y,...args)=>plate(d===1?s:-t,d===1?t:-s,y,...args)
   strip(.066,.173,.017,0xe5bb6a,M.WHITELINE)
   strip(6.4,6.51,.017,0xe4dcc8,M.WHITELINE)
   if((i%4)===0)strip(3.24,3.35,.018,0xe4dcc8,M.WHITELINE)
   strip(6.785,10.58,.148,0xd6cbb7,M.CONCRETE,4.5)
   strip(6.789,7.026,.16,0xded1b7,M.STONE)
   if(level>=1)strip(7.021,7.186,.158,0xd49338,M.WHITELINE)
   const inward=[f.v*d,0,-f.u*d]
   const face=(t,y,Y,c,m=0,o=1)=>b.quad(f.p(a,h+y,d*t),f.p(k,H+y,d*t),f.p(k,H+Y,d*t),f.p(a,h+Y,d*t),c,m,inward,[a/3,0,k/3,(Y-y)/3],o)
   face(6.789,-.033,.158,0xa1978e,M.CONCRETE,[.63,.63,1,1])
   if(a<1||k>p.length-4)continue
   const z=d*10.54,top=.184
   const underShade=smooth(p.lowL-4,p.lowL+25,a)*smooth(p.lowR+9,p.lowR-20,a)
   b.quad(f.p(a,h-.04,z),f.p(k,H-.04,z),f.p(k,top,z),f.p(a,top,z),0xc6b9a2,M.CONCRETE,inward,[a/3,h/3,k/3,.01],[.61,.61,1,1])
   if(h<-.66){
    face(10.522,.155,.529,0x877565,M.STONE,[.72,.72,1,1])
    face(10.51,.53,.58,0xe3d8ba)
   }
   if(h<-2.71){
    // Bands of glazed ceramic follow the slope and turn into a line of foothills.
    face(10.514,1.096,2.304,0xf1d392,M.STUCCO)
    const colors=[0xc98c4b,0x658583,0x3c685a,0x2e5049]
    for(let j=0;j<4;j++){
     const z=d*(10.506-.009*j)
     const fx=x=>2.056-j*.235+.107*sin(x*.303+j*1.9)+.098*cos(x*.167-.76*j)+.066*sin(x*1.75+3.*j)
     b.quad(f.p(a,h+1.09,z),f.p(k,H+1.09,z),f.p(k,H+fx(k),z),f.p(a,h+fx(a),z),colors[j],M.STUCCO,inward)
    }
    if(level>0){
     face(10.47,1.028,1.109,0xb47146,M.BRICK)
     face(10.47,2.3,2.379,0xb47146,M.BRICK)
     f.beam([a,h+.965,d*10.16],[k,H+.965,d*10.16],.065,.065,0x69716b,M.METAL)
     f.pipe([a,h+.971,d*10.533],[a,h+.971,d*10.147],.038,rail)
    }
   }
   const x=f.p(a,0,z)[0]
   if(x<-205||x>-161){
    f.box(a+du/2,.227,z,du,.291,.29,0xab9b85,M.CONCRETE)
    f.box(a+du/2,.422,z,du,.117,.346,0xe0d3bb,M.STONE)
    for(let y of [.66,1.31])f.box(a+du/2,y,z,du,.068,.069,dark,M.METAL)
    f.box(a,.873,z,.091,.873,.092,dark,M.METAL)
    if(level===2)for(let j=1;j<11;j++)f.box(a+j*du/11,.95,z,.023,.831,.023,dark,M.METAL)
   }
  }
 }
 // The ceiling and parapets follow the skew crossing, in the global x/z frame.
 const lo=-203.22,hi=-163
 const center=(x,t=0)=>p.pos(p.at(x,t),t)[1]
 const edge=(x,y,t)=>[x,y,center(x,t)]
 const low=-.754
 for(const d of [-1,1]){
  const x=d<0?lo:hi
  let q=new Frame(b,x,center(x),-pi*d/2),wid=21.53/p.U
  q.box(0,-.278,0,wid,.94,.492,0xa59985,M.CONCRETE)
  q.box(0,.412,0,wid,.714,.361,0xcaba9e,M.STONE)
  q.box(0,.838,0,wid+.22,.155,.49,0xe6d5be,M.STONE)
  q.box(0,1.216,0,wid,.081,.099,rail,M.METAL)
  const count=ceil(wid/2.09)
  for(let j=0;j<=count;j++)q.box(-wid/2+wid*j/count,1.066,0,.068,.446,.078,rail,M.METAL)
  q.box(0,.073,.294,6.54,1.056,.137,0x39514d,M.METAL)
  sign(q,0,.073,.369,6.22,.794,d<0?'PALO ALTO':p.V?'EMBARCADERO  ROAD':'STANFORD   •   CALTRAIN',cream,'Narrow',550,11)
  for(let side of [-1,1]){
   q.box(side*(wid*.5+.24),-.298,0,1.12,2.68,1.185,0xaea187,M.CONCRETE)
   q.box(side*(wid*.5+.24),1.094,0,1.41,.269,1.421,0xddccaa,M.STONE)
   q.box(side*3.89,-.11,.31,.948,.617,.112,0xf1b84a)
   sign(q,side*3.89,-.11,.383,.968,.381,"14′ 6″",0x231e1b,'Narrow',640,6)
  }
 }
 b.quad(edge(lo,low,10.56),edge(hi,low,10.56),edge(hi,low,-10.56),edge(lo,low,-10.56),0x8c7b6a,M.CONCRETE,[0,-1,0],[0,0,9,6],.79)
 b.quad(edge(lo,.115,10.63),edge(-182.79,.115,10.63),edge(-182.79,.115,-10.63),edge(lo,.115,-10.63),0x7f7c72,M.GRAVEL,up)
 const base=new Frame(b)
 for(let x=-201.5;x<hi;x+=2.246){
  base.box(x,-.834,center(x),.345,.191,21.43/p.U,0x7b6956,M.CONCRETE)
 }
 for(let j=0;j<6;j++)for(const t of [-8.61,8.61,-2.94,2.94]){
  let x=lo+2.76+(hi-lo-5.52)*j/5
  base.box(x,-.977,center(x,t),1.66,.057,.4,0x4c5653,M.METAL)
  base.box(x,-1.014,center(x,t),1.49,.044,.314,0xffdc96,M.GLOW)
 }
 // Spandrel wall through the separation between tracks and the carriageway.
 for(let side of [-1,1]){
  const t=10.533*side
  b.quad(edge(lo,-1.2,t),edge(hi,-1.2,t),edge(hi,.146,t),edge(lo,.146,t),0xb6aa96,M.STUCCO)
 }
}
export const railCenter=-194.56
function railway(b,z,level){
 const f=new Frame(b,railCenter,z,pi/2)
 const ballast=0x82796e,steel=0x574f45
 let station=(z<-11&&z>=-148)||(z>13&&z<115)
 f.flat(0,.13,0,36.02,11.39,ballast,M.GRAVEL)
 for(let t of [-2.32,2.32]){
  if(level>0)for(let j=0;j<54;j++)f.box(-18+j*2/3,.158,t,.229,.09,2.852,0x716b62,M.CONCRETE,19)
  for(let s of [-.72,.72]){
   f.box(0,.228,t+s,36,.13,.089,steel,M.METAL,31)
   f.flat(0,.296,t+s,36,.11,0xb9b3ac,M.CHROME)
  }
  for(let y of [6.31,7.25])f.box(0,y,t,36,.022,.025,0x413d35)
 }
 for(let t of [-5.51,5.51]){
  if(z>1382&&z<1426)continue
  if(station&&z<-28){
   f.box(0,.248,t*1.158,36,.314,4.58,0xb3aa9d,M.CONCRETE)
   f.flat(0,.409,t*.84,36,.592,0xe9b339,M.STONE)
  }else{
   f.box(0,.281,t,36,.225,.216,0xa2a093,M.CONCRETE)
   if(level>0){
    f.front(0,1.318,t,36,1.992,0x6f7167,M.FENCE,[0,0,14,.78])
    f.box(0,2.294,t,36,.041,.044,rail,M.METAL)
    for(let j=1;j<12;j++)f.box(-18+3*j,1.35,t,.073,2,.071,rail,M.METAL)
   }
  }
  f.box(-18,4.156,t,.167,7.943,.183,0x77695a,M.METAL)
  f.beam([-18,6,t],[-18,7.862,t*.61],.098,.123,0x665c52,M.METAL)
 }
 f.box(-18,7.896,0,.171,.237,11.55,0x81796f,M.METAL)
 for(let t of [-2.32,2.32])f.box(-18,7.099,t,.079,1.653,.077,0x46413d,M.METAL)
}
export function addPassages(insert){
 for(let p of portals)insert((p.x+p.X)/2,(p.z+p.Z)/2,incline,p,p.length/2+9)
 for(let z=-450;z<1660;z+=36)insert(railCenter,z,railway,z,19)
}
