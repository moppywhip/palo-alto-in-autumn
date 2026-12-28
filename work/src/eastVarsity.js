// The Varsity's two attached ranges. The separate theatre landmark owns
// both towers, marquee, cloister, fountain and central passage.
import {M,tint,max,rng,ceil,round,abs} from './palette.js'
import {tiles} from './millwork.js'
import {sides} from './eastMasonry.js'
import {teaCounter} from './mrSunCounter.js'
import {loft436} from './mrSunLoft.js'
import {somiCounter} from './somiKitchen.js'
import {iceRoom} from './somiRoom.js'
import {sunStreet} from './mrSunStreet.js'
import {somiStreet} from './somiStreet.js'
import {lunchRoom} from './valleyRoom.js'
import {twinStreet} from './varsityTwins.js'
import {momoKitchen} from './momoKitchen.js'
import {simmerBar} from './simmerBar.js'
import {diningRooms} from './varsityTwinRooms.js'
import {valleyStreet} from './valleyStreet.js'
import {westService} from './varsityLoading.js'
import {shopRooms468} from './varsityShopRooms.js'
import {boutique472} from './gvBoutique.js'
import {phone476} from './caliPhonia.js'
import {clean468} from './eliteTailors.js'
import {varsityShops} from './varsityShops.js'
import {varsityEastRoof} from './varsityEastRoof.js'
import {moon464} from './moon464.js'
import {site460} from './site460.js'
import {pairRooms} from './varsityPairRooms.js'
import {pairStreet} from './varsityEastStreet.js'

const terracotta=0xa86441

function halfTile(f,x,X,h,H,l){
 // The segment goes from (x,h) to (X,H) along the eave.
 const N=max(1,ceil(abs(X-x)/.193))
 const R=rng(x+X+H)
 for(let i=0;i<N;i++){
  let a=i/N,b=(i+1)/N
  const u=x+(X-x)*a,v=x+(X-x)*b,y=h+(H-h)*a,t=h+(H-h)*b
  const P=(x,y,d=0)=>f.p(x,y,-d)
  f.b.quad(P(u,y-.178),P(v,t-.178),P(v,t),P(u,y),tint(terracotta,R.b(.791,1.108)),M.TILE)
  f.b.quad(P(u,y),P(v,t),P(v,t,2.941),P(u,y,2.941),tint(terracotta,R.b(.781,1.188)),M.TILE)
  if(l)f.pipe([u,y,.041],[u,y,-2.991],.063,tint(terracotta,R.b(.803,1.164)),M.STUCCO,.062,7)
 }
}

function gable(f,w,base,peak,c,l){
 f.b.tri(f.p(0,base,0),f.p(w,base,0),f.p(w/2,peak,0),c,M.STUCCO)
 const q=f.sub(0,.24)
 halfTile(q,-.173,w/2,base+.09,peak+.175,l)
 halfTile(q,w/2,w+.173,peak+.175,base+.09,l)
 q.pipe([w/2,peak+.213,.022],[w/2,peak+.243,-3.092],.116,terracotta,M.TILE,.116,8)
}

function eaves(f,l,x,w,y,c=terracotta){
 tiles(f,x,y,-1.771,w+.096,2.273,1.018,c,l)
 f.box(x,y-.118,.176,w+.031,.117,.658,0x65462e,M.PLANK)
 if(l)for(let i=0,n=round(w/.362);i<n;i++){
  const u=x+w*((i+.5)/n-.5)
  f.box(u,y-.267,.219,.102,.205,.464,0x61412b,M.PLANK)
  f.beam([u,y-.307,.002],[u,y-.206,.421],.104,.094,0x765338,M.PLANK)
 }
}

export function westWing(b,r,l){
 westService(b,l)
 // LiDAR roof breaks and the corner of 428 University set these joins.
 valleyStreet(b,l,eaves)
 lunchRoom(b,l)
 twinStreet(b,l,eaves)
 diningRooms(b,l)
 simmerBar(b,l)
 momoKitchen(b,l)
 somiStreet(b,l,eaves)
 sunStreet(b,l,gable)
 iceRoom(b,l)
 somiCounter(b,l)
 loft436(b,l)
 teaCounter(b,l)
}

// Clothes hang from the rail by their shoulders. Give individual
// garments depth and a tapered hem, with separate sleeves and collar.
export function coat(q,x,y,z,h,col,l,dress=false,turn=0){
 const v=q.sub(x,z,turn,y)
 const a=dress?.324:.217,b=.179
 const pts=[[-a,-h],[a,-h],[b,-.17],[.049,-.048],[-.049,-.048],[-b,-.17]]
 function p(i,z){return v.p(pts[i][0],pts[i][1],z)}
 for(let j=0;j<6;j++){
  let k=(j+1)%6
  v.b.tri(p(j,.071),p(k,.071),v.p(0,-h*.498,.071),col,M.FABRIC)
  v.b.quad(p(j,-.049),p(k,-.049),p(k,.071),p(j,.071),tint(col,.857),M.FABRIC)
 }
 if(l<2)return
 for(let s of sides){
  v.beam([s*.16,-.16,.01],[s*(b+.069),-.513,.045],.081,.096,col,M.FABRIC)
  v.beam([s*.046,-.063,.084],[s*.089,-.164,.084],.039,.017,tint(col,1.132),M.FABRIC)
 }
 if(!dress)v.front(0,-h*.552,.074,.014,h*.852,tint(col,.734),M.FABRIC)
}

export function eastWing(b,r,l){
 varsityEastRoof(b,l)
 pairStreet(b,l)
 pairRooms(b,l)
 site460(b,l)
 moon464(b,l)
 varsityShops(b,l)
 shopRooms468(b,l)
 clean468(b,l)
 boutique472(b,l)
 phone476(b,l)
}
