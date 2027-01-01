// The fern rises above the paired windows of the pale yellow house.
// Curved stems support two ranks of leaflets. Keep the outer edge
// of every frond in the same place as the level of detail changes.
import {M,pi,rng,tint} from './palette.js'
import {bollard} from './calAshPlan.js'
import {facet} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'
import {drapedSedan} from './calYaleEastHomesCover.js'
import {fence} from './calCollegeWestYards.js'

function treeFern(q,l){
 const r=rng(456),bark=0x664832
 q.pole(0,0,.104,3.126,.112,bark,M.BARK,.087,9)
 q.pole(0,0,2.934,.496,.101,0x7d5533,M.BARK,.185,9)
 if(l)for(let j=1;j<=9;j++){
  const t=q.sub(0,0,j*2.399)
  t.pipe([0,3.411-j*.031,0],[.238,3.258-j*.04,0],.062,0x806044,M.BARK,.026,5)
 }
 for(let i=0;i<22;i++){
  const a=i*2.399+r.b(-.173,.16),u=q.sub(0,0,a)
  const y=3.162+.014*i,d=r.b(1.409,1.937),lift=1.122+.019*i,fall=1.931-i*.041
  const c=r.pick([0x3e632c,0x65843a,0x486e35,0x586634])
  const p=(t,w=0,extra=0)=>[d*t,y+lift*t-fall*t*t+extra,w]
  const n=l===2?23:l?11:5
  for(let j=0;j<n;j++){
   const t=j/n,T=(j+1)/n,w=.219*Math.sin(pi*(t+.124)*.857)
   if(l&&j%2===0)u.pipe(p(t),p(Math.min(1,t+2/n)),.016-.012*t,0x7b8436,M.BARK,.013-.011*t,4,false)
   for(let s of [-1,1]){
    const leaf=tint(c,s<0?.94:1.096)
    const tip=t+(1-t)*.146+.007*Math.sin(j*3.52)
    const end=u.p(...p(tip,s*w,-w*.426))
    const mid=u.p(...p(tip+(T-t)*.584,s*w*.778,-w*.213))
    u.b.quad(u.p(...p(t)),end,mid,u.p(...p(t+(T-t)*.81)),leaf,M.MOSS,[0,1,0])
   }
  }
 }
}
// Shingled box on the garden side of the trunk. Its contents are
// hidden behind the small dark window in both views across Yale.
function box(q,l){
 const cream=0xe8e5d4,grey=0x4a4c47
 q.box(0,0,0,.489,.528,.493,cream,M.PLANK,15)
 q.front(.006,0,.251,.387,.412,0x354140,M.WINDOW)
 q.front(0,.008,.254,.371,.385,0x283338,M.WINDOW)
 for(let s of [-1,1]){
  const t=q.sub(0,s*.248,s<0?pi:0)
  t.b.tri(t.p(-.244,.261,0),t.p(.244,.261,0),t.p(0,.438,0),cream,M.PLANK)
  const u=q.sub(.245*s,0,-s*pi/2)
  u.front(0,.018,.003,.14,.247,grey,M.WINDOW)
  facet(q,[0,.311,s*.317,.311,s*.317,-.338,0,-.338],x=>.464-s*x*.696,grey,M.SHAKE,.03,cream)
 }
 if(!l)return
 q.box(0,-.27,0,.514,.048,.532,cream,M.PLANK)
 for(let y of [-.142,.144])q.box(.205,y,.262,.046,.027,.04,grey,M.METAL)
 q.ball(-.207,.016,.264,.018,0x917453,M.METAL)
}
export function dormerGarden(f,l,g){
 drapedSedan(f.sub(-332.732,-107.438,.039,.155),l,g,0x8c9dad)
 fence(f,l,g,[-326.92,-105.375],[-340.303,-105.519],0xb58254,1.074)
 fence(f,l,g,[-341.596,-105.602],[-355.862,-105.717],0x996743,1.104)
 fence(f,l,g,[-329.102,-124.66],[-350.388,-124.72],0x88715a,1.712)
 if(g){
  bollard(g,f,-327.929,-117.091,.102)
  bollard(g,f,-326.844,-105.258,.274)
  g.rect(f,-328.214,-105.811,2.471,.625,.047)
  return
 }
 const r=rng(44402)
 treeFern(f.sub(-327.929,-117.091),l)
 box(f.sub(-326.841,-105.259,-pi/2+.334,1.502),l)
 for(let [x,v] of [[-333.511,-105.465],[-348.654,-105.655]]){
  const q=f.sub(x,v,.01)
  for(let y of [1.151,1.261])q.box(0,y,0,x< -340?14.258:13.027,.029,.029,0x5f5342,M.METAL)
 }
 const bed=f.sub(-328.214,-105.811)
 bed.box(0,.263,0,2.537,.351,.736,0x785d4a,M.PLANK,31)
 bed.flat(0,.447,0,2.398,.606,0x6a533c,M.SOIL)
 for(let j=0;j<5;j++)
  bush(bed,j*.441-.912,.442,r.b(-.092,.091),.281,r.b(.165,.426),0x648744,r,1)
 for(let i=0;i<15;i++){
  const v=-123.881+i*.862
  bush(f,-328.684+r.b(-.261,.16),.15,v,r.b(.431,.819),
   i>7&&i<10?.377:r.b(.659,1.557),r.pick([0x5d682d,0x5d7734,0x41613a]),r,1,i%5===0?0xcd7b50:0)
 }
 if(!l)return
 // Mottled ground cover beneath the fern and the low garden wall.
 for(let j=0;j<28;j++){
  const z=-124.39+14.52*(j/27)
  bush(f,r.b(-327.967,-327.315),.143,z,r.b(.252,.425),r.b(.142,.417),
   r.pick([0x687444,0x49633a,0x798041,0x645e2b]),r,1)
 }
 for(let i=0;i<15;i++){
  const v=r.b(-124.567,-109.982)
  tuft(f,r.b(-327.919,-326.607),.152,v,.373,.542,0x57713e,r)
  tuft(f,-324.508,.151,v+.234,.238,.224,0x74803c,r)
 }
 const border=f.sub(-326.631,-112.387,-pi/2)
 border.box(0,.227,0,5.711,.176,.137,0x7e5943,M.PLANK,31)
 for(let k=0;k<3;k++)border.box((k-1)*2.762,.228,.087,.102,.227,.111,0x70533e,M.PLANK,31)
 // A storm drain at the south lip of the asphalt.
 const drain=f.sub(-323.724,-109.513)
 drain.box(0,.008,0,.417,.017,.808,0x3d3c37,M.IRON,31)
 for(let j=0;j<2;j++)for(let i=0;i<9;i++)
  drain.flat(.088*(2*j-1),.019,i*.078-.312,.141,.048,0x212623,M.MATTE)
}
