// Wooden produce islands with tiered slat crates, folded banana bunches
// and tabletop price cards. All geometry and print drawn for this model.
import {M,pi,sin,cos,rng,tint,round,max,TAU} from './palette.js'
import {marketCard,chalkboard,wrapper} from './marketLabels.js'
import {sign} from './atlas.js'
import {bucket} from './marketPorch.js'
const cedar=0xa46236,birch=0xf0bd75,hay=0xd59044,slate=0x322c22,nut=0x754127,ivory=0xffebca,
      red=0xb92e1e,polished=0x818483,pine=0x265035
const names=['BANANAS','AVOCADOS','MANDARINS','MELONS','APPLES','PEPPERS','POTATOES','LEMONS','SQUASH','TOMATOES']
const fruit=[
 [0xe7d527,0xefe052,0x84ac39],[0x3d592b,0x556535,0x303718],[0xe07a11,0xe68a26,0xf6b034],
 [0x407140,0x73904d,0x244b29],[0xc93a1c,0xa72314,0xd0592e],[0xd03123,0xcda620,0x489436],
 [0xa66d43,0xb78447,0xc79456],[0xe3b523,0xe8cf42,0xf1ac1c],[0xd16129,0xe67c10,0xb66922],[0xad3721,0xba2417,0xb13021]
]
function banana(q,r,l){
 let c=r.pick(fruit[0])
 if(l<2){q.ball(0,.074,0,.081,c,M.MATTE,.074,.109,5);return}
 const v=q.sub(0,0,r.b(-.417,.362))
 for(let j=-1;j<3;j++){
  let x=.031*j,d=.024*j,y=.042-.014*j
  v.pipe([0,.169,-.095],[x,y,-.016+d],.014,c,M.VINYL,.023,5,false)
  v.pipe([x,y,-.016+d],[x*1.057,y+.008,.079+d],.023,c,M.VINYL,.018,5,false)
  v.pipe([x*1.057,y+.008,.079+d],[x*.749,y+.051,.134+d*.515],.018,tint(c,.954),M.VINYL,.007,5)
  v.pole(x*.749,.134+d*.515,y+.051,.009,.007,0x644119,M.PLANK,.005,4)
 }
 v.pipe([0,.156,-.094],[.018,.188,-.116],.022,0x826c26,M.MATTE,.015,5)
}
function single(f,x,y,z,j,R,l,big){
 let c=tint(R.pick(fruit[j]),R.b(.888,1.162))
 if(!j){banana(f.sub(x,z,0,y-.055),R,l);return}
 let r=(big?.121:.067)*R.b(.848,1.029),H=big?r*.839:r*R.b(.81,1.223)
 f.ball(x,y,z,r,c,M.VINYL,H,r*(j===3?1.19:.961),l===2?7:5)
 if(l!==2)return
 if(j===3){
  // Bands follow the green skin rather than hovering over the melons.
  for(let a=1;a<8;a+=2){
   let u=pi*a/8
   f.pipe([x+cos(u)*r*.951,y+sin(u)*H*.961,z-.04],[x+cos(u)*r*.968,y+sin(u)*H*.978,z+.041],.006,0x899b4a,M.MATTE,.007,4)
  }
 }else if(j===4||j===2||j===9||j===5||j===8){
  const a=R()*TAU,d=H*.974
  f.pipe([x,y+d-.011,z],[x+cos(a)*.013,y+d+.019,z+sin(a)*.013],.007,0x4e5122,M.MATTE,.0041,4)
  if(R()<.328){
   const g=f.sub(x,z,a)
   g.b.tri(g.p(0,y+d,0),g.p(.033,y+d+.002,.017),g.p(.053,y+d-.007,-.008),0x606a26,M.MATTE)
  }
 }
}
function crate(q,w,d,j,r,l,boxed=false){
 const C=boxed?(j===6?0xb68e62:0xffe6bb):birch
 q.box(0,.051,0,w-.016,.097,d-.026,0x88512a,M.PLANK,31)
 q.box(0,.112,0,w-.026,.061,d-.026,tint(r.pick(fruit[j]),.82),M.STONE,31)
 for(let s of [-1,1]){
  for(let k=0;k<(boxed?1:2);k++)
   q.box(0,boxed?.09:.048+.087*k,d*.476*s,w-.007,boxed?.187:.074,.028,C,boxed?M.MATTE:M.PLANK,31)
  q.box((w*.5-.031)*s,.098,0,.041,.202,d*.89,C,boxed?M.MATTE:M.PLANK,31)
  if(l&&boxed){
   const v=q.sub(0,d*.5*s,s===1?0:pi)
   v.front(0,.115,.005,w*.233,.022,nut,M.MATTE)
   sign(v,0,.049,.007,w*.83,.061,'SUN  ✹  DISK',0x213962,'Fraunces',650,3)
  }
 }
 if(!l)return
 let big=j===3||j===8,step=big?.237:!j?.216:.131
 let n=max(2,round((w-.056)/step)),m=max(1,round((d-.048)/step))
 for(let i=0;i<n;i++)for(let a=0;a<m;a++){
  let x=(i+.5-n*.5)*(w-.071)/n,z=(a+.5-m*.5)*(d-.063)/m
  if(l===1&&(i+a)%3===1)continue
  const hump=1.0-(x/w)**2-(z/d)**2,Y=r.b(.183,.227)+.076*hump+(big?.029:0)
  single(q,x+r.b(-.011,.012),Y,z+r.b(-.011,.012),j,r,l,big)
 }
}
export function produceStand(f,o,l){
 const {w,d,variant:v,kind}=o,j=kind==='board'?6:kind==='tower'?v?9:8:v
 const stem=kind==='bananas',R=rng(67893+j)
 const levels=stem?3:kind==='tower'?2:1,board=kind==='board'
 if(kind==='posies'){
  f.box(0,.291,0,w-.061,.58,d-.096,cedar,M.PLANK)
  f.box(0,.601,0,w,.117,d,birch,M.PLANK)
  for(let side of [-1,1])for(let i=0;i<5;i++)bucket(f,(i-2)*.199*w,.663,side*.305,l,38+v*109+i*4+side,v===1)
  if(l)for(let i=0;i<5;i++)bucket(f,(i-2)*.199*w,.862,0,l,77+v*109+i*4,v===0)
  for(let i=0;i<5;i++)f.pole((i-2)*w*.199,0,.652,.219,.188,pine,M.METAL,.202,7)
  return
 }
 const top=stem?.187:board?.51:levels===2?.525:.661
 f.box(0,.078,0,w-.169,.12,d-.177,nut,M.PLANK)
 f.box(0,top*.5+.053,0,w-.106,top-.117,d-.144,cedar,M.PLANK)
 if(l)for(let s of [-1,1]){
  for(let i=0;i<4;i++)f.box(0,.136+(top-.082)*(i+.5)/4,s*(d*.5-.041),w-.056,(top-.095)/4-.015,.051,tint(cedar,1+.109*sin(i)),M.PLANK,31)
  for(let a of [-1,1])f.box(w*.483*s,top*.5+.048,d*.468*a,.073,top-.037,.088,birch,M.PLANK)
 }
 for(let k=0;k<levels;k++){
  let y=top+.453*k,D=d*(1-k*.11)
  f.box(0,y,0,w,.063,D,hay,M.PLANK)
  let n=max(1,round(w/.708))
  for(let i=0;i<n;i++)for(let a of [-1,1]){
   let idx=stem?j:i===n-1&&j>1?(j+1)%9+1:j
   let z=a*D*.25,x=w*((i+.5)/n-.5)
   crate(f.sub(x,z,a===1?0:pi,y+.032),w/n-.014,D*.49,idx,R,l,board||j===1||j===6)
   if(k===levels-1&&i%2===0){
    const v=f.sub(x,a*(D/2-.049),a<0?pi:0)
    v.pole(.094,0,y+.14,.286,.009,nut,M.PLANK,.009,4)
    marketCard(v,.098,y+.4,.002,.233,names[idx],idx,l)
   }
  }
  if(k>0)for(let s of [-1,0,1])f.box(s*w*.471,y-.189,0,.067,.464,D*.913,nut,M.PLANK)
 }
 for(let a of [0,pi]){
  const g=f.sub(0,0,a)
  if(board)chalkboard(g,0,.431,d/2,.978,.694,'CITRUS','fresh today',1)
  if(stem)chalkboard(g.sub(-w*.503,0,pi/2),0,1.261,0,1.059,.727,'BANANAS','by the bunch',4)
 }
}
export function produceFlags(f,l){
 if(!l)return
 // Paper streamers cross between columns along the fruit tables.
 const r=rng(51411)
 for(let [cx,cz]of [[264.049,86.993],[274.19,78.033]]){
  for(let row=0;row<5;row++){
   const a=(row*.823+.051)*1.171
   let v=f.sub(cx,cz,a),w=row%2?3.56:4.811
   if(cx<265&&(row===1||row===2))w=3.119
   const y=x=>3.222+.21*x/w-.413*sin(pi*x/w)
   for(let i=0;i<14;i++){
    let x=i*w/14,X=(i+1)*w/14
    v.pipe([x,y(x),0],[X,y(X),0],.004,ivory,M.MATTE,.004,4)
    if(i===0)continue
    let c=r.pick([0x228941,0x458947,0x568137,0x296d39])
    const u=v.sub(x,0,r.b(-.68,.661),y(x))
    for(let j of [-1,1]){
     let o=u.p(0,-.258,.042)
     u.b.quad(u.p(0,0,0),u.p(j*.085,-.04,0),u.p(.11*j,-.172,-.026),o,c,M.MATTE)
     if(l===2)for(let i=0;i<4;i++){
      let p=-.066-i*.041
      u.pipe([0,p,.022],[j*.091,p-.049,-.005],.003,0x93ba5c,M.MATTE,.003,4)
     }
    }
    if(i%4===1){
     let h=r.b(.182,.438)
     v.pipe([x,y(x),0],[x,y(x)-h,.018],.004,ivory,M.MATTE,.004,4)
     for(let j=0;j<3;j++)v.ball(x+sin(j*2.1)*.055,y(x)-h-.09,cos(j*2.1)*.048,.067,[0xd43028,0xe78e18,0x612079][Math.floor(i/4)%3],M.FABRIC,.113,.068,7)
    }
   }
   v.pipe([w,y(w),0],[w,3.692,0],.006,ivory,M.MATTE,.006,4)
  }
  for(let [i,a] of [0,pi/2,pi,-pi/2].entries()){
   const v=f.sub(cx,cz,a)
   if(i%2!==(cx<265?1:0))continue
   chalkboard(v,0,2.04,.13,1.348,.924,cx<265?'CEVICHE':'SEASONAL',cx<265?'wild caught':'fall favorites',i)
  }
 }
}

