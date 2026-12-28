// The surviving part of the streetcar barn at 212 High / 148 Hawthorne.
// The tall arched niches turn the corner. The parapet above them masks
// the pitched roof on Hawthorne but drops to a narrow frieze along High.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,abs,tint} from './palette.js'
import {sign} from './atlas.js'

export const barnWidth=10.986,barnLength=34.115
const W=barnWidth,L=barnLength,Y=.13,head=6.317
const plaster=0xebe0c5,face=0xf4ead6,shadow=0xd7c9ab,trim=0xb6a175
const bronze=0x392f2a,brown=0x645042,sill=0x988676
const stucco=M.STUCCO,metal=M.METAL,stone=M.STONE
const sides=[-1,1]
export const barn=b=>new Frame(b,-98.364,-407.572,pi+.00158)

// Hollow semicircular reveal, with the intrados and vertical returns
// meeting the same arc as the outer wall. The deeper row of windows
// sits behind a second, much smaller arch.
function niche(f,top,w,r,y,depth,c,l,base=Y){
 const n=l===2?28:l?18:10
 for(let d of sides){
  const a=w*.5-r
  if(a>.001)f.front(d*(r+.5*a),(base+top)/2,0,a,top-base,c,stucco,null,base===Y?[.781,.781,1,1]:1)
  f.sub(d*r,-depth/2,-d*pi/2).front(0,(y+base)/2,0,depth,y-base,tint(c,.929),stucco,null,[.74,.74,.93,.93])
 }
 const p=(a,z)=>f.p(r*cos(a),y+r*sin(a),z)
 const normal=[-f.v,0,f.u]
 let A=p(0,0),B=p(0,-depth),T=f.p(r,top,0)
 for(let j=1;j<=n;j++){
  const a=j*pi/n,C=p(a,0),D=p(a,-depth),U=f.p(r*cos(a),top,0)
  f.b.quad(C,A,T,U,c,stucco,normal)
  f.b.quad(B,A,C,D,tint(c,.88),stucco,null,null,[.724,.957,.957,.724])
  A=C;B=D;T=U
 }
}
function sconce(f,l){
 f.box(0,2.184,.042,.102,.235,.088,bronze,metal)
 f.pipe([0,2.187,.054],[0,2.275,.174],.019,bronze,metal)
 f.pipe([0,2.275,.16],[0,2.364,.281],.066,bronze,metal,.089,l===2?14:7)
 f.ball(0,2.365,.28,.073,0xffeaca,M.GLOW,.077,.044)
}
function tallPane(f,h,r,l,tall,blind){
 const low=tall?(blind===1?.173:1.359):1.235,step=tall?2.598:h-.513
 const a=f.sub(0,-.092)
 a.arch(0,low,0,r*2,h+r-low,0x263135,M.GLASS,l===2?22:12)
 a.ring(0,h,.023,r-.063,r-.063,.069,bronze,metal,l===2?22:12)
 // Bronze sash, a lowered roller shade and the transom bar.
 for(let d of sides)a.box(d*(r-.029),(low+h)/2,.015,.061,h-low,.079,bronze,metal)
 for(let y of [low+.022,low+.787,step,h-.016])a.box(0,y,.016,2*r-.077,.053,.063,bronze,metal)
 a.box(0,low-.025,.084,2*r+.097,.082,.221,sill,stone)
 if(!l)return
 const upper=step-.052,H=upper-low-.046
 a.front(0,upper-H/2,.012,2*r-.124,H,blind>5?0x9e744a:0xbcb4a4,M.FABRIC)
 a.box(0,upper-H,.029,2*r-.129,.017,.024,0x9f9486,metal)
 if(blind<3)a.box(0,(step+low)/2,.051,.069,step-low,.074,bronze,metal)
 if(l===2)for(let y=low+.079;y<upper;y+=.048)a.box(0,y,.022,2*r-.128,.013,.013,blind>5?0x775437:0x968f83,metal)
 if(l!==2)return
 a.ring(0,h,.029,r-.071,r-.071,.012,0x94795d,metal,26)
 a.box(0,low+.068,.049,.177,.033,.022,brown,metal)
 for(let d of sides){
  a.box(d*(r-.057),(low+h)/2,.058,.011,h-low,.013,0x877462,metal)
  a.box(d*r*.5,low-.05,.201,.122,.009,.014,0x605343,metal)
 }
}
function door(f,l,front,h,r){
 const a=f.sub(0,-.076)
 a.arch(0,Y,0,2*r,h+r-Y,front?0xe7dfd0:0x414d50,front?stucco:M.GLASS,20)
 a.ring(0,h,.043,r-.052,r-.052,.056,brown,metal,20)
 const H=front?2.261:2.574
 a.front(0,(H+Y)*.5,.011,r*2-.079,H-Y,0x303537,M.GLASS)
 for(let d of sides)a.box(d*(r-.028),(h+Y)/2,.028,.057,h-Y,.079,brown,metal)
 for(let y of [Y+.044,H,h])a.box(0,y,.04,2*r-.074,y===H?.083:.054,.068,bronze,metal)
 for(let d of sides)a.box(d*(r-.091),(H+Y)/2,.041,.059,H-Y-.068,.077,bronze,metal)
 a.box(0,Y+.102,.046,r*2-.22,.128,.087,brown,metal)
 if(!front)a.box(0,(H+Y)/2,.05,.055,H-Y,.064,brown,metal)
 if(!l)return
 const x=front?r-.186:.078
 for(let y of [.924,1.324])a.pipe([x,y,.057],[x,y,.18],.012,brown,metal)
 a.pole(x,.176,.912,.435,.015,0xbda786,M.CHROME)
 for(let y of [.334,1.296,2.106])a.box(-r+.063,y,.086,.021,.107,.018,sill,metal)
 a.flat(0,.159,.474,1.458,.827,0x504d42,M.FABRIC)
 if(front){
  sign(a,-.847,1.741,.093,.398,.143,'148',bronze,'Sans',510,7)
  a.box(.827,1.458,.101,.112,.201,.054,bronze,metal)
  a.box(.827,1.487,.135,.071,.056,.021,0x96c7bc,M.GLASS)
  for(let d of sides)sconce(a.sub(d*.876,.077),l)
 }
}
// The left-hand door and the separate, louvred sidelight of 210
// share a pier. The smaller round head sits above both of them.
function entry(f,l){
 for(let [x,y,w,h]of [[-.663,1.142,.882,2.034],[.647,1.319,.708,1.688]]){
  const t=f.sub(x,.019)
  t.front(0,y,0,w,h,0x273137,M.GLASS)
  for(let d of sides){
   t.box(d*w*.5,y,.036,.061,h+.066,.104,brown,metal)
   t.box(0,y+d*h*.5,.041,w+.072,.072,.096,bronze,metal)
  }
  if(!l)continue
  if(x<0){
   t.box(0,.261,.059,w-.06,.213,.064,bronze,metal)
   t.pole(.338,.135,.892,.399,.016,sill,metal)
   for(let h of [.896,1.285])t.pipe([.338,h,.057],[.338,h,.135],.017,brown,metal)
  }else{
   for(let i=-13;i<=13;i++)t.box(0,y+i*.059,.023,w-.063,.032,.021,0x807665,metal)
   t.box(0,.443,.078,w+.094,.061,.162,sill,stone)
  }
 }
 f.arch(0,2.646,.022,1.126,1.874,0x253030,M.GLASS)
 f.ring(0,3.957,.057,.526,.526,.061,brown,metal,19)
 for(let y of [2.674,3.707,3.917])f.box(0,y,.047,1.132,.056,.067,bronze,metal)
 if(!l)return
 for(let d of sides)f.box(d*.542,3.309,.053,.053,1.304,.081,bronze,metal)
 sign(f,-.663,2.382,.029,.489,.167,'210',bronze,'Serif',621,6)
 f.box(0,4.753,.059,.101,.157,.143,bronze,metal)
 f.ball(0,4.714,.169,.077,0xffdda3,M.GLOW)
}
// The window between 210 and 212 has a shallow eyebrow, solid
// lower panel and a pair of dark shop lights above the sash.
function wide(f,l){
 f.front(0,2.096,.024,3.031,1.864,0x263133,M.GLASS)
 f.front(0,.673,.015,2.946,.992,shadow,stucco)
 for(let d of sides)f.box(d*1.463,1.581,.061,.121,2.987,.122,bronze,metal)
 for(let y of [.209,1.166,2.877,3.079])f.box(0,y,.063,3.068,.108,.113,bronze,metal)
 f.box(0,2.036,.047,.091,1.756,.073,bronze,metal)
 const arc=t=>[1.484*t,3.079+.421*(1-t*t),.071]
 for(let j=0;j<18;j++)f.beam(arc(j/9-1),arc((j+1)/9-1),.102,.116,bronze,metal)
 if(l===2)for(let d of sides){
  f.box(.716*d,2.705,.035,1.36,.287,.015,0x574d43,M.FABRIC)
  f.box(.716*d,2.565,.058,1.364,.032,.037,brown,metal)
 }
}
function pairDoors(f,l){
 f.front(0,1.692,.022,3.031,3.117,0x303233,M.GLASS)
 f.arch(0,3.216,.023,1.206,1.239,0x253030,M.GLASS,22)
 f.ring(0,3.852,.056,.568,.568,.081,bronze,metal,22)
 f.box(0,3.639,.056,1.201,.063,.079,bronze,metal)
 for(let y of [.247,2.261,2.528,3.224])f.box(0,y,.084,3.046,.124,.135,bronze,metal)
 for(let d of sides){
  f.box(d*.579,3.51,.058,.058,.721,.088,bronze,metal)
  f.front(d*1.094,2.866,.05,.549,.525,0x8b7b63,M.FABRIC)
  f.box(d*1.44,1.685,.084,.179,3.126,.151,bronze,metal)
  f.box(d*.551,1.685,.087,.089,3.13,.138,bronze,metal)
  f.box(d*.993,1.204,.075,.834,.083,.121,bronze,metal)
  if(l)sconce(f.sub(d*1.863,.349),l)
 }
 if(!l)return
 f.box(0,.371,.081,1.023,.216,.098,brown,metal)
 sign(f,0,2.395,.165,.535,.154,'212',0xd8bf92,'Serif',611,4)
 f.box(.423,1.101,.161,.094,.316,.059,brown,metal)
 f.pole(.423,.222,.988,.243,.021,trim,metal)
 f.flat(0,.154,.396,1.284,.826,0x51473d,M.FABRIC)
}
function bay(f,w,l,i,front){
 const r=front?1.516:1.534,H=front?6.099:6.127,D=front?.273:.349
 niche(f,head,w,r,H-r,D,face,l)
 const b=f.sub(0,-D)
 if(l===0){
  b.arch(0,Y,0,2*r,H-Y,shadow,stucco,10)
  if(!front&&i===4)b.front(0,1.87,.013,2.219,3.465,0x494a40,M.GLASS)
  else b.arch(0,i===1&&front?.136:1.2,.015,1.09,i===1&&front?2.679:3.225,0x393937,M.GLASS)
  return
 }
 b.flat(0,.143,.5*D,r*2,D,0xb2a894,M.CONCRETE)
 // A closed plaster tympanum directly above the recessed window.
 const back=i>=3&&i<=5&&!front
 if(!back){
  const gate=front&&i===1,low=gate?Y:front?1.235:i===1?.173:1.359
  const x=gate?.627:front?.564:.571,y=gate?2.55:front?3.788:3.965
  niche(b,H-r,2*r,x,y,.09,plaster,l,low)
  if(!gate)b.front(0,(Y+low)/2,0,2*r,low-Y,plaster,stucco,null,[.795,.795,1,1])
  if(gate)door(b,l,true,y,x)
  else tallPane(b,y,x,l,!front,i)
 }else{
  if(i===3)entry(b,l)
  else if(i===4)wide(b,l)
  else pairDoors(b,l)
  b.front(0,(H-r+Y)/2,0,2*r,H-r-Y,plaster,stucco,null,[.814,.814,1,1])
 }
 const top=0
 const n=l===2?28:18
 let v=b.p(r,H-r,top)
 for(let j=1;j<=n;j++){
  const a=j*pi/n,u=b.p(r*cos(a),H-r+r*sin(a),top)
  b.b.tri(b.p(0,H-r,top),v,u,plaster,stucco)
  v=u
 }
}


function diamonds(f,l,n,w,h,large){
 const pitch=w/n
 const d=large?.142:.066
 const rim=large?.058:.036,field=large?plaster:shadow
 // Pierced-looking dark reveals in the cap. On High the strip is
 // shallower and the small diamonds do not have raised centres.
 f.front(0,h/2,0,w,h,field,stucco)
 for(let y of [rim/2,h-rim/2])f.box(0,y,.064,w+.014,rim,d,trim,stone)
 if(!l)return
 for(let j=0;j<n;j++){
  const q=f.sub((j+.5)*pitch-w/2,0)
  for(let k of sides){
   for(let s of sides){
    q.beam([k*pitch/2,h/2,.015],[0,h/2+s*(h*.5-rim),.015],
     large?.043:.03,large?.073:.039,large?0xe0d3b6:0xb5a27d,stucco)
   }
  }
  if(!large)continue
  q.beam([-.142,h/2-.145,.049],[.142,h/2+.145,.049],.411,.107,0xd4c3a4,stucco)
  q.beam([-.052,h/2-.052,.138],[.052,h/2+.052,.138],.156,.091,brown,metal)
  q.beam([-.036,h/2-.036,.2],[.036,h/2+.036,.2],.101,.061,trim,metal)
 }
}
function rear(f,l){
 const p=f.sub(0,-L,pi)
 p.front(0,3.383,-.187,W,6.506,plaster,stucco)
 p.box(0,6.469,-.103,W,.192,.266,trim,stucco)
 for(let x of [-5.272,-1.72,1.72,5.272]){
  p.box(x,3.19,-.048,.447,6.172,.29,face,stucco)
  p.box(x,5.758,-.016,.488,.143,.391,0xd5c8aa,stone)
 }
 for(let y of [4.526,4.963,5.386])p.box(0,y,-.143,2.976,.088,.151,shadow,stucco)
 p.b.tri(p.p(-W/2,6.553,-.073),p.p(W/2,6.553,-.073),p.p(.013,8.212,-.073),plaster,stucco)
 for(let d of sides){
  p.beam([.013,8.212,-.007],[d*(W/2+.042),6.547,-.007],.174,.311,trim,stone)
  p.beam([.013,8.278,.017],[d*(W/2+.067),6.608,.017],.053,.364,brown,metal)
 }
 p.front(0,1.653,-.148,2.866,3.065,0x414943,M.GLASS)
 for(let x of [-1.394,-.84,0,.84,1.394])p.box(x,1.662,-.079,.065,3.095,.148,brown,metal)
 for(let y of [.241,2.406,3.204])p.box(0,y,-.076,2.912,.113,.153,brown,metal)
 if(!l)return
 for(let d of sides){
  p.box(d*.447,.434,-.059,.791,.324,.179,0x807052,metal)
  p.pole(d*.091,.063,.861,.511,.017,trim,metal)
 }
 p.box(0,3.438,-.058,.402,.149,.176,bronze,metal)
 p.front(0,3.438,.035,.303,.079,0xffe9b6,M.GLOW)
 p.pole(-4.568,.038,.11,6.219,.062,0xc6b7a0,metal)
 p.box(-4.568,6.242,.061,.182,.277,.158,face,stucco)
}
function roof(q,l){
 const cap=8.48,ridge=.047
 diamonds(q.sub(0,0,0,head),l,6,W,cap-head,true)
 q.box(0,cap-.012,-.11,W+.211,.164,.579,trim,stone)
 q.box(0,cap+.075,-.114,W+.235,.041,.601,brown,metal)
 // The two shallow parapet returns slope down over the first bay.
 for(let d of sides){
  const x=d*(W/2-.142),X=x+d*.142
  q.box(x,7.367,-.501,.284,2.082,.954,plaster,stucco)
  q.beam([x,8.446,-.119],[x,8.446,-1.003],.161,.319,trim,stone)
  q.b.tri(q.p(X,7.287,-.973),q.p(X,8.463,-.973),q.p(X,7.287,-2.506),plaster,stucco,[q.u*d,0,q.v*d])
  q.beam([x,8.446,-.961],[x,7.31,-2.491],.135,.324,trim,stone)
  // Ridge line sits a little west of the building centre.
  const v=[[ridge,8.131,-.195],[d*(W/2-.065),6.579,-.195],
   [d*(W/2-.065),6.713,-L+.1],[ridge,8.28,-L+.1]]
  if(d<0)v.reverse()
  q.b.quad(...v.map(a=>q.p(...a)),0x988b7c,M.ROOF)
 }
 q.box(0,7.359,-.217,W-.476,1.884,.206,shadow,stucco,2)
 const g=q.sub(-W/2,-L/2,pi/2)
 g.box(0,6.789,-.188,L,.943,.365,plaster,stucco,62)
 diamonds(g.sub(0,0,0,head),l,31,L,1.003,false)
 g.box(0,7.333,-.111,L-.053,.099,.454,brown,metal)
 q.box(ridge,8.207,-L*.5,.231,.242,L-.282,sill,M.TIN)
 if(!l)return
 for(let z of [-10.95,-20.38,-27.37]){
  q.box(ridge,8.308,z,.71,.417,1.4,brown,metal)
  for(let i=0;i<4;i++)q.box(ridge,8.198+i*.097,z,.781,.05,1.452,sill,metal)
  q.box(ridge,8.54,z,.802,.097,1.546,0xc4bfb4,M.TIN)
 }
 q.pole(-4.343,-10.796,6.788,1.476,.109,sill,metal)
 q.pole(-4.343,-10.796,8.251,.071,.175,brown,metal)
}
export function trolleyBarn(b,record,l){
 const start=b.vi,q=barn(b)
 // Keep the narrow gap on the west side open to the sky.
 const high=q.sub(-W/2,-L/2,pi/2),west=q.sub(W/2,-L/2,-pi/2)
 west.front(0,3.407,0,L,6.629,shadow,stucco)
 west.box(0,6.691,-.116,L,.092,.357,brown,metal)
 // Opaque core behind the glazing stops light crossing at shallow angles.
 q.box(0,3.13,-L/2,W-.991,6.11,L-1.01,0x534d43,stucco)
 for(let i=0;i<3;i++)bay(q.sub((1-i)*W/3,0),W/3,l,i,true)
 for(let i=0;i<9;i++)bay(high.sub((4-i)*L/9,0),L/9,l,i,false)
 rear(q,l)
 roof(q,l)
 for(let d of sides){
  const f=high.sub(d*(L/2-.105),0)
  f.pole(0,.098,.16,6.283,.06,0x9a8a74,metal,.06,l===2?12:7)
  if(!l)continue
  for(let y of [.417,2.736,5.014,6.297])f.pole(0,.098,y,.061,.074,brown,metal)
  f.pipe([0,.286,.098],[0,.156,.279],.062,brown,metal)
  f.box(0,6.347,.072,.209,.224,.217,trim,metal)
 }
 if(l){
  const f=q.sub(-W/2+.407,.028)
  f.box(0,1.915,0,.329,.517,.047,0x2c5683,metal)
  sign(f,0,1.981,.036,.267,.118,'PARKING',0xf5f6ed,'Narrow',730,2)
  sign(f,0,1.819,.037,.226,.096,'ONLY',0xf5f6ed,'Sans',740,2)
  for(let z=1.42;z<L;z+=5.202){
   const s=west.sub(z-L/2,0)
   s.pole(0,.067,.18,6.433,.043,sill,metal)
   s.box(0,1.29,.056,.213,.323,.139,0x989287,metal)
  }
 }
 // One plaster grain across the arch, surround and sill. Per-triangle
 // projection would radiate visible spokes from the spring line.
 for(let i=start;i<b.vi;i++){
  const n=i*4,j=i*5
  if(b.n[n+3]!==stucco)continue
  const x=b.v[j]+98,y=b.v[j+1],z=b.v[j+2]+391
  b.v[j+3]=(abs(b.n[n])>90?z:x)/2.4
  b.v[j+4]=(abs(b.n[n+1])>90?z:y)/2.4
 }
}
