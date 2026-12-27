// The science building predates the two taller entries on the gym
// side. Its north and south landings frame a raised, open arcade.
import {M,pi,TAU,abs,min,max,sqrt,sin,cos,atan2,round,tint} from './palette.js'
import {campus,onCampus,schoolPoint,schoolRect} from './schoolFrame.js'
import {sign} from './atlas.js'
import {vault,schoolPane} from './mission.js'
import {pitched,slope} from './clay.js'
import {hipTile} from './palyClass.js'
const buff=0xedd8b4,cream=0xf7e8cc,sand=0xcca981,cap=0xad4e2c,steel=0x41413b,glass=0x666768,timber=0x7a4633
const front=146.206,level=.976,ends=[-58.421,-30.241],flight=6,run=2.58
const frame=(b,z)=>campus(b).sub(front,z,-pi/2)
const wings=[
 [73.774,-56.21,101.886,-24.901,3.567],
 [94.636,-64.982,131.776,-17.232,3.602],
 [129.446,-62.877,141.236,-27.006,5.338],
 [131.296,-47.044,137.272,-30.576,5.385]
]
export function scienceGrade(x,z){
 if(x< -448||x> -404||z<1085||z>1126)return null
 const [u,v]=onCampus(x,z)
 if(u<141.116||u>front+run+.235||v< -63.21||v> -25.503)return null
 for(let h of ends)if(abs(v-h)<3.679){
  if(u>front+run)return null
  return u<front?level:.139+(level-.139)/flight*Math.ceil((front+run-u)*flight/run)
 }
 if(u>front-.49||u<141.135)return null
 return level
}
function rail(f,l,g,offset){
 if(g){
  const add=(u,v,x,z)=>{
   const [a,,b]=f.p(u,0,v),[c,,d]=f.p(x,0,z)
   g.wall(a,b,c,d,.034)
  }
  add(offset,.184,offset,run+.1)
  return
 }
 let c=0x59483a
 f.pipe([offset,1.921,-.089],[offset,1.921,.124],.022,c,M.METAL)
 f.pipe([offset,1.921,.124],[offset,1.05,run+.046],.023,c,M.METAL)
 f.pipe([offset,1.05,run+.046],[offset,1.05,run+.331],.023,c,M.METAL)
 f.pole(offset,.184,.75,1.163,.019,c,M.METAL)
 f.pole(offset,run+.067,.14,.921,.022,c,M.METAL)
}
function archFace(q,w,H,l,g,pier=.557,rise=1.111,feet=1.682){
 let x=(w-pier)*.5
 if(g){
  for(let s of [-1,1])g.rect(q,x*s,0,pier,.481,.036)
  return
 }
 const h=H-level
 for(let s of [-1,1]){
  q.box(s*x,.5*(H+level),0,pier,h,.482,cream,M.STUCCO)
  q.box(s*x,level+.172,0,pier+.068,.337,.531,buff,M.STUCCO)
  q.box(s*x,H-.143,.002,pier+.088,.214,.598,buff,M.STUCCO)
 }
 const c=w-pier*2
 vault(q,0,level+feet,.239,c,h-feet,.479,cream,l?19:9,rise)
 if(l)q.ring(0,level+feet,.267,.5*c,rise,.071,buff,M.STUCCO,17)
}
function logo(q,l){
 if(!l)return
 let word='SCIENCE'
 for(let i=0;i<word.length;i++){
  let a=(i-3)*.213
  let x=sin(a)*1.557,h=3.812+cos(a)*1.575
  sign(q,x,h,.322,.235,.263,word[i],0x4b3929,'Serif',720,0,false,true)
 }
 const f=q.sub(0,.336,0,6.12)
 for(let j=-1;j<=1;j++){
  f.box(j*.224,0,0,.035,.888,.048,0x836243,M.METAL)
  f.box(0,j*.218,.052,.899,.048,.034,0x947556,M.METAL)
 }
 f.disk(0,0,.084,.217,.217,0x785d46,M.STONE,13)
 f.ring(0,0,.094,.158,.158,.019,0xac8557,M.METAL,17,0,TAU)
}
export function schoolDoor(q,c,l,number,h=.146){
 let f=q.sub(0,0,0,h)
 f.box(0,1.203,.028,1.249,2.401,.148,sand,M.STUCCO)
 f.box(0,1.18,.111,1.113,2.356,.089,c,M.METAL)
 f.front(0,1.583,.172,.882,1.289,0x52585b,M.GLASS)
 if(!l)return
 f.box(0,.236,.173,.981,.274,.024,0x9d9278,M.METAL)
 f.box(-.407,.964,.225,.209,.031,.052,0xccb788,M.METAL)
 f.box(-.872,1.61,.071,.373,.206,.087,0x504535,M.METAL)
 sign(f,-.875,1.606,.118,.31,.135,String(number),cream,'Sans',700,2)
}
function gateway(f,s,l,g){
 // Through the high arch there are cross openings in the side walls
 // and four thinner jambs along the transverse arcade.
 for(let t of [-1,1]){
  rail(f,l,g,t*3.537)
  if(g){
   g.rect(f,1.433*t,0,.682,.526,.049)
   g.rect(f,3.432*t,-.629,.606,1.789,.049)
   continue
  }
  for(let j=0;j<flight;j++){
   const h=level-j*(level-.139)/flight
   if(t<0){
    f.box(0,h-.089,run*(j+.5)/flight,7.206,.179,run/flight+.019,0xcabc9f,M.CONCRETE)
    if(l)f.box(0,h-.005,run*(j+1)/flight,7.188,.019,.056,0x8a806d,M.METAL)
   }
   f.box(3.671*t,h/2+.066,run*(j+.5)/flight,.136,h+.112,run/flight+.035,buff,M.STUCCO)
  }
  f.box(1.43*t,3.871,-.054,.717,5.818,.652,cream,M.STUCCO)
  f.box(3.432*t,3.659,-.413,.611,5.461,1.319,cream,M.STUCCO)
  f.box(2.51*t,5.109,-.059,1.436,2.527,.582,cream,M.STUCCO)
  f.box(2.53*t,5.428,-.214,2.59,2.442,.761,cream,M.STUCCO)
  f.box(t*1.745,6.712,.261,.191,.392,.216,buff,M.STUCCO)
  f.box(t*1.75,3.813,.273,.127,5.681,.175,buff,M.STUCCO)
  f.box(t*2.474,3.961,.021,1.602,.194,.663,buff,M.STUCCO)
 }
 for(let j=0;j<4;j++){
  const p=f.sub(3.446*s,-(j+.5)*3.344,-s*pi/2)
  archFace(p,3.352,6.355,l,g,.485,1.394,2.832)
  if(!g&&l)p.box(0,6.274,0,3.367,.249,.691,0xe4c6a7,M.STUCCO)
 }
 if(g)return
 vault(f,0,3.825,.271,2.16,3.395,.658,cream,23,1.298)
 pitched(f.sub(0,-6.188),7.438,12.495,6.752,8.227,l,cap,cream,.28,.373)
 // The raised entry meets a lower shed roof. Close the triangular
 // attic and carry the eave on a beam above the cross passage.
 f.box(-3.432*s,5.279,-3.01,.622,2.901,5.926,cream,M.STUCCO)
 f.box(-3.412*s,3.935,-2.612,.706,.291,4.77,buff,M.STUCCO)
 for(let x of [-1.414,-4.447])f.box(-3.429*s,3.771,x,.673,.173,.317,sand,M.STUCCO)
 f.box(0,6.768,-6.191,7.9,.262,13.125,timber,M.PLANK)
 f.box(0,6.091,-1.664,7.381,1.204,2.566,cream,M.STUCCO)
 for(let t of [-1,1]){
  f.beam([0,8.198,.265],[3.948*t,6.61,.265],.237,.381,timber,M.PLANK)
  f.beam([0,8.008,.246],[3.903*t,6.456,.246],.17,.312,0xd49873,M.STUCCO)
 }
 logo(f,l)
 const a=f.sub(0,-4.934)
 schoolDoor(a,timber,l,s===1?'1717':'1704',level)
 for(let j of [-1,1])schoolPane(a,2.281*j,2.604,1.584,1.721,l,steel,2,2)
}
export function science(b,l,g=null){
 const f=campus(b)
 for(let [x,z,X,Z,h] of wings){
  if(g){schoolRect(g,x,z,X,Z);continue}
  f.box((x+X)*.5,h/2,(z+Z)*.5,X-x,h,Z-z,buff,M.STUCCO)
 }
 for(let [i,v] of ends.entries())gateway(frame(b,v),i===0?1:-1,l,g)
 const w=ends[1]-ends[0]-6.411,start=ends[0]+3.205
 const f2=frame(b,(ends[0]+ends[1])*.5)
 for(let i=0;i<7;i++){
  const u=start+w*(i+.5)/7
  let q=frame(b,u).sub(0,-.995)
  archFace(q,w/7+.42,3.915,l,g,.439,1.074,1.474)
  if(!g){
   let t=frame(b,u).sub(0,-4.932)
   if(i===1||i===5)schoolDoor(t,timber,l,i===1?'1706':'1708',level)
   else{
    schoolPane(t,0,2.614,2.571,1.732,l,steel,2,2)
    t.box(0,1.138,.108,2.656,.202,.23,0xcaab8a,M.STUCCO)
   }
   if(i!==3)schoolPane(t.sub(0,4.009),0,4.83,2.731,.644,l,steel,2,1)
   if(l&&i%3===0){
     t.box(0,1.439,.712,2.391,.109,.491,0xd1bb99,M.CONCRETE)
     for(let h of [-1,1])t.box(h*.881,1.187,.713,.233,.409,.346,0xbea580,M.CONCRETE)
    }
  }
 }
 if(g){
  g.wall(...schoolPoint(front-.918,ends[0]+3.654),...schoolPoint(front-.918,ends[1]-3.666),.073)
  for(let z of ends)g.rect(frame(null,z),0,-5.362,6.612,.812,.062)
  return
 }
 f.box(143.426,.492,-44.231,4.544,.967,34.578,0xcebd9e,M.CONCRETE)
 for(let v of ends){
  f.box(front-3.045,.541,v,6.254,.867,7.355,0xc4b69c,M.CONCRETE)
 }
 hipTile(f.sub(87.029,-41.063),30.174,35.383,3.587,1.547,4.183,l,0x7c6b52)
 hipTile(f.sub(113.224,-41.234),40.311,50.884,3.674,1.683,4.304,l,0x847157)
 hipTile(f.sub(135.361,-44.673),13.836,37.893,5.47,1.997,4.85,l,cap)
 let t=f2.sub(0,-3.054)
 t.box(0,4.634,1.791,w,1.746,.64,cream,M.STUCCO)
 t.box(0,5.324,1.773,w,.134,.905,0xd8bd94,M.STUCCO)
 t.box(0,3.963,.216,w,.174,4.784,timber,M.PLANK)
 let s=f.sub(145.509,-44.316)
 slope(s,0,-w*.5,-4.325,-w*.5,4.053,5.417,w,1,l,cap)
 slope(s,-.258,-w*.5,-4.325,-w*.5,5.484,6.738,w,1,l,cap)
 s.box(-.468,5.324,0,.969,.196,w+.082,timber,M.PLANK)
 s.box(-5.461,3.844,0,2.203,.771,w,cream,M.STUCCO)
 for(let h of [-5,-2,1,4,7])s.box(-2.374,3.838,h,.521,.046,.222,0xf7e69e,M.METAL)
 for(let i of [-1,1]){
  f.box(140.274,3.527,-44.349+i*9.403,2.081,6.991,2.432,cream,M.STUCCO)
  f.box(140.274,7.076,-44.349+i*9.403,2.348,.177,2.672,sand,M.STUCCO)
 }
 for(let [x,z,X,Z,n] of [[94.716,-64.994,131.267,-64.994,7],[73.753,-24.916,73.753,-56.044,7],[94.61,-17.183,131.717,-17.183,6]]){
  let a=X===x?pi/2:z<-60?pi:0,q=f.sub((x+X)*.5,(z+Z)*.5,a),step=(abs(X-x)+abs(Z-z))/n
  q.box(0,1.056,.028,n*step,2.082,.068,0x9e8972,M.STUCCO)
  for(let j=0;j<n;j++){
   let u=step*(j-n/2+.5),t=q.sub(u,.071)
   if(j===0||j===4)schoolDoor(t,0x634537,l,1701+j)
   else schoolPane(t,0,2.526,2.313,.812,l,steel,3,2)
   if(l)t.box(0,.271,.109,step-.083,.215,.169,0xb1a187,M.CONCRETE)
  }
 }
 if(l)for(let i=0;i<27;i++){
  let x=79.491+12.174*(i%5),z=-27.652-5.259*(i/5|0)
  if(x<95&&z< -53)continue
  const y=x<96?5.213:5.441
  f.box(x,y+.28,z,2.217,.582,1.223,0xc4bdae,M.METAL)
  f.pole(x,z,y+.57,.182,.536,0x6b6556,M.METAL)
 }
}

