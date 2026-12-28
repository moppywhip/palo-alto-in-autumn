// Gott's Roadside at Los Trancos Lane. Use the Village axes throughout.
// The entrance, side bar and soft serve window share one view inside.
import {M,pi,cos,sin,min,max,tint,rng} from './palette.js'
import {village,redwoodWell,arcadeGrade} from './villagePlan.js'
import {down} from './mesh.js'
import {sign,pic,textFit} from './atlas.js'
import {glazing,glass} from './display.js'
import {swingPair} from './doors.js'
import {boarding} from './villageRoom.js'
import {litWord} from './villageRoadsideRoof.js'
import {gotts,middle,face,entry,back,flank,join,bend,rearCorner,spots,beams} from './villageRoadsidePlan.js'
import {grillTables} from './villageRoadsideTables.js'
import {barAndKitchen,serviceWindow} from './villageRoadsideService.js'
const ivory=0xf4eee1,shell=0xfff8eb,pewter=0x92928d,maple=0xd7ab72,brass=0xae824f,
      cedar=0xb88054,umber=0x6c4830,coal=0x252320,iron=0x363534,red=0xc42018,
      steel=0x9a9e9b,stone=0x978d84,silver=0xc2c1b7,blue=0x466263
const end=gotts.hi
const windowPrint=()=>pic('roadside-handwriting',544,268,(c,w,h)=>{
 c.fillStyle='#fcf8ea'
 for(const [j,t]of ['GOTT’S','ROADSIDE'].entries())
  textFit(c,t,w/2,83+j*92,417,j?53:112,'Sans',870,'#fdf9ed',j?10:1)
 c.strokeStyle='#fff9e8';c.lineWidth=5;c.strokeRect(13,13,w-26,h-26)
})
const hours=()=>pic('roadside-door',237,316,(c,w,h)=>{
 c.fillStyle='#fdfaf4';c.fillRect(0,0,w,h)
 c.strokeStyle='#b52920';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12)
 textFit(c,'GOTT’S',w/2,55,w-49,45,'Sans',840,'#272522',4)
 for(const [j,t]of ['ROADSIDE','PALO ALTO','OPEN DAILY','COME ON IN','GOTTS.COM'].entries())
  textFit(c,t,w/2,96+j*43,j===2?177:159,j===2?24:17,'Sans',j===1?510:780,j===2?'#bb3623':'#3e3c37',2)
})
function well(f,l){
 const q=f.sub(...redwoodWell)
 q.flat(0,.008,0,1.553,1.546,0x594331,M.SOIL)
 const r=rng(1803)
 for(let i=0;i<4;i++){
  const w=q.sub(0,0,i*pi/2)
  w.box(0,.073,.735,1.471,.148,.087,0x604130,M.PLANK)
  w.box(.018,.161,.733,1.562,.045,.121,0x95623b,M.PLANK)
  if(!l)continue
  for(let j=-4;j<=4;j++){
   w.box(.148*j,.025,.667,.023,.026,.068,iron,M.METAL)
   w.pole(.148*j,.737,.184,.007,.009,iron,M.METAL,.009,6)
  }
  if(l===2)for(let j=0;j<66;j++){
   const u=r.b(-.68,.68),z=r.b(.463,.686)
   if(u*u+z*z<.368)continue
   w.sub(u,z,r()*pi).box(0,.02,0,r.b(.043,.103),r.b(.01,.029),r.b(.017,.036),r.pick([0x89502d,0x503529,0x744b37,0x96664d,0x533427]),M.BARK)
  }
 }
}
function storefront(f,l){
 const r=gotts.opening/2,t=entry-r,u=entry+r,z=face
 const q=f.sub(entry,face-gotts.recess)
 swingPair(q,l,null,gotts.opening,2.16,shell,steel)
 glass(q,0,gotts.opening,2.177,2.428,0,.239)
 q.box(0,2.429,0,gotts.opening+.07,.091,.135,ivory,M.METAL)
 q.flat(0,.019,-.571,1.959,.953,0x443e39,M.FABRIC)
 q.flat(0,.014,.338,gotts.opening,.645,0xb0aaa0,M.STONE)
 for(const side of [-1,1]){
  const x=entry+side*(r+.068)
  f.box(x,1.212,z-.256,.137,2.428,.763,shell,M.PLANK)
  f.box(x,1.238,z+.114,.173,2.47,.082,ivory,M.PLANK)
 }
 const h=2.408
 for(const [a,b,n,sill] of [[join+.03,t-.153,3,.368],[u+.152,68.115,1,.177],[68.234,81.826,8,.786],[86.433,end-.08,2,.641]]){
  const x=(a+b)*.5,w=b-a
  f.box(x,sill/2,z,w,sill,.164,ivory,M.PLANK)
  f.box(x,sill,z,w+.03,.072,.252,shell,M.PLANK)
  f.box(x,.067,z+.065,w,.134,.053,pewter,M.METAL)
  glazing(f,x,w,sill+.019,h,n,shell,l,z,0,.071,.153)
  if(l===2)for(let j=.128;j<w-.057;j+=.144)f.box(a+j,sill*.53,z+.088,.012,sill*.861,.014,0xc4baaa,M.PLANK)
 }
 for(let x of [join,68.176,81.855,86.416,end-.032])f.box(x,1.253,z,.141,2.506,.241,shell,M.PLANK)
 boarding(f,(join+end)*.5,2.748,z,end-join,.688,ivory,.207,.155)
 f.box((join+end)*.5,h,z,end-join,.124,.324,shell,M.PLANK)
 // The storefront at the east end returns to the bank under the gallery.
 const stop=f.sub(end-.054,z,pi/2)
 boarding(stop,1.165,1.48,0,2.41,2.96,ivory,.124,.161)
 stop.box(1.155,.081,.067,2.312,.162,.034,pewter,M.METAL)
 const H=flank(bend),length=Math.hypot(join-bend,face-H)
 const side=f.sub(bend,H,Math.atan2(face-H,join-bend))
 const split=length*(rearCorner-bend)/(join-bend)
 boarding(side,split*.5,1.707,0,split,3.414,ivory,.156,.172)
 boarding(side,(split+length)/2,.287,0,length-split,.574,ivory,.156,.172)
 glazing(side,(split+length)/2,length-split-.067,.602,2.332,4,shell,l,.002,0,.075,.209)
 side.box((split+length)/2,.581,0,length-split,.079,.246,shell,M.PLANK)
 boarding(side,(split+length)/2,2.963,0,length-split,1.266,shell,.164,.189)
 side.box(length*.5,.108,.081,length,.216,.046,ashBase,M.METAL)
 litWord(side,6.289,2.52,.187,3.124,l)
 if(l){
  f.front(67.378,1.557,z+.034,.266,.362,0xffffff,M.SIGN,hours())
  f.front(87.307,1.514,z+.019,1.067,.536,ivory,M.SIGN,windowPrint())
  for(const a of [t-.563,u+.537])for(let j=0;j<2;j++)f.front(a,1.237+j*.074,z+.024,.58,.014,0xf8f4e7,M.MATTE)
  sign(q,0,2.308,.044,.449,.137,'65',ivory,'Sans',777,6)
 }
 well(f,l)
}
const ashBase=0x70685d
export function roadsideFront(b,l){
 const f=village(b,arcadeGrade)
 storefront(f,l)
 serviceWindow(f,l)
}
// The diagonal continues through the floor and the left end of the bar.
// Cut the floor into non-overlapping polygons where one room turns.
function shellWalls(f,l){
 const x=(join+end)*.5
 f.flat(x,0,(face+back)*.5,end-join-.012,face-back,stone,M.CONCRETE)
 const p=(x,z)=>f.p(x,0,z)
 f.b.quad(p(rearCorner,flank(rearCorner)), p(join+.006,face),p(join+.006,back),p(rearCorner,back),stone,M.CONCRETE)
 const rear=f.sub(rearCorner,back),w=end-rearCorner
 rear.box(w/2,1.946,-.021,w,3.893,.133,ivory,M.PLANK)
 const cut=f.sub(rearCorner,flank(rearCorner),-pi/2),run=flank(rearCorner)-back
 cut.box(run*.5,1.858,-.031,run+.048,3.713,.129,ivory,M.PLANK)
 const east=f.sub(end-.025,back,pi/2)
 east.box((face-back)*.5,1.908,0,face-back,3.816,.125,shell,M.PLANK)
 for(let s of [rear,east]){
  let W=s===east?face-back:w
  s.box(W/2,.069,.06,W,.138,.073,pewter,M.METAL)
  if(l===2)for(let u=.152;u<W;u+=.147)s.box(u,1.681,.079,.013,3.266,.021,0xcac1b1,M.PLANK)
 }
 if(l===2){
  for(let j=0;j<8;j++){
   let z=70.141+j*1.53,t=max(join-(face-z)*.46,58.912)
   f.flat((end+t)*.5,.002,z,end-t-.324,.009,0x756c65,M.STONE)
  }
  for(let i=0;i<16;i++)f.flat(61.947+i*1.803,.003,(back+face)*.5,.011,face-back-.028,0x766c66,M.STONE)
 }
}
const peak=75.843
const ht=z=>3.644-(z>=peak?.134:.118)*Math.abs(z-peak)
function ceiling(f,l){
 const r=rng(652024)
 for(const z of [back-.11,face+.052]){
  const wall=z<peak?56.371:61.426
  const bottom=ht(z),Z=ht(peak)
  const P=(x,z)=>f.p(x,ht(z),z)
  f.b.quad(P(wall,z),P(wall,peak),P(end,peak),P(end,z),ivory,M.PLANK,down)
  if(l===2)for(let i=0;i<36;i++){
   let d=(z-peak)/36,t=peak+d*(i+.5),a=max(wall,join-.461*(face-t)-.181)
   f.box((a+end)*.5,ht(t)-.012,t,end-a,.021,Math.abs(d)-.007,tint(shell,r.b(.943,1.032)),M.PLANK,47)
  }
 }
 // Follow the return over the wedge on Valley Way.
 f.b.tri(f.p(61.46,ht(face),face),f.p(61.46,ht(peak),peak),f.p(58.767,ht(peak),peak),ivory,M.PLANK,down)
 for(const x of beams){
  for(const z of [back,face]){
   const u=x<join&&z===face?flank(x)+.04:z
   f.beam([x,ht(peak)-.093,peak],[x,ht(u)-.093,u],.237,.138,shell,M.PLANK)
  }
  const z1=x<join?flank(x):face
  f.box(x,2.792,(back+z1)/2,.166,.196,z1-back,shell,M.PLANK)
  f.box(x,3.163,peak,.137,.757,.189,ivory,M.PLANK)
  for(const d of [-1,1])f.beam([x,3.39,peak+d*1.166],[x,2.869,peak+d*2.673],.137,.153,ivory,M.PLANK)
  if(l)for(let v of [-.108,.108])for(let t of [-1,1]){
   const q=f.sub(x+v,peak+t*1.837,v>0?-pi/2:pi/2)
   q.box(0,2.809,0,.368,.073,.017,pewter,M.METAL)
   if(l===2)for(const j of [-1,1])q.disk(.119*j,2.809,.014,.014,.014,iron,M.METAL,6)
  }
 }
 for(let s of [-1,1]){
  const z=peak+s*.337
  f.pipe([61.437,3.216,z],[89.857,3.216,z],.249,ivory,M.METAL,.249,l?16:9)
  if(l)for(let i=0;i<(l===2?145:21);i++){
   const j=61.472+i*(l===2?.196:1.326)
   f.pipe([j,3.216,z],[j+.017,3.216,z],.256,i%9?0xd5cfc2:silver,M.METAL,.255,12,false)
  }
 }
 for(let [i,x] of beams.entries())if(i<8){
  const u=x+.306,Z=min(80.77,flank(u)-.123)
  f.box(u,2.697,(70.141+Z)*.5,.055,.06,Z-70.141,coal,M.METAL)
  for(let z of [70.529,(70.529+Z)*.5,Z-.186])f.pipe([u,2.694,z],[u,ht(z),z],.012,coal,M.METAL,.012,5)
 }
 for(const [x,z,h]of spots){
  if(z>=flank(x))continue
  f.pole(x,z,h,.173,.065,coal,M.METAL,.065,7)
  f.pole(x,z,h-.009,.013,.052,0xffe0a7,M.GLOW,.052,8)
  f.pole(x,z,h+.172,max(.042,2.514-h),.017,coal,M.METAL,.015,5)
 }
 for(let x of [63.07,69.342,74.938,81.593,87.72]){
  const z=76.644
  f.pole(x,z,2.544,.704,.024,coal,M.METAL,.017,6)
  f.pole(x,z,2.433,.174,.126,iron,M.METAL,.178,9)
  for(let j=0;j<3;j++){
   const q=f.sub(x,z,j*2*pi/3+x*.63)
   q.beam([.078,2.509,0],[.993,2.544,.088],.028,.16,iron,M.METAL)
  }
 }
}
export function roadsideRoom(b,l){
 const f=village(b,arcadeGrade+.012)
 shellWalls(f,l);ceiling(f,l)
 grillTables(f,l);barAndKitchen(f,l)
}
