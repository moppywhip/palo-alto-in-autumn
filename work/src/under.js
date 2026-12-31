import {atDepot,aboveDepot,subway as depotCut} from './depotPlan.js'
import {inCamino,camino,caminoScene,overCamino} from './caminoCut.js'
import {palmScene} from './palmDrive.js'
import {subway,subwayLip} from './subway.js'
import {almaAtStation} from './almaBridge.js'
import {subwayWest,subwayEast,stationGaps,coverLine,rampAt} from './stationPlan.js'
import {tunnel,withinHomer} from './homerPlan.js'
import {Frame,segment,up,unit} from './mesh.js'
import {M,pi,TAU,abs,atan2,clamp,cos,sin,hypot,min,max,ceil,floor,smooth,rng,mix,rail,cream,gold,tint} from './palette.js'
import {trackLine} from './track.js'
import {calUnderAt,overCalUnder} from './calUnderPlan.js'
import {circleIslands,lip,flatStart} from './almacircle.js'
import {sign} from './atlas.js'

class Passage{
 constructor(x,z,X,Z,street){
  Object.assign(this,{x,z,X,Z,street})
  this.angle=atan2(Z-z,X-x);this.U=cos(this.angle);this.V=sin(this.angle)
  this.length=hypot(X-x,Z-z)
  this.west=z===0?subwayWest:-205.893
  this.east=z===0?subwayEast:-163
  this.lowL=this.at(this.west-(z===0?1.821:9.72));this.lowR=this.at(z===0?-170:-153)
  // Keep a level apron from High past the shops. East of Alma the
  // frontage roads wrap around the descending lanes on both sides.
  this.apron=z===0?this.at(flatStart):this.length-8
  this.wallEnd=z===0?this.at(flatStart):this.length-4.38
 }
 at(x,t=0){return (x-this.x+this.V*t)/this.U}
 pos(u,t){return[this.x+this.U*u-this.V*t,this.z+this.V*u+this.U*t]}
 local(x,z){const A=x-this.x,B=z-this.z;return [A*this.U+B*this.V,-A*this.V+B*this.U]}
 y(u){return -5.785*smooth(1,this.lowL,u)*smooth(this.apron,this.lowR,u)}
 inside(x,z,extra=0){
  if(x<this.x-8-extra||x>this.X+8+extra||z<this.z-12-extra||z>this.Z+12+extra)return false
  const [u,t]=this.local(x,z)
  return u>=0&&u<=this.length&&abs(t)<10.56+extra
 }
}
export const portals=[new Passage(-302,829.72,-78,973.08,'Embarcadero Road'),new Passage(-303,0,-96,0,'University Avenue')]
export const isOver=(x,z=900)=>z>2400?overCalUnder(x,z):x< -318?overCamino(x,z):z< -92?aboveDepot(x,z):abs(z)<110?x>subwayWest-.041&&x<subwayEast+.026&&abs(z)<=coverLine:z>784&&x> -205.995&&x< -163
export const passageAt=(x,z)=>z>2400?calUnderAt(x,z):x< -318?(inCamino(x,z)?camino:null):withinHomer(x,z)?tunnel:atDepot(x,z)?depotCut:rampAt(x,z)||portals.find(p=>p.inside(x,z))||null
export function pavementHeight(portal,x,z){
 if(portal.grade)return portal.grade(x,z)
 const [u,t]=portal.local(x,z)
 return portal.y(u)+(abs(t)>(portal.z===0?(x>flatStart?lip(x):subwayLip):6.8)?.148:0)
}
function incline(b,p,level){
 const f=new Frame(b,p.x,p.z,p.angle)
 const end=p.z===0?p.apron:p.length,n=ceil(end/2.25),du=end/n
 const gaps=p.z===0?stationGaps().map(([a,c])=>[p.at(a),p.at(c)]):[]
 const ends=[...Array.from({length:n+1},(_,i)=>i*du),...gaps.flat()].sort((a,b)=>a-b)
 const dark=0x414940
 const uni=p.z===0
 const road=uni?0x8d8883:0x56565e,curb=uni?subwayLip:6.789,delta=curb-6.789
 const mid=uni?1.037:.066
 for(let i=0;i<ends.length-1;i++){
  let a=ends[i],k=ends[i+1],du=k-a,h=p.y(a),H=p.y(k)
  if(du<.0005)continue
  const sn=unit(-(H-h)*f.u,du,-(H-h)*f.v)
  const plate=(s,t,y,c,m,scale=5,ao=1)=>b.quad(f.p(a,h+y,t),f.p(k,H+y,t),f.p(k,H+y,s),f.p(a,h+y,s),c,m,sn,[a/scale,-t/scale,k/scale,-s/scale],ao)
  plate(-curb-.027,curb+.027,.003,road,M.ROAD,6.2)
  for(let d of [-1,1]){
   const strip=(s,t,y,...args)=>plate(d===1?s:-t,d===1?t:-s,y,...args)
   strip(mid,mid+.107,.017,0xe5bb6a,M.WHITELINE)
   strip(6.4+delta,6.51+delta,.017,0xe4dcc8,M.WHITELINE)
   if((i%4)===0)strip(uni?4.325:3.24,uni?4.435:3.35,.018,0xe4dcc8,M.WHITELINE)
   strip(curb-.004,10.58,.148,0xd6cbb7,M.CONCRETE,4.5)
   strip(curb,curb+.237,.16,0xded1b7,M.STONE)
   if(level>=1&&!uni)strip(7.021,7.186,.158,0xd49338,M.WHITELINE)
   const inward=[f.v*d,0,-f.u*d]
   const face=(t,y,Y,c,m=0,o=1)=>b.quad(f.p(a,h+y,d*t),f.p(k,H+y,d*t),f.p(k,H+Y,d*t),f.p(a,h+Y,d*t),c,m,inward,[a/3,0,k/3,(Y-y)/3],o)
   face(curb,-.033,.158,0xa1978e,M.CONCRETE,[.63,.63,1,1])
   if(a<1||k>p.wallEnd+.151||gaps.some(([x,X])=>a>=x-.0001&&k<=X+.0001))continue
   const z=d*10.54,top=.184
   const offset=uni?3033:0
   b.quad(f.p(a,h-.04,z),f.p(k,H-.04,z),f.p(k,top,z),f.p(a,top,z),0xc6b9a2,M.CONCRETE,inward,[offset+a/3,h/3,offset+k/3,.01],[.61,.61,1,1])
   if(h<-.66){
    face(10.522,.155,.529,0x877565,M.STONE,[.72,.72,1,1])
    face(10.51,.53,.58,0xe3d8ba)
   }
   if(h<-2.71&&p.z!==0){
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
   if(x<p.west-.58||x>p.east-.11){
    f.box(a+du/2,.227,z,du,.291,.29,0xab9b85,M.CONCRETE)
    f.box(a+du/2,.422,z,du,.117,.346,0xe0d3bb,M.STONE)
    if(uni)continue
    for(let y of [.66,1.31])f.box(a+du/2,y,z,du,.068,.069,dark,M.METAL)
    f.box(a,.873,z,.091,.873,.092,dark,M.METAL)
    if(level===2)for(let j=1;j<11;j++)f.box(a+j*du/11,.95,z,.023,.831,.023,dark,M.METAL)
   }
  }
 }
 // The ceiling and parapets follow the skew crossing, in the global x/z frame.
 const lo=p.west,hi=p.east
 const center=(x,t=0)=>p.pos(p.at(x,t),t)[1]
 const edge=(x,y,t)=>[x,y,center(x,t)]
 const low=-.754
 if(uni)subway(b,p,level)
 else for(const d of [-1,1]){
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
 b.quad(edge(lo,low,10.56),edge(hi,low,10.56),edge(hi,low,-10.56),edge(lo,low,-10.56),0x8c7b6a,M.CONCRETE,[0,-1,0],uni?[3001,0,3009,6]:[0,0,9,6],.79)
 b.quad(edge(lo,.115,10.63),edge(p.z===0?-205.109:-182.79,.115,10.63),edge(p.z===0?-205.109:-182.79,.115,-10.63),edge(lo,.115,-10.63),0x7f7c72,M.GRAVEL,up)
 const base=new Frame(b)
 for(let x=lo+1.617;x<hi;x+=2.246){
  base.box(x,-.834,center(x),.345,.191,21.43/p.U,0x7b6956,M.CONCRETE)
 }
 for(let j=0;j<6;j++)for(const t of (uni?[-4.232,4.232]:[-8.61,8.61,-2.94,2.94])){
  let x=lo+2.76+(hi-lo-5.52)*j/5
  base.box(x,-.977,center(x,t),1.66,.057,.4,0x4c5653,M.METAL)
  base.box(x,-1.014,center(x,t),1.49,.044,.314,0xffdc96,M.GLOW)
 }
 // Spandrel wall through the separation between tracks and the carriageway.
 if(!uni)for(let side of [-1,1]){
  const t=10.533*side
  b.quad(edge(lo,-1.2,t),edge(hi,-1.2,t),edge(hi,.146,t),edge(lo,.146,t),0xb6aa96,M.STUCCO)
 }
}
export function addPassages(insert,data,world){
 for(let p of portals)insert((p.x+p.X)/2,(p.z+p.Z)/2,incline,p,p.length/2+9)
 insert(-145,0,circleIslands,null,54)
 caminoScene(insert)
 palmScene(insert)
 almaAtStation(insert)
 trackLine(insert,data,world)
}
