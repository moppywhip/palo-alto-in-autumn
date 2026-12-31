// The long boundary of Palo Alto Central is parallel to the railway.
// Survey sections run south in world z. The bed stops exactly at the
// angled western boundary of the passenger lot in caltrainLot.
import {M,rng,pi,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'
import {east,solid} from './calParkFrame.js'
import {stucco,white,shaded,stone,ink} from './calParkSpans.js'
import {apron} from './calParkSouthTile.js'

const curb=z=>-232.51+(z-2518.87)*(.51/200.34)
const canes=[0x7b6b39,0x817539,0x5f7138,0x795032,0x956537]
function lattice(q,l,h,seed){
 const r=rng(seed)
 // Four bays of steel rod fixed on standoffs. The old, sparse vines
 // branch at the cross-wires and curl back into the lower growth.
 const w=1.722,n=Math.round(h/.44),wire=0x776d5f
 for(let i=-2;i<=2;i++)q.front(w*i/4,h/2+.45,.079,.021,h,wire,M.IRON)
 for(let j=0;j<=n;j++)q.front(0,.45+h*j/n,.086,w+.063,.022,wire,M.IRON)
 if(!l)return
 for(let x of [-.85,.85])for(let y of [.464,h+.434])q.box(x,y,.056,.069,.072,.097,stone,M.METAL)
 for(let s of [-1,1]){
  let a=[.024*s,.124,.171]
  const m=Math.floor(n*r.b(.5,1))
  for(let j=0;j<=m;j++){
   const b=[s*r.b(.059,.678),.478+h*j/n,r.b(.104,.165)]
   q.pipe(a,b,j<3?.021:.011,0x655040,M.BARK,.012,4)
   if(j%2===0){
    const c=[b[0]+s*r.b(.221,.392),b[1]+r.b(.072,.237),.139]
    q.pipe(b,c,.008,0x765a42,M.BARK,.006,4)
    const leaves=l===2?4:1
    for(let k=0;k<leaves;k++){
     const x=c[0]+r.b(-.13,.073),y=c[1]+r.b(-.138,.035),d=r.b(.057,.113)
     q.b.quad(q.p(x,y-d,.16),q.p(x+d*.7,y,.19),q.p(x+.017,y+d*.95,.163),
      q.p(x-d*.68,y+.014,.13),r.pick(canes),M.LEAF)
    }
   }
   a=b
  }
 }
}

function vent(q,l,x){
 q.box(x,1.189,.031,.546,.426,.058,stone,M.METAL,61)
 q.front(x,1.189,.067,.49,.377,0x4e4840,M.METAL)
 if(l)for(let i=0;i<5;i++)q.box(x,1.042+.068*i,.094,.493,.024,.061,shaded,M.METAL)
}

const breaks=[2527.75,2537.72,2555.75,2566.75,2577.08,2584.36,2591.55,
 2602.13,2608.41,2615.122,2623.39,2633.25,2641.75,2650.84,2661.25,2671.35]
function verge(f,l,g,x,z,Z){
 const d=Z-z,w=(z+Z)/2,a=curb(z),b=curb(Z)
 if(g){
  // Hedges are solid at knee height. Leave the edge of the bed and
  // the full passenger stalls, including the striped aisles, clear.
  g.rect(f,x+.37,w,1.045,d-.013,.021)
  return
 }
 const p=(u,h,v)=>f.p(u,h,v)
 f.b.quad(p(x,.134,Z),p(b-.083,.134,Z),p(a-.083,.134,z),p(x,.134,z),0x6d5847,M.SOIL)
 const q=f.sub((a+b)/2-.091,w,east+Math.atan(.51/200.34))
 q.box(0,.162,0,Math.hypot(d,b-a),.147,.182,0xa6a199,M.CONCRETE,19)
 if(l)for(let j=z+1.07;j<Z-.37;j+=2.193)q.flat(w-j,.238,0,.02,.174,0x71685c,M.CONCRETE)
 const r=rng(Math.round(z*38)),grass=rng(Math.round(z*91))
 const n=Math.round(d/1.235)
 for(let i=0;i<n;i++){
  const v=z+d*(i+.5)/n
  if(breaks.some(t=>Math.abs(v-t)<.67))continue
  const k=x+r.b(.524,.729),h=r.b(.844,1.285)
  const c=r.pick([0x435b34,0x50653c,0x4a623c,0x586c3b])
  const base=v>2567?r.b(.425,.677):.169
  if(base>.2)f.pole(k,v,.113,base+.04,.038,0x654a37,M.BARK,.028,4)
  bush(f,k,base,v,.506,h-base,c,r,Math.min(l,1))
  if(l===2&&grass()<.422)tuft(f,k+.662,.136,v+.324,.337,.277,tint(c,1.368),grass)
 }
}

// height=0 uses the blank end wall of the unit itself. Each gap gets a
// freestanding wall, continued through its returns to close the courtyard.
export function boundary(f,l,g,x,z,Z,height,tiled=false,trellis=[],slots=[]){
 const d=Z-z,mid=(z+Z)/2
 if(height)solid(f,g,x-.208,z+.001,x,Z-.001,height,stucco)
 verge(f,l,g,x,z,Z)
 if(g)return
 const q=f.sub(x,mid,east)
 if(tiled){
  // Separate awnings over adjacent garden courts, with a half-post
  // between sections and a turned tile at both ends.
  const n=Math.ceil(d/11.1),width=d/n
  for(let j=0;j<n;j++){
   const t=q.sub(width*(j+.5-n/2),0)
   apron(t,width-.126,height-.745,.695,.778,l,0x76503d)
   for(let s of [-1,1])t.box(s*(width/2-.078),height*.48,.047,.125,height*.956,.128,
    s===1?stucco:shaded,M.STUCCO,23)
  }
 }else if(height){
  q.box(0,height,.018,d-.011,.106,.374,white,M.CONCRETE,19)
 }
 q.box(0,.309,.021,d-.023,.386,.07,0xccb799,M.STUCCO,19)
 for(const a of trellis)lattice(q.sub(mid-a,0),l,5.268,Math.round(a*31))
 for(const a of slots)vent(q,l,mid-a)
 if(d>11){
  const j=(trellis.length?.025:.271)*d
  q.box(j,1.848,.046,.437,.532,.052,white,M.METAL)
  q.front(j,2.033,.087,.407,.129,0x914531,M.METAL)
  if(l){
   sign(q,j,2.033,.096,.371,.073,'PRIVATE',0xfff2df)
   sign(q,j,1.865,.083,.342,.061,'PROPERTY',ink)
   sign(q,j,1.747,.083,.386,.058,'NO TRESPASSING',ink)
  }
 }
}
