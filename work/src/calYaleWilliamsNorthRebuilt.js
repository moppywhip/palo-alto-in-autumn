// A new two-storey house replaces the low white cottage and two
// outbuildings in the municipal footprint. In the 2026 overhead view
// one roof spans the house and first shed. The second is now a yard.
import {M,pi,rng} from './palette.js'
import {apron,site} from './calAshPlan.js'
import {gable} from './calYaleSouthRakes.js'
import {cottageDoor,postLight,stovepipe} from './calOxfordNorthJoinery.js'
import {downpipe} from './calAshMasonry.js'
import {fence} from './calYaleEastBlockDetail.js'
import {bush,tuft} from './garden.js'
import {facet} from './willowApproachCraft.js'

const base=apron(),ap=apron(),back=apron()
const linen=0xe5e1d7,brass=0xd6bc91,coal=0x414242,mist=0x6c797a,stone=0xbdb3a2,glass=0x647b87
const west=f=>f.sub(-396.943,-94.488,pi/2+.00686)
const W=5.782,D=12.537,rear=5.226,entry=1.573
base.slab(-403.818,-384.214,-98.436,-90.154,0x928970,M.SOIL,.14)
base.slab(-403.92,-396.393,-96.817,-95.399,0xb6ad9e,M.CONCRETE,.158)
base.slab(-398.654,-396.794,-96.878,-95.314,stone,M.LIMESTONE,.263)
base.slab(-402.629,-398.381,-94.423,-91.469,0x8a8942,M.GRASS,.153)
ap.slab(-384.363,-378.146,-98.209,-90.47,0x9a896b,M.GRAVEL,.148)
back.slab(-378.551,-374.711,-95.126,-90.216,0xae977e,M.BRICKWALK,.151)
back.slab(-378.572,-377.022,-97.196,-94.822,0xaca696,M.CONCRETE,.158)
function light(q,l,x,y,w,h,n=1){
 const a=q.sub(x,.055,0,y),step=w/n
 a.box(0,0,0,w+.081,h+.109,.108,coal,M.METAL,29)
 for(let i=0;i<n;i++){
  const X=(i+.5-n/2)*step
  a.front(X,0,.057,step-.055,h-.055,glass,M.WINDOW)
  if(l){
   if(i)a.box(X-step/2,0,.067,.053,h,.069,coal,M.METAL,13)
   a.front(X,h*.214,.063,step-.081,h*.083,0x9c9585,M.BLINDS)
   a.box(X,.036,.07,step-.043,.048,.051,coal,M.METAL,61)
  }
 }
 a.box(0,-h/2-.073,.009,w+.176,.07,.179,stone,M.LIMESTONE)
}
function lower(q,l){
 q.box(0,1.495,-D/2,W,2.964,D,linen,M.STUCCO,13)
 q.box(0,.201,-D/2,W+.031,.337,D+.049,stone,M.LIMESTONE,31)
 gable(q,l,W,entry+.249,3.019,4.157,{
  c:mist,side:linen,m:M.STUCCO,trim:coal,roof:M.TIN,over:.218,rake:.277,back:false,base:2.975
 })
 light(q,l,.643,1.676,2.669,1.78,2)
 light(q,l,2.438,1.681,.476,1.787)
 cottageDoor(q,l,-1.692,.273,0x875f43,1.137,coal,.481)
 postLight(q,l,-.862,2.458)
 // The projecting dark canopy at the side of the front gable has
 // exposed brackets and a small brass plate below the return.
 const t=q.sub(-1.681,0)
 facet(t,[-1.136,.014,1.136,.014,1.136,1.142,-1.136,1.142],(_,z)=>2.912-.219*z,coal,M.TIN,.102,coal)
 t.box(0,2.611,1.148,2.311,.108,.094,coal,M.METAL)
 if(l)for(let s of [-1,1])t.beam([s*.964,2.227,.051],[s*.964,2.651,.745],.071,.067,coal,M.METAL)
 t.box(-.843,1.121,.068,.261,.183,.069,brass,M.METAL)
}
function house(f,l){
 const q=west(f)
 lower(q,l)
 const d=D-entry,upper=q.sub(0,-entry)
 upper.box(0,4.468,-d/2,W,2.982,d,linen,M.STUCCO,13)
 upper.box(0,3.088,-d/2,W+.058,.176,d+.053,0xb7aa97,M.PLANK,31)
 upper.box(0,4.572,.047,3.157,2.923,.115,brass,M.CLAP,29)
 for(const s of [-1,1])light(upper.sub(0,.103),l,s*.686,4.874,1.068,1.688)
 gable(upper,l,W,d+rear,6.093,7.204,{
  c:mist,side:brass,m:M.CLAP,trim:coal,roof:M.TIN,over:.281,rake:.399,base:5.954,rear:d+rear+.399
 })
 for(const s of [-1,1]){
  const side=q.sub(s*W/2,-D/2,-s*pi/2)
  light(side,l,-4.151*s,1.772,1.88,1.296,2)
  light(side,l,-1.133*s,1.793,1.711,1.341,2)
  light(side,l,2.762*s,2.106,1.344,.679)
  light(side,l,-3.024*s,4.692,1.147,1.558)
  light(side,l,.489*s,4.847,1.782,1.144,2)
  light(side,l,3.695*s,4.751,1.106,1.249)
  downpipe(q,l,s*2.748,2.87,.126,coal)
 }
 if(l)for(let i=0;i<4;i++)q.flat(-1.607,.161,2.44+i*1.182,1.37,.023,0x8e8072,M.CONCRETE)
}
function border(f,l,g){
 const q=west(f)
 if(g)g.rect(q,0,-D*.5,W,D,.045)
 fence(f,l,g,-403.233,-97.866,-392.774,-98.001,1.184,0x907261,.132,.026)
 if(g)return
 const r=rng(44409)
 for(let i=0;i<15;i++){
  const x=r.b(-403.478,-397.818)
  const z=i%2?r.b(-91.86,-90.631):r.b(-97.606,-97.197)
  bush(f,x,.139,z,r.b(.296,.586),r.b(.428,.978),
   r.pick([0x5b7334,0x5c6637,0x8e8f49]),r,l?2:1)
 }
 for(let i=0;i<9;i++)tuft(f,r.b(-403.538,-402.571),.132,r.b(-95.056,-91.823),.568,.431,0x7f6c42,r)
}
export const highHouse=site(44409,(f,l)=>{house(f,l);border(f,l)},(f,g)=>border(f,0,g),base)
function wing(f,l,g){
 const q=west(f).sub(0,-D)
 if(g){
  g.rect(q,0,-rear*.5,W,rear,.045)
  return
 }
 q.box(0,2.986,-rear/2,W,5.948,rear,linen,M.STUCCO,14)
 q.box(0,3.088,-rear/2,W+.058,.176,rear-.066,0xb7aa97,M.PLANK,29)
 q.box(0,.201,-rear/2,W+.031,.337,rear-.056,stone,M.LIMESTONE,31)
 const a=q.sub(0,-rear,pi)
 cottageDoor(a,l,1.741,.173,0x766453,.99,coal,.485)
 light(a,l,-1.136,1.687,2.497,1.637,2)
 postLight(a,l,.973,2.021)
 for(let s of [-1,1]){
  light(a,l,s*1.43,4.852,1.284,1.428,2)
  downpipe(a,l,s*2.708,5.883,.131,coal)
  const b=q.sub(s*W/2,-rear*.5,-s*pi/2)
  light(b,l,-.161,1.812,2.136,1.468,2)
  light(b,l,.593,4.572,1.135,1.169)
 }
 stovepipe(a,l,1.426,-2.131,6.381,.915,0x676d71,true)
}
export const highRear=site(66446,(f,l)=>wing(f,l),(f,g)=>wing(f,0,g),ap)
function patio(f,l,g){
 fence(f,l,g,-378.974,-97.744,-374.658,-97.831,1.739,0x775339,.133,.018)
 fence(f,l,g,-374.592,-97.793,-374.674,-93.614,1.747,0x886548,.138,.017)
 if(g){
  g.rect(f,-375.427,-94.675,.722,1.41,.096)
  return
 }
 f.box(-375.427,.424,-94.675,.722,.546,1.41,0x998572,M.LIMESTONE,31)
 const r=rng(66447)
 for(let i=0;i<3;i++)bush(f,-375.442,.695,-95.136+i*.458,.393,.588,
  r.pick([0x5c6e3d,0x646534]),r,l?2:1)
 if(l)for(let i=0;i<4;i++)f.flat(-377.43+i*.624,.155,-92.646,.018,3.52,0x8c7761,M.BRICKWALK)
}
export const lowCourt=site(66447,(f,l)=>patio(f,l),(f,g)=>patio(f,0,g),back)
