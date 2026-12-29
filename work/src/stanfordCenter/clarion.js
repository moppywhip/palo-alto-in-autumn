// Two adjoining leases turn the corner between The Plaza, Garden Walk
// and Clarion Court. Both footprints follow the offsets at the rear.
import {M,pi,ceil,sin,cos,tint,rng} from '../palette.js'
import {glazing} from '../display.js'
import {sign,pic} from '../atlas.js'
import {wallCase,island,testPart,brushes} from '../hamilton200Stock.js'
import {campaign,black,cherry,white} from '../hamilton200Print.js'
import {letters,brass,chrome,soffitLamp} from '../stanfordMall/shopfront.js'
import {desk,rounded} from '../stanfordMall/retail.js'
import {mirror,wardrobe} from '../stanfordMall/fittings.js'
import {form,handbag,shoe} from '../stanfordMall/merch.js'
import {block,install} from './structures.js'
import {sides,gold,bronze,bone,paper,shopDoor,rug,sofa,sideTable,lamps,visit,cabinet,furnishing,shell,pane} from './promenade.js'
import {jewelry} from './jewelry.js'
import {edge} from './leases.js'
import {cover} from './via.js'
import {lv,sephora} from './mPlan.js'

const taupe=0x876d52,ebony=0x211d19,pearl=0xe8ded2,iron=0x45404b
const H=3.84,T=7.801
function stripe(p,x,w){
 for(let i=0;i<31;i++)p.box(x,(i+.5)*T/31,0,w,T/31+.001,.209,i%2?white:black,M.METAL,15)
}
function screen(p,w,l,k){
 pane(p,0,w,T,0x423f4a,-.083,4.215,.197,M.METAL)
 if(l)for(let j=0;j<24;j++){
  const y=4.276+j*.151
  p.box(w*.5,y,-.071,w-.018,.146,.051,tint(iron,.844+.093*sin(j*44.13)),M.METAL)
  if(l===2)for(let i=0;i<Math.floor(w/.231);i++){
   const x=(i+.478+.293*cos(9.1*j+i*.247))*.231
   p.box(x,y,-.043,.112+.054*sin(i*j*.6),.031,.007,black,M.METAL,1)
  }
 }
 if(k===0)letters(p,w*.491,6.091,.055,w*.876,.754,'SEPHORA',paper,'Sans',530,12,true,.072)
 p.box(w*.5,7.792,-.015,w,.074,.22,0x918b85,M.METAL)
}
function lightBox(p,l,x,w,k){
 glazing(p,x,w,.079,4.211,1,black,l,-.049,3.093,.098,.372)
 p.box(x,3.641,-.442,w,1.18,.144,black,M.METAL)
 p.box(x,.074,-.09,w,.173,.169,black,M.METAL)
 p.box(x,1.554,-.327,w*.762,2.819,.127,black,M.METAL)
 p.front(x,1.569,-.245,w*.706,2.668,white,M.LIT,campaign(k))
 if(l){
  p.box(x,1.581,-.412,w*.624,2.305,.082,0xa69983,M.FABRIC)
  for(let s of sides)p.box(x+s*w*.5,1.573,-.292,.057,3.075,.464,black,M.METAL)
 }
}
function cosmetics(f,_,l){
 const {w,entry,width}=sephora
 for(let i=0;i<2;i++){
  const s=edge(f,sephora.p,i)
  screen(s,s.len,l,i)
  if(i===1){
   stripe(s,s.len-.361,.722)
   lightBox(s,l,(s.len-.678)/2,s.len-.678,2)
   continue
  }
  stripe(s,.365,.732)
  lightBox(s,l,1.88,2.296,4)
  glazing(s,4.45,2.915,3.121,4.242,1,black,l,-.034,0,.073,.337)
  s.box(4.45,3.665,-.336,2.922,1.121,.177,black,M.METAL)
  shopDoor(s,sephora,l,3.135,chrome,-.193,chrome,2.807)
  for(let [a,b]of [[2.991,entry-width/2],[entry+width/2,w]])glazing(s,(a+b)/2,b-a,.019,3.131,1,black,l,-.081,2.821,.041,.244)
  s.box(4.45,3.101,.257,2.992,.356,.869,black,M.METAL)
  sign(s,4.45,3.106,.704,1.572,.129,'SEPHORA',paper,'Sans',530,16,true)
  for(let i=0;i<3;i++)soffitLamp(s,3.47+i,2.931,.372,l,black,.043)
 }
}
function makeup(p,l,w,d,k){
 const r=rng(k*43.79+1)
 p.box(0,.45,0,w,.905,d,black,M.METAL)
 p.box(0,.927,0,w+.017,.061,d+.086,white,M.GLAZE)
 const n=3
 for(let j=0;j<n;j++){
  let q=p.sub((j-1)*w/n,-d*.36)
  mirror(q,l,w/n-.108,1.43,chrome,.956,.081)
  if(!l)continue
  for(let i=0;i<6;i++)testPart(q.sub((i-2.5)*.136,.244,0,.961),l,r,[0,1,4][j],i,j)
  brushes(q.sub(.583,.356,0,.969),l,12,r)
 }
 p.box(0,2.584,-d*.391,w,.434,.136,black,M.METAL)
 sign(p,0,2.593,-d*.391+.078,2.096,.174,'BEAUTY STUDIO',white,'Sans',570,9,true)
}
function stool(p,l,w,d,k){
 p.pole(0,0,0,.047,.19,chrome,M.METAL,.193,10)
 p.pole(0,0,.042,.573,.041,chrome,M.CHROME,.046,7)
 p.pole(0,0,.612,.089,.214,black,M.FABRIC,.217,12)
 p.box(0,.778,.216,.453,.359,.063,black,M.FABRIC)
}
function stockroom(plan,u,x,z,a,w,d,h,c,m=M.STUCCO){
 furnishing(plan,u,x,z,a,w,d,(p,l,w,d)=>p.box(0,h*.5,0,w,h,d,c,m))
}
export function viaSephora(plan){
 const u=sephora,{q}=u
 shell(plan,u,{front:2,height:H,door:-.193,finish:0xe4e0db,paving:M.TERRAZZO,wallColor:black,wallMat:M.METAL})
 cover(plan,u,H,T,0xd1c4b3,M.STUCCO,[1])
 install(plan,q,cosmetics,null,9.532)
 const put=(...a)=>furnishing(plan,u,...a)
 block(plan,q.sub(1.573,-.31),2.958,.461)
 block(plan,edge(q,u.p,1).sub(1.543,-.186),3.078,.519)
 // The back half of this narrow lease has no public door on Arboretum
 // Walk. A wall with a staff entrance separates stock from the floor.
 stockroom(plan,u,4.282,-24.333,0,8.118,.27,H,black,M.METAL)
 stockroom(plan,u,10.57,-23.688,0,4.54,.233,H,black)
 put(2.123,-24.119,0,1.076,.138,(p,l,w,d)=>{
  p.box(0,1.171,0,w,2.347,d,iron,M.METAL)
  sign(p,0,1.638,.078,.641,.073,'EMPLOYEES',white,'Sans',620,4)
  p.box(-.413,1.133,.051,.029,.411,.184,chrome,M.CHROME)
 })
 const bay=(x,z,a,w,id,k)=>put(x,z,a,w,.607,(p,l,w,d)=>wallCase(p.sub(0,-d*.5),l,w,id,k))
 const ids=[0,1,2,3,4,7,11,6,8,9,17]
 for(let [j,id]of ids.entries())bay(.591,-1.772-2.019*j,-pi*.5,1.964,id,j)
 // The long diagonal is the back of the windows at Louis Vuitton.
 for(let j=0;j<9;j++)bay(8.687+1.881*j,.529-1.839*j,pi*.754,2.564,[10,9,5,12,6,8,7,11,13][j],11+j)
 for(let j=0;j<3;j++)bay(3.566+1.907*j,-23.768,0,1.796,[18,17,16][j],21+j)
 for(let [i,x,z,a,w,d,e]of [
  [0,2.173,-5.844,pi*.5,2.687,0,2],[1,5.974,-5.881,pi*.5,2.876,1,4],
  [2,2.182,-10.081,pi*.5,2.787,3,15],[3,5.926,-10.099,pi*.5,2.702,10,5],
  [4,9.774,-10.19,pi*.5,2.761,12,4],[5,9.76,-5.973,pi*.5,2.598,13,9],
  [6,2.399,-15.236,pi*.5,2.816,7,11],[7,6.115,-15.272,pi*.5,2.809,6,8],
  [8,10.134,-15.218,pi*.5,2.875,12,7],[9,13.952,-13.756,pi*.5,2.668,14,16],
  [10,14.041,-9.122,pi*.5,2.59,7,8],[11,17.314,-13.297,pi*.5,2.475,9,10],
  [12,3.698,-19.635,0,2.755,18,17],[13,8.493,-19.592,0,2.733,17,18]
 ])put(x,z,a,w,1.169,(p,l,w)=>island(p,l,w,d,e,i))
 put(14.492,-18.97,.038,4.713,.816,makeup,3)
 for(let x of [12.967,14.465,16.053])put(x,-18.046,0,.487,.483,stool)
 for(let v of [-1,1])put(19.794+v*1.119,-16.522+v*1.139,.792,2.043,.816,(p,l,w,d)=>desk(p,l,w,d,black,M.METAL,white,'SEPHORA',white))
 for(let [a,b,n]of [[1.646,-21.044,6],[4.712,-22.923,7],[7.862,-22.719,8],[11.938,-22.021,6],[15.794,-19.817,4],[18.747,-17.597,2]]){
  lamps(plan,u,[[a,-1.673-Math.max(0,(a-9)*.998),a,b,n]],H,.079,black)
 }
 visit(plan,u,[[1.52,-2.133,2.92,31],[3.381,-5.156,-2.954,23],[6.91,-6.083,2.913,33],[10.811,-6.155,-2.63,27],[3.517,-9.423,-.158,34],[8.777,-9.216,.146,38],[4.568,-11.159,.083,26],[10.977,-12.228,1.248,22],[15.324,-13.729,-2.944,35],[3.635,-15.387,.028,24],[5.052,-18.247,-1.275,32],[13.162,-20.066,1.523,21,black],[10.968,-19.919,-1.673,30],[19.495,-18.085,2.364,27,black],[21.626,-15.809,2.439,38,black],[18.213,-15.523,-.66,36]])
}

const claret=0x912d29,cognac=0xb77536,carob=0x563320,tan=0xcd9b65
const bags=[0xeed4ac,0xcb7330,0x74482b,0x3c2220,0x492822,0xe6c08b,0x2c211b,0x754532,0x301a16]
const bright=[0xefb23f,0xf0ece8,0xc89756,0x772125,0x9d5c32,0xe2bd93,0x354347,0x145443,0x804726]
function metalwork(){
 return pic('Champagne lattice',384,384,(g,w,h)=>{
  g.fillStyle='#77614d'
  g.fillRect(0,0,w,h)
  for(let i=-1;i<14;i++)for(let j=-1;j<14;j++){
   const x=32*i+16*(j%2),y=j*32
   g.fillStyle='#ab8966'
   g.fillRect(x-11,y-10,22,20)
   g.strokeStyle='#e4c698'
   g.lineWidth=1.91
   g.beginPath();g.moveTo(x-15,y);g.lineTo(x,y-15);g.lineTo(x+15,y);g.lineTo(x,y+15);g.closePath();g.stroke()
   g.fillStyle='#44311b'
   for(let t of [0,1,2,3]){
    g.beginPath()
    g.ellipse(x+cos(t*pi*.5)*5,y+sin(t*pi*.5)*5,4,3,t*pi*.5,0,2*pi)
    g.fill()
   }
   g.fillStyle='#fff1cc'
   g.fillRect(x-2,y-3,4,4)
  }
 })
}
function pierced(f,w,h,l,letter=true){
 pane(f,0,w,h,0x82623f,-.036,3.491,.23,M.METAL)
 const n=ceil(w/3.751)
 for(let i=0;i<n;i++){
  f.front((i+.5)*w/n,(h+3.492)*.5,-.032,w/n+.001,h-3.492,white,M.SIGN,metalwork())
  if(l)f.box(i*w/n,5.344,-.018,.013,h-3.481,.052,0xd5b38d,M.METAL)
 }
 if(letter)letters(f,w*.378,6.052,.064,6.416,.597,'LOUIS VUITTON',paper,'Sans',610,4,true,.096)
 f.box(w*.5,h,-.062,w+.078,.221,.359,ebony,M.METAL)
 f.box(.083,(h+3.663)/2,.036,.152,h-3.471,.233,ebony,M.METAL)
}
function champagne(q,w,l){
 pane(q,0,w,3.403,0xe8d5ba,-.183,0,.134,M.TRAVERTINE)
 if(l){
  const n=ceil(w/.119)
  for(let j=0;j<=n;j++){
   const t=j*w/n
   q.box(t,1.731,-.104,.042,3.304,.127,0xd6c2a2,M.METAL)
  }
 }
}
function maison(f,_,l){
 const {p}=lv
 const A=edge(f,p,0),B=edge(f,p,1),C=edge(f,p,2),D=edge(f,p,3)
 shopDoor(A,lv,l,3.321,ebony,-.313,gold,2.991)
 for(let [x,X]of [[0,.792],[3.154,3.97]]){
  pane(A,x,X,3.44,ebony,-.012,0,.311,M.METAL)
  A.box((x+X)/2,.211,.012,X-x,.433,.071,0x584b41,M.STONE)
 }
 pane(B,0,B.len,3.495,ebony,-.01,0,.263,M.METAL)
 A.flat(1.985,.008,.289,3.383,1.626,0x302c29,M.FABRIC)
 const mast=f.sub(.446,2.117)
 pierced(mast,15.194,7.254,l)
 pierced(D,13.157,7.254,l)
 pane(f,0,.477,7.627,0xb99371,2.138,0,2.107,M.TRAVERTINE)
 C.box(3.744,3.456,.366,14.821,.572,1.617,ebony,M.METAL)
 D.box(6.844,3.456,.341,14.283,.572,1.364,ebony,M.METAL)
 f.box(4.27,3.451,.92,7.791,.563,2.404,ebony,M.METAL)
 sign(f,2.091,3.438,3.305,2.317,.133,'LOUIS VUITTON',white,'Sans',640,5,true)
 for(let [e,x,X]of [[C,0,2.438],[C,5.41,11.662],[D,0,3.161],[D,5.792,10.603]]){
  glazing(e,(x+X)/2,X-x,.123,3.25,X-x>4?2:1,ebony,l,-.123,0,.062,.332)
  e.box((x+X)/2,.072,-.097,X-x,.163,.31,black,M.METAL)
 }
 champagne(C.sub(2.438,0),2.972,l)
 champagne(D.sub(3.161,0),2.631,l)
 champagne(D.sub(10.603,0),2.765,l)
 pane(D,13.368,D.len,T,0xe0c299,.003,0,.187,M.STUCCO)
 pane(C,0,11.661,T,0xd6b492,-.131,7.251,.459,M.TRAVERTINE)
 pane(D,0,13.41,T,0xd6b492,-.164,7.251,.401,M.TRAVERTINE)
 for(let x=1;x<15.319;x+=1.914)soffitLamp(f,x,3.157,2.679,l,black,.051)
}
function tulip(p,l){
 const jade=0x156646,pink=0xe59196
 p.box(0,.14,0,3.211,.296,2.075,0x30191a,M.MAPLE)
 for(let [x,z,k,col]of [[-1.154,-.018,.742,pink],[-.501,.073,1.147,0xb96269],[.181,.211,1.364,jade],[.889,-.173,.977,0x386940]]){
  const f=p.sub(x,z,0,.284)
  f.pole(0,0,0,k*.537,.224,col,M.GLAZE,.318,13)
  f.pole(0,0,k*.531,k*.32,.318,col,M.GLAZE,.186,13)
  f.pole(0,0,k*.846,k*.177,.186,col,M.GLAZE,.162,13)
  if(x<0)handbag(f.sub(0,.009,-.142,k*1.023),0xffd883,l,.893)
  else{
   f.pole(0,0,k*.976,.659,.034,jade,M.METAL,.024,8)
   for(let i=0;i<7;i++){
    const a=i*pi*2/7
    f.ball(.147*cos(a),k*1.023+.569+sin(a)*.156,.126*cos(a),.177,i%2?0xf64522:0xc70b16,M.FABRIC,.191,.151,8)
   }
   f.ball(0,k*1.023+.615,.151,.123,0xffdd9a,M.GLOW,.107,.114,7)
  }
 }
}
function trunks(q,l,w,d){
 const leather=0x553b29
 for(let j=0;j<3;j++){
  const b=q.sub(-.081*j,-.029*j,.056*j,.438*j)
  const x=w-.232*j,z=d-.092*j
  b.box(0,.221,0,x,.435,z,leather,M.MAPLE)
  for(let s of sides){
   const p=b.sub(0,0,s<0?pi:0)
   for(let y of [.044,.311,.423])p.box(0,y,z*.499,x,.029,.021,tan,M.MAPLE)
   for(let t of sides){
    p.box(.328*x*t,.217,z*.501,.042,.441,.026,tan,M.MAPLE)
    p.box(.327*x*t,.313,z*.522,.064,.082,.036,brass,M.CHROME)
    if(l)p.box(.465*x*t,.377,z*.514,.073,.088,.029,gold,M.METAL)
   }
   p.box(0,.219,z*.527,.284,.053,.084,bronze,M.MAPLE)
  }
 }
 handbag(q.sub(-.154,.071,-.017,1.316),cognac,l,1.162,2)
}
function pocket(p,l,w,d,colors){
 rounded(p,.034,.762,w-.122,d-.074,.096,0xb39265,M.MAPLE,6)
 rounded(p,.795,.074,w,d,.117,bone,M.TRAVERTINE,6)
 for(let j=-2;j<=2;j++){
  const f=p.sub(w*j*.182,.064*sin(j*3.122),.193*sin(j*11),.871)
  if(j%2===0)handbag(f,colors[4+j],l,.986,2)
  else for(let s of sides)shoe(f.sub(s*.084,0),colors[3+j],l,1.08)
 }
}
export function viaLouis(plan){
 const u=lv,q=u.q,h=4.112
 shell(plan,u,{height:h,front:4,door:-.312,finish:0xd5bd99,paving:M.STRIP_OAK,wallColor:0xd5bf9f,wallMat:M.MAPLE})
 cover(plan,u,h,7.822,0xd4b596,M.STUCCO,[1,2,3])
 install(plan,q.sub(7,-9.721),(p,_,l)=>maison(p.sub(-7,9.721),_,l),null,19.119)
 const put=(...a)=>furnishing(plan,u,...a)
 put(13.387,.626,.017,3.236,2.171,tulip)
 put(5.066,.838,-.169,1.672,.869,trunks)
 put(14.519,-6.003,pi*.5,3.521,.957,(p,l,w,d)=>{
  p.box(0,.137,0,w,.278,d,cherry,M.MATTE)
  for(let i=-1;i<=1;i++)form(p.sub(i*.931,0,.176*i,.276),l,[ebony,claret,tan][i+1],true,1.087)
 })
 put(7.746,1.415,pi,2.836,.699,cabinet,[carob,gold,bags,'bags',4,3.49,tan])
 for(let i=0;i<4;i++){
  const x=.687,z=-3.347-i*4.378
  put(x,z,-pi*.5,3.994,.824,cabinet,[0xac865e,bronze,i%2?bright:bags,i===3?'shoes':'bags',4,3.481,pearl])
 }
 put(5.089,-3.461,0,3.002,1.011,pocket,bags)
 put(10.697,-3.419,-.083,2.787,1.029,jewelry,[carob,gold,pearl,0])
 put(5.636,-7.751,pi*.5,2.974,1.031,jewelry,[taupe,gold,pearl,1])
 put(9.309,-7.906,0,2.377,1.064,pocket,bright)
 put(7.471,-11.45,0,3.817,.791,cabinet,[tan,gold,bags,'bags',4,3.607,bone])
 put(7.531,-12.175,pi,3.713,.597,(p,l,w)=>mirror(p,l,w,3.257,bronze))
 put(13.684,-9.654,pi*.5,2.249,.841,cabinet,[tan,gold,bags,'bags',4,3.527,pearl])
 for(let j=0;j<3;j++)put(14.867,-11.183-j*3.426,pi*.5,3.373,.885,(p,l,w,d)=>wardrobe(p,l,w,d,3.413,tan,gold,j===0?bags:bright,3,j===0?2:1))
 put(10.037,-15.673,0,5.167,4.527,(p,l,w,d)=>rug(p,w,d,0x8c3938,0xcd9663,2),null,false)
 put(11.722,-15.655,pi*.5,2.627,.976,sofa,[0xab6436,bronze,1,0xdaa47a])
 put(8.466,-16.258,-1.831,1.174,1.139,sofa,[0x957257,bronze])
 put(9.859,-15.609,0,1.042,.952,sideTable,[pearl,gold])
 put(3.371,-13.917,.152,1.333,.744,trunks)
 put(4.023,-20.123,0,3.836,1.113,(p,l,w,d)=>desk(p,l,w,d,carob,M.MAPLE,bone,'LOUIS VUITTON',gold))
 put(8.061,-22.079,0,14.919,.278,(p,l,w,d)=>p.box(0,h/2,0,w,h,d,taupe,M.MAPLE))
 for(let i=0;i<3;i++)put(7.621+i*2.893,-21.421,0,2.782,.757,cabinet,[tan,brass,i?bright:bags,i===2?'shoes':'bags',4,3.681,pearl])
 lamps(plan,u,[[2.141,-1.738,2.141,-20.048,9],[4.679,-1.52,4.679,-21.256,10],[7.563,-.003,7.563,-20.427,10],[10.491,.117,10.491,-20.452,10],[13.613,.018,13.613,-18.767,9]],h,.079,bronze)
 visit(plan,u,[[2.063,-5.476,-2.674,26],[4.192,-2.053,-1.328,32],[10.024,-2.175,-1.382,27],[12.717,-4.494,-2.342,34],[6.843,-7.662,-.384,37,0x303236],[4.441,-6.919,-.236,38],[9.239,-9.182,1.76,22],[5.428,-10.388,-.412,36],[11.413,-13.706,.892,23],[8.147,-18.423,-2.618,31],[4.355,-18.908,-1.493,28],[4.166,-21.247,1.639,35,ebony]])
}
