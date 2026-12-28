// Front garden, loading drive and west court at 330 Everett. Public
// sidewalk goes across the driveway on the back edge of the verge.
import {M,cos,sin,pi,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {bench} from './props.js'
import {parkedShuttle} from './eastEverettShuttle.js'
import {parkKip} from './eastHomeKipling.js'
import {surveyAprons} from './surveyAprons.js'
import {border,pave,pair} from './eastHomeParts.js'
import {tuft,bush,pots} from './garden.js'

const h=pi*.5,iron=0x373730,cream=0xf0ead2,copper=0x684331,walk=0xb9afa2,slate=0x827b6d,curb=0xb4aa98
const x=235.689,z=-274.019,Z=-270.533
const footprint=[250.214,-267.408,226.378,-267.408,226.378,-248.554,229.067,-248.554,
 229.067,-243.107,234.228,-243.107,234.228,-235.824,237.952,-235.824,
 237.952,-231.437,216.324,-231.437,216.324,-215.542,250.221,-215.542,
 250.221,-231.437,246.537,-231.437,246.537,-235.824,250.214,-235.824]

export const everettParking=[
 [221.953,-268.675,.017,1,0xf2f0ec,.149],
 [221.901,-263.508,pi-.015,3,0xb2b6b1,.149],
 [222.073,-260.829,-.027,8,0xd3d4ce,.149],
 [221.837,-258.291,pi+.021,4,0x353942,.149],
 [221.946,-254.956,.011,2,0x5d5549,.149]
]
export function install330(d){
 const r=d.b.find(a=>a[0]===59147)
 if(!r)return
 r[4]=footprint.slice()
 r[6]=9.947
 // High returns from parked vehicles were being read as shrubs
 // across the asphalt. The garden beds have individual positions.
 const a=d.shrub
 if(a)for(let i=a.length-3;i>=0;i-=3){
  const X=a[i]/8,V=a[i+1]/8
  if(X>210.099&&X<226.349&&V>-273.799&&V<-251.559||
     X>221.075&&X<235.45&&V>-249.779&&V<-232.047||
     X>224.511&&X<225.977&&V>-252.16&&V<-248.38||
     X>237.55&&X<239.71&&V>-273.8&&V<-272.18)a.splice(i,3)
 }
 if(!d.s||!d.k)return
 surveyAprons(d,[[214.922,-277.341,-.000589,3.609,1.381,.425]],59147)
}
export function grade330(u,v){
 if(v<z||v>-267.23||Math.abs(u-x)>1.394)return null
 return v>=Z?.226:.144+.082*(v-z)/(Z-z)
}
function plaque(p,l){
 const W=.914,H=.885,y=1.303
 for(let s of pair)p.box(.346*s,.729,0,.077,1.247,.105,copper,M.PLANK,31)
 p.box(0,y,0,W,H,.089,0xe1c782,M.PLANK)
 p.box(0,y,.048,W-.054,H-.044,.059,0xeed592,M.PLANK,31)
 for(let s of pair){
  p.b.tri(p.p(-W/2,1.74,.041*s),p.p(W/2,1.74,.041*s),p.p(0,2.017,.041*s),0xe7ce8b,M.PLANK)
  p.beam([0,2.021,0],[W/2*s,1.744,0],.039,.106,copper,M.PLANK)
  p.box(W/2*s,y,0,.025,H,.121,copper,M.PLANK)
 }
 p.front(0,1.127,.082,.753,.062,0x684632)
 if(!l)return
 sign(p,0,1.531,.086,.683,.166,'Lytton',copper,'Serif',454,2)
 sign(p,0,1.358,.086,.649,.13,'Gardens',copper,'Serif',469,2)
 sign(p,0,.996,.086,.633,.093,'330  EVERETT',copper,'Sans',615,2)
 p.disk(0,1.729,.079,.058,.057,0xae7338,M.METAL,12)
 for(let j=-3;j<=3;j++){
  let a=j*.475
  p.beam([.071*sin(a),1.728+.071*cos(a),.077],[.172*sin(a),1.728+.172*cos(a),.078],.014,.011,0xaf7f41,M.METAL)
 }
}
function spikes(f,l,x,z){
 // Burgundy cordyline against the low sill. The central stem is
 // visible between the grass border and the copper crown.
 const R=rng(3309)
 if(!l)return
 f.pole(x,z,.12,1.191,.063,0x6e442f,M.BARK,.045,7)
 const count=l===2?46:19
 for(let j=0;j<count;j++){
  const p=f.sub(x,z,j*2.401),t=j/count,y=1.056+t*.468
  const r=.589-.377*t,h=.031+t*.552
  const c=R.pick([0x814538,0x663234,0x80583a,0x614033])
  const a=p.p(0,y,0),b=p.p(-.043,y+h*.573+.089,r*.542),d=p.p(.042,y+h*.576+.078,r*.54)
  const e=p.p(0,y+h,r)
  f.b.tri(a,d,b,tint(c,.879),M.FABRIC)
  f.b.tri(b,d,e,tint(c,1.135),M.FABRIC)
 }
}
function approach(f,l,g){
 if(g){
  g.rect(f,238.241,-272.871,1.085,.346,.073)
  g.rect(f,239.475,-271.948,4.471,1.815,.075)
  g.rect(f,232.496,-271.658,1.834,1.709,.081)
  g.rect(f,247.191,-271.346,6.237,3.029,.181)
  g.rect(f,249.41,-268.756,1.308,1.713,.077)
  return
 }
 const B=1.379
 const at=(u,v)=>[x+u,grade330(x+u,v),v]
 f.b.quad(at(-B,Z),at(B,Z),at(B,z),at(-B,z),walk,M.CONCRETE)
 for(let s of pair){
  f.beam(at(B*s,Z),at(B*s,z),.039,.089,curb,M.CONCRETE)
  f.beam(at(.632*s,Z),at(.632*s,z),.004,.012,slate,M.CONCRETE)
 }
 for(let v of [z+.09,z+1.677,z+3.218])f.flat(x,grade330(x,v)+.003,v,2*B,.016,slate,M.CONCRETE)
 f.flat(230.321,.129,-272.263,7.23,3.271,0x787e3e,M.GRASS)
 f.flat(247.093,.126,-270.716,7.694,5.815,0x675237,M.SOIL)
 border(f.sub(239.663,-271.928),l,4.981,2.364,.823,0x52633c,0,332)
 border(f.sub(232.331,-271.789),l,1.951,1.884,.798,0x606534,0,333)
 border(f.sub(247.023,-272.038),l,6.167,2.719,1.176,0x46633b,0,334,true)
 border(f.sub(249.364,-268.953),l,1.476,2.311,1.211,0x485c38,0,338)
 plaque(f.sub(238.247,-272.883,pi+.091),l)
 if(!l)return
 spikes(f,l,231.792,-272.045)
 const R=rng(3303)
 for(let j=0;j<42;j++){
  let x=226.568+R()*23.613
  if(x>233.996&&x<239.02)continue
  let z=R.b(-273.742,-272.682)
  tuft(f,x,.148,z,.61,R.b(.31,.62),R.pick([0x6a8849,0x717e58,0x57713d]),R)
 }
 for(let x of [231.984,239.014])pots(f,x,-270.874,R,l,.941,0xe8b485)
}
function hydrant(p,l){
 const c=0xae3420
 p.pole(0,0,.131,.712,.122,c,M.METAL,.124,9)
 for(let y of [.241,.798])p.pole(0,0,y,.079,.146,c,M.METAL,.152,9)
 p.pole(0,0,.867,.118,.149,c,M.METAL,.033,9)
 for(let a of [h,-h,0]){
  let t=p.sub(0,0,a)
  t.pipe([0,.578,0],[0,.578,.173],.092,c,M.METAL,.083,8)
  if(l)t.pipe([0,.578,.156],[0,.578,.196],.075,c,M.METAL,.065,6)
 }
}
function drive(f,l,g){
 parkedShuttle(f,l,g)
 const F=f.sub(219.755,-271.719,pi)
 if(g){
  for(let c of everettParking)parkKip(g,c)
  g.rect(f,221.542,-271.489,4.953,1.983,.066)
  g.rect(f,219.755,-271.719,.5,.511,.022)
  g.rect(f,210.034,-254.417,.174,7.805,.076)
  g.rect(f,211.899,-272.77,.242,.147,.046)
  g.rect(f,217.957,-251.323,13.157,.19,.074)
  return
 }
 const lot=[210.163,-252.132,210.163,-270.102,211.521,-271.525,211.521,-273.94,218.251,-273.94,218.251,-271.149,219.095,-270.368,224.893,-270.368,224.893,-251.736,210.924,-251.736]
 f.b.poly([lot],.149,0xa4a095,M.CONCRETE)
 pave(f.sub(214.923,-275.958),7.105,2.053,.153,walk,M.CONCRETE,1)
 for(let x of [211.625,218.141])f.flat(x,.155,-272.571,.059,2.809,slate,M.CONCRETE)
 // Long seams in the drive cross the joints at the parking spaces.
 if(l){
  for(let x of [212.804,216.957,219.272])f.flat(x,.153,-260.876,.021,18.258,0x756e66,M.CONCRETE)
  for(let z of [-270.224,-264.863,-259.511,-254.497])f.flat(217.565,.154,z,14.532,.019,0x766f65,M.CONCRETE)
 }
 for(let z of [-270.145,-267.32,-264.826,-262.111,-259.594,-256.901,-253.621]){
  f.flat(222.04,.156,z,5.352,.081,cream,M.WHITELINE)
  if(z!==-267.32)f.box(224.169,.203,z+1.201,.186,.128,1.68,curb,M.CONCRETE)
 }
 f.box(210.353,.241,-261.819,.223,.203,22.567,curb,M.CONCRETE,31)
 f.box(214.795,.23,-251.766,9.284,.218,.214,curb,M.CONCRETE)
 f.box(224.916,.216,-268.824,.152,.175,2.317,curb,M.CONCRETE,31)
 f.box(224.916,.216,-258.17,.152,.175,12.811,curb,M.CONCRETE,31)
 pave(f.sub(225.643,-273.997),1.241,25.768,.162,0xb5a899,M.AGGREGATE,11)
 border(f.sub(221.361,-270.965),l,4.611,1.13,.914,0x456238,0,122,true)
 border(f.sub(223.885,-272.579),l,1.337,1.935,.865,0x65823e,0,124,true)
 hydrant(F,l)
 // The west property already has a timber fence. A short iron
 // return closes the gap past its end along the loading bay.
 const fence=f.sub(210.038,-254.417,h)
 for(let j=0;j<=3;j++){
  const x=(j-1.5)*2.569
  fence.box(x,1.077,0,.104,1.826,.104,iron,M.METAL,31)
  if(l)fence.box(x,1.979,0,.159,.056,.161,iron,M.METAL)
 }
 for(let y of [.387,1.764])fence.box(0,y,.013,7.768,.053,.068,iron,M.METAL)
 if(l)for(let j=1;j<54;j++)if(j%18)fence.box((j-27)*2.569/18,1.091,0,.027,1.658,.032,iron,M.METAL,15)
 const p=f.sub(211.894,-272.776,pi+.319)
 p.pole(0,0,.091,1.951,.031,iron,M.METAL,.026,7)
 p.box(0,1.791,.036,.326,.579,.066,cream,M.METAL)
 if(l){
  const c=0x9c3926
  p.front(0,1.972,.072,.287,.135,c)
  sign(p,0,1.972,.079,.264,.071,'PRIVATE',cream,'Narrow',669,1.1)
  sign(p,0,1.84,.079,.27,.068,'PARKING',c,'Narrow',627,1.1)
  for(let i=0;i<5;i++)p.front(0,1.73-.038*i,.076,.261-i*.017,.013,slate)
 }
}

function court(f,l,g){
 // The low garden behind the parking bay has a paved center and
 // two rows of small isolated beds in the elevation returns.
 const boxes=[[222.672,-246.914],[227.149,-246.914],[222.692,-242.068],[227.147,-242.068],[222.72,-237.175],[227.188,-237.175]]
 const seats=[[221.428,-246.911,h],[228.301,-242.065,-h],[222.763,-235.841,0]]
 if(g){
  for(let [x,z]of boxes)g.rect(f,x,z,1.572,1.731,.107)
  for(let [x,z,a]of seats)g.rect(f.sub(x,z,a),0,0,1.68,.592,.06)
  g.rect(f,231.776,-233.091,4.821,.797,.121)
  return
 }
 f.flat(225.864,.142,-240.179,17.334,17.534,0xb4a187,M.AGGREGATE)
 f.flat(227.161,.146,-244.633,3.673,9.912,0xb8ae9c,M.STONE)
 f.flat(220.305,.123,-249.701,8.151,3.041,0x624634,M.SOIL)
 border(f.sub(221.43,-251.076),l,6.779,.67,1.648,0x4b5e32,0,328,true)
 border(f.sub(231.776,-233.091),l,4.93,.931,.822,0x5d6c31,0xffdece,333)
 // Flush tree wells in the aggregate and brick do not intrude into
 // the wheelchair clearance along the west edge of the path.
 for(let [x,z,s]of [[219.5,-244.5,1.456],[225.75,-235.75,.973]]){
  f.flat(x,.151,z,s,s,0x735744,M.BRICK)
  f.flat(x,.155,z,s-.195,s-.195,0x493629,M.SOIL)
  if(l===2)for(let j=0;j<=12;j++){
   const r=s*(.249+.13*Math.sin(j*72))
   const a=j*2.4,q=f.sub(x+r*Math.cos(a),z+r*Math.sin(a),a*.617,.157)
   const c=j%2?0xb4682e:0xd19832,A=q.p(0,.004,-.047),B=q.p(0,.012,.057)
   f.b.tri(A,B,q.p(.032,.001,.013),c,M.MATTE)
   f.b.tri(B,A,q.p(-.031,.001,.013),tint(c,.867),M.MATTE)
  }
 }
 const R=rng(3329)
 for(let [x,z]of boxes){
  const p=f.sub(x,z)
  p.box(0,.331,0,1.63,.396,1.833,0xad9372,M.BRICK,31)
  p.box(0,.518,0,1.671,.078,1.874,curb,M.CONCRETE,31)
  p.flat(0,.562,0,1.426,1.647,0x583f28,M.SOIL)
  if(l){
   for(let i of pair)for(let j of pair)bush(p,.312*i,.547,.393*j,.392,R.b(.428,.713),0x5c7943,R,l,R.pick([0x9360ac,0xc94b61,0xffdaa4]))
  }
 }
 for(let [x,z,a]of seats)bench(f.sub(x,z,a,.146),1.643,l,0x917355)
 for(let [x,z]of [[221.57,-232.714],[224.43,-232.673],[232.849,-237.119],[233.236,-241.109]])if(l)pots(f,x,z,R,l,1.282,0xdf8657)
 // The narrow planting at the lot is set behind the south windows.
 border(f.sub(235.61,-214.495),l,31.37,.937,.976,0x596336,0xefd2b9,347)
 border(f.sub(251.183,-250.811,h),l,28.673,1.134,.976,0x446436,0,348)
}
export function everettYards(f,l,g){
 approach(f,l,g)
 drive(f,l,g)
 court(f,l,g)
}
