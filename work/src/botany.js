// Horizontal crown radius, breast-height diameter and vertical reference
// extent vary independently. The 3DEP fit is applied in world axes after
// rotation, in the shadow passes and on reflected branches, too.
import {avenueRoot} from './avenueSurvey.js'
import {Batch,sub,mul,unit,add,normal,up,dist} from './mesh.js'
import {pi,TAU,cos,sin,atan2,round,floor,hypot,clamp,max,min,rng,M,blend,tint,autumn,mix,smooth} from './palette.js'
export const forms=['plane','sweetgum','ash','oak','redwood','magnolia','maple','palm','ginkgo','elm','pear','eucalyptus','pine','birch','crape myrtle','Chinese pistache','live oak','camphor','red oak']
export const boleWidths=[.241,.223,.245,.322,.364,.275,.204,.364,.205,.279,.206,.274,.263,.168,.154,.262,.314,.267,.253]
// Match the projected area of the folded leaves on the same branch.
// At distance a pixel spans more of a spray, so preserve a wider border.
// Keep the shoot positions and the surveyed spread independent of this.
export function sprayScale(kind,lod){
 if(kind===4||kind===7||kind===12)return 1
 const span=kind===15?.875:kind===8||kind===9||kind===5||kind===18?.795:
            kind===11||kind===17?.722:.773
 return 1-(1-span)*[.32,.68,1][lod]
}
const colors=[
 [0xd9a24d,0xffbe5e,0xd69c3e,0xc69351,0xcf8442,0xc08a39,0xa59a43,0xb1a54c],
 [0xc33319,0xd68225,0xcb4022,0xa63423,0xba541d,0xd66e20,0xd8a137,0xaa3826,0xafa032],
 [0xb19635,0xdbb23a,0xcf9433,0xa6a449,0xb1ab4d,0xd7bd58],
 [0xa68340,0x988b38,0xa28b47,0x929140,0x998444,0xb48c4e,0x877b39],
 [0x375840,0x446043,0x3f583c,0x476048,0x36553e,0x446b54],
 [0x485e2e,0x667433,0x5f7234,0x445e35,0x647936,0x596e3e,0x516030],
 [0xbc3828,0xe28431,0xba481f,0xd74e25,0xca571e,0xbc461a,0xc7862c,0xc38638],
 autumn[7],
 [0xead940,0xffcc34,0xd7b73d,0xffd635,0xd0c548,0xfad563],
 [0xc8a443,0xaba448,0x8f9649,0xd5a643,0xa49d43,0xbbae49],
 [0x9e652e,0x862720,0x9c722e,0xc95b1a,0x9e3129,0x88953b],
 [0x657651,0x637355,0x62755a,0x7f865b],
 [0x546a34,0x4e623d,0x4a5d37,0x657444],
 [0xd5bc46,0xe0c043,0xe0ad46,0xe7bc3f],
 [0xd89932,0xc3532b,0xb54624,0xd68835,0xcc4d24],
 [0xc1421a,0xc65b29,0xc3331d,0xcd8726,0xd5711f,0xa53d21,0xd88829],
 [0x455b2c,0x626636,0x4a6232,0x6a7137,0x536232,0x5b6c38,0x546344],
 [0x616d37,0x6d7b31,0x5d752f,0x638334,0x567434],
 [0x96341f,0xa24827,0x9e5326,0x93432c,0x87432c,0x9d5a26,0xac7027]
]
// A shape from an unregistered private lot carries no species label.
// Override its broad habit only where the public inventory supports it.
export function identity(t){
 const recorded=t[9]
 const type=t[8]?.[0]??t[2]
 if(recorded){
  if(type===1&&recorded.startsWith('Pistacia '))return 15
  if(type===3){
   if(/^Quercus (agrifolia|ilex|suber|virginiana)\b/.test(recorded))return 16
   if(/^Quercus (rubra|palustris|shumardii|coccinea)\b/.test(recorded))return 18
  }
  if(type===5&&recorded.startsWith('Cinnamomum '))return 17
 }
 return type
}
export function treeHue(t){
 const [x,z,k,,,,sw,,shape]=t
 let type=identity(t),a=rng(x*5.12+z*.36+603)
 if(!shape&&type<15)return a.pick(autumn[k])
 if(type===7)return a.pick(t[9]?.startsWith('Phoenix')?[0x5d7334,0x72783d,0x777f4c]:[0x647942,0x61754a,0x76864b])
 // The inventory groups all three habits together. The catalpas
 // along Emerson turn pale gold while the fern pines stay cool green.
 if(type===5&&t[9]?.startsWith('Catalpa '))return a.pick([0xb7a836,0xc2ad38,0xb5ac41,0xd3b744,0x999138,0xcbaf3b])
 if(type===5&&t[9]?.startsWith('Podocarpus '))return a.pick([0x465f3c,0x516940,0x4e6438,0x405639,0x485e38])
 if(type===5&&t[9]?.startsWith('Magnolia grandiflora'))return a.pick([0x4e602e,0x4f6539,0x556d3e,0x556230,0x506636,0x4e693a])
 if(type===3&&k===3)return a.pick([0x545e2e,0x656c34,0x757535,0x6b7137,0x536232,0x59652b])
 // Some private species are inferred only at the family level.
 if(sw!==1&&(type===6||type===10||type===14)&&k===5)return a.pick(colors[5])
 return a.pick(colors[type])
}
export function plant(t,y){
 let [x,z,k,h,r,d,sw,,shape]=t
 let [kind,u,v,A,B,C,D]=shape||[k,0,0,0,0,0,0]
 let a=rng(x+z*100),variant=floor(a()*(kind===0?6:3)),angle=a()*TAU
 kind=identity(t)
 // A dedicated mature form avoids scaling a sapling root flare up the trunk.
 // The near measured meshes are already in metres. Retain actual height
 // and span in the instance for visibility tests and the far atlas.
 if(t[10])return [x,z,kind,t[10],0,h/14,r/6,treeHue(t),d,sw,0,0,1,avenueRoot(t,y),0,0,0,0]
 // A fitted crown in a roof opening needs a fixed azimuth and
 // no second change to its trunk width after growth.
 if(t[11])return [x,z,kind,t[11].variant,t[11].angle,h/14,r/6,0x405240,d,sw,0,0,1,(y??.278)-.041,0,0,0,0]
 const elder=kind===4&&x===-181.24&&z===-687.64
 if(elder)variant=3
 if(kind===7)variant=t[9]?.startsWith('Phoenix')?2:t[9]?.startsWith('Trachycarpus')?1:t[9]?.startsWith('Syagrus')?3:0
 const R=r/6*(kind===0&&!shape?(sw===2?1.116:1.034):1)
 const H=shape?max(h,4.112):max(h,sw?(kind===4?10:7.75):6)
 const stem=elder?1:shape?clamp(.5*d/(R*boleWidths[kind]),.28,3.65):1
 const root=shape&&Number.isFinite(y)?y-.036:.067
 return [x,z,kind,variant,angle,H/14,R,elder?0x3d523a:treeHue(t),d,sw,u*.01,v*.01,stem,root,A*.001,B*.001,C*.001,D*.001]
}

export const circle=(a,r,y)=>[cos(a)*r,y,sin(a)*r]
const interpolate=(a,b,t)=>add(mul(a,1-t),mul(b,t))
// Sweep an irregular section along successive branch tangents.
export function limb(b,p,radii,c,m,n,r,rough=.072){
 if(n<=4){for(let j=1;j<p.length;j++)b.tube(p[j-1],p[j],radii[j-1],radii[j],c,m,n,false);return}
 const barkW=TAU*radii[0]/1.413
 const bump=Array.from({length:n},()=>r.b(-1,1))
 const base=r.b(0,2)
 let v=base,d
 b.space((n+1)*p.length,n*6*(p.length-1))
 for(let i=0;i<p.length;i++){
  let axis=unit(...sub(p[min(i+1,p.length-1)],p[max(0,i-1)]))
  if(!d)d=normal(axis,[1,0,0])
  let l=normal(axis,d)
  d=normal(l,axis)
  if(i)v+=dist(p[i-1],p[i])/1.62
  for(let k=0;k<=n;k++){
   let a=k*TAU/n,S=add(mul(d,cos(a)),mul(l,sin(a)))
   let radius=1+rough*(bump[k%n]+.5*cos(3*a+v*.751)+.46*sin(2*a+v*.33))
   let X=add(p[i],mul(S,radii[i]*radius))
   let normalV=unit(...add(S,mul(axis,i+1<p.length?(radii[i]-radii[i+1])/max(dist(p[i],p[i+1]),.1):.051)))
   let h=b.vert(X,normalV,c,m,k/n*barkW,v,clamp(.61+X[1]*.393,.38,1))
   if(i&&k){b.idx(h-n-2,h-n-1,h);b.idx(h-n-2,h,h-1)}
  }
 }
}
function pathThrough(p,y){
 let i=1
 while(i<p.length-1&&y>p[i][1])i++
 return interpolate(p[i-1],p[i],clamp((y-p[i-1][1])/(p[i][1]-p[i-1][1])))
}
function flare(b,width,c,bark,rnd,n){
 for(let i=0;i<n;i++){
  let a=TAU*i/n+rnd.b(-.166,.166),s=rnd.b(.283,.493)
  let dx=rnd.b(-.211,.173)
  limb(b,[circle(a,width*.505,rnd.b(.67,1.23)),circle(a+dx,width*.874,.449),
      circle(a+dx*1.5,width*1.458,.193),circle(a+dx*1.47,width*rnd.b(2.15,3.43),.042)],
     [width*.27,width*s,width*s*.775,.013],c,bark,8,rnd)
 }
}
function prune(b,p,ang,w,c,m,r){
 const stem=add(p,circle(ang,w*1.22,.094))
 const end=add(p,circle(ang,w*r.b(1.24,1.62),.111))
 const tip=add(end,circle(ang,.031,.014))
 const R=w*r.b(.238,.482)
 b.tube(p,stem,R*1.123,R*1.212,c,m,8,false)
 b.tube(stem,end,R*1.26,R*1.08,tint(c,.821),m,8,false)
 b.tube(end,tip,R*.883,R*.834,r.pick([0x74503a,0x785b4a,0x5a3f31,0x846551]),M.PLANK,9,true)
}

// Fork height, height of the lowest outer foliage, number of primary
// scaffold limbs, height of the widest tier, and lateral sinuosity.
const habit=[
 [4.17,5.65,11,.27,.245], // planes have a deliberately elevated head
 [2.74,3.77,15,.21,.117], // sweetgum, tall tapering leader
 [3.22,4.52,12,.276,.226],
 [2.55,4.475,10,.257,.561], // oak. Low bifurcations, long extending limbs
 [],
 [2.98,3.48,14,.321,.212],
 [2.69,4.041,11,.283,.414],
 [],
 [2.51,3.77,12,.394,.115],
 [2.85,5.719,12,.461,.261],
 [2.84,3.853,12,.391,.159],
 [3.54,6.452,10,.318,.467],
 [3.76,7.655,11,.355,.324],
 [2.68,4.982,13,.409,.218],
 [2.137,4.253,10,.382,.297],
 [2.179,3.612,12,.525,.377], // open, round-headed pistache
 [2.477,3.763,11,.303,.582], // live oak
 [2.778,3.428,14,.444,.426], // camphor
 [3.067,4.483,12,.401,.291]  // northern red oak
]
export const barkColors=[
 [0x9a8973,0x867361,0x927c6d,0x948473],
 [0x655344,0x6e5547,0x685441], [0x696154,0x726858],
 [0x54473c,0x504337,0x5d4939], [], [0x746455,0x695948,0x694f3d],
 [0x705647,0x7e6455], [], [0x756352,0x776653],
 [0x654e3d,0x584738], [0x645043,0x554139], [0xb6a28c,0xa5947a],
 [0x744935,0x795641], [0xc7ba9e,0xe4d9c8], [0xa47856,0x9c7d66,0xb18b66],
 [0x786254,0x79705f,0x765f4a], [0x504537,0x584942,0x58453e],
 [0x685643,0x62543f,0x735f4b], [0x61584d,0x665243,0x706351]
]
export function materials(typ){
 const leaf=typ===12?M.PINE:typ===1||typ===6||typ===10||typ===15?M.ORANGE:
  typ===2||typ===0?M.LEAF:M.OAK
 const bark=typ===0||typ===13||typ===14||typ===11?M.PLANE:M.BARK
 return [leaf,bark]
}
export function broadleaf(typ,seed,lod){
 const b=new Batch(4096),r=rng(seed+typ*71),rnd=rng(seed+501)
 const live=typ===3||typ===16,plane=typ===0,elm=typ===9,birch=typ===13,pine=typ===12
 const gum=typ===1,magnolia=typ===5,ginkgo=typ===8,pear=typ===10,myrtle=typ===14
 const wide=live||elm||typ===11||pine||typ===15||typ===17
 const [frond,bark]=materials(typ)
 const cover=sprayScale(typ,lod)
 const c=r.pick(barkColors[typ])
 let [first,lower,branches,belt,bend]=habit[typ]
 const width=boleWidths[typ]
 const lean=r.b(.35,.93),ori=r.b(0,TAU)
 let shaft
 if(plane){
  // The café light strings follow this same path up the trunk.
  const bole=4.61
  shaft=[[0,.03,0],circle(ori,.03,.48),circle(ori,lean*.16,1.57),
   circle(ori+.33,lean*.42,bole*.82),circle(ori+.3,lean*.56,bole*1.14),
   circle(ori+.48,lean*.82,bole+2.13),circle(ori-.04,lean*1.33,7.68),
   circle(ori-.68,lean*1.15,10),circle(ori+.54,lean*.65,12.139)]
 }else{
  let flex=bend*lean,drift=flex*r.b(.98,1.873)
  first+=r.b(-.632,.495)
  lower+=r.b(-.36,.257)
  shaft=[[0,.03,0],circle(ori,.08*drift,.327),circle(ori-.107,drift*.31,1.486),
    circle(ori+.337,drift*.783,2.538),circle(ori+.544,drift*1.34,3.535),
    circle(ori-.21,drift*1.826,4.833),circle(ori-.84,drift*1.89,6.8),
    circle(ori-.24,drift*2.484,8.485),circle(ori+.303,drift*1.539,10.312),
    circle(ori-.25,.101+drift,12.773)]
 }
 const radii=shaft.map((p,i)=>width*([1.719,1.241,1][i]??(1-.884*smooth(first-.941,12.137,p[1]))))
 limb(b,shaft,radii,c,bark,[5,11,18][lod],rnd,live?.107:myrtle?.041:.073)
 if(lod===2){
  flare(b,width,c,bark,rnd,rnd.pick([6,8,9]))
  const pruned=myrtle||birch?1:live||elm||plane?3:2
  for(let k=0;k<pruned;k++){
   let p=pathThrough(shaft,rnd.b(1.253,first+.544))
   prune(b,p,k*2.39+ori-.807,width,c,bark,rnd)
  }
 }
 const tips=[]
 function foliage(point,size,bias,az){
  const hue=r.b(.818,1.149)
  const core=clamp(size,.771,1.812)
  for(let i=0;i<3;i++){
   const a=az+TAU*(i/3)+r.b(-.38,.38)
   let q=add(point,circle(a,core*r.b(.233,.763),core*r.b(-.571,.52)))
   q[1]=clamp(q[1],3.32,13.282)
   tips.push([q,core*(i===2?.846:1),hue,bias+r.b(-.11,.11),a,point])
  }
 }
 for(let j=0;j<branches;j++){
  let f=(j+.025)/(branches-.77),angle=ori+2.39996*j+r.b(-.51,.393)
  let start=pathThrough(shaft,first+(10.925-first)*Math.pow(f,live||elm||myrtle?1.978:1.26))
  let v=(f-belt)/(1-belt)
  let frac=1-.763*Math.pow(max(0,v),gum?.837:pine?1.752:1.418)
  if(f<belt)frac*=mix(ginkgo||pear||elm?.549:gum?.924:.816,1,f/belt)
  const span=frac*r.b(4.194,5.195)
  const level=mix(lower,12.72,f)+r.b(-.513,.634)
  const y=max(start[1]+.42,level)
  let tip=circle(angle,span,y),height=y-start[1]
  // Vase-shaped elms and pears lift before opening outward. On an oak
  // alternate downward, horizontal and upward runs along the same arm.
  let lift=elm||pear||myrtle?.35:gum||ginkgo?-.054:live?.094:pine?.395:.073
  let theta=angle+(j%2?-1:1)*pi*.5
  function step(x,y,dx,dy){
   let mid=interpolate(start,tip,x)
   mid[1]=start[1]+height*y
   return add(mid,circle(theta,dx*span*bend,dy))
  }
  let flex=live?1.33:1
  let knee=step(.168,.258+lift*.43,r.b(-.205,.329),r.b(-.164,.249))
  let fork=step(.371,.437+lift,r.b(-.264,.572),r.b(-.43,.322)*flex)
  let cross=step(.561,.639+lift,r.b(-.484,.52),r.b(-.425,.452)*flex)
  let elbow=step(.739,.774+lift*.842,r.b(-.393,.265),r.b(-.314,.337)*flex)
  let end=step(.912,.903+lift*.555,r.b(-.161,.099),r.b(-.301,.21))
  for(let p of [fork,cross,elbow,end])p[1]=max(2.718,p[1])
  const radius=width*r.b(.456,.72)*(1-.633*f)*(gum||magnolia?.843:1)
  const stem=[start,knee,fork,cross,elbow,end,tip]
  let brown=tint(c,r.b(.908,1.065))
  if(lod)limb(b,stem,[1.344,1.041,.856,.746,.576,.319,.148].map(t=>radius*t),brown,bark,lod===2?9:5,rnd)
  else if(j<branches*.73)limb(b,[start,fork,elbow,tip],[radius*1.183,radius*.864,radius*.467,.026],brown,bark,3,rnd)
  if(lod===2){
   // Small bark ridges at the collar and the occasional dead spur.
   let origin=interpolate(start,knee,.25)
   b.tube(origin,interpolate(start,knee,.691),radius*1.19,radius*1.34,brown,bark,9,false)
   if(rnd()<(live||elm?.643:.282)){
    const begin=rnd.pick([knee,cross,elbow])
    const a=angle+rnd.b(-1.21,1.33)
    let broken=add(begin,circle(a,rnd.b(.318,.61),rnd.b(-.447,.306)))
    let finish=add(broken,circle(a+.341,rnd.b(.163,.371),rnd.b(-.384,.31)))
    limb(b,[begin,broken,finish],[radius*.406,radius*.21,.011],tint(c,.86),bark,5,rnd)
   }
  }
  const warm=r.b(-.132,.136)
  foliage(tip,r.b(1.013,1.504),warm,angle)
  let laterals=live||pine?4:3
  for(let k=0;k<laterals;k++){
   const begin=stem[1+floor(4*(k+.5)/laterals)]
   const side=(j+k)%2?1:-1
   const a=angle+side*r.b(.681,1.424)
   let size=(1-.376*f)*r.b(1.01,1.71)
   let dz=birch||elm||typ===11?-.702:gum||ginkgo?.822:.342
   let rise=r.b(.196,1.486)+dz
   let finish=add(begin,circle(a,size,rise))
   finish[1]=clamp(finish[1],3.742,13.144)
   let elbow=add(interpolate(begin,finish,.441),circle(a-.944,r.b(.136,.371),r.b(-.33,.221)))
   const rad=radius*r.b(.365,.499)
   if(lod)limb(b,[begin,elbow,finish],[rad,rad*.56,.012],c,bark,lod===2?5:3,rnd)
   foliage(finish,r.b(.949,1.412)*(k===0?.892:1),warm,a)
  }
 }


 // Preserve terminal branch nodes for the close-range Metal models.
 // Each node sprouts multiple shoots of individually folded leaves.
 if(lod===2)b.terminals=new Float32Array(tips.flatMap(([p,s,h,t,a])=>[...p,s,h,t,a]))
 // Each spray has its own outward normal. Preserve the larger masses
 // across detail levels, adding clusters of short twigs at walking range.
 for(let j=0;j<tips.length;j++){
  let [p,sz,hue,bias,az,branch]=tips[j]
  const m=rng(seed*621+j*107)
  const v=clamp(p[1]/14),n=lod===0?2:lod===1?4:9
  const hdir=unit(p[0]*.85,p[1]-8.3,p[2]*.85)
  let sunlight=clamp((v-.314)*1.441+bias+.12)
  let amber=live||magnolia||pine||typ===11||typ===13||typ===17
  let col=blend(amber?0xd0ddbb:0xe39464,amber?0xffffec:0xfffbe1,sunlight)
  let interior=clamp(.584+.327*v+hypot(p[0],p[2])*.046,.584,1.124)
  let twigs=rng(seed*465+j*737)
  const junc=add(interpolate(branch,p,.604),circle(az+.784,.117,-.107))
  if(lod===2){
   limb(b,[branch,junc,p],[.023,.014,.004],c,bark,3,rnd)
   if(twigs()<.58){
    const angle=az+twigs.b(.597,1.852)
    let mid=add(junc,circle(angle,.427,-.146))
    let pt=add(mid,circle(angle+twigs.b(-.547,.633),.217,twigs.b(-.195,.157)))
    limb(b,[junc,mid,pt],[.011,.007,.002],c,bark,3,rnd)
   }
  }
  for(let i=0;i<n;i++){
   let a=m()*TAU,el=m.b(-.917,.993)
   let q=circle(a,Math.sqrt(1-el*el),el)
   let near=i>=5
   let width=sz*m.b(.954,1.543)*[1.92,1.353,near?.722:1.132][lod]
   let center=add(p,mul(q,sz*m.b(.143,.826)))
   center[1]=clamp(center[1],2.717+width*.558,14.28-.353*width)
   width*=cover
   let N=unit(...add(mul(hdir,.88),mul(q,.824)))
   let bright=interior*hue*m.b(.843,1.129)
   let dye=blend(col,0xfffdec,m()*.67)
   let roll=m.b(-pi,pi),tilt=m.b(-1.549,1.38)
   if((birch||elm||typ===11)&&el<-.216){tilt*=.59;roll*=.433}
   b.spray(center,a+m.b(-1.39,1.32),tilt,width,width*m.b(.876,1.234),roll,dye,frond,N,bright,m()>.5)
   if(pine)for(let z=b.vi-4;z<b.vi;z++)b.v[z*5+3]+=i%2?16:18
  }
 }
 return b
}
