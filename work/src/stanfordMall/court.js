// The long roof of block D covers both the shops and a street. The
// service hall and public facilities are modeled only up to their doors.
import {M,pi,tint,rng,cos,sin} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {site,local,point,range} from './axis.js'
import {court,cp,E,F,W,D,Q,C,H,T,sw,se,nw,ne,side,west,east} from './courtPlan.js'
import {wall,rail,slab,boards,milk,glow,black,brass,chrome,canopy} from './shopfront.js'
import {panel,drain,sconce,doors,plant,coping} from './fabric.js'
import {box,worker} from './retail.js'
import {slat,streetItem} from './walk.js'
import {dish,paving,lined,bed} from './pavers.js'
import {portrait,ring} from './salon.js'
import {panorama,campaign} from './courtArt.js'
const P=pi/2,iron=0x42443f,stone=0xd5c6ac,putty=0xb9ab92,ivory=0xe6d9bf,edge=0x968a79,lead=0x736a60
const open=0xa0b39c,gold=0xad884d,warm=0xeddfa6,y=.146
function cap(q,l,ends,signs,turn=0){
 for(let j=1;j<ends.length;j++){
  const a=ends[j-1],b=ends[j]
  const [c,m,h=H]=signs?.[j-1]||[stone,M.STUCCO]
  panel(q,l,a,b,T,h,c,m,3.17,.073,.261)
  coping(q,b-a,h,edge,a)
 }
}
function roof(b,k,l){
 const q=court(b)
 slab(q,range(0,-D,W,0),6.631,.723,0xb1a8a3,M.AGGREGATE,edge,ivory)
 slab(q,range(0,-Q,C,-D),6.632,.712,0xb9afab,M.AGGREGATE,edge,ivory)
 const c=0xb4a595,d=0xe0d4c4,i=0xdcd7c6,o=0xcbcac0,j=0xa9a196
 const S=M.CUT_STONE,M1=M.STUCCO,B=M.BRICK
 cap(q,l,sw,[[0xdcc5a0,S,8.003],[0x302d2a,M.METAL],[i,M1],[c,S],[d,M1],[0xf2ecdf,M1],[0xcdc4ad,M1],[0xeadbcc,S],[i,M1],[0xeedfc8,S]])
 cap(q.sub(0,.757),l,[F,se[1],se[2]],[[0xd3c6ab,S],[0xcebb9b,S]])
 cap(q,l,se.slice(2),[[0xe8e2d7,M1],[d,M1],[o,M1],[i,B],[d,M1]])
 cap(q.sub(0,0,P),l,[0,Q])
 cap(q.sub(W,0,-P),l,[0,D],[[0xd6cbb5,M1]])
 cap(q.sub(C,-D,-P),l,[0,Q-D])
 cap(q.sub(C,-Q,pi),l,[0,C],[[0xf1e8d7,M1]])
 const p=q.sub(W,-D,pi)
 cap(p,l,[0,...[...ne].reverse().slice(1).map(x=>W-x)],[[d,M1],[c,M1],[i,M1],[o,B],[j,S]])
 cap(q.sub(E,-D,pi),l,[0,E-54.419,E-48.114,E-40.14,E-33.113,E-C],[[i,M1],[d,M1],[d,B],[c,M1],[0xe9e2d8,B]])
 if(!l)return
 for(let x of [18.541,42.462,63.349,76.221,95.077,107.289,114.913]){
  q.box(x,7.607,-23.528,.168,.54,45.318,0x9a9383,M.METAL)
  q.box(x,7.896,-23.527,.233,.052,45.349,0xd1c6b3,M.METAL)
 }
 for(let z of [-25.091,-18.618]){
  q.box(W*.51,7.371,z,W*.974,.034,.118,0x9f947f,M.METAL)
 }
 for(let [x,z,w,d]of [[5.288,-8,1.711,1.48],[13.176,-6.694,1.842,2.134],[6.839,-16.213,2.337,1.727],[9.672,-26.068,1.583,1.69],[12.051,-30.157,2.796,3.469],[10.293,-39,1.717,1.832],[12.872,-49.162,1.047,2.779],[6.255,-53.393,2.943,1.631],[23.633,-12.61,1.766,1.478],[31.387,-12.894,1.674,1.682],[34.681,-21.764,1.17,1.753],[38.899,-23.679,1.789,2.091],[48.783,-12.686,1.727,1.481],[53.908,-12.837,1.874,1.99],[57.111,-19.453,1.813,1.626],[62.527,-13.784,3.278,1.971],[44.526,-33.968,2.034,2.128],[35.327,-34.293,1.615,2.049],[51.473,-35.988,2.075,1.886],[62.376,-35.715,2.246,1.769],[67.226,-32.16,1.842,1.673],[81.763,-12.42,1.634,1.762],[85.177,-11.694,2.024,2.166],[90.197,-7.519,1.485,1.866],[94.513,-22.113,1.719,1.679],[95.194,-39.224,2.213,1.649],[83.226,-37.519,1.917,1.836],[90.624,-40.831,2.515,2.353],[104.318,-12.37,1.82,2.31],[106.569,-42.72,2.327,2.61],[109.046,-37.042,1.571,1.697],[113.842,-35.897,2.08,1.5],[119.924,-35.267,1.902,2.24],[115.374,-21.713,2.444,1.841],[112.005,-16.556,2.112,1.849],[120.772,-11.571,1.682,2.065],[112.547,-11.951,1.638,1.581],[123.287,-29.153,2.122,1.671]])plant(q,l,x,z,7.354,w,d)
 // Raised monitor above the children's store. Shallow sloped panes
 // straddle a central ridge.
 let f=q.sub(100.423,-21.667)
 f.box(0,7.737,0,6.715,.776,7.644,0xc1bbb0,M.METAL)
 for(let s of [-1,1]){
  const t=f.sub(0,0,s===1?0:pi)
  for(let j=0;j<9;j++){
   const x=(j-4)*.815
   t.beam([x,9.781,0],[x,8.127,3.776],.099,.103,edge,M.METAL)
   if(j<8)t.b.quad(t.p(x,8.107,3.78),t.p(x+.814,8.107,3.78),t.p(x+.814,9.752,0),t.p(x,9.752,0),0x788c8c,M.WINDOW)
  }
  for(let i=0;i<6;i++)t.box(0,9.747-i*.321,i*.743,6.59,.075,.079,lead,M.METAL)
  const a=f.sub(3.291*s,0,-s*P)
  a.b.tri(a.p(-3.763,8.127,0),a.p(3.763,8.127,0),a.p(0,9.758,0),edge,M.METAL)
 }
}
const width=F-E,mid=(E+F)*.5
const floorC=0xbdac8f
function signs(p,l,label,small,arrow=1){
 p.box(0,3.333,0,2.661,.941,.089,iron,M.METAL)
 p.box(0,3.328,.036,2.629,.898,.068,0x464034,M.METAL)
 sign(p,-arrow*.214,3.473,.082,2.045,.244,label,milk,'Serif',553,2)
 sign(p,-arrow*.22,3.107,.083,1.953,.139,small,warm,'Sans',516,3)
 if(!l)return
 sign(p,arrow*1.016,3.353,.084,.377,.466,arrow===1?'→':'←',milk,'Sans',615,0)
 for(let s of [-1,1])p.pole(s*1.012,0,3.811,1.307,.018,lead,M.METAL)
}
function thru(b,m,l){
 const q=court(b),g=q.sub(mid,0)
 const t=g.sub(-width*.5,0,-P),u=g.sub(width*.5,-D,P)
 for(let f of [t,u]){
  panel(f,l,0,D,0,5.189,ivory,M.CUT_STONE,2.818,.159,.172)
  rail(f,0,D,.127,.128,.252,putty,.144,M.LIMESTONE)
  for(let j=0;j<=9;j++){
   const x=.258+j*(D-.516)/9
   f.box(x,2.491,.143,.308,4.986,.287,stone,M.CUT_STONE)
   if(l)sconce(f,l,x,3.241,.361,.728,lead)
  }
 }
 for(let p of [g,g.sub(0,-D,pi)]){
  panel(p,l,-width*.5,width*.5,5.091,T+.948,ivory,M.STUCCO,2.584,.017,.336)
  rail(p,-width*.5,width*.5,5.177,.427,.173,edge,.101)
  if(l)sign(p,0,5.693,.026,width*.705,.284,'ELECTIONEER COURT',iron,'Serif',644,4)
 }
 g.box(0,5.316,-D*.5,width,.448,D,0xe1d6c3,M.STUCCO,32)
 for(let j=0;j<10;j++)g.box(0,4.996,-2.113-j*4.647,width,.218,.194,0x9c7e51,M.MAPLE)
 if(!l)return
 for(let x of [-1.539,0,1.539]){
  g.box(x,5.019,-D*.5,.096,.105,D,lead,M.METAL)
  for(let z=-4.376;z>-D+.5;z-=4.67)g.pole(x,z,4.856,.122,.13,glow,M.GLOW,.124,12)
 }
 for(let j=0;j<8;j++){
  let f=j%2?t:u,x=[8.037,13.077,18.138,23.45,33.59,33.86,43.438,8.171][j]
  if(j===5)continue
  const p=f.sub(x,.23)
  p.box(0,2.091,.01,2.148,2.463,.156,gold,M.METAL)
  p.box(0,2.092,.08,2.074,2.374,.058,black,M.METAL)
  p.front(0,2.194,.128,1.914,2.039,milk,M.POSTER,j<5?portrait(j):campaign(j===6?5:7))
  sign(p,0,1.089,.126,1.609,.134,['TORY BURCH','ME+EM','COACH','FRAME','VINCE','HÄSTENS','J.CREW','GAP'][j],milk,'Serif',563,5)
 }
 for(let x of [31.71,33.473,35.209]){
  doors(t,x,l,1,0xaf9777,.261,1.283,2.574)
  sign(t,x,1.717,.359,.942,.165,x<33?'WOMEN':x<35?'FAMILY':'MEN',milk,'Sans',701,3)
 }
 signs(g.sub(0,-30.466),l,'Restrooms','FAMILY   •   WOMEN   •   MEN',-1)
 signs(g.sub(0,-37.53,pi),l,'Restrooms','MEN   •   FAMILY   •   WOMEN',1)
 for(let [f,x]of [[t,2.417],[u,38.644]]){
  const p=f.sub(x,.384)
  p.box(0,1.157,.038,1.61,2.314,.418,lead,M.METAL)
  p.box(0,1.396,.227,1.441,1.581,.078,iron,M.METAL)
  p.box(0,1.324,.301,.549,.436,.114,0x324545,M.METAL)
  p.box(0,.997,.408,.752,.112,.444,chrome,M.METAL)
  sign(p,0,1.982,.293,.832,.228,'ATM',milk,'Sans',684,1)
 }
 doors(u,14.611,l,2,0xbba98d,.247)
}
function pockets(b,k,l){
 const q=court(b)
 let n=q.sub(W,-D,pi)
 for(let [a,A]of [[C,nw[0]],[nw[3],nw[4]],[nw[5],nw[6]],[se[4],se[5]]]){
  panel(n,l,W-A,W-a,0,T,stone,M.STUCCO,1.666)
  if(A-a>1.27)doors(n,W-(A+a)*.5,l,1,0x9d9483)
 }
 for(let x of [8.263,46.51,70.117,75.782,114.371])drain(n,l,x,T,edge)
 let ret=q.sub(W,0,-P)
 panel(ret,l,0,D,0,T,stone,M.CUT_STONE,2.113)
 for(let a of [.838,11.162,21.722,32.202,42.092,45.684])sconce(ret,l,a,3.377)
 // Seams of the older Palantine side of block D. Offset lintels throw
 // alternating shadows through the arcade.
 for(let [i,x]of [5.941,16.354,27.097,37.293].entries()){
  let t=ret.sub(x,.011)
  let c=x<23?0x7f7770:0x977e65
  canopy(t,-4.564,4.568,1.174,4.122,c,0xe5d8be,l,{n:3,h:.162})
  for(let k=0;k<5;k++){
   let X=(k-2)*1.732
   t.box(X,2.228,.054,1.721,2.518,.131,c,M.CUT_STONE)
   if(l)t.front(X,2.226,.149,1.583,2.381,0xeee3cf,M.POSTER,panorama(i,k))
  }
 }
 doors(ret,43.847,l,2)
 // Projecting fascia over Aesop, Rodd & Gunn and FRAME. The first
 // seven metres at Shreve have a lower glazed side screen of their own.
 canopy(q,sw[2],sw[5],3.213,6.323,0xb9aa94,0xdac7a8,l,{h:.251,n:10,slats:true})
 for(let x of [sw[2],sw[3],sw[4],sw[5]])q.pipe([x,6.453,3.187],[x,7.381,.042],.029,lead,M.METAL,.028,7)
 const bend=[[82.54,.757],[87.382,.757],[88.468,1.592],[90.492,1.592],[94.991,-.118],[94.931,-.423],[82.54,-.412]]
 slab(q,bend,4.787,.328,ivory,M.LIMESTONE,edge,ivory)
 for(let [x,X]of [[82.467,88.757],[88.756,94.96]])panel(q,l,x,X,4.717,7.373,stone,M.CUT_STONE,1.983,-.067)
}
export function courtShell(plan){
 const q=court(null)
 plan.surface([[-180,-68],[9.23,-68],[9.37,-63.034],[9.85,-36],[10.012,-14.618],[-52.177,-14.618],[-52.177,-14.611],[-105.021,-14.616],[-180,-14.616]],Y,M.AGGREGATE,0xc1b4a2)
 plan.rim([[9.23,-68],[9.37,-63.034],[9.85,-36],[10.012,-14.618]],Y,0,0x9b9084,M.CUT_STONE,false)
 plan.envelope(west.map(p=>cp(...p)),'#ddc6a6')
 plan.envelope(east.map(p=>cp(...p)),'#dfcaaa')
 plan.add(...cp(W*.5,-D*.5),68.319,roof)
 plan.add(...cp(mid,-D*.5),24.413,thru)
 plan.add(...cp(W*.5,-D*.5),68.312,pockets)
 for(let x of [E,F])box(plan,q,x,-D*.5,.718,D)
 for(let [x,z,w,d]of [[E+.511,-2.417,1.244,1.654],[F-.522,-D+38.644,1.322,1.725],[W,-D*.5,.281,D],[nw[0]-.776,-D,1.567,.302],[48.449,-D,.693,.312],[54.035,-D,.926,.318],[111.088,-D,7.619,.313]])box(plan,q,x,z,w,d)
 for(let z=-3.647;z>-D;z-=5.778)plan.light(...cp(mid,z),4.641,1.012)
 lined(plan,cp(mid,-D),cp(mid,0),5.733,.147,1)
 for(let x of [E+.539,F-.533])slat(plan,cp(x,-D),cp(x,0),.138,.158,stone,M.CUT_STONE)
 plan.stroll(...cp(mid+.838,-D+.731),...cp(mid+.84,-.751),.238,13.477)
 plan.stroll(...cp(mid-.853,-1.113),...cp(mid-.83,-D+1.483),.228,13.824)
 for(let [x,z,k]of [[72.866,-11.017,22],[72.027,-20.171,38],[71.565,-32.257,34],[75.092,-28.663,31],[74.773,-36.183,35],[74.611,-42.173,30],[71.79,-5.748,26]])plan.stand(q.sub(x,z,k*4.133),k)
}
const Y=.146
