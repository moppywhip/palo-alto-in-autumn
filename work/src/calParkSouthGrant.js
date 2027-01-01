// 2625 Park. The upper rim above the north offices is a half metre
// higher than the long, dark fascia toward the parking entrance.
import {M,pi,rng,tint} from './palette.js'
import {inside} from './mesh.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
import {site,extent,local,west,east,plant,solid,glass,floor} from './calParkFrame.js'
import {white,lead,ink} from './calParkSpans.js'
import {carWalls,parked} from './calParkSouthGarage.js'
import {southSteps} from './calParkSouthSteps.js'
import {posts,grantExtras} from './calParkSouthPosts.js'

const paving=.144,brick=0xa16a52,steel=0x353534,blue=0x305f98
const apron=[253.553,244.83,253.521,251.11,253.597,251.282,253.595,255.86,
 269.55,255.86,269.55,238.445,255.304,238.445,255.304,244.752,253.764,244.752]
const cars=[
 [262.448,241.881,-pi/2-.011,10,0xe2deda,paving],
 [254.964,253.412,pi/2-.029,11,0x48525d,paving],
 [257.502,253.22,pi/2+.017,5,0xa04939,paving],
 [262.657,253.184,pi/2-.012,6,0xd5d1c4,paving],
 [268.037,253.334,-pi/2+.031,11,0x5b636d,paving]
]
const ground={
 extent:extent(253.411,235.72,269.62,255.94),
 grade(x,z){
  const [u,v]=local(x,z)
  if(u<=254.441&&u>=253.525&&v>=235.734&&v<=237.884)return paving
  return inside(u,v,apron)?paving:null
 },
 extra(w,insert){
  parked(w,cars)
  grantExtras(w,insert)
 }
}

function cedar(q,l,g,n,width,y){
 if(g){g.rect(q,0,0,width,.154,.053);return}
 // Horizontal cedar laths within a dark steel frame, with a seam
 // every second post. At distance the same rails surround a solid core.
 q.box(0,y+.046,0,width,.098,.162,ink,M.METAL)
 q.box(0,n===8?.251:.233,0,width-.028,.083,.144,steel,M.METAL,31)
 for(let j=0;j<=n;j++){
  const x=width*(j/n-.5)
  q.box(x,(y+.107)/2,0,.104,y-.047,.149,j%2?0x75432c:steel,M.METAL,31)
 }
 if(!l){q.box(0,(y+.286)/2,0,width-.092,y-.29,.085,0xa86948,M.PLANK,15);return}
 const r=rng(n*503),count=15,d=(y-.292)/count
 for(let j=0;j<count;j++){
  const c=tint(0xa76a45,r.b(.842,1.082))
  q.box(0,.293+(j+.5)*d,0,width-.089,d-.022,.062,c,M.PLANK)
 }
}

function loading(q,l){
 const stripe=0xe3dfca
 q.flat(0,.151,0,1.383,1.383,blue,M.WHITELINE)
 const arc=[]
 for(const r of [.322,.231])for(let k=0;k<=17;k++){
  const a=(r>.3?k:17-k)*.294+.288
  arc.push(-.142+r*Math.cos(a),.152+r*Math.sin(a))
 }
 floor(q,arc,.155,stripe,M.WHITELINE)
 q.pole(-.11,-.417,.152,.004,.109,stripe,M.WHITELINE,.109,12)
 floor(q,[-.191,-.269,-.078,.031,.196,.031,.323,.354,.46,.289,.414,.197,
  .365,.218,.263,-.067,.004,-.067,-.027,-.129,.186,-.129,.184,-.213,
  -.061,-.213,-.085,-.272],.158,stripe,M.WHITELINE)
 // Stencil the adjacent aisle with clipped single diagonal strokes.
 for(let x of [1.695,3.635])q.flat(x,.149,0,.087,5.084,stripe,M.WHITELINE)
 for(let z of [-2.53,2.53])q.flat(2.664,.152,z,1.876,.074,stripe,M.WHITELINE)
 if(!l)return
 for(let i=-5;i<=5;i++){
  const x=i*.592,a=Math.max(-.93,-2.506-x),b=Math.min(.93,2.506-x)
  const p=(u,z)=>q.p(2.664+u,.155,x+u+z)
  q.b.quad(p(a,.046),p(b,.046),p(b,-.046),p(a,-.046),stripe,M.WHITELINE)
 }
}

function parking(f,l,g){
 cedar(f.sub(269.661,247.463,west),l,g,8,17.876,1.911)
 cedar(f.sub(261.729,256.391,pi),l,g,7,15.82,1.787)
 solid(f,g,253.968,256.67,255.146,258.178,1.254,0x476454,M.METAL)
 if(g){
  carWalls(f,g,cars)
  return
 }
 floor(f,apron,paving,0x766d63,M.ROAD)
 const cement=0xb5ae9f,line=0xc8bfa9
 for(let [u,v,n,s]of [[260.955,239.252,3,1],[253.632,255.671,6,-1]]){
  const d=(269.303-u)/n
  for(let j=0;j<=n;j++){
   const x=u+j*d
   f.flat(x,.151,v+2.57*s,.076,5.078,line,M.WHITELINE)
   if(j<n){
    f.box(x+d/2,.221,v+s*.364,1.583,.156,.208,cement,M.CONCRETE,31)
    if(l)for(let m of [-1,1])f.pole(x+d/2+m*.536,v+s*.365,.296,.012,.026,lead,M.METAL,.026,6)
   }
  }
 }
 // Leave the first bay and adjacent hatched aisle beside the office clear.
 loading(f.sub(257.199,241.899))
 f.box(257.198,.22,239.637,1.738,.153,.171,cement,M.CONCRETE,31)
 for(const x of [255.583,258.776])f.flat(x,.149,241.818,.109,5.156,blue,M.WHITELINE)
 const tag=f.sub(257.183,238.459)
 tag.box(0,1.724,.048,.412,.602,.071,white,M.METAL)
 tag.front(0,1.797,.092,.369,.388,blue,M.METAL)
 tag.disk(-.059,1.924,.094,.033,.033,white,M.METAL,9)
 tag.disk(-.044,1.736,.094,.102,.102,white,M.METAL,13)
 tag.disk(-.044,1.736,.097,.079,.079,blue,M.METAL,13)
 tag.front(-.036,1.812,.102,.038,.136,white,M.METAL)
 tag.front(.029,1.768,.104,.119,.029,white,M.METAL)
 tag.front(.096,1.733,.106,.03,.101,white,M.METAL)
 if(l){
  sign(tag,0,1.506,.093,.327,.073,'PARKING',blue,'Sans',700)
  const box=f.sub(253.961,257.424,west)
  box.box(0,1.242,-.594,1.573,.073,1.239,0x516a57,M.METAL)
  box.front(0,.677,.004,.017,1.017,ink,M.METAL)
  box.front(.472,.997,.008,.281,.141,white,M.METAL)
  box.front(.471,1.026,.012,.251,.033,0xb14a37,M.METAL)
  for(let j=0;j<4;j++)box.box(-.479,.344+j*.057,.018,.324,.034,.047,steel,M.METAL)
  // A narrow grate and asphalt patch after the concrete apron.
  const q=f.sub(254.092,247.991)
  q.flat(0,.148,0,.617,4.26,0x675e53,M.ROAD)
  q.flat(0,.153,0,.256,1.407,ink,M.IRON)
  for(let j=-9;j<=9;j++)q.flat(0,.158,j*.07,.213,.017,0x706760,M.METAL)
 }
}

function fascia(q,w,a,h){
 q.front(0,(a+h)/2,.008,w,h-a,steel,M.FLUTED_METAL,[0,0,w/.076,1])
 q.box(0,h+.013,.001,w+.024,.051,.09,0x484643,M.METAL)
 q.box(0,a+.024,.01,w-.038,.06,.078,0x3e3b37,M.METAL)
}
function roof(f,l){
 // Both changes in the parapet and the grouped equipment follow
 // separate roof returns. Keep the west reveal under the overhang.
 for(const [i,start,end,y,h,t]of [[0,210.676,220.93,3.133,4.401,4.231],
                                 [1,220.939,238.633,2.944,3.993,3.647]]){
  const z=(start+end)/2,d=end-start
  f.box(261.834,y+.044,z,15.946,.103,d,0x62483b,M.PLANK)
  f.box(261.85,(t+y)/2,z,15.872,t-y,d-.033,0xbcb3a3,M.GRAVEL,31)
  for(const x of [253.931,269.724])
   f.box(x,(h+t)/2,z,.155,h-t,d-.047,0x514e4a,M.METAL,31)
  for(const Z of [start+.082,end-.082])
   f.box(261.833,(h+t)/2-.006,Z,15.638,h-t+.004,.141,0x514e4a,M.METAL,31)
  f.flat(261.841,t+.008,z,15.578,d-.337,0xc0b8a8,M.ROOF)
  fascia(f.sub(253.843,z,west),d,y,h)
  fascia(f.sub(269.813,z,east),d-.016,y+.022,h-.013)
  fascia(f.sub(261.83,i?end:start,i?0:pi),15.913,y+.018,h-.011)
 }
 f.front(261.839,4.19,220.932,15.896,.418,steel,M.FLUTED_METAL,[0,0,197,1])
 for(const [u,v,k]of [[259.932,215.641,1],[261.017,226.97,0]]){
  f.box(u,k?4.364:3.781,v,4.313,.261,k?6.096:4.01,0x8c887f,M.METAL,31)
  if(k){
   for(let i=-1;i<=1;i++)plant(f,l,u+.113,v+i*1.78,4.489,2.29,1.362,.681)
  }else plant(f,l,u-.384,v+.061,3.906,1.959,2.376,.739)
 }
}

function hedges(f,l,g){
 const r=rng(2625)
 if(g){
  g.rect(f,254.088,223.474,.487,24.411,.034)
  return
 }
 f.flat(254.027,.147,223.493,.789,24.435,0x76523e,M.SOIL)
 f.flat(261.977,.133,210.491,14.797,.688,0x75533c,M.SOIL)
 for(let j=0;j<46;j++){
  const h=1.033+.76*Math.sin(j*.289)**2+r.b(-.166,.177)
  bush(f,254.013,.128,211.501+.524*j,r.b(.364,.484),h,
   r.pick([0x64733b,0x59673a,0x758153,0x686e3a]),r,1)
 }
 // Tree strips flank the concrete drive. Keep the low grasses out of
 // the travel lane to the east of the street trees.
 for(const [x,v,z]of [[251.799,237.748,244.437],[251.738,251.476,259.862]]){
  const w=z-v,a=(z+v)/2
  f.flat(x,.144,a,.854,w,0x72503c,M.SOIL)
  f.box(x+.462,.149,a,.082,.067,w+.061,0xb6ad99,M.CONCRETE,31)
  for(let end of [v,z])f.box(x,.148,end,.834,.074,.102,0xb9af9f,M.CONCRETE,31)
  if(l)for(let i=0;i<8;i++){
   const p=rng(167*v+i)
   tuft(f,x+p.b(-.17,.154),.145,v+w*(i+.5)/8,.596,p.b(.395,.599),p.pick([0x8c8b41,0x898246,0x939250]),p)
  }
 }
}

function entry(q,l){
 q.box(0,1.343,.056,1.267,2.431,.101,steel,M.METAL,29)
 q.front(0,1.33,.112,1.132,2.224,0x494f4a,M.GLASS)
 q.front(0,2.209,.121,1.145,.441,0x2e302f,M.GLASS)
 q.box(0,.206,.121,1.14,.114,.059,0x454443,M.METAL)
 q.box(0,1.971,.127,1.141,.067,.044,ink,M.METAL)
 sign(q,0,2.193,.137,.655,.215,'2625',0xfffaed,'Sans',660,8)
 if(!l)return
 q.front(.023,1.426,.119,.175,.119,0xd2cdc0,M.METAL)
 q.front(.361,1.454,.12,.155,.107,0xc8c5b8,M.METAL)
 q.box(-.461,1.071,.214,.03,.454,.039,0xa99e8a,M.CHROME)
 for(let s of [-1,1])q.box(-.462,1.071+s*.196,.176,.036,.037,.117,lead,M.METAL)
 q.box(-.886,1.288,.054,.123,.197,.081,ink,M.METAL)
 q.front(-.886,1.345,.099,.066,.027,0x82a575,M.GLOW)
}

function corner(f,l,g){
 parking(f,l,g)
 posts(f,l,g)
 hedges(f,l,g)
 solid(f,g,254.351,210.884,269.641,238.428,3.384,brick,M.BRICK)
 solid(f,g,257.417,210.305,258.718,210.896,1.077,0x546350,M.METAL)
 if(g)return
 roof(f,l)
 const grant=f.sub(262,210.878,pi),park=f.sub(254.344,224.347,west)
 for(const [x,w,h]of [[-5.341,1.429,.69],[-1.907,1.864,1.279],[1.936,1.971,.682],[5.239,1.499,.716]]){
  glass(grant,l,x,2.504-h/2,0,w,h,3,steel,0x717d76,M.GLASS,.044,h>1?1.912:null)
 }
 for(let v of [212.969,217.084,221.42,225.217,229.21,233.628]){
  const q=park.sub(v-224.347,0)
  glass(q,l,0,1.739,0,2.184,1.531,2,steel,0x697568,M.GLASS,.057,2.036)
  if(l)q.box(0,.904,.064,2.337,.072,.154,0x905a4a,M.BRICK,29)
 }
 entry(park.sub(236.734-224.347,0),l)
 f.flat(253.983,paving,236.809,.916,2.15,0xb9ac97,M.CONCRETE)
 for(let [u,w]of [[255.177,.915],[262.131,1.064],[265.418,1.312],[267.863,1.218]]){
  glass(f,l,u,2.036,238.441,w,.622,2,ink,0x686c68,M.GLASS,.043)
 }
 const back=f.sub(269.651,224.735,east)
 for(let z of [-10.315,-5.511,.023,6.15,11.212])glass(back,l,z,1.878,0,1.45,1.174,2,steel,0x6f766c,M.WINDOW)
 if(!l)return
 for(let v of [211.326,220.589,235.464]){
  const h=v<220.62?3.118:2.94
  f.box(254.284,h*.5,v,.141,h,.094,0x48372f,M.METAL)
  f.box(254.147,h-.104,v,.414,.155,.114,0x4b372c,M.METAL)
 }
 const t=grant.sub(3.931,.581)
 t.box(0,1.066,-.286,1.357,.058,.624,0x686e5d,M.METAL)
 for(let j of [-1,1]){
  t.front(j*.32,.586,.011,.603,.792,0x4d5b49,M.METAL)
  t.front(j*.32,.849,.016,.169,.102,white,M.METAL)
  t.front(j*.32,.872,.02,.154,.026,0x943a34,M.METAL)
 }
 park.disk(-4.164,2.658,.061,.083,.083,0xb84732,M.METAL,9)
 for(let x of [-10.28,-2.286,5.004,12.463]){
  park.box(x,2.928,.308,.143,.049,.183,0xe7d3a9,M.GLOW)
 }
}

export const grantSites=[site(65567,5.271,corner,ground),...southSteps]
