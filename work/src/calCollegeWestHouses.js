// Paired garages on Yale. The roof projects over each window box and
// doubles back above the porch. The walls step out again at the yard.
import {pi,M,rng} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {pane,downpipe} from './calAshMasonry.js'
import {bush} from './garden.js'
const eave=5.712,ridge=7.25,crown=6.606
const cream=0xeee1cd,white=0xf5eee1,roof=0x6d6a65,copper=0x9d693b
const color=s=>s>0?0xcea066:0x888a7e
const frame=(f,s)=>f.sub(s>0?-305.882:-305.962,s>0?-224.482:-236.056,pi/2+.011)
function roofline(q,l,w,d){
 const a=w/2+.387,z=.574,Z=-d-.498
 const sz=(x,t)=>eave+(z-t)*(ridge-eave)/a,ez=(x,t)=>eave+(t-Z)*(ridge-eave)/a
 facet(q,[-a,z,a,z,0,z-a],sz,roof,M.SHAKE,.094,cream)
 facet(q,[-a,Z,0,Z+a,a,Z],ez,roof,M.SHAKE,.094,cream)
 for(let sign of [-1,1]){
  facet(q,[sign*a,z,0,z-a,0,Z+a,sign*a,Z],x=>ridge-sign*x*(ridge-eave)/a,roof,M.SHAKE,.093,cream)
  q.box(sign*a,eave-.044,(z+Z)*.5,.105,.137,z-Z+.074,cream,M.PLANK)
  if(l)for(let v of [z,Z])q.beam([sign*a,eave+.025,v],[0,ridge+.018,v+(v!==Z?-a:a)],.083,.086,roof,M.SHAKE)
 }
 for(let v of [z,Z])q.box(0,eave-.061,v,2*a+.112,.123,.103,cream,M.PLANK)
}
function front(q,s,l){
 const ochre=color(s),garage=s>0?0x9e734b:0x6f675d
 q.box(0,4.274,.129,3.719,2.972,.624,ochre,M.SHAKE,47)
 q.b.tri(q.p(-1.917,5.609,.443),q.p(1.917,5.609,.443),q.p(0,crown,.443),ochre,M.SHAKE)
 for(let i of [-1,1]){
  const k=i*2.066,y=x=>crown-(crown-eave)*x/k
  facet(q,[0,.992,k,.992,k,-1.025,0,-2.661],y,roof,M.SHAKE,.102,0x82664e)
  q.beam([0,crown-.023,.982+i*.003],[k,eave-.044,.982+i*.003],.171,.199,white,M.PLANK)
  q.box(k*.744,y(k*.744)-.211,.688,.137,.154,.726,cream,M.PLANK)
  q.beam([k*.744,y(k*.744)-.591,.434],[k*.744,y(k*.744)-.254,.836],.099,.131,cream,M.PLANK)
  q.box(i*1.408,1.411,-.697,.156,2.667,.343,white,M.PLANK)
 }
 q.box(0,6.247,.735,.146,.438,.531,cream,M.PLANK)
 pane(q,l,0,4.539,.494,1.819,1.493,white,0x738589,3,4,s<0,.051)
 q.box(0,1.391,-.747,2.713,2.582,.118,garage,M.PLANK,15)
 q.box(0,2.611,-.611,2.974,.162,.271,cream,M.PLANK)
 for(let i=0;i<7;i++){
  const x=(i-3)*.349
  q.front(x,2.18-.078*(x*x),-.675,.306,.492-.066*x*x,0x333534,M.WINDOW)
 }
 for(let i=-3;i<4;i++)q.box(i*.359,2.761,-.264,.086,.143,.934,cream,M.PLANK)
 q.box(0,2.77,.082,2.992,.151,.17,cream,M.PLANK)
 if(!l)return
 for(let i=0;i<4;i++)q.front(0,.391+.393*i,-.684,2.665,.019,0x61584c,M.PLANK)
 if(s<0){
  q.box(0,3.522,.58,1.111,.227,.447,white,M.PLANK,31)
  for(let x of [-.384,.384])q.beam([x,3.176,.451],[x,3.419,.729],.078,.106,white,M.PLANK)
  const r=rng(112)
  bush(q,.176,3.608,.642,.167,.383,0x63683f,r,l,0xd3aa54)
 }
}
function rooms(q,s,l,w,d){
 const c=color(s)
 q.box(0,4.247,-d/2,w,2.822,d,c,M.SHAKE,15)
 q.box(0,1.445,-(d+.989)/2,w-.291,2.98,d-1.033,c,M.CLAP,15)
 q.box(0,2.884,-d/2,w+.14,.127,d+.251,cream,M.PLANK,47)
 const p=q.sub(-2.362*s,0)
 front(p,s,l)
 pane(q,l,.216*s,4.427,.042,.966,2.089,cream,0x8eabaa,1,1)
 pane(q,l,2.728*s,4.382,.047,2.221,1.492,white,0x686d6d,3,6,s<0,.044)
 q.box(2.675*s,3.419,.129,2.384,.111,.269,cream,M.PLANK)
 const porch=q.sub(2.427*s,-.029)
 porch.box(0,2.918,.162,4.477,.136,1.995,cream,M.PLANK)
 for(let x of [-1.996,1.996])porch.box(x,1.519,.978,.21,2.723,.204,cream,M.PLANK,15)
 porch.box(0,2.861,1.132,4.466,.235,.099,0x948875,M.PLANK)
 porch.box(0,.206,-.058,4.368,.237,2.011,0x977d5c,M.PLANK,31)
 pane(porch,l,0,1.586,-.927,2.287,2.016,cream,0x58686a,3,3)
 for(let i of [-1,1]){
  const side=q.sub(i*w*.5,-d/2,-i*pi/2)
  for(let x of [-d*.311,.247,d*.308])pane(side,l,x,4.351,.044,1.325,1.425,cream,0x5f6967,2,2,true)
  for(let x of [-d*.262,d*.246])pane(side,l,x,1.709,-.103,1.313,1.201,cream,0x646d6c,2,2)
  downpipe(side,l,-d*.5+.362,5.643,.126,0x83796a)
 }
 const back=q.sub(0,-d,pi)
 for(let x of [-2.581,0,2.581]){
  pane(back,l,x,4.353,.049,1.71,1.33,cream,0x606a68,3,2)
  pane(back,l,x,1.573,.074,1.505,1.401,cream,0x636a64,3,2,true)
 }
 if(s>0){
  q.box(w*.5-.257,3.277,-2.975,.979,6.681,.892,copper,M.BRICK,15)
  q.box(w*.5-.248,6.632,-2.978,1.078,.153,1.027,cream,M.CONCRETE)
 }
}
export function yaleHouse(f,s,l,g){
 const q=frame(f,s),w=s>0?10.149:9.312,d=s>0?10.683:10.934
 if(g){
  g.rect(q,0,-(d+.936)/2,w-.178,d-.866,.047)
  g.rect(q,s*2.424,-.084,4.294,2.051,.054)
  g.rect(q,-s*2.366,-.917,2.981,.738,.053)
  return
 }
 roofline(q,l,w,d)
 rooms(q,s,l,w,d)
}
