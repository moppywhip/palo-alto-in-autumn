// Two separate dark garage doors facing Williams. The paired frontage
// projects past the central hall, covered by two short hip roofs.
import {M,pi,rng} from './palette.js'
import {apron,site,solids} from './calAshPlan.js'
import {hip,sash,postLight,stovepipe} from './calOxfordNorthJoinery.js'
import {sectional} from './calYaleSouthRear.js'
import {pane,downpipe} from './calAshMasonry.js'
import {bush,tuft} from './garden.js'
import {fence,cart,vehicles} from './calYaleEastBlockDetail.js'
import {hedge} from './calYaleLots.js'

const mist=0xc2bdb4,timber=0x442d25,gray=0x76675d,paper=0xe5e3d5,
 glass=0x597278,leaf=0x476033,shutter=0x372e2b,flat=0xb3ab98
const yard=apron()
yard.slab(-424.712,-420.632,-23.787,-18.932,flat,M.CONCRETE,.146)
yard.slab(-424.921,-420.593,-40.973,-36.157,flat,M.CONCRETE,.146)
yard.slab(-426.472,-420.603,-30.723,-29.148,0x9d9285,M.CONCRETE,.149)
yard.slab(-426.592,-424.909,-31.268,-28.502,0xab9e8e,M.STONE,.152)
yard.slab(-425.475,-423.245,-35.824,-31.703,0x68523b,M.SOIL,.139)
yard.slab(-425.456,-423.019,-28.031,-24.134,0x725f49,M.SOIL,.138)
yard.slab(-438.002,-433.728,-41.369,-18.808,0x9c8d76,M.GRAVEL,.14)
const parked=vehicles([-416.871,-29.939,pi/2+.011,0,6])
function wallLeaf(q,l,x){
 const r=q.sub(x,.044,0,4.107)
 r.box(0,0,0,.375,1.623,.093,shutter,M.PLANK,29)
 if(l){
  r.box(0,.003,.053,.293,1.517,.043,0x332b27,M.PLANK,29)
  for(let i=0;i<15;i++)r.front(0,-.719+i*.102,.083,.274,.051,0x534237,M.PLANK)
 }
}
function returns(f,l){
 for(let s of [-1,1]){
  const north=s<0,x=north?-424.637:-424.453,v=north?-38.513:-21.422
  const q=f.sub(x,v,-pi/2-.01)
  q.box(0,2.701,-2.633,5.571,5.402,5.269,mist,M.STUCCO,15)
  hip(q.sub(0,-2.724),l,6.118,6.344,5.494,6.671,gray,paper,.823)
  sectional(q.sub(.014,.087,0,.14),l,4.708,2.239,timber,0xcdc6b8,8,4)
  q.box(.04,2.932,.126,.201,.124,.163,0xdbcca5,M.GLOW)
  sash(q,l,.008,4.116,1.164,1.527,1,.281,paper)
  for(let k of [-1,1])wallLeaf(q,l,k*.829)
  downpipe(q,l,-s*2.594,5.358,.116,paper)
  const outer=q.sub(-s*2.785,-.86,s*pi/2)
  postLight(outer,l,.034,2.441)
  if(l){
   for(let k=-2;k<=2;k++)q.flat(.89*k,.152,1.971,.019,3.643,0x82796a,M.CONCRETE)
   q.flat(0,.153,2.288,4.736,.019,0x938678,M.CONCRETE)
  }
 }
}
function mid(f,l){
 const block=f.sub(-430.06,-29.931,-.0096)
 block.box(0,2.737,0,7.499,5.468,22.594,mist,M.STUCCO,15)
 hip(block,l,8.32,23.498,5.552,7.147,gray,paper,7.629)
 const q=block.sub(3.7495,0,-pi/2)
 for(let x of [-3.518,3.51]){
  pane(q,l,x,4.061,.039,2.919,1.495,paper,glass,1,3,true)
  pane(q,l,x,1.627,.046,2.399,1.481,paper,glass,1,2)
 }
 sash(q,l,.149,4.36,1.46,1.018,2,.733,paper)
 q.box(0,1.299,.083,2.232,2.286,.147,0x605853,M.MATTE,29)
 q.box(0,1.264,.173,1.087,2.178,.122,0x584a38,M.PLANK,29)
 for(let k of [-1,1]){
  pane(q,l,k*.712,1.294,.176,.39,2.136,paper,0x697e80,3,1)
  q.box(k*.989,1.269,.223,.112,2.253,.184,paper,M.PLANK,13)
  postLight(q,l,1.179*k,2.128)
 }
 q.box(0,2.39,.196,2.168,.128,.199,paper,M.PLANK)
 q.box(.373,1.234,.259,.087,.209,.079,0x9b7357,M.METAL)
 q.front(0,1.722,.244,.747,.816,0x756e66,M.WINDOW)
 q.front(0,.72,.246,.669,.617,0x3b3025,M.PLANK)
 for(let i of [-1,1]){
  const end=block.sub(-1.835,i*11.30,i===1?0:pi)
  for(let y of [1.658,4.261])sash(end,l,.141,y,1.754,1.196,2,.559,paper)
  const back=block.sub(-3.75,0,pi/2)
  for(let y of [1.651,4.052])for(let x of [1.532,5.188,8.696])sash(back,l,x*i,y,1.674,1.254,2,.373,paper)
  downpipe(back,l,i*10.636,5.498,.123,paper)
 }
 stovepipe(block,l,2.24,5.884,6.311,.584,0x978673,true)
 stovepipe(block,l,-1.866,-4.279,6.433,.519,0x82775c)
}
function landscape(f,l,g){
 if(g){
  solids(g,f,[[-433.805,-426.297,-41.226,-18.634],[-426.517,-424.457,-24.206,-18.65],[-426.582,-424.638,-41.31,-35.715]])
  parked.block(g)
 }else {mid(f,l);returns(f,l)}
 for(let [z,h]of [[-26.677,1.772],[-32.83,.972]]){
  hedge(f,g,l,-425.617,z-1.378,-425.512,z+1.357,.981,h,.129)
 }
 hedge(f,g,l,-423.938,-17.918,-424.028,-11.689,1.229,2.294,.112)
 hedge(f,g,l,-424.211,-11.517,-432.273,-11.496,1.186,2.106,.117)
 fence(f,l,g,-435.64,-18.36,-435.59,-41.551,1.946,0x8d7259)
 fence(f,l,g,-434.964,-42.117,-425.053,-42.105,1.627,0x7c6045)
 hedge(f,g,l,-427.453,-17.783,-433.731,-17.692,1.323,1.855,.122)
 for(let [i,z]of [-41.748,-42.417,-43.066].entries()){
  cart(f,l,g,-418.634,z,i===2?0x475139:0x255884,-pi/2-.114*i,.112,true)
 }
 if(!g){
  const R=rng(44346)
  bush(f,-423.804,.143,-33.481,.944,1.041,0x698044,R,l?2:0)
  bush(f,-424.316,.143,-32.444,.829,.773,0x779445,R,l?2:0)
  bush(f,-424.714,.146,-27.551,.72,.649,leaf,R,l?1:0,0xdbcab3)
  if(l)for(let i=0;i<9;i++)tuft(f,R.b(-424.318,-423.391),.141,R.b(-27.248,-24.766),.576,.541,leaf,R)
 }
}
export const williamsWest={...site(44346,landscape,(f,g)=>landscape(f,0,g),yard),extra:parked.add}
