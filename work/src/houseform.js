// Household-scale proportions and finishes. Year ranges come from City
// parcels. An identified style from the Professorville survey takes priority.
// The other assignments, colors and window divisions are interpretations.
import {M,hypot,abs,max,min,clamp,round,rng} from './palette.js'
import {southgateRoof} from './southgateFinishes.js'
import {recess} from '../geo/recess.js'
import {Frame,edge} from './mesh.js'
import {clearance,roofProfile} from './roof.js'
const pale=[0xece7d7,0xe0cca3,0xd8dcda,0xd9d2bb,0xe8d4ab,0xadbcb9,0xb2b9b0,0xe2ce9c,0xcfd3ca,0xa1aca8,0x8d9da3,0xc8ccb6,0xaec0c0]
const cedar=[0x765742,0x785443,0x876754,0x674b3d,0x66493a,0x8c6450,0x765646,0x755843]
const earth=[0x8a8b6d,0xbcae84,0xb7ac86,0x698073,0x798475,0x656c60,0x7f8889,0xa59076,0x929f8e,0x9ca99f]
const oxide=[0x76564a,0x674434,0x5e3525,0x713c2e,0x5d5747,0x395142,0x324b40,0x275244,0x33413e,0x703829]
const woods=[0x8a5b33,0x793d28,0x6b4c32,0x7d5037,0xa06439,0x693526,0x3b3026,0x735647]
const china=[0xf2ecda,0xf4f1e5,0xf5f0dd,0xe5dfc6,0xf0eee8,0xecece2,0xe3dcc4,0xe9e8d6]
const slate=[0x48433e,0x4c4947,0x524946,0x4a4e50,0x595452,0x635b57,0x756350,0x4d4841,0x6c5d56]
function typology(rec,r){
 let [kind,period]=rec[11]||[]
 if(kind)return kind
 if(rec[1]===1)return period<=3&&period>0?'court':'walkup'
 if(rec[1]===5)return 'shed'
 let panels=rec[10]?.[3]
 let slope=panels?max(...panels.map(([x,z])=>min(4,hypot(x,z)/1000)).filter(k=>k<2)):rec[3]*.206
 let e=period||r.pick([2,2,3,4,5,6])
 if(e===1)return r.pick(['queen','early','classic','queen','colonial','shingle'])
 if(e===2)return r.pick(['craft','craft','colonial','shingle','craft','classic','early','prairie'])
 if(e===3)return slope>.618?r.pick(['tudor','colonial','craft','tudor','early']):r.pick(['craft','colonial','mission','craft','mission','prairie','colonial'])
 if(e===4)return slope<.212?'modern':r.pick(['ranch','mission','ranch','ranch','early'])
 if(e===5)return slope<.265?'modern':r.pick(['modern','ranch','ranch','new'])
 return slope<.218?'modern':r.pick(['new','mission','modern','craft','new','colonial','new'])
}
export function finishes(rec){
 const r=rng(59.23*rec[0]+153.1),type=typology(rec,r),year=rec[11]?.[1]||0
 let color=r.pick(pale),trim=r.pick(china),shingles=r.pick(slate),finish=M.ROOF,side=M.CLAP,panes=2,base=r.b(.456,.737)
 let accent=r.pick(oxide),door=r.pick(woods),french=false
 const craft=['craft','prairie','shingle'].includes(type),classical=['classic','colonial','queen','early'].includes(type)
 const mission=type==='mission'||type==='court',low=['modern','ranch','walkup'].includes(type)
 if(type==='shed'){
  base=.226;color=r.pick([...earth,...pale]);side=r.pick([M.CLAP,M.SHAKE,M.PLANK])
 }else if(craft){
  if(type==='shingle'||(type==='craft'&&r()<.391)){side=M.SHAKE;color=r.pick(cedar)}
  else if(type==='prairie'){side=M.STUCCO;color=r.pick([0xd9c9ad,0xf4dfb7,0xc7ae82])}
  else color=r.pick(earth)
  if(r()<.38)trim=r.pick([0x475641,0x54372a,0x3b5545,0x513b2c,0x5b4035])
  panes=r.pick([2,2,3,4]);base=r.b(.561,.919)
 }else if(type==='queen'){
  color=r.pick([0xe0b685,0x92a69a,0xaea2a1,0xe6c981,0x93a7b0,0xc9dccf,0xd1a77f])
  base=r.b(.771,1.124);panes=1
 }else if(classical){
  if(year<=2&&r()<.256){color=r.pick(cedar);side=M.SHAKE}
  if(r()<.373)door=r.pick(oxide)
  base=r.b(.532,.915)
  panes=r.pick([1,2,3,3,-2,-3])
 }else if(mission){
  color=r.pick([0xf7e6c3,0xf4dfbf,0xf7e9d5,0xe5bc94,0xecceab,0xefd5aa,0xf2e4cb])
  trim=r.pick([0x573629,0x784226,0x573429,0x77473a,0x694736])
  side=M.STUCCO;finish=M.TILE;shingles=r.pick([0xac5536,0xbc5b3b,0x9f4829,0x995337,0xa96247])
  panes=r.pick([-2,-2,1,0]);base=r.b(.326,.569);french=true
 }else if(type==='tudor'){
  side=M.STUCCO;color=r.pick([0xdac6a1,0xeddec4,0xeedebe])
  trim=r.pick([0x52392a,0x514030,0x524136]);accent=0x6e3924
  base=.558;panes=-2;french=true
 }else if(low){
  color=r.pick([0xd6c6ae,0xebe4d6,0xdddcd1,0xcab7a1,0x936f57,0xbdc0a9,0x9d9e97,0xe7d4ba])
  if(type==='modern'){
   side=r()<.5?M.STUCCO:M.PLANK;trim=r.pick([0x373b37,0x574636,0x343439,0x54423c]);door=r.pick([0xc25b27,0xde9832,0x98492e,0x695442,0x377877])
  }else if(r()<.59)side=M.STUCCO
  panes=r.pick([0,0,0,1]);base=r.b(.263,.422)
 }else if(type==='new'){
  base=r.b(.388,.593);panes=r.pick([2,-2,2,3]);trim=r.pick([trim,trim,0x393938])
 }
 const covering=southgateRoof(rec[0])
 if(covering){finish=covering.finish;shingles=covering.shingles}
 const foundation=r.pick([0x877967,0x897970,0xa8967e,0xaa967b,0xae9c8c,0x856956])
 const glass=r.pick([0x919d9c,0xa2a69c,0x899696,0x8a8f90,0x9ca4a1,0x9ba4a3])
 return {type,year,craft,classical,mission,low,color,trim,accent,base,foundation,panes,glass,shingles,door,side,finish,french}
}
export function knots(row,i,w){
 return row[10]?roofProfile(row,i,w):[[-w*.5,row[2]],[w*.5,row[2]]]
}
export function entry(b,row,o){
 let [id,kind,h,rise,p,iz,ds]=row
 let front=edge(p,iz),f=new Frame(b,front.cx,front.cz,front.a)
 let r=rng(37.82*id+105),profile=knots(row,iz,front.w),w=front.w
 let plan=row[11]?.[2]
 let [depth,left,right,drive]=plan||[clamp(ds-3.36,0,12),-w*.5,w*.5,null]
 let middle=['colonial','classic','new'].includes(o.type)
 let side=drive?Math.sign(drive[0]):r.pick([-1,1])
 let offset=middle||w<4.6?0:(r()<.471?-side:side)
 let dx=clamp(offset*w*r.b(.157,.287),-w*.31,w*.31)
 if(drive&&abs(dx-drive[0])<2.497)dx=0
 if(dx<left+1.366||dx>right-1.366)dx=0
 let A=clearance(profile,dx,1.66)
 if(A<2.843&&clearance(profile,0,1.5)>A){dx=0;A=clearance(profile,0,1.55)}
 let top=o.base=clamp(o.base,.236,max(.261,A-2.587))
 let cover=kind!==5&&w>2.43&&depth>1.97&&ds<27&&A>2.81
 let wide=o.craft||o.type==='queen'||o.type==='early'||o.type==='ranch'||o.type==='court'||(o.type==='colonial'&&r()<.31)
 let width=cover?min(w-.144,wide?w*r.b(.631,1.025):r.b(2.776,4.245)):min(w,1.691)
 let px=wide?dx*r.b(.294,.719):dx
 let edgeDist=(w-width)*.5
 px=clamp(px,-edgeDist,edgeDist)
 if(abs(dx-px)>width*.5-1.003)dx=px
 let H=min(clearance(profile,px,width-.36),A)
 let steps=round((top-.139)/.16)
 let d=max(.27,min(depth-steps*.295-.315,cover?wide?r.b(1.566,2.414):r.b(1.064,1.739):.473))
 if(d<.731)cover=false
 let ceiling=top+clamp(H-top-.25,2.285,3.008)
 let gable=cover&&(o.type==='queen'||o.type==='tudor'||(!wide&&o.classical)||(o.craft&&r()<.395))
 // Preserve the exact endpoint when an observed threshold has replaced
 // the initial estimate used to lay out the walk.
 if(row[11]?.[6]&&row[11]?.[3]?.[1]?.length){
  dx=row[11][3][1][0]
  ;[d,top]=row[11][6]
 }
 let door=kind!==5&&w>1.676
 const form={id,site:row[11],front,f,w,dx,px,cover,width,d,ceiling,top,gable,wide,depth,left,right,drive,ds,door,attached:!!plan}
 const reading=recess[id]
 if(!reading||!door||!plan||!row[11]?.[3]||row[11][6])return form
 const [mode,cm]=reading
 if(mode===3){
  // The approach is visible all the way up to the surveyed face.
  // Leave a shallow landing and let the door have its own weather hood.
  form.cover=false
  form.width=min(w,1.94)
  form.d=min(d,cm*.01)
  form.stoop=true
  form.hoodWidth=min(2.445,w-abs(dx)*2-.083)
  form.hoodLimit=clearance(profile,dx,form.hoodWidth+.112)-top-.153
  return form
 }
 const eave=clearance(profile,0,w-.082)
 // Do not let the opening reach above either rake or across a corner.
 if(eave<2.899||w*.5-abs(dx)<1.317)return form
 form.cover=false
 form.gable=false
 form.top=o.base=min(top,eave-2.587)
 form.ceiling=min(eave-.121,o.base+(o.low?2.432:o.classical?2.917:2.713))
 form.recess=cm*.01
 form.lobby=mode===2
 form.width=form.lobby?min(3.58,2.09+min(1.494,(w/2-abs(dx)-1.051)*2)):w-.226
 form.px=form.lobby?dx:0
 form.d=.159+.284*max(1,round((o.base-.139)/.16))
 return form
}
