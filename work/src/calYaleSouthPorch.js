// Number 2346 has a tall east bay, a recessed stack of timber
// landings and a shallow north garage facing out to Yale.
import {M,pi,rng} from './palette.js'
import {ash,site,apron,solids} from './calAshPlan.js'
import {cottageDoor,postLight,hip,sash,stovepipe} from './calOxfordNorthJoinery.js'
import {downpipe} from './calAshMasonry.js'
import {fence} from './calCollegeWestYards.js'
import {vehicles} from './calYaleEastBlockDetail.js'
import {hedge} from './calYaleLots.js'
import {bush,pots,tuft} from './garden.js'
import {landing} from './calYaleSouthSteps.js'
import {sectional} from './calYaleSouthRear.js'
import {mouth} from './calYaleSouthGarden.js'

const wallTone=0xb9bdaf,trim=0xeeebd8,slate=0x625b54
const wood=0x887665,yard=apron()
const drive=vehicles([-331.811,-42.764,pi+.006,9,1,.149])
const entry=f=>f.sub(-333.383,-35.171,-pi/2)
const front=landing(yard,entry,{width:1.496,depth:1.787,height:.648,steps:4,
 concrete:0x978674,cap:0xbfa387,metal:0x4f5453})
mouth(yard,-324.2141,-42.41,3.39,[-327.117,-40.884,-327.133,-44.403])
yard.put(ash(null),[-327.119,-44.409,-327.108,-40.875,-335.423,-40.914,-335.434,-44.634],.149,0xb6ab99)
yard.slab(-331.709,-326.549,-35.885,-34.443,0xb1a593,M.CONCRETE,.154)
yard.slab(-330.431,-326.578,-40.771,-35.971,0x869348,M.GRASS,.125)
yard.slab(-342.614,-340.881,-44.061,-31.348,0xaf9c83,M.GRAVEL,.141)
yard.slab(-324.952,-324.278,-40.193,-35.946,0x76573f,M.SOIL,.142)
yard.slab(-324.963,-324.331,-34.312,-30.279,0x735136,M.SOIL,.141)

function eastBay(f,l){
 const q=f.sub(-330.444,-38.272,-pi/2)
 q.box(0,2.861,-2.342,3.916,5.721,4.684,wallTone,M.CLAP,15)
 q.box(0,.365,-2.339,4.03,.523,4.746,0x9c9081,M.STUCCO,31)
 hip(f.sub(-333.496,-38.255,-pi/2),l,4.725,6.889,5.766,6.949,slate,trim,1.676)
 q.box(0,5.526,-2.163,4.097,.185,4.683,trim,M.PLANK,13)
 q.box(0,3.038,-2.244,4.055,.144,4.689,trim,M.PLANK,13)
 for(let j=0;j<2;j++){
  const y=j?4.446:1.764
  sash(q,l,.05,y,2.092,1.463,2,j?.163:.519,trim,2)
  for(let s of [-1,1]){
   q.box(s*1.912,y+.024,.039,.103,2.438,.125,trim,M.PLANK,13)
   const side=q.sub(s*1.958,s>0?-1.286:-.943,-s*pi/2)
   sash(side,l,0,y+.112,1.022,1.216,1,.364,trim)
  }
  q.box(.052,y+.817,.109,2.414,.109,.217,trim,M.PLANK,61)
 }
 downpipe(q,l,-1.789,5.592,.111,trim)
}
function upper(f,l,g){
 const q=entry(f),H=3.146,edge=1.493
 if(g){
  for(let x of [-.914,.956])g.rect(q,x,edge,.119,.131,.042)
  return
 }
 q.box(.249,H,edge/2,2.571,.231,edge+.211,wood,M.PLANK,63)
 for(let s of [-1,1]){
  q.box(.023+s*.939,2.86,edge,.14,5.598,.14,trim,M.PLANK,13)
  q.box(-.898,2.602,s*.552+.713,.141,.136,.989,trim,M.PLANK,13)
 }
 q.box(.046,H+.967,edge,1.93,.072,.136,trim,M.PLANK)
 q.box(.035,H+.281,edge,1.951,.074,.111,trim,M.PLANK)
 if(l)for(let j=0;j<10;j++)q.box(-.72+.159*j,H+.623,edge,.066,.653,.082,trim,M.PLANK,13)
 cottageDoor(q,l,.063,.648,0x536263,.924,trim)
 postLight(q,l,-.641,2.347)
 sash(q,l,.021,4.479,1.462,1.577,2,.529,trim)
}
function house(f,l){
 f.box(-337.013,2.881,-36.253,7.26,5.698,7.953,wallTone,M.CLAP,15)
 hip(f.sub(-336.881,-36.179),l,8.352,9.104,5.841,7.652,slate,trim,.518)
 const east=f.sub(-333.383,-33.164,-pi/2),south=f.sub(-337.013,-32.276)
 for(let i=0;i<2;i++){
  const y=i?4.441:1.846
  sash(east,l,-.061,y,1.501,1.217,2,.384,trim)
  for(let x of [-2.315,.144,2.362])sash(south,l,x,y,1.138,1.392,1,.582,trim)
 }
 const flank=f.sub(-335.557,-40.23,pi)
 for(let x of [.783,2.458,4.209])sash(flank,l,x,4.625,1.015,1.246,1,.372,trim)
 downpipe(south,l,-3.463,5.619,.082,trim)
 stovepipe(f,l,-337.861,-37.132,6.688,1.051,0x766150,false)
 eastBay(f,l)
 const gar=f.sub(-335.361,-42.796,-pi/2)
 gar.box(0,1.219,-3.034,3.673,2.357,6.068,wallTone,M.CLAP,15)
 hip(gar.sub(0,-3.09),l,4.196,6.483,2.438,2.915,0x766f67,trim)
 sectional(gar,l,3.203,2.285,0xddd9c9,trim,4,4)
}
function frontGarden(f,l,g){
 for(let [a,b]of [[-40.748,-36.118],[-34.226,-31.101]])fence(f,l,g,[-327.284,a],[-327.297,b],trim,.688,true)
 hedge(f,g,l,-327.84,-39.987,-327.844,-37.068,.807,.469,.131)
 hedge(f,g,l,-335.117,-31.219,-330.576,-31.222,.819,.947,.13)
 if(g)return
 const R=rng(6845)
 bush(f,-330.363,.147,-34.21,.724,1.073,0x648143,R,1,0xb7828c)
 if(!l)return
 pots(f,-331.703,-36.186,R,l,.745,0xdfba91)
 for(let j=0;j<17;j++)tuft(f,-329.752+R.b(-.216,.231),.128,-40.734+j*.26,.491,R.b(.27,.524),0x809246,R)
 for(let u of [-327.712,-330.713,-333.714])f.flat(u,.155,-42.753,.018,3.386,0x8a8068,M.CONCRETE)
}
function property(f,l,g){
 if(g){
  solids(g,f,[[-340.643,-333.383,-40.23,-32.276],[-335.213,-330.444,-40.231,-36.314],
   [-341.432,-335.361,-44.643,-40.962]])
  drive.block(g)
 }else house(f,l)
 upper(f,l,g)
 front.rails(f,l,g)
 frontGarden(f,l,g)
}
export const yaleBayHouse={...site(44356,property,(f,g)=>property(f,0,g),yard),extra:drive.add}
