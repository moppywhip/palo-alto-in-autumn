// Three homes on Bryant between Everett and Hawthorne. Each doorway,
// driveway and garden wall is drawn in the measured street-edge frame.
import {bryantRoofs} from '../geo/bryantRoofs.js'
import {edge} from './mesh.js'
import {M,pi,rng,tint,min,max,abs,round,cos,sin} from './palette.js'
import {roof,roofProfile,wall,clearance} from './roof.js'
import {frontGarden} from './frontgarden.js'
import {finishes,entry} from './houseform.js'
import {sash,stairs,pediment} from './carpentry.js'
import {course,sconce,transomDoor,downspout} from './woodwork.js'
import {bush,pots,tuft} from './garden.js'

const chalk=0xece8df,almond=0xd8c8b5,bone=0xe0d8bc,salt=0xf2eee3
const iron=0x373732,bronze=0x574733,smoke=0x666d67,terra=0x9d4b2d
const olives=[0x555e3c,0x3d5033,0x505930,0x74724b]
export const bryantCourt={57508:mediterranean,57512:metalHip,57525:doubleBay}
export const courtWalks={
 57508:[-5.348,1.347,.719,.511],
 57512:[-3.126,1.389,.443,.332],
 57525:[-2.019,1.199,.444,.353]
}

function shell(b,row,l,nav,body,trim,shingles,side=M.STUCCO,finish=M.ROOF){
 const [id]=row,[angle,outline,survey]=bryantRoofs[id]
 const [dx,width,run,base]=courtWalks[id]
 const o=finishes(row),a=entry(b,row,o),f=a.f
 o.trim=trim
 o.mission=id===57508
 frontGarden(a,o,l,nav)
 if(nav){
  nav.rect(f,dx,run*.5,width+.085,run,.058)
  return f
 }
 const model={0:0,1:0,9:[angle],10:survey}
 roof(b,model,l,{color:body,side,trim,shingles,finish})
 for(let i=0;i<outline.length*.5;i++){
  const e=edge(outline,i),q=f.sub(e.cx,e.cz,e.a),prof=roofProfile(model,i,e.w)
  wall(q,prof,base,body,side,tint(body,.804))
  if(l&&side===M.CLAP){
   for(let s of [-1,1]){
    let y=prof[s<0?0:prof.length-1][1]
    q.box(s*(e.w*.5-.049),(base+y)*.5-.054,.038,.108,y-base-.109,.112,trim,M.PLANK)
   }
  }
  if(!i||id===57525&&i>=4||e.w<1.449||!l)continue
  const n=max(1,round(e.w/3.648))
  for(let j=0;j<n;j++){
   const x=((j+.5)/n-.5)*e.w
   let W=min(e.w/n-.61,id===57508?1.202:j%2?1.23:1.673)
   if(id===57508&&(i===11&&j===n-1||i===1&&j===0))continue
   for(let y of [base+1.391,base+4.159]){
    if(y+.94>=clearance(prof,x,W+.218))continue
    sash(q,x,y,.026,W,1.341,W>1.282?2:1,id===57508?iron:trim,l,id===57508?-2:1,smoke,false)
   }
  }
  if(e.w>6.337&&l===2)downspout(q,e.w*.5-.243,.054,prof.at(-1)[1]-.203,trim,l,.33)
 }
 return f
}

function lowWall(q,w,l,nav){
 const h=.531
 if(nav){nav.rect(q,0,0,w,.181);return}
 q.box(0,.137+h*.5,0,w,h,.193,chalk,M.STUCCO)
 if(l)q.box(0,.14+h,0,w+.031,.044,.212,0xe3ded0,M.STONE)
}

function steel(q,x,y,w,h,n,l){
 q.front(x,y,.027,w+.121,h+.124,iron,M.METAL)
 q.front(x,y,.042,w,h,0x747872,M.WINDOW,[0,0,1,1])
 if(!l)return
 for(let k=0;k<=n;k++)q.box(x+(k/n-.5)*w,y,.066,k===0||k===n?.067:.042,h+.076,.082,iron,M.METAL)
 for(let u of [-.5,.313,.5])q.box(x,y+u*h,.066,w+.078,.046,.073,iron,M.METAL)
 q.box(x,y-h*.5-.089,.118,w+.241,.123,.236,chalk,M.STUCCO)
 if(l===2){
  for(let i=0;i<n;i++){
   const d=x+((i+.5)/n-.5)*w
   q.box(d,y+.409*h,.055,w/n-.031,.01,.031,tint(iron,1.36),M.METAL)
  }
 }
}

function scroll(f,s,l){
 // Cast stucco buttress. The two circular drain outlets sit in
 // scrolled shoulders of one continuous wing at each corner.
 const a=f.sub(s*4.119,-.278,s<0?pi*.5:-pi*.5)
 const outline=[[.325,.174],[.326,1.953],[.421,2.31],[.693,2.706],[.781,3.022],
  [.768,3.295],[.638,3.493],[.451,3.683],[.253,3.804],[.207,4.068],
  [.371,4.293],[.376,4.572],[.238,4.813],[.097,4.964],[-.138,5.159]]
 const p=(u,y,d)=>a.p(s*u,y,d)
 for(let j=1;j<outline.length;j++){
  let [u,y]=outline[j-1],[v,h]=outline[j]
  const back=-.513
  // The fin passes through the outside plane at the masonry joint.
  for(let r of [-.028,.285]){
   a.b.quad(p(back,y,r),p(u,y,r),p(v,h,r),p(back,h,r),chalk,M.STUCCO,
    [r>0?-a.v:a.v,0,r>0?a.u:-a.u])
  }
  a.b.quad(p(u,y,-.042),p(u,y,.285),p(v,h,.285),p(v,h,-.042),chalk,M.STUCCO)
 }
 if(!l)return
 for(let [x,y]of [[.072,4.451],[.457,3.145]]){
  a.disk(s*x,y,.301,.252,.253,salt,M.STUCCO,22)
  a.disk(s*x,y,.315,.142,.146,0x392820,M.TILE,17)
  if(l===2)for(let i=0;i<18;i++){
   const t=i*pi/9,u=t+pi/9
   a.pipe([s*x+.222*cos(t),y+.222*sin(t),.313],[s*x+.222*cos(u),y+.222*sin(u),.313],.034,chalk,M.STUCCO,.034,5,false)
  }
 }
}

function mediterranean(b,row,l,nav){
 const f=shell(b,row,l,nav,chalk,almond,terra,M.STUCCO,M.TILE)
 lowWall(f.sub(-.507,6.204),3.631,l,nav)
 lowWall(f.sub(2.844,6.204),2.997,l,nav)
 lowWall(f.sub(4.282,3.033,pi*.5),6.032,l,nav)
 lowWall(f.sub(-6.943,6.204),5.067,l,nav)
 if(nav)return
 const q=f.sub(0,-.122),r=rng(203)
 // Two narrow sashes over the wider lower opening, one pair of
 // stacked windows to their right. Entrance around the left corner.
 steel(q,-2.049,1.931,2.162,1.845,4,l)
 for(let x of [-2.871,-1.336])steel(q,x,5.093,.909,1.735,2,l)
 for(let y of [1.981,5.092])steel(q,1.806,y,.989,1.697,2,l)
 q.box(-2.077,4.026,.223,2.924,.124,.544,chalk,M.STUCCO)
 for(let i=-1;i<=1;i++){
  q.box(-2.077+i*.839,3.861,.131,.176,.315,.29,chalk,M.STONE)
  if(l)q.beam([-2.077+i*.839,3.703,.062],[-2.077+i*.839,3.997,.416],.115,.126,chalk,M.STUCCO)
 }
 // There is a sheltered lateral landing alongside the first room.
 const a=f.sub(-4.24,-2.30,pi*.5-.028)
 transomDoor(a,.043,.506,bronze,chalk,l,3)
 sconce(a,-.893,2.309,.018,l)
 f.box(-5.348,.315,-1.641,2.255,.383,3.414,0xb56d47,M.BRICKWALK)
 stairs(f.sub(-5.348,.069),1.725,.511,l,chalk,false,.31,0xa95e40)
 f.box(-5.308,3.217,-1.626,2.376,.158,3.522,terra,M.TILE)
 for(let z of [-.079,-3.216])f.box(-6.239,1.738,z,.327,2.938,.321,chalk,M.STUCCO)
 for(let s of [-1,1])scroll(f,s,l)
 f.flat(-.417,.138,3.071,9.283,6.294,0x997764,M.GRAVEL)
 f.flat(4.897,.1385,3.004,.998,6.414,0xd7cebc,M.GRAVEL)
 if(!l)return
 // Curved tile ends line the red eaves. Each barrel runs up the hip.
 if(l===2)for(let i=-22;i<=22;i++){
  const x=i*.184
  if(abs(x)>4.006)continue
  const c=tint(terra,r.b(.847,1.228))
  f.pipe([x,6.827,-.017],[x,7.309,-1.142],.083,c,M.TILE,.064,6,false)
  f.disk(x,6.827,-.005,.058,.061,0x523126,M.TILE,8)
 }
 for(let x of [-3.321,-1.123,.737,3.042])f.box(x,6.412,-.073,.084,.084,.126,0x574138,M.PLANK)
 for(let x of [-4.016,.463,3.746])bush(f,x,.139,.453,.249,.429,r.pick(olives),r,l)
 pots(f,-6.407,.862,r,l,.783,0xb06a4e,.141)
}


function strip(q,x,y,z,w,h,n,l){
 q.front(x,y,z,w+.147,h+.131,iron,M.PLANK)
 q.front(x,y,z+.026,w,h,0x555952,M.WINDOW,[0,0,1,1])
 if(!l)return
 for(let i=1;i<n;i++)q.box(x+w*(i/n-.5),y,z+.046,.052,h+.065,.057,bronze,M.METAL)
 q.box(x,y-h*.5-.044,z+.042,w+.126,.067,.105,0x44382a,M.METAL)
}
function metalHip(b,row,l,nav){
 const dark=0x494339,metal=0x716f68,f=shell(b,row,l,nav,0xdad4bf,dark,metal,M.STUCCO,M.METAL)
 if(nav)return
 const q=f.sub(0,-.594),r=rng(216)
 transomDoor(q.sub(-3.126,.008),0,.332,dark,bronze,l,0)
 stairs(f.sub(-3.126,.059),1.414,.332,l,almond,false,.362,0x71604e)
 f.box(-3.126,.231,-.242,1.482,.201,.739,0x746350,M.STONE)
 strip(q,-.964,1.831,.053,2.774,1.263,4,l)
 strip(q,2.92,1.983,.053,1.268,.871,2,l)
 // Extended upper wall behind the front eave. The steep survey
 // plane here leans back 1:60, so the frame crosses it at the sill.
 for(let x of [-1.89,1.666])strip(f,x,4.648,-2.885,2.901,1.07,4,l)
 const pane=q.sub(1.369,.074),w=1.436
 pane.box(0,1.52,.021,w+.121,2.382,.173,bronze,M.METAL)
 pane.front(0,1.524,.128,w,2.276,0xbac4b1,M.GLASS,[0,0,1,1])
 if(l){
  // The grid is a field of square breeze blocks with a shadowed border.
  for(let i=0;i<=7;i++)pane.box(w*(i/7-.5),1.52,.181,.037,2.299,.099,0xd0cbb9,M.STONE)
  for(let j=0;j<=11;j++)pane.box(0,.382+2.277*j/11,.18,w+.052,.038,.099,0xe4decb,M.STONE)
  if(l===2)for(let i=0;i<7;i++)for(let j=0;j<11;j++){
   const x=w*((i+.5)/7-.5),y=.382+2.277*(j+.5)/11
   pane.disk(x,y,.145,.086,.081,tint(smoke,r.b(.667,1.243)),M.GLASS,8)
  }
  sconce(q,-2.322,1.971,.029,l)
  // Raised standing seams converge at the two hips.
  for(let [Y,front,d,W,k] of [[2.985,-.058,2.88,4.411,.357],[5.545,-2.959,4.056,4.371,.363]]){
   for(let i=-9;i<=9;i++){
    const x=i*.443-.076,D=min(d,(W-abs(x+.072))*.918)
    if(D<.104)continue
    f.beam([x,Y+.044,front],[x,Y+.044+D*k,front-D],.042,.036,tint(metal,.852),M.METAL)
   }
  }
  // Low planting along the house, strappy leaves in the parking strip.
  for(let i=0;i<17;i++)bush(f,-2.14+i*.364,.142,.312+r.b(-.067,.08),.34,r.b(.416,.634),r.pick(olives),r,l)
  for(let i=0;i<31;i++){
   let x=r.b(-4.758,4.397),z=r.b(4.965,5.786)
   if(abs(x+.917)<.71)continue
   if(l===2)tuft(f,x,.14,z,.52,r.b(.296,.592),r.pick([0x717a39,0x565f2a,0x858341]),r)
   else if(i%2)bush(f,x,.138,z,.281,.347,r.pick(olives),r,1)
  }
 }
}

function bay(q,x,z,y,w,h,n,l){
 // A shallow faceted bay, with short returns and a solid painted skirt.
 const span=w*.5,k=.276*w,d=.484
 const a=q.sub(x,z,0,y)
 for(let [u,v,U,V,N]of [[-span,0,-k,d,1],[-k,d,k,d,n],[k,d,span,0,1]]){
  const W=Math.hypot(U-u,V-v)
  const f=a.sub((u+U)*.5,(v+V)*.5,Math.atan2(V-v,U-u))
  f.front(0,-.106,0,W+.023,h+.763,bone,M.CLAP)
  f.box(0,h*.5+.178,.014,W+.116,.117,.181,0xe2dfcc,M.PLANK)
  sash(f,0,.011,.033,W-.173,h,N,salt,l,0,0x61625b,false)
  f.box(0,-h*.5-.086,.09,W+.079,.077,.174,salt,M.PLANK)
  a.b.tri(a.p(0,h*.5+.227,-.018),a.p(u,h*.5+.242,v+.067),a.p(U,h*.5+.242,V+.067),0x62574d,M.ROOF,[0,1,0])
  a.b.tri(a.p(0,-h*.5-.481,-.018),a.p(u,-h*.5-.48,v),a.p(U,-h*.5-.48,V),bone,M.PLANK,[0,-1,0])
 }
}

function doubleBay(b,row,l,nav){
 const roofColor=0x615851,ginger=0xcebea0
 const f=shell(b,row,l,nav,bone,salt,roofColor,M.CLAP)
 if(nav)return
 const a=f.sub(-6.024,-1.773),q=f.sub(0,-.205),r=rng(222)
 // An asymmetric pair of projecting rooms. The front door tucks in
 // beside the little bay at the inside corner of the two wings.
 bay(a,0,.015,4.446,4.511,1.538,3,l)
 bay(q,.605,.022,4.371,3.819,1.647,2,l)
 bay(q,.635,.013,1.557,3.941,1.547,2,l)
 transomDoor(q.sub(-2.019,.041),0,.353,0xe3dac1,salt,l,1)
 sconce(q,-1.296,2.025,.069,l)
 stairs(f.sub(-2.019,.148),1.486,.353,l,bone,false,.272)
 pediment(f,-2.019,2.653,1.126,1.963,.893,1.431,bone,bone,roofColor,l)
 for(let s of [-1,1])f.box(-2.019+s*.819,1.385,.953,.09,2.499,.088,salt,M.PLANK)
 a.box(0,1.361,.061,5.09,2.466,.221,ginger,M.PLANK)
 a.front(0,1.285,.184,4.836,2.287,0xab9984,M.PLANK)
 for(let i=0;i<5;i++){
  const y=.152+(i+.5)*.454
  a.box(0,y,.196,4.739,.437,.048,0xcfc4ac,M.PLANK)
  if(l===2)for(let k=-2;k<=2;k++){
   a.front(k*.911,y,.226,.819,.309,0xbeb49e,M.PLANK)
   a.front(k*.911,y,.233,.772,.268,0xd1c6b1,M.PLANK)
  }
 }
 if(l){
  a.box(0,2.504,.126,5.126,.171,.227,ginger,M.PLANK)
  for(let s of [-1,1]){
   a.box(2.47*s,1.347,.136,.147,2.313,.227,salt,M.PLANK)
   a.box(.247*s,1.031,.249,.162,.043,.073,iron,M.METAL)
  }
  course(a,0,0,5.097,5.442,5.864,bone,l)
  for(let i=1;i<=8;i++){
   let y=5.864+i*.135
   a.box(-.092,y,.051,max(.418,4.146-i*.481),.024,.088,0xc7bea4,M.PLANK)
  }
 }
 // The walk and driveway meet the sidewalk at slightly different levels.
 f.flat(-6.012,.136,1.343,4.772,6.401,0xa9a092,M.CONCRETE)
 if(!l)return
 for(let j=0;j<4;j++)f.flat(-6,.139,-1.39+1.627*j,4.76,.019,0x72695c)
 f.flat(-6.13,.139,1.374,.019,6.24,0x7e776d)
 f.flat(-.197,.148,5.401,5.854,1.363,0xe5decd,M.GRAVEL)
 if(l===2){
  for(let i=0;i<167;i++){
   let d=r.b(.047,.108)
   f.ball(r.b(-3.169,2.814),.152,r.b(4.788,6.027),d,r.pick([0xf0ece2,0xbdb8a9,0xa99c92,0xd4cdc3]),M.STONE,d*.521,d*.87,4)
  }
  for(let i=-4;i<=4;i++)tuft(f,.512+i*.436,.14,r.b(.554,.979),.477,r.b(.236,.487),r.pick(olives),r)
 }
}
