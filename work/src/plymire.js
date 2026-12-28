// The three-bay 1920s commercial building at 415–419 and the two lower
// parapets share the 51737 footprint. The café has no second storey.
// The rear is almost unphotographed. Roof profile, vents, duct runs,
// skylight bays and the short exposed side follow the survey and ortho.
import {M,pi,tint} from './palette.js'
import {Frame} from './mesh.js'
import {door,iron,tiles,silver,barnLamp} from './millwork.js'
import {side,wall,grille} from './eastMasonry.js'

const ivory=0xe8dec7
const edgeUS=365.752,edgeTaste=381.196
export const ridgeY=d=>8.898-.00817*(d-12.664)**2
export const skylights=[[368.196,2.667],[373.58,3.193],[378.807,2.628]]
// Inside, the sloping curb reveals run up to the barrel roof.
export function rooflight(f,x,y,d,w,h,l){
 const m=M.STUCCO,v=f.p.bind(f),W=w*.5+.104,D=.731,w2=w*.5+.315
 f.b.quad(v(x-w2,y,-d+D+.18),v(x-w2,y,-d-D-.18),v(x-W,h,-d-D),v(x-W,h,-d+D),ivory,m)
 f.b.quad(v(x+w2,y,-d-D-.18),v(x+w2,y,-d+D+.18),v(x+W,h,-d+D),v(x+W,h,-d-D),ivory,m)
 for(let s of [-1,1]){
  const z=-d+s*(D+.18)
  f.b.quad(v(x-s*w2,y,z),v(x+s*w2,y,z),v(x+s*W,h,-d+s*D),v(x-s*W,h,-d+s*D),ivory,m)
 }
 f.box(x,h-.067,-d,w+.214,.027,1.487,0xffefcf,M.GLOW,32)
 if(l)for(let j=-2;j<=2;j++)f.box(x+j*w/6,h-.093,-d,.047,.062,1.476,0xc3b19c,M.METAL,47)
}
function lightsAbove(f,x,d,w,l){
 const y=ridgeY(d)+.138
 f.box(x,y-.107,-d,w+.241,.286,1.577,0x898a81,M.METAL,31)
 f.box(x,y+.036,-d,w+.071,.045,1.387,0x585c61,M.GLASS,16)
 for(let s of [-1,1]){
  const z=-d+.681*s
  const p=f.p.bind(f)
  f.b.quad(p(x-s*w*.5,y+.076,z),p(x+s*w*.5,y+.076,z),p(x+s*w*.5,y+.284,-d),p(x-s*w*.5,y+.284,-d),0x909794,M.GLASS)
  f.box(x,y+.08,z,w+.104,.067,.071,silver,M.METAL)
  if(l)for(let j=-3;j<=3;j++)
   f.beam([x+j*w/6,y+.077,z],[x+j*w/6,y+.287,-d],.061,.037,ivory,M.METAL)
 }
 f.box(x,y+.309,-d,w+.098,.043,.079,ivory,M.METAL)
}
function exhaust(q,l,w=1.174,d=.946,h=.908){
 q.box(0,.16,0,w+.035,.319,d+.06,0x555350,M.ROOF,15)
 q.box(0,h*.5+.27,0,w,h,d,0xacaeab,M.METAL,15)
 q.box(0,.305+h,0,w+.099,.087,d+.102,ivory,M.METAL)
 if(!l)return
 q.pole(0,0,h+.322,.064,.29,0x424748,M.IRON,.286,12)
 for(let i=0;i<6;i++)q.box(0,h+.391,.087*(i-2.5),.528,.011,.018,silver,M.METAL)
 for(let i=0;i<2;i++){
  const t=q.sub(0,(i?1:-1)*(.5*d+.02),i?0:pi)
  grille(t,0,.285+h*.5,0,w*.858,h*.686,0x77736b,l)
 }
}
function vent(q,h=.7,r=.131){
 q.pole(0,0,0,h,r,silver,M.METAL,r,7)
 q.pole(0,0,h-.065,.086,r*1.205,iron,M.METAL,r*1.307,7)
 q.pole(0,0,h+.047,.134,r*1.597,0xaaa497,M.METAL,r*.836,7)
}
function roof417(f,l){
 const span=edgeTaste-edgeUS,c=span*.5
 const patina=0xae7963
 const layer=f.sub(edgeUS,0)
 const h0=6.859,near=.697,far=4.946
 // Deep red barrel-tile apron spanning the full triplet of shopfronts.
 tiles(layer,c,h0,-far,span+.027,near+far,2.019,patina,l)
 layer.box(c,h0-.092,.321,span,.104,.767,0x733d2d,M.PLANK)
 layer.box(c,8.828,-far,span,.117,.169,0x934932,M.TILE)
 const p=layer.p.bind(layer)
 const t=[far,7.175,9.199,10.751,12.189,14.536,17.023,19.612,21.053,23.772,25.617,27.542]
 for(let j=0;j<t.length-1;j++){
  const u=t[j],v=t[j+1],y=ridgeY(u),Y=ridgeY(v)
  let cuts=j===3||j===7?skylights.map(([x,w])=>[x-edgeUS-w*.5,x-edgeUS+w*.5]):[]
  let m=0
  for(let [a,b]of [...cuts,[span,span]]){
   layer.b.quad(p(m,y,-u),p(a,y,-u),p(a,Y,-v),p(m,Y,-v),0xdad5c9,M.GRAVEL)
   m=b
  }
  // The right-hand exposed face remains above the shorter parapet.
  for(let s of [0,1]){
   const x=span*s
   layer.b.quad(p(x,6.189,-u),p(x,6.189,-v),p(x,Y,-v),p(x,y,-u),0xc3b297,M.STUCCO)
   layer.beam([x,y+.048,-u],[x,Y+.048,-v],.116,.127,0xc9bdaa,M.STONE)
  }
 }
 layer.box(c,8.544,-far,span,.594,.157,0xad9283,M.STUCCO,3)
 for(let x of [0,span])layer.b.quad(p(x,6.148,0),p(x,6.148,-far),p(x,8.844,-far),p(x,7.068,0),0xb6a18b,M.STUCCO)
 for(let [x,w]of skylights)for(let d of [11.47,20.332])lightsAbove(f,x,d,w,l)
 if(l){
  for(let [x,d]of [[367.519,16.765],[370.614,7.747],[378.868,26.661],[377.182,14.128],[379.48,16.481]])
   vent(f.sub(x,-d,0,ridgeY(d)-.05),.552,.086)
  for(let x of [367.801,378.622])exhaust(f.sub(x,-24.614,0,ridgeY(24.614)-.055),l,1.134,.828,.719)
 }
}

function mechanical(f,l){
 // 403 has an offset flue rising from the kitchen toward Waverley Street.
 for(let [x,d,h]of [[353.378,12.242,.771],[357.698,11.135,1.076],[359.187,15.843,.834],[362.84,6.224,1.378],[362.312,17.19,1.111],[361.826,21.542,1.308],[354.808,19.447,.872]])
  exhaust(f.sub(x,-d,0,6.847),l,1.21,1.19,h)
 for(let [x,d]of [[351.707,24.673],[363.471,9.321],[363.949,22.494],[358.607,25.923],[359.527,25.22],[365.131,24.127],[355.117,22.839],[355.067,21.522],[354.94,20.29],[354.734,18.348],[355.816,7.395]])
  vent(f.sub(x,-d,0,6.859),.611,.179)
 for(let [u,d,x,z]of [[353.335,12.613,356.091,16.071],[356.091,16.071,358.969,16.03],[357.186,10.744,357.152,15.986],[362.596,16.875,361.922,21.266]]){
  f.beam([u,7.432,-d],[x,7.431,-z],.477,.518,0x8d908c,M.METAL)
  if(l)for(let i=0;i<4;i++){
   const t=(i+.5)*.25,x0=u+(x-u)*t,z0=d+(z-d)*t
   f.box(x0,7.134,-z0,.246,.513,.103,iron,M.METAL)
  }
 }
 for(let x of [382.94,385.198,387.346])exhaust(f.sub(x,-16.333,0,7.495),l,1.577,2.412,1.396)
 exhaust(f.sub(384.482,-4.32,0,7.494),l,3.735,1.976,.745)
 for(let [x,d]of [[382.826,7.261],[383.919,19.434],[387.617,22.216]])vent(f.sub(x,-d,0,7.517))
}
function ends(b,r,l){
 const v=side(b,r,7)
 wall(v,0,v.len,0,7.767,0xb5a79a)
 v.box(v.len/2,7.724,0,v.len,.178,.228,0xb3ab9f,M.STONE)
 for(let s of [-1,1]){
  let f=v.sub(2.495+s*1.973,0)
  f.pole(0,.088,.124,7.535,.067,0x866952,M.METAL)
  if(l)for(let y of [1.022,4.311,7.576])f.box(0,y,.124,.166,.042,.125,0xa48569,M.METAL)
 }
 if(l){
  grille(v,3.019,4.704,.019,2.301,.683,0x9b9a93,l)
  for(let u of [6.721,12.897,20.114]){
   const q=v.sub(u,0)
   q.box(0,1.843,.084,.666,.893,.184,0x939189,M.METAL)
   q.ring(0,1.942,.198,.106,.106,.023,silver,M.METAL,10,0,2*pi)
   q.disk(0,1.944,.202,.109,.109,0x5a5a57,M.METAL,10)
   for(let s of [-.16,.16])q.pole(s,.125,.125,1.297,.026,0x78776a,M.METAL)
  }
 }
}
function service(f,l,x,w,h,c,ventX){
 wall(f,0,w,0,h,c)
 f.box(w*.5,h+.036,.016,w+.006,.124,.229,tint(c,1.039),M.STONE)
 if(!l)return
 const v=f.sub(x,0)
 v.front(0,1.312,.018,1.435,2.677,tint(c,.844),M.STUCCO)
 door(v,0,.051,1.203,2.458,tint(c,.675),l,'',false,41,false,1.933)
 barnLamp(v,.046,2.849,.035,l,0x524b3f)
 grille(f,ventX,3.419,.083,w*.299,.733,tint(c,.725),l)
 f.pole(w-.182,.092,.112,h-.097,.076,tint(c,.699),M.METAL,.074,7)
 f.box(w-.182,h-.282,.097,.244,.419,.22,tint(c,.948),M.METAL)
 if(l===2){
  for(let y of [1.772,3.739,5.378])f.box(w-.182,y,.093,.223,.042,.219,0x8e8982,M.METAL)
  const q=f.sub(ventX,0)
  q.box(0,1.644,.064,.641,.873,.168,tint(c,.788),M.METAL)
  q.box(0,1.654,.169,.587,.786,.054,tint(c,.846),M.METAL)
  for(let i=0;i<3;i++){
   const u=-.226+.103*i
   q.pole(u,.134,.128,1.164,.033,0x939288,M.METAL,.031,7)
   q.pole(u,.124,2.01,.811,.03,0x96948e,M.METAL,.028,7)
  }
  q.box(-.123,2.858,.113,.482,.243,.251,tint(c,.667),M.METAL)
  q.disk(.038,1.636,.211,.102,.102,0x42403e,M.METAL,11)
  q.ring(.038,1.636,.228,.102,.102,.026,silver,M.METAL,11,0,pi*2)
  f.pipe([w-.276,4.727,.036],[.042,4.724,.035],.024,0x505253,M.METAL)
  f.pipe([x,4.729,.042],[x,2.827,.036],.016,0x55554f,M.METAL)
 }
}
export function northShell(b,r,l){
 // The thin 381–386 north projection in the older combined footprint
 // is now in the parking row, with no roof above it in either sample.
 const f=new Frame(b,0,-11.43)
 const v=f.p.bind(f)
 f.b.quad(v(350.38,6.888,0),v(edgeUS,6.888,0),v(edgeUS,6.888,-27.508),v(351.43,6.888,-27.46),0x978d7e,M.GRAVEL)
 f.box(358.066,6.66,-.121,15.372,1.011,.225,0xe6d2b3,M.STUCCO,19)
 wall(f,350.38,365.752,6.20,7.166,0xead9bb)
 f.box(358.066,7.167,0,15.455,.091,.268,0xb9aa97,M.STONE)
 f.box(355.46,6.694,.011,9.501,.842,.084,0x393637,M.METAL)
 if(l)for(let i=0,n=l===2?108:38;i<n;i++)
  f.box(350.595+9.567*(i+.5)/n,6.696,.063,.033,.89,.061,i%2?0x494742:0x3a3732,M.METAL,13)
 roof417(f,l)
 f.b.quad(v(edgeTaste,7.538,0),v(388.763,7.538,0),v(389.12,7.538,-27.42),v(edgeTaste,7.538,-27.558),0x9d9082,M.GRAVEL)
 const west=side(b,r,5)
 wall(west,0,west.len,6.187,7.17,0xeee3ce)
 west.box(west.len*.5,7.167,.017,west.len,.112,.254,0xb4a695,M.STONE)
 ends(b,r,l)
 // Local x decreases from Kipling to Waverley on the back wall.
 const bays=[
  [389.12,381.196,7.74,1.718,4.616,0xb8b0a2],[381.196,376.52,7.548,1.276,3.315,0xe8d2ae],
  [376.52,370.744,7.55,1.793,4.275,0xe3cda8],[370.744,365.752,7.546,2.922,1.289,0xdcc9ae],
  [365.752,360.377,7.182,1.374,3.872,0xc6af94],[360.377,351.43,7.184,5.8,2.349,0xc3b6a5]
 ]
 for(let [x,u,h,d,V,c]of bays){
  const back=x=>x>edgeTaste?27.558-(x-edgeTaste)*.017413:27.46+(x-351.43)*.003294
  const a=Math.atan2(back(x)-back(u),u-x)
  service(f.sub(x,-back(x),a),l,d,Math.hypot(u-x,back(x)-back(u)),h,c,V)
 }
 if(l)mechanical(f,l)
}
