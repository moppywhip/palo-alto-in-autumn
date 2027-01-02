import {atLowell,lowellLimit} from './lowellJunction.js'
import {curbJoint} from './curbJoint.js'
import {connected} from './campusBoundary.js'
import {pit,center as rampCenter} from './calCambridgePit.js'
import {dartmouthPark,terraceCorner} from './collegeTerracePlan.js'
import {courtWell} from './flagshipWell.js'
import {toes} from './riparian.js'
import {limitBar,crescentCorner} from './senecaStops.js'
import {paintCrossing,curvedCorner} from './crosswalk.js'
import {collegeAtBirch} from './calCollegeBirch.js'
import {sideStreetAt} from './calSideStreets.js'
import {parkingPaint} from './avenue.js'
import {T,Frame,segment,Batch,edge,inside,up,bounds} from './mesh.js'
import {pi,TAU,cos,sin,atan2,abs,round,floor,hypot,clamp,max,min,rng,M,blend,tint,autumn,mix} from './palette.js'
import {stringLights} from './breeze.js'
import {carpet} from './leaf.js'
import {passageAt,pavementHeight,isOver} from './under.js'
import {oregonLeafGrade} from './caltrainOregon.js'
import {treeHue} from './forest.js'
export const heights=[.105,0,.139,.119,.154,.127,.124,.128,.153,.145,.162,.278,.105,.144,.146,.148,.148,.166,.148,.134,.105]
const colors=[0x86984a,0x55545a,0xc6beb0,0xc6bbab,0xcb8762,0x85817c,0x807c77,0x769649,0x588780,0xb47d61,0x57555a,0xc5bbae,0x6b8c45,0x627e41,0xab604e,0x707469,0x7a955c,0x419ba4,0xc67951,0xc7ae89,0x997e5c]
const mats=[M.GRASS,M.ROAD,M.CONCRETE,M.CONCRETE,M.BRICKWALK,M.ROAD,M.ROAD,M.GRASS,M.CONCRETE,M.BRICKWALK,M.ROAD,M.CONCRETE,M.GRASS,M.GRASS,M.ROAD,M.ROAD,M.ROAD,M.CREEK_WATER,M.SOIL,M.PEBBLE,M.SOIL]
export function ground(b,p){
 let [kind,...rings]=p
 // The two large polygons carrying the alley at 270 both extend
 // across its basement. Cut each exactly once even after apron splits.
 if((kind===0||kind===3)&&inside(129,30,rings[0])&&
    !rings.slice(1).some(r=>inside(129,30,r)))rings.push(courtWell)
 if(kind===0&&inside(rampCenter.x,rampCenter.z,rings[0])&&
    !rings.slice(1).some(r=>inside(rampCenter.x,rampCenter.z,r)))rings.push(pit)
 const start=b.vi
 const green=kind===15&&dartmouthPark(rings[0][0],rings[0][1])==='Weisshaar Park'
 b.poly(rings,heights[kind],green?0x567869:colors[kind],mats[kind],1,kind===9?2.12:0)
 // The Village concrete is laid parallel to the gallery and parking
 // bays, independent of the downtown grid.
 if(kind===11)for(let j=start;j<b.vi;j++){
  let i=5*j,x=b.v[i]+447.73,z=b.v[i+2]-567.12
  b.v[i+3]=(x*cos(.586)+z*sin(.586))/5.92
  b.v[i+4]=(x*sin(.586)-z*cos(.586))/5.92
 }
 // An integral repeat offset identifies athletic surfaces while
 // preserving the repeating texture on nearby courts.
 if(kind>=13&&kind<=16)for(let j=start;j<b.vi;j++)b.v[5*j+3]-=4096
}
function band(b,A,B,close,crest){
 const strip=(d,y,s,Y,c,n,a=1)=>b.quad(A(d,y),B(d,y),B(s,Y),A(s,Y),c,M.CONCRETE,n,null,a)
 strip(-.392,.008,.392,.008,0x898481,up,[.94,.94,.94,.94])
 strip(-.081,crest,.081,crest,0xaaa499,up)
 for(const w of [-1,1]){
  strip(.095*w,.005,.095*w,.131,0xb4ada4,null,[.456,.456,.982,.982])
  strip(.095*w,.131,.081*w,crest,0xaca59a,up)
  if(close){
   const q=w<0?A:B
   b.quad(q(-.09,.004),q(.09,.004),q(.09,crest-.001),q(-.09,crest-.001),0xaaa499,M.CONCRETE)
  }
 }
}
export function curb(b,pts,level){
 if(curvedCorner(b,pts,level))return
 // The asphalt walks under the trees by the creek sit at 148 mm.
 // Give each border one continuous crown above that wearing surface.
 const crest=pts[1]< -545?heights[15]+.009:.148
 for(let j=0;j<pts.length-2;j+=2){
  let f=segment(b,...pts.slice(j,j+4)),w=f.len+.018
  if(f.len<.001)continue
  band(b,curbJoint(pts,j),curbJoint(pts,j+2),j===0||j===pts.length-4,crest)
  if(f.x<=-84||f.x>=680||abs(f.z)>21.9)continue
  const r=rng(f.x-3.886*f.z)
  // Keep short-term parking and fire-lane stencils on the curb face,
  // including across the curved transitions by the corner planting beds.
  let n=max(1,round(f.len/.689)),step=f.len/n
  for(let i=0;i<n;i++){
   let u=-f.len*.5+step*(i+.5)
   const [x,,z]=f.p(u,0,0),dist=abs(x-round(x/170.79)*170.79),side=abs(z)
   let end=side<8.1&&dist>=17.51&&dist<21.784
   const limited=x>=146.25&&x<154.143&&z>0&&side<8.06
   const red=side<8.05&&(x>47.15&&x<57.168&&z<0||x>19&&x<24.44&&z>0||x>424.74&&x<444.02&&z>0)
   if(limited||red||end){
    let c=tint(limited?0x356e52:0xac3e39,r.b(.89,1.066))
    f.box(u,.087,0,step+.005,.133,.199,c,M.STUCCO,19,[.57,.57,1,1])
    if(level===2)for(let k=0;k<6;k++){
     let t=r.b(-.45,.45)*step,a=r()<.5?-1:1
     f.flat(u+t,.154, a*r.b(.033,.091),r.b(.013,.087),r.b(.015,.055),0x92857c,M.CONCRETE)
    }
   }else if(level===2&&i%3===0&&w>2.136){
    f.box(u,.088,0,.009,.125,.195,0x746458,M.CONCRETE,19)
   }
  }
 }
}
export function treeBase(b,t,level,nav){
 const [x,z,typ,h,rad,dia,k]=t,rand=rng(x*.87-z*1.22),c=treeHue(t)
 if(level<1)return
 const s=nav.stream
 if(s&&z< -456&&s.depth(x,z)>.017)return toes(b,s,x,z,dia,rad,level)
 stringLights(b,t,level)
 const f=new Frame(b,x,z)
 let soil=nav.height(x,z)
 const r=max(.27,min(.88,dia*1.29))
 if(t[7]){
  // Soil pockets in the surveyed curb are part of the wall/planting assembly.
 }else if(k===2){
  f.box(0,.151,0,1.81,.05,1.68,0x625247,M.METAL,31)
  f.flat(0,.178,0,1.58,1.46,0x514635,M.SOIL)
  if(level===2)for(let i=-8;i<=8;i++){
   let l=abs(i)<5?.38:1.46
   f.flat(i*.09,.182,.73-l/2,.05,l,0x776d5e,M.METAL)
   if(l<.8)f.flat(i*.09,.182,-.73+l/2,.05,l,0x776d5e,M.METAL)
  }
 }else{
  // Feather the bed into the verge. A level cap could coincide with
  // an adjacent path or garden, even across streamed block boundaries.
  const crest=[x,soil+.019,z],N=13
  const rim=i=>{
   let a=i*TAU/N,d=r*(1.062+.079*sin(3*a+x)+.036*cos(5*a-z))
   return [x+cos(a)*d,soil-.006+.003*cos(4*a+x),z+sin(a)*d]
  }
  let last=rim(0)
  for(let i=1;i<=N;i++){
   const p=rim(i%N)
   b.tri(crest,p,last,0x755539,M.SOIL,null,[x,z,p[0],p[2],last[0],last[2]])
   last=p
  }
 }
 if(typ===7)return
 let gold=typ===5||typ===3||typ===4
 // At Embarcadero and California, a tree on the verge can scatter
 // leaves several metres into the open descent. The uncut terrain
 // there would put them at eye height. Keep the decks above the bores.
 const slope=x> -328&&x< -51&&(z>800&&z<1001||nav.city?.oldPaloAlto&&z>2465&&z<2665)
 const oregon=nav.city?.oregon&&x> -441&&x< -11&&z>2561&&z<2925
 const grade=(dx,dz)=>{
  if(oregon){
   const h=oregonLeafGrade(nav,x+dx,z+dz)
   if(h!=null)return h
  }
  if(slope){
   const X=x+dx,Z=z+dz,cut=passageAt(X,Z)
   if(cut&&!isOver(X,Z))return pavementHeight(cut,X,Z)
  }
  if(k===2&&!t[7]&&abs(dz)<.845&&abs(dx)<.91)return .184
  const y=nav.height(x+dx,z+dz)
  if(k!==2&&!t[7]&&dx*dx+dz*dz<r*r)return max(soil+.02-.02*hypot(dx,dz)/r,y)
  return y
 }
 if(level===2){
  carpet(b,t,{random:rand,hue:c},grade)
  return
 }
 // Scatter small drifts and curl individual leaves toward the edge of the curb.
 const piles=typ===4?1:k===2?8:k===1?4:2
 const base=gold?0xb8aa83:blend(c,0xfeecd0,.72)
 for(let i=0;i<piles;i++){
  let a=rand()*TAU,d=rand.b(.47,2.25)
  let X=d*cos(a),Z=d*sin(a)
  if(k===2){if(i<3)Z=-Math.sign(z)*rand.b(1.58,1.98);else Z*=.51}
  let w=rand.b(.87,2.25),y=grade(X,Z)
  if(k===2&&abs(Z)<.8&&abs(X)<1.1||(slope||oregon)&&y<0)continue
  if(abs(grade(X,Z+w*.29)-y)>.047||abs(grade(X+w*.27,Z)-y)>.048)w*=.61
  const q=f.sub(X,Z,(k===2?.22:1)*rand.b(-pi,pi))
  const h=y+(y===0?.014:.004)+rand()*.008,depth=w*rand.b(.64,1.04),shade=rand.b(.791,.978)
  if(oregon){
   let drop=false
   for(const a of [-w/2,w/2])for(const c of [-depth/2,depth/2]){
    const [x,,z]=q.p(a,0,c)
    if(oregonLeafGrade(nav,x,z)<-.05)drop=true
   }
   if(drop)continue
  }
  q.flat(0,h,0,w,depth,base,M.LITTER,[0,0,1,1],shade)
 }

}
export function markings(b,r,lod,guides,intersections=[]){
 let [name,hw,strip,sw,kind,paint,pts]=r
 if(kind===4||!paint)return
 for(let k=0;k<pts.length-2;k+=2){
  const f=segment(b,...pts.slice(k,k+4)),len=f.len
  // The split carriageways around Cal Ave carry separately surveyed
  // arrows and lane lines. The median already divides the two flows.
  if(name==='El Camino Real'&&(f.z>=1520||f.z> -158&&f.z<(connected?1404:182)))continue
  // At Bryant the road file stores separate centre lines for the
  // carriageways. Their white lane dividers follow the through paths.
  if(name==='Oregon Expressway'&&kind===3&&f.z>2669&&f.x> -30)continue
  // The Alma on-ramp below the loop has just one eastbound lane.
  if(name==='Alma Street'&&f.x> -87&&f.x<24&&f.z>2686&&f.z<2721)continue
  // The two segments meeting Tower Drive have channelized approaches
  // and the yellow school crossing. palySignal handles their markings.
  if(name==='Embarcadero Road'&&(pts[k]===-377.7||pts[k+2]===-377.7))continue
  if(hw<4.1||name==='Alma Street'&&f.z>=-99&&f.z<=93)continue
  let u=name==='University Avenue'&&f.x>-90&&f.x<682
  if(paint===2||kind===3||(kind===2&&name==='Hamilton Avenue')){
   let split=0
   if(u)split=((round((f.x-42.5)/85.45)&1)?-1:1)*1.361
   const margin=d=>{
    let [x,,z]=f.p(d*len*.5,0,0)
    for(let [a,c,arms] of intersections){
     if(abs(a-x)>1.75||abs(c-z)>1.75)continue
     for(let [rd,t,,,mark] of arms){
      if(mark&&rd===name&&d*cos(f.a-t)<-.9)return (mark[3]||mark[2])+.327+d*((x-a)*f.u+(z-c)*f.v)
     }
    }
    return u?9.5:kind===3?.11:8.5
   }
   const head=margin(-1),tail=margin(1),l=len-head-tail
   if(l>0){
    for(let s of [-1,1])f.flat((head-tail)/2,.012,split+s*.1,l,.087,0xe9b34f,M.WHITELINE)
    if(kind===3&&hw>6.4)for(let s of [-1,1])for(let i=-len*.5+head+2;i<len*.5-tail-1.6;i+=8){
     // The extra through lane ends at the taper north of Lowell.
     if(name==='Middlefield Road'&&f.z>1538&&f.z<1686&&f.p(i,0,0)[2]>1607)continue
     f.flat(i,.016,s*3.56,3,.094,0xf2e8cf,M.WHITELINE)
     if(hw>11)f.flat(i,.016,s*7.1,3,.094,0xf2e8cf,M.WHITELINE)
    }
    if(u)parkingPaint(b,r,guides)
   }
  }
 }
}
export function junction(b,record,lod){
 const [x,z,roads]=record,avenue=roads.some(a=>a[0]==='University Avenue')
 // The bike boulevard supplies its own diverters, crossing paint and stops.
 if(abs(x-170.5)<1.7&&z>1530&&z<2534)return
 if(z>2179&&sideStreetAt(roads))return
 if(atLowell(x,z))return lowellLimit(b,lod)
 const terrace=terraceCorner(x,z)
 // The school crossings on Stanford at Bowdoin and Hanover are yellow.
 const school=terrace&&z<2211&&((x< -1860&&x> -1890)||(x< -1586&&x> -1600))
 const offset=z>2179&&collegeAtBirch(roads)
 const cl=avenue||roads.some(a=>a[3]===3||a[3]===2)
 for(let arm of roads){
  const [name,a,hw,kind,paint]=arm
  if(paint){paintCrossing(new Frame(b,x,z,a),arm,lod,school?0xe6bd4a:undefined);continue}
  // On these surveyed blocks keep an unmarked arm unmarked.
  if(terrace||crescentCorner(x,z)){
   if(record[4].includes(roads.indexOf(arm))){
    const {pose,width}=limitBar(x,z,name,a,hw)
    new Frame(b,pose.x,pose.z,pose.a).flat(0,.026,0,width,.308,0xe2ded1,M.WHITELINE)
   }
   continue
  }
  // Only the arm below College carries a transverse crossing.
  if(offset)continue
  // Only the Oregon Avenue leg has a painted crossing. Alma continues
  // past that side street without a transverse stop line or stripes.
  if(name==='Alma Street'&&abs(x+162.666)<.1&&abs(z-2605.138)<.1)continue
  let opp=roads.find(q=>q[0]!==name)
  if(!opp)continue
  const f=new Frame(b,x,z,a),base=opp[2]+.36
  let y=.026
  if(cl){
   let n=floor((2*hw-.76)/.77)
   for(let j=0;j<n;j++){
    let v=(j-(n-1)/2)*.77
    f.flat(base+1.47,y,v,2.87,.369,0xf0e8d9,M.WHITELINE)
   }
  }else if(kind!==3)for(let i=0;i<2;i++)f.flat(base+.41+2.4*i,y,0,.117,hw*2-.7,0xdfd9ce,M.WHITELINE)
  f.flat(base+3.41,y+.001,-hw*.48,.3,hw*.88,0xf6e8cb,M.WHITELINE)
 }
}
