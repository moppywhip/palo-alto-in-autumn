// The two surviving Craftsman buildings are joined at the rear of
// the old chapel. The west-side shed roofs step down toward the path
// running between the theatre and the fitness centre.
import {Frame} from './mesh.js'
import {pi,M,rng} from './palette.js'
import {flight} from './siteSteps.js'
import {bush,tuft} from './garden.js'
import {inscription,pine,forest,sage,cream,stone,shake,glass,slate,both,ridge,woodSash,sconce,pulls,metalLight} from './castillejaTrim.js'

const light=0xddc6a5,cedar=0xa7643c,oak=0xa67f4b,curb=0x9a8c79
const A=pi/2

function bracket(q,l,x,y,span=.72){
 if(!l)return
 q.box(x,y-.34,.085,.14,.766,.15,pine,M.PLANK,29)
 q.box(x,y,span*.5,.15,.177,span+.136,pine,M.PLANK,61)
 q.beam([x,y-.581,.118],[x,y-.037,span-.085],.114,.121,sage,M.PLANK)
}

function timberDoors(q,l,y,w,h){
 q.front(0,y+h/2,.04,w+.25,h+.174,forest,M.PLANK)
 const panel=w/2
 for(const s of both){
  const x=s*panel*.5
  q.front(x,y+h/2,.059,panel-.018,h,oak,M.PLANK)
  q.front(x,y+h*.604,.084,panel-.193,h*.651,glass,M.GLASS)
  if(l){
   q.box(x,y+h*.246,.104,panel-.053,.093,.081,oak,M.PLANK,49)
   q.front(x,y+h*.143,.089,panel-.233,h*.115,0x865933,M.PLANK)
   q.box(x,y+h*.597,.111,.043,h*.653,.05,oak,M.PLANK,13)
   for(let i=1;i<4;i++)q.front(x,y+h*(.28+i*.163),.118,panel-.16,.036,oak,M.PLANK)
  }
 }
 pulls(q,0,y+1.041,.132,l)
}

// A pierced king-post vent high in the shingled gable.
function truss(q,l,peak){
 const b=q.b,y=peak-.317
 b.tri(q.p(-1.812,y-.951,.022),q.p(1.812,y-.951,.022),q.p(0,y,.022),0x3d342e,M.BOARD_SCREEN)
 if(!l)return
 q.box(0,y-.464,.122,.135,1.036,.166,sage,M.PLANK)
 q.box(0,y-.949,.089,3.707,.127,.167,sage,M.PLANK)
 for(const s of both)q.beam([0,y-.875,.082],[s*.996,y-.416,.082],.106,.107,sage,M.PLANK)
}

function porch(q,l,w,d,eave,peak){
 const f=q.sub(0,d/2)
 ridge(f,l,w,d,eave,peak,{over:.415,verge:.348,tails:true,ends:1,finish:cedar})
 for(const s of both){
  const u=s*(w*.5-.159)
  q.box(u,.58,d-.103,.458,.921,.453,stone,M.CONCRETE,31)
  q.box(u,1.042,d-.103,.52,.103,.517,pine,M.PLANK,31)
  q.box(u,(1.02+eave)/2,d-.103,.265,eave-1.02,.262,pine,M.PLANK,13)
  q.box(u,eave-.174,d/2,.217,.272,d+.292,pine,M.PLANK,61)
  if(l)q.beam([u,eave-.821,d-.115],[u,eave-.214,d-.724],.136,.123,sage,M.PLANK)
 }
 q.box(0,eave-.085,d,w,.207,.212,pine,M.PLANK,61)
}

const chapel=[
 [104.439,1136.342,117.368,1161.317],
 [99.549,1137.118,104.439,1160.231],
 [98.068,1141.285,99.549,1148.995]
]
const gunn=[
 [130.192,1143.885,143.144,1163.422],
 [117.368,1144.017,130.192,1155.109],
 [118.938,1137.678,126.637,1144.017],
 [120.287,1136.842,125.294,1137.678],
 [117.368,1136.975,118.938,1144.017],
 [117.368,1155.109,121.883,1158.101]
]
function rooms(g,parts){
 const f=new Frame(null)
 for(const [x,z,X,Z]of parts)g.rect(f,(x+X)/2,(z+Z)/2,X-x,Z-z)
}
export function theatreWalls(g){
 rooms(g,chapel)
}
export function gunnWalls(g){
 rooms(g,gunn)
 gunnSteps.walls(g)
 for(const s of both){
  g.disc(122.788+s*3.117,1135.188,.639)
  g.rect(new Frame(null),122.788+s*2.976,1135.175,1.074,3.489)
  g.disc(145.08,1151.881+s*2.478,.226)
  g.disc(119.644+s*1.789,1159.563,.226)
 }
}

// The high windows continue through both storeys, with a deep green
// spandrel between the upper and lower lights.
function theatreGable(q,l){
 truss(q,l,11.145)
 for(const [x,w,n] of [[-3.03,1.896,2],[0,2.861,3],[3.03,1.896,2]]){
  q.front(x,3.701,.018,w,5.951,pine,M.PLANK)
  for(const y of [1.059,4.021])woodSash(q.sub(x,.021),l,0,y,w,2.578,n)
  if(l){
   q.box(x,3.803,.093,w+.043,.425,.091,sage,M.VERTICAL_SIDING,29)
   q.box(x,1.007,.113,w+.187,.16,.296,curb,M.CONCRETE,61)
  }
 }
 for(const s of both){
  bracket(q,l,s*2.987,9.181)
  bracket(q,l,s*5.696,7.734)
  if(l)q.pole(s*6.357,.097,.143,6.905,.061,sage,M.METAL,.061,6)
 }
}

function stepDown(f,l){
 // The west annex changes height twice. The eaves and the covered
 // landing turn the corner of the smaller cross gable.
 const x=99.549,z=1148.675
 f.box(101.994,1.913,z,4.89,3.691,23.113,cedar,M.SHAKE,11)
 const q=f.sub(x,z,A)
 const P=(u,v,t=0)=>q.p(u,5.709-.363*(v+5.125)-t,v)
 const a=-12.52,b=12.162
 f.b.quad(P(a,.71),P(b,.71),P(b,-5.125),P(a,-5.125),slate,M.ROOF)
 f.b.quad(P(a,-5.125,.163),P(b,-5.125,.163),P(b,.71,.163),P(a,.71,.163),sage,M.PLANK)
 q.box((a+b)/2,3.527,.707,b-a,.215,.137,pine,M.PLANK)
 for(const s of both){
  const e=s===1?11.556:-11.557,u=s===1?b:a
  const t=q.sub(e,0,-s*A)
  const v=t.p(0,3.717,0),p=t.p(4.89*s,3.717,0),h=t.p(4.89*s,5.462,0)
  f.b.tri(v,p,h,cedar,M.SHAKE,[0,0,s])
  q.beam([u,3.507,.761],[u,5.608,-5.097],.193,.108,pine,M.PLANK)
  if(l===2){
   for(let i=1;i<=6;i++){
    const y=3.621+i*.188
    t.box((2.509+.26*i)*s,y,.017,4.865-i*.524,.027,.037,0x8b4e34,M.PLANK,49)
   }
  }
 }
 const end=q.sub(-3.535,1.481)
 end.box(0,2.09,-2.681,7.71,4.063,5.362,cedar,M.SHAKE,13)
 ridge(end.sub(0,-2.681),l,7.71,5.362,4.121,6.17,{tails:true,ends:1,finish:cedar})
 woodSash(end,l,1.667,.972,2.764,2.277,3)
 timberDoors(end.sub(-1.708,0),l,.159,1.822,2.497)
 for(const u of [-7.715,5.165,10.798])if(l)q.pole(u,.163,.115,3.377,.052,pine,M.METAL,.052,7)
 for(let i=0;i<3;i++)woodSash(q,l,2.162+2.072*i,.983,1.779,2.073)
 timberDoors(q.sub(9.249,0),l,.152,1.604,2.52)
 if(l)sconce(q,l,7.896,2.299)
}

export function theatre(b,_,l){
 const f=new Frame(b),q=f.sub(110.9035,1148.8295)
 q.box(0,3.795,0,12.929,7.467,24.975,cedar,M.SHAKE,15)
 ridge(q,l,12.929,24.975,7.528,11.145,{tails:true,finish:cedar,over:.961,verge:.988})
 for(const s of both){
  const end=q.sub(0,s*12.4875,s===1?0:pi)
  theatreGable(end,l)
  if(l)end.box(0,.326,.013,12.976,.484,.14,stone,M.SPLITFACE,31)
 }
 stepDown(f,l)
 if(l){
  const west=f.sub(104.439,1148.745,A)
  for(const u of [-10.471,-7.563,1.584,4.542,7.578,10.532])
   woodSash(west,l,u,5.797,1.608,1.143)
  const title=f.sub(98.068,1145.141,A)
  title.box(0,3.499,.074,6.478,.457,.152,pine,M.PLANK)
  inscription(title,0,3.501,.159,6.213,.261,'ELIZABETH HUGHES CHAPEL THEATER',cream)
 }
}

function twoStory(f,w,d,h,limit=15){
 f.box(0,1.795,0,w,3.477,d,light,M.STUCCO,limit)
 f.box(0,(3.534+h)*.5,0,w,h-3.534,d,shake,M.SHAKE,limit)
 f.box(0,3.511,0,w+.074,.174,d+.074,pine,M.PLANK,limit|16)
 f.box(0,.305,0,w+.065,.411,d+.065,stone,M.CONCRETE,limit|16)
}

function eastFront(q,l){
 // Enclosed porch under a small gable below the paired upper sash.
 const porchFront=q.sub(0,1.987)
 q.box(0,1.712,.983,5.274,3.225,1.966,pine,M.PLANK,13)
 porch(q,l,5.274,2.042,2.985,4.797)
 woodSash(porchFront,l,0,1.083,4.513,1.582,5)
 for(const s of both){
  woodSash(q,l,s*4.657,.968,1.517,2.024,2)
  woodSash(q,l,s*5.169,4.399,1.569,1.838,2)
  woodSash(q,l,s*1.211,4.992,2.242,1.712,2)
  const dormer=q.sub(s*4.44,-1.451)
  dormer.box(0,7.007,-.996,2.422,1.523,2.243,shake,M.SHAKE,13)
  ridge(dormer.sub(0,-1.142),l,2.422,2.243,7.768,8.745,{over:.292,verge:.257,ends:1})
  if(l)woodSash(dormer.sub(0,.123),l,0,6.977,1.306,.693)
 }
 // Cross gable over the old porch.
 const g=q.sub(0,-2.205)
 g.box(0,6.431,0,6.891,.412,4.386,shake,M.SHAKE,13)
 ridge(g,l,6.891,4.386,6.637,8.772,{tails:true,over:.483,verge:.637,ends:1})
 for(const s of both)bracket(q,l,s*2.791,7.047)
 bracket(q,l,0,8.335)
 woodSash(q,l,-8.109,4.473,2.661,1.864,3)
 woodSash(q,l,-8.109,1.034,2.661,1.843,3)
 const north=q.sub(6.864,0)
 for(const y of [1.029,4.461])woodSash(north,l,0,y,1.497,1.847,2)
}

// Four broad risers up from the curved brick walk. The side cheeks
// support the large pots seen in the 2024 photograph of the entry.
const gunnSteps=flight(122.7875,1136.842,pi,5.047,2.063,4,.392,.163,.792)
export function gunnFloor(x,z){
 // At pedestrian detail the stone nosing extends half its 31 mm depth
 // past each vertical face. Approach from the north, toward increasing z.
 return gunnSteps.grade(x,z<gunnSteps.z-.016?z+.0155:z)
}
const bottle=0x506d79,honey=0xeaba69,letters=0xffdb8e
function gunnDoors(q,l){
 const y=gunnSteps.top
 q.front(0,2.206,.019,5.048,2.936,bottle,M.PLANK)
 for(const s of both){
  const u=s*.478
  q.box(u,2.015,.054,.932,2.447,.116,honey,M.PLANK,29)
  q.front(u,2.056,.127,.697,2.008,0x40504f,M.GLASS)
  if(l){
   q.box(u,1.058,.144,.709,.051,.053,0x9f743f,M.PLANK,49)
   q.box(u,3.071,.144,.709,.051,.053,0x9f743f,M.PLANK,49)
  }
  const a=s*1.717
  metalLight(q,l,a,.818,.047,1.337,2.407,1,.874,bottle,0x3d5054)
  q.box(s*2.417,3.126,.099,.205,4.844,.206,bottle,M.PLANK,29)
  q.box(s*1.027,3.086,.094,.172,4.661,.218,bottle,M.PLANK,29)
  metalLight(q,l,a,3.419,.064,1.238,.489,2,0,bottle,0x445c61)
  metalLight(q,l,a,4.193,.064,1.281,.761,1,0,bottle,0x476366)
 }
 pulls(q,0,y+1.041,.151,l)
 metalLight(q,l,0,3.419,.064,1.914,.488,4,0,bottle,0x445c61)
 metalLight(q,l,0,4.193,.064,1.925,1.337,4,.676,bottle,0x476366)
 q.box(0,3.332,.117,5.028,.201,.175,bottle,M.PLANK,49)
 q.box(0,4.047,.116,5.136,.318,.213,bottle,M.PLANK,49)
 q.box(0,5.008,.128,.19,1.713,.204,bottle,M.PLANK,13)
 if(l){
  // The small visitor notice hangs on the left door.
  q.front(-.493,2.118,.147,.229,.298,0xebeada,M.MATTE)
  q.disk(-.493,2.167,.152,.081,.081,0x4c778f,M.MATTE,10)
  for(let i=0;i<3;i++)q.front(-.493,2.049-i*.021,.154,.168,.009,0x6e7269,M.MATTE)
  inscription(q,0,3.337,.235,3.586,.153,'GUNN FAMILY ADMINISTRATION CENTER',letters)
  inscription(q,0,4.051,.255,2.645,.206,'CASTILLEJA SCHOOL',letters)
 }
}
function gunnEntry(f,l){
 const q=f.sub(122.7875,1136.842,pi)
 q.box(0,2.063,-4.004,7.699,4.031,6.336,light,M.STUCCO,13)
 q.box(0,2.601,-.428,5.007,5.096,.856,shake,M.SHAKE,13)
 const gable=q.sub(0,-3.579)
 ridge(gable,l,5.007,7.158,5.149,6.629,{over:.622,verge:2.177,paint:bottle,tails:true,ends:1})
 q.box(0,4.079,-4.025,7.906,.183,7.053,bottle,M.PLANK,63)
 for(const s of both){
  metalLight(q.sub(s*3.124,-.834),l,0,.834,.033,1.102,3.033,2,2.439,bottle,glass)
  const side=q.sub(s*3.85,-4.174,-s*A)
  woodSash(side,l,0,1.092,4.622,2.156,4)
  if(l)q.pole(s*3.943,-.996,.159,3.946,.069,sage,M.METAL,.069,7)
  const u=s*2.413
  q.beam([u,4.561,.147],[u,5.072,1.813],.134,.158,bottle,M.PLANK)
  q.box(u,5.037,.903,.178,.195,1.977,bottle,M.PLANK,61)
  q.box(s*2.984,.451,1.677,.956,.702,3.497,stone,M.CONCRETE,31)
  q.box(s*2.984,.802,1.677,.996,.078,3.522,0xac785f,M.BRICKWALK,31)
  const pot=q.sub(3.117*s,1.654),R=rng(s*1644)
  pot.pole(0,0,.838,.778,.409,0x95583e,M.STUCCO,.619,12)
  pot.pole(0,0,1.542,.121,.662,0xb17350,M.STUCCO,.667,12)
  pot.pole(0,0,1.659,.017,.579,0x5c4738,M.SOIL,.58,12,'end')
  bush(pot,0,1.604,0,.704,.891,0x53683d,R,l,0xfffae2)
  if(l)for(let i=0;i<7;i++){
   const a=6.283*i/7,p=pot.sub(.472*Math.cos(a),.472*Math.sin(a))
   tuft(p,0,1.628,0,.457,.273,0x748540,R)
   bush(p,0,1.633,0,.25,R.b(.35,.701),0x61813d,R,l,0xfff7ea)
   if(l===2)for(let j=0;j<5;j++){
    const u=.669*Math.cos(a)+R.b(-.184,.184),v=.669*Math.sin(a)+R.b(-.184,.184)
    const z=R.b(1.774,2.203)
    pot.pipe([u*.601,1.69,v*.608],[u,z,v],.009,0x52723e,M.PLANK,.007,3,false)
    const t=pot.sub(u,v,a-pi/2,z)
    t.disk(0,0,0,.077,.064,j%2?0xe6e4db:0xf9f7ec,M.FABRIC,7)
    t.disk(-.017,.028,.009,.041,.039,0xfffdf3,M.FABRIC,6)
   }
  }
 }
 // Short return between the right sidelight and the chapel wall.
 q.box(4.658,2.067,-3.651,1.62,4.045,6.978,light,M.STUCCO,1)
 q.box(4.658,4.012,-3.651,1.637,.228,7.019,pine,M.PLANK,53)
 gunnDoors(q,l)
 gunnSteps.draw(f.b,l,0xbcb4a8,bottle,false)
 q.box(0,.359,1.036,5.02,.556,2.082,stone,M.CONCRETE,15)
}

export function gunnCenter(b,_,l){
 const f=new Frame(b)
 const tower=f.sub(136.668,1153.6535)
 twoStory(tower,12.952,19.537,6.684)
 ridge(tower,l,12.952,19.537,6.684,10.253,{over:.876,verge:.947,tails:true})
 eastFront(f.sub(143.144,1151.881,-A),l)
 for(const s of both){
  const q=tower.sub(0,s*9.7685,s===1?0:pi)
  truss(q,l,10.253)
  for(const u of [-4.234,-1.458,1.456,4.24]){
   woodSash(q,l,u,4.314,2.198,1.93,3)
   if(s<0)woodSash(q,l,u,1.057,2.198,1.979,3)
  }
  for(const t of both)bracket(q,l,t*4.601,7.476)
 }
 const passage=f.sub(123.78,1149.563,A)
 twoStory(passage,11.092,12.824,6.563,12)
 ridge(passage,l,11.092,12.824,6.563,9.468,{ends:0,tails:true})
 const flank=f.sub(130.192,1159.256,A)
 for(const y of [1.165,4.351])for(const u of [-2.109,1.855])
  woodSash(flank,l,u,y,2.709,1.848,3)
 const court=f.sub(125.951,1155.109)
 for(const y of [1.132,4.33])for(const u of [-2.126,1.988])
  woodSash(court,l,u,y,2.764,1.941,3)
 const lobby=f.sub(119.644,1158.101)
 twoStory(lobby.sub(0,-1.496),4.557,2.992,5.708,13)
 ridge(lobby.sub(0,-2.553),l,4.557,5.106,5.708,7.197,{ends:1})
 porch(lobby,l,3.896,1.583,2.914,4.192)
 timberDoors(lobby,l,.162,2.061,2.52)
 woodSash(lobby,l,0,4.386,2.679,1.142,3)
 if(l)for(const s of both)sconce(lobby,l,s*1.366,2.233)
 gunnEntry(f,l)
}
