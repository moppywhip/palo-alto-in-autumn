// The two faces of the cream house at Seale. Its narrow west gable
// looks over the north parking pad. The taller east gable with stepped
// glazing stands over a separate garage on Bryant.
import {M,tint,rng} from './palette.js'
import {cart} from './eastHomeParts.js'
import {bush} from './garden.js'
import {parked} from './bryantApproachTile.js'
import {E,W,N,S,both,gableX,gableZ,profileZ,shed,chimney,walls,rect} from './bryantNeighborsRoof.js'
import {lights,entry,garage,number,drain,vent} from './bryantNeighborsTrim.js'
import {strip,loam,stone,stoop,brick,row} from './bryantNeighborsYard.js'
import {property,drive} from './bryantRinconadaYard.js'
import {lily} from './bryantRinconadaLily.js'
const color=0xe0d5b9,trim=0x574739,roof=0x5a514a,frame=0xf4ecdc,leaf=0x405a2a
const siding={color,trim,roof,material:M.CLAP,skirt:.476,foundation:0xc3b79e}
const plan=[147.49,1983.844,147.49,1993.151,149.684,1993.151,149.684,1998.388,
 146.665,1998.388,146.665,2003.047,148.628,2003.047,148.628,2003.89,
 157.043,2003.89,157.043,1998.69,158.366,1998.69,158.366,1983.795,
 153.479,1983.795,153.479,1981.881,148.142,1981.881,148.142,1983.844]
const top=[4.926,4.926,2.952,2.827,2.771,2.797,4.979,4.962,4.997,2.916,3.024,3.071,2.782,2.821,3.026,4.894]
function skylight(f,l,x,z,w,d,y,slope){
 const a=w/2,b=d/2,c=0x3a3631
 const pt=(u,v,h)=>[x+u,y-u*slope+h,z+v]
 const quad=(U,V,h,t,m)=>{
  const p=(u,v)=>f.p(...pt(u,v,h))
  f.b.quad(p(-U,-V),p(-U,V),p(U,V),p(U,-V),t,m)
 }
 quad(a+.054,b+.056,.026,c,M.METAL)
 quad(a,b,.084,0x718386,M.GLASS)
 for(const j of both){
  f.box(x+j*a,y-j*a*slope+.049,z,.055,.102,d+.047,l?frame:c,M.METAL)
  f.beam(pt(-a,b*j,.042),pt(a,b*j,.042),.097,.054,l?frame:c,M.METAL)
 }
 if(l===2)f.beam(pt(-a,0,.097),pt(a,0,.097),.019,.021,c,M.IRON)
}
function rooflines(f,l){
 const u={...siding,skirt:0,inset:.396,spring:4.891}
 gableZ(f,l,u,147.086,1983.434,156.133,1993.524,4.925,6.681,1983.842,1993.149)
 profileZ(f,l,u,1993.164,2001.06,null,null,150.979,155.863,4.604,
  [[150.853,5.611],[152.777,6.337],[156.116,4.988]])
 shed(f.sub(149.003,1995.575,W),l,siding,4.853,2.031,2.963,3.059)
 gableX(f,l,{...u,inset:.298,spring:4.947},148.303,1997.749,157.347,2004.126,4.963,6.354,148.633,157.044)
 gableZ(f,l,{...u,inset:.326,spring:2.767},147.221,1981.551,153.691,1984.623,2.816,3.998,1981.881,null)
 shed(f.sub(158.926,1991.106,E),l,siding,15.393,3.334,2.958,4.188)
 shed(f.sub(158.138,2001.32,E),l,siding,5.386,1.742,2.571,3.137)
 shed(f.sub(146.478,2000.751,W),l,siding,5.132,2.39,2.516,2.961)
 // The upper wall is behind the eave of the sunroom, with dark brown
 // drainpipes above the six small lights on the shallow slope.
 walls(f,rect(147.524,1983.841,155.731,1993.154),4.95,u,2.397)
 walls(f,rect(150.986,1993.163,155.716,1998.719),[5.566,5.025,5.023,5.029],u,2.462)
 walls(f,rect(148.642,1998.019,156.817,2003.879),4.985,u,2.687)
 for(const [z,w]of [[1984.574,.337],[1986.152,.367],[1989.902,.319],[1993.165,.411],[1995.541,.368],[1997.236,.386]])
  skylight(f,l,157.097,z,w,.56,3.635,.369)
 skylight(f,l,154.518,1994.178,.703,.992,5.595,.417)
 chimney(f,l,155.223,1983.57,.865,.872,7.141,color,M.STUCCO)
 for(const [x,z,y,h]of [[151.768,1995.875,5.654,1.45],[150.782,1986.628,6.216,.531],[155.447,2001.563,5.939,.64]]){
  f.pole(x,z,y,h,.082,trim,M.METAL,.078,7)
  f.pole(x,z,y+h-.065,.089,.124,0x706860,M.METAL,.145,8)
 }
}
function clippedLight(q,l,side,x,y,w,h,pitch){
 const a=w/2,r=y+h,s=a*pitch
 const c=0x7e8a89
 const pane=(x0,x1,y0,t,z)=>{
  const top=u=>r-u*side*pitch
  q.b.quad(q.p(x+x0,y0,z),q.p(x+x1,y0,z),q.p(x+x1,top(x1),z),
   q.p(x+x0,top(x0),z),t,M.GLASS,[-q.v,0,q.u])
 }
 pane(-a,a,y,c,.031)
 for(const j of both)q.box(x+a*j,y+(h-j*side*s)/2,.059,.058,h-j*side*s+.046,.084,frame,M.PLANK)
 q.box(x,y,.063,w+.11,.074,.096,frame,M.PLANK)
 q.beam([x-a,r+side*s,.071],[x+a,r-side*s,.071],.069,.108,frame,M.PLANK)
 if(l)q.front(x,y+h*.434,.05,w-.052,.022,tint(c,1.187),M.GLASS)
}
function faces(f,l){
 const q=f.sub(157.048,2000.936,E),r=f.sub(152.796,1983.836,N)
 garage(q.sub(-.328,0),l,4.743,2.143,0xd7cbb2,trim,0,true)
 for(const j of both){
  lights(q,l,.416*j,3.944,.646,1.302,1,j<0?3:1,frame)
  clippedLight(q,l,j,.416*j,4.806,.674,.808,.432)
  lights(r,l,j*.559,4.485,1.078,1.156,1,1,frame)
 }
 // The clerestory at the side chimney follows one side of the gable.
 clippedLight(r,l,-1,0,5.21,2.163,.488,.383)
 lights(r,l,4.065,4.636,.925,1.376,1,1,frame)
 lights(f.sub(150.406,1981.879,N),l,0,1.719,2.279,1.545,3,2,frame)
 lights(f.sub(158.366,1985.79,E),l,0,1.728,2.316,1.696,3,2,frame)
 for(const z of [1994.117,1997.363])lights(f.sub(158.366,z,E),l,0,1.958,1.522,1.097,2,2,frame)
 for(const z of [1986.92,1991.62])lights(f.sub(147.49,z,W),l,0,1.742,1.423,1.348,2,2,frame)
 for(const x of [150.583,153.869])lights(f.sub(x,2003.894,S),l,0,4.059,1.134,1.145,2,2,frame)
 const v=f.sub(158.366,1991.227,E)
 for(const u of [-4.457,3.431])vent(v,l,u,.546,.417,.245,trim)
 drain(v,l,-7.372,2.899,trim)
 drain(v,l,7.245,2.803,trim)
 drain(q,l,1.771,2.555,trim)
 if(l)for(const z of [1984.445,1998.464])f.box(155.812,4.398,z,.088,.921,.093,trim,M.METAL)
}

const door=1990.604
const landing=.617
function stair(f,l){
 const q=f.sub(158.369,door,E)
 entry(q,l,landing,0x45362f,frame,.929,1.972)
 for(const j of both){
  lights(q,l,.75*j,1.61,.31,1.887,1,1,frame,0,0x69807c)
  const d=.983*j
  q.box(d,.791,.493,.159,1.37,.986,color,M.STUCCO,31)
  q.box(d,1.489,.503,.181,.072,1.039,trim,M.IRON)
  const pt=(x,y,z)=>q.p(d+x*j,y,z)
  for(const side of both){
   const x=side*.079
   const pts=[pt(x,.069,.975),pt(x,1.461,.975),pt(x,.825,2.096),pt(x,.069,2.096)]
   q.b.quad(...(side*j>0?pts:pts.reverse()),color,M.STUCCO)
  }
  q.front(d,.458,2.096,.16,.774,color,M.STUCCO)
  q.beam([d,1.501,.979],[d,.857,2.12],.069,.188,trim,M.IRON)
 }
 q.box(1.249,2.296,.085,.396,.196,.113,0x463a33,M.IRON)
 number(q,l,1.249,2.296,1900,frame)
}
const shrubs=[[159.306,1992.566,.743,1.069],[159.37,1994.776,.841,.992],[159.407,1997.46,.918,1.232]]
function garden(f,l){
 const R=rng(150369)
 for(const [x,z,r,h]of shrubs){
  f.pole(x,z,.093,.735,.057,0x684837,M.BARK,.033,6)
  for(const j of both)f.pipe([x,.307,z],[x+.071,.741,z+j*.346],.028,0x78614a,M.BARK,.013,6,false)
  bush(f,x,.609,z,r,h,leaf,R,l)
 }
 for(const [x,z,w,h]of [[156.978,1977.14,.693,1.043],[159.752,1976.352,.672,.927],
  [158.707,1982.245,.683,1.084],[156.471,1982.512,.629,1.113],[160.208,1981.851,.629,.957]])
  lily(f,l,x,z,w,h,0x6e8033,true)
 for(let j=0;j<9;j++)lily(f,l,164.34+R.b(-.31,.261),1987.32+j*1.255,.452,.313,0x547a3f)
 if(l){
  for(const z of [1980.833,1986.691,1990.241,1990.971,1994.744,1998.589])
   f.pole(164.046,z,.121,.011,.116,0x978d79,M.CONCRETE,.114,9)
  // A raised concrete ribbon separates the side path from the planting.
  for(const z of [1977.386,1978.595])f.box(157.631,.183,z,7.575,.118,.109,stone,M.CONCRETE,31)
 }
}
const cars=parked([149.675,1977.286,E+.028,3,0xe2dcc9,.146],[152.275,1977.565,E-.009,7,0x76443a,.146])
export const split=property({
 id:50369,plan,top,siding,extent:[146.26,1970.66,164.987,2004.851],
 grounds:[
  strip(146.281,1973.334,162.013,2004.811,loam,M.SOIL,.115),
  strip(153.747,1974.867,161.447,1985.745,0x8b9a53,M.GRASS,.118),
  strip(163.71,1975.366,164.998,1998.516,0x9a7a53,M.SOIL,.124),
  drive(false,157.023,2001.652,4.796,0xc3b9a6),
  strip(158.277,door-.864,162.394,door+.864,stone,M.AGGREGATE,.151),
  ...stoop(158.368,door,E,1.921,.984,landing,1.846,.276,brick,M.BRICKWALK,.151),
  { ...strip(148.54,1973.201,153.721,1981.893,0xad9e85,M.AGGREGATE),
   crossing:[151.13,1970.644,N,5.181]},
  strip(153.659,1977.356,161.445,1978.623,0xb4ac99,M.AGGREGATE,.158),
  strip(148.11,1980.373,154.194,1981.992,0xbeaf9a,M.AGGREGATE,.149)
 ],
 fences:[
  [146.302,1980.991,146.304,2004.724,1.791,'cedar',0x836145],
  [146.362,1973.612,146.369,1980.644,1.177,'hedge',0x647336,.609],
  [160.951,1974.559,161.416,1987.627,1.111,'hedge',leaf,.951]
 ],
 beds:[
  ...row(159.23,1984.035,159.521,1988.821,4,.766,1.304,0x455f2b),
  ...row(154.444,1973.927,160.413,1974.328,8,.631,.728,0x66733c),
  ...row(154.457,1971.296,159.343,1971.348,9,.41,.514,0x5e7835),
  ...row(157.406,2004.476,160.93,2004.488,5,.421,.985,0x536637),
  [159.104,1991.928,.414,2.436,0x355229],[158.078,1983.074,.877,.844,0x526238],
  [158.461,1978.987,.879,.671,0x586635],[155.662,1979.667,.941,1.113,0x476125]
 ],
 posts:[[159.118,1991.926,.279],[157.656,2004.379,.334],...shrubs.map(([x,z])=>[x,z,.109])],
 extra:cars.extra,
 barriers(g){
  cars.barriers(g)
  for(const j of both)g.wall(158.371,door+j*.983,160.464,door+j*.983,.079)
 },
 build(f,l){
  rooflines(f,l)
  faces(f,l)
  stair(f,l)
  garden(f,l)
  cart(f.sub(157.656,2004.379,E,-.014),l,0x374736,1.167)
 }
})
