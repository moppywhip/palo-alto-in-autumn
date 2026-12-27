// At Hamilton the north office has the original hip, a deep recessed
// green doorway and a fan of glass block. The smaller office just south
// of it is the one with the projecting, slightly skewed front hood.
import {Frame} from './mesh.js'
import {M,pi,round,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {bush,tuft,pots} from './garden.js'
import {glazing,entry,room} from './display.js'
import {grille} from './eastMasonry.js'
import {border,pair,cart} from './eastHomeParts.js'
import {hipped} from './woodwork.js'
import {touchpad} from './eastHomeModern.js'
import {chair} from './props.js'

const h=pi/2,wall=0xcfbfa5,eave=0xf3ede2,chalk=0xe7e1d1,tan=0xae9474
const roof=0x847d75,ash=0x726b62,metal=0x53584d,gray=0xc2c4bc
const bronze=0x73614a,iron=0x414541,slate=0x617073,silver=0xb6b6a9
const ivy=0x18473a,frost=0xb9cbbe,bed=0x735439,herb=0x657641
const slab=0xcabea9,cerulean=0x255b8b,cream=0xece5d3

export function cornerSurvey(data){
 const old=data.b.find(r=>r[0]===57623)
 if(old){
  old[4]=[524.109,157.226,524.109,162.659,524.982,162.659,524.982,164.984,
    524.109,164.984,524.109,170.853,528.088,170.853,528.088,172.829,530.982,172.829,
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
 for(let i=-1;i<=1;i++)for(let j=0;j<12;j++){
  let x=i*.172,y=.681+j*.171
  q.front(x,y,.076,.161,.161,tint(frost,R.b(.883,1.074)),M.GLASS)
  if(l>1){
   q.front(x,y,.078,.117,.119,tint(frost,R.b(.817,1.228)),M.GLASS)
   q.front(x-.064,y,.079,.009,.112,0x758e86)
   q.front(x+.064,y,.079,.007,.128,0xecf4eb)
   q.front(x,y-.062,.079,.124,.009,0x6e897e)
  }
 }
}
// Short return ramp beside the three-riser stair. The outside rails
// follow its sloping edges, leaving a clear turn at the landing.
const near=.659,far=1.889,start=-5.828,end=-1.21
function ramp(y){return .147+(y-start)*.386/(end-start)}
export function height605(x,z){
 if(x<517||x>536||z<152||z>210.387)return null
 let Y=z-163.822,D=524.109-x
 if(Y>=start&&Y<=end&&D>=near&&D<=far)return ramp(Y)
 if(Y>=-1.226&&Y<=1.267&&D>=-.936&&D<1.886)return .531
 if(Math.abs(Y)<=1.069&&D>=1.886&&D<2.558)return D<2.219?.384:.25
 if(D>=-.916&&D<2.751&&Y>start-.75&&Y<7.068)return .147
 if(x>521.864&&x<535.464&&z<157.327)return .143
 if(x<527.458&&x>517.545&&z>=186.478&&z<189.251)return .15
 if(x>=521.217&&x<=524.13&&z>=189.251)return .149
 if(x<524.642&&z>174.249&&z<181.479)return .149
 return null
}
function entrance(q,l){
 q.box(0,1.761,-.919,2.391,2.776,.084,0xc6b49c,M.STUCCO)
 q.box(0,2.903,-.452,2.531,.512,.923,wall,M.STUCCO)
 const f=q.sub(0,-.846)
 for(let s of pair){
  blocks(f.sub(.86*s,0))
  f.box(.568*s,1.626,.052,.078,2.246,.162,eave,M.PLANK)
 }
 f.box(0,1.58,.046,1.077,2.126,.094,ivy,M.PLANK)
 f.front(0,1.879,.096,.847,1.286,0x608487,M.WINDOW,[0,0,1,1])
 for(let i of [-1,0,1]){
  f.box(i*.221,1.878,.117,.031,1.315,.051,ivy,M.PLANK)
  f.box(0,1.88+i*.306,.119,.854,.034,.039,ivy,M.PLANK)
 }
 for(let s of pair){
  f.box(s*.214,.888,.111,.382,.424,.047,0x205141,M.PLANK)
  f.front(s*.214,.878,.137,.324,.351,ivy,M.PLANK)
  f.box(s*.49,1.893,.109,.121,1.421,.067,ivy,M.PLANK)
 }
 if(l){
  f.box(.418,1.562,.153,.086,.217,.049,bronze,M.METAL)
  f.pipe([.42,1.514,.177],[.42,1.513,.228],.041,0xc9a765,M.METAL)
  f.pipe([.42,1.513,.23],[.297,1.524,.231],.021,0xc9a765,M.METAL)
  f.box(-.007,.646,.106,.982,.159,.032,bronze,M.METAL)
  q.pole(0,-.445,2.567,.08,.153,0xffdaa0,M.GLOW,.15,11)
  touchpad(q.sub(-1.362,.069),l)
  q.box(-1.406,2.156,.077,.098,.074,.023,bronze,M.METAL)
 }
 sign(q,-1.766,2.139,.016,.683,.266,'605',0x80664d,'Fraunces',572,3)
 sign(q,-1.766,2.149,.031,.683,.266,'605',0x274130,'Fraunces',572,3)
 q.box(.02,.319,.473,2.492,.424,2.824,slab,M.AGGREGATE,31)
 q.flat(.031,.536,-.315,1.386,.621,0x554732,M.FABRIC)
 for(let i=0;i<2;i++){
  q.box(0,.117+(2-i)*.067,2.054+i*.333,2.106,.133*(2-i),.343,slab,M.AGGREGATE,31)
  q.box(0,.113+(2-i)*.131,2.228+i*.333,2.094,.028,.042,tan,M.AGGREGATE,17)
 }
 q.flat(-.006,.147,2.799,2.067,.739,slab,M.AGGREGATE)
 for(let s of pair){
  const head=s<0?1.858:1.473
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
 q.flat(-5.298,.149,1.828,1.357,2.548,slab,M.AGGREGATE)
}
function oldGround(q,l){
 const R=rng(605)
 border(q.sub(-3.946,2.371,0,.022),l,3.747,.918,.568,herb,0xeee1ba,6053)
 border(q.sub(4.477,1.423,0,.019),l,5.913,2.293,.466,0x607644,0xdfc979,6057)
 border(q.sub(7.252,-2.261,0,.014),l,.759,4.544,.454,0x7b7948,0xe0a162,6059)
 if(l){
  for(let i=0;i<19;i++){
   let x=R.b(1.884,6.617),z=R.b(.929,2.677)
   tuft(q,x,.143,z,R.b(.413,.814),R.b(.464,.919),tint(0x9e984d,R.b(.794,1.191)),R)
  }
  for(let j=0;j<4;j++){
   let x=1.752+R.b(-.41,.33),z=1.894+R.b(-.311,.219)
   bush(q,x,.168,z,.356,R.b(1.135,1.978),0x435330,R,l)
  }
 }
 q.flat(-9.201,.141,-4.906,6.072,14.054,0xa59983,M.CONCRETE)
 q.flat(-8.963,.146,-4.931,1.332,13.981,slab,M.AGGREGATE)
 q.flat(-10.148,.148,.95,4.034,1.276,slab,M.AGGREGATE)
 q.flat(-10.27,.149,-10.811,4.287,1.767,slab,M.AGGREGATE)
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
  g.rect(q,1.267,.101,.061,2.082,.031)
  g.rect(q,-7.115,-4.916,.831,9.392)
  g.rect(q,1.758,1.937,.682,.655)
  return
 }
 const v=q.sub(.217,-4.963)
 v.box(0,1.581,-.463,13.626,3.155,8.881,wall,M.STUCCO,31)
 for(let s of pair){
  const w=s<0?5.433:5.869
  q.box(s*(w*.5+1.163),1.58,-.504,w,3.109,1.017,wall,M.STUCCO,31)
  q.box(s*(w*.5+1.163),.302,.031,w,.468,.113,tan,M.STUCCO,31)
 }
 q.box(.009,.366,-.33,2.35,.303,.939,slab,M.AGGREGATE)
 entrance(q,l)
 officeSash(q,l,-3.846,.943,2.481,2.853,3,false,true)
 officeSash(q,l,4.478,.941,2.481,2.958,3,false,true)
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
 hipped(q.sub(.248,-4.801),15.094,11.364,3.187,5.811,roof,eave,l,.496)
 q.box(8.019,1.564,-5.426,1.993,3.057,2.896,wall,M.STUCCO,31)
 hipped(q.sub(8.014,-5.399),2.361,3.331,3.154,3.772,roof,chalk,l,.142)
 if(l)for(let s of pair){
  let x=s*7.209+.218
  q.pole(x,.198,.153,2.966,.059,chalk,M.METAL)
  q.pipe([x,3.055,.198],[x,3.103,.82],.054,eave,M.METAL)
  q.pipe([x,.231,.198],[x,.158,.42],.054,chalk,M.METAL)
 }
 oldGround(q,l)
}


function fascia(q,l){
 // A shallow hood rotated toward Hamilton. Its outer edge and the
 // battens below it lead to the unusually narrow side yard.
 const hood=q.sub(0,.621,.215)
 hood.box(.013,3.059,-.17,7.681,.311,2.996,0xb8bab3,M.METAL)
 hood.box(.019,2.893,-.156,7.548,.051,2.863,eave,M.PLANK)
 hood.box(0,3.219,-.164,7.742,.066,3.074,0xa7aaa4,M.METAL)
 hood.box(0,3.061,1.36,7.693,.276,.057,cream,M.PLANK)
 hood.box(0,2.906,1.376,7.791,.061,.079,bronze,M.METAL)
 if(l){
  for(let i=-6;i<=6;i++)hood.box(i*.562,2.843,-.149,.072,.069,2.782,silver,M.METAL)
  for(let x of [-2.72,.635,2.731])hood.pole(x,.433,2.782,.086,.112,0xffe5b3,M.GLOW,.121,9)
  for(let x of [-3.467,2.941]){
   hood.box(x,1.505,1.102,.077,2.688,.077,gray,M.METAL)
   hood.box(x,.216,1.102,.177,.156,.167,slab,M.AGGREGATE)
  }
 }else for(let x of [-3.467,2.941])hood.box(x,1.467,1.101,.084,2.77,.084,gray,M.METAL)
}
function ribbed(q,l,w,b,t,d=.2){
 q.box(0,(t+b)*.5,-d*.5,w,t-b,d,gray,M.PLANK,31)
 const n=round(w/.153)
 if(l)for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5)
  q.box(x,(b+t)*.5,.022,.043,t-b,.061,0xc3c6bd,M.PLANK,29)
  if(l===2)q.front(x-.023,(t+b)*.5,.015,.018,t-b,0x919891)
 }
}
function ceramicPot(q,l){
 q.pole(0,0,.156,.568,.241,cerulean,M.GLASS,.354,l?14:8)
 q.pole(0,0,.704,.071,.386,0x407194,M.GLASS,.379,14)
 q.pole(0,0,.761,.013,.349,bed,M.SOIL,.349,11)
 if(!l)return
 let R=rng(609)
 bush(q,0,.76,0,.39,.64,herb,R,l,0xb6527a)
 for(let i=0;i<6;i++)tuft(q,R.b(-.23,.24),.764,R.b(-.21,.28),.301,.297,0xa0a264,R)
}
function office609(b,r,l,g){
 const q=new Frame(b,524.635,177.866,h),hood=q.sub(0,.621,.215)
 if(g){
  for(let x of [-3.467,2.941])g.post(hood,x,1.102,.083)
  g.post(q,1.208,.793,.357)
  g.rect(q,-1.957,2.274,3.519,.745)
  g.rect(q,-.682,-12.128,1.276,.657)
  return
 }
 const v=q.sub(0,-3.888)
 v.box(0,1.422,-3.852,7.211,2.752,7.779,gray,M.PLANK,31)
 v.box(0,2.807,-1.773,7.985,.127,12.676,0xa2a49a,M.METAL)
 v.flat(0,2.882,-1.769,7.948,12.581,0x99978c,M.ROOF)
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
 for(let [x,w] of [[-3.316,.593],[-.507,.437],[1.259,.436],[3.315,.609]])ribbed(q.sub(x,.041),l,w,.156,2.781)
 ribbed(q.sub(0,.037),l,7.201,2.433,2.797)
 for(let [x,w] of [[-1.867,2.344],[2.246,1.614]]){
  ribbed(q.sub(x,.036),l,w,.143,.721)
  glazing(q,x,w,.736,2.44,1,iron,l,-.024,2.132,.05,.542)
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
     let y=.715+.354*j,u=-.809+R.b(.016,.241)
     a.box(.112,y,-2.342,w*.839,.036,.149,0xbb9b73,M.PLANK)
     for(let i=0;i<13;i++){
      let c=R.pick([0x6d833c,0x88513b,0xd8ceb1,0x576064,0x303631,0x953c33,0xb8b79d]),t=R.b(.196,.326),w=R.b(.047,.106)
      a.box(u,t*.5+y,-2.312,w-.007,t,.134,c,M.FABRIC)
      if(l===2&&R()>.284)a.front(u,y+t-.066,-2.238,w*.733,.037,0xd8d3ae)
      u+=w+.013+(R()>.873?.156:0)
      if(u>.947)break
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
 entry(q,.396,-.043,1.287,2.47,ivy,l,null,false,2.173,.156)
 sign(q,.397,2.318,.026,.396,.153,'609',eave,'Sans',676,5)
 touchpad(q.sub(-.504,.093),l)
 q.box(.396,.154,.385,1.291,.022,.677,0x645842,M.FABRIC)
 q.box(0,.114,.734,7.166,.071,1.613,slab,M.AGGREGATE,31)
 fascia(q,l)
 q.flat(1.687,.145,1.992,2.918,2.162,0xb9af9e,M.AGGREGATE)
 q.flat(.853,.148,1.763,1.607,2.501,slab,M.AGGREGATE)
 ceramicPot(q.sub(1.208,.793),l)
 if(l){
  const R=rng(6099)
  for(let j=0;j<11;j++)tuft(q,-3.621+j*.297,.153,R.b(1.882,2.837),R.b(.491,.792),R.b(.489,.981),tint(0xbba363,R.b(.753,1)),R)
  pots(q,-2.618,.811,R,l)
 }
 border(q.sub(-2.139,2.334,0,.019),l,3.505,.939,.588,0x7b823f,0xf8d284,609)
 border(q.sub(3.394,1.591,0,.024),l,1.073,1.084,.677,herb,0xda883c,613)
 q.flat(.17,.127,-12.623,7.865,2.079,0x8b8174,M.CONCRETE)
}
const warmWhite=0xf0e8d8
export const cowperCornerOffices={57623:office605,57587:office609}
