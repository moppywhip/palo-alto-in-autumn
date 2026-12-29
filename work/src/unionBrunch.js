// Small plates seen across the room at 271. Coordinates are in
// millimetres in a guest's setting, with +x on the guest's right.
import {M,TAU,pi,cos,sin,tint,blend,rng} from './palette.js'
import {dish,surface,toast,gloss,herb,lathe} from './tableware.js'
import {rocket,crag,seed} from './garnish.js'

function greens(p,n,R,drift){
 for(let i=0;i<n;i++){
  const a=i*2.39,f=p.sub(13*cos(a),13*sin(a),a+R.b(-.25,.25),i*.44)
  const leaf=R.pick([0x3c6120,0x849d33,0x3e752b,0x527d23,0x779528])
  rocket(f,drift*R.b(.62,1.13),R.b(9,17),R.b(-1,18),R.b(3,13),leaf,0,i%3?3:1)
 }
}
// Two translucent half moons of watermelon radish and a ribbon of
// pickled onion laid in an uneven curl across their cut edges.
function pickle(f){
 for(const s of [-1,1]){
  const p=f.sub(6*s,1,s*.52,2*s)
  surface(p,18,5,(u,v,j,k)=>{
   const a=pi*(.12+u),r=.42+30*v
   const c=j===5?0xe5ecc6:blend(0xbc245b,0xffd2e3,v)
   return [r*cos(a),2*sin(a*3)+r*(.075-.17*cos(a)),r*sin(a),tint(c,k%2?.89:1.09)]
  },gloss,false)
 }
 for(let i=0;i<2;i++){
  const g=f.sub(-4+i*5,-2+i*10,1.467*i,7+.7*i)
  surface(g,20,3,(v,u)=>{
   const a=TAU*v*.894-.34,r=18+4*cos(3*a)+4*sin(a*1.34)+8*(u-.5)
   return [1.24*r*cos(a),2.5*sin(4*a)+3*(u-.5)+5*v,r*sin(a),u>.9?0xeb768a:0xc11337]
  },gloss,false)
 }
}
function avocadoHalf(p,R){
 // A thick slice of griddled bread with the dark edge still attached.
 const c=[[.92,.6,0x8c421b],[1,3,0xb5682e],[1,17,0xad5e21],[.91,20,0xe9c480],[.01,20.5,0xd59b4d]]
 surface(p,19,4,(u,v,j)=>{
  const a=TAU*u,[r,y,w]=c[j],d=r*(1+.056*sin(a*3)-.041*cos(a*4))
  return [49*cos(a)*d,y+.84*cos(6*a),44*sin(a)*d,w]
 },toast)
 // Overlapping slices fan out from the pit end.
 for(let j=0;j<7;j++){
  const f=p.sub(8.7*(j-3),0,-.19,21)
  surface(f,6,6,(u,v)=>{
   const a=pi*v,b=pi*u,h=sin(a)
   return [8*cos(b)*h-1.74+4*h,13*h*sin(b)+3*h,38*cos(a),
    blend(0x487323,0xdbd545,h*(.43+.47*u))]
  },herb,false)
 }
 const e=p.sub(-1,1,.33,34)
 crag(e,0,7,0,36,14,31,0xfffbe2,1,gloss,.067)
 crag(e,0,14,0,21,11,22,0xf8ab26,1,gloss,.061)
 for(let i=0;i<7;i++)
  seed(e,R.b(-17,18),24.5,R.b(-7,9),R.b(-pi,pi),i%3?0x436321:0x7d3f19,herb,3.63,1.34)
}
export function avocado(root,l){
 const p=dish(root,149,false,l),R=rng(7251)
 for(const s of [-1,1])avocadoHalf(p.sub(51*s,-38,-.14*s,1),R)
 greens(p.sub(-1,52,0,3),15,R,48)
 pickle(p.sub(-5,63,-.56,29))
}

// Two colours of roasted beet, walnuts, goat cheese and mixed greens.
export function beets(root,l){
 const p=dish(root,153,false,l),R=rng(733)
 greens(p.sub(0,0,0,4),24,R,88)
 for(let j=0;j<10;j++){
  const a=TAU*j/10+.143,r=96+R.b(-6,7)
  const f=p.sub(r*cos(a),r*sin(a),a+R.b(-.4,.3),7)
  const c=j%2?0xe9a126:0x5a1425
  surface(f,12,4,(u,v)=>{
   const b=TAU*u,w=sin(.016+pi*.988*v)
   return [30*w*cos(b),13-13*cos(pi*v),23*w*sin(b)*(1+.64*cos(b)),tint(c,1+.18*sin(3*b))]
  },gloss)
  const t=p.sub(72*cos(a),72*sin(a),a,26)
  if(j%2)for(let k=0;k<7;k++)
   crag(t,R.b(-8,15),R.b(4,15),R.b(-7,12),8,7,6,0xfff5dc,0,M.GLAZE)
  else for(let k=0;k<4;k++)
   crag(t,R.b(-3,15),R.b(3,8),R.b(-6,8),7,7,8,0xaa672a,0,toast,.24)
 }
 greens(p.sub(0,0,0,17),12,R,53)
 for(let i=0;i<8;i++)crag(p,R.b(-23,18),36,R.b(-16,22),6,4,5,0xfff3dc,0,M.GLAZE)
}

export function toscana(root,l){
 const p=dish(root,141,false,l),R=rng(962)
 lathe(p,[[.2,3],[44,1],[52,4],[75,33],[89,81],[90,90],[89,92],[85,92],[81,72]],
  0xfaf3de,undefined,23)
 lathe(p,[[83,76],[82,77],[.02,76]],0xe1bf87,gloss,23)
 const f=p.sub(0,0,.61,76)
 for(let j=0;j<20;j++){
  const t=f.sub(0,0,j*2.399).sub(R.b(11,69),0,R.b(-.78,.78))
  if(j%2===0)crag(t,0,0,0,9,4,8,0x99552d,0,toast,.27)
  else rocket(t,17,9,2,2,0x536227,0)
 }
 for(let j=0;j<36;j++){
  const t=f.sub(0,0,j*2.399).sub(R.b(14,78),0,R.b(-.54,.54))
  t.ball(0,.8,0,R.b(.75,2.4),j%3?0xad702b:0x73542c,gloss,.53,1.72,4)
 }
}
