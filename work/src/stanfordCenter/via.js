// The row between the glass pavilion and the Clarion Court arcade.
import {M,pi,cos,sin,ceil,tint} from '../palette.js'
import {glazing} from '../display.js'
import {sign} from '../atlas.js'
import {letters,slab,brass,black,glow,soffitLamp} from '../stanfordMall/shopfront.js'
import {wardrobe,mirror,fitting,riser} from '../stanfordMall/fittings.js'
import {desk,rounded} from '../stanfordMall/retail.js'
import {jacket,form,handbag,shoe,folded} from '../stanfordMall/merch.js'
import {leafPot} from '../stanfordMall/salon.js'
import {block,install} from './structures.js'
import {sides,gold,walnut,bronze,bone,shopDoor,sofa,sideTable,rug,lamps,pane,visit,cabinet,furnishing,shell} from './promenade.js'
import {brunello,loro} from './mPlan.js'

const plume=0xf2ebe0,wheat=0xba9270,honey=0xc09a74,warm=0xc7a780,chalk=0xe9d9bf,slate=0x272427
const sable=0xb36c49,fir=0x3e5e50,goldBrown=0xa17648,silver=0x888278,brick=0x904438
const wool=[0xe0d7c4,0xcbbaa5,0x47464f,0xded6bd,0xe8dfd4,0xddd3bd,0x435373,0x243243,0xdcc9af]
const saddle=[0xf0e7d7,0xc09869,0x9f6346,0x5a594a,0xa6b6b6,0xeae2d6,0x54423e,0xc5ab8e,0xe4dccb,0x5f676a]
const lamb=[0xe4e0d5,0xe9d7be,0xe9e0d6,0xb7a18a,0xf5ecdc,0xd8d4cb,0xdcc9a2,0xc8bfb2,0x2b3a5a]
const H=3.399

export function cover(plan,u,h,roof,c,mat=M.STUCCO,skip=[]){
 plan.envelope(u.path,'#c6b298')
 const {p,q}=u,x=p.reduce((s,a)=>s+a[0]/p.length,0),z=p.reduce((s,a)=>s+a[1]/p.length,0)
 install(plan,q.sub(x,z),(p0,_,l)=>{
  const ring=p.map(([X,Z])=>[X-x,Z-z])
  slab(p0,ring,roof-.688,.219,0xabaaa3,M.ROOF)
  for(let i=1;i<ring.length;i++){
   if(skip.includes(i))continue
   const [a,b]=ring[i],[X,Z]=ring[(i+1)%ring.length]
   const r=Math.hypot(X-a,Z-b),f=p0.sub(a,b,Math.atan2(Z-b,X-a))
   pane(f,0,r,roof,c,-.014,h-.091,.226,mat)
   f.box(r*.5,roof,-.117,r+.028,.056,.258,0x8b8577,M.METAL)
  }
 },null,.72+Math.max(...p.map(([a,b])=>Math.hypot(a-x,b-z))))
}
function mark(q,l){
 const w=plume
 letters(q,.338,.023,.046,2.783,.616,'Loro Piana',w,'Snell Roundhand',570,-3,true,.049)
 if(!l)return
 const p=q.sub(-1.353,.096)
 for(let s of sides){
  p.pipe([0,-.238,0],[.14*s,-.135,0],.018,w,M.GLOW)
  p.pipe([.14*s,-.135,0],[.14*s,.213,0],.017,w,M.GLOW)
  p.pipe([0,.179,0],[.14*s,.213,0],.016,w,M.GLOW)
  for(let j=0;j<5;j++){
   const t=p.sub(s*(.14+.11*sin(j*.753)),j*.004)
   t.ball(0,j*.079-.183,.006,.022,w,M.GLOW,.054,.017,5)
  }
 }
 sign(p,0,.024,.021,.231,.149,'LP',w,'Serif',510,-2,true)
}
function terracotta(q,_,l){
 const k=loro,w=k.w
 pane(q,0,w,7.84,0x60322c,-.062,2.792,.304,M.STUCCO)
 for(const [a,b,xs]of [[2.781,4.383,[0,3.319,9.058,11.917,w]],[4.383,5.986,[0,1.573,3.319,9.058,11.917,w]],[5.986,7.84,[0,3.319,6.817,w]]]){
  for(let j=1;j<xs.length;j++)pane(q,xs[j-1]+.006,xs[j]-.006,b-.007,brick,.012,a+.006,.113,M.STUCCO)
 }
 for(let [a,b]of [[0,1.048],[3.314,3.868],[11.793,w]])pane(q,a,b,2.804,brick,.017,0,.133,M.STUCCO)
 q.box(w*.5,7.831,0,w,.079,.297,0x874135,M.METAL)
 for(let [a,b]of [[1.048,3.314],[3.868,6.858],[8.936,11.793]]){
  q.box(.5*(a+b),.111,-.061,b-a,.237,.181,slate,M.METAL)
  glazing(q,(a+b)/2,b-a,.213,2.781,1,slate,l,-.073,0,.058,.402)
 }
 mark(q.sub(w*.5,0,0,5.147),l)
 shopDoor(q,k,l,2.787,slate,-.684,brass,2.629)
 q.flat(k.entry,.006,-.369,2.061,1.359,0x2e3033,M.FABRIC)
 for(let s of sides){
  q.box(k.entry+s*1.045,1.425,-.348,.114,2.846,.78,black,M.METAL)
  q.sub(3.642,.219,s*pi/2).box(0,3.159,0,.387,.449,.033,slate,M.METAL)
 }
}
function sampleWall(f,l,w,d,k){
 f.box(0,.139,0,w,.283,d,0xe7c996,M.TRAVERTINE)
 f.box(0,1.508,-d*.464,w,2.55,.096,wheat,M.MAPLE)
 for(let s of sides)f.box(s*(w*.5-.038),1.43,0,.073,2.719,d,0xad845f,M.MAPLE)
 const P=f.sub(0,0,0,2.724)
 for(let j=0;j<9;j++)P.box((j-4)*w*.108,0,0,.034,.081,d,bronze,M.METAL)
 soffitLamp(P,0,-.034,.261,l,gold,.072)
 if(k===2){
  form(f.sub(.079,.07,-.11,.29),l,0xa07049,false,1.159)
  for(let [x,c]of [[-.764,plume],[.872,wool[7]]])form(f.sub(x,.039,.084,.287),l,c,false,1.126)
  return
 }
 // Each grid is a fabric sample wall. Stagger the bundles rather than
 // repeating a clothing rail in all three display windows.
 const n=k===0?6:9,m=10
 const mix=[0xadc8c4,plume,0x997355,0x774d33,0x898883,0xe0bb7a,0x8c4c32,plume,0xd5c3a7]
 for(let j=0;j<=m;j++){
  const y=.294+2.389*j/m
  f.box(0,y,-.265,w-.253,.019,.269,bone,M.MAPLE)
  if(l&&j<m)for(let i=0;i<n;i++){
   const p=f.sub(((i+.5)/n-.5)*(w-.222),-.246,0,y+.009)
   p.box(0,.093,0,(w-.341)/n-.024,.184,.101,mix[(i*5+j*7+i*j)%mix.length],M.FABRIC)
   if(l===2)p.box(.037,.089,.056,.029,.18,.017,plume,M.FABRIC)
  }
 }
 if(k===1){
  f.box(0,2.211,.337,1.862,.029,.029,gold,M.CHROME)
  for(let x of [-.529,0,.529]){
   jacket(f.sub(x,.337,.054,.832),x===0?0xb3b1a4:plume,l,.829,1)
   f.pole(x,.337,2.16,.101,.009,brass,M.METAL,.01,6)
  }
 }else form(f.sub(0,.337,.067,.285),l,0x8eb2c3,true,1.101)
}
function laurel(f,l){
 f.box(0,.556,0,.421,1.124,.458,wheat,M.MAPLE)
 f.box(0,1.125,0,.374,.013,.418,0x483934,M.SOIL)
 f.pole(0,0,1.119,.521,.019,walnut,M.BARK,.014,6)
 for(let i=0;i<(l?38:8);i++){
  let t=i*2.4,h=sin(i*47.8)
  const r=.251*Math.sqrt(1-h*h)
  f.ball(cos(t)*r,1.582+h*.293,sin(t)*r,.149,[0x4f5b32,0x536240,0x43542a,0x656b32][i%4],M.SHRUB,.141,.127,5)
 }
}
function millwork(f,l,w,d,[wood,pick,kind=3,finish=0xd8ba94]){
 wardrobe(f,l,w,d,3.143,wood,gold,pick,kind,0)
 if(!l)return
 for(let t of sides)f.box(t*(w*.5-.03),1.618,d*.5,.037,3.174,.127,bronze,M.METAL)
 f.box(0,3.146,.074,w-.103,.044,d-.137,finish,M.MAPLE)
 f.box(0,3.032,.261,w-.145,.034,.027,glow,M.GLOW)
}
function slats(p,l,w,d){
 p.box(0,.56,0,w,.081,d,honey,M.MAPLE)
 for(let i=0;i<ceil(w/.089);i++){
  const f=p.sub((i+.5)*w/ceil(w/.089)-w*.5,0)
  f.box(0,.622,0,.042,.051,d,honey,M.MAPLE)
  for(let s of sides)f.box(0,.299,s*(d*.5-.031),.042,.611,.062,warm,M.MAPLE)
 }
}
function backlit(p,l,w,d){
 p.box(0,1.688,0,w,3.389,d,0xcaad83,M.TRAVERTINE)
 p.box(0,1.619,d*.5,w-.051,3.194,.044,0xd4b68f,M.LIMESTONE)
 if(l)for(let v of sides)p.box(v*(w*.5-.083),1.634,d*.5+.027,.024,3.056,.031,glow,M.GLOW)
 mark(p.sub(0,d*.5+.044,0,1.782),l)
}
function knitwear(q,l,w,d,c){
 q.box(0,.413,0,w-.127,.81,d-.142,honey,M.MAPLE)
 q.box(0,.85,0,w,.085,d,plume,M.TRAVERTINE)
 for(let j=0;j<4;j++){
  const f=q.sub((j-1.5)*w*.213,0,.122*cos(j),.893)
  if(j===2)handbag(f,c[j],l,1.09)
  else for(let a=0;a<3;a++)folded(f.sub(0,0,.027*a,a*.084),0,0,c[a+j],l,.428,.092,.441)
 }
}
function sale(plan,u,warmth,finish,wall,m){
 shell(plan,u,{height:H,door:u===loro?-.685:-.197,paving:finish,wallColor:wall,wallMat:m,finish:warmth})
 cover(plan,u,H,7.837,u===loro?brick:0xcbbca9)
}
export function viaLoro(plan){
 const u=loro,{q}=u
 sale(plan,u,0xe4d3b9,M.TRAVERTINE,0xdac6ab,M.MAPLE)
 install(plan,q.sub(u.w*.5,0),(f,_,l)=>terracotta(f.sub(-u.w*.5,0),_,l),null,u.w*.5+.413)
 const put=(...a)=>furnishing(plan,u,...a)
 for(let [k,a,b]of [[0,1.048,3.31],[1,3.874,6.79],[2,8.969,11.79]])put((a+b)/2,-.87,0,b-a,1.293,sampleWall,k)
 for(let t of sides){
  const v=q.sub(7.894+t*1.335,.449)
  install(plan,v,(p,_,l)=>laurel(p,l),null,.57)
  block(plan,v,.504,.511)
 }
 for(let [x,k]of [[.623,0],[11.803,1]]){
  const a=k?pi*.5:-pi*.5
  const row=(z,w,d,fn,style)=>put(x,z,a,w,d,fn,style)
  row(-3.429,3.372,.762,millwork,[warm,k?lamb:wool])
  row(-6.183,1.933,.656,cabinet,[honey,bronze,saddle,'bags',4,3.176,chalk])
  row(-9.211,3.923,.792,millwork,[honey,k?wool:lamb])
  row(-13.09,3.371,.734,millwork,[warm,k?lamb:wool])
  row(-16.366,2.94,.735,cabinet,[warm,bronze,k?lamb:saddle,k?'shoes':'bags',4,3.12,honey])
  row(-19.817,3.339,.786,millwork,[wheat,k?wool:lamb])
  row(-23.155,2.916,.747,millwork,[honey,lamb])
 }
 // A narrow salon off the first room with a cream love seat, table
 // of vertical oak slats and lit oak cupboards across the back.
 put(4.266,-6.183,0,3.716,4.613,(p,l,w,d)=>rug(p,w,d,0xe9d8c1,0xb39276,1),null,false)
 put(4.198,-7.816,0,2.136,1.017,sofa,[plume,goldBrown,1,0xece0cb])
 put(4.188,-5.723,0,1.048,.703,slats)
 put(5.619,-7.824,0,.55,.649,sideTable,[chalk,goldBrown])
 put(3.101,-9.641,0,4.178,.282,backlit)
 put(10.173,-9.637,0,2.399,.29,(p,l,w,d)=>mirror(p,l,w,3.167,bronze))
 put(3.009,-10.036,pi,3.914,.53,cabinet,[warm,gold,saddle,'bags',4,3.183,honey])
 put(5.171,-14.128,0,2.797,.986,knitwear,lamb)
 put(4.172,-17.801,-.517,1.338,1.068,sofa,[bone,warm])
 put(3.483,-16.45,0,.804,.704,sideTable,[chalk,goldBrown])
 put(9.887,-14.766,pi*.5,1.924,.897,knitwear,saddle)
 put(2.477,-21.89,0,2.914,.684,cabinet,[honey,gold,lamb,'folded',4,3.137,chalk])
 put(8.648,-21.663,0,4.059,1.058,(p,l,w,d)=>desk(p,l,w,d,honey,M.MAPLE,plume))
 put(6.261,-24.899,0,11.987,.264,(p,l,w,d)=>p.box(0,H*.5,0,w,H,d,warm,M.MAPLE))
 for(let x of [2.221,4.712])put(x,-24.236,0,2.389,.618,(p,l,w,d)=>fitting(p,l,w,3.157,wheat,bronze,chalk,''))
 put(8.664,-24.621,0,3.848,.237,backlit)
 lamps(plan,u,[[1.521,-2.644,1.521,-22.982,11],[3.591,-2.862,3.591,-21.154,8],[6.984,-2.641,6.984,-23.21,9],[10.713,-1.871,10.713,-23.34,10]],H,.058,bone)
 visit(plan,u,[[3.572,-3.416,.914,29],[2.114,-6.342,-3.065,36],[6.116,-6.159,-1.626,33],[8.919,-6.052,1.615,22],[10.571,-7.038,.043,30],[4.114,-12.722,-1.376,31],[5.786,-15.399,1.621,28],[10.579,-13.097,.024,23],[8.133,-22.921,1.515,32,wheat],[9.167,-20.457,-1.358,25]])
}

const pelt=[0x292c33,0x686456,0x5c605e,0x746b61,0xb2a391,0xc0b9ab,0xc5c2b7,0xd7d0c1,0xf4eedf]
const woolGrey=0xada397,linen=0xded4c1,ebony=0x3b3631
function solomeo(f,_,l){
 const {w,entry,width}=brunello,a=entry-width*.5,b=entry+width*.5
 pane(f,0,w,7.842,0xbcb29d,-.061,3.194,.312,M.TRAVERTINE)
 for(let j=0;j<4;j++)for(let i=0;i<6;i++){
  const x=i*w/6
  pane(f,x+.007,x+w/6-.006,3.193+(j+1)*1.155,0xd6cbb5,.026,3.209+j*1.155,.137,M.LIMESTONE)
 }
 f.box(w/2,7.833,0,w,.154,.521,0xb4a994,M.TRAVERTINE)
 f.box(w/2,3.162,.082,w-.562,.107,.545,ebony,M.METAL)
 for(let [x,X] of [[0,.498],[a-.238,a],[b,b+.238],[w-.498,w]]){
  pane(f,x,X,3.212,0x9b9384,0,0,.267,M.TRAVERTINE)
  f.box((x+X)*.5,.204,.001,X-x,.416,.136,0xa29b8c,M.LIMESTONE)
 }
 shopDoor(f,brunello,l,3.139,slate,-.197,brass,2.682)
 for(let [x,X]of [[.498,a-.238],[b+.238,w-.498]]){
  glazing(f,(x+X)*.5,X-x,.163,3.17,3,ebony,l,-.114,2.633,.061,.415)
  f.box((x+X)*.5,.098,-.031,X-x,.213,.201,ebony,M.METAL)
 }
 letters(f,6.15,4.43,.047,7.393,.416,'BRUNELLO CUCINELLI',ebony,'Serif',540,6,false,.074)
 letters(f,6.15,5.198,.043,.772,.456,'B C',ebony,'Serif',610,1,false,.041)
 if(l){
  f.box(6.15,5.53,.062,.96,.039,.034,bronze,M.METAL)
  for(let t of sides){
   f.box(6.15+t*.476,5.267,.062,.039,.534,.034,bronze,M.METAL)
   f.beam([6.15+t*.476,5.008,.062],[6.15,4.914,.062],.036,.038,bronze,M.METAL)
  }
 }
}
function stage(f,l,w,d,k){
 const a=k?[-.896,-.193,.046,0xbbb09b,true,1.147]:[-.771,.157,.115,0xded7c5,false,1.157]
 const b=k?[.521,.089,-.178,pelt[7],true,1.136]:[.431,-.119,-.218,pelt[2],false,1.11]
 riser(f,l,w,d,.116,linen,M.LIMESTONE,[a,b])
 for(let t of [a,b])for(let s of sides)shoe(f.sub(t[0]+s*.112,t[1]+.058,t[2],.121),k?0xd5c4ab:0xb9ae92,l,.864,!!k)
 const p=f.sub(1.38,.047,-.218,.115)
 p.box(0,.241,0,.521,.491,.482,plume,M.MAPLE)
 handbag(p.sub(0,0,0,.489),pelt[k+2],l,1.12,1)
}
function drapes(p,l,w,d){
 const n=ceil(w/.098)
 p.box(0,1.573,-.088,w,3.189,.064,0x806f60,M.FABRIC)
 if(l)for(let j=0;j<n;j++)p.box(((j+.5)/n-.5)*w,1.569,-.012+sin(j*2.871)*.051,w/n+.015,3.178,.119,tint(woolGrey,.8+.11*cos(j*2.716)),M.FABRIC)
 p.box(0,3.237,-.018,w+.043,.286,d,ebony,M.METAL)
}
function tiers(f,l,w,d,k){
 // Open wall bays with a single slender rail between the shelves.
 const h=3.162,paint=k===2?honey:linen
 f.box(0,h/2,-d*.48,w,h,.049,paint,M.MAPLE)
 for(let s of sides)f.box((w*.5-.044)*s,h/2,0,.086,h,d,paint,M.MAPLE)
 for(let [i,y]of [0,.172,2.137,3.09].entries()){
  f.box(0,y+.039,0,w,.078,d,paint,M.MAPLE)
  if(l&&i>1)f.box(0,y,.242,w-.119,.024,.063,glow,M.GLOW)
 }
 f.box(0,1.986,.039,w-.113,.029,.028,ebony,M.METAL)
 for(let j=0;j<5;j++){
  const q=f.sub((j-2)*w*.157,.018,pi*.5+.124*sin(j),1.061)
  if(l||j%2===0){
   jacket(q,pelt[(j+k*3)%pelt.length],l,1.056,.174)
   q.pole(0,0,.837,.101,.008,gold,M.CHROME,.008,5)
  }
  if(j%2===1){
   const a=f.sub((j-2)*w*.183,.018,-.382,2.223)
   if(k===1)handbag(a,pelt[j],l,1.072)
   else for(let s of sides)shoe(a.sub(.082*s,0),pelt[j+2],l,1.055,false)
  }
  if(l&&j%2===0)for(let i=0;i<2;i++)folded(f.sub((j-2)*w*.172,.019,0,.258+i*.091),0,0,pelt[2+j],l)
 }
}
function vitrine(q,l,w,d){
 rounded(q,.067,.761,w-.065,d-.057,.089,woolGrey,M.MAPLE,4)
 rounded(q,.816,.059,w,d,.108,chalk,M.TRAVERTINE,4)
 for(let i=-2;i<=2;i++){
  const a=q.sub(i*.184*w,.038,sin(i)*.27,.884)
  if(i%2===0)handbag(a,pelt[5+i],l,1.167,i===2?2:0)
  else shoe(a,pelt[4+i],l,1.134,false)
 }
 for(let t of sides){
  const f=q.sub(0,0,t>0?0:pi)
  f.front(0,1.127,d*.5,w-.089,.508,0x450000,78,[0,0,1,1])
  f.box(0,1.388,d*.5,w,.021,.024,ebony,M.METAL)
  for(let s of sides)f.box((w*.5-.022)*s,1.137,d*.5,.029,.516,.029,bronze,M.METAL)
 }
 q.flat(0,1.389,0,w,d,0x590000,78,[0,0,1,1])
}
function weathered(p,l,w,d){
 p.box(0,.029,0,w,.058,d,ebony,M.MAPLE)
 for(let s of sides)for(let t of sides){
  const f=p.sub(s*.249*w,t*.249*d,s*t*.181)
  f.box(0,1.622,0,w*.496,3.23,d*.473,s*t<0?0x9a8067:0xb79e87,M.MAPLE)
  f.box(0,1.651,d*.24+.019,w*.451,3.023,.058,wheat,M.MAPLE)
  if(l)for(let h of [.731,2.083,2.589])f.box(0,h,d*.24+.041,w*.384,.203,.037,warm,M.MAPLE)
 }
}
export function viaCucinelli(plan){
 const u=brunello,{q}=u
 sale(plan,u,0xd5b894,M.HERRINGBONE,0xd2c4b6,M.EGGSHELL)
 install(plan,q.sub(u.w*.5,0),(f,_,l)=>solomeo(f.sub(-u.w*.5,0),_,l),null,u.w*.5+.298)
 const put=(...a)=>furnishing(plan,u,...a)
 for(let s of sides){
  put(6.172+s*3.57,-.939,0,3.661,1.202,stage,s<0?1:0)
  const x=6.185+s*5.581,a=s*pi*.5
  put(x,-3.215,a,2.781,.702,tiers,s<0?1:0)
  put(x,-6.265,a,3.014,.741,tiers,s<0?2:1)
  put(x,-9.086,a,2.378,.719,cabinet,[linen,ebony,pelt,'bags',4,3.191,woolGrey])
  put(x,-11.955,a,3.046,.704,tiers,s<0?0:1)
  put(x,-15.155,a,2.979,.702,tiers,s<0?1:0)
  put(x,-18.349,a,3.055,.727,tiers,2)
  put(x,-21.373,a,2.635,.705,cabinet,[linen,ebony,pelt,'shoes',4,3.215,plume])
  put(6.167+s*3.888,-7.959,0,2.561,.209,drapes)
  put(6.18+s*3.451,-8.246,pi,3.489,.346,weathered)
  put(6.18+s*3.471,-14.357,0,3.394,.297,drapes)
 }
 put(6.251,-5.816,pi,4.411,.938,sofa,[0xddcfbb,woolGrey,1,plume])
 put(6.228,-5.137,0,4.332,.397,(p,l,w,d)=>{
  p.box(0,.263,0,w,.521,d,chalk,M.TRAVERTINE)
  for(let i=0;i<3;i++){
   const f=p.sub((i-1)*1.245,.027,i*.148,.531)
   if(i===1)leafPot(f,l,.627,plume,true)
   else handbag(f,pelt[i],l,1.045,2)
  }
 })
 put(8.927,-5.476,0,.641,.64,sideTable,[ebony,ebony])
 put(3.392,-5.514,0,.851,.813,sideTable,[goldBrown,bronze])
 put(4.16,-11.339,-pi*.5,2.779,1.012,vitrine)
 put(8.345,-11.339,pi*.5,2.753,.984,knitwear,pelt)
 put(4.666,-17.226,0,2.826,1.203,vitrine)
 put(8.652,-18.428,pi*.5,2.963,.888,knitwear,lamb)
 put(6.18,-23.991,0,11.982,.251,(p,l,w,d)=>p.box(0,H*.5,0,w,H,d,linen,M.EGGSHELL))
 put(7.376,-21.557,0,3.286,1.022,(p,l,w,d)=>desk(p,l,w,d,linen,M.MAPLE,warm))
 put(9.871,-23.486,0,2.685,.378,weathered)
 put(6.933,-23.47,0,2.981,.474,(p,l,w,d)=>mirror(p,l,w,3.144,ebony))
 for(let x of [2.087,4.087])put(x,-23.321,0,1.921,.442,(p,l,w,d)=>fitting(p,l,w,H,linen,ebony,woolGrey,''))
 lamps(plan,u,[[1.397,-1.181,1.397,-22.417,10],[4.289,-1.361,4.289,-22.417,9],[7.774,-1.473,7.774,-21.918,10],[10.73,-1.167,10.73,-22.628,11]],H,.067,black)
 visit(plan,u,[[2.354,-2.766,2.019,21],[2.518,-4.913,-2.69,25],[7.563,-3.924,-.234,22],[10.327,-6.812,-1.346,38],[5.436,-4.394,-1.867,27],[2.22,-11.322,-.419,26],[7.129,-11.034,.409,36],[5.491,-12.839,-2.451,31],[9.931,-16.348,-.749,33],[2.877,-16.896,-.211,24],[7.377,-22.761,1.485,37,slate],[6.416,-20.316,-1.426,30]])
}
