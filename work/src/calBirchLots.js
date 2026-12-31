// Mayfield and the short service drives off Birch. Parking centers use
// world coordinates and the local x axis points toward the front bumper.
import {M,pi,tint,rng} from './palette.js'
import {bounds} from './mesh.js'
import {specs} from './motors.js'
import {pavement,span} from './willowApproachCraft.js'
import {pic,sign} from './atlas.js'
import {bush,tuft} from './garden.js'
import {cal} from './calBirchPlan.js'
import {paper,ink,dark} from './calBirchJoinery.js'
const grade=.127,f=cal(null),paint=0xebe5d4
const stalls=[[47.891,-50.548,1.391,1,0xc4c9d3],[51.15,-44.274,-pi*.5,2,0x252a33],
 [62.446,-45.211,pi*.5,0,0xe2dbcc],[62.478,-50.774,pi*.5,8,0x556578],
 [52.502,47.854,-pi*.5,10,0x7e8995],[86.54,49.421,pi*.5-.173,6,0x364153],[89.657,49.572,-pi*.5,1,0xf2ede5]]
export const calBirchStalls=stalls.map(([x,z,a])=>{
 const q=f.sub(x,z,a)
 return [q.x,q.z,q.a,grade]
})

function park(side,world,g){
 for(const [x,z,a,k,c]of stalls){
  if((z>0)!==side)continue
  const q=f.sub(x,z,a)
  if(world)world.lotCars.push([q.x,q.z,q.a,k,c,grade])
  else{
   const [w,d]=specs[k]
   g.rect(q,0,0,w-.144,d-.08,.093)
  }
 }
}
const north=pavement(),south=pavement()
north.put(f,[.384,-54.741,.384,-44.313,14.158,-44.313,14.158,-46.201,
 15.348,-46.201,15.348,-47.279,31.243,-47.279,31.243,-45.2,46.036,-45.2,
 46.036,-38.495,75.312,-38.495,75.312,-50.462,104.822,-50.462,104.822,-54.741],
 grade,0x7c7671,M.ROAD)
south.put(f,[43.745,53.147,43.745,39.821,50.734,39.821,50.734,42.626,61.552,42.626,
 61.552,45.004,78.339,45.004,78.339,46.85,92.28,46.85,92.28,53.147],grade,0x716d67,M.ROAD)
export const northLot={add:w=>park(false,w),grade:north.grade,extent:bounds(north.slabs[0].points)}
export const southLot={add:w=>park(true,w),grade:south.grade,extent:bounds(south.slabs[0].points)}
function wheelie(g,q,l,blue){
 const c=blue?0x1d597b:0x505553
 if(g)return g.rect(q,0,0,1.888,1.044,.061)
 q.box(0,.703,0,1.88,1.072,1.03,c,M.METAL)
 q.box(0,.176,0,1.654,.133,.909,tint(c,.788),M.METAL,15)
 q.box(0,1.24,0,1.972,.061,1.104,tint(c,1.1),M.METAL,15)
 for(let s of [-1,1]){
  const x=.476*s
  q.box(x,1.292,0,.933,.086,1.09,ink,M.MATTE,31)
  q.box(.972*s,.863,0,.122,.243,.925,tint(c,.88),M.METAL,31)
  for(let z of [-.394,.391])q.pipe([x*1.497,.1,z],[x*1.656,.1,z],.098,dark,M.MATTE,.098,7)
  if(!l)continue
  q.box(.965*s,.877,.469,.093,.14,.032,dark,M.METAL)
  for(let i=-3;i<=3;i++)q.box(x+.118*i,1.344,.012,.045,.038,.98,0x403d36,M.MATTE,29)
 }
 if(!l)return
 q.front(0,.861,.519,1.359,.298,paper,M.MATTE)
 sign(q,0,.862,.525,1.154,.143,blue?'Recyclables':'Landfill',dark,'Sans',690,1)
}
const leaves=[0x48572f,0x68673b,0x3f592c,0x687e4e]
const cans=[
 [64.949,-39.861,-pi+.068,false],[67.214,-39.916,-pi+.024,true],[70.465,-39.805,-pi-.05,false],
 [79.639,-51.72,-pi+.016,true],[85.398,-51.581,-pi+.034,false],[87.623,-51.626,pi-.032,true]]
function lines(q,n){
 for(let i=0;i<=n;i++)q.flat(i*2.809,.009,0,.073,5.024,paint,M.WHITELINE)
}
export function parkingNorth(g,q,l){
 if(g)park(false,null,g)
 if(!g){
  north.draw(q.b)
  if(l){
   lines(q.sub(49.77,-44.215,0,grade),2)
   lines(q.sub(61.034,-45.215,0,grade),4)
   lines(q.sub(61.034,-50.781,0,grade),4)
   const bay=q.sub(55.605,-50.391,0,grade)
   const blue=0x49759e
   for(let x of [0,-1.424])bay.flat(x,.005,0,.081,5.717,blue,M.WHITELINE)
   for(let i=0;i<7;i++){
    const d=-2.736+i*.731,p=span(bay,-1.361,d+.958,-.052,d)
    p.flat(0,.006,0,p.len,.074,blue,M.WHITELINE)
   }
   const mark=pic('Mayfield parking exclusion',116,58,(g,w,h)=>{
    g.fillStyle='#fff'
    g.font='bold 27px sans-serif'
    g.textAlign='center'
    g.fillText('NO',w*.5,25)
    g.fillText('PARKING',w*.5,53,110)
   })
   const name=bay.sub(-.712,-1.532,pi)
   name.flat(0,.01,0,1.192,.846,0x81796f,M.ROAD)
   name.flat(0,.014,0,1.105,.661,paint,M.SIGN,mark)
  }
 }
 for(let [x,z,a,blue]of cans)wheelie(g,q.sub(x,z,a,grade),l,blue)
 const bed=q.sub(74.357,-48.967,-.032,grade)
 if(g)g.rect(bed,0,0,1.229,7.907,.063)
 else{
  bed.box(0,.08,0,1.242,.181,7.946,0xb7ab94,M.CONCRETE,31)
  bed.flat(0,.176,0,1.018,7.696,0x775135,M.SOIL)
  const r=rng(8401)
  for(let i=0;i<10;i++){
   const z=-3.427+.756*i
   bush(bed,r.b(-.179,.19),.152,z,r.b(.449,.691),r.b(.526,1.092),r.pick(leaves),r,l)
   if(l)tuft(bed,-.425,.171,z-.118,.474,.523,r.pick(leaves),r)
  }
 }
}
export function parkingSouth(g,q,l){
 if(g)park(true,null,g)
 if(!g){
  south.draw(q.b)
  if(l){
   lines(q.sub(51.083,47.81,0,grade),3)
   lines(q.sub(82.383,49.892,0,grade),3)
  }
 }
 for(let [x,z,a,c]of [[57.459,43.597,.035,false],[55.261,43.701,-.042,true],[75.583,46.223,.035,false]])
  wheelie(g,q.sub(x,z,a,grade),l,c)
}
