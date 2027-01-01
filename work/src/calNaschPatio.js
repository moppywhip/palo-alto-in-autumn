// @ts-check
// A covered dining room in the former parking lane on Birch. Keep
// the long curb side open so diners and walkers can pass each other.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Patio} from '../types/patios.js' */
import {pi,M} from './palette.js'
import {pic,textFit} from './atlas.js'
import {glass} from './display.js'
import {patio} from './calAshPatios.js'

export const street=117.437,curb=119.674,start=-81.815,end=-69.192,level=.151
const mid=(start+end)/2,centre=(street+curb)/2,width=curb-street,len=end-start
const trim=0x272933,panel=0x535968,iron=0x393d4a,tie=0x8c8d91,enameled=0xe5e0d5
const style=/** @type {const} */({table:0x8a4f36,legs:0x34292a,seat:'rail',cloth:true,course:'schnitzel',vase:0x374242})
/** @type {Patio[]} */
export const naschTables=[
 {name:'Naschmarkt',base:level,style:{...style,chairs:[0x744631,0x48352e]},rows:[
  [118.163,-80.464,0,5,5],[118.183,-78.026,.015,5,0],
  [118.142,-75.534,0,5,1],[118.179,-72.978,-.021,5,5],[118.164,-70.556,0,5,0]
 ]},
 {name:'Naschmarkt',base:.16,style:{...style,chairs:[0x764832]},rows:[
  [122.266,-77.23,.027,5,0],[122.286,-70.59,0,5,5]
 ]}
]

/** @param {CanvasRenderingContext2D} c @param {number} x @param {number} y @param {number} d @param {string} stripe */
function crest(c,x,y,d,stripe){
 c.save()
 c.translate(x,y);c.scale(d,d)
 c.fillStyle='#bd2530'
 c.beginPath()
 c.moveTo(-.46,-.5);c.lineTo(.46,-.5)
 c.quadraticCurveTo(.466,.294,0,.52)
 c.quadraticCurveTo(-.466,.294,-.46,-.5)
 c.fill()
 c.fillStyle=stripe
 c.fillRect(-.049,-.52,.098,1.057)
 c.fillRect(-.47,-.177,.943,.102)
 c.restore()
}
const emblem=()=>pic('Birch Naschmarkt parklet shields',192,202,
 /** @param {CanvasRenderingContext2D} c */ c=>{
  crest(c,96,101,184,'#292933')
 })
const plaque=()=>pic('Birch Naschmarkt end signs',880,228,
 /** @param {CanvasRenderingContext2D} c */ c=>{
  c.fillStyle='#15141b';c.fillRect(0,0,880,228)
  crest(c,78,100,128,'#361e28')
  textFit(c,'NASCHMARKT',499,86,689,102,'Sans',579,'#fff5e9',2)
  textFit(c,'NEW AUSTRIAN CUISINE',499,170,691,41,'Sans',680,'#ffebdb',7)
 })
/** @param {Frame} q @param {number} w @param {number} y */
export function naschSign(q,w,y){
 q.box(0,y,.059,w+.026,w*.267,.117,trim,M.METAL)
 q.front(0,y,.123,w,w*.26,0xfffaff,M.SIGN,plaque())
}
/** @param {Frame} q @param {number} w @param {Detail} l @param {boolean} rear */
function screen(q,w,l,rear=false){
 q.box(0,.601,0,w,.887,.074,panel,M.METAL,15)
 q.box(0,rear?1.047:1.052,0,w+.035,.055,.116,tie,M.METAL,31)
 glass(q,0,w,1.069,2.251,.013,.234)
 if(!l)return
 // The clear screen is visible from both the dining side and the street.
 glass(q.sub(0,0,pi),0,w-.017,1.082,2.24,.009,.201)
 q.box(0,.195,.039,w-.012,.069,.028,iron,M.METAL,31)
 if(rear)for(const x of [-1.493,-.525,.525,1.493]){
  q.box(x,1.633,-.033,.031,1.18,.064,tie,M.METAL,15)
  for(let y of [1.154,1.953,2.151])q.disk(x,y,.024,.012,.012,enameled,M.METAL,6)
 }
}
/** @param {Frame} q @param {Detail} l */
function face(q,l){
 for(const s of [-1,1]){
  const w=len/2-.562
  const p=q.sub(s*(w/2+.562),0)
  screen(p,w,l,true)
  p.front(0,.642,.043,.603,.644,0xffffff,M.SIGN,emblem())
 }
 const gate=q.sub(0,-.027)
 gate.box(0,.612,0,1.076,.87,.052,0x282931,M.METAL)
 for(const x of [-.534,.534])gate.box(x,.605,.053,.052,.901,.061,enameled,M.METAL)
 for(const y of [.184,1.031])gate.box(0,y,.057,1.098,.054,.058,enameled,M.METAL)
 if(l){
  for(let i=-4;i<=4;i++)gate.box(i*.107,.612,.047,.021,.819,.023,enameled,M.METAL,15)
  gate.box(.029,.676,.091,.448,.123,.043,tie,M.METAL)
  for(let y of [.704,.651])gate.front(.026,y,.118,.368,.029,0x424242)
 }
 naschSign(q.sub(0,.046),2.533,2.426)
}
/** @param {Frame} f @param {Detail} l */
export function parklet(f,l){
 const q=f.sub(street,mid,pi/2)
 face(q,l)
 for(const [z,a]of [[start,pi],[end,0]]){
  const endPanel=f.sub(centre,z,a)
  screen(endPanel,width-.103,l)
  naschSign(endPanel.sub(0,.021),2.093,2.184)
 }
 // Beams either side of the clear pitched cover extend past the uprights.
 f.box(centre,2.555,mid,.138,.079,len+.341,iron,M.METAL)
 for(const x of [street,curb]){
  f.box(x,2.266,mid,.116,.119,len+.287,trim,M.METAL)
  const outer=x===street?x-.113:x+.113
  f.beam([outer,2.299,mid],[centre,2.59,mid],.036,len+.27,0x65727a,M.TIN)
  for(const z of [start,start+3.151,mid,end-3.151,end]){
   f.box(x,1.234,z,.091,2.212,.089,iron,M.METAL,15)
   f.beam([x,2.254,z],[centre+(x===street?-.022:.022),2.531,z],.081,.079,iron,M.METAL)
   if(!l)continue
   f.box(x,.225,z,.111,.15,.119,tie,M.METAL,31)
   f.box(x,2.036,z,.099,.147,.122,tie,M.METAL,15)
   f.beam([x,2.059,z],[x+(centre-x)*.374,2.366,z],.052,.046,iron,M.METAL)
  }
 }
 if(l){
  for(const [,z]of naschTables[0].rows){
   f.pole(118.216,z,2.216,.211,.016,iron,M.METAL,.016,5)
   f.pole(118.216,z,2.141,.118,.169,0x632f26,M.METAL,.062,9)
   f.pole(118.216,z,2.119,.031,.122,0xffda8c,M.GLOW,.133,9)
  }
  for(const z of [start+.093,end-.092,mid-2.933,mid+2.933]){
   f.pole(117.162,z,.005,.91,.047,0xe0dee0,M.METAL,.043,7)
   f.pole(117.162,z,.012,.067,.107,trim,M.METAL,.092,8)
   f.pole(117.162,z,.688,.109,.048,0xf1d195,M.METAL,.046,7)
  }
 }
 for(const p of naschTables)patio(p,f,l,null)
}
/** @param {Placement} f @param {Obstacles} g */
export function patioWalls(f,g){
 g.rect(f,street,mid,.101,len,.042)
 for(const z of [start,end])g.rect(f,centre,z,width,.112,.04)
 for(const z of [start+3.151,mid,end-3.151])g.post(f,curb,z,.075)
 for(const z of [start+.093,end-.092,mid-2.933,mid+2.933])g.post(f,117.162,z,.069)
 for(const p of naschTables)patio(p,f,0,g)
}
