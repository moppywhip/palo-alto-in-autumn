// The spa and the separate 530B office corridor, aligned to the public
// alley west of the salon and the brick party wall of University Court.
import {M,pi,rng} from './palette.js'
import {Frame} from './mesh.js'
import {glass,glazing,entry} from './display.js'
import {swingPair} from './doors.js'
import {sign} from './atlas.js'
import {pane,iron,silver} from './millwork.js'
import {at530,salonDoor,salonW,salonH} from './university530Plan.js'
import {salonInterior} from './salonStyling.js'
import {rearSalon} from './universityService.js'

const ivory=0xf5e1bc,white=0xf7f4e8,gold=0xc09a62,sand=0xc8a377,putty=0x937867
const aluminum=0xc5c3bc,oak=0x955e3c,night=0x332725,blue=0x80919b
const Mtl=M.METAL,W=15.195,D=28.071,sides=[-1,1]
function fascia(f,l){
 // The measured canopy projects six feet over the sidewalk. Let the
 // heavy shelf cast shade across the lid and the full double door.
 const v=f.sub(.052,1.82)
 v.box(0,2.931,-1.028,14.617,.181,2.052,ivory,M.STUCCO)
 v.box(0,3.083,-.057,14.629,.536,.124,0xe3c79d,M.LIMESTONE)
 v.box(0,3.342,-.113,14.673,.057,.279,0xead4ae,Mtl)
 v.box(0,2.826,.005,14.694,.049,.079,0xceb690,Mtl)
 v.box(0,2.943,-1.201,14.519,.151,1.966,0x7a736c,M.ROOF,16)
 for(let s of sides){
  v.box(s*7.247,3.124,-.989,.073,.384,1.749,0xdec393,M.STUCCO)
  v.box(s*7.266,3.347,-1.001,.121,.038,1.711,putty,Mtl)
 }
 v.box(0,3.087,.058,1.911,.488,.087,night,Mtl)
 v.front(0,3.087,.104,1.856,.445,0x493126,Mtl)
 sign(v,0,3.098,.106,1.653,.291,'Le Salon Doré',0xffefcc,'Fraunces',521,1,true)
 if(!l)return
 for(let s of sides)for(let j of [-1,1])v.disk(s*.892,3.088+j*.188,.109,.014,.014,gold,M.CHROME,7)
 for(let x of [-5.686,-2.92,0,2.92,5.686]){
  v.pole(x,-.814,2.819,.028,.104,silver,Mtl,.102,12)
  v.pole(x,-.814,2.811,.019,.086,0xffe7c3,M.GLOW,.085,12)
 }
 v.box(0,2.805,-.114,14.461,.029,.041,aluminum,Mtl)
}
function street(f,l){
 fascia(f,l)
 for(let [x,w,i]of [[-5.979,2.816,1],[-2.949,2.692,0],[2.981,2.68,0],[6.045,2.722,0]]){
  const t=f.sub(x,-.154)
  if(i){
   const q=t.sub(-.795,-.166)
   entry(q,0,0,1.118,2.979,aluminum,l,'',false,2.209,.002,true)
   glazing(t,.598,1.479,.073,2.971,1,aluminum,l,-.196,0,.046,.367)
   t.box(.608,.123,-.179,1.564,.225,.123,white,Mtl)
   t.box(-.41,1.46,-.112,1.984,2.977,.124,aluminum,Mtl,4|8)
   t.box(-.188,1.387,.004,.089,3.161,.422,aluminum,Mtl)
   sign(t,-.839,2.587,-.101,.743,.26,'530B',white,'Sans',601,1)
   t.box(0,-.015,-3.911,2.923,.036,7.928,0xa08d77,M.PLANK)
   t.box(0,2.931,-3.86,2.832,.141,7.933,ivory,M.STUCCO)
   for(let s of sides){
    t.sub(s*1.418,-3.866,s*pi/2).front(0,1.511,0,8.057,3.028,0xece8d9,M.STUCCO)
   }
   t.front(0,1.442,-7.831,2.857,3.004,0xb9b5a9,M.STUCCO)
   if(l){
    const w=t.sub(.711,-2.686)
    w.box(0,.407,0,.991,.826,.593,0xbdb7ad,M.STUCCO)
    w.box(0,.831,0,1.028,.042,.665,ivory,M.STONE)
    w.box(0,.961,-.063,.032,.282,.087,iron,Mtl)
    w.box(.059,1.193,0,.621,.373,.044,0x999992,Mtl)
    w.disk(.059,1.193,.027,.034,.037,iron,Mtl)
    t.box(-1.181,1.488,.138,.184,.376,.098,0x284564,Mtl)
    t.disk(-1.178,1.547,.189,.052,.054,white,Mtl)
    t.disk(-1.178,1.542,.192,.035,.036,0x183768,Mtl)
    t.box(-1.211,1.151,.137,.086,.166,.064,iron,Mtl)
    for(let j=0;j<8;j++)t.box(-.552,.068+j*.136,-6.384-.179*j,1.181,.139,.178,oak,M.PLANK)
    for(let j=0;j<4;j++)t.pole(0,-1.369-j*1.598,2.801,.093,.14,0xffdeae,M.GLOW,.12,9)
   }
  }else{
   glazing(t,0,w,.055,2.91,2,aluminum,l,-.011,0,.039,.349)
   t.box(0,.073,-.01,w+.019,.148,.128,0xcac9c1,Mtl)
   t.front(0,.77,-.027,w-.036,.543,0x321eb5,78,[0,0,1,1])
   if(l)for(let s of sides){
    t.box(.631*s,2.874,-.11,1.212,.081,.117,aluminum,Mtl)
    t.front(.646*s,2.749,-.119,1.247,.261,0xeae5d7,M.FABRIC)
   }
  }
 }
 for(let [x,w]of [[-7.489,.217],[-4.483,.224],[-1.523,.313],[1.52,.296],[4.513,.37],[7.485,.224]]){
  f.box(x,1.526,-.121,w,3.102,.243,0xcda97f,M.STUCCO)
  if(l)for(let s of sides)f.box(x+(w/2-.023)*s,1.466,.001,.041,2.953,.066,0xd7bd96,M.LIMESTONE)
 }
 f.box(0,3.321,-.164,W,.838,.343,sand,M.STUCCO)
 f.box(0,3.244,-.338,W-.317,.626,.034,ivory,M.STUCCO)
 const q=salonDoor(f.b)
 for(let s of sides){
  glazing(q,s*1.186,.347,.032,2.914,1,aluminum,l,-.006,2.323,.036,.38)
  glazing(q.sub(s*1.347,.19,s*pi/2),0,.351,.038,2.919,1,aluminum,l,-.006,2.322,.04,.34)
 }
 swingPair(q,l,null,salonW,salonH,aluminum,0xafb4b2)
 q.box(0,2.672,.004,1.971,.564,.101,aluminum,Mtl,12)
 glass(q,0,1.937,2.369,2.906,.006,.389)
 sign(q,0,2.598,.018,.681,.241,'530A',white,'Sans',563,6)
 if(!l)return
 q.flat(0,.005,-.678,1.778,.931,0x58453b,M.FABRIC)
 q.front(-1.196,1.561,.008,.231,.154,0x644b35,Mtl)
 sign(q,-1.196,1.558,.013,.195,.066,'OPEN',ivory,'Sans',610,2)
}
function clerestory(f,l){
 f.box(0,4.367,-.175,W,1.759,.351,0xb89169,M.STUCCO)
 for(let j=-2;j<=2;j++){
  const m=f.sub(j*3.038,.056)
  const y=4.336,w=1.956
  m.box(0,y,0,w+.317,1.217,.19,ivory,M.STUCCO)
  m.front(0,y,.102,w+.031,.948,0x695645,Mtl)
  for(let i of [-1,0,1]){
   const p=m.sub(i*.635,.112)
   pane(p,0,.62,y-.427,y+.424,1,white,M.GLASS,l,0,y+.068,.039,j%2?blue:0x82949c)
   if(l) p.box(.042,y,.061,.016,.823,.031,aluminum,Mtl)
  }
  m.box(0,y-.484,.086,w+.142,.101,.153,ivory,M.LIMESTONE)
 }
 f.box(0,5.341,-.025,W,.291,.443,0xd4b689,M.LIMESTONE)
 f.box(0,5.517,.022,W+.038,.063,.467,0xe2c9a2,Mtl)
 for(let s of sides)f.box(7.441*s,4.333,.09,.311,1.751,.287,0xd3b486,M.STUCCO)
}
function steppedRoof(f,l){
 const z=-14.109,h=5.441
 f.box(0,h,z,W-.187,.121,D-.361,0xbbb5ab,M.GRAVEL)
 const v=f.sub(0,-14.453)
 for(let s of sides){
  const g=v.sub(s*3.77,0,s*pi/2)
  g.beam([-12.952,5.426,0],[0,5.441,3.77],.092,.145,0x938d83,Mtl)
  v.b.quad(v.p(0,6.651,12.973),v.p(0,6.651,-12.899),
    v.p(s*7.494,5.462,-12.899),v.p(s*7.494,5.462,12.973),0xbab2a8,M.GRAVEL,[s*.156,.988,0])
 }
 v.box(0,6.635,-.142,.156,.137,26.378,0xc1b6a4,Mtl)
 // A tilted row of rectangular roof modules stands above the paired sashes.
 for(let j=0;j<10;j++){
  const p=f.sub((j-4.5)*.584,-1.984)
  const k=0x47525a
  p.beam([0,5.991,.671],[0,6.419,-.786],.053,.493,k,M.GLASS)
  if(l)for(let s of sides){
   p.beam([s*.237,5.986,.685],[s*.237,6.415,-.79],.079,.031,iron,Mtl)
   p.pole(s*.18,-.61,5.435,.886,.027,iron,Mtl,.027,6)
  }
  if(l)for(let i=0;i<5;i++)p.box(0,6.044+.081*i,.608-.259*i,.454,.028,.043,blue,Mtl)
 }
 if(l)for(let i=-3;i<=3;i++){
  const q=f.sub(i*1.189,-3.847)
  q.box(0,6.462,0,.673,.188,.696,aluminum,Mtl)
  q.box(0,6.579,0,.566,.051,.591,white,M.GLASS)
 }
 for(let i=0;i<3;i++){
  const v=f.sub(-2.117+i*2.126,-12.017+(i===2?.893:0))
  v.box(0,6.583,0,1.317,.929,1.412,0xa29b8f,Mtl)
  v.box(0,7.056,0,1.401,.115,1.484,aluminum,Mtl)
  v.pole(0,0,7.112,.039,.458,iron,Mtl,.451,12)
  if(l)for(let j=0;j<7;j++)v.box(0,7.156,(j-3)*.102,.72,.019,.019,silver,Mtl)
 }
}
function west(b,l){
 const p=new Frame(b,567.084,11.519,pi/2,.162)
 p.front(D/2,2.726,0,D,5.587,0xc1a17e,M.STUCCO)
 p.box(D/2,5.444,.033,D,.125,.211,0xb28e71,Mtl)
 if(!l)return
 for(let x of [5.502,17.744,24.106]){
  p.pole(x,.067,0,5.398,.052,0xa88a70,Mtl,.054,8)
  for(let i=0;i<4;i++)p.pole(x,.067,.356+1.341*i,.059,.069,iron,Mtl)
 }
 const r=rng(530234)
 for(let i=0;i<10;i++){
  const a=r.b(2.3,24.31)
  p.front(a,1.415,.005,.013,2.688,0xaa9071,Mtl)
 }
}
export function salon530(b,r,l){
 const f=at530(b)
 street(f,l)
 clerestory(f,l)
 steppedRoof(f,l)
 west(b,l)
 salonInterior(b,l)
 rearSalon(b,l)
}
