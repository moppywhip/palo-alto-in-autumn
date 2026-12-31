// Sedro Lane. The screen wall by the dumpster steps out from the
// return of the hall. The attached utility court and blank brick
// boundary continue to the sanctuary at the Cambridge end.
import {M,pi,rng} from './palette.js'
import {bush} from './garden.js'
import {wall,solids,bollard} from './calAshPlan.js'
import {service,shutter} from './calAshMasonry.js'
import {span,facet,square} from './willowApproachCraft.js'

const pink=0xdab19c,parapet=0x964f44,brick=0xa37866
const grey=0xa49e90,copper=0x423631,steel=0x747673
const poleX=-123.893,poleZ=-140.233
export function lanePaving(p,f){
 // The shoulder reaches the service gate. It narrows to nothing
 // where the long blank wall meets the College sidewalk.
 p.put(f,[-115.896,-180.273,-115.231,-180.334,-122.776,-152.434,
  -122.956,-151.654,-123.815,-151.643],.122,0x766f64,M.ROAD)
 p.put(f,[-124.29,-151.939,-123.07,-152.499,-120.31,-151.697,
  -120.317,-145.283,-124.28,-145.223],.153,0xa89a89,M.CONCRETE)
 p.put(f,[-120.284,-141.006,-120.183,-129.51,-110.021,-130.688,
  -96.148,-131.255,-93.42,-134.817,-95.013,-135.382,-110.048,-132.547,
  -117.207,-132.192,-117.261,-137.898,-105.267,-137.707,-105.187,-141.011],.154,0xc3b197,M.CONCRETE)
 p.put(f,square(-121.865,-135.455,3.385,8.982),.145,0x9f917f,M.AGGREGATE)
}
function cable(f,l,h,X,Y,Z,sag,r,x=poleX,z=poleZ){
 const pt=t=>[x+(X-x)*t,h+(Y-h)*t-4*sag*t*(1-t),z+(Z-z)*t]
 const n=l?7:3
 for(let i=0;i<n;i++)f.pipe(pt(i/n),pt((i+1)/n),r,copper,M.METAL,r,4,false)
}
function woodpole(f,l){
 const q=f.sub(poleX,poleZ,pi/2)
 q.pole(0,0,.017,9.539,.156,0x6b4a39,M.BARK,.12,l?10:7)
 for(let y of [.611,.792,1.172,1.381])q.pole(0,0,y,.071,.166,0xf2c56a,M.METAL,.167,8,false)
 q.pole(.104,.126,.085,6.332,.037,grey,M.METAL,.037,6)
 q.pole(-.135,.054,.119,4.656,.025,0xc1bbaa,M.METAL,.025,5)
 for(let y of [1.054,3.94,5.55,6.11,7.759,8.252,8.519,9.292]){
  q.pole(0,0,y,.054,.169,copper,M.METAL,.167,7,false)
  if(y>7.7)q.box(-.032,y-.047,.177,.314,.085,.157,0x464443,M.METAL)
 }
 for(let [Y,X,y,Z,s]of [[9.398,-123.346,6.814,-121.732,.472],[8.566,-115.741,7.615,-179.04,.691],
  [8.236,-130.913,7.549,-144.207,.189],[7.841,-129.872,4.913,-137.158,.281],
  [8.071,-117.923,5.068,-143.429,.263]])cable(f,l,Y,X,y,Z,s,.018)
 if(!l)return
 for(let i of [-1,1])cable(f,l,8.469+i*.077,-115.756+i*.047,7.617+i*.147,-179.137+i*.073,.825,.01)
 q.box(-.114,4.47,.165,.137,.51,.111,0x5f5c58,M.METAL)
 for(let i=0;i<5;i++)q.box(-.119,4.294+.083*i,.225,.144,.031,.033,steel,M.METAL)
 q.box(.028,1.546,.167,.202,.193,.027,0xc8ac6e,M.METAL)
 q.front(.024,1.554,.186,.157,.089,0x3e342b,M.MATTE)
 // Low service drop across College to the timber pole beside 456.
 cable(f,l,6.822,-124.867,7.491,-199.609,.526,.014,-116.794,-174.613)
 f.pole(-115.743,-179.114,5.997,1.918,.037,grey,M.METAL,.034,7)
 f.box(-115.743,7.698,-179.114,.241,.127,.157,0x644641,M.METAL)
}
export function bin(q,l){
 const green=0x56624c
 q.box(0,.753,0,1.924,1.071,1.192,green,M.METAL)
 q.box(0,1.269,0,2.061,.102,1.294,0x39443b,M.METAL)
 for(let s of [-1,1]){
  q.box(s*.549,1.364,0,.794,.124,1.218,0x2b3530,M.MATTE)
  if(l){
   for(let j=-2;j<=2;j++)q.box(s*.549+j*.137,1.435,0,.067,.057,1.16,0x364339,M.MATTE)
   for(let k of [-1,1])q.pipe([s*.664-.087,.211,k*.453],[s*.664+.082,.211,k*.453],.121,copper,M.METAL,.121,8)
   q.box(s*.878,.768,.62,.112,.923,.111,green,M.METAL)
  }
 }
 if(l){
  q.front(0,.848,.602,.743,.35,0xdad5bc,M.MATTE)
  q.front(0,.886,.609,.607,.106,green,M.MATTE)
  q.front(0,.761,.609,.443,.021,copper,M.MATTE)
 }
}
function enclose(f,l){
 const t=f.sub(-121.875,-142.921,pi/2)
 t.box(0,1.61,.118,4.381,3.277,3.539,pink,M.STUCCO)
 t.box(0,3.27,.111,4.44,.078,3.621,grey,M.METAL)
 t.box(0,1.609,1.824,4.718,3.339,.163,pink,M.STUCCO)
 t.box(0,3.287,1.822,4.751,.036,.213,parapet,M.METAL)
 f.box(-121.018,1.545,-146.932,1.658,3.062,4.817,pink,M.STUCCO)
 f.box(-121.039,3.059,-146.947,1.872,.159,4.999,0xb49c85,M.ROOF)
 f.box(-118.102,1.521,-142.296,4.563,3.069,4.898,pink,M.STUCCO,15)
 f.box(-118.083,3.107,-142.311,4.511,.271,4.927,0xc7b5a2,M.ROOF)
 const vent=f.sub(-117.957,-143.425)
 vent.pole(0,0,3.193,1.872,.168,grey,M.METAL,.173,9)
 vent.pole(0,0,4.967,.131,.26,steel,M.METAL,.259,9)
 vent.pole(0,0,5.231,.094,.326,grey,M.METAL,.326,8)
 vent.pole(0,0,5.091,.141,.126,copper,M.METAL,.129,8)
 vent.pole(1,0,3.219,1.086,.094,grey,M.METAL,.073,8)
 bin(f.sub(-122.859,-146.438,pi/2-.041),l)
 const door=f.sub(-121.883,-147.715,pi/2)
 service(door,l,-.24,.049,0x906056)
 if(l){
  shutter(door,l,1.173,1.622,.057,.711,.826,0x8b7768)
  const u=f.sub(-122.06,-151.895,-.121)
  u.front(.068,1.858,.077,.656,.741,0x49352f,M.MATTE)
  for(let i=-2;i<=2;i++)u.box(i*.112+.067,1.857,.117,.021,.789,.053,grey,M.METAL)
 }
}
function shade(f,l,g){
 const roof=[-120.168,-140.771,-120.167,-130.094,-117.311,-130.122,-117.31,-137.824,
  -105.789,-137.833,-105.674,-140.529]
 if(g){
  for(let z of [-132.26,-137.943])g.rect(f,-117.471,z,.221,.218,.046)
  for(let x of [-111.747,-105.921])g.rect(f,x,-138.117,.188,.191,.057)
  return
 }
 for(let z of [-132.26,-137.943])f.box(-117.471,1.227,z,.227,2.322,.218,brick,M.SPLITFACE,15)
 for(let x of [-111.747,-105.921])f.box(x,1.681,-138.117,.176,3.153,.179,pink,M.STUCCO,15)
 facet(f,roof,(_,v)=>3.445-(v+140.771)*.102,0x80655b,M.ROOF,.167,0xa57967)
 for(let z of [-131.43,-133.871,-136.744])f.box(-118.842,2.328-(z+131.43)*.102,z,2.684,.126,.144,0x845847,M.PLANK)
 f.box(-111.639,2.981,-138.211,11.633,.181,.147,0x875d50,M.PLANK)
}
export function serviceLane(f,l,g){
 shade(f,l,g)
 if(g){
  solids(g,f,[[-123.842,-115.862,-145.24,-140.399],[-121.94,-120.188,-149.44,-145.12],
   [-123.539,-122.197,-147.492,-145.445],[-123.927,-119.99,-131.859,-128.965]])
  bollard(g,f,poleX,poleZ,.164)
  wall(g,f,-123.781,-140.42,-123.824,-130.419,.106)
  wall(g,f,-120.145,-140.247,-120.149,-130.707,.104)
  return
 }
 woodpole(f,l)
 enclose(f,l)
 for(let [x,z,X,Z,h]of [[-123.781,-140.42,-123.824,-130.419,2.456],
    [-120.145,-140.247,-120.149,-130.707,2.428]]){
  const a=span(f,x,z,X,Z)
  a.box(0,h/2,0,a.len,h,.218,brick,M.SPLITFACE,15)
  a.box(0,h,.003,a.len+.068,.112,.243,0xbda087,M.CONCRETE)
 }
 f.box(-121.948,1.272,-130.427,3.92,2.553,2.891,brick,M.SPLITFACE)
 f.box(-121.888,2.571,-130.431,4.003,.132,3.017,0x826959,M.ROOF)
 const r=rng(661413)
 for(let i=0;i<7;i++)bush(f,-120.903,.159,-139.713+i*1.133,.813,r.b(2.211,2.764),0x456332,r,l)
}
