// @ts-check
// The brown information plaque, green parking arrow and two different
// receptacles sit in the gap between the trees at the Cambridge entrance.
/** @import {Frame} from './mesh.js' */
/** @import {Placement,Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {aggregateBin} from './calYaleEastDetail.js'
const bronze=0x935d3b,offWhite=0xf1e6cd,green=0x326653,silver=0xa2a39b
const bin=[198.164,-110.201],box=[197.535,-109.874],post=[199.194,-109.816]
const notice=/** @type {const} */([200.925,-109.933,-.047])
const info=/** @type {const} */([202.311,-110.101,.024])

/** @param {Frame} p @param {Detail} l */
function arrow(p,l){
 p.pole(0,0,.185,2.728,.032,silver,M.METAL,.032,8)
 p.box(0,2.593,.074,.671,.706,.046,green,M.METAL)
 p.front(0,2.593,.101,.645,.671,offWhite,M.METAL)
 if(l){
  sign(p,-.123,2.674,.111,.262,.426,'P',green,'Sans',745,2)
  sign(p,0,2.356,.11,.524,.091,'PARKING',green,'Sans',722,2)
  p.front(.158,2.691,.114,.167,.064,green,M.MATTE)
  for(let s of [-1,1])p.beam([.048,2.691,.123+s*.006],[.14,2.691+s*.086,.123+s*.006],.047,.011,green,M.METAL)
  for(let h of [2.308,2.877])p.disk(0,h,.112,.012,.014,silver,M.CHROME)
 }
}
/** @param {Frame} p @param {Detail} l */
function board(p,l){
 for(let x of [-.543,.543])p.box(x,.822,0,.068,1.272,.064,0xa69980,M.METAL,31)
 p.box(0,1.007,.071,1.36,.866,.076,offWhite,M.METAL)
 p.front(0,1.007,.114,1.321,.829,bronze,M.MATTE)
 if(!l)return
 for(let x of [-.539,.539]){
  p.disk(x,1.298,.116,.086,.086,offWhite,M.METAL)
  p.disk(x,1.298,.124,.071,.071,bronze,M.MATTE)
  sign(p,x,1.294,.131,.062,.102,x<0?'i':'2',offWhite,'Sans',655)
  for(let h of [.65,1.179])p.disk(x,h,.119,.012,.012,silver,M.METAL)
 }
 sign(p,0,1.294,.118,.766,.069,'CITY OF PALO ALTO',offWhite,'Sans',622,2)
 sign(p,0,1.117,.119,1.084,.082,'PUBLIC PARKING  /  MAX. 2 HRS',offWhite,'Sans',620,2)
 sign(p,0,1.041,.119,.735,.067,'AND PERMIT PARKING',offWhite)
 p.front(0,.982,.118,1.064,.008,offWhite,M.MATTE)
 for(let [j,text]of ['PARK IN MARKED STALLS ONLY','KEEP ACCESS AISLES CLEAR','OBSERVE POSTED TIME LIMITS','PARK HEAD IN ONLY'].entries()){
  const w=[.926,.814,.871,.664][j]
  p.front(-.557,.927-j*.074,.119,.024,.022,offWhite,M.MATTE)
  sign(p,-.519+w/2,.927-j*.074,.12,w,.058,text,offWhite,'Sans',603,2,false,true)
 }
}
/** @param {Frame} q @param {Detail} l */
function papers(q,l){
 const blue=0x3b91b1
 q.box(0,.23,0,.486,.155,.444,0x315574,M.METAL)
 q.box(0,.645,0,.456,.755,.438,blue,M.METAL)
 q.box(0,1.018,0,.487,.043,.463,0x4699bc,M.METAL)
 q.front(0,.736,.224,.321,.426,0x294255,M.WINDOW)
 if(!l)return
 q.front(0,.735,.221,.363,.487,0x70baca,M.MATTE)
 q.front(0,.406,.222,.354,.113,0xdce1ca,M.METAL)
 q.box(0,.968,.254,.244,.027,.059,silver,M.METAL)
 q.front(0,.733,.231,.266,.356,0xabaaa2,M.MATTE)
 for(let j=0;j<5;j++)q.front(0,.807-.022*j,.235,.225-.01*j,.008,0x525a56,M.MATTE)
 q.front(-.047,.646,.234,.121,.093,0x657570,M.MATTE)
}
/** @param {Frame} p @param {Detail} l */
export function lotSigns(p,l){
 arrow(p.sub(post[0],post[1],-.094),l)
 board(p.sub(...notice),l)
 aggregateBin(p,l,null,bin[0],bin[1])
 papers(p.sub(box[0],box[1],-.065),l)
 const q=p.sub(...info)
 q.pole(0,0,.201,1.631,.024,silver,M.METAL,.021,7)
 q.box(0,1.617,.035,.228,.419,.03,offWhite,M.METAL)
 q.front(0,1.617,.055,.213,.399,bronze,M.MATTE)
 if(l)for(const [j,t]of ['NO','BACK','IN','STALLS'].entries())
  sign(q,0,1.741-.083*j,.06,.174,.058,t,offWhite,'Narrow',640)
 for(const [x,z,a] of [[183.059,-114.811,1.12],[213.424,-115.825,-.897]]){
  const t=p.sub(x,z,a)
  t.pole(0,0,.145,1.97,.035,silver,M.METAL,.034,7)
  t.box(0,1.961,.047,.333,.442,.026,offWhite,M.METAL)
  if(!l)continue
  t.front(0,1.953,.065,.316,.408,0x335785,M.MATTE)
  sign(t,0,2.031,.07,.246,.213,'P',offWhite,'Sans',705)
  sign(t,0,1.865,.07,.283,.071,'RESERVED',offWhite)
 }
}
/** @param {Placement} p @param {Obstacles} g */
export function signWalls(p,g){
 for(const [x,z]of [info,post,[183.059,-114.811],[213.424,-115.825]])g.post(p,x,z,.067)
 g.rect(p.sub(...notice),0,.06,1.369,.133,.042)
 g.post(p,bin[0],bin[1],.323)
 g.rect(p,box[0],box[1],.467,.452,.033)
}
