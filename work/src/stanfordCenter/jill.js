import {M,pi} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {rack,display,desk} from '../stanfordMall/retail.js'
import {form,handbag} from '../stanfordMall/merch.js'
import {letters} from '../stanfordMall/shopfront.js'
import {leafPot} from '../stanfordMall/salon.js'
import {edge} from './leases.js'
import {canvasShade} from './sonoma.js'
import {cover} from './via.js'
import {shell,visit,sofa,furnishing,pane,shopDoor,lamps} from './promenade.js'
import {install} from './structures.js'
import {jill as u} from './circlePlan.js'

const P=pi/2,H=4.143,T=7.907
const parchment=0xece2cd,oak=0xb79378,iron=0x514d46,grey=0x808482,ash=0xbeb199
const sand=0x9a826b,bone=0xf7f1e6,stone=0xbda795
const autumn=[0x935050,0xb69583,0xbb7250,0x774854,0x5a393b,0xd1a892]
const gentle=[0xddd4c1,0xb6aba4,0x98968a,0xb4c5c1,0x4f6160,0xece0d1]
const denim=[0x9aa6aa,0x303d53,0x29415e,0x626971,0x727681,0x809699]
const sage=[0x778073,0x3e4b43,0x918b7c,0xe4dacc,0xd4b586,0xa29485]
const weave=[autumn,gentle,denim,sage]

function casement(q,l,a,b,n){
 glazing(q,(a+b)/2,b-a,.284,3.392,n,iron,l,-.142,2.829,.062,.249)
 q.box((a+b)/2,.158,-.065,b-a,.314,.355,stone,M.TRAVERTINE)
 q.box((a+b)/2,.308,-.041,b-a,.049,.423,ash,M.CUT_STONE)
}
function entrance(q,t,l){
 const w=u.w,x=u.entry,a=x-u.width*.5,b=x+u.width*.5
 pane(q,0,w,T,parchment,.033,3.39)
 for(let [j,k] of [[0,.473],[6.822,7.632],[a-.282,a],[b,b+.291],[12.789,13.551],[w-.652,w]])pane(q,j,k,3.396,parchment,.031)
 casement(q,l,.473,6.822,4)
 casement(q,l,7.632,a-.282,1)
 casement(q,l,b+.291,12.789,1)
 casement(q,l,13.551,w-.652,3)
 shopDoor(q,u,l,3.398,oak,-.136,iron,2.825)
 for(let [j,k]of [[.211,6.986],[7.389,13.033],[13.39,w-.442]])canvasShade(q,l,(j+k)/2,k-j,3.291,1.185,1.384,0x738088)
 for(let X of [7.223,13.155]){
  q.box(X,2.896,.094,.164,.886,.173,iron,M.METAL)
  q.box(X,2.924,.203,.069,.431,.069,0xfff3d5,M.GLOW)
  q.box(X,1.859,.118,1.074,.671,.148,0x878a87,M.METAL)
  if(l)sign(q,X,1.834,.194,.783,.267,'J.Jill',bone,'Serif',581,0,true)
 }
 q.box(w/2,T,-.119,w,.077,.461,grey,M.METAL)
 if(l)letters(q,x,5.267,.129,3.623,.866,'J.Jill',bone,'Serif',542,3)
}
function frontage(plan){
 // The garden comes up against two short returns. The longer recess
 // behind the fountain is a service wall on the side of the showroom.
 for(let i of [1,2,3]){
  const q=edge(u.q,u.p,i)
  const w=i===3?9.492:q.len
  install(plan,q,(f,t,l)=>{
   if(i===1){
    casement(f,l,.66,w-.56,3)
    canvasShade(f,l,w*.5,w-.698,3.29,1.185,1.391,0x738088)
    for(let [a,b]of [[0,.662],[w-.561,w]])pane(f,a,b,3.414,parchment,.034)
   }else{
    pane(f,0,w,3.631,parchment,.035)
    f.box(w/2,.285,.045,w,.568,.179,stone,M.AGGREGATE)
    if(l&&i===3){
     for(let j=0;j<5;j++)f.box(.29+j*1.936,1.812,.054,.09,3.481,.136,ash,M.CUT_STONE)
     f.box(4.414,2.21,.119,3.741,1.227,.063,0x8a8c7f,M.METAL)
     sign(f,4.414,2.197,.159,2.461,.695,'J.Jill',bone,'Serif',581,3)
    }
   }
  },null,w+.634)
 }
}
function fitting(f,l,w,d){
 f.box(0,1.443,0,w,2.866,d,0x9e8166,M.MAPLE)
 for(let i=0;i<3;i++){
  const k=f.sub((i-1)*w/3,d*.5)
  k.box(0,1.319,.011,w/3-.233,2.638,.06,0x726860,M.MATTE)
  if(l)for(let j=0;j<10;j++){
   const c=j%2?0xd6cab8:0xc1b6a8
   k.box((j-4.5)*(w/3-.271)/10,1.207,j%2?.105:.051,(w/3-.278)/10,2.267,.121,c,M.FABRIC)
  }
  k.box(0,2.539,.094,w/3-.028,.062,.094,ash,M.METAL)
 }
}
function window(f,l,w,d,k){
 f.box(0,.168,0,w,.337,d,oak,M.MAPLE)
 const n=k===1?2:3
 for(let i=0;i<n;i++){
  const x=(i-.5*(n-1))*w/n,t=f.sub(x,0,.08+.284*(i-1),.343)
  form(t,l,weave[k][i],i%2)
  if(l)handbag(t.sub(.389,0,.28),weave[k][i+2],l,.912,0)
 }
}
export function jillFit(plan){
 cover(plan,u,H,T,parchment)
 shell(plan,u,{height:H,paving:M.STRIP_OAK,finish:0xc8aa8d,wallColor:bone,skip:[1,7],wallMat:M.MATTE})
 install(plan,u.q,entrance,null,u.w+.387)
 frontage(plan)
 const set=(x,z,a,w,d,fn,k)=>furnishing(plan,u,x,z,a,w,d,fn,k)
 set(3.996,-.883,0,5.112,.931,window,0)
 set(15.839,-.946,0,3.673,.927,window,1)
 set(18.286,-3.358,P,2.87,.831,window,3)
 set(.901,-4.173,-P,3.28,.839,window,3)
 set(.912,-11.237,-P,3.778,.827,window,2)
 set(12.371,-21.125,0,6.977,1.347,fitting)
 set(13.061,-15.842,0,4.427,.98,(f,l,w,d)=>desk(f,l,w,d,oak,M.MAPLE,bone,'J.Jill',iron))
 set(7.192,-19.019,-P,2.776,.862,sofa,[0xb5aea1,oak])
 for(let [x,z,a,w,k]of [
  [.87,-7.461,-P,1.716,0],
  [2.962,-14.641,0,3.612,1],[6.261,-13.082,P,1.865,2],[8.172,-15.461,P,2.178,1],
  [16.823,-17.446,P,2.796,0],[16.818,-12.594,P,4.284,1],[16.842,-8.182,P,3.82,2],
  [4.053,-5.746,.148,2.996,2],[4.972,-10.393,P,2.714,0],[8.428,-8.458,-P,2.276,3],
  [13.879,-9.692,-P,2.571,2],[12.317,-5.091,.056,2.583,1]
 ])set(x,z,a,w,.747,(f,l,w)=>rack(f,w,l,weave[k],k%3,iron,1.714))
 for(let [x,z,a,k]of [[5.672,-3.317,0,1],[13.277,-3.286,0,0],[11.253,-7.214,0,3],
  [10.668,-12.441,0,2],[4.928,-8.233,0,1],[14.665,-12.449,P,0]]){
  set(x,z,a,2.419,1.131,(f,l,w,d)=>display(f,w,d,.833,oak,l,weave[k],0,true))
 }
 for(let x of [7.728,12.488])set(x,-.831,0,.672,.581,(f,l)=>leafPot(f,l,1.619,0xe7dac7))
 lamps(plan,u,[[1.759,-2.122,16.963,-2.124,9],[1.735,-5.293,15.826,-5.297,9],
  [1.731,-8.536,15.694,-8.517,8],[1.652,-11.732,15.671,-11.714,8],
  [6.581,-14.855,15.576,-14.782,5],[6.538,-18.605,16.242,-18.605,5]],H)
 visit(plan,u,[[2.194,-5.127,2.913,31],[10.637,-4.639,-.8,32],[8.621,-2.119,2.038,34],
  [7.965,-12.348,2.819,26],[3.474,-12.723,2.383,24],[13.63,-16.893,1.487,23],[3.66,-7.135,-1.114,39],
  [15.752,-9.696,-.164,36],[12.535,-14.692,-1.496,25],[14.874,-5.098,.721,26]])
}
