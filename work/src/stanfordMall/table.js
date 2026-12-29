import {M,pi,TAU,sin,cos,tint,rng} from '../palette.js'
import {black,charcoal,chrome,milk} from './shopfront.js'

// The same survey runs once for the collision/guest list and then for
// each display level. Chairs face +Z. The seat is 46.5 cm from the floor.
const brown=0x5a362a,white=0xe8e6dc,aluminium=0xb8b6ac
const ash=0xc89a64,snow=0xf6eee0,broth=0xd48332,celery=0x539545
export const outdoor=0,beech=1,bistro=2,terrace=3,patio=4
export function chair(q,l,style,c){
 const dining=style===bistro,weave=style===terrace||style===patio,outside=style===outdoor
 const leg=dining?0x392521:style===patio?0x443632:weave?white:charcoal
 const finish=dining?0x312420:weave?0x414042:outside?0x483930:c||0xb57949
 const base=dining?M.MAPLE:M.METAL
 q.box(0,.431,0,.445,.065,.427,dining?c||0x8d694b:finish,dining||weave?M.FABRIC:M.MAPLE)
 if(!l){
  q.box(0,.647,-.198,.447,.421,.051,finish,dining?M.MAPLE:M.METAL)
  q.box(0,.215,.008,.159,.413,.151,leg,base)
  return
 }
 const a=dining?.85:.877
 for(let s of [-1,1]){
  let d=s*.205
  q.beam([d,.003,-.202],[d,a,-.248],.027,.026,leg,base)
  q.beam([d,.003,.217],[d,.426,.168],.025,.026,leg,base)
  if(l===2)q.box(d,.382,0,.027,.041,.398,leg,base)
 }
 if(weave){
  q.box(0,.658,-.223,.411,.383,.024,finish,M.FABRIC)
  q.box(0,.857,-.234,.459,.029,.035,leg,M.METAL)
  for(let x of [-.212,.212]){
   q.box(x,.557,.179,.022,.263,.022,leg,M.METAL)
   q.box(x,.681,-.029,.033,.023,.451,leg,M.METAL)
  }
 }else if(dining){
  q.box(0,.806,-.246,.448,.113,.033,finish,M.MAPLE)
  for(let x=-.15;x<=.151;x+=.075)q.beam([x,.471,-.204],[x,.75,-.239],.023,.021,brown,M.MAPLE)
  if(l===2)q.box(0,.124,-.212,.439,.026,.027,leg,base)
 }else{
  const n=outside?5:3
  for(let i=0;i<n;i++){
   const t=(i+.5)/n
   q.box(0,.506+.361*t,-.211-.044*t,.449,.327/n,.027,tint(finish,(i%3)*.078+.88),M.PLANK)
  }
  if(l===2)for(let x of [-.209,.209])q.box(x,.134,.004,.022,.023,.387,leg,M.METAL)
 }
}
export function bench(q,w,l,c=0xc99665,base=black){
 for(let s of [-1,1]){
  q.box(s*(w*.5-.198),.218,0,.109,.423,.425,base,M.METAL,31)
  q.beam([s*(w*.5-.198),.408,-.187],[s*(w*.5-.198),1.01,-.301],.045,.053,base,M.METAL)
 }
 if(!l){
  q.box(0,.428,0,w,.073,.52,c,M.PLANK)
  q.box(0,.756,-.274,w,.51,.083,c,M.PLANK)
  return
 }
 for(let j=0;j<5;j++){
  q.box(0,.441,.202-.103*j,w,.047,.096,tint(c,1.03-.04*(j%3)),M.PLANK)
  q.box(0,.539+.104*j,-.184-.023*j,w,.096,.044,tint(c,1.012-.052*((j+2)%3)),M.PLANK)
 }
 if(l===2)for(let x of [-w*.5+.192,w*.5-.192])for(let j=0;j<5;j++)q.disk(x,.534+.104*j,-.161-.023*j,.007,.007,chrome,M.CHROME,6)
}
export function fries(q,R){
 q.box(.102,.017,.036,.122,.031,.101,white,M.PLA)
 for(let j=0;j<9;j++){
  const x=R.b(.076,.138),z=R.b(.015,.068)
  q.beam([x,.032,z],[x+R.b(-.049,.046),R.b(.073,.109),z+R.b(-.021,.032)],.012,.012,R.pick([0xf4c460,0xd48830,0xffda72]),M.MATTE)
 }
}
export function burger(q,R){
 q.pole(0,0,0,.024,.061,0xd99246,M.MATTE,.069,10)
 q.pole(0,0,.022,.024,.067,0x70331d,M.MATTE,.068,11)
 q.sub(0,0,.47).box(0,.047,0,.115,.008,.116,0xf6b833,M.MATTE)
 q.pole(0,0,.05,.009,.061,0xc9471d,M.MATTE,.064,9)
 for(let i=0;i<4;i++)q.sub(0,0,i*1.579).ball(0,.063,.054,.051,R.pick([celery,0x92ae39]),M.MATTE,.012,.029,6)
 q.ball(0,.079,0,.069,0xe09b44,M.MATTE,.031,.066,9)
}
export function cup(q,x,z,juice=false){
 const h=juice?.128:.157
 q.pole(x,z,0,h,.036,juice?0x9d5022:white,juice?M.CHROME:M.MATTE,.046,9)
 q.pole(x,z,h-.001,.004,.049,juice?0x7a361d:0xebefe9,M.MATTE,.05,9)
 if(!juice){
  q.pipe([x,h,z],[x+.018,h+.103,z],.004,0x638f37,M.PLA,.004,5)
  q.disk(x,.093,z+.043,.024,.019,0x76a838,M.MATTE,7)
  q.front(x,.093,z+.044,.051,.004,white)
 }
}
function chinese(q,R,full){
 q.pole(0,0,0,.012,.093,milk,M.METAL,.134,13)
 q.pole(0,0,.012,.008,.132,0xfffdfa,M.METAL,.134,13)
 for(let s of [-1,1])q.box(.171+.006*s,.011,-.003,.006,.006,.221,0x39271e,M.MAPLE)
 if(!full)return
 q.pole(-.163,.051,0,.049,.026,milk,M.METAL,.051,10)
 q.pole(-.163,.051,.047,.004,.046,0x542320,M.METAL,.046,9)
 const c=R()<.5?broth:0x8b4126
 for(let j=0;j<11;j++){
  const r=R.b(.016,.092),t=R()*TAU
  q.ball(sin(t)*r,.041,cos(t)*r,.019,R.pick([c,c,celery,c,0xe1ad53,0x93341b]),M.MATTE,.015,.028,5)
 }
}
function spread(q,l,dining,full,R){
 if(l<2)return
 const p=q.sub(0,0,0,.776)
 if(dining){
  p.box(-.157,.007,.01,.057,.012,.166,0x2d2521,M.FABRIC)
  chinese(p,R,full)
  if(full)cup(p,.143,.158,true)
 }else if(full){
  p.box(0,.012,-.02,.377,.023,.263,aluminium,M.METAL)
  p.flat(0,.026,-.02,.368,.251,white,M.MATTE)
  burger(p.sub(-.061,-.022,0,.03),R)
  fries(p.sub(.013,-.012,0,.024),R)
  cup(p,.188,.156)
 }
}
// [x,z,yaw,width,occupation codes,bench side,style,optional round top].
// The negative side goes first, from left to right.
export function diningTable(q,l,plan,w,guests=[],booth=0,style=beech,round=false,dish=spread){
 const n=w>.938?2:1
 const dining=style===bistro||style===terrace,outside=style===outdoor
 const color=outside?0xb47a4c:style===terrace?0x74665c:dining?0x845038:ash
 const trim=outside?white:dining?0x302621:black
 const R=rng(q.x*18.213+q.z*47.13)
 const gap=dining?.679:.641
 if(plan)plan.nav.push(g=>g.rect(q,0,0,w,.733))
 else{
  if(round)q.pole(0,0,.721,.054,w*.5,color,M.MAPLE,w*.5,l===2?23:11)
  else q.box(0,.749,0,w,.052,.737,color,M.MAPLE)
  if(outside){
   for(let u of [-w*.44,w*.44]){
    q.box(u,.031,0,.039,.04,.723,trim,M.METAL)
    q.box(u,.702,0,.046,.048,.718,trim,M.METAL)
    for(let v of [-.337,.337])q.box(u,.367,v,.037,.712,.039,trim,M.METAL)
   }
  }else for(let i=0;i<n;i++){
   const x=(i-(n-1)*.5)*w*.463
   q.pole(x,0,0,.033,.25,trim,M.METAL,.237,l===2?10:6)
   q.pole(x,0,.029,.704,.051,trim,M.METAL,.048,7)
  }
  if(l===2&&!round){
   if(outside)for(let i=1;i<5;i++)q.flat(0,.776,(i/5-.5)*.735,w,.006,0x573c30)
   if(dining&&n===2){
    for(let x of [-.051,.051]){
     q.pole(x,0,.776,.068,.026,x>0?milk:black,M.METAL,.022,7)
     q.pole(x,0,.842,.012,.021,chrome,M.CHROME)
    }
   }
  }
 }
 for(let side of [-1,1])for(let i=0;i<n;i++){
  const k=guests[(side===-1?0:n)+i]
  const x=(i-(n-1)*.5)*w/n
  const f=q.sub(x,gap*side,side===1?pi:0)
  if(plan){
   if(booth!==side)plan.nav.push(g=>g.rect(f,0,-.016,.452,.457,.042))
   if(k)plan.seat(f,k)
  }else{
   if(booth!==side)chair(f,l,style)
   dish(f.sub(0,gap-.171),l,dining,!!k,R)
  }
 }
}
export function tables(q,l,plan,rows,baseStyle){
 for(let [x,z,a,w,guests,booth,style=baseStyle,round,dish]of rows)diningTable(q.sub(x,z,a),l,plan,w,guests,booth,style,round,dish)
}
export function fixedBench(q,l,plan,w,wood,steel){
 if(plan){
  plan.nav.push(g=>g.rect(q,0,-.024,w,.517))
  plan.bench(q,Math.max(1,Math.floor(w/.778)),.774)
 }else bench(q,w,l,wood,steel)
}
