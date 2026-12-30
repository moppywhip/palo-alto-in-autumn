import {M} from '../palette.js'
import {sign} from '../atlas.js'
import {soffitLamp} from '../stanfordMall/shopfront.js'
import {casement,entryPair} from '../stanfordMall/lease.js'
import {shell,pane,sides} from './promenade.js'
import {install,block} from './structures.js'
import {steak as u,wall,threshold,sideDoor,top as H} from './flemingPlan.js'
const limestone=0xe6e1d9,brick=0xcfaf86,ash=0x403b38,black=0x28252a
const steel=0x9b998f,bronze=0x85654e,wood=0x724732,silk=0xd9be94,coal=0x44372e
const glow=0xffdda2
const T=7.392,W=3.912
function logo(q,x,y,z,w){
 for(let [t,c]of [[0,black],[.041,0xefe9dd]]){
  sign(q,x-.042+t,y-.039+t,z+t,w,w*.241,'Fleming’s',c,'Snell Roundhand',764,-2)
 }
}
function east(q,w,l){
 const a=u.entry,b=u.width/2
 pane(q,0,1.233,T,limestone,.618,0,.911,M.EGGSHELL)
 pane(q,6.262,6.869,T,limestone,.026,0,.473,M.EGGSHELL)
 pane(q,6.869,w,T,limestone,.08,0,.308,M.EGGSHELL)
 for(let [x,X]of [[1.233,a-b],[a+b,6.262]])
  casement(q,l,x,X,.01,3.876,1,black,-.144,.169,2.692,.368,.071)
 entryPair(q,l,{entry:a,width:u.width},3.883,black,-.144,ash,true,2.692)
 pane(q,1.233,6.262,T,limestone,.117,6.124,.461,M.EGGSHELL)
 casement(q,l,1.233,6.262,4.407,6.124,3,ash,-.117,.207,0,.502,.08)
 q.box(3.73,5.239,-.308,5.038,1.813,.208,0x395267,M.GLASS)
 pane(q,1.233,6.262,4.423,limestone,.308,3.856,.679,M.EGGSHELL)
 q.box(3.747,4.147,.617,5.902,.492,.694,limestone,M.EGGSHELL)
 q.box(3.611,6.912,.529,6.999,.966,1.85,limestone,M.EGGSHELL)
 q.box(3.615,7.398,.521,7.095,.072,1.946,steel,M.METAL)
 for(const s of sides){
  soffitLamp(q,3.681+s*1.672,6.427,.891,l,ash,.081)
  q.box(3.744+s*2.61,1.873,s>0?.098:.67,.093,.334,.102,black,M.METAL)
 }
 logo(q,3.661,5.049,.071,4.291)
 sign(q,3.697,4.142,.967,4.455,.223,'PRIME STEAKHOUSE & WINE BAR',black,'Avenir Next',658,4)
 for(let a of [1.167,6.273])q.box(a,1.847,.034,.073,3.722,.05,ash,M.METAL)
}
function podium(q,_,l){
 q.box(0,.041,0,.593,.071,.388,black,M.METAL)
 q.pole(0,0,.087,1.112,.034,ash,M.METAL,.034,8)
 q.box(0,1.269,-.077,.618,.768,.071,black,M.METAL)
 q.box(0,1.274,-.034,.573,.72,.031,limestone,M.MATTE)
 if(!l)return
 sign(q,0,1.483,-.011,.464,.116,'Fleming’s',black,'Snell Roundhand',659,1)
 sign(q,0,1.319,-.009,.499,.056,'PRIME STEAKHOUSE',ash,'Avenir Next',576,2)
 sign(q,0,1.211,-.009,.389,.06,'& WINE BAR',ash,'Avenir Next',612,2)
 sign(q,0,1.045,-.009,.413,.046,'WELCOME',bronze,'Baskerville',630,6)
}
function veranda(p,l,w,i){
 const sill=.952
 const n=w>8?3:w>4?2:1
 for(let j=0;j<n;j++){
  const a=w*j/n,b=a+w/n
  pane(p,a,b,sill,brick,.112,0,.532,M.BRICK)
  pane(p,a,a+.465,W,brick,.124,sill-.012,.534,M.BRICK)
  pane(p,a+.465,b,W,ash,-.021,3.616,.391,M.METAL)
  casement(p,l,a+.465,b,sill,3.664,2,black,-.127,.132,0,.455,.043)
  const z=i===8&&j===2
  const h=z?2.213:i===6?1.964:i===4?1.27:1.739
  const x=(a+.465+b)*.5
  p.box(x,.93,.146,w/n,.085,.124,silk,M.LIMESTONE)
  // Dark roller shades outside, pale linen facing the tables.
  p.box(x,(3.581+h)/2,-.236,b-a-.459,3.628-h,.051,0x464639,M.FABRIC)
  p.box(x,(3.598+h)/2,-.271,b-a-.539,3.604-h,.029,0xcbbd9d,M.FABRIC)
  p.box(x,h,-.24,b-a-.451,.034,.084,bronze,M.METAL)
 }
}
function door(p,w,l){
 const a=threshold,b=sideDoor/2
 pane(p,0,a-b,W,wood,.019,0,.247,M.MAPLE)
 pane(p,a+b,w,W,wood,.022,0,.247,M.MAPLE)
 entryPair(p,l,{entry:a,width:sideDoor},3.027,ash,-.114,bronze,true,2.368)
 pane(p,a-b,a+b,W,wood,.021,3.018,.247,M.MAPLE)
 for(let s of sides){
  const x=a+1.383*s
  p.box(x,1.97,.127,.135,.463,.146,ash,M.METAL)
  p.box(x,1.981,.212,.089,.334,.066,glow,M.GLOW)
 }
 logo(p,threshold,3.399,.04,2.027)
}
function edgeRoof(p,w,l,i){
 const h=H+.263
 if(i===5)door(p,w,l)
 else veranda(p,l,w,i)
 const ext=i===5?1.573:1.172
 p.box(w*.5,W+.116,.288,w+.172,.292,ext,ash,M.METAL)
 p.box(w*.5,W-.021,.349,w+.153,.051,ext-.163,limestone,M.EGGSHELL)
 p.box(w*.5,W+.262,.353,w+.216,.123,ext+.021,black,M.METAL)
 p.box(w*.5,W+.334,.359,w+.233,.041,ext+.051,steel,M.METAL)
 pane(p,0,w,h,coal,-.032,W+.037,.391,M.STUCCO)
 if(l)for(let x of [.26,.764])soffitLamp(p,x*w,W-.049,.594,l,black,.056)
}
function panel(p,w,l,i){
 const n=i===14?3:5,dx=w/n
 const wall=i===14?limestone:brick
 pane(p,0,w,.776,wall,.089,0,.382,i===14?M.EGGSHELL:M.BRICK)
 pane(p,0,w,H+1.081,wall,.088,3.524,.384,i===14?M.EGGSHELL:M.BRICK)
 for(let j=0;j<n;j++){
  const f=p.sub((j+.5)*dx,0),X=dx*.5-.378
  for(let s of sides){
   let a=s>0?X:-dx*.5
   pane(f,a,a+.378,3.532,wall,.081,.758,.361,i===14?M.EGGSHELL:M.BRICK)
  }
  casement(f,l,-X,X,.76,3.547,2,black,-.071,.143,2.936,.414,.068)
  f.box(0,3.497,.157,dx-.662,.122,.56,steel,M.METAL)
  f.box(0,3.163,-.284,dx-.651,.738,.068,0xb9a890,M.FABRIC)
  f.box(0,2.547,-.291,dx-.625,.047,.128,black,M.METAL)
  f.box(0,.764,-.272,dx-.603,.071,.321,wood,M.MAPLE)
 }
 p.box(w/2,H+1.014,.062,w+.046,.164,.448,steel,M.METAL)
}
function service(p,w,l,i){
 if(i===14||i===17)return panel(p,w,l,i)
 const h=i===9||i===11?T:H+1.081
 pane(p,0,w,h,i===9||i===11?limestone:brick,.061,0,.331,i===9||i===11?M.EGGSHELL:M.BRICK)
 p.box(w/2,h-.075,.063,w+.034,.18,.436,steel,M.METAL)
}
function roof(p,_,l){
 p.box(19.653,5.133,-10.529,25.643,.281,18.176,0x9b9386,M.ROOF)
 p.box(31.707,7.326,-7.786,10.772,.149,8.172,limestone,M.ROOF)
 for(let s of sides){
  p.box(31.691,5.961,-7.799+s*3.929,10.721,2.873,.249,limestone,M.STUCCO)
 }
 p.box(26.428,5.972,-7.786,.257,2.91,8.189,limestone,M.EGGSHELL)
 const f=p.sub(14.761,4.341)
 f.box(0,6.279,0,1.621,3.469,1.322,limestone,M.BRICK)
 f.box(0,7.819,0,1.713,.479,1.471,steel,M.METAL)
 for(let j=0;j<5;j++)f.box(0,8.109+.092*j,0,1.442,.071,1.039,ash,M.METAL)
 for(let x of [4.13,8.222,12.174]){
  p.box(x,5.577,-9.921,2.712,1.518,3.811,0xbcb6ac,M.METAL)
  if(l)for(let s of sides)p.pole(x,-9.931+.818*s,6.314,.169,.593,ash,M.METAL,.572,18)
 }
}
export function flemings(plan){
 plan.envelope(u.path,'#bfa479')
 shell(plan,u,{height:H,front:u.p.length,door:-.144,more:{5:[threshold,sideDoor,-.114]},
  paving:M.SLATE,finish:0x6c6157,ceiling:0xe4dbc8})
 for(let j=0;j<u.p.length;j++){
  const e=wall(j)
  install(plan,e,(p,[i,w],l)=>{
   if(i===10)east(p,w,l)
   else if(i>=1&&i<=8)edgeRoof(p,w,l,i)
   else service(p,w,l,i)
  },[j,e.len],e.len+1.918)
 }
 install(plan,u.q,roof,null,41.107)
 const sign=wall(10).sub(1.754,.859,-.152)
 install(plan,sign,podium,null,.712)
 block(plan,sign,.604,.431)
}
