// A motorized express car to the seventh floor. The car, moving hands
// and two leaves are authored around separate translation origins.
import {Frame,Batch} from './mesh.js'
import {sign} from './atlas.js'
import {M,pi} from './palette.js'
import {pattern488,carving} from './graduatePrint.js'
const brass=0xcd9a52,walnut=0x472718,maple=0x65381e,coffee=0x391e16,bronze=0x855333,
 lamp=0xffdfa1,cream=0xe7d2b3,ebony=0x271d19,p=pi*.5,pair=[-1,1]
function doorLeaf(f,l,key){
 const side=key===145?-1:1
 f.box(0,1.107,0,.058,2.215,.632,0x8e5732,M.METAL)
 for(let d of pair){
  const q=f.sub(0,0,d*p)
  for(let y of [.572,1.636]){
   q.front(0,y,.031,.494,.923,brass,M.METAL)
   q.front(0,y,.035,.472,.904,0xa46a42,M.METAL)
   if(l===2){
    q.front(0,y,.039,.458,.893,0x9a5c32,M.METAL)
    q.front(0,y,.042,.449,.887,0xb88059,M.METAL)
   }
  }
 }
 f.box(0,1.103,-side*.304,.065,2.205,.016,0x633218,M.METAL)
}
function skin(q,w,l){
 q.box(0,1.239,-.034,w,2.478,.083,maple,M.MAPLE)
 q.box(0,1.359,.017,w-.041,1.847,.038,0x8c4e37,M.FABRIC)
 q.box(0,1.338,.04,w-.182,1.674,.019,0x743d28,M.FABRIC)
 for(let y of [.397,2.289])q.box(0,y,.027,w-.012,.051,.056,bronze,M.METAL)
 q.box(0,.102,.023,w,.198,.049,bronze,M.METAL)
 q.box(0,2.335,.064,w-.023,.049,.093,brass,M.METAL)
 q.pipe([-.437*w,.86,.115],[.437*w,.86,.115],.023,brass,M.METAL,.024,l===2?14:7)
 for(let s of pair){
  q.pipe([s*w*.358,.858,.021],[s*w*.358,.858,.11],.017,bronze,M.METAL,.017,8)
  q.box(s*(w*.5-.037),1.251,.035,.071,2.391,.076,walnut,M.MAPLE)
  q.box(s*(w*.5-.094),1.373,.049,.014,1.751,.026,brass,M.METAL)
  if(l)for(let i=0;i<15;i++){
   const x=s*(w*.5-.125),y=.511+i*.123
   q.ball(x,y,.052,.009,brass,M.METAL,.009,.007,5)
  }
 }
}
function controls(q,l){
 q.box(.491,1.362,.074,.392,.842,.049,bronze,M.METAL)
 q.front(.492,1.363,.102,.371,.817,walnut,M.METAL)
 for(let j=0;j<=6;j++){
  const y=1.042+j*.099
  q.disk(.589,y,.107,.031,.031,brass,M.METAL,11)
  q.disk(.589,y,.112,.023,.023,j===6||j===0?lamp:coffee,j===6||j===0?M.GLOW:M.METAL,11)
  const name=j===0?'1  •  LOBBY':j===6?'7  •  TERRACE':String(j+1)
  sign(q,.428,y,.106,.145,.034,name,cream,'Sans',720,2)
  if(l)for(let n=0;n<4;n++)if((j+5)&1<<n)q.disk(.533-(n%2)*.008,y+.004*Math.floor(n/2),.112,.002,.002,lamp,M.METAL,5)
 }
 if(l)for(let i=-9;i<=9;i++)q.front(.487+i*.014,1.706,.105,.005,.039,ebony,M.METAL)
}
function interior(f,l){
 f.box(.001,-.047,0,1.854,.088,1.736,coffee,M.MAPLE)
 f.flat(-.018,.001,0,1.658,1.518,0xe5cc9c,M.SIGN,pattern488())
 f.box(0,2.437,0,1.858,.15,1.8,cream,M.STUCCO)
 for(let d of pair){
  const q=f.sub(0,-d*.834,d<0?pi:0)
  skin(q,1.739,l)
  if(d<0)controls(q,l)
  if(l){
   q.front(-.327,1.476,.061,.643,.518,walnut,M.MAPLE)
   q.front(-.327,1.476,.064,.605,.477,brass,M.METAL)
   q.front(-.327,1.476,.066,.596,.462,0x532f25,M.MAPLE)
   sign(q,-.327,1.56,.071,.529,.141,d>0?'Graduate':'7',lamp,'Script',517,2)
   sign(q,-.327,1.371,.071,.507,.067,d>0?'PALO ALTO':'PRESIDENT’S TERRACE',cream,'Fraunces',732,2)
  }
 }
 const back=f.sub(-.865,0,-p)
 skin(back,1.727,l)
 for(let j=-1;j<=1;j++){
  const x=j*.441
  back.box(x,1.613,.062,.403,.921,.028,walnut,M.MAPLE)
  if(l)back.front(x,1.614,.078,.366,.863,0xb18a57,M.SIGN,carving())
 }
 const inside=f.sub(.841,0,p)
 for(let s of pair){
  inside.box(s*.754,1.197,.051,.222,2.406,.091,walnut,M.MAPLE)
  inside.box(s*.657,1.123,.098,.041,2.231,.037,brass,M.METAL)
  f.box(s*.389,2.349,0,.727,.033,1.274,bronze,M.METAL)
  f.box(s*.389,2.332,0,.677,.026,1.237,lamp,M.GLOW)
  for(let i=-1;i<=1;i++)f.box(s*.389,2.313,i*.297,.714,.024,.026,brass,M.METAL)
 }
 inside.box(0,2.321,.069,1.634,.117,.178,walnut,M.MAPLE)
 inside.box(0,2.204,.113,1.537,.066,.098,bronze,M.METAL)
 inside.box(0,2.181,.143,.892,.19,.078,brass,M.METAL)
 inside.front(0,2.181,.185,.873,.17,0x241c1a,M.METAL)
 for(let j=0;j<7;j++){
  const x=(j-3)*.686/6
  sign(inside,x,2.205,.189,.081,.073,j===0?'L':String(j+1),cream,'Sans',671,3,true)
  inside.front(x,2.136,.189,.019,.027,bronze,M.METAL)
 }
}
export function liftMesh(key,l){
 const b=new Batch(),f=new Frame(b,0,0,0)
 if(key===144)interior(f,l)
 else if(key===147){
  f.box(-.159,2.136,0,.012,.031,.106,0xffba62,M.GLOW)
  f.box(-.157,2.134,0,.012,.043,.114,0xb9803f,M.METAL)
 }else doorLeaf(f,l,key)
 return b
}
