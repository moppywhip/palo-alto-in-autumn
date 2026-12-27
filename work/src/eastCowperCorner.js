// At Hamilton the north office has a hip toward the intersection, a gable
// toward the clinic and a fan of glass block by the solid green door.
// The smaller office just south has a sloping line of vine-covered wood.
import {Frame,unit} from './mesh.js'
import {M,pi,round,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {bush,tuft,pots} from './garden.js'
import {glazing,room} from './display.js'
import {grille} from './eastMasonry.js'
import {border,pair,cart} from './eastHomeParts.js'
import {hipped} from './woodwork.js'
import {touchpad} from './eastHomeModern.js'
import {chair} from './props.js'

const h=pi/2,wall=0xdac6a7,eave=0xf3ede2,chalk=0xe7e1d1,tan=0xae9474
const roof=0x847d75,ash=0x726b62,metal=0x53584d,gray=0x9c9d8b
const bronze=0x73614a,iron=0x414541,slate=0x617073,silver=0xb6b6a9
const ivy=0x18473a,frost=0xb9cbbe,bed=0x735439,herb=0x657641
const slab=0xcabea9,cerulean=0x2d8596,cream=0xece5d3

export function cornerSurvey(data){
 const old=data.b.find(r=>r[0]===57623)
 if(old){
  old[4]=[524.109,157.226,524.109,161.847,524.982,161.847,524.982,165.917,
    524.109,165.917,524.109,170.853,528.088,170.853,528.088,172.829,530.982,172.829,
    530.982,170.853,533.974,170.853,533.974,157.226]
  old[2]=5.853
 }
 const annex=data.b.find(r=>r[0]===57587)
 if(annex){
  annex[4]=[524.635,174.255,524.635,181.477,536.279,181.477,536.279,174.255]
  annex[2]=3.386
 }
}
function officeSash(q,l,x,b,t,w,n,light,mullion=false){
 const y=(b+t)*.5,H=t-b
 q.box(x,y,.057,w+.149,H+.141,.116,eave,M.PLANK,31)
 q.front(x,y,.121,w,H,0x859598,M.BLINDS,[0,0,1,1])
 if(!l)return
 if(light){
  q.box(x,b+H*.302,.129,w,H*.604,.043,chalk,M.PLANK,17)
  for(let j=1;j<round(w/.117);j++)q.front(x+w*.5-j*.117,b+H*.302,.154,.012,H*.594,0xa8a593)
  q.box(x,b+H*.608,.157,w,.064,.065,eave,M.PLANK)
 }
 for(let j=0;j<=n;j++)q.box(x+w*(j/n-.5),y,.139,.054,H+.047,.061,eave,M.PLANK,29)
 q.box(x,b-.069,.15,w+.205,.092,.176,eave,M.PLANK,29)
 q.box(x,t+.047,.114,w+.169,.091,.079,eave,M.PLANK,29)
 if(mullion)q.box(x,b+H*.631,.132,w,.042,.063,chalk,M.PLANK)
}
function blocks(q,l){
 // Molded glass lights. The dark seam and rounded inner light are
 // separate from the narrow white return at the sides of the door.
 q.box(0,1.623,.042,.542,2.101,.062,cream,M.STUCCO)
 if(!l){
  q.front(0,1.621,.074,.509,2.081,frost,M.GLASS)
  return
 }
 const R=rng(6051)
 for(let i=0;i<=3;i++)q.box(.172*(i-1.5),1.621,.096,.019,2.079,.023,0xc8cbbb,M.PLANK,17)
 for(let i=0;i<=12;i++)q.box(0,.595+.171*i,.099,.529,.018,.017,0xa1a698,M.PLANK,17)
 for(let i=-1;i<=1;i++)for(let j=0;j<12;j++){
  let x=i*.172,y=.681+j*.171
  q.front(x,y,.076,.154,.154,tint(0x53675d,R.b(.817,1.106)),M.MATTE)
  q.front(x,y,.085,.139,.138,tint(0x475858,R.b(.778,1.237)),M.MATTE)
  if(l>1){
   q.front(x,y,.089,.119,.119,tint(frost,R.b(.673,1.088)),M.GLASS)
   q.front(x-.064,y,.092,.009,.112,0x758e86)
   q.front(x+.064,y,.092,.007,.128,0xecf4eb)
   q.front(x,y-.062,.092,.124,.009,0x6e897e)
  }
 }
}
// Short return ramp beside the three-riser stair. The outside rails
// follow its sloping edges, leaving a clear turn at the landing.
const near=.659,far=1.889,start=-6.362,end=-1.966
function ramp(y){return .147+(y-start)*.386/(end-start)}
export function height605(x,z){
 if(x<517||x>536||z<152||z>210.387)return null
 let Y=z-163.822,D=524.109-x
 if(Y>=start&&Y<=end&&D>=near&&D<=far)return ramp(Y)
 if(Y>=-1.986&&Y<=2.105&&D>=-.936&&D<1.886)return .531
 if(Math.abs(Y)<=1.68&&D>=1.886&&D<2.558)return D<2.219?.384:.25
 if(D>=-.916&&D<2.751&&Y>start-.75&&Y<7.068)return .147
 if(x>521.864&&x<535.464&&z<157.327)return .143
 if(x<527.458&&x>517.545&&z>=186.478&&z<189.251)return .15
 if(x>=521.217&&x<=524.13&&z>=189.251)return .149
 if(x<524.642&&z>174.249&&z<181.479)return .149
 return null
}
function entrance(q,l){
 q.box(0,1.761,-.919,4.092,2.776,.084,0xc6b49c,M.STUCCO)
 q.box(0,2.903,-.452,4.131,.512,.923,wall,M.STUCCO)
 const f=q.sub(0,-.846)
 for(let s of pair){
  blocks(f.sub(.86*s,0),l)
  f.box(.568*s,1.626,.052,.078,2.246,.162,eave,M.PLANK)
 }
 f.box(0,1.58,.046,1.077,2.126,.094,ivy,M.PLANK)
 // The deep green leaf is solid. Only the two sidelights are glazed.
 f.box(0,1.592,.101,.858,1.975,.023,0x184637,M.PLANK,31)
 f.box(0,1.207,.128,.382,.099,.039,bronze,M.METAL)
 f.box(0,1.219,.148,.367,.071,.011,0xae895b,M.METAL)
 f.box(0,1.175,.149,.328,.012,.012,iron,M.METAL)
 for(let s of pair)f.box(.507*s,1.597,.092,.072,2.083,.031,ivy,M.PLANK)
 if(l){
  f.box(.418,1.562,.153,.086,.217,.049,bronze,M.METAL)
  f.pipe([.42,1.514,.177],[.42,1.513,.228],.041,0xc9a765,M.METAL)
  f.pipe([.42,1.513,.23],[.297,1.524,.231],.021,0xc9a765,M.METAL)
  f.box(-.007,.646,.106,.982,.159,.032,bronze,M.METAL)
  q.pole(0,-.445,2.567,.08,.153,0xffdaa0,M.GLOW,.15,11)
  touchpad(q.sub(-1.362,.069),l)
  q.box(-1.406,2.156,.077,.098,.074,.023,bronze,M.METAL)
 }
 sign(q,-3.108,1.473,.016,.601,.241,'605',0x664b3d,'Fraunces',498,3)
 sign(q,-3.108,1.491,.031,.601,.241,'605',0x905542,'Fraunces',498,3)
 q.box(.052,.319,.473,4.081,.424,2.824,slab,M.AGGREGATE,31)
 q.flat(.031,.536,-.315,1.386,.621,0x554732,M.FABRIC)
 for(let i=0;i<2;i++){
  q.box(0,.117+(2-i)*.067,2.054+i*.333,3.355,.133*(2-i),.343,slab,M.AGGREGATE,31)
  q.box(0,.113+(2-i)*.131,2.228+i*.333,3.364,.028,.042,tan,M.AGGREGATE,17)
 }
 q.flat(-.006,.147,2.799,3.362,.739,slab,M.AGGREGATE)
 for(let s of pair){
  const head=s<0?1.874:1.473
  q.pipe([s*1.036,1.449,head],[s*1.036,1.093,2.526],.028,metal,M.METAL)
  for(let z of [head+.02,2.516])q.pole(s*1.036,z,z>2?.142:.502,.945,.025,metal,M.METAL)
 }
 // Side ramp from the planted northern end of the porch.
 const a=far,b=near,r=start,L=end
 let p=(x,z)=>q.p(x,ramp(x),z)
 q.b.quad(p(r,a),p(L,a),p(L,b),p(r,b),slab,M.AGGREGATE)
 for(let z of [a,b]){
  q.b.quad(p(r,z),p(L,z),q.p(L,.089,z),q.p(r,.089,z),0xa49784,M.AGGREGATE)
  let Y=z===a?1.015:.997
  q.pipe([r-.05,Y,z],[L,1.406,z],.026,metal,M.METAL)
  for(let i=0;i<5;i++)q.pole(r+i*(L-r)*.25,z,.126,Y-.128+i*.098,.023,metal,M.METAL)
 }
 q.flat(-5.91,.149,1.828,1.083,2.548,slab,M.AGGREGATE)
}
function oldGround(q,l){
 const R=rng(605)
 border(q.sub(-3.967,2.371,0,.022),l,2.748,.918,.568,herb,0xeee1ba,6053)
 border(q.sub(4.578,1.333,0,.019),l,4.971,2.097,.388,0x637047,0xc0a857,6057)
 border(q.sub(7.252,-2.261,0,.014),l,.759,4.544,.454,0x7b7948,0xe0a162,6059)
 if(l){
  for(let i=0;i<19;i++){
   let x=R.b(2.135,6.617),z=R.b(.929,2.677)
   tuft(q,x,.143,z,R.b(.413,.814),R.b(.464,.919),tint(0x9e984d,R.b(.794,1.191)),R)
  }
  for(let j=0;j<4;j++){
   let x=2.469+R.b(-.31,.482),z=.717+R.b(-.291,.214)
   bush(q,x,.168,z,.356,R.b(.859,1.483),0x62683d,R,l)
  }
 }
 q.flat(-9.201,.141,-4.906,6.072,14.054,0xa59983,M.CONCRETE)
 q.flat(-8.963,.146,-4.931,1.332,13.981,slab,M.AGGREGATE)
 q.flat(-10.148,.148,.95,4.034,1.276,slab,M.AGGREGATE)
 // The west edge of the Hamilton apron meets this driveway at 533.653.
 // The remainder of the concrete landing belongs to 512 Hamilton.
 if(l){
  for(let i=0;i<6;i++)q.flat(-9.649,.152,-9.512+i*1.841,5.261,.017,0x938977,M.CONCRETE)
  for(let i=0;i<2;i++)q.flat(-7.969-i*2.067,.153,-4.678,.021,11.037,0x978974,M.CONCRETE)
  const hedge=q.sub(-7.115,-4.916,h,.021)
  border(hedge,l,9.425,.914,1.024,0x505730,0,6055,true)
 }
 q.flat(8.889,.131,-4.441,1.413,11.654,0xb9ad9a,M.CONCRETE)
}
function office605(b,rec,l,g){
 const q=new Frame(b,524.109,163.822,h)
 if(g){
  g.rect(q,-1.036,2.192,.057,.675,.033)
  g.rect(q,1.036,1.992,.057,1.132,.033)
  for(let z of [near,far])g.rect(q,(start+end)*.5,z,end-start,.046,.03)
  g.rect(q,2.052,.105,.065,2.106,.031)
  g.rect(q,-7.115,-4.916,.831,9.392)
  g.rect(q,2.384,.717,.658,.643)
  return
 }
 const v=q.sub(.217,-4.963)
 v.box(0,1.581,-.463,13.626,3.155,8.881,wall,M.STUCCO,31)
 for(let s of pair){
  const w=s<0?4.621:4.936,edge=s<0?1.975:2.095
  q.box(s*(w*.5+edge),1.58,-.504,w,3.109,1.017,wall,M.STUCCO,31)
  q.box(s*(w*.5+edge),.302,.031,w,.468,.113,tan,M.STUCCO,31)
 }
 q.box(.047,.366,-.33,4.068,.303,.939,slab,M.AGGREGATE)
 entrance(q,l)
 officeSash(q,l,-3.101,2.154,2.794,.907,1,false)
 officeSash(q,l,4.511,1.718,2.794,1.747,1,false,true)
 let side=v.sub(-6.817,.028,h)
 for(let [x,w] of [[-3.343,1.301],[-.234,1.197],[3.54,1.773]])officeSash(side,l,x,.867,2.632,w,1,true)
 side.box(1.587,1.687,.061,.477,.63,.056,eave,M.METAL)
 if(l)sign(side,1.59,1.728,.094,.358,.134,'605',0x913f35,'Sans',678,5)
 for(let s of pair)officeSash(v.sub(6.815,0,-h),l,s*3.021,.881,2.581,1.518,1,true)
 let back=v.sub(0,-4.924,pi)
 for(let x of [-4.668,-2.371,2.41,4.668])officeSash(back,l,x,.927,2.561,1.501,1,true)
 back.box(0,1.492,.061,1.097,2.035,.099,ivy,M.PLANK)
 back.front(0,1.909,.114,.861,.862,0x778781,M.BLINDS,[0,0,1,1])
 back.box(0,.279,.366,1.462,.469,.781,slab,M.AGGREGATE)
 for(let s of pair)back.box(s*.536,1.526,.117,.078,2.064,.109,chalk,M.PLANK)
 // Ridge extends a short way over the southern storage room.
 roof605(v.sub(0,0,-h),l)
 // Short off-center vent stack, close to the front side of the hip.
 q.box(3.014,5.275,-3.205,.526,1.057,.487,chalk,M.STUCCO)
 q.box(3.014,5.821,-3.208,.566,.045,.546,eave,M.STONE)
 if(l)q.flat(3.013,5.845,-3.207,.337,.356,iron,M.GRAVEL)
 q.box(8.019,1.564,-5.426,1.993,3.057,2.896,wall,M.STUCCO,31)
 hipped(q.sub(8.014,-5.399),2.361,3.331,3.154,3.772,roof,chalk,l,.142)
 officeSash(q.sub(7.968,-3.979),l,0,1.72,2.768,1.14,1,false)
 if(l)for(let s of pair){
  let x=s*7.209+.218
  q.pole(x,.198,.153,2.966,.059,chalk,M.METAL)
  q.pipe([x,3.055,.198],[x,3.103,.82],.054,eave,M.METAL)
  q.pipe([x,.231,.198],[x,.158,.42],.054,chalk,M.METAL)
 }
 oldGround(q,l)
}


function trellis(q,l){
 // The roof behind stops at the fascia. Vines wrap the near post and
 // spread over open timbers, thickest above the left picture window.
 const f=q.sub(0,.621,.215),wood=0x766e57,c=0x817a65
 f.box(0,2.926,1.162,7.71,.222,.203,wood,M.PLANK)
 f.box(0,2.845,.824,7.371,.108,.133,c,M.PLANK)
 for(let x of [-3.467,2.941]){
  f.box(x,1.523,1.102,.148,2.747,.163,wood,M.PLANK)
  f.box(x,.24,1.102,.204,.194,.231,slab,M.AGGREGATE)
 }
 for(let i=-6;i<=6;i++){
  const x=i*.627,z=1.541,start=-(.649+x*.213)
  f.box(x,3.053,(start+z)*.5,.106,.194,z-start,c,M.PLANK)
  if(l===2)f.front(x,3.053,z+.001,.103,.19,wood,M.PLANK)
 }
 const seed=19609,bark=0x705136
 const path=[[-3.282,.143,1.189],[-3.421,.688,1.326],[-3.263,1.236,1.257],[-3.28,1.785,1.268],
  [-2.856,2.488,1.457],[-2.062,2.991,1.495],[-1.031,3.145,1.667],[.588,3.146,1.183],[1.427,3.162,1.579],[3.745,3.053,1.401]]
 for(let i=1;i<path.length;i++)f.pipe(path[i-1],path[i],.131-.012*i,bark,M.BARK,.126-.012*i,l?7:4)
 if(!l)return
 // Twisted lower canes give way to thin bare tips at the southern end.
 for(let s=0;s<3;s++){
  let a=path[0]
  for(let i=1;i<=18;i++){
   const y=i/18*5,k=Math.floor(y),t=y-k
   let [x,Y,z]=path[k].map((v,j)=>v+(path[k+1][j]-v)*t)
   const b=[x+.18*Math.sin(i*.741+s*2.106),Y,z+.17*Math.cos(i*.741+s*2.106)]
   f.pipe(a,b,.063-.0017*i,tint(bark,.93+s*.154),M.BARK,.061-.0017*i,l===2?7:4)
   a=b
  }
 }
 const R=rng(seed),leaves=[0xb88c2f,0x8c933e,0xc58d2e,0x98983b,0xc8aa4d,0x939039]
 for(let j=0;j<30;j++){
  let x=-3.432+j*.235+R.b(-.108,.123),z=R.b(.871,1.594)
  let H=3.187+R.b(-.035,.076)-Math.max(0,x)*.042
  let t=R.b(.137,.244)*Math.min(1.353,Math.max(.454,1-x*.251)),Y=H-t*.953
  let a=[x-.563,3.184,1.218],b=[x,H,z]
  f.pipe(a,b,.022,bark,M.BARK,.014,5)
  if(j%3!==2||x<.018)bush(f,x,Y,z,t,t*1.272,R.pick(leaves),R,l)
  if(l!==2)continue
  for(let i=0;i<4;i++){
   const u=x+R.b(-.309,.507),v=z+R.b(.127,.432),D=(x<-.611?1.186:.568)*R.b(.421,1)
   const tip=[u+.093,H-D,v+.019],mid=[u,H-.28*D,v]
   f.pipe(b,mid,.011,bark,M.BARK,.006,4)
   f.pipe(mid,tip,.008,bark,M.BARK,.004,4)
   if(x>-.095&&R()<.538)continue
   for(let k=0;k<4;k++){
    const U=u+.01+.024*k,V=v+.015*k,T=mid[1]-.171*D*k,r=R.b(.068,.126)
    const s=k%2===0?-1:1
    const p=f.p(U,T,V),m=f.p(U+.058*s,T-r*.035,V+.067),n=f.p(U+r*s,T-r*.905,V+.122)
    const o=f.p(U+.011*s,T-r*.865,V+.066)
    f.b.quad(p,m,n,o,R.pick(leaves),M.MATTE,unit(-f.v+s*.26,.388,f.u))
   }
  }
 }
}
function clinicDoor(f,l){
 f.box(0,1.248,.031,1.049,2.212,.182,0x2d302d,M.PLANK)
 f.box(0,1.25,.136,.902,2.121,.028,warmWhite,M.PLANK,17)
 if(!l)return
 f.box(-.386,1.105,.168,.054,.234,.046,iron,M.METAL)
 f.pipe([-.381,1.126,.183],[-.387,1.114,.242],.031,iron,M.METAL)
 f.pipe([-.381,1.118,.238],[-.298,1.118,.237],.019,iron,M.METAL)
 f.box(0,.226,.156,.89,.116,.019,0xa3a195,M.METAL,17)
 f.box(0,.159,.446,1.023,.029,.546,0x524e3f,M.FABRIC)
 f.box(-.893,2.209,.126,.148,.115,.194,bronze,M.METAL)
}
function ribbed(q,l,w,b,t,d=.2){
 q.box(0,(t+b)*.5,-d*.5,w,t-b,d,gray,M.PLANK,31)
 const n=round(w/.264)
 if(l)for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5)
  q.box(x,(b+t)*.5,.009,.037,t-b,.029,0xa09f91,M.PLANK,29)
  if(l===2)q.front(x-.02,(t+b)*.5,.014,.012,t-b,0x868778)
 }
}
function ceramicPot(q,l){
 q.pole(0,0,.156,.568,.241,cerulean,M.GLASS,.354,l?14:8)
 q.pole(0,0,.704,.071,.386,0x4a8f9e,M.GLASS,.379,14)
 q.pole(0,0,.761,.013,.349,bed,M.SOIL,.349,11)
 if(!l)return
 let R=rng(609)
 bush(q,0,.76,0,.39,.64,herb,R,l,0xb6527a)
 for(let i=0;i<6;i++)tuft(q,R.b(-.23,.24),.764,R.b(-.21,.28),.301,.297,0xa0a264,R)
}
function office609(b,r,l,g){
 const q=new Frame(b,524.635,177.866,h),hood=q.sub(0,.621,.215)
 if(g){
  for(let x of [-3.467,2.941])g.post(hood,x,1.102,x<0?.295:.13)
  g.post(q,.661,.539,.332)
  g.rect(q,-1.957,2.274,3.519,.745)
  g.rect(q,-.682,-12.128,1.276,.657)
  return
 }
 const v=q.sub(0,-3.888)
 v.box(0,1.422,-3.852,7.211,2.752,7.779,gray,M.PLANK,31)
 v.box(0,2.807,-1.886,7.98,.127,12.449,0xa2a49a,M.METAL)
 v.flat(0,2.882,-1.881,7.948,12.36,0x99978c,M.ROOF)
 v.box(0,2.828,-7.819,7.946,.18,.149,chalk,M.PLANK)
 for(let s of pair){
  let side=q.sub(s*3.608,-5.792,-s*h)
  ribbed(side,l,11.612,.124,2.799,.13)
  officeSash(side,l,s*2.515,.993,2.377,1.845,2,false,true)
  officeSash(side,l,-s*2.108,1.316,2.368,1.187,1,false)
  q.box(s*3.836,2.791,-5.786,.107,.178,12.651,cream,M.METAL)
  q.pole(s*3.667,-10.959,.14,2.693,.051,cream,M.METAL)
 }
 const back=q.sub(0,-11.648,pi)
 ribbed(back,l,7.213,.114,2.836)
 officeSash(back,l,-2.544,1.057,2.482,1.311,1,false)
 back.box(1.662,1.282,.039,1.074,2.21,.142,iron,M.METAL)
 back.front(1.662,1.289,.117,.976,2.126,gray,M.METAL)
 grille(back,1.662,.655,.124,.81,.507,ash,l)
 if(l){
  cart(back.sub(.353,.532),l)
  cart(back.sub(1.011,.538),l,0x334d40)
 }
 room(q,7.152,2.732,3.804,0xd4cdbf,0xb4aa95,eave,.161)
 for(let [x,w] of [[-3.043,1.121],[.112,2.212],[2.337,.25],[3.493,.23]])ribbed(q.sub(x,.041),l,w,.156,2.781)
 ribbed(q.sub(0,.037),l,7.201,2.318,2.797)
 for(let [x,w] of [[-1.698,1.605],[2.912,.931]]){
  ribbed(q.sub(x,.036),l,w,.143,.721)
  glazing(q,x,w,.736,2.321,1,iron,l,-.024,0,.079,.681)
  q.box(x,.718,.065,w+.103,.072,.201,warmWhite,M.PLANK)
  if(l){
   let a=q.sub(x,-.929)
   a.box(0,.906,.072,w*.749,.063,.732,0xbd9b71,M.MAPLE)
   for(let s of pair)a.box(s*w*.313,.516,.07,.049,.768,.663,metal,M.METAL)
   a.box(-.108,1.121,0,.059,.311,.076,iron,M.METAL)
   a.box(-.112,1.23,.01,.569,.361,.064,0x383c3b,M.METAL)
   a.front(-.092,1.226,.049,.45,.239,0x616965,M.GLASS)
   chair(a.sub(.043,-.582,x*.277,.164),l,slate,iron)
   a.box(0,2.684,-.786,w*.701,.059,.269,0xffe4b8,M.GLOW)
   if(x<0){
    const R=rng(6098)
    a.box(.114,1.382,-2.606,w*.843,2.171,.401,0x826141,M.PLANK)
    for(let j=0;j<5;j++){
     let y=.715+.354*j,u=-.61+R.b(.016,.129)
     a.box(.112,y,-2.342,w*.839,.036,.149,0xbb9b73,M.PLANK)
     for(let i=0;i<13;i++){
      let c=R.pick([0x6d833c,0x88513b,0xd8ceb1,0x576064,0x303631,0x953c33,0xb8b79d]),t=R.b(.196,.326),w=R.b(.047,.106)
      a.box(u,t*.5+y,-2.312,w-.007,t,.134,c,M.FABRIC)
      if(l===2&&R()>.284)a.front(u,y+t-.066,-2.238,w*.733,.037,0xd8d3ae)
      u+=w+.013+(R()>.873?.156:0)
      if(u>.628)break
     }
    }
   }else{
    a.box(.089,.743,-2.509,1.282,.822,.671,0xa8845f,M.PLANK)
    a.box(.089,1.16,-2.478,1.359,.062,.736,0xcdad82,M.MAPLE)
    for(let s of pair)a.box(.089+.313*s,.748,-2.163,.591,.781,.046,0xc09a6c,M.MAPLE)
    a.box(.103,1.937,-2.798,1.187,.88,.059,iron,M.METAL)
    a.front(.103,1.937,-2.761,1.097,.816,warmWhite)
    a.front(.103,1.938,-2.753,.908,.632,0x73857e,M.FABRIC)
    a.disk(.245,2.014,-2.745,.214,.224,0xc49861,M.FABRIC,13)
    pots(a,.362,-2.339,rng(6091),l,.488,0,1.203)
   }
  }
 }
 clinicDoor(q.sub(1.694,0),l)
 const logo=q.sub(-.083,.112)
 logo.box(0,1.861,0,1.433,.416,.054,0xe7e1d5,M.METAL)
 sign(logo,0,1.915,.035,1.305,.273,'RiKKE',0x245196,'Sans',741,3)
 sign(logo,0,1.746,.036,1.268,.087,'CHIROPRACTIC',0x254c85,'Sans',701,4)
 sign(logo,.981,1.736,.032,.381,.156,'609',iron,'Sans',636,4)
 touchpad(q.sub(.923,.057),l)
 q.box(0,.114,.734,7.166,.071,1.613,slab,M.AGGREGATE,31)
 trellis(q,l)
 q.flat(1.687,.145,1.992,2.918,2.162,0xb9af9e,M.AGGREGATE)
 q.flat(.853,.148,1.763,1.607,2.501,slab,M.AGGREGATE)
 ceramicPot(q.sub(.661,.539),l)
 if(l){
  const R=rng(6099)
  for(let j=0;j<11;j++)tuft(q,-3.621+j*.297,.153,R.b(1.482,2.837),R.b(.441,.727),R.b(.307,.578),tint(0xbba363,R.b(.753,1)),R)
  pots(q,-2.618,.811,R,l)
 }
 border(q.sub(-2.139,2.334,0,.019),l,3.505,.939,.588,0x7b823f,0xf8d284,609)
 border(q.sub(3.394,1.591,0,.024),l,1.073,1.084,.677,herb,0xda883c,613)
 q.flat(.17,.127,-12.623,7.865,2.079,0x8b8174,M.CONCRETE)
}
const warmWhite=0xf0e8d8
export const cowperCornerOffices={57623:office605,57587:office609}

function roof605(q,l){
 // The 3DEP ridge clears the small southern room by nearly two metres.
 // The north plane ends the ridge early, at the chimney-free end.
 const w=5.689,n=-7.578,p=-2.013,t=7.519,y=3.154,Y=5.821,c=0x948c79
 q.b.tri(q.p(-w,y,n),q.p(w,y,n),q.p(0,Y,p),c,M.ROOF,unit(0,p-n,y-Y),[-w/2.546,0,w/2.546,0,0,2.426])
 q.box(0,y-.059,-.026,2*w,.106,t-n-.055,chalk,M.PLANK)
 q.box(0,y-.014,n,2*w+.104,.174,.121,eave,M.PLANK)
 q.box(0,Y-.006,(p+t)*.5,.156,.077,t-p,tint(c,1.11),M.ROOF)
 q.b.tri(q.p(-w,y-.043,6.818),q.p(w,y-.043,6.818),q.p(0,Y-.026,6.818),wall,M.STUCCO)
 for(let s of pair){
  const a=q.p(w*s,y,n),b=q.p(w*s,y,t),d=q.p(0,Y,p),e=q.p(0,Y,t),N=unit((Y-y)*s,w,0)
  q.b.tri(a,b,e,c,M.ROOF,N,[n/2.546,0,t/2.546,0,t/2.546,2.431])
  q.b.tri(a,e,d,c,M.ROOF,N,[n/2.546,0,t/2.546,2.431,p/2.546,2.431])
  q.box(w*s,y-.094,-.029,.109,.221,t-n+.069,eave,M.PLANK)
  q.beam([w*s,y-.058,t],[0,Y-.058,t],.143,.141,eave,M.PLANK)
  q.b.quad(q.p(w*s,y-.082,t),q.p(0,Y-.08,t),q.p(0,Y-.08,6.787),q.p(w*s,y-.082,6.787),eave,M.PLANK)
  if(!l)continue
  q.b.tube(a,d,.062,.048,tint(c,1.07),M.ROOF,7,false)
  q.box(w*s,y+.015,-.031,.146,.064,t-n+.142,chalk,M.METAL)
  q.beam([w*s,y+.021,t],[0,Y+.021,t],.058,.178,chalk,M.PLANK)
 }
 grille(q,0,5.154,6.839,.835,.26,0xece3d3,l)
}
