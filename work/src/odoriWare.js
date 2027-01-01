// Millimetres. The seat is at +Z. All serving pieces use the same
// coordinates in the booth and at the end of the sushi counter.
import {M,TAU,cos,sin,tint,rng} from './palette.js'
import {lathe,china,gloss,linen} from './tableware.js'

const umber=0x53342a,bronze=0xb79461,iron=0x30343a,foam=0xeee8d4
const celadon=0x70978e,deep=0x264452

// Pull the shoulders out from the circular foot and sweep the four
// corners upward. A narrow fired copper edge catches the lanterns.
export function platter(f,l,night){
 const body=night?0x293946:0xb9cfc5,rim=night?0x456073:0x7eaaa4
 const rings=[
  [.001,2.7],[.535,2.44],[.565,.26],[.606,.26],[.627,2.6],[.752,5.03],
  [.832,7.65],[.956,15.83],[.994,18.61,bronze],[1,20.47,bronze],
  [.991,21.6,rim],[.969,21.44,rim],[.941,19.86],[.854,11.24],[.822,10.68],
  [.719,10.23,body,.9],[.001,10.17,body,.868]
 ]
 const n=[20,40,84][l]
 const square=x=>Math.sign(x)*Math.pow(Math.abs(x),.335)
 lathe(f,rings,body,china,n,(a,r,h,c,o,j)=>{
  const x=square(cos(a)),z=square(sin(a))
  const corner=x*x*z*z*r**9
  const w=1+.0024*sin(7*a)+.001*cos(23*a)
  return [151*r*w*x,h+6.97*corner,r*w*z*(night?97:106),tint(c,1+.033*sin(13*a+j*.1)),o]
 })
 // Small spots in the glaze and a broken brush line around the rim.
 if(l===2){
  const r=rng(night?2837:374)
  for(let i=0;i<128;i++){
   const x=r.b(-113,113),z=r.b(-68,68)
   f.ball(x,10.35,z,r.b(.121,.75),r.pick([bronze,rim,iron]),china,.23,.32,4)
  }
 }
 return f.sub(0,0,0,10.52)
}
function tea(q,l){
 const n=[12,22,40][l]
 const line=0x2d485c,ash=0x8eb0a6
 const profile=[[.1,3],[17,3],[18,.22],[22,.22],[22.6,3.6],[24,4.56],[27,6],
  [30,13],[32,25],[32.34,32],[32.87,33.96,line],[32.82,37.2,line],[32.67,38.77],
  [32.72,52],[33,53.8,line],[33.02,55.6,line],[33.2,66],[34,78],
  [34.4,83.1,ash],[34.23,84.44,foam],[33.51,85.14,foam],[31.45,85.15],
  [30.64,84.3,ash],[30.23,73.2,celadon],[29.11,54,deep],[.02,20,deep]]
 lathe(q,profile,celadon,china,n,(a,r,y,c)=>{
  const d=(y>11?.349:.057)*cos(a*5+y*.092)+.37*sin(3*a)
  const drip=.59*sin(8*a)+.4*cos(5*a)
  return [(r+d)*cos(a),y+(y>31?drip:0),(r+d)*sin(a),tint(c,.979+.125*sin(4*a-.1*y))]
 })
 const green=0x879345
 lathe(q,[[30.51,74.14,0xc4bb67],[29.27,73.54,0x958e38],[27.84,73.38],[.01,73.33]],green,gloss,n)
 if(l===2){
  const r=rng(112)
  for(let i=0;i<17;i++){
   const a=r.b(2.991,4.025),rr=r.b(26.64,29.76)
   q.ball(rr*cos(a),73.77,rr*sin(a),r.b(.325,1.32),0xe1d797,gloss,.56,.621,6)
  }
  for(let j=0;j<4;j++)lathe(q,[[32.96,40.4+j*2.25],[33.12,41.32+j*2.25],[32.89,42.2+j*2.25]],
   j%2?celadon:ash,china,36)
 }
}

function shoyu(f,l){
 const n=[10,20,38][l]
 lathe(f,[[.1,2],[18.6,2],[19.5,.19],[24,.19],[25,3],[31,9],[37,18],
  [37.2,20,deep],[36,21.6,deep],[34.8,21.28,foam],[32.8,18.04],
  [30.41,17.33,deep],[28,13,deep],[22,6],[.01,5]],foam,china,n)
 lathe(f,[[29.88,15.2,0x9b5922],[28.4,14.43,0x4d2615],[22.53,14.21],[.09,14.1]],0x271b19,gloss,n)
}

function chopsticks(q,l){
 // The ends rest on a folded paper jacket. The tips lie across the
 // ceramic pillow, just above the grain of the counter.
 const paper=q.sub(-74,0,-.029)
 paper.box(0,1.202,0,86,2.163,32,foam,linen)
 paper.box(-27,2.489,0,6.72,.29,31.1,deep,linen)
 if(l)paper.box(-21.5,2.498,0,1.68,.31,31.1,bronze,linen)
 const rest=q.sub(77,0,-.074)
 lathe(rest,[[.01,.37],[7.7,.32],[10,3.25],[10.86,5.81],[9.6,6.75],[.01,6.78]],deep,china,l?14:8,
  (a,r,y,c)=>[r*cos(a),y+1.93*(r/11)**3*sin(a)**4,r*sin(a)*2.141,c])
 for(const side of [-1,1]){
  const at=t=>[t,5.332+(t+109)*.0197,(6.997-.01*t)*side]
  const n=l?10:6
  q.pipe(at(-111),at(113),3.02,umber,M.MATTE,1.39,n)
  if(l)for(const t of [-104,-95,-91,-63]){
   q.pipe(at(t),at(t+(t===-104?6:1.75)),3.11,t===-104?0xae4836:bronze,china,3.1,n,false)
  }
 }
}
export function odoriSetting(f,l,reverse){
 const s=reverse?-1:1
 tea(f.sub(s*202,-88),l)
 shoyu(f.sub(s*199,25),l)
 chopsticks(f.sub(0,132,.016),l)
}
