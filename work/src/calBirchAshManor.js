// Mayfield Manor, 408 Grant. The open garage and the high first floor
// are common to both facades. The three projecting banks of balconies
// face Grant and three broader, divided banks face the back garden.
import {M,tint,pi} from './palette.js'
import {ring,perimeter,facet,skirt} from './willowApproachCraft.js'
import {site,panel} from './calBirchJoinery.js'
import {cal} from './calBirchPlan.js'
import {extent,grade,lobby,bronze,landings} from './calBirchAshLanding.js'
import {planting} from './calBirchAshPlanting.js'
import {sign} from './atlas.js'

const shell=0xd5b489,trim=0xe5c492,shadow=0x61452f,hood=0x8e603c
const floor=2.731,top=13.026,garage=1.988
const outline=[-57.032,167.702,-57.032,175.132,-58.03,175.132,-58.03,178.221,-57.032,178.221,
 -57.032,186.377,-20.823,186.377,-20.823,186.871,-14.658,186.871,
 -14.658,181.131,-14.994,181.131,-14.994,178.965,-14.304,178.965,-14.304,176.739,-14.994,176.739,-14.994,167.702]
const shades=[0x605f51,0x55514a,0x4f5956,0x374643,0x817766,0x61594a]
function valance(q,w,t=hood,d=.549,h=.393){
 const p=[-w*.5,-.023,w*.5,-.023,w*.5+.133,d,-w*.5-.133,d],H=(x,z)=>-h*z/d
 facet(q,p,H,t,M.FABRIC,.042,shadow)
 skirt(q,p,H,.129,tint(t,.914),M.FABRIC)
 for(let s of [-1,1]){
  const a=q.p(s*(w/2+.124),-h-.111,d-.009),b=q.p(s*w/2,-h-.109,0),c=q.p(s*w/2,-.031,0)
  if(s<0)q.b.tri(a,b,c,t,M.FABRIC)
  else q.b.tri(a,c,b,t,M.FABRIC)
 }
}
function window(q,l,y,i,w=1.41,h=1.182,covered=true){
 const m=y+h/2
 q.front(0,m,.011,w+.091,h+.083,0x907452,M.STUCCO)
 for(let side of [-1,1]){
  const key=(side+1+i)%6,x=side*w*.25
  q.front(x,m,.021,w*.5-.027,h,shades[key],M.WINDOW)
  if(l&&i%3!==2){
   const len=h*[.323,.441,.892,.346,.933,.925][key]
   q.front(x,y+h-len/2,.028,w*.5-.07,len-.047,0xaca08d,M.BLINDS)
  }
 }
 for(let a of [0,-1,1])q.front(a*w*.49,m,.039,.037,h+.029,0xc9b697,M.METAL)
 for(let a of [-1,1])q.front(0,m+a*h*.5,.043,w+.025,.037,0xceb992,M.METAL)
 if(covered)valance(q.sub(0,0,0,y+h+.439),w+.055,i%4===0?0x966843:hood)
}
function fence(q,l,w){
 const iron=0x453831
 const n=Math.ceil(w/(l?.142:.311))
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  q.box(x,1.006,.015,.031,1.906,.056,iron,M.METAL,13)
 }
 for(let y of [.281,1.588,1.819])q.box(0,y,.032,w,.046,.072,0x635041,M.METAL,49)
}
function garageGate(f,l){
 const q=f.sub(-14.991,175.454,-pi/2)
 q.box(0,1.139,-.953,4.894,1.896,1.974,0x584236,M.STUCCO,32)
 for(let s of [-1,1])q.box(s*2.426,1.066,-.957,.132,1.979,1.995,shadow,M.STUCCO,13)
 q.front(0,1.118,-1.785,4.815,2.041,0x271f19,M.MATTE)
 fence(q.sub(0,-1.768),l,4.69)
 q.box(0,2.084,.055,5.265,.129,.273,0xb39672,M.STUCCO,61)
 q.front(0,1.898,-.274,1.021,.121,0x332e27,M.METAL)
 sign(q,0,1.898,-.238,.88,.061,'CLEARANCE',0xe2ca95,'Sans',630,2)
 const r=q.sub(2.773,.026)
 for(let y of [.828,1.077,1.343])for(let x of [-.229,0,.229])r.disk(x,y,.027,.061,.06,0xa2795f,M.METAL,8)
}
function doors(q,l,center,w,num){
 const p=q.sub(center,.021,0,lobby)
 p.front(0,1.172,0,w+.294,2.491,0x976d4d,M.STUCCO)
 p.front(0,1.157,.019,w+.132,2.381,0xf0d9b6,M.STUCCO)
 for(let s of [-1,1]){
  const x=s*w*.25
  p.front(x,1.179,.038,w*.5-.083,2.211,0x36433c,M.WINDOW)
  p.front(x,.124,.056,w*.5-.028,.253,0xc4b59d,M.METAL)
  if(l){
   for(let j=0;j<11;j++)p.front(x,.393+j*.174,.048,w*.5-.119,.022,0x89785e,M.BLINDS)
   p.pole(s*.098,.128,.871,.441,.023,0xbda176,M.CHROME,.023,6)
   for(let y of [.916,1.273])p.pipe([s*.098,y,.062],[s*.098,y,.128],.018,bronze,M.METAL,.018,5)
  }
 }
 p.front(0,1.189,.053,.067,2.368,0xd2c18f,M.METAL)
 p.box(-w/2-.316,1.465,.132,.176,.29,.229,bronze,M.METAL,61)
 p.front(-w/2-.316,1.465,.254,.124,.213,0xffecc0,M.GLOW)
 if(num)sign(p,0,2.572,.089,.462,.186,num,0x63412c,'Serif',600,4)
}
function balcony(q,l,w,divided,seed){
 const h=14.003,d=1.917
 const a=divided?2:1
 for(let i=0;i<=a;i++){
  const x=w*(i/a-.5)
  q.box(x,(lobby+h)*.5,d/2-.127,.184,h-lobby,d+.077,0xcfaa77,M.STUCCO,61)
 }
 for(let i=0;i<4;i++){
  const y=lobby+floor*i
  q.box(0,y+.029,d/2-.129,w-.148,.196,d-.033,0xc3a47c,M.STUCCO,49)
  q.box(0,y+.511,d-.151,w+.154,1.118,.139,i%2===0?trim:0xe6c697,M.STUCCO,61)
  q.box(0,y+1.087,d-.124,w+.172,.069,.163,0xe9c89c,M.STONE,61)
  for(let j=0;j<a;j++){
   const x=w*((j+.5)/a-.5),m=w/a
   q.front(x,y+1.373,.016,m-.194,2.487,0xa8825c,M.STUCCO)
   window(q.sub(x-.098,.027),l,y+.199,i+seed+j,Math.min(2.738,m-.673),2.091,false)
   if(l&&i>0&&(j+seed+i)%3===0){
    q.pole(x+m*.316,1.213,y+.079,.381,.147,0x965c40,M.STONE,.209,8)
    for(let s=-1;s<=1;s++)q.pole(x+m*.316+s*.087,1.19,y+.403,.482+s*.074,.079,0x49613e,M.SHRUB,.021,5)
   }
  }
 }
 q.box(0,13.524,d-.146,w+.185,.977,.161,trim,M.STUCCO,61)
 q.box(0,13.102,d*.441,w-.108,.196,d-.088,0xb79673,M.PLANK,49)
 q.box(0,14.028,d*.461,w+.234,.104,d+.063,0xd8be98,M.TIN,31)
}
function body(f,l){
 const b=f.b
 b.poly([ring(f,outline)],top,0xc0b6a3,M.TIN)
 perimeter(f,outline,(q,j)=>{
  const w=q.len
  panel(q,-w/2,w/2,garage,top,0,j===8?0xdec59e:shell)
  if(j===14){
   panel(q,-w/2,w/2,.042,garage,-1.804,0x4e3e30,M.STUCCO)
   panel(q,-.864,w/2,.042,garage,0,0x604635)
   panel(q,-w/2,-4.507,.042,garage,.003,0x604635)
  }else{
   panel(q,-w/2,w/2,.044,garage,-.001,j===8||j===7?0xa6855d:shadow,M.STUCCO)
   if(w>5.1&&j!==8&&j!==10)fence(q,l,w-.277)
  }
  if(w>1.261)q.box(0,top-.044,-.027,w-.301,.177,.189,trim,M.STUCCO,31)
 })
 const south=f.sub(0,186.377)
 for(let [i,x]of [-51.422,-37.164,-23.396].entries())balcony(south.sub(x,0),l,i===1?8.861:4.971,i===1,3*i)
 for(let [i,x]of [-55.488,-47.143,-43.519,-31.017,-27.556].entries()){
  for(let j=0;j<4;j++)window(south.sub(x,0),l,2.717+j*floor,j+2*i)
 }
 const back=f.sub(0,167.702,pi)
 for(let x of [-50.769,-36.543,-20.938])balcony(back.sub(-x,0),l,8.728,true,3)
 for(let [i,x]of [-44.966,-42.279,-30.63,-27.012].entries()){
  for(let j=0;j<4;j++)window(back.sub(-x,0),l,2.721+j*floor,i+j,1.419,1.204,false)
 }
 const east=f.sub(-14.994,0,-pi/2)
 for(let j=0;j<4;j++){
  window(east.sub(-175.831,0),l,2.687+floor*j,j+1,1.458,1.24)
  window(east.sub(-171.086,0),l,2.554+floor*j,j+2,.59,1.658,false)
  for(let z of [171.392,182.627])window(f.sub(-57.032,z,pi/2),l,2.543+floor*j,j,1.567,1.374)
 }
 const hall=f.sub(-14.658,183.867,-pi/2)
 doors(hall,l,.744,1.754,'')
 doors(f.sub(-17.273,186.871),l,0,1.836,'408')
 for(let i=0;i<3;i++)hall.sub(-.562,0).front(.103,6.213+floor*i,.021,.531,1.576,0x776244,M.WINDOW)
 // Low brown hipped canopy above the common landing.
 const h=f.sub(-14.731,186.785)
 const lid=[-.09,-5.36,3.246,-5.36,3.246,1.568,-5.137,1.568,-5.137,-.177,-.09,-.177]
 facet(h,lid,()=>5.352,0x635039,M.TIN,.569,0xd6bb90)
 skirt(h,lid,()=>5.348,.563,0xb18a5b,M.STUCCO)
 const turn=[3.246,-5.36,3.676,-5.614,3.676,1.998,3.246,1.568]
 const face=[3.246,1.568,3.676,1.998,-5.403,1.998,-5.137,1.568]
 for(const [e,p]of [turn,face].entries()){
  const height=(x,z)=>5.352-.985*(e?z-1.568:x-3.246)
  facet(h,p,height,0x684433,M.FABRIC,.123,0x654635)
  for(let k of [0,2,4]){
   if(k===(e?0:4))continue
   const x=p[k],z=p[k+1],X=p[k+2],Z=p[k+3]
   const y=height(x,z),Y=height(X,Z)
   h.b.quad(h.p(x,y,z),h.p(X,Y,Z),h.p(X,Y-.123,Z),h.p(x,y-.123,z),0x5c392a,M.METAL)
  }
 }
 if(l)for(let [u,v]of [[1.682,-3.586],[1.574,.347],[-2.54,.933]]){
  h.box(u,4.779,v,.158,.033,.163,0x765435,M.METAL,47)
  h.box(u,4.755,v,.118,.018,.127,0xffe8bc,M.GLOW,47)
 }
 for(let [x,z,w,d,y]of [[-55.424,176.616,3.681,3.456,15.316],[-17.743,184.91,2.173,2.12,14.294]]){
  f.box(x,(y+top)*.5,z,w,y-top,d,0xbca277,M.STUCCO,15)
  f.box(x,y,z,w+.114,.116,d+.123,0xe1d7bd,M.TIN,31)
 }
 if(l)for(let x of [-47.571,-37.875,-32.946,-25.412])for(let i=0;i<4;i++){
  const u=x+i*.681
  f.pole(u,176.387,top-.031,.523,.112,0x888475,M.METAL,.123,7)
  f.pole(u,176.387,top+.481,.105,.201,0xc1b6a0,M.METAL,.193,7)
 }
 garageGate(f,l)
}
function draw(b,r,l){
 const f=cal(b)
 body(f,l)
 landings(f,l)
 planting(f,l)
}
function walls(g,f){
 const path=[...outline.slice(0,22),-14.994,177.814,-16.694,177.814,-16.694,173.094,-14.994,173.094,-14.994,167.702]
 g.poly(ring(f,path))
 landings(f,0,g)
 planting(f,0,g)
}
export const manor=site(43221,draw,walls,grade,extent)
