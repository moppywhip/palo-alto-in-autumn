import {T,Frame,segment,Batch,edge,up,bounds} from './mesh.js'
import {pi,TAU,cos,sin,atan2,abs,round,floor,hypot,clamp,max,min,rng,M,blend,tint,autumn,mix} from './palette.js'
import {stringLights} from './breeze.js'
import {treeHue} from './forest.js'
export const heights=[.105,0,.139,.119,.154,.127,.124,.128,.153]
const colors=[0x86984a,0x55545a,0xc6beb0,0xc6bbab,0xcb8762,0x85817c,0x807c77,0x769649,0x588780]
const mats=[M.GRASS,M.ROAD,M.CONCRETE,M.CONCRETE,M.BRICKWALK,M.ROAD,M.ROAD,M.GRASS,M.CONCRETE]
export function ground(b,p){
 let [kind,...rings]=p
 b.poly(rings,heights[kind],colors[kind],mats[kind])
}
export function curb(b,pts){
 for(let j=0;j<pts.length-2;j+=2){
  let f=segment(b,...pts.slice(j,j+4)),w=f.len+.018
  f.box(0,.063,0,w,.17,.19,0xaaa499,M.CONCRETE,19,[.48,.48,.93,.93])
  f.flat(0,.008,0,w,.8,0x898481,M.CONCRETE)
 }
}
export function treeBase(b,t,level,nav){
 const [x,z,typ,h,rad,dia,k]=t,rand=rng(x*.87-z*1.22),c=treeHue(t)
 if(level<1)return
 stringLights(b,t,level)
 const f=new Frame(b,x,z)
 let soil=nav.height(x,z)
 const r=max(.27,min(.88,dia*1.29))
 if(k===2){
  f.box(0,.151,0,1.81,.05,1.68,0x625247,M.METAL,31)
  f.flat(0,.178,0,1.58,1.46,0x514635,M.SOIL)
  if(level===2)for(let i=-8;i<=8;i++){
   let l=abs(i)<5?.38:1.46
   f.flat(i*.09,.182,.73-l/2,.05,l,0x776d5e,M.METAL)
   if(l<.8)f.flat(i*.09,.182,-.73+l/2,.05,l,0x776d5e,M.METAL)
  }
 }else{
  f.pole(0,0,soil-.023,.039,r*1.071,0x755539,M.SOIL,r,11)
 }
 if(typ===7)return
 let gold=typ===5||typ===3||typ===4
 const grade=(dx,dz,a=0)=>{
  if(k===2&&abs(dz)<.845&&abs(dx)<.91)return .184
  const y=nav.height(x+dx,z+dz)
  if(k!==2&&dx*dx+dz*dz<r*r)return max(soil+.017,y)
  return y
 }
 // Scatter small drifts and curl individual leaves toward the edge of the curb.
 const piles=typ===4?1:k===2?8:k===1?4:2
 const base=gold?0xb8aa83:blend(c,0xfeecd0,.72)
 for(let i=0;i<piles;i++){
  let a=rand()*TAU,d=rand.b(.47,2.25)
  let X=d*cos(a),Z=d*sin(a)
  if(k===2){if(i<3)Z=-Math.sign(z)*rand.b(1.58,1.98);else Z*=.51}
  let w=rand.b(.87,2.25),y=grade(X,Z)
  if(k===2&&abs(Z)<.8&&abs(X)<1.1)continue
  if(abs(grade(X,Z+w*.29)-y)>.047||abs(grade(X+w*.27,Z)-y)>.048)w*=.61
  const q=f.sub(X,Z,(k===2?.22:1)*rand.b(-pi,pi))
  q.flat(0,y+(y===0?.014:.004)+rand()*.008,0,w,w*rand.b(.64,1.04),base,M.LITTER,[0,0,1,1],rand.b(.791,.978))
 }
 if(level<2)return
 const n=typ===4?14:k===2?222:k===1?104:32
 for(let j=0;j<n;j++){
  let a=rand()*TAU,d=rand.b(.42,rad*1.124)
  let X=d*cos(a),Z=d*sin(a),w=rand.b(.117,.264)
  if(k===2&&j%4===0){X=rand.b(-6.33,6.33);Z=-Math.sign(z)*rand.b(1.51,2.49)}
  if(k===2&&abs(z+Z)>13.5)continue
  let tone=gold?rand.pick([0x978034,0xb49252,0x995937]):blend(c,rand.pick([0xde6725,0xfcbf49,0x995822,0xc55622,0xe9b643,0xe4952e]),.71)
  let Y=grade(X,Z)
  if(!Y&&d>2.18&&rand()>.64)continue
  let tilt=rand.b(-.103,.104)
  Y+=(Y===0?.018:.009)+abs(tilt)*.061+rand()*.0065
  b.spray(f.p(X,Y,Z),a,pi/2+tilt,w,w*1.066,rand()*pi,tone,rand()<.84?M.SINGLE:M.RED,up,rand.b(.833,1.056))
 }
}
export function markings(b,r,lod){
 let [name,hw,strip,sw,kind,paint,pts]=r
 if(kind===4||!paint)return
 for(let k=0;k<pts.length-2;k+=2){
  const f=segment(b,...pts.slice(k,k+4)),len=f.len
  if(hw<4.1)continue
  let u=name==='University Avenue'&&f.x>-90&&f.x<682
  if(paint===2||kind===3||(kind===2&&name==='Hamilton Avenue')){
   let split=0
   if(u)split=((round((f.x-42.5)/85.45)&1)?-1:1)*1.361
   let l=u?len-19:kind===3?len-.22:len-17
   if(l>0){
    for(let s of [-1,1])f.flat(0,.016,split+s*.1,l,.087,0xe9b34f,M.WHITELINE)
    if(kind===3&&hw>6.4)for(let s of [-1,1])for(let i=-len*.5+2;i<len*.5-1.6;i+=8){
     f.flat(i,.016,s*3.56,3,.094,0xf2e8cf,M.WHITELINE)
     if(hw>11)f.flat(i,.016,s*7.1,3,.094,0xf2e8cf,M.WHITELINE)
    }
    if(u)for(let {q,angled} of stalls(r)){
     q.b=b;q.flat(0,.017,0,angled?4.776:2.51,.065,0xd1cec3,M.WHITELINE)
    }
   }
  }
 }
}
export function junction(b,record,lod){
 const [x,z,roads]=record,avenue=roads.some(a=>a[0]==='University Avenue')
 const cl=avenue||roads.some(a=>a[3]===3||a[3]===2)
 for(let [name,a,hw,kind] of roads){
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

export function stalls(road){
 const [name,hw,,,,,pts]=road,blocks=[]
 if(name!=='University Avenue'||pts[0]<-87||pts[0]>682)return blocks
 for(let j=0;j<pts.length-2;j+=2){
  let f=segment(null,...pts.slice(j,j+4)),len=f.len-19
  if(len<20)continue
  let split=((round((f.x-42.5)/85.45)&1)?-1:1)*1.361
  for(let side of [-1,1]){
   let angled=side*split<0,stride=angled?3.916:6.337
   for(let i=-len*.5+3.8;i<len*.5-1.16;i+=stride){
    const q=f.sub(i,side*(hw-(angled?2.163:1.31)),angled?-side*.88:pi*.5)
    let mid=i+stride*.5
    let [x,,z]=f.p(mid,0,side*(hw-(angled?2.56:1.21)))
    let rot=f.a+(angled?-side*.88:0)+(side<0?pi:0)
    blocks.push({x,z,rot,q,angled,side,paint:i+stride<len*.5-.62})
   }
  }
 }
 return blocks
}
