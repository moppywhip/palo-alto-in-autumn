// Bryant, from the creek to Hawthorne. Eave breaks, cross gables and
// dormers are fitted to local survey returns in geo/bryantNorth.py.
import {bryantCourt,courtWalks} from './bryantCourt.js'
import {bryantRoofs} from '../geo/bryantRoofs.js'
import {Frame,edge} from './mesh.js'
import {M,pi,rng,tint,min,abs,round} from './palette.js'
import {roof,roofProfile,wall,clearance} from './roof.js'
import {frontGarden} from './frontgarden.js'
import {finishes,entry} from './houseform.js'
import {sash,spindles,lathe,stairs} from './carpentry.js'
import {course,sconce,transomDoor,downspout} from './woodwork.js'
import {clipped} from './lincolnDetails.js'
import {bush,fence,pots,tuft} from './garden.js'

const white=0xeee9d9,sage=0x9da791
const brown=0x563a2c,moss=0x585d4d,slate=0x48474a,bark=0x3f332b
const glass=0x93968c,smoke=0x5d6159
export const bryantNorth={...bryantCourt,57476:revival,57674:craftsman,57518:bungalow,57520:yellowHouse}
const walks={
 ...courtWalks,
 // door u, width, distance to foot of steps, footprint base
 57476:[-1.863,1.827,1.232,.869],
 57674:[2.705,1.711,.547,.559],
 57518:[-1.836,1.369,.79,.782],
 57520:[-.667,1.621,1.966,1.283]
}
export function bryantFronts(city){
 if(city.bryantNorth)return
 city.bryantNorth=true
 // The older synthetic garden layer put a large tree in the small
 // forecourt at 203. Keep the London plane in the street planting.
 if(city.t){
  city.t=city.t.filter(p=>p[6]!==0||p[0]!==182.5||p[1]!==-401.5)
  // Shift the inferred garden tree out of the tiled entry canopy.
  for(let p of city.t)if(p[6]===3&&p[0]===190.75&&p[1]===-409.25){p[0]=191.683;p[1]=-411.12}
 }
 for(let row of city.b){
  const id=row[0],spec=walks[id]
  if(!spec)continue
  const [x,width,reach,base]=spec,lot=row[11]
  lot[3]=[width,[x,.06,x,lot[2][0]+.338]]
  lot[6]=[reach,base]
  if(id===57508)lot[3][1]=[x,.141,x,2.516,-3.535,3.715,-3.253,6.939]
  if(id===57512)lot[2][3]=null
  // Keep back lot lines and the lane. Model the street fences, plants
  // and gate openings with their corresponding front walks below.
  for(let pair of lot[4])if(pair[0]<5||pair[0]>6)pair[0]=0
  lot[5]=[]
 }
}

function front(b,row,l,nav,body,trim,shingles,material=M.CLAP){
 const [id]=row,[angle,outline,survey]=bryantRoofs[id]
 const [dx,width,run,base]=walks[id]
 const o=finishes(row),a=entry(b,row,o),f=a.f
 o.trim=trim
 frontGarden(a,o,l,nav)
 if(nav){
  nav.rect(f,dx,run*.5,width+.11,run,.047)
  return f
 }
 const model={0:0,1:0,9:[angle],10:survey}
 roof(b,model,l,{color:body,side:material,trim,shingles,finish:M.ROOF})
 for(let i=0;i<outline.length/2;i++){
  const e=edge(outline,i),q=f.sub(e.cx,e.cz,e.a),prof=roofProfile(model,i,e.w)
  const cut=i===0&&id!==57476
  if(cut){
   // Side jambs and recessed glazing below the gable are in each plan.
   const ceiling=id===57674?2.741:id===57520?3.685:3.076
   wall(q,prof,ceiling,body,material,null)
   q.box(0,ceiling+.028,.027,e.w+.065,.156,.143,trim,M.PLANK)
   continue
  }
  wall(q,prof,base,body,material,0x97846a)
  const w=e.w
  if(!l)continue
  q.box(0,base-.03,.032,w+.032,.123,.121,tint(body,.926),M.PLANK)
  if(material===M.CLAP)for(let s of [-1,1])q.box(s*(w*.5-.048),(base+prof[s<0?0:prof.length-1][1])*.5-.081,.036,.119,prof[s<0?0:prof.length-1][1]-base-.116,.107,trim,M.PLANK)
  if(i===0||id===57476&&i<=3||w<1.58)continue
  const count=Math.max(1,round(w/3.182))
  for(let j=0;j<count;j++){
   let x=w*((j+.5)/count-.5)
   if(j===0&&i===1&&id===57674)x+=.664
   const W=min(w/count-.494,j%3===0?1.51:1.055)
   const top=clearance(prof,x,W+.21)
   for(let h of [base+1.477,base+4.273]){
    if(h+.917>top)continue
    sash(q,x,h,.025,W,1.286,W>1.35?2:1,trim,l,1,glass)
   }
  }
  if(w>6.51)downspout(q,w*.5-.215,.051,prof.at(-1)[1]-.193,trim,l,.312)
 }
 return f
}

function plinth(q,left,right,z,top,bottom,body,trim,l,m=M.CLAP){
 const w=right-left,x=(left+right)*.5
 q.front(x,(bottom+top)*.5,z,w,top-bottom,body,m)
 q.front(x,bottom*.5,z,w,bottom,0x967d63,M.STONE)
 q.box(x,bottom-.041,z+.044,w+.04,.116,.121,tint(body,.913),M.PLANK)
 if(!l)return
 for(let u of [left+.052,right-.052])q.box(u,(top+bottom)*.5,z+.024,.119,top-bottom,.104,trim,M.PLANK)
 if(m===M.CLAP)course(q,x,z,w-.212,bottom+.017,top-.066,body,l,.141)
}
function gardenFence(f,left,right,z,h,l,nav){
 const q=f.sub((left+right)*.5,z)
 if(nav){nav.rect(q,0,0,right-left,.125);return}
 fence(q,right-left,0,white,rng(119),l,h)
}
function porchBoard(q,x,z,w,d,y,finish,trim,l){
 q.box(x,y*.5,z,w,y,d,tint(finish,.722),M.PLANK,31)
 q.box(x,y-.041,z,w+.093,.107,d+.101,finish,M.PLANK)
 q.box(x,y-.126,z+d*.5,w+.039,.147,.073,trim,M.PLANK,29)
 if(l===2){
  const n=round(w/.123)
  for(let i=1;i<n;i++)q.flat(x+w*(i/n-.5),y+.017,z,.006,d,tint(finish,.693),M.PLANK)
 }
}

function revival(b,row,l,nav){
 const f=front(b,row,l,nav,sage,white,0x696054)
 const base=.869,x=-1.863
 for(let [u,v]of [[-5.03,-3.051],[-.687,6.677]])gardenFence(f,u,v,6.729,.915,l,nav)
 clipped(f,l,nav,[[-4.95,5.541,-3.19,5.541,1.063,1.287],[-.525,5.818,4.385,5.818,.598,.57],[3.966,.483,4.213,2.642,1.128,.793]])
 if(nav)return
 const p=f.sub(0,-2.071)
 // A square opening over the stairs. On the right the upper room
 // steps forward relative to the narrow group of windows at the left.
 sash(p,1.334,5.058,.017,2.326,1.753,2,white,l,1,glass)
 sash(p,-2.286,5.054,-.633,1.255,1.728,1,white,l,1,glass)
 sash(p,1.164,2.148,.019,2.659,1.571,3,white,l,1,glass)
 sash(f.sub(3.69,-3.751,-pi*.5),0,5.008,.012,1.066,1.762,1,white,l,1,glass)
 transomDoor(f.sub(x,0),-2.712,base,brown,white,l,2)
 sash(f,-2.99,2.166,-2.698,.721,1.497,1,white,l,1,glass)
 porchBoard(f,0,-1.364,7.578,2.962,base,0x998575,white,l)
 // The hipped porch roof disappears into the projecting wall of the bay.
 const p0=f.p(-4.066,3.319,.392),p1=f.p(4.022,3.319,.392)
 const a=f.p(-2.548,4.019,-1.156),d=f.p(2.531,4.019,-1.156)
 const A=f.p(-2.548,4.019,-2.834),D=f.p(2.531,4.019,-2.834)
 f.b.quad(p0,p1,d,a,0x695e55,M.ROOF)
 f.b.quad(a,d,D,A,0x624e45,M.ROOF)
 f.b.quad(p0,a,A,f.p(-4.066,3.319,-2.834),0x756954,M.ROOF)
 f.b.quad(d,p1,f.p(4.022,3.319,-2.834),D,0x756954,M.ROOF)
 f.box(0,3.171,-1.267,7.914,.154,3.139,white,M.PLANK)
 for(let y of [3.113,3.209,3.302])f.box(-.024,y,.286,8.082,.087,.211,y===3.209?sage:white,M.PLANK)
 stairs(f.sub(x,.096),1.886,base,l,white,true,.284,0x8e8577)
 for(let u of [-3.548,-.713,3.555]){
  lathe(f,u,.013,base,2.242,.121,white,l)
  f.box(u,2.954,.019,.362,.107,.345,white,M.PLANK)
 }
 if(!l)return
 spindles(f,1.372,.015,base,4.145,.791,white,l,false)
 spindles(f,-3.194,.015,base,.581,.79,white,l)
 for(let s of [-1,1])spindles(f.sub(s*3.568,-1.015,-pi*.5),0,0,base,1.914,.79,white,l,false)
 for(let i=0;i<28;i++)f.box((i-13.5)*.274,3.049,.283,.089,.092,.174,white,M.PLANK)
 for(let u of [-1.998,1.121])for(let y of [3.874,6.173])f.box(u,y,u<0?-2.674:-2.045,u<0?3.248:4.98,.149,.171,white,M.PLANK)
 downspout(f,3.777,.193,3.213,white,l)
 sconce(f,-1.192,2.625,-2.105,l)
 let r=rng(119)
 for(let u of [-3.191,-.409])pots(f,u,-.384,r,l,.811,0xbf4354,base+.018)
 for(let i=0;i<6;i++)bush(f,1.419+i*.442,.126,1.019,r.b(.318,.594),r.b(.473,.865),0x476135,r,l)
}


function craftsman(b,row,l,nav){
 const dark=0x57402e,body=0x937e69,fascia=0x483626,door=0xad5028
 const f=front(b,row,l,nav,body,fascia,0x4e4946,M.SHAKE)
 if(nav){nav.post(f,-4.742,.084,.125);return}
 const q=f.sub(0,-.87),y=.559
 // A very low horizontal porch with one wide opening. The dining
 // room projects out on the right between the timber door and the lot.
 plinth(q,-5.656,3.71,-1.694,2.787,y,body,dark,l,M.SHAKE)
 plinth(q,3.71,5.641,0,2.772,y,body,dark,l,M.SHAKE)
 plinth(q.sub(3.708,0,pi*.5),-1.697,0,0,2.765,y,body,dark,l,M.SHAKE)
 sash(q,4.638,1.829,.042,1.339,1.254,1,fascia,l,1,0x837c72)
 sash(q,-1.316,1.864,-1.662,5.938,1.463,4,dark,l,0,0x757b75)
 q.box(-1.316,2.38,-1.632,6.033,.041,.192,dark,M.PLANK)
 transomDoor(q.sub(2.705,0),-1.707,y,door,dark,l,3)
 for(let s of [-1,1])sash(q,2.705+s*.791,1.858,-1.683,.262,1.446,1,dark,l,-1)
 porchBoard(q,-.991,-.741,9.273,1.992,y,0x8e6a53,dark,l)
 stairs(q.sub(2.705,.205),1.889,y,l,fascia,false,.307,0x705746)
 q.box(-.322,2.763,-.707,11.368,.124,2.155,0x78634c,M.PLANK)
 q.box(.005,2.772,.218,11.961,.275,.369,dark,M.PLANK)
 // Split timber columns, raised on brick pedestals, and the deep
 // flower box across the left bay alongside the steps.
 q.box(-1.721,.484,.172,7.462,.758,.467,0x78503d,M.BRICK)
 q.box(-1.729,.874,.157,7.515,.104,.532,0x5d473b,M.PLANK)
 for(let x of [-5.268,1.772,3.649]){
  q.box(x,.663,.155,.561,.981,.529,0x7f5943,M.BRICK)
  q.box(x,1.109,.155,.64,.141,.614,0x735d4b,M.STONE)
  for(let s of [-1,1])q.box(x+s*.116,1.907,.179,.174,1.647,.209,fascia,M.PLANK)
  q.box(x,2.558,.172,.738,.148,.369,dark,M.PLANK)
 }
 // Raised central shed. The bottom of each frame clears the roof
 // sloping down to the veranda.
 const upper=f.sub(-.1,-3.209)
 sash(upper,0,5.238,.014,4.556,1.243,4,dark,l,1,0x8f8a7e)
 upper.box(0,6.11,.037,6.818,.182,.181,dark,M.PLANK)
 for(let s of [-1,1]){
  upper.beam([0,7.45,.077],[s*3.681,5.849,.077],.19,.293,fascia,M.PLANK)
  upper.box(3.226*s,5.373,.016,.197,1.499,.161,dark,M.PLANK)
 }
 upper.box(0,6.632,.051,.893,.434,.095,fascia,M.PLANK)
 for(let k=-2;k<=2;k++)upper.box(0,6.638+k*.067,.107,.812,.029,.091,tint(body,.82),M.PLANK)
 if(l){
  const r=rng(177)
  for(let i=-4;i<5;i++){
   let x=i*.724
   q.box(x-1.834,.936,.205,.611,.119,.358,0x48362c,M.SOIL)
   bush(q,x-1.838,.983,.211,.343,r.b(.137,.252),r.pick([0x415128,0x324429,0x516337]),r,l)
  }
  for(let j=0;j<19;j++)q.box((j-9)*.597,2.831,.314,.112,.129,.508,tint(fascia,.798),M.PLANK)
  q.box(-2.429,.388,.633,5.782,.41,.409,0x715141,M.BRICK)
  q.box(-2.436,.583,.629,5.886,.087,.447,0x967c61,M.STONE)
  downspout(q,-5.629,.241,2.914,dark,l)
  sconce(q,3.531,2.051,-1.144,l)
  pots(q,3.939,.653,r,l,.772,0xe7982c)
  q.box(-4.741,1.111,.896,.096,.387,.096,0x393738,M.METAL)
  q.box(-4.741,.644,.893,.062,1.043,.062,0x423d38,M.METAL)
 }
}

function bungalow(b,row,l,nav){
 const body=0x5c6858,trim=0xe1e2d2
 const f=front(b,row,l,nav,body,trim,slate,M.SHAKE)
 clipped(f,l,nav,[[-5.362,4.374,-2.712,4.374,1.33,1.072],[-.893,4.374,5.445,4.374,1.382,1.143],[-5.114,3.959,-5.114,.063,1.281,.875],[5.214,.267,5.214,3.889,1.463,.89]])
 if(nav)return
 const q=f.sub(0,-.325),y=.782
 plinth(q,-4.613,4.538,-1.539,3.114,y,body,trim,l,M.SHAKE)
 sash(q,1.572,2.013,-1.507,3.394,1.543,3,trim,l,1,glass)
 sash(q,-3.486,2.071,-1.521,1.214,1.529,1,trim,l,1,glass)
 transomDoor(q.sub(-1.836,0),-1.547,y,bark,trim,l,3)
 porchBoard(q,0,-.739,9.168,1.819,y,0x766549,body,l)
 stairs(q.sub(-1.836,.174),1.421,y,l,trim,false,.277,0x968475)
 q.box(0,3.056,-.636,9.142,.132,1.833,tint(body,.899),M.PLANK)
 q.box(-.058,3.073,.158,9.227,.25,.218,body,M.PLANK)
 for(let x of [-4.35,-.906,4.29]){
  q.box(x,1.016,.079,.616,.858,.656,body,M.SHAKE)
  q.box(x,1.402,.079,.677,.09,.691,tint(trim,.83),M.PLANK)
  q.box(x,2.207,.067,.319,1.59,.338,trim,M.PLANK)
  q.box(x,2.882,.076,.443,.188,.461,body,M.PLANK)
 }
 for(let [left,right]of [[-4.355,-2.761],[-.923,4.337]]){
  const w=right-left,x=(left+right)*.5
  q.box(x,1.011,.112,w,.711,.254,body,M.SHAKE)
  q.box(x,1.364,.139,w,.084,.314,trim,M.PLANK)
 }
 // Broad rake boards and a small latticed attic vent.
 for(let s of [-1,1]){
  q.beam([.185,4.845,.298],[.185+s*4.998,3.073,.298],.23,.273,trim,M.PLANK)
  q.box(.174+3.567*s,3.473,.226,.157,.211,.727,smoke,M.PLANK)
 }
 q.box(.213,4.091,.061,.774,.439,.163,trim,M.PLANK)
 q.front(.213,4.091,.148,.677,.32,bark)
 if(l){
  for(let i=-2;i<=2;i++)q.box(.213+i*.119,4.091,.171,.022,.344,.055,trim,M.PLANK)
  q.box(.213,4.091,.168,.684,.028,.057,trim,M.PLANK)
  const r=rng(185)
  for(let j=-3;j<=3;j++)tuft(q,1.755+j*.707,.121,.811,.827,.692,0x587345,r)
  for(let x of [-3.011,-.684])pots(q,x,.696,r,l,.981,0xefdcc1)
 }
}

function yellowHouse(b,row,l,nav){
 const body=0xe8c176,trim=white,roof=0x645851
 const f=front(b,row,l,nav,body,trim,roof)
 clipped(f,l,nav,[[-5.214,4.784,-1.662,4.784,.666,.72],[.417,4.784,5.109,4.784,.666,.72],[-4.989,.067,-4.989,4.393,.683,.56]],0x3d532b)
 if(nav)return
 const q=f.sub(0,-.305),base=1.283
 plinth(q,-5.07,-1.669,0,3.723,base,body,white,l)
 plinth(q,.358,5.054,0,3.723,base,body,white,l)
 plinth(q,-1.674,.361,-1.363,3.729,base,body,white,l)
 for(let [x,s]of [[-1.675,-1],[.362,1]]){
  const p=q.sub(x,0,pi*s*.5)
  plinth(p,min(0,s*-1.377),min(0,s*-1.377)+1.377,0,3.733,base,body,white,l)
 }
 q.box(-.651,3.681,-.612,2.129,.173,1.606,trim,M.PLANK)
 transomDoor(q.sub(-.667,0),-1.366,base,0x51342b,trim,l,1)
 porchBoard(q,-.662,-.571,2.054,1.787,base,0x846754,white,l)
 stairs(q.sub(-.667,.237),1.831,base,l,white,true,.287,0x746357)
 for(let [x,w]of [[-3.492,1.938],[1.219,1.127],[2.861,1.169],[4.324,.892]])sash(q,x,2.453,.029,w,1.828,1,trim,l,x<0?0:1,glass)
 for(let x of [-1.647,.332]){
  q.box(x,2.453,.113,.169,2.393,.201,trim,M.PLANK)
  q.box(x,3.562,.111,.221,.19,.231,trim,M.PLANK)
 }
 for(let [s,n]of [[-1,3],[1,3]]){
  const x=f.sub(s>0?4.704:-4.488,-6.725,-pi*.5*s)
  for(let j=0;j<n;j++)sash(x,(j-1)*1.434,5.491,.012,1.027,1.194,1,trim,l,1,glass)
  x.box(0,6.423,.041,4.975,.154,.184,white,M.PLANK)
  for(let d of [-2.359,2.359])x.box(d,5.474,.037,.14,1.969,.109,white,M.PLANK)
  const high=f.sub(.071,-4.219)
  high.beam([0,8.379,0],[s*4.599,6.437,0],.159,.264,trim,M.PLANK)
  high.box(s*3.951,5.613,.044,.138,1.875,.154,trim,M.PLANK)
 }
 const dorm=f.sub(-.527,-1.464)
 sash(dorm,0,5.789,.046,1.671,.716,2,white,l,0,glass)
 dorm.box(0,6.315,.073,2.474,.094,.29,trim,M.PLANK)
 const g=q.sub(2.151,.013)
 for(let s of [-1,1])g.beam([0,6.286,.371],[s*2.991,4.049,.371],.175,.178,trim,M.PLANK)
 g.box(0,4.183,.236,5.683,.091,.144,white,M.PLANK)
 g.box(0,4.837,.053,.463,.62,.136,white,M.PLANK)
 g.front(0,4.84,.132,.332,.471,smoke)
 if(!l)return
 for(let i=-3;i<=3;i++)g.box(0,4.842+.062*i,.162,.35,.042,.081,white,M.PLANK)
 q.box(-2.383,2.353,.142,.381,.291,.163,bark,M.METAL)
 sconce(q,.147,3.034,-1.245,l)
 const r=rng(221)
 for(let u of [-1.916,.635]){
  q.box(u,.641,.291,.632,1.282,.571,body,M.CLAP)
  q.box(u,base-.058,.292,.692,.107,.632,trim,M.PLANK)
  pots(q,u,.289,r,l,.841,0xbf4933,base)
 }
 for(let i=0;i<8;i++)tuft(f,.496+.544*i,.128,.427,.674,.371,moss,r)
}
