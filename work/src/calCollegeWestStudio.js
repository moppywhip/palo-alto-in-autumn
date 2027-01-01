// Staunton Court corner. The white infill panels and blinds sit behind
// the projecting black trellis. A separate low gable closes the west end.
import {pi,M} from './palette.js'
import {service,downpipe,units,pane} from './calAshMasonry.js'
import {sign} from './atlas.js'
import {entry,glass,room} from './display.js'
import {facet} from './willowApproachCraft.js'

const ivory=0xf1eee5,tan=0xcebba1,bronze=0x3a3835,sash=0x3b4245
const white=0xe1dbc9,mortar=0xab9a7d,wood=0x947052
const main=f=>f.sub(-246.974,-211.489,.0191)
const w=16.731
function blindBay(q,l,x,d,level){
 const width=d-.055
 q.box(x,.488,-.048,width,.724,.192,ivory,M.STUCCO,15)
 glass(q,x,width,.849,2.49,.036,.493)
 q.box(x,(level+.842)/2,-.112,width-.038,level-.842,.047,0xb2b5b1,M.BLINDS,29)
 if(l)for(let y=.887;y<level;y+=l===2?.054:.111)
  q.front(x,y,-.083,width-.065,.017,0xd2d3c7,M.METAL)
}
function trellis(q,l){
 const beam=0x363537
 for(let x of [-8.228,-6.741,-4.652,-1.796,1.787,4.632,6.769,8.254])
  q.box(x,3.352,.233,.181,.242,2.217,beam,M.PLANK)
 for(let i=0;i<3;i++)q.box(0,3.448,.29+.481*i,w+.838,.206,.135,beam,M.PLANK)
 if(l)for(let i=-36;i<=36;i++)q.box(i*.237,3.592,.517,.048,.119,1.589,0x494745,M.PLANK)
}
function office(q,l) {
 const d=14.752
 q.box(0,1.675,-d/2,w,3.392,d,ivory,M.STUCCO,14)
 q.box(0,2.964,-.074,w+.021,.958,.383,tan,M.STUCCO)
 q.box(0,3.385,-d/2,w+.032,.111,d+.075,0x979084,M.ROOF,31)
 trellis(q,l)
 const v=q.sub(0,0)
 const cuts=[-8.236,-7.193,-6.148,-4.578,-2.973,-1.764,-.607,.617,1.795,2.995,4.546,6.123,7.18,8.249]
 room(v,w-.034,2.589,5.222,0xd5c9b4,0x908a7e,0xc5c2ad,.157)
 for(let x of [-8.274,8.267])v.box(x,1.39,.021,.229,2.713,.226,sash,M.METAL)
 v.box(0,2.472,.047,w-.112,.071,.129,sash,M.METAL)
 for(let i of [-1,1])v.box(5.012*i,.831,.047,6.432,.071,.129,sash,M.METAL)
 for(let i=0;i<cuts.length;i++){
  let a=cuts[i],b=cuts[i+1]
  if(i===6)continue
  v.box(a,1.334,.031,.071,2.423,.149,sash,M.METAL)
  if(i===5||i===7||!b)continue
  blindBay(v,l,(a+b)/2,b-a,2.184-.057*(i%4))
 }
 entry(v,0,.02,1.255,2.49,sash,l,null,false,2.349,.151)
 for(let s of [-1,1]){
  let a=s*1.194
  glass(v,a,1.102,.154,2.475,.031,.469)
  v.box(a,.232,.018,1.117,.151,.099,sash,M.METAL)
 }
 if(l){
  v.box(-.986,.682,-2.026,2.908,1.037,.675,wood,M.PLANK)
  v.box(-.983,1.231,-2.077,3.032,.087,.711,ivory,M.STONE)
  v.box(-1.148,1.465,-2.205,.528,.432,.094,bronze,M.MATTE)
  v.box(2.305,1.476,-5.149,.935,2.599,.184,mortar,M.PLANK)
  for(let x of [-2.032,1.856])v.box(x,2.529,-2.063,1.541,.047,.262,0xfde6c8,M.GLOW)
 }
 units(q,l,3.42,[[.329,-7.901,1.121,1.812,1.033],[-1.411,-8.567,1.145,.988,.922]])
}
function gable(f,l){
 const a=f.sub(-257.767,-211.746,.009)
 a.box(0,1.336,-8.838,4.754,2.654,17.657,tan,M.STUCCO,15)
 a.box(0,1.861,-.107,4.801,3.619,.288,0xd4b17f,M.CLAP,31)
 a.box(-.021,3.684,.056,4.978,.118,.483,ivory,M.STUCCO)
 for(let i of [-1,1])a.box(i*2.37,1.868,.049,.099,3.586,.111,ivory,M.STUCCO,15)
 sign(a,-.163,2.449,.074,.397,.172,'560',bronze,'Sans',663,3)
 for(let i of [-1,1]){
  const q=a.sub(0,i<0?-17.689:.009,i<0?pi:0)
  q.b.tri(q.p(-2.401,2.564,0),q.p(2.401,2.564,0),q.p(0,3.46,0),tan,M.STUCCO)
  const end=i*2.568
  facet(a,[0,-.158,end,-.158,end,-10.28,0,-10.28],x=>3.497-x*i*.357,0x958472,M.SHAKE,.095,ivory)
  if(i<0)a.box(.018,2.721,-13.907,4.887,.112,7.672,0x8c8377,M.ROOF,31)
  pane(a,l,i*1.094,1.479,.131,1.274,1.55,ivory,0x536566,2,2)
  a.box(i*1.091,.732,.227,1.287,.229,.327,wood,M.PLANK)
  if(l)for(let j=-2;j<=2;j++)a.box(i*1.092+j*.207,.875,.221,.209,.099+.041*(j&1),.227,j%2?0x536230:0x70773c,M.MATTE,31)
 }
 a.box(.004,1.148,.083,1.086,2.231,.147,ivory,M.PLANK,15)
 a.box(.026,1.369,.166,.885,2.197,.107,white,M.PLANK,29)
 for(let i=0;i<4;i++)a.front(.016,.564+.481*i,.229,.68,.413,0x52646c,M.WINDOW)
 a.box(-.282,1.187,.261,.052,.241,.076,0xaf905c,M.METAL)
}
export function studio(f,l,g){
 const q=main(f)
 if(g){
  g.rect(q,0,-7.372,w,14.765,.043)
  g.rect(f,-257.768,-220.526,4.787,17.683,.054)
  return
 }
 office(q,l)
 gable(f,l)
 const side=q.sub(w/2,-7.354,-pi/2)
 // Thin opening sash and head panels at the edge of the black pergola.
 pane(side,l,-6.268,1.636,.041,1.884,1.284,sash,0x8b9ea2,1,1,true)
 side.box(-6.268,.571,.044,1.901,.839,.115,white,M.STUCCO,15)
 pane(side,l,-4.681,1.229,.052,1.126,2.178,sash,0x87999c,1,1)
 side.box(-4.681,.547,.127,1.022,.686,.037,0xa39d89,M.METAL,29)
 side.box(-4.239,1.049,.184,.051,.244,.051,0xaaa9a1,M.CHROME)
 side.box(-5.283,1.741,.123,.054,3.124,.075,sash,M.METAL)
 downpipe(side,l,-2.988,3.343,.092,0xd0c7b3)
 downpipe(side,l,7.091,3.317,.122,0xc0b494)
 flood(side,l,1.861)
 const back=q.sub(0,-14.776,pi)
 for(let [x,w]of [[-5.937,2.114],[-1.324,2.173],[2.615,.812],[3.832,.763]])
  pane(back,l,x,1.833,.053,w,1.071,sash,0x778685,1,1,true)
 flood(back,l,-3.681)
 flood(back,l,1.161)
 service(back,l,1.017,.057,0x827c66)
 service(back,l,6.376,.078,0x657471,1.64)
}
function flood(q,l,x){
 q.box(x,2.779,.093,.368,.206,.252,sash,M.METAL,29)
 if(l)q.front(x,2.766,.225,.277,.126,0xede7cf,M.GLINT)
}
