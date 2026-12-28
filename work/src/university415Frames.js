// Individual frames for 415 University. Shapes in metres. The wire and
// acetate rims are shallow extrusions around two separate lenses. Cut
// the upper arcs from a flatter curve for the glasses with heavy brows.
import {M,cos,sin,TAU,rng,tint} from './palette.js'

const bronze=0xa87a3b,steel=0xb6b1ac,gunmetal=0x464744,black=0x241d1b
const turtle=0x5f3322
const acetate=[black,black,0x342625,turtle,turtle,0x6d362a,0x183e4a,0x27334c,0x485644,
 0x8a664c,0xb1874a,0x873427,0x652339,0x6d6957,0x5c4648,0x2e2833,0x8a6d53]
const tints=[0x46403a,0x483a35,0x2f3a35,0x2a302f,0x28272a,0x31464b,0x40363c,0x345a6b]
const plating=[bronze,gunmetal,steel,0xab8d5b,0x4c413d,0x927765]
const pow=(u,p)=>Math.sign(u)*Math.pow(Math.abs(u),p)
// Width and height of one lens, roundness, sweep at the brow, vertical
// colour break for combination rims and thickness of the acetate.
const pattern=[
 [.028,.021,.62,.002,.92,.003],
 [.026,.024,.97,.002,.98,.002],
 [.029,.019,.54,.001,.92,.003],
 [.027,.022,.73,.009,1.32,.0035],
 [.029,.021,.85,-.004,.65,.0017],
 [.026,.025,1.01,0,.57,.0018],
 [.029,.021,.53,.002,1.18,.0039],
 [.027,.023,.86,.005,1.42,.0033],
 [.026,.019,.64,.001,.54,.0018],
 [.028,.022,.63,.003,1.28,.0028]
]
export function framePair(q,l,key,sunglasses,choice=-1,colour=0){
 if(!l)return
 const r=rng(key*25+3037)
 const type=choice<0?Math.floor(r()*pattern.length):choice
 const [a,b,p,cat,brow,size]=pattern[type]
 const wire=size<=.002&&type!==1,half=a+r.b(.0079,.0097)
 const cool=colour||r.pick(wire?plating:acetate)
 const metal=r.pick(plating),lens=r.pick(tints)
 const m=wire?M.METAL:M.GLAZE,base=b+size-.0002
 const n=l===2?14:8
 function point(side,i,inside,back){
  const theta=TAU*i/n,u=pow(cos(theta),p),v=pow(sin(theta),p)
  const narrow=inside?size*(1+.238*v)*brow:0
  const x=u*(a-narrow-.0019*Math.max(0,-v))
  const y=v*(b-narrow)+cat*u*(.564+.419*v)+.0015
  return q.p(side*(half+x),base+y,-.133*x-.131*y+(back?-size*.96:0))
 }
 for(let s of [-1,1]){
  for(let j=0;j<n;j++){
   const k=s===1?j:-j-1,i=k+1
   let c=type===7&&sin(TAU*(k+.5)/n)<.339?metal:cool
   if(c===turtle)c=r.pick([turtle,0x2e160e,0x9e6131,0x73361f])
   const A=point(s,k,false,false),B=point(s,i,false,false)
   const C=point(s,i,true,false),D=point(s,k,true,false)
   q.b.quad(A,B,C,D,c,m)
   if(l===2){
    const E=point(s,k,false,true),F=point(s,i,false,true)
    q.b.quad(A,E,F,B,tint(c,.836),m)
    q.b.quad(F,E,point(s,k,true,true),point(s,i,true,true),c,m)
    // A mild bend across the lens picks up the reflected strip light.
    const center=q.p(s*half,base,.002)
    const glass=sunglasses?tint(lens,1-.149*sin(TAU*(k+.5)/n)):0x4f0000
    q.b.tri(D,C,center,glass,sunglasses?M.GLASS:78)
   }else if(sunglasses)q.b.tri(D,C,q.p(s*half,base,0),lens,M.GLASS)
  }
  if(l===2){
   const e=q.sub(s*(half+a-.002),-.005,0,base+.008)
   e.box(0,0,0,.008,.006,.008,cool,m,31)
   e.box(0,.0002,.0048,.003,.0013,.002,metal,M.METAL,1)
   // Folded temples sit on the deck so no part projects through the felt.
   e.beam([0,.001,0],[0,-.003,-.019],.0041,.0037,cool,m)
   e.beam([0,-.003,-.019],[-s*.109,-.021,-.023-.013*s],.0041,.0033,cool,m)
   e.beam([-s*.109,-.021,-.023-.013*s],[-s*.12,-base-.005,-.036-.01*s],.0042,.0054,cool,m)
  }
 }
 const bridge=wire?metal:cool
 q.box(0,base+.006,.002,.027,.0039,.0048,bridge,m,31)
 if(type===4||type===9)q.box(0,base+.014,.002,.038,.0028,.003,metal,M.METAL,31)
}
