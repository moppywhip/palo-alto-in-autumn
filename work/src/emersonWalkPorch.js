// Small-scale joinery around the Emerson cottage court.
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {wood} from './porchFrame.js'
import {pots} from './garden.js'

const zinc=0x514b40,canvas=0xcc6841,metal=0x3a3934
const pearl=0xdad6c9,enamel=0xf0ede4,sill=0x878074,cream=0xcfc6aa

// Thin rolled edges to the painted steel tubes. Keep the back and seat
// as separate strips of canvas so the stripes bend around the cushion.
function cushion(f,l,pillow){
 const pattern=[0xbe492c,0xe17839,0xee994d,0xd15030,0xe87846,0xb03828,0xeb8248,0xf09f55]
 const n=l===2?16:6
 for(let j=0;j<n;j++){
  const x=k=>(k/n-.5)*.554
  const p=(k,t,v=0)=>{
   const u=k/n-.5
   const y=.393+t*(.524+.077*Math.sqrt(Math.max(0,1-4*u*u)))
   return f.p(x(k),y,-.118-.161*t-.108*u*u+v)
  }
  const tone=l===2?pattern[j%8]:canvas
  f.b.quad(p(j,0),p(j+1,0),p(j+1,1),p(j,1),tone,M.FABRIC)
  f.b.quad(p(j+1,0,-.059),p(j,0,-.059),p(j,1,-.059),p(j+1,1,-.059),tint(tone,.804),M.FABRIC)
  f.b.quad(p(j,1),p(j+1,1),p(j+1,1,-.059),p(j,1,-.059),tint(tone,1.105),M.FABRIC)
  f.flat((x(j)+x(j+1))/2,.445,.058,.554/n,.402,tone,M.FABRIC)
 }
 for(let s of [-1,1]){
  let v=s*.277
  f.beam([v,.389,-.176],[v,.921,-.331],.064,.023,0xa93e2a,M.FABRIC)
  f.beam([v,.387,-.171],[v,.025,.233],.026,.033,metal,M.IRON)
  f.beam([v,.386,.233],[v,.025,-.218],.026,.033,metal,M.IRON)
  f.beam([v,.329,.156],[v,.601,.123],.023,.027,metal,M.IRON)
  f.box(v,.607,-.041,.066,.024,.453,metal,M.METAL)
  if(l===2)f.box(v,.623,-.043,.063,.016,.381,0x927048,M.PLANK)
 }
 f.box(0,.401,.047,.541,.078,.422,tint(canvas,.859),M.FABRIC)
 f.box(0,.349,.189,.576,.03,.024,metal,M.IRON)
 if(!pillow||l<2)return
 f.box(0,.542,-.043,.401,.145,.113,0xe7ae49,M.FABRIC)
 for(let s of [-1,1])f.ball(s*.19,.542,-.043,.042,0xd99e46,M.FABRIC,.081,.066,8)
 f.ball(0,.552,-.024,.224,0xe9af4e,M.FABRIC,.09,.065,10)
 f.beam([-.199,.49,.018],[.195,.498,.019],.009,.011,0xa46135,M.FABRIC)
}

// Porch under the low projecting gable at 934.
export function canvasChairs(f,l){
 if(!l)return
 for(let [x,z,a,pillow] of [[-2.436,1.103,-.48,false],[-.972,1.158,-.081,false],[1.087,1.14,.222,true]]){
  cushion(f.sub(x,z,a),l,pillow)
 }
 // A squat end table and yellow cup, under the left window.
 const q=f.sub(-1.855,1.428)
 q.pole(0,0,.046,.452,.028,metal,M.METAL,.025,6)
 q.pole(0,0,.005,.043,.159,zinc,M.METAL,.049,9)
 q.pole(0,0,.486,.026,.207,0x6e5b45,M.PLANK,.207,14)
 if(l<2)return
 q.pole(.037,0,.516,.091,.035,0xf8c158,M.STUCCO,.046,10)
 q.pole(.037,0,.608,.002,.037,0x544535,M.STUCCO,.037,10)
 q.pole(.037,0,.512,.007,.078,cream,M.STUCCO,.076,10)
 q.box(.092,.553,0,.031,.049,.014,0xda943c,M.STUCCO)
 pots(f,-2.851,1.795,rng(568),1,.574,0,0)
}

function folding(f,l){
 // Slatted bistro chair with crossed legs.
 for(let s of [-1,1]){
  const x=.205*s
  f.beam([x,.014,-.241],[x,.437,.199],.034,.025,metal,M.IRON)
  f.beam([x,.014,.284],[x,.651,-.223],.035,.023,metal,M.IRON)
  f.beam([x,.648,-.222],[x,.876,-.253],.031,.028,metal,M.IRON)
  if(l===2)f.ball(x*1.082,.254,.051,.018,0xc4a36d,M.METAL,.015,.016,5)
 }
 const n=l===2?5:1
 for(let i=0;i<n;i++)f.box(0,.448,.042+(i-(n-1)/2)*.078,.457,.027,n===1?.37:.062,zinc,M.PLANK)
 for(let i=0;i<2;i++)f.box(0,.758+i*.084,-.229-.014*i,.462,.056,.024,zinc,M.PLANK)
}

export function bistro(f,l){
 if(!l)return
 folding(f.sub(-.552,.143,-1.176),l)
 folding(f.sub(.581,-.092,1.413),l)
 for(let s of [-1,1]){
  f.beam([.18*s,.021,-.283],[.18*s,.693,.238],.031,.025,zinc,M.IRON)
  f.beam([.18*s,.021,.283],[.18*s,.693,-.238],.031,.025,zinc,M.IRON)
 }
 f.pole(0,0,.681,.036,.382,0x5e5548,M.PLANK,.382,16)
 if(l===2)for(let i=-3;i<=3;i++)f.flat(0,.72,i*.09,2*Math.sqrt(.381**2-(i*.09)**2),.009,metal,M.METAL)
}

// The shadow under the overhang is almost as prominent as the narrow
// white barge boards. The ridge pitches slightly down towards the street.
export function porch934(f,l,c){
 const run=2.153,depth=2.176,head=2.849
 const y=(x,z)=>3.356-.194*Math.abs(x)-.044*z
 const tip=f.p(0,head,depth-.135)
 for(let s of [-1,1]){
  const w=run*s,x=w*.687
  let a=[0,y(0,0),0],b=[w,y(w,0),0],d=[0,y(0,depth),depth],e=[w,y(w,depth),depth]
  let pts=s===1?[d,e,b,a]:[e,d,a,b]
  f.b.quad(...pts.map(p=>f.p(...p)),0x5c5954,M.ROOF)
  f.b.quad(...pts.reverse().map(([u,h,v])=>f.p(u,h-.101,v)),0x9b9486,M.PLANK)
  f.b.tri(tip,f.p(w,head,depth-.135),f.p(0,y(0,depth)-.059,depth-.135),c,M.CLAP,[-f.v,0,f.u])
  f.beam([0,d[1]-.083,depth],[w,e[1]-.085,depth],.168,.112,enamel,M.PLANK)
  f.beam([w,b[1]-.087,0],[w,e[1]-.085,depth],.158,.106,enamel,M.PLANK)
  wood(f,x,1.678,depth-.457,.174,2.283,.176,enamel)
  if(!l)continue
  wood(f,x,.651,depth-.457,.208,.223,.209,enamel)
  wood(f,x,2.692,depth-.457,.203,.141,.194,enamel)
  f.beam([0,d[1]+.004,depth+.006],[w,e[1]+.005,depth+.006],.044,.144,zinc,M.METAL)
  f.beam([w,b[1]-.043,0],[w,e[1]-.039,depth],.089,.185,cream,M.METAL)
  // Small scroll stop at the foot of the curved brace.
  const q=f.sub(x,depth-.459)
  wood(q,0,2.691,0,.307,.126,.237,enamel)
  wood(q,0,2.72,-.799,.163,.148,1.734,enamel)
  for(let end of [false,true]){
   const beam=end?f.sub(x,0,-s*pi/2):q
   // The back bracket is bolted to the wall. Ease the underside of
   // each bracket into the post and close both faces of the scroll.
   const m=l===2?11:4
   const pt=(i,v,top=false)=>{
    const t=i/m
    return beam.p(s*(-.017-.596*t),top?2.747:2.49+.2*Math.sqrt(t)-.039*sin(2*pi*t),v)
   }
   for(let j=0;j<m;j++){
    for(let side of [-1,1]){
     const z=side*.068
     const a=side*s>0?j+1:j,b=2*j+1-a
     beam.b.quad(pt(a,z),pt(b,z),pt(b,z,true),pt(a,z,true),enamel,M.PLANK)
    }
    beam.b.quad(pt(j,.068*s),pt(j+1,.068*s),pt(j+1,-.068*s),pt(j,-.068*s),pearl,M.PLANK)
   }
   if(end){
    wood(f,x,2.588,.046,.177,.316,.096,enamel)
    continue
   }
   if(l<2)continue
   let scroll=t=>[s*(-.173+.064*t/7*cos(t)),2.638+.041*t/7*sin(t),.073]
   for(let i=0;i<7;i++)beam.beam(scroll(i),scroll(i+1),.016,.021,0x816b50,M.IRON)
  }
 }
 wood(f,0,2.813,depth-.463,3.172,.186,.218,enamel)
 if(l){
  wood(f,0,2.938,depth-.143,3.55,.197,.094,tint(c,.926))
  sign(f,0,2.944,depth-.091,.348,.12,'934',enamel,'Serif',590,8)
 }
}

// The miniature curved hood at the other entrance springs from two
// white corbels. Use a circular segment instead of a triangle.
export function eyebrow944(f,l){
 const n=l===2?18:8,w=.876,depth=.878,h=2.935
 const pos=(i,v,dy)=>{
  const t=2*i/n-1
  return f.p(w*t,h+dy+.222*(1-t*t)-.038*v,v)
 }
 for(let j=0;j<n;j++){
  const a=pos(j,depth,0),b=pos(j+1,depth,0)
  f.b.quad(a,b,pos(j+1,0,0),pos(j,0,0),zinc,M.METAL)
  f.b.quad(pos(j,depth,-.094),pos(j+1,depth,-.094),b,a,enamel,M.PLANK)
  f.b.quad(pos(j,0,-.094),pos(j+1,0,-.094),pos(j+1,depth,-.094),pos(j,depth,-.094),sill,M.PLANK)
  const pt=(i,y)=>f.p(w*(2*i/n-1),y,depth-.157)
  f.b.quad(pt(j,h-.218),pt(j+1,h-.218),pos(j+1,depth-.157,-.06),pos(j,depth-.157,-.06),enamel,M.STUCCO)
  if(l===2)f.b.quad(pos(j,depth+.012,-.025),pos(j+1,depth+.012,-.025),pos(j+1,depth+.012,.008),pos(j,depth+.012,.008),sill,M.METAL)
 }
 wood(f,0,h-.241,.417,1.832,.119,.831,enamel)
 for(let s of [-1,1]){
  wood(f,.748*s,2.532,.075,.151,.49,.18,enamel)
  wood(f,.748*s,2.622,.329,.148,.133,.698,enamel)
  if(!l)continue
  const q=f.sub(s*.748,0,pi/2)
  const arc=t=>[.657-.519*cos(t),2.374+.241*sin(t),0]
  for(let j=0;j<6;j++)q.beam(arc(j*pi/12),arc((j+1)*pi/12),.073,.105,enamel,M.PLANK)
  wood(f,.748*s,2.325,.086,.185,.067,.203,enamel)
  wood(f,.748*s,2.719,.404,.229,.061,.819,enamel)
 }
 if(l)sign(f,0,2.86,depth-.146,.301,.117,'944',0x5c5142,'Serif',580,3)
}

// Black ironwork turns around the front of the rear stoop.
export function ironScroll(f,l){
 if(!l)return
 for(let i=-2;i<=2;i++){
  const x=i*.143,h=.852-.04*Math.abs(i)
  f.pole(x,0,0,h,.013,metal,M.IRON,.013,5)
  if(l===2)for(let y of [h-.07,.195]){
   const arc=t=>[x+.069*cos(t),y+.075*sin(t),.007]
   for(let j=0;j<10;j++)f.pipe(arc(j*pi/5),arc((j+1)*pi/5),.008,zinc,M.IRON,.008,4,false)
  }
 }
 for(let h of [.116,.582])f.box(0,h,0,.614,.021,.025,zinc,M.IRON)
}
