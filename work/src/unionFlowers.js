// Autumn chrysanthemums at the host stand. Dimensions here are in metres,
// in the same frame as the counter. Sweep the rays in staggered ranks
// from the open, downturned outside toward the tight center of each head.
import {cos,sin,TAU,pi,rng,tint,M} from './palette.js'
import {lathe} from './tableware.js'
import {leaf} from './unionCraft.js'

const stem=0x435429
function mum(f,l,R,tilt,r,hue,full){
 const layers=l===2?(full?6:4):2
 const ranks=l===2?(full?18:11):8
 const ct=cos(tilt),st=sin(tilt)
 const pt=(x,y,z)=>f.p(r*(ct*x+st*y),r*(ct*y-st*x),r*z)
 for(let j=0;j<layers;j++){
  const u=j/layers,n=Math.ceil(ranks*(1-.48*u))
  for(let i=0;i<n;i++){
   const a=TAU*i/n+j*.89+R.b(-.09,.082),dx=cos(a),dz=sin(a)
   const length=(1-.859*u)*R.b(.867,1.118)
   const rise=.144+u*.637+R.b(-.163,.14)
   const w=(.653-.383*u)*pi/ranks
   const c=tint(hue,R.b(.819,1.143)*(1-.273*u))
   const point=(t,s)=>{
    const rad=.038+length*t,u=w*s*(.146+.899*sin(2.893*t))
    const y=rise*t+.127*sin(pi*t)+.031*Math.abs(s)-.142*(1-t)
    return pt(dx*rad-dz*u,y,dz*rad+dx*u)
   }
   const steps=l===2?3:2
   for(let k=1;k<=steps;k++){
    const a=(k-1)/steps,b=k/steps
    const color=tint(c,.574+.494*b)
    if(l<2||!full)f.b.quad(point(a,-1),point(a,1),point(b,1),point(b,-1),color,M.FABRIC)
    else{
     const A=point(a,0),B=point(b,0)
     f.b.quad(point(a,-1),A,B,point(b,-1),color,M.FABRIC)
     f.b.quad(A,point(a,1),point(b,1),B,tint(color,.88),M.FABRIC)
    }
   }
  }
 }
 f.ball(st*r*.142,ct*r*.142,0,r*.237,tint(hue,.687),M.FABRIC,r*.225,r*.241,7)
}

export function bouquet(g,l){
 const R=rng(341),glass=0x403c26
 const profile=[[.064,.001],[.077,.009],[.078,.034],[.064,.164],
  [.065,.21],[.083,.256],[.084,.269],[.078,.271],[.068,.246]]
 lathe(g,profile,glass,M.GLAZE,l===2?26:9)
 if(!l)return
 lathe(g,[[.063,.217],[.064,.195],[.001,.194]],0x182313,M.MATTE,14)
 if(l===2)for(let j=0;j<22;j++){
  const p=g.sub(0,0,TAU*j/22)
  p.pipe([.077,.016,0],[.064,.155,0],.0027,0x5a573e,M.GLAZE,.0011,4,false)
 }
 const stems=[
  // The largest pale flower looks out toward the door.
  [-.141,.128,.646,2.156,1.113,.094,0xe49ac7],
  [-.207,.027,.487,2.753,.89,.069,0x781346],
  [.027,.176,.538,1.436,1.185,.067,0x90144f],
  [-.122,-.031,.603,2.118,.426,.073,0x691444],
  [.087,-.053,.52,-.528,.865,.069,0x912a50],
  [.178,.076,.463,.653,1.001,.078,0xdf82ad],
  [-.113,-.153,.493,-2.063,.958,.063,0xb7377d],
  [.056,-.134,.596,-1.141,.676,.07,0xec9bc3],
  [.023,.014,.676,.937,.627,.063,0x6e1644],
 ]
 for(let i=0;i<16;i++){
  const a=i*2.398,d=R.b(.098,.237),h=R.b(.422,.649)
  stems.push([cos(a)*d,sin(a)*d,h,a,R.b(.287,1.338),R.b(.023,.047),
   R.pick([0x722863,0x4a347a,0x7544ab,0x972c69,0x59429d])])
 }
 for(let [i,[x,z,base,a,tilt,r,hue]]of stems.entries()){
  const y=base+(i===0?0:.068)
  const P=[x*.203,.26,z*.199],Q=[x*.743,y-.114,z*.747]
  g.pipe([.023*sin(i),.194,.026*cos(i)],P,.0048,stem,M.MATTE,.0047,5,false)
  g.pipe(P,Q,.0049,stem,M.MATTE,.0036,5,false)
  g.pipe(Q,[x,y,z],.0037,stem,M.MATTE,.0047,5,false)
  const h=g.sub(Q[0],Q[2],a,Q[1])
  for(let s of [-1,1])leaf(h.sub(0,0,1.167*s),R,l,R.b(.063,.133),R.b(-.085,.142))
  mum(g.sub(x,z,a,y),l,R,tilt,r,hue,i<9)
 }
 for(let j=0;j<29;j++){
  const a=j*2.401
  leaf(g.sub(.052*cos(a),.052*sin(a),a,R.b(.261,.288)),R,l,
   R.b(.079,.195),j%3?R.b(.018,.177):R.b(-.197,-.073))
 }
}
