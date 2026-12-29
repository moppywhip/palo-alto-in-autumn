// Cross-sections are taken across the sole. The rubber wraps around
// the toe, with an open instep on the sandals and a gusset on the boots.
import {M,pi,tint} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
export const keenMark=()=>pic('keenSign',304,94,(g,w,h)=>{
 g.strokeStyle='#f4b828';g.lineWidth=6
 g.beginPath();g.ellipse(w/2,h/2,146,42,0,0,2*pi);g.stroke()
 textFit(g,'KEEN',w/2,h/2,218,47,'Sans',810,'#ffc035',3)
})
const black=0x272727,tag=0xf2ae36,ash=0xe7d9c5
const colors=[
 [0x664630,0x7b6543,0x9d6245,0x7d623f,0x474f57,0x404239,0x908268],
 [0x586663,0x25425c,0x395441,0x312e2c,0xa24028,0x1d4058,0x854742],
 [0x423329,0xbd8c4f,0xcdb99b,0xd9a851,0xb9977b,0xa4b9ac,0x707474]
]
const tread=[[-.146,.022,.023],[-.121,.048,.018],[-.066,.047,.018],[-.002,.04,.024],[.077,.057,.018],[.126,.054,.023],[.152,.029,.033]]
function band(q,profile,mat,c){
 // u, half width, centre height, lower and upper radii.
 let last
 for(let [x,w,y,h,t=h] of profile){
  const v=[]
  for(let [z,k] of [[.85,-1],[1,-.47],[.96,.51],[.653,.949],[0,1],[-.653,.949],[-.96,.51],[-1,-.47],[-.85,-1],[0,-1]]){
   v.push(q.p(x,y+(k<0?h:t)*k,w*z))
  }
  for(let j=0;j<10;j++){
   const i=(j+1)%10
   if(last)q.b.quad(last[j],v[j],v[i],last[i],c,mat)
   else q.b.tri(q.p(x,y,0),v[j],v[i],c,mat)
  }
  last=v
 }
 const [x,,y]=profile[profile.length-1]
 for(let j=0;j<10;j++)q.b.tri(q.p(x,y,0),last[(j+1)%10],last[j],c,mat)
}
export function shoe(q,model,k,l,close=false){
 const c=colors[model][k%7],trail=model===0,sandal=model===1
 const sole=trail?0x332e2b:sandal?0x373e42:ash
 const trim=trail?0xbba584:sandal?0x899389:0xefdfbc,lace=sandal?0x2c3033:trim
 const rubber=model===2?0xa98a69:black
 // Same samples from the far sidewalk. Keep the outline of the toe,
 // collar and heel and omit the underside and stitching at this scale.
 if(l===1&&!close){
  q.box(-.011,.021,0,.27,.036,.091,sole,M.MATTE,31)
  q.beam([-.086,trail?.074:.056,0],[.092,.049,0],trail?.098:.062,.091,c,M.FABRIC)
  q.box(.123,.048,0,.062,.056,.102,rubber,M.MATTE,31)
  if(trail)q.box(-.064,.118,0,.103,.044,.092,tint(c,.77),M.FABRIC,31)
  return
 }
 band(q,tread.map(([x,w,y])=>[x,w,y,.014,.019]),M.MATTE,sole)
 if(!sandal){
  const collar=trail?.132:.087
  band(q,[[-.138,.024,.061,.034,collar-.054],[-.109,.046,.064,.033,collar-.061],
   [-.059,.045,.072,.038,collar-.072],[-.014,.042,.079,.042,collar-.048],
   [.048,.05,.063,.027,.035],[.117,.049,.054,.023,.024],[.129,.033,.051,.016,.016]],M.FABRIC,c)
  q.pole(-.077,0,collar-.011,.017,.042,tint(c,.76),M.FABRIC,.045,9)
  q.pole(-.077,0,collar+.0065,.002,.035,0x302620,M.MATTE,.034,9)
 }else{
  for(let s of [-1,1]){
   q.beam([-.102,.039,.041*s],[-.059,.092,.039*s],.019,.014,c,M.FABRIC)
   q.beam([-.062,.091,.039*s],[-.136,.081,.034*s],.03,.011,c,M.FABRIC)
   for(let i=0;i<4;i++){
    const x=-.069+.049*i,y=.114-i*.009,z=s*(i<2?.039:.054)
    q.beam([x,.033,z],[x+.035,y,.011*s],.024,.014,c,M.FABRIC)
   }
   q.beam([-.048,.109,s*.019],[.127,.076,s*.022],.016,.019,tint(c,.86),M.FABRIC)
  }
  q.box(-.135,.083,0,.013,.031,.079,c,M.FABRIC)
 }
 // Broad protective toe bumper shared by the closed and open pairs.
 band(q,[[.086,.054,.04,.015,.007],[.121,.055,.054,.029,.025],[.145,.043,.054,.024,.023],[.157,.017,.053,.019,.012]],M.MATTE,rubber)
 if(l!==2)return
 q.box(-.088,.041,.047,.038,.014,.005,tag,M.FABRIC)
 for(let s of [-1,1]){
  if(!sandal){
   q.beam([-.085,.046,.046*s],[-.035,trail?.115:.086,.038*s],.016,.007,tint(c,.685),M.MATTE)
   q.beam([.059,.043,.051*s],[.018,.095,.037*s],.013,.009,tint(c,.715),M.MATTE)
   q.beam([-.124,.043,.049*s],[-.09,.044,.048*s],.01,.008,rubber,M.MATTE)
  }
  for(let i=0;i<(close?5:3);i++){
   const x=-.025+i*(close?.023:.041),y=(trail?.153:sandal?.114:.119)-i*(trail?(close?.015:.028):(close?.009:.017))
   q.beam([x,y-.012,.032*s],[x+.015,y,-.004*s],.004,.006,lace,M.FABRIC)
  }
  if(close)for(let j=0;j<6;j++){
   const [x,w,y]=tread[j]
   q.box(x+.012,y-.009,s*w*.743,.018,.018,.021,rubber,M.MATTE)
  }
 }
 if(close){
  q.beam([-.114,trail?.103:.069,.034],[-.148,trail?.156:.095,.006],.011,.01,trim,M.FABRIC)
  if(sandal)q.pole(-.021,0,.111,.008,.011,tag,M.MATTE)
 }
}
export function displayShoe(q,l,i,k){
 shoe(q,i,k,l,true)
 if(l===2){
  const f=q.sub(.067,.143,0,.022)
  f.box(0,0,0,.133,.053,.009,0xeee7d5,M.MATTE)
  sign(f,0,.004,.005,.116,.015,['TARGHEE IV','NEWPORT H2','JASPER'][i],0x292726,'Sans',718,1)
 }
}
