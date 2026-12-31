// The old cinema’s public room has a raised cat window and a separate
// check-in vestibule. All local heights are relative to the maple floor.
import {pi,M} from './palette.js'
import {sign} from './atlas.js'
import {glazing} from './display.js'
import {aluminum,enamel,cedar} from './calAshMasonry.js'
import {catHalf,catEntry,catDepth,entryDepth,entryWidth,spots} from './calAshCatPlan.js'
import {catDoors} from './calAshFineArts.js'
import {catWindow} from './calAshCatWindow.js'
import {desk} from './calAshCatDesk.js'
import {lounge} from './calAshCatLounge.js'
const ivory=0xeee8dc,paper=0xf7f3e6,teal=0x42707a,wood=0xbf9667
const side=catHalf-.233,depth=catDepth-.144
function window(q,l){
 q.box(-1.579,.238,-1.569,4.074,.481,2.493,paper,M.MATTE,31)
 q.box(-1.575,.515,-1.574,4.106,.085,2.535,ivory,M.MATTE,31)
 q.box(-1.596,.162,-3.091,2.237,.324,.546,wood,M.MAPLE,31)
 q.box(-1.596,.303,-3.099,2.261,.055,.571,ivory,M.LIMESTONE,31)
}
function room(q,l){
 const w=side*2,d=catDepth
 q.box(0,-.059,-(d+.173)/2,w,.118,d-.175,wood,M.MAPLE,16)
 q.box(0,2.702,-depth,w,5.414,.217,0xdeece7,M.STUCCO,1)
 q.box(0,5.389,-d/2,w,.119,d,ivory,M.STUCCO,32)
 q.box(0,3.113,-3.603,w,.162,7.205,paper,M.STUCCO,63)
 q.box(0,4.128,-7.114,w,2.321,.172,0xe8ddc7,M.STUCCO,15)
 for(let s of [-1,1]){
  const f=q.sub(s*side,-d/2,s*pi/2)
  f.box(0,2.703,-.061,d,5.437,.126,s<0?0xece0cd:0xd1e6e9,M.STUCCO,1)
  f.box(0,.077,.023,d,.155,.061,paper,M.PLANK,31)
 }
 for(let [i,d]of spots.entries())for(let s of [-1,1]){
  const x=s*2.184,y=i<2?2.938:3.426
  const p=q.sub(x,-d)
  if(i>=2)for(let t of [-.482,.482])p.pole(t,0,y,5.373-y,.011,aluminum,M.METAL,.011,5,false)
  p.box(0,y,0,1.386,.083,.161,aluminum,M.METAL,63)
  p.box(0,y-.064,0,1.319,.052,.134,0xffebd1,M.GLOW,47)
 }
}
function vestibule(q,l){
 const partition=q.sub(.526,-3.482,-pi/2)
 glazing(partition,0,4.326,.416,3.041,3,paper,l,0,2.291,.043,.151)
 partition.box(0,.201,0,4.427,.467,.126,paper,M.PLANK,31)
 const panel=q.sub(3.707,-5.647)
 glazing(panel,0,1.714,.362,3.052,1,paper,l,0,2.299,.052,.179)
 panel.box(0,.159,0,1.748,.384,.107,paper,M.PLANK,31)
 q.box(.727,1.546,-5.647,.383,3.101,.147,paper,M.STUCCO,31)
 q.box(catEntry,2.625,-5.647,entryWidth+.067,.776,.158,paper,M.STUCCO,31)
 sign(q,catEntry,2.572,-5.554,1.641,.166,'KITTEN LOUNGE',0x223743,'Sans',640,4)
}
export function catRoom(q,l){
 if(!l)return
 room(q,l)
 window(q,l)
 catWindow(q,l)
 vestibule(q,l)
 desk(q,l)
 lounge(q,l)
}
export function catWalls(q,g){
 const block=(x,X,d,D)=>g.rect(q,(x+X)/2,-(d+D)/2,X-x,D-d,.042)
 catDoors(q,0,g)
 block(-catHalf,-side,0,catDepth)
 block(side,catHalf,0,catDepth)
 block(-catHalf,catHalf,depth-.113,catDepth)
 block(-side,.712,-.069,.439)
 block(.386,.689,.082,5.664)
 block(4.033,side,.011,entryDepth+.116)
 block(.628,.954,entryDepth-.117,entryDepth+.147)
 block(2.817,side,entryDepth-.091,entryDepth+.136)
 block(.556,.903,5.557,5.721)
 block(2.845,side,5.552,5.74)
 block(-3.635,.463,.211,2.845)
 block(-2.716,-.445,2.811,3.357)
 desk(q,0,g)
 lounge(q,0,g)
}
