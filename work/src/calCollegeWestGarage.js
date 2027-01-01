// The shaded opening beneath the corner office. Car stalls are inferred
// only where they are visible under the office, with a sight line from
// the drive to the openings toward Yale. The far service rooms are closed.
import {M,pi} from './palette.js'
import {lot,row} from './calYaleLots.js'
import {solids} from './calAshPlan.js'
import {shutter,service,pane} from './calAshMasonry.js'
import {sign} from './atlas.js'
const soot=0x46494b,clad=0x373e40,masonry=0x8b8178,white=0xbfb4a4
const cars=lot(
 row(-306.644,-182.497,0,2.826,pi,[0,[2,14],0,[3,9,true],0],5.128),
 row(-294.168,-181.439,0,2.769,0,[[1,4],0,[6,1],0],5.229))
export const garageCars=cars.add
const columns=[[-303.287,-184.134],[-303.262,-176.345],[-296.944,-184.126],[-296.979,-173.808]]
function enclose(f,l){
 f.box(-306.403,1.358,-187.366,7.112,2.862,5.603,soot,M.STUCCO,14)
 f.box(-300.105,1.439,-161.847,19.638,2.852,16.406,masonry,M.STUCCO,15)
 f.box(-300.267,2.636,-179.821,19.862,.297,21.222,0x938d83,M.STUCCO,32)
 for(let [x,z]of columns){
  f.box(x,1.454,z,.418,2.741,.438,masonry,M.CONCRETE,15)
  f.box(x,.492,z,.441,.114,.461,0xd7af41,M.METAL,15)
 }
 const p=f.sub(-300.111,-170.109,pi)
 shutter(p,l,2.612,1.686,.115,2.864,1.413,0x817f75)
 service(p,l,-2.393,.165,0x777066)
 p.box(-1.389,1.149,.249,.401,.718,.294,0x97422f,M.METAL)
 if(l){
  p.front(-1.389,1.151,.406,.237,.531,0xb1aaaa,M.MATTE)
  p.pole(-1.386,.445,.983,.322,.059,0xa93e2d,M.METAL,.066,6)
  sign(p,-2.42,1.543,.24,.557,.134,'EXIT',white,'Sans',688)
 }
 for(let [i,z]of [-188.251,-183.697,-179.552,-175.272,-171.726].entries()){
  const x=i===0?-300.03:-300.113
  f.box(x,2.456,z,i?18.721:5.251,.179,.317,masonry,M.CONCRETE,47)
  if(l)f.box(x,2.352,z,1.829,.065,.151,0xffe8ba,M.GLOW,47)
 }
 if(!l)return
 for(let x of [-300.183,-299.903]){
  f.pipe([x,2.324,-184.504],[x,2.324,-170.224],.031,0x833a34,M.METAL,.031,6)
 }
 const r=f.sub(-302.694,-187.306,-pi/2)
 service(r,l,.441,.051,clad)
}
function yale(f,l){
 const q=f.sub(-310.193,-172.084,pi/2+.004)
 // Expanded metal shades hide the bays except for the glow of
 // the garage lights. Solid concrete infill alternates with them.
 const panel=0x868c8b
 q.box(-15.279,1.418,.044,6.119,2.814,.374,soot,M.STUCCO,15)
 q.box(10.217,1.341,.019,16.753,2.672,.428,soot,M.STUCCO,15)
 for(let i=0;i<10;i++){
  const x=(i-4.5)*3.369
  q.box(x-1.601,1.301,.041,1.147,2.433,.328,soot,M.STUCCO,15)
  q.box(x+.108,.194,.037,2.349,.189,.326,clad,M.STUCCO,15)
  const open=i>0&&i<6
  if(!open||!l)q.box(x+.082,1.367,.221,2.158,2.114,.076,panel,M.METAL,29)
  else q.front(x+.077,1.297,.251,2.246,2.172,panel,M.FENCE)
  if(l){
   for(let t of [-1,1])q.box(x+.088+t*1.114,1.377,.259,.041,2.169,.039,clad,M.METAL,15)
   q.box(x+.092,2.465,.267,2.26,.046,.044,clad,M.METAL)
  }
 }
 q.box(1.299,1.277,.066,1.276,2.478,.339,soot,M.STUCCO,15)
 q.box(17.411,1.362,.074,1.974,2.496,.349,soot,M.STUCCO,15)
}
export function garage(f,l,g){
 if(g){
  solids(g,f,[[-310.212,-302.872,-190.38,-184.556],
   [-310.214,-290.397,-170.151,-153.651],[-310.33,-309.987,-184.552,-170.151]])
  for(let [x,z]of columns)g.rect(f,x,z,.425,.44,.054)
  return cars.block(g)
 }
 enclose(f,l)
 yale(f,l)
 cars.mark(f,l)
}
