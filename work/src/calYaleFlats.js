// The northwest corner has four flats and two detached double garages.
// There is daylight through the grille under the narrow green awning.
import {pi,M,rng} from './palette.js'
import {apron,ash,site,wall} from './calAshPlan.js'
import {pane,downpipe} from './calAshMasonry.js'
import {bush,tuft} from './garden.js'
import {facet,skirt} from './willowApproachCraft.js'

const trim=0xf1eee3,wallcoat=0xe0d4c3,sage=0x66704d,shutter=0x293c36
const flat=f=>f.sub(-328.967,-229.155,-pi/2-.001)
const half=10.186,depth=8.263,gap=.913
const top=(x,z)=>6.084+z*.018-x*.0036

function shuttered(q,l,x,y,large=false,closed=false){
 const w=large?2.453:1.277,h=1.324
 pane(q,l,x,y,.011,w,h,trim,closed?0x9ca095:0x5c7078,1,1,closed,.062)
 if(large)for(let i of [-1,1])q.box(x+i*.621,y,.09,.041,h-.084,.051,trim,M.METAL,29)
 else q.box(x,y,.09,.04,h-.084,.051,trim,M.METAL,29)
 for(let i of [-1,1]){
  const u=x+i*(w/2+.256)
  q.box(u,y,.02,.459,h+.016,.085,shutter,M.PLANK,29)
  if(l===2){
   for(let t of [-1,1])q.box(u+t*.186,y,.064,.035,h-.041,.016,0x364b41,M.PLANK,29)
   for(let j=0;j<10;j++)q.front(u,y+.114*(j-4.5),.067,.342,.021,0x192721,M.MATTE)
  }
 }
}
function entrance(q,l){
 // Return the two halves into a shaded central passage.
 q.box(0,2.866,-depth/2,2*gap,.395,depth,wallcoat,M.STUCCO,35)
 q.box(0,4.454,-depth/2,2*gap,2.781,depth,wallcoat,M.STUCCO,3)
 q.box(0,2.747,.512,2.248,.159,1.207,sage,M.FABRIC,61)
 const a=[-1.11,.04,1.11,.04,1.11,1.113,-1.11,1.113]
 facet(q,a,(x,z)=>3.812-.931*z,sage,M.FABRIC,.034,0x3c492c)
 for(let s of [-1,1]){
  let x=1.103*s
  q.b.tri(q.p(x,2.793,.023),q.p(x,2.799,1.11),q.p(x,3.783,.023),0x596447,M.FABRIC,[s,0,0])
  q.box(s*.891,1.45,-.105,.054,2.526,.079,trim,M.METAL)
  if(!l)continue
  for(let z of [-1.87,-6.252]){
   const side=q.sub(-gap*s,z,-s*pi/2)
   side.box(0,1.303,.034,.947,2.209,.132,shutter,M.PLANK,29)
   side.front(0,1.265,.105,.74,1.944,0x8e543c,M.PLANK)
   side.ball(.302,1.21,.134,.052,0xbb9864,M.METAL)
  }
  q.box(1.81*s,2.314,.057,.117,.239,.129,0x252526,M.IRON)
  q.pole(1.81*s,.166,2.214,.196,.063,0xffe5ab,M.GLOW,.094,6,'start')
  q.pole(1.81*s,.166,2.41,.093,.115,0x272727,M.METAL,.034,6,'end')
 }
 for(let y of [.273,1.203,2.585])q.box(0,y,-.121,1.751,.069,.072,trim,M.METAL)
 for(let j=-5;j<=5;j++){
  const x=j*.151
  q.box(x,1.439,-.097,j?.023:.054,2.373,.026,trim,M.METAL,15)
  if(l===2&&Math.abs(j)%2===1){
   for(let side of [-1,1]){
    q.beam([x,1.271,-.075],[x+side*.131,1.897,-.075],.011,.013,trim,M.METAL)
    q.beam([x+side*.131,1.897,-.075],[x,2.521,-.075],.012,.012,trim,M.METAL)
   }
  }
 }
 shuttered(q,l,0,4.505)
}
function apartments(f,l,g){
 const q=flat(f),w=half-gap
 if(g){
  for(let s of [-1,1])g.rect(q,s*(gap+w/2),-depth/2,w,depth,.039)
  wall(g,q,-gap,-.121,gap,-.121,.047)
  return
 }
 for(let s of [-1,1]){
  const x=s*(gap+w/2)
  q.box(x,2.93,-depth/2,w,5.975,depth,wallcoat,M.STUCCO,3+(s>0?4:8))
  q.box(s*gap,1.364,-depth/2,.0018,2.616,depth-.017,0xb0a690,M.STUCCO,s>0?8:4)
  const side=q.sub(s*half,-depth/2,-s*pi/2)
  const rear=q.sub(x,-depth,pi)
  for(let i of [-1,1]){
   const u=s*(i>0?8.452:4.132)
   for(let h of [1.843,4.552]){
    shuttered(q,l,u,h,i===-1,s>0&&h>3)
    pane(side,l,i*2.129,h,.014,1.649,1.31,trim,0x60767b,1,2,i<0,.051)
    pane(rear,l,i*2.33,h,.01,1.66,1.291,trim,0x687372,1,2,h<3)
   }
   if(l)q.front(u,.454,.005,.414,.152,0x393936,M.IRON)
  }
  downpipe(q,l,s*6.519,5.816,.116,0xcec3b5)
  downpipe(side,l,-depth*.5+.298,5.701,.094,0xcabca3)
 }
 entrance(q,l)
 const p=[-10.654,.596,10.654,.596,10.654,-8.741,-10.654,-8.741]
 facet(q,p,top,0x898881,M.ROOF,.239,0xe5d8c4)
 skirt(q,p,top,.243,trim,M.METAL)
 if(l)for(let x of [-8.367,-2.949,2.134,9.596]){
  const z=x<0?-3.629:-6.483
  q.pole(x,z,top(x,z)-.022,.328,.078,0x858783,M.METAL)
  q.pole(x,z,top(x,z)+.307,.063,.133,0xa6a59d,M.METAL,.077,8)
 }
}

function garage(north){
 const id=north?44521:44520,w=north?5.94:6.34,d=north?5.99:6.006
 const face=f=>north?f.sub(-341.938,-241.306,-pi/2+.006):f.sub(-343.942,-220.609,.003)
 function draw(f,l){
  const q=face(f),a=w/2+.295
  q.box(0,1.249,-d/2,w,2.594,d,wallcoat,M.STUCCO,14)
  q.box(0,2.393,-.069,w+.048,.385,.211,wallcoat,M.STUCCO,29)
  q.box(0,1.098,-.106,.211,2.277,.229,trim,M.PLANK,15)
  const ramp=(x,z)=>(north?2.693:2.734)+.023*z
  const p=[-a,.35,a,.35,a,-d-.326,-a,-d-.326]
  facet(q,p,ramp,0x918c7e,M.ROOF,.145,0xd7ccb9)
  skirt(q,p,ramp,.147,trim,M.METAL)
  for(let s of [-1,1]){
   q.box(s*(w*.5-.119),1.097,-.132,.239,2.297,.279,wallcoat,M.STUCCO,15)
   const u=s*(w*.25-.067),W=w*.5-.287
   q.box(u,1.221,-.093,W,2.192,.156,0xb8ab92,M.PLANK,29)
   if(!l)continue
   for(let i=0;i<5;i++){
    q.front(u,.212+i*.413,-.009,W-.04,.024,0x806e58,M.MATTE)
    if(l===2)for(let j of [-1,0,1]){
     q.front(u+j*W*.303,.411+i*.412,-.004,W*.275,.28,0xa49782,M.PLANK)
     q.front(u+j*W*.303,.398+i*.412,.001,W*.25,.241,0xbfb19b,M.PLANK)
    }
   }
   q.box(u,1.08,.018,.215,.039,.076,0x474642,M.IRON)
   const side=q.sub(s*w/2,-d/2,-s*pi/2)
   downpipe(side,l,d*.5-.192,2.489,.087,0xb3ab93)
   if(s!==(north?-1:1))pane(side,l,.487,1.761,0,1.296,.59,trim,0x636d69,1,3)
  }
 }
 return site(id,draw,(f,g)=>g.rect(face(f),0,-d/2,w,d,.041))
}

// A walk across the lawn leads to the grille. The drive off Yale
// crosses to the north garage, the College drive faces the south one.
const yard=apron(),base=ash(null)
const gravel=0x827b70,grass=0x727c3e
yard.put(base,[-341.997,-245.587,-325.188,-245.489,-325.213,-240.638,
 -340.878,-240.704,-341.991,-239.227],.146,gravel,M.GRAVEL)
// The rear walk bends inside the maple between the two garages.
yard.put(base,[-340.496,-240.762,-338.423,-240.758,-337.654,-239.946,
 -337.688,-218.258,-340.158,-218.356,-340.191,-225.354,-338.904,-225.362,
 -338.906,-227.412,-340.357,-227.408],.152,0xb1a89a,M.CONCRETE)
yard.slab(-340.312,-338.924,-227.399,-225.379,0x644932,M.SOIL,.149)
yard.put(base,[-347.723,-220.839,-340.515,-220.817,-340.361,-210.125,
 -345.638,-210.149,-346.084,-210.454,-347.745,-210.491],.146,0x867f74,M.GRAVEL)
yard.put(base,[-340.466,-211.551,-340.531,-219.424,-328.297,-219.207,
 -328.428,-240.004,-325.227,-240.026,-325.352,-211.458],.154,grass,M.GRASS)
yard.put(base,[-337.806,-240.23,-328.033,-240.21,-328.02,-218.651,
 -337.844,-218.647],.163,0x795231,M.SOIL)
yard.slab(-337.458,-325.26,-230.037,-228.276,0xbbb19e,M.CONCRETE,.172)
yard.slab(-339.888,-337.344,-230.089,-228.223,0xcabcaa,M.CONCRETE,.167)
// Narrow grass between curb and walk. The south tree stands behind
// the stop line. Keep the landing on the diagonal return clear.
yard.put(base,[-323.795,-239.557,-323.026,-239.548,-323.144,-212.956,
 -323.883,-212.956],.143,0x818747,M.GRASS)

function landscape(f,l,g){
 const q=flat(f),r=rng(44519)
 function clip(q,x,z,w,d,h,c){
  if(g)return g.rect(q,x,z,w*.919,d*.842,.051)
  q.box(x,.14+h*.481,z,w-.09,h*.931,d-.066,c,M.SHRUB,31)
  if(l)for(let i=0;i<=Math.ceil(w/.592);i++){
   const u=(i/Math.ceil(w/.592)-.5)*(w-.264),y=r.b(.784,.931)*h
   bush(q,x+u,.163,z+.159,.438,y,c,r,1)
   if(l===2)bush(q,x+u+.026,.12+y-.112,z+.14,.247,.289,c,r,1)
  }
 }
 for(let s of [-1,1]){
  clip(q,s*8.799,1.018,2.649,1.139,1.182,0x41552f)
  clip(q,s*4.629,1.016,1.934,.911,1.395,0x4d5534)
  if(!g&&l)for(let i=0;i<5;i++){
   bush(q,s*(1.368+i*.496),.156,.671+.163*(i%2),.448,.461+.086*(i%3),i===2?0x67412e:0x655236,r,1)
   if(i%2===1)tuft(q,s*(1.377+i*.517),.16,1.146,.337,.352,0x767142,r)
  }
 }
 const side=f.sub(-333.147,-218.906)
 for(let x of [-2.889,-.676,1.461])clip(side,x,.981,1.736,1.143,1.433,0x5a6335)
 if(g)return
 if(l){
  for(let j=0;j<8;j++){
   const angle=j*pi*.25
   tuft(f,-339.624+.493*Math.cos(angle),.149,-226.473+.618*Math.sin(angle),.382,.381,0x8a853f,r)
  }
  for(let s of [-1,1]){
   q.flat(s*.463,.176,2.098,.012,1.236,0x80796f,M.MATTE)
   for(let j=0;j<2;j++)q.flat(s*.788,.177,.981+j*1.197,.049,1.164,0xa49b87,M.MATTE)
  }
  q.flat(0,.179,1.577,1.704,.021,0x7b7364,M.MATTE)
  for(let j=0;j<6;j++)tuft(f,-337.842,.135,-224.586-j*.621,.513,.538,0x718042,r)
 }
}
export const yaleFlats=[
 site(44519,(f,l)=>{apartments(f,l);landscape(f,l)},(f,g)=>{apartments(f,0,g);landscape(f,0,g)},yard),
 garage(false),garage(true)
]
