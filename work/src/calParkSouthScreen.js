// Upper glazing and sunshades at 2555 Park. The terrace is open above
// the timber balustrade. Shade from the trellis falls on the decks below.
import {M,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './calParkFrame.js'

const metal=0x594e44,grey=0x938b7c,oak=0x985f3f,deck=0xbfb7a2
export function curtain(q,l,w,n,lower=4.118,top=10.332,fins=true){
 const h=top-lower,y=(lower+top)/2,u=w/n
 const mullion=0x535957
 // Full-height lights and a horizontal rail at each storey.
 q.front(0,y,.009,w+.011,h+.019,0x444945,M.METAL)
 for(let i=0;i<n;i++){
  const x=(i+.5-n*.5)*u,p=i%4
  const c=[0x83b8bc,0x80adb0,0x78a7af,0x8dbbbe][p]
  for(let j=0;j<2;j++){
   const m=l===2&&!j&&p===1?M.WINDOW:M.GLASS
   q.front(x,y+(j-.5)*h/2,.019,u-.046,h/2-.056,c,m)
  }
 }
 for(let i=0;i<=n;i++){
  const x=(i-n/2)*u
  q.box(x,y,.031,.061,h,.088,mullion,M.METAL,29)
  if(!fins||!i||i===n)continue
  const t=q.sub(x,.086,-.263)
  t.box(0,y,.216,.062,h-.023,.449,0x548889,M.METAL,31)
  if(l)t.front(0,y,.451,.046,h-.093,0x98c4b9,M.METAL)
  if(l===2)for(let Y of [lower+.152,y,top-.152])t.box(0,Y,.114,.11,.073,.263,metal,M.METAL)
 }
 q.box(0,y,.068,w+.072,.078,.107,0x9da8a2,M.METAL)
 for(let z of [lower-.079,top+.073])q.box(0,z,.244,w+.397,.149,.773,grey,M.METAL)
 for(let s of [-1,1])q.box(s*(w+.15)/2,y,.226,.149,h+.053,.748,grey,M.METAL)
}

function slats(q,l,w,h,n){
 const r=rng(2555+n)
 const d=w/n
 for(let i=0;i<n;i++){
  const t=q.sub((i+.5-n/2)*d,.026)
  t.box(0,h*.5,0,d-.089,h,.141,0x664433,M.BOARD_SCREEN,31)
  if(l===2){
   const count=Math.floor(d/.084)
   for(let j=0;j<count;j++){
    const x=((j+.5)/count-.5)*(d-.105)
    t.box(x,h*.5,.118,.046,h-.023,.071,tint(oak,r.b(.856,1.191)),M.PLANK,31)
   }
  }else t.front(0,h*.5,.111,d-.084,h-.029,oak,M.BOARD_SCREEN)
  for(let k of [-1,1])t.box(k*(d-.056)/2,h*.5,.046,.023,h+.037,.091,metal,M.METAL)
 }
}
function lettering(q,l){
 const stencil='2555PARK'
 for(let i=0;i<8;i++){
  const x=(i-3.5)*1.132+(i<4?-1.379:1.379)
  const a=q.sub(x,.251)
  // Individual letters stand proud of the timber. A recessed shadow
  // and a light front edge read clearly from the oblique approaches.
  if(l)sign(a,.052,3.917,-.063,.523,.796,stencil[i],0x29211e,'Sans',730,0)
  sign(a,0,3.988,0,.493,.769,stencil[i],0x39302c,'Sans',740,0)
  sign(a,-.017,4.013,.042,.486,.736,stencil[i],0x9d947d,'Sans',670,0)
 }
}

export function terrace(q,l,w,n,front=false){
 const d=front?5.167:5.864,low=front?3.234:3.129
 glass(q,l,0,5.485,-d,w-.566,2.751,n*2,metal,0x898e8c,M.GLASS,.041,6.394)
 glass(q,l,0,8.732,-d-.014,w-.519,2.81,n*2,metal,0x899794,M.GLASS,.056,9.482)
 for(let [y,h]of [[low+.171,.356],[7.117,.291]]){
  q.box(0,y,-d/2+.073,w+.084,h,d+.361,deck,M.CONCRETE)
  q.box(0,y+.067,.261,w+.153,.169,.034,0xc9c0b1,M.METAL)
  if(l){
   for(let i=0;i<n;i++){
    const x=(i+.5-n/2)*(w/n)
    q.box(x,y-h*.5-.01,-d*.46,.183,.057,.183,0x63594c,M.METAL)
    q.box(x,y-h*.5-.044,-d*.46,.132,.019,.131,0xffdfa0,M.GLOW)
   }
  }
 }
 for(let i=0;i<=n;i++){
  const x=(i-n/2)*w/n
  q.box(x,8.904,.069,.069,3.387,.111,metal,M.METAL)
  q.box(x,10.243,-d*.5,.102,.157,d+.737,metal,M.METAL)
 }
 for(let i=0;i<n;i++)q.front((i+.5-n/2)*w/n,7.917,.043,w/n-.093,1.261,0x9eb5b0,M.GLASS)
 q.box(0,8.597,.065,w+.078,.072,.096,0x93836e,M.METAL)
 for(let j=0;j<=16;j++)q.box(0,10.348,.306-j*(d+.181)/16,w+.156,.096,.096,0x594537,M.PLANK)
 for(let j of [-1,1]){
  q.box(j*(w-.081)/2,5.462,-d*.5,.137,3.035,d-.103,grey,M.CONCRETE)
 }
 slats(q.sub(0,.206,0,low+.011),l,w,1.969,n)
 if(front)lettering(q.sub(0,.269),l)
}
