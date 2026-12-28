// 222 and 230 University. The central wall continues through both rooms.
// Matching curb elevations and two high rectangular skylights distinguish
// this building from the adjacent storefronts at 220B and 240.
import {Frame} from './mesh.js'
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {paper,silver,iron,course} from './millwork.js'
import {glass,glazing} from './display.js'
import {swingPair} from './doors.js'
import {vic,fox,frame,width,z0} from './plazaTwinPlan.js'
import {mobileInterior,mobileLetters} from './plazaCell.js'
import {fieldInterior,fieldLetters} from './plazaField.js'

const plaster=0xe3dccc,base=0x918778,graphite=0x312f2d,metal=0x73736e,cedar=0xb18252,d=30.419
function rooftop(f,l){
 const t=7.053
 const at=(x,z)=>6.009-.0062*x+z*.0168
 const v=(x,z)=>f.p(x,at(x,z),z)
 f.b.quad(v(-7.61,-.271),v(7.61,-.271),v(7.61,-d),v(-7.61,-d),0xb7b0a4,M.GRAVEL)
 for(let s of [-1,1]){
  let side=f.sub(s*7.573,-d/2,s*pi/2)
  side.box(0,3.117,-.029,d-.136,6.237,.079,0xd3c9b3,M.STUCCO)
  side.box(0,6.218,-.026,d-.216,.073,.144,0x87837b,M.METAL)
 }
 f.box(0,5.995,-.147,15.237,2.091,.333,plaster,M.STUCCO)
 course(f,0,t,.001,15.244,plaster,[
  [-1.088,.111,.123,.842],[-.231,.056,.099,.857],[-.138,.141,.183],[-.038,.112,.292,1.152],[.036,.051,.296,.808]
 ],M.STUCCO)
 // The openings measure about 3 x 1.8 m on the steep portions of the
 // laser profile. Small returns near the lane line up with the plant.
 for(let [x,z,w,h]of [[3.168,-15.749,3.103,1.769],[-3.792,-15.741,3.029,1.864]]){
  let q=f.sub(x,z,0,at(x,z))
  q.box(0,.057,0,w,.232,h,metal,M.METAL)
  q.box(0,.199,0,w-.078,.089,h-.083,0xb3b6ad,M.GLASS)
  if(l)for(let i=-2;i<=2;i++)q.box(i*(w-.047)*.25,.247,0,.037,.023,h,silver,M.METAL)
 }
 for(let [x,z,w,D]of [[1.028,-23.557,1.43,2.334],[-1.419,-19.744,1.863,2.509]]){
  let q=f.sub(x,z,pi,at(x,z))
  q.box(0,.529,0,w,1.163,D,0x939693,M.METAL)
  q.box(0,1.145,0,w+.043,.094,D+.051,silver,M.METAL)
  q.box(0,.032,0,w+.127,.164,D+.097,metal,M.METAL)
  if(!l)continue
  for(let j=0;j<12;j++)q.front(-.097,.239+j*.067,D/2+.006,w-.429,.032,0x53534e,M.METAL)
  for(let s of [-1,1]){
   q.pole(0,s*.579,1.197,.048,.489,iron,M.METAL,.489,12)
   q.pole(0,s*.579,1.244,.041,.163,silver,M.METAL,.147,9)
  }
 }
}
function service(f,l){
 const q=f.sub(0,-d,pi),w=15.226
 q.box(0,3.013,-.064,w,6.024,.133,0xc7b9a7,M.STUCCO)
 q.box(0,5.986,-.024,w+.011,.119,.202,metal,M.METAL)
 q.box(0,.316,.039,w,.476,.091,base,M.CONCRETE)
 for(let [x,n]of [[-2.914,222],[4.678,230]]){
  const a=q.sub(x,.108)
  a.box(0,1.339,0,1.188,2.431,.087,graphite,M.METAL)
  a.box(0,1.317,.047,1.053,2.318,.041,0x797269,M.METAL)
  a.box(0,2.567,.138,1.523,.092,.453,metal,M.METAL)
  if(!l)continue
  sign(a,0,2.149,.072,.385,.137,String(n),paper,'Sans',670,6)
  a.box(.409,1.141,.119,.071,.297,.097,silver,M.METAL)
  a.box(.364,1.173,.169,.161,.031,.039,silver,M.CHROME)
  a.pole(-1.124,.028,.147,5.81,.093,metal,M.METAL,.091,8)
  for(let i=0;i<6;i++)a.front(-.002,.451+i*.054,.071,.669,.024,graphite)
  for(let i=0;i<3;i++){
   let p=a.sub(.813+.329*i,0)
   p.box(0,1.467,.067,.257,.508,.156,silver,M.METAL)
   p.disk(.001,1.492,.151,.076,.076,iron,M.GLASS,10)
   p.pole(0,.041,.092,1.142,.026,silver,M.METAL)
  }
 }
}
function street(f,l,s){
 const field=s===fox,door=s.door,W=s.opening,b=field?.312:.19,c=field?cedar:graphite
 const t=field?3.211:3.393,bar=2.351
 f.box(0,(t+5.172)*.5,-.043,7.393,5.172-t,.152,field?plaster:0xedeae2,M.STUCCO)
 f.box(0,t+.058,.058,7.181,.132,.182,c,M.PLANK)
 for(let k of [-1,1]){
  const a=door+k*W/2,z=-s.recess,u=a+k*.114,v=k*3.471,w=Math.abs(u-v),x=(u+v)*.5
  f.box(x,b/2,-.014,w+.067,b,.228,field?cedar:graphite,field?M.PLANK:M.METAL)
  f.box(x,b,.019,w+.113,.069,.258,field?0x71604e:metal,M.METAL)
  glazing(f,x,w,b+.028,t,field?1:2,graphite,l,-.061,field?0:bar,.054,.317)
  f.box(k*3.502,t/2,-.021,.125,t+.051,.184,c,M.METAL)
  f.box(a+k*.072,t/2,z/2,.122,t+.006,-z+.146,c,field?M.PLANK:M.METAL)
  if(l)f.box(a+k*.066,t/2,.088,.033,t-.085,.037,tint(c,1.217),M.METAL)
 }
 f.box(door,t+.017,-s.recess/2,W+.259,.082,s.recess+.11,c,M.PLANK)
 const r=f.sub(door,-s.recess)
 r.flat(0,.003,s.recess*.497,W+.122,s.recess+.164,0xc0b7a9,M.STONE)
 r.flat(0,.007,-.613,W-.072,.973,0x514f49,M.FABRIC)
 swingPair(r,l,null,W,bar,graphite,silver)
 glass(r,0,W,bar+.015,t,0,.237)
 for(let k of [-1,1])r.box(k*W/2,(bar+t)*.5,-.038,.082,t-bar,.118,graphite,M.METAL)
 sign(r,0,(bar+t)*.5,.021,.628,.208,String(s.number),paper,'Sans',595,10)
 if(field)fieldLetters(f,l)
 else mobileLetters(f,l)
}
function envelope(f,l,s){
 const field=s===fox,H=field?3.776:3.641,D=s.depth,wall=field?0xf1ede2:0xe2e1dc
 const shadow=field?0x898379:0x444640
 f.flat(0,0,-D/2,width,D,field?0xc49c75:0x514f50,field?M.MAPLE:M.FABRIC,field?[0,100,width,100+D]:null)
 f.box(0,H+.039,-D/2,width,.078,D,0xebe8e1,M.MATTE)
 for(let k of [-1,1]){
  let side=f.sub(k*width/2,-D/2,k*pi/2)
  side.front(0,H/2,-.003,D,H,wall,M.STUCCO,null,[.617,.682,.97,.871])
  side.box(0,.061,.011,D-.043,.122,.048,shadow,M.PLANK)
 }
 f.front(0,H/2,-D,width+.01,H,wall,M.STUCCO)
 f.box(0,.073,-D+.013,width-.066,.143,.032,shadow,M.PLANK)
 if(!l)return
 const p=f.sub(field?.018:-.622,-15.729,0,H)
 p.box(0,-.039,0,3.018,.112,1.718,silver,M.METAL)
 p.box(0,-.092,0,2.849,.019,1.547,0xfffaea,M.GLOW,32)
 for(let s of [-1,1])p.box(.482*s,-.099,0,.023,.041,1.562,paper,M.METAL)
}
export function doubleStore(b,r,l){
 const q=new Frame(b,57.94,z0,pi)
 rooftop(q,l)
 service(q,l)
 for(let k of [-1,0,1]){
  const w=k?.237:.451,x=7.492*k
  q.box(x,2.982,-.084,w,5.964,.363,plaster,M.STUCCO)
  q.box(x,.352,-.004,w+.036,.69,.356,base,M.STONE)
  q.box(x,.726,-.006,w+.063,.078,.409,0xaea28e,M.STONE)
 }
 for(let s of [vic,fox]){
  const f=frame(b,s)
  street(f,l,s)
  envelope(f,l,s)
  if(s===vic)mobileInterior(f,l)
  else fieldInterior(f,l)
 }
}
