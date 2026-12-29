import {M,pi,rng,TAU,sin,cos,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {glass} from '../display.js'
import {madewell,tory,weekend,coach,T} from './aislePlan.js'
import {fitOut,casement,entryPair,roomShell} from './lease.js'
import {sconce,panel} from './fabric.js'
import {litShop,portal,rowLamps,blade,awning} from './boutique.js'
import {boxRug,mirror,wardrobe,placard} from './fittings.js'
import {goods,lantern,design,shelf} from './atelier.js'
import {milk,glow,black,chrome,brass,rail,wall,boards,letters} from './shopfront.js'
import {handbag,jacket,shoe,stack,form} from './merch.js'
import {leafPot,portrait,ring} from './salon.js'
import {casework,globe,display,rounded} from './retail.js'

const P=pi*.5,indigo=0x344a5d,navy=0x243142,cement=0xb2ab9e,ink=0x2e2c28,white=0xede7dc,marigold=0xcb6728
const olive=0x675f42,red=0x9a482d,ivory=0xe5d3b7,linen=0xe7dece,pine=0xd1a875,bronze=0x6d573d,sand=0xb6a68c,stone=0xd5c3ad
const jeans=[0x3c5166,0x6e8ca3,0x323a4b,0x232325,0xb46f38,0xa2b0b3,0x343d4b]
const canvas=[0xb38f6a,0x49413a,0xe6ddd1,0xad6637,0x696647,0xc09864,0x46372b]
const shirts=[0xf2e5c7,0x924e37,0xe8ddbf,0x453f39,0x755237,0x515b5d,0xe2b06e]
const colors=[0xc98042,0x423532,0x89443c,0x565343,0xbf9262,0xe8d4bb,0x5b3430]
const looks={wood:pine,trim:ink,base:linen,finish:ivory,drape:0x786f65,ink:ink,brand:'Madewell',h:2.786,tones:jeans,pairs:[jeans,shirts,canvas,jeans],skirt:0}
const denim=[
 [2.043,-1.126,3.174,1.251,0,'window',0],[8.572,-1.183,3.247,1.232,0,'window',2],
 [.647,-5.251,4.611,.773,-P,'stack'],[10.048,-4.706,3.752,.744,P,'bag',2],
 [.637,-10.229,4.666,.721,-P,'bay',3],[10.031,-8.319,3.181,.724,P,'wall',1],
 [.646,-15.341,4.786,.723,-P,'bay',1],[10.044,-12.948,5.675,.779,P,'mix',0],
 [10.067,-17.422,2.819,.686,P,'wall',2],[10.016,-20.951,3.931,.696,P,'glass'],
 [4.972,-5.324,3.521,1.27,.032,'shirts'],[5.891,-8.664,2.836,1.277,-.009,'table',1],
 [2.843,-10.772,4.266,.753,-P,'rail',0],[7.34,-12.995,3.917,.646,P,'rail',1],
 [4.371,-14.938,3.411,1.441,-.024,'shirts'],
 [3.546,-19.033,5.327,.834,0,'shop'],[3.829,-21.686,6.114,.511,0,'jeans'],
 [7.482,-18.981,1.141,1.23,0,'pot'],[7.909,-21.118,1.827,.739,.074,'low'],
 [5.721,-23.98,1.777,.258,0,'dress'],[7.532,-23.98,1.777,.258,0,'dress'],[9.384,-23.98,1.777,.258,0,'dress']]
function denimBar(q,l,u){
 const {w,d}=u
 portal(q,l,u,T,white,M.BRICK,ink,3.316,.314,3,.312,2.589,-.151,false,1.383)
 q.box(w*.5,4.051,.084,w-.196,1.348,.159,white,M.BRICK)
 letters(q,w*.5,4.048,.216,4.142,.822,'Madewell',ink,'Script',508,1,false,.043)
 awning(q,l,2.037,3.518,2.91,.983,navy,'Madewell',white)
 awning(q,l,8.574,3.632,2.908,.973,navy,'Madewell',white)
 blade(q,l,.398,3.844,.421,white,'Madewell',black)
 litShop(q,l,u,4.288,white,M.BRICK,ink,3,15,ink)
 if(!l)return
 boxRug(q.sub(5.058,-5.296),4.917,2.954,0x957258,0xbd9f72)
 goods(q,l,denim,looks,(p,w,d,k)=>{
  if(k!=='jeans')return false
  shelf(p,l,w,d,2.784,jeans,pine,ink,3)
  p.box(0,3.296,0,w,1.054,d-.016,indigo,M.PLANK)
  sign(p,0,3.437,d*.5+.019,3.154,.348,'DENIM BAR',white,'Narrow',718,6)
  sign(p,0,3.085,d*.5+.017,2.134,.19,'Madewell',white,'Script',452,1)
  return true
 })
 for(let x of [2.82,5.256,7.523])for(let z of [-5.284,-14.991,-19.022]){
  q.pole(x,z,2.864,1.42,.011,ink,M.METAL)
  q.pole(x,z,2.664,.243,.298,ink,M.METAL,.104,13,false)
  q.pole(x,z,2.666,.029,.267,glow,M.GLOW,.216,13)
 }
 for(let i=0;i<3;i++){
  let x=1.183+i*.929
  q.box(x,2.516,-2.514,.888,1.052,.067,i%2?indigo:ink,M.METAL)
  sign(q,x,2.517,-2.465,.813,.148,['WIDE LEG','STRAIGHT','VINTAGE'][i],milk,'Narrow',752,2)
  q.pole(x,-2.513,3.042,1.274,.009,ink,M.METAL)
 }
}
const orange=[marigold,0x542a2b,0xe3caa1,0x825a45,0x2e384b,0xb26345,0xebe2ca]
const torySet={wood:0xaf8559,trim:brass,base:ivory,finish:0xe4b47e,drape:0xc0945a,ink:linen,brand:'TORY BURCH',h:2.721,tones:orange,skirt:2}
const prussian=[
 [1.094,-.984,1.527,.936,0,'window',4],[5.179,-.912,1.217,.89,0,'stand',2],
 [.534,-4.693,4.352,.657,-P,'bag'],[5.514,-4.83,4.689,.67,P,'shoe'],
 [.576,-9.133,4.019,.698,-P,'bay',2],[5.589,-9.025,3.378,.611,P,'wall',1],
 [.461,-12.117,1.672,.189,-P,'glass'],[5.561,-13.561,5.132,.711,P,'mix'],
 [.598,-16.026,5.343,.749,-P,'bag'],[5.52,-17.731,2.814,.641,P,'bay',1],
 [2.899,-4.867,1.217,1.227,0,'petal'],[3.147,-8.552,2.439,1.058,0,'table',1],
 [3.102,-12.032,1.683,.859,.104,'low'],[3.013,-15.739,2.398,1.038,.012,'shirts'],
 [2.192,-19.388,3.638,.834,0,'shop'],[1.915,-22.001,3.289,.65,0,'bag'],
 [1.362,-24.51,1.72,.199,0,'dress'],[3.139,-24.51,1.721,.205,0,'dress'],[5.311,-23.573,1.54,.74,P,'pot']]
function monogram(q,x,y,z,r,c){
 ring(q,x,y,z,r,c,M.CHROME,r*.077,23)
 for(let s of [-1,1]){
  q.box(x,y+r*.133*s,z,r*1.288,r*.185,.036,c,M.CHROME)
  q.box(x,y+r*.42*s,z,r*.191,r*.667,.044,c,M.CHROME)
  for(let a of [-1,1])q.box(x+a*.574*r,y+s*.237*r,z,r*.151,r*.292,.038,c,M.CHROME)
 }
}
function tangerine(q,l,u){
 let {w,d}=u
 portal(q,l,u,T,marigold,M.MAPLE,bronze,3.263,.241,1,.374,0,-.167,false,1.792)
 for(let x of [.177,2.069,4.277,w-.163])q.box(x,1.811,.116,.154,3.621,.177,0xd0783a,M.MAPLE)
 const z=.083
 q.box(w*.5,4.229,.016,w-.102,1.734,.171,0xc4632b,M.MAPLE)
 for(let x of [.13,w-.128])q.box(x,4.219,.102,.061,1.72,.071,brass,M.CHROME)
 rail(q,0,w,3.307,.279,.075,brass,.106)
 rail(q,0,w,5.142,.323,.094,brass,.071)
 letters(q,w*.5,3.872,.129,3.742,.437,'TORY BURCH',0xf9d997,'Serif',655,6,true)
 monogram(q,w*.5,4.621,.156,.312,brass)
 litShop(q,l,u,4.306,0xe7aa66,M.STUCCO,brass,2,15,bronze)
 if(!l)return
 for(let z of [-5.306,-13.833]){
  const r=q.sub(w*.5,z)
  boxRug(r,4.226,5.816,0x9b6d4b,0xd8a769)
  if(l===2)for(let j=0;j<7;j++)for(let i=0;i<4;i++){
   const a=r.sub((i-1.5)*.92,(j-3)*.741,.761,.017)
   a.flat(0,0,0,.292,.292,j%2?0xd7af75:0x783e29,M.FABRIC)
  }
 }
 goods(q,l,prussian,torySet,(p,w,d,k)=>{
  if(k!=='petal')return false
  p.pole(0,0,.032,.741,.428,0xbe8954,M.MAPLE,.428,15)
  p.pole(0,0,.764,.063,.617,0xe6bf84,M.LIMESTONE,.612,17)
  for(let s of [-1,1])handbag(p.sub(.28*s,0,s*.33,.836),s>0?orange[4]:orange[0],l,1.346,2)
  return true
 })
 for(let z of [-4.473,-9.617,-14.091,-19.448])lantern(q,l,3.01,z,2.783,4.279,.474,brass)
 for(let i=0;i<3;i++){
  let p=q.sub(.159,-9.698-2.527*i,-P)
  p.box(0,3.345,0,1.571,.939,.073,bronze,M.METAL)
  monogram(p,0,3.339,.052,.306,brass)
 }
}
const beige={wood:0xe9dac5,trim:0x79736a,base:0xc6a07d,finish:0xe0d9c9,drape:0xccab9b,ink:0x393230,brand:'Weekend Max Mara',h:2.892,tones:canvas,pairs:[canvas,shirts,orange],skirt:1}
const marl=[
 [1.217,-.997,1.371,.978,0,'window',2],[5.013,-.957,1.468,.998,0,'window'],
 [.572,-5.116,4.721,.64,-P,'bay',3],[5.554,-4.613,4.746,.684,P,'wall',2],
 [.486,-9.084,2.381,.494,-P,'art',2],[5.513,-8.862,3.443,.671,P,'bag',0],
 [.556,-13.367,4.849,.662,-P,'bay',0],[5.502,-13.417,4.882,.677,P,'mix',1],
 [3.124,-5.44,2.211,.894,-.025,'table',1],[3.074,-9.182,1.933,.911,.156,'low'],
 [3.122,-12.977,2.876,.692,-P,'rail',1],[2.123,-16.688,3.26,.744,0,'shop'],
 [2.13,-19.074,3.478,.623,0,'bay'],[5.317,-16.922,1.622,.291,P,'glass'],
 [3.333,-21.246,1.474,.278,0,'dress'],[4.924,-21.244,1.476,.282,0,'dress']]
function marled(q,l,u){
 const {w,d}=u
 portal(q,l,u,T,0xeee4d7,M.TRAVERTINE,bronze,3.414,.293,1,.173,2.82,-.136,false,1.369)
 rail(q,.021,w-.022,4.951,.351,.072,bronze,-.015)
 letters(q,w*.5,4.293,.104,3.347,.438,'WEEKEND',ink,'Serif',519,6,false)
 letters(q,w*.5,3.851,.109,1.718,.331,'Max Mara',ink,'Serif',557,1,false)
 for(let x of [1.101,w-1.081])awning(q,l,x,1.922,3.009,.693,0xae966f)
 litShop(q,l,u,3.797,0xf5e9d9,M.STUCCO,bronze,2,15,cream)
 if(!l)return
 goods(q,l,marl,beige)
 for(let z of [-4.529,-10.804,-15.814])for(let x of [2.813,3.427])globe(q,x,2.686+sin(x*4)*.376,z+.268*cos(x*5),.179,bronze,3.791,l)
 let f=q.sub(1.179,-1.751,0,3.031)
 for(let j=0;j<19;j++){
  const p=f.sub((j-9)*.064,.028*cos(j*4))
  const h=2.553+sin(j*.736)*.247
  p.box(0,-h*.5,0,.067,h,.013,[0xc5b5a0,0xdbc4a1,0xdacfb0][j%3],M.FABRIC)
  for(let t=0;t<9;t++)p.box(0,-.096-t*.26,.007,.067,.052,.004,0x846956,M.FABRIC,1)
 }
}
const cream=0xd8c8af
const bags={wood:0x67402c,trim:0xc08c48,base:0xd0b48d,finish:0xb58562,drape:0x74523e,ink:milk,brand:'COACH',h:2.683,tones:colors,skirt:0}
const horse=[
 [.981,-.811,1.336,.881,0,'stand'],[4.747,-.839,1.327,.869,0,'stand',2],
 [.568,-4.438,4.561,.682,-P,'bag'],[5.214,-4.226,4.327,.677,P,'bag'],
 [.549,-9.308,4.298,.667,-P,'bag',1],[5.193,-9.119,4.793,.667,P,'mix'],
 [.554,-13.861,4.441,.701,-P,'bay'],[5.184,-13.438,3.739,.659,P,'bag',2],
 [2.793,-4.523,1.847,1.072,.034,'trunk'],[2.943,-8.477,1.961,.873,0,'trunk',1],
 [2.849,-12.615,1.857,.893,0,'low'],[2.137,-16.466,3.468,.778,0,'shop'],
 [2.966,-19.965,5.105,.717,0,'bag'],[4.996,-16.987,1.756,.444,P,'glass']]
function leather(q,l,u){
 const {w,d}=u
 portal(q,l,u,T,ink,M.METAL,black,3.378,.179,1,.348,0,-.142,true,0)
 boards(q,.085,w-.093,3.437,2.856,.174,l,0x302d2d,.109,M.METAL,.188)
 letters(q,w*.5,4.587,.151,3.162,.49,'COACH',white,'Serif',721,4)
 sign(q,w*.5,4.171,.195,1.543,.11,'NEW YORK',white,'Serif',567,5,true)
 rail(q,0,w,3.491,.446,.073,brass,.084)
 for(let x of [.172,w-.178])q.box(x,1.691,.101,.04,3.315,.083,brass,M.CHROME)
 litShop(q,l,u,3.933,0xe4d1b4,M.STUCCO,ink,2,15,oak)
 if(!l)return
 goods(q,l,horse,bags,(p,w,d,k,i)=>{
  if(k!=='trunk')return false
  casework(p,w,.772,d,i?oak:0x6c3923,M.MAPLE,0xa46a46)
  for(let s of [-1,1]){
   p.box(w*.351*s,.471,d*.5+.01,.063,.653,.044,brass,M.METAL)
   p.box(w*.351*s,.783,0,.065,.031,d+.051,brass,M.CHROME)
   p.box(w*.351*s,.591,d*.5+.041,.123,.138,.029,brass,M.CHROME)
   handbag(p.sub(.446*s,-.081,s*.427,.798),colors[i*2+(s+1)],l,1.331,i)
  }
  p.box(0,.963,0,.357,.383,.341,oak,M.MAPLE)
  handbag(p.sub(.017,0,0,1.164),colors[5-i],l,1.297,2)
  return true
 })
 for(let z of [-4.565,-8.398,-12.634,-16.277]){
  q.box(w*.5,3.551,z,w-.142,.093,.107,ink,M.METAL)
  globe(q,w*.5,2.472,z,.146,brass,3.562,l)
 }
}
const oak=0xa2724d
export function atelierRow(plan){
 fitOut(plan,madewell,denimBar,denim,[[2.791,-20.231,.045,23],[3.677,-17.907,3.031,27],[6.459,-6.413,.748,33],[8.926,-9.08,-1.54,25],[4.471,-12.564,1.566,34],[1.594,-3.932,1.585,30],[5.023,-6.644,1.036,37]],rowLamps(madewell,[2.547,7.691]),M.STRIP_OAK,0xb59269)
 fitOut(plan,tory,tangerine,prussian,[[2.78,-20.391,-.131,21,ink],[3.141,-18.502,3.011,32],[1.489,-7.127,1.429,22],[4.648,-5.741,-1.588,35],[4.418,-12.077,1.682,26]],rowLamps(tory,[2.978],-2.271,22.671,4.137,3.826,.881),M.PARQUET,0xae7a51)
 fitOut(plan,weekend,marled,marl,[[1.917,-17.836,.051,24,olive],[2.131,-15.657,3.093,22],[4.591,-8.136,-1.726,28],[1.624,-4.453,1.519,32]],rowLamps(weekend,[3.166],-2.268,19.682,4.416,3.738,.947),M.STRIP_OAK,0xc9b08c)
 fitOut(plan,coach,leather,horse,[[2.465,-17.52,.126,27,black],[1.931,-15.486,2.925,23],[1.412,-10.835,1.616,22],[4.342,-6.689,-1.477,24],[2.534,-2.718,1.831,29]],rowLamps(coach,[2.968],-1.808,18.929,4.281,3.766,.966),M.CUT_STONE,0xc8bead)
}
