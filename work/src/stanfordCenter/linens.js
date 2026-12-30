// Long, narrow home showrooms at the ends of J. The swatch wall runs
// into Azmoor Place. On the other side of the block the bedding windows
// straddle the short door facing the department-store planting beds.
import {M,pi,sin,cos,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {folded} from '../stanfordMall/merch.js'
import {desk,rounded} from '../stanfordMall/retail.js'
import {soffitLamp,letters,brass,black,chrome} from '../stanfordMall/shopfront.js'
import {cover} from './via.js'
import {install} from './structures.js'
import {shell,pane,lamps,sides,shopDoor,visit,steel,furnishing,rug,gold,bone,marble,paper} from './promenade.js'
import {illustration} from './textiles.js'
import {cushion,sac,throwPillow} from './upholstery.js'
import {frette,lovesac} from './jPlan.js'
const ink=0x263139,snow=0xf3edde,ash=0xccab75,teal=0x007e82,oat=0xe1ceb2
const weave=[0xe2d4c3,0x846d58,0xb2a48e,0xede7d9,0x5b493f,0x38465b,0x485a59,0x6d7376,0x5e6356,0xbf9164,0xddd6c6,0x746564,0x89949b,0xa56045,0xd7bba9]
const P=pi*.5
function front(q,u,l){
 const linen=u===frette,w=u.w,T=linen?6.614:7.769
 const cheek=linen?.218:.317
 const h=linen?3.817:3.77,b=linen?0x17303d:snow,cap=linen?4.649:5.168,leg=linen?0xae9266:steel
 const a=u.entry-u.width/2,d=u.entry+u.width/2
 pane(q,0,w,T,linen?bone:marble,.026,cap,.195,M.LIMESTONE)
 pane(q,0,w,cap,b,.045,h,.349,linen?M.METAL:M.STUCCO)
 for(let [x,X]of [[0,cheek],[w-cheek,w]])pane(q,x,X,T,linen?bone:marble,.081,0,.216)
 q.box(w/2,T,-.047,w+.013,.093,.326,chrome,M.METAL)
 if(linen){
  q.box(w/2,h+.014,.121,w-.373,.039,.199,gold,M.CHROME)
  q.box(w/2,h-.078,.142,w-.323,.124,.426,ink,M.METAL)
  letters(q,w/2,4.229,.085,2.677,.429,'FRETTE',0xefdcb0,'Baskerville',530,9,true,.041)
 }else{
  letters(q,w/2,4.409,.08,3.793,.438,'LOVESAC',teal,'Sans',660,4,false,.051)
  q.box(w*.5,h-.067,.393,w-.482,.173,1.153,0x92674c,M.PLANK)
  for(let j=0;j<4;j++)soffitLamp(q,(j+.5)*w*.217+.403,h-.157,.619,l,steel,.058)
 }
 for(let [x,X]of [[cheek,a],[d,w-cheek]]){
  const s=(x+X)*.5
  glazing(q,s,X-x,.065,h,linen?1:2,leg,l,-.139,3.019,.061,.331)
  q.box(s,.104,-.159,X-x,.233,.212,leg,M.METAL)
 }
 shopDoor(q,u,l,h,leg,-.189,linen?gold:chrome,2.948)
 q.flat(u.entry,.013,-.937,1.841,1.309,ink,M.FABRIC)
}
function setup(plan,u,a){
 const {q}=u,h=3.963
 cover(plan,u,h,u===frette?6.614:7.769,a,M.LIMESTONE)
 shell(plan,u,{height:h,ceiling:snow,paving:u===frette?M.LIMESTONE:M.STRIP_OAK,finish:u===frette?0xe7d6c1:0xc7a37d,wallColor:snow,wallMat:M.EGGSHELL})
 install(plan,q.sub(u.w*.5,0),(f,_,l)=>front(f.sub(-u.w*.5,0),u,l),null,u.w*.5+1.157)
 return (...a)=>furnishing(plan,u,...a)
}
function sectional(p,l,w,d,[c,n,arms,k]){
 const W=w/n
 for(let i=0;i<n;i++){
  const f=p.sub((i+.5)*W-w*.5,0)
  const x=i===0&&arms&1?.076:i===n-1&&arms&2?-.076:0
  rounded(f,.024,.066,W-.153,d-.143,.058,ink,M.MAPLE,4)
  rounded(f,.082,.184,W-.012,d-.028,.061,tint(c,.824),M.FABRIC,4)
  rounded(f.sub(0,-d*.5+.102),.204,.502,W-.011,.194,.054,c,M.FABRIC,5)
  if(x)rounded(f.sub(-Math.sign(x)*(W*.5-.081),.068),.216,.431,.149,d-.199,.053,c,M.FABRIC,5)
  const width=W-Math.abs(x)*2
  cushion(f.sub(x,.109,0,.38),l,width-.026,.251,d-.247,c,0,.043,tint(c,.86))
  cushion(f.sub(x,.309-d*.5,0,.697),l,width-.041,.207,.551,c,1.306,.079)
  if(x)throwPillow(f.sub(x>0?-.134:.12,.039,x>0?.217:-.202,.659),l,.451,weave[(i+k)%weave.length],1.248)
  if(l&&i===1){
   f.box(.083,.219,d*.5-.006,.105,.042,.023,paper,M.FABRIC)
   if(l===2)sign(f,.083,.219,d*.5+.008,.088,.026,'LOVESAC',teal,'Sans',560,4)
  }
 }
}
function swatches(q,l,w,d){
 q.box(0,1.653,-.102,w,3.31,.149,0xd1cbbe,M.MAPLE)
 q.box(0,.27,0,w,.545,d,ash,M.MAPLE)
 q.box(0,2.729,0,w,.093,d,ash,M.MAPLE)
 sign(q,0,3.01,-.02,w*.697,.14,'CHOOSE YOUR COVER',teal,'Sans',575,5)
 for(let j=0;j<4;j++){
  const n=Math.floor(w/.252)
  q.box(0,.576+j*.526,.014,w,.033,d,marble,M.METAL)
  for(let k=0;k<n;k++){
   const x=w*((k+.5)/n-.5),a=q.sub(x,.066,-.074,.644+j*.526)
   a.box(0,.208,0,w/n-.027,.426,.089,weave[(k+j*4)%weave.length],M.FABRIC)
   if(l){
    a.box(0,.045,.053,.057,.046,.022,bone,M.MATTE)
    a.box(0,.365,.051,w/n-.039,.016,.027,0xf0e5cb,M.MAPLE)
   }
  }
 }
}
function table(q,l,w,d){
 for(let s of sides)for(let t of sides)
  q.box(s*(w*.5-.071),.21,t*(d*.5-.08),.081,.415,.081,ink,M.METAL)
 rounded(q,.396,.067,w,d,.061,ash,M.MAPLE)
 for(let k=0;k<4;k++)q.sub(-.137,-.013,k*.088,.461+.021*k).box(0,0,0,.324,.019,.242,k===3?teal:paper,M.MATTE)
 if(l)q.pole(w*.297,0,.465,.039,.109,snow,M.GLAZE,.128,9)
}
export function modular(plan){
 const u=lovesac,{q}=u,put=setup(plan,u,bone)
 put(1.091,-1.426,.08,1.536,1.458,(p,l,w,d)=>sac(p,l,w,d,0x917d6f))
 put(5.214,-1.519,pi,1.406,1.437,(p,l,w,d)=>sac(p,l,w,d,0xbab5a9))
 put(1.061,-4.493,-P,3.86,1.041,sectional,[weave[3],4,3,8])
 put(5.679,-4.657,P,3.896,.412,swatches)
 put(5.559,-8.955,P,3.858,.864,(p,l,w,d)=>{
  p.box(0,1.741,-.321,w,3.44,.096,teal,M.MATTE)
  p.box(0,.415,0,w,.824,d,marble,M.MAPLE)
  letters(p,0,2.676,-.233,2.466,.313,'LOVESAC',paper,'Sans',635,3,true)
  for(let j=0;j<4;j++)throwPillow(p.sub(j*.794-1.193,.087,0,1.171),l,.654,weave[2*j+1],1.282)
 })
 put(1.208,-9.313,.051,1.788,1.821,(p,l,w,d)=>{
  sac(p,l,w,d,0x584b41)
  throwPillow(p.sub(.103,-.16,-.417,.681),l,.592,oat,.703)
 })
 put(1.013,-14.315,-P,4.116,1.079,sectional,[weave[5],4,3,3])
 put(2.085,-15.856,0,1.021,1.037,sectional,[weave[5],1,2,0])
 put(2.348,-13.393,0,.948,.811,table)
 put(5.306,-13.323,P,3.536,.965,sectional,[0x938c80,4,3,6])
 put(4.841,-18.765,0,1.823,.871,(p,l,w,d)=>desk(p,l,w,d,marble,M.LIMESTONE,teal,'LOVESAC',ink))
 put(1.245,-19.011,0,1.67,1.778,(p,l,w,d)=>sac(p,l,w,d,snow))
 put(3.145,-21.029,0,5.835,.227,(p,l,w,d)=>{
  p.box(0,2,0,w,4,d,bone,M.MAPLE)
  if(l)for(let i=0;i<12;i++)p.box(0,1.05+.131*i,.16,2.827,.092,.105,tint(ash,.658+i*.028),M.PLANK)
 })
 for(let [x,z,w,d]of [[1.874,-4.482,2.953,4.393],[2.998,-13.952,5.267,5.061]])
  put(x,z,0,w,d,(p,l,w,d)=>rug(p,w,d,0xc2b6a8,0x857360,1),null,false)
 for(let [x,z,a,n,t]of [[1.296,-4.493,-P,4,.934],[1.239,-14.315,-P,3,1.021],[5.076,-13.323,P,4,.809]])
  plan.bench(q.sub(x,z,a),n,t,.497)
 for(let [x,z,a,t]of [[.249,-4.562,-P,1],[.249,-13.966,-P,0],[6.059,-13.266,P,1]])
  put(x,z,a,2.898,.062,illustration,[t,2.86,1.352])
 put(.24,-9.213,-P,3.45,.079,(p,l,w,d)=>{
  p.box(0,2.124,0,w,1.957,d,0xb0865a,M.MAPLE)
  for(let i=0;i<4;i++){
   const f=p.sub((i-1.5)*w*.23,0)
   for(let j=0;j<5;j++){
    f.box(0,1.441+.324*j,.096,w*.191,.325,.078,weave[(i*4+j)%weave.length],M.FUR)
    f.box(0,1.325+.324*j,.154,.171,.032,.026,ash,M.MAPLE)
   }
  }
 })
 plan.seat(q.sub(1.269,-5.876,-P),29)
 visit(plan,u,[[3.983,-3.862,1.522,30],[4.836,-6.115,2.744,24],[3.613,-9.815,1.684,34],[4.531,-19.839,0,26,ink]])
 lamps(plan,u,[[.886,-.792,.886,-20.052,9],[2.964,-1.372,2.964,-19.806,9],[5.223,-.952,5.223,-20.164,9]],3.963,.089,black)
}

const pearl=0xfffbf1,silk=0xe1dacc,mocha=0x907561,nickel=0xa18f80
// Straight stitched bands over the foot of a bed. Keep the cotton
// continuous as it turns over each edge and hangs down the sides.
function runner(q,l,w,d,c,trim){
 const W=w*.5-.091,n=l===2?24:10,m=l===2?7:3
 const row=i=>{
  const s=i<0?-1:1
  if(i>=0&&i<=n)return [(2*i/n-1)*W,.672+.009*cos(i*2.59)]
  const e=i<0?-i:i-n,a=Math.min(1,e*.33333)*P
  return [s*(W+.132*sin(a)+.014*Math.max(0,e-3)),.535+.137*cos(a)-.118*Math.max(0,e-3)]
 }
 const pt=(i,j)=>{
  const [x,y]=row(i),u=j/m
  const folds=.011*sin(i*1.091+u*.89)+.008*sin(i*2.379-u*.139)+.007*cos(u*16.99+x*.442)
  return [x+folds*.738,y+folds,d*.316+.637*(u-.5)+.008*cos(x*2+u)]
 }
 for(let i=-6;i<n+6;i++)for(let j=0;j<m;j++){
  const a=pt(i,j),b=pt(i+1,j),e=pt(i,j+1),f=pt(i+1,j+1)
  q.b.quad(q.p(...a),q.p(...e),q.p(...f),q.p(...b),j===1?trim:c,M.FABRIC)
  if(l&&j===m-1)q.pipe(e,f,.006,trim,M.FABRIC,.006,5,false)
 }
}
export function bed(p,l,w,d,[c,band,edge]){
 const linen=pearl
 rounded(p,.067,.22,w-.067,d-.106,.101,mocha,M.MAPLE)
 rounded(p,.287,.223,w-.079,d-.127,.119,linen,M.FABRIC)
 cushion(p.sub(0,.046,0,.523),l,w,.223,d-.172,linen,0,.018,linen)
 p.box(0,.744,-d*.5+.064,w,1.467,.126,c,M.FABRIC)
 for(let i=0;i<6;i++)
  cushion(p.sub(w*((i+.5)/6-.5),-d*.5+.107,0,.86),l,w*.17,.143,1.179,c,P,.036)
 for(let s of sides){
  cushion(p.sub(s*w*.246,-d*.5+.314,s*.036,.934),l,w*.503,.291,.734,linen,1.351,.061,edge)
  cushion(p.sub(s*w*.234,-d*.5+.504,-s*.046,.816),l,w*.438,.247,.524,silk,1.113,.064,edge)
 }
 cushion(p.sub(-.042,-d*.5+.707,-.047,.755),l,.665,.203,.337,band,1.284,.151,edge)
 runner(p,l,w,d,band,edge)
}
export function lamp(q,l,w,d){
 rounded(q,.038,.463,w-.091,d-.047,.032,nickel,M.MAPLE)
 rounded(q,.496,.033,w,d,.046,marble,M.LIMESTONE)
 q.pole(0,0,.521,.028,.131,gold,M.CHROME,.144,13)
 q.pole(0,0,.547,.55,.017,gold,M.CHROME)
 q.pole(0,0,.811,.29,.179,0xffedc9,M.GLOW,.127,l?18:9)
 if(l)q.pole(0,0,1.09,.009,.131,gold,M.CHROME,.131,15)
}
function armoire(q,l,w,d,[offset=0,n=2]){
 const tones=[pearl,0xfffef6,0xe9e7da,silk,0xe1ded6,oat,0xaca69d,0xa9b1bb,0x787574,0x353c4b,pearl],h=2.818
 q.box(0,h*.5,-.213,w,h,.044,mocha,M.MAPLE)
 q.box(0,.312,0,w,.622,d,nickel,M.MAPLE)
 for(let i=0;i<=n;i++)q.box((i/n-.5)*w,h/2,0,.049,h,d,mocha,M.MAPLE)
 for(let j=0;j<6;j++){
  const b=.625+j*.414
  q.box(0,b,0,w,.045,d,ash,M.MAPLE)
  if(l)q.box(0,b-.024,.146,w-.109,.016,.043,0xffebcd,M.GLOW)
  if(j===5)break
  for(let i=0;i<n;i++){
   const W=w/n,a=(i+.5)*W-w*.5
   for(let t of sides){
    let k=(i+offset+j+(t===-1?1:0))%tones.length
    const steps=3+(k%2),ww=(W-.157)*.472
    if(!l)q.box(a+W*.23*t,b+.169,.02,ww,.282,.373,tones[k],M.FABRIC)
    else for(let v=0;v<steps;v++){
     const f=q.sub(a+W*.233*t,.013,0,b+.023+v*.075)
     folded(f,0,0,tones[k],v===steps-1?l:1,ww,.073,.361)
    }
   }
  }
 }
}
function whites(q,l,w,d,[c,edge]){
 q.box(0,.133,0,w,.268,d,marble,M.LIMESTONE)
 q.box(0,.27,0,w,.027,d,gold,M.METAL)
 for(let i=0;i<3;i++){
  const g=q.sub(0,.012,0,.42+i*.24)
  for(let j=0;j<3;j++){
   const f=g.sub(0,0,0,(j-1)*.073)
   cushion(f,l,w-.216,.092,d-.137,c,0,.037,edge)
  }
  g.box(0,.009,d/2-.041,.142,.236,.025,i?mocha:ink,M.FABRIC)
  if(l)sign(g,0,.01,d/2-.024,.128,.033,'FRETTE',snow,'Baskerville',600,3)
 }
 throwPillow(q.sub(0,0,.034,1.276),l,.658,silk,1.36)
}
export function bedding(plan){
 const u=frette,put=setup(plan,u,silk)
 put(.888,-1.116,0,1.147,1.25,whites,[pearl,gold])
 put(4.143,-1.186,0,1.184,1.384,whites,[silk,mocha])
 put(3.507,-4.269,P,1.987,2.332,bed,[nickel,0xb8aca3,mocha])
 for(let z of [-2.931,-5.609])put(4.254,z,P,.598,.633,lamp)
 put(.532,-4.329,-P,3.702,.487,armoire,[1,3])
 put(.469,-8.609,-P,1.991,2.336,bed,[oat,0x646573,0x4d4d55])
 for(let z of [-7.229,-9.981])put(-.305,z,-P,.626,.574,lamp)
 put(4.519,-8.629,P,4.116,.495,armoire,[4,4])
 put(-.734,-12.716,-P,3.939,.492,armoire,[3,4])
 put(3.312,-12.941,0,2.063,2.321,bed,[0xb8bcb6,0x9ea8ab,0x848a8b])
 put(1.773,-13.675,0,.625,.606,lamp)
 put(.557,-15.393,0,2.339,.872,(p,l,w,d)=>desk(p,l,w,d,mocha,M.MAPLE,gold,'FRETTE',bone))
 put(2.004,-17.152,0,5.541,.309,(p,l,w,d)=>{
  p.box(0,1.992,0,w,3.966,d,mocha,M.MAPLE)
  letters(p,0,2.246,.192,2.318,.348,'FRETTE',bone,'Baskerville',568,8,true,.038)
  p.box(0,1.738,.204,1.267,.02,.026,brass,M.CHROME)
  if(l)sign(p,0,1.951,.196,.881,.126,'MILANO',bone,'Sans',510,5)
 })
 put(2.883,-4.256,0,3.145,3.382,(q,l,w,d)=>rug(q,w,d,0x968174,0xe1dac9,2),null,false)
 put(.835,-8.556,0,3.355,3.484,(q,l,w,d)=>rug(q,w,d,0xbbb7ae,silk,1),null,false)
 put(3.192,-12.786,0,3.383,3.572,(q,l,w,d)=>rug(q,w,d,0xdbccbe,0xb7a79a,1),null,false)
 for(let [x,z,a,i]of [[4.793,-3.679,P,-1],[4.793,-4.851,P,-2],[-1.001,-8.884,-P,-3]])
  put(x,z,a,.918,.061,illustration,[i,2.742,1.632])
 visit(plan,u,[[1.348,-5.138,-P,27],[3.695,-7.642,-2.132,36],[.907,-16.314,.072,25,0x443a37]])
 lamps(plan,u,[[1.408,-.606,1.408,-16.259,8],[3.897,-.711,3.897,-16.364,8],[-.322,-7.573,-.322,-14.833,4]],3.963,.081,brass)
}
