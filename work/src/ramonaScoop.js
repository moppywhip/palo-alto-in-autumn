import {M,pi,TAU,sin,cos,abs,rng,blend,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,barnLamp} from './millwork.js'
import {tablet,glass} from './display.js'
import {scoop as s,unit} from './ramonaPlan.js'
import {head,can,body,ceiling,wall,stile} from './ramonaFront.js'

const russet=0xc24234,ink=0x352a25,bronze=0xb28a56,oak=0xa76944,maple=0xd49560,slate=0x363434,cream=0xfff2d5
const fascia=()=>pic('110 cedar letters',534,108,(g,w,h)=>{
 const r=rng(79)
 for(let i=0;i<8;i++){
  g.fillStyle=r.pick(['#dfa775','#ce7e57','#cd905f','#b4744a','#b98052','#d9905d'])
  g.fillRect(0,i*13.5,w,14)
  g.fillStyle='#63352319'
  for(let j=0;j<41;j++)g.fillRect(r()*w-30,i*13.5+r()*13,r()*137,.9)
 }
 textFit(g,'SALT',127,56,187,48,'Fraunces',730,'#362725',9)
 textFit(g,'&',256,53,69,83,'Fraunces',560,'#bf3428',0,true)
 textFit(g,'STRAW',395,56,216,47,'Fraunces',760,'#362725',5)
})
const stripe=i=>pic('110 valance '+i,79,148,(g,w,h)=>{
 const a=[.23,0,pi/2,-.337,0,.361][i]
 g.fillStyle='#f5ebda';g.fillRect(0,0,w,h)
 g.save();g.translate(34,73);g.rotate(a);g.fillStyle='#b8352b'
 for(let j=-115;j<119;j+=15.4)g.fillRect(j,-100,8,200)
 g.restore()
 for(let x=0;x<w;x+=6){
  g.fillStyle=x%12?'#3d19231f':'#ffffff22'
  g.fillRect(x,0,2,h)
 }
})
function cotton(q,l,W,k){
 const v=q.sub(0,-.194)
 for(let i=0;i<6;i++){
  const p=(i-.5*5)*W/6,x=p,k0=k?[1,2,1,3,1,2][i]:[0,2,4,5,0,2][i]
  const y=[2.411,2.541,2.608,2.399,2.421,2.647][k?i:5-i],t=[2.928,3.154,3.277,3.25,3.155,2.935][i]
  const h=t-y
  v.front(x,(y+t)/2,.018*(i%2),W/6-.009,h,paper,M.SIGN,stripe(k0))
  if(l===2)v.box(x,y-.003,.011+.018*(i%2),W/6-.015,.013,.017,0xe2c6aa,M.FABRIC)
 }
}
const accessible=()=>pic('110 placard',54,54,(g,w,h)=>{
 g.fillStyle='#154492';g.fillRect(0,0,w,h)
 g.strokeStyle='#fcfcfb';g.lineWidth=4
 g.beginPath();g.arc(21,32,14,-2.169,1.788*pi,true);g.stroke()
 g.beginPath();g.moveTo(17,12);g.lineTo(21,27);g.lineTo(34,27);g.lineTo(41,40);g.lineTo(47,37);g.stroke()
 g.beginPath();g.moveTo(19,18);g.lineTo(31,18);g.stroke()
 g.beginPath();g.arc(16,7,5,0,TAU);g.fillStyle='white';g.fill()
})
// The tilted gilt lettering must move and split with the leaves.
// Hinged vertices have no texture coordinates to spare. Lay out strokes
// as geometry on the glazing, before applying each leaf's hinge tag.
const stroke={
 S:[[.93,.85,.76,1,.27,1,.066,.881,.073,.652,.233,.564,.805,.425,.952,.279,.928,.13,.77,0,.23,0,.04,.137],[.11,.039,.109,.257],[.894,.96,.894,.759]],
 A:[[.024,0,.467,1,.548,1,.978,0],[.174,.321,.827,.321],[0,0,.243,0],[.745,0,1,0]],
 L:[[.011,1,.35,1],[.159,.97,.159,.006,.921,.006,.932,.176]],
 T:[[.042,.779,.042,1,.962,1,.962,.779],[.501,.994,.501,0],[.311,0,.689,0]],
 R:[[0,0,.34,0],[.156,0,.156,1,.705,1,.909,.855,.894,.65,.727,.494,.15,.494],[.531,.494,.895,.018,1,.018]],
 W:[[.01,1,.271,0,.514,.691,.755,0,.998,1]],
 '&':[[1,.008,.169,.875,.186,1.172,.552,1.295,.809,1.109,.763,.816,.041,.38,.023,.179,.25,0,.562,-.013,.961,.628,.741,.771,.568,.668]]
}
function letters(q,forward){
 // One sign line per moving leaf. Leave a narrow separation over the
 // centre meeting rail. The swash sits partly above the cap line.
 const color=0xffe3a6
 function line(x,u,v,d,t=.014){
  const a=[x,1.428+.113*x+u,.012],b=[v,1.428+.113*v+d,.012]
  q.beam(a,b,t,.004,color,M.METAL)
 }
 const text=forward?'STRAW':'SALT&',inc=.154
 for(let i=0;i<5;i++){
  const x=forward?.059+inc*i:-.827+inc*i
  const ch=text[i],amp=ch==='&'
  for(let pts of stroke[ch]){
   let p=(j)=>x+pts[j]*(amp?.161:.128),y=(j)=>pts[j]*(amp?.184:.162)
   for(let j=0;j<pts.length-2;j+=2)line(p(j),y(j+1),p(j+2),y(j+3),amp?.014:.011)
  }
 }
 for(let t of [-.024,.19])line(forward?.099:-.867,t,forward?.864:-.241,t,.005)
}
function bronzeDoor(v,l){
 const h=2.354,w=s.opening,k=w/2
 v.box(0,.016,0,w+.059,.032,.197,silver,M.METAL)
 v.box(0,h,-.011,w+.049,.061,.093,ink,M.METAL)
 for(let a of [-1,1]){
  const hinge=v.sub(a*k,0)
  hinge.box(0,h/2,0,.026,h,.078,silver,M.METAL)
  let left=hinge.b.vi,q=v.sub(a*k/2,0)
  glass(q,0,k-.014,.173,h-.012,0,.242)
  q.box(0,.119,.004,k-.019,.221,.055,bronze,M.METAL)
  q.box(0,h-.043,-.006,k-.015,.081,.035,tint(bronze,.79),M.METAL)
  if(l){
   const x=-a*(k/2-.099)
   for(let t of [1,-1]){
    q.pole(x,t*.109,.829,.527,.017,bronze,M.METAL,.017,9)
    for(let y of [1.305,.88])q.pipe([x,y,0],[x,y,t*.116],.014,bronze,M.METAL)
   }
   q.box(0,1.094,-.073,k-.062,.029,.027,bronze,M.METAL)
   if(l>1)letters(v,a>0)
  }
  for(let j=left;j<hinge.b.vi;j++){
   hinge.b.v[j*5+3]=a*(4096+hinge.x)
   hinge.b.v[j*5+4]=4096+hinge.z
  }
 }
}
export function scoopFront(b,l){
 const f=unit(b,s),w=2.86,h=2.594
 const a=f.sub(1.773,-s.recess),v=f.sub(-1.773,-s.recess),color=0xe6dbca
 head(a,l,w,h,.784,color,.039)
 head(v,l,w,h,.784,color,.057)
 for(let c of [-1,1]){
  const x=c*(s.opening+w)/4
  glass(a,x,(w-s.opening)*.5,.013,h,0,.254)
  a.box(x,.028,-.006,(w-s.opening)*.5,.061,.083,ink,M.METAL)
  stile(a,l,c*1.423,0,h,.061,color)
  stile(v,l,c*1.421,.384,h,.074,color)
 }
 bronzeDoor(a,l)
 glass(a,0,s.opening,2.384,h,0,.252)
 glass(v,0,w,.368,h,0,.312)
 v.box(0,.202,.062,w,.438,.314,0x443934,M.STUCCO)
 v.box(0,.437,.051,w+.011,.061,.324,color,M.LIMESTONE)
 a.flat(0,.006,-.736,s.opening+.254,1.191,0x504744,M.FABRIC)
 f.box(0,3.854,.079,3.277,.692,.153,ink,M.PLANK)
 sign(f,0,3.854,.164,3.237,.667,fascia(),paper)
 cotton(v,l,2.706,0);cotton(a,l,2.73,1)
 if(!l)return
 for(let x of [-1.199,0,1.199]){
  barnLamp(f,x,4.354,0,l)
  f.disk(x,4.351,.019,.066,.066,iron,M.METAL,9)
 }
 sign(v,0,1.358,.022,2.014,.263,'HANDMADE ICE CREAM',0xf2de9b,'Narrow',550,3,false,true)
 sign(a,1.155,1.97,.019,.359,.147,'250',0xffefbb,'Sans',690,5)
 sign(a,1.154,1.819,.019,.379,.069,'STE 110',0xffefbb,'Sans',620,8)
 a.front(1.234,.385,.014,.162,.162,paper,M.SIGN,accessible())
 f.box(3.38,1.094,.019,.094,.191,.073,slate,M.METAL)
 f.box(3.379,1.1,.057,.048,.08,.013,silver,M.METAL)
}

// Short rift-sawn slats, trimmed against the counter ends. The texture
// axes follow each piece instead of passing straight across the joint.
function veneer(q,w,h,l){
 q.front(0,h/2,0,w,h,oak,M.PLANK)
 if(!l)return
 const r=rng(110)
 const boards=l===2?.119:.171,u=boards/Math.SQRT2
 const P=(x,y)=>[(x+y)*u,(y-x)*u]
 function tile(x,y,vertical){
  const a=vertical?1:3,b=vertical?3:1,edge=.019
  let ring=[[x+edge,y+edge],[x+a-edge,y+edge],[x+a-edge,y+b-edge],[x+edge,y+b-edge]].map(([i,j])=>P(i,j))
  if(ring.every(v=>v[0]>w/2)||ring.every(v=>v[0]<-w/2)||ring.every(v=>v[1]<0)||ring.every(v=>v[1]>h))return
  for(let [d,x,k]of [[0,-w/2,1],[0,w/2,-1],[1,0,1],[1,h,-1]]){
   const clipped=[]
   for(let i=0;i<ring.length;i++){
    const a=ring[i],b=ring[(i+1)%ring.length],A=k*(a[d]-x),B=k*(b[d]-x)
    if(A>=0)clipped.push(a)
    if(A*B<0)clipped.push(a.map((v,j)=>v+(b[j]-v)*A/(A-B)))
   }
   ring=clipped
  }
  let c=blend(maple,0xffcf91,r.b(.037,.791)),v=r(),p=i=>q.p(...ring[i],.003)
  const uv=([X,Y])=>vertical?[(X+Y)/3.2,(X-Y)*.7+v]:[(X-Y)/3.2,(X+Y)*.7+v]
  for(let i=1;i<ring.length-1;i++)q.b.tri(p(0),p(i),p(i+1),c,M.PLANK,null,[...uv(ring[0]),...uv(ring[i]),...uv(ring[i+1])])
 }
 for(let j=-Math.ceil(w/(u*12))-3;j<w/(u*12)+2;j++){
  for(let i=-Math.ceil(h/(u*2))-2;i<3;i++){
   const x=3*j+i,y=3*j-i
   tile(x,y,false);tile(x+3,y,true)
  }
 }
}
const diamond=()=>pic('110 wallpaper',181,181,(g,w,h)=>{
 g.fillStyle='#b9a697';g.fillRect(0,0,w,h)
 g.strokeStyle='#fff6db'
 for(let y=-181;y<=362;y+=91){
  for(let a of [-1,1])for(let i of [-4,4]){
   g.beginPath();g.moveTo(0,y+i);g.lineTo(w,y+i+a*w);g.lineWidth=2.7;g.stroke()
  }
 }
})
function tileWall(q,w,h,l){
 const n=l===2?Math.ceil(w/1.134):Math.ceil(w/2.268),m=l===2?3:2
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)q.front((i+.5-n/2)*w/n,(j+.5)*h/m,0,w/n+.00023,h/m+.00021,0xffffff,M.SIGN,diamond())
}
const flavors=[
 ['Sea salt & caramel',0xf3dcb2,0xb27a41],['Double-fold vanilla',0xffe6ba,0xa49876],
 ['Chocolate brownie',0x663522,0x452019],['Mint & cacao nib',0xb1d4bb,0x422921],
 ['Strawberry & pepper',0xe9968f,0xa32e38],['Pear & blue cheese',0xe5dea6,0x918859],
 ['Malted cookie dough',0xe1b178,0x804126],['Coconut strawberry',0xf2b4b3,0xc3435b],
 ['Forest berry pie',0xa5627a,0x572346],['Sweet potato & pecan',0xe8a668,0x7f462a],
 ['Spiced pumpkin',0xc27e38,0xffca70],['Sage & peach',0xe9dfa2,0xc85b47]
]
const chalk=j=>pic('110 slate '+j,j===1?649:326,291,(g,w,h)=>{
 const r=rng(41)
 g.fillStyle='#353439';g.fillRect(0,0,w,h)
 for(let i=0;i<3200;i++){
  g.fillStyle=r.pick(['#dccac420','#ccbab01d','#431c112a'])
  g.fillRect(r()*w,r()*h,r.b(1,13),r.b(.49,1.29))
 }
 const W=j===1?w/2:w
 const groups=j===0?['TAKE HOME']:j===1?['OUR CLASSICS','MORE FAVORITES']:['FALL']
 const lists=j===0?[['Hand-packed pint','Waffle cones','Sundae toppings','Gift cards']]:
   j===1?[flavors.slice(0,4).map(v=>v[0]),flavors.slice(4,8).map(v=>v[0])]:[flavors.slice(8).map(v=>v[0])]
 for(let i=0;i<groups.length;i++){
  let x=(i+.5)*W
  textFit(g,groups[i],x,37,W-48,22,'Narrow',540,'#f9dbb1',11)
  g.fillStyle='#e3c198';g.fillRect(x-W*.33,61,W*.66,2)
  lists[i].forEach((s,k)=>{
   textFit(g,s,x,95+k*44,W-59,19,'Fraunces',460,'#fff6df',.2)
   g.fillStyle='#dfcab079';g.fillRect(x-W*.26,114+k*44,W*.52,1)
  })
  textFit(g,'Salt   &   Straw',x,260,W-100,25,'Script',400,'#ecd1a3')
 }
})
const cups=()=>pic('110 cup pattern',84,71,(g,w,h)=>{
 g.fillStyle='#faf1e1';g.fillRect(0,0,w,h)
 g.strokeStyle='#be4331';g.lineWidth=2.1
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  let x=11+i*21,y=j*24+9
  g.beginPath();g.arc(x,y,7,0,TAU);g.stroke()
  g.beginPath();g.moveTo(x-6,y+4);g.lineTo(x,y+15);g.lineTo(x+6,y+4);g.stroke()
 }
})
function packet(q,x,y,z,c,l){
 q.box(x,y+.111,z,.149,.216,.108,c,M.FABRIC)
 if(l>1)q.box(x,y+.207,z,.158,.019,.095,0xb68e67,M.PLANK)
 q.front(x,y+.136,z+.056,.107,.067,paper,M.MATTE)
 sign(q,x,y+.141,z+.059,.083,.052,'S&S',russet,'Fraunces',650)
}
function stack(q,l,n,y=.029){
 const h=.094+n*.009
 q.pole(0,0,y,h,.044,paper,M.MATTE,.056,l===2?13:8)
 q.front(0,y+h*.5,.052,.077,h,white,M.SIGN,cups())
 if(l>1)for(let j=0;j<n;j++)q.pole(0,0,y+h-.009*j,.005,.059,paper,M.MATTE,.058,8)
}
const white=0xffffff
function pint(q,x,y,z,k,l){
 const c=[russet,0x3d6264,0xc2603b,0xbf9f57,0x3a302f,ink][k%6]
 q.pole(x,z,y,.102,.047,cream,M.FABRIC,.057,l===2?10:6)
 q.pole(x,z,y+.097,.019,.06,c,M.MATTE,.06,l===2?10:6)
 if(l===2){
  q.front(x,y+.058,z+.054,.078,.032,c,M.MATTE)
  sign(q,x,y+.058,z+.056,.071,.026,'SALT & STRAW',cream,'Narrow',590)
 }
}
function waffle(q,x,z,n,l){
 const f=q.sub(x,z)
 for(let j=0;j<n;j++){
  const h=j*.041
  f.pole(0,0,h,.163,.007,0xd7944a,M.MATTE,.066,10)
  f.pole(0,0,h+.156,.011,.069,0xe9b965,M.MATTE,.067,11)
 }
 if(l<2)return
 for(let i=0;i<12;i++){
  const p=i*pi/6
  for(let d of [-1,1]){
   const t=(n-1)*.041
   let A=[.009*cos(p),t+.003,.009*sin(p)]
   for(let j=1;j<5;j++){
    const r=.009+j*.0145,a=p+j*d*.319,y=t+j*.039
    let B=[r*cos(a),y,r*sin(a)]
    f.pipe(A,B,.0017,0xffce68,M.MATTE,.0019,4,false)
    A=B
   }
  }
 }
 f.pole(0,0,(n-1)*.041+.161,.001,.06,0x9b5a21,M.MATTE,.06,10)
}
function scoop(q,x,z,k,r,l){
 const [name,c,swirl]=flavors[k],N=l===2?20:9,R=l===2?6:2
 // A low-edge paper tub with an uneven cut surface, inclusions and
 // streaks. Radius and phase are different for each hand-scooped tub.
 const v=q.sub(x,z)
 const y0=r.b(.037,.081),a=r.b(-2,2),w=r.b(.142,.151)
 v.pole(0,0,-.015,.111,w+.016,silver,M.METAL,w+.017,N,false)
 v.pole(0,0,.091,.009,w+.021,paper,M.MATTE,w+.022,N,false)
 v.pole(0,0,y0-.053,.152-y0,w+.003,cream,M.MATTE,w+.008,N,false)
 const p=(t,k)=>[Math.min(k/R,1)*w*cos(t),Math.min(k/R,1)*w*sin(t)]
 const surface=(x,z)=>y0+.029*cos(x*24+a)*sin(29*z+a-1.772)+.016*sin(45*x+z*15+a)
 const pos=([x,z])=>v.p(x,surface(x,z),z)
 const tone=([x,z])=>blend(c,swirl,Math.pow(.5+.5*Math.sin(x*47+Math.cos(z*33+a)+.9*a),k===1?7:4)*.802)
 for(let i=0;i<N;i++)for(let j=0;j<R;j++){
  let t=TAU*i/N,T=t+TAU/N,A=p(t,j),B=p(t,j+1),C=p(T,j+1),D=p(T,j)
  const a=pos(A),b=pos(B),c=pos(C),d=pos(D)
  v.b.tri(a,c,b,tone(B),M.MATTE)
  if(j)v.b.tri(a,d,c,tone(D),M.MATTE)
 }
 if(l<2)return
 const pieces=k===1?4:18
 for(let i=0;i<pieces;i++){
  let a=r()*TAU,d=r()*.119,u=d*cos(a),z=d*sin(a)
  v.ball(u,surface(u,z)+.001,z,r.b(.003,.017),swirl,M.MATTE,.005,r.b(.003,.009),5)
 }
}

function wells(v,l,k){
 // Glass here has a low green edge and is carried just off the
 // customer side of a full counter. Interior, not menu decals.
 v.box(0,.014,0,1.248,.094,.827,silver,M.METAL)
 const r=rng(115+k*117)
 for(let i=0;i<3;i++){
  for(let j=0;j<2;j++)scoop(v,(i-1)*.39,(j-.5)*.357,i+3*j+6*k,r,l)
  v.box((i-1)*.397,.133,.369,.198,.102,.014,iron,M.METAL)
  sign(v,(i-1)*.397,.136,.377,.182,.054,flavors[i+6*k][0],paper,'Narrow',590,3)
 }
 for(let a of [-1,1]){
  v.box(a*.612,.089,.003,.016,.04,.731,0xe2d7bd,M.METAL)
  v.box(a*.594,.119,-.237,.057,.048,.168,0x2a2924,M.METAL)
 }
}
function counter(f,l){
 const p=f.sub(1.303,-6.842,pi/2)
 const w=7.963
 p.box(0,.57,0,w,.774,.918,oak,M.PLANK)
 p.box(0,.111,0,w+.016,.209,.961,0x574c46,M.CHARCOAL)
 p.box(0,.961,0,w+.03,.089,1.022,0xcba177,M.TRAVERTINE)
 veneer(p.sub(0,.461,0,.212),w,.691,l)
 for(let a of [1,-1])veneer(p.sub(a*w*.5,0,-a*pi/2,.209),.911,.706,l)
 p.box(0,.906,.485,w+.071,.084,.09,maple,M.PLANK)
 if(!l)return
 // The opening between the last case and the payment terminal.
 const z=.387
 glass(p,-.368,5.889,1.031,1.534,z,.258)
 p.box(-.367,1.53,z,5.912,.014,.014,0x84bab2,M.GLASS)
 for(let x of [-3.304,-1.379,.581,2.57]){
  p.box(x,1.279,z,.055,.576,.063,ink,M.METAL)
  p.box(x,1.038,z,.107,.074,.144,iron,M.METAL)
  p.box(x,1.237,z+.03,.031,.387,.009,0x514f4b,M.METAL)
  p.box(x,1.616,z,.174,.284,.172,paper,M.MATTE)
  p.front(x,1.621,z+.088,.153,.261,paper,M.GLOW)
  p.box(x,1.477,z,.168,.026,.192,0xf7f3cf,M.METAL)
 }
 for(let x of [-3.606,3.127,.171]){
  let v=p.sub(x,.466)
  v.box(0,.488,.006,.193,.144,.023,slate,M.METAL)
  for(let a of [-1,1]){
   v.disk(a*.042,.50,.019,.029,.033,iron,M.METAL,8)
   if(l>1)for(let k of [-1,1])v.front(a*.042+k*.009,.51,.021,.006,.016,0xd6cdbf)
  }
 }
 wells(p.sub(-.384,-.041,0,.997),l,0)
 wells(p.sub(-2.343,-.02,0,.998),l,1)
 const a=p.sub(1.579,-.026,0,1.023)
 for(let k=0;k<2;k++){
  const v=a.sub(0,.092-k*.283,0,k*.091)
  v.box(0,.048,0,1.37,.104,.332,maple,M.MAPLE)
  for(let i=0;i<6;i++)waffle(v.sub(0,0,0,.073),(i-2.5)*.184,-.006,2+((i+2*k)%3),l)
 }
 tablet(p,3.117,.024,1.012,l)
 tablet(p,3.633,-.249,1.012,l)
 for(let i=0;i<4;i++)stack(p.sub(-3.792+i*.123,-.116,0,1.019),l,[17,19,14,11][i])
 for(let x of [2.471,-1.434]){
  p.pole(x,.123,1.012,.144,.064,silver,M.CHROME,.07,9)
  for(let i=-2;i<=2;i++){
   let a=x+.024*i
   p.pipe([x,1.116,.122],[a,1.265+cos(i*5)*.027,.125+i*.018],.003,silver,M.CHROME,.006,5)
   p.ball(a,1.272+cos(i*5)*.027,.125+i*.018,.012,silver,M.CHROME,.021,.004,5)
  }
 }
 p.box(3.693,1.128,.222,.212,.247,.024,oak,M.PLANK)
 p.front(3.694,1.128,.235,.197,.242,cream,M.MATTE)
 sign(p,3.695,1.178,.238,.183,.056,'PINTS',ink,'Narrow',570,7)
 sign(p,3.694,1.112,.238,.142,.047,'TO GO',russet,'Narrow',620,7)
}
function chalkboards(f,l){
 const q=f.sub(3.703,-7.042,pi/2)
 // Gray soffit, wood nosing and black recessed pin spots.
 q.box(0,3.418,1.161,9.794,.467,2.307,slate,M.MATTE)
 q.box(0,3.411,2.325,9.817,.444,.074,maple,M.PLANK)
 q.box(0,3.491,2.332,9.754,.193,.077,tint(slate,1.19),M.MATTE)
 tileWall(q.sub(0,.059),9.79,3.197,l)
 body(q,0,-.489,0,9.743,.761,.936,0x85817d,l,silver)
 const slat=0x79726f
 for(let i=-5;i<=5;i++){
  let u=q.sub(i*.841,.326)
  u.box(0,.443,.561,.807,.729,.082,slat,M.METAL)
  if(l)u.box(0,.632,.618,.427,.049,.081,iron,M.METAL)
 }
 const u=q.sub(3.288,.096)
 u.box(0,2.224,.073,3.117,1.786,.164,slate,M.MATTE)
 u.disk(-.771,2.323,.161,.414,.414,bronze,M.METAL,22)
 u.disk(-.771,2.324,.164,.397,.397,cream,M.MATTE,22)
 sign(u,-.771,2.334,.169,.741,.235,'SALT & STRAW',ink,'Fraunces',680,3)
 if(!l)return
 for(let i=0;i<9;i++)can(q,i*1.093-4.349,-1.72,3.186,l,.066)
 for(let j=0;j<3;j++){
  const x=[-3.812,-1.593,.654][j],v=q.sub(x,.132)
  const w=j===1?2.823:1.399
  for(let h of [2.049,2.887])v.pipe([-.434,h,-.091],[-.426,h,.071],.023,ink,M.METAL)
  v.box(0,2.497,.082,w,1.26,.073,oak,M.MAPLE)
  v.front(0,2.498,.121,w-.044,1.217,white,M.SIGN,chalk(j))
 }
 // Stainless topping hardware, waffle irons, spoon racks, dip wells.
 for(let j=0;j<4;j++){
  let v=q.sub(3.996-j*.389,.531,0,.954)
  v.box(0,.066,0,.347,.131,.413,iron,M.METAL)
  v.pole(0,0,.116,.073,.164,silver,M.CHROME,.159,11)
  v.pipe([0,.147,.084],[0,.165,.313],.031,slate,M.METAL,.027,7)
  v.pipe([-.097,.112,-.129],[.097,.112,-.129],.019,iron,M.METAL)
  v.pole(0,-.021,.191,.014,.139,0x918575,M.METAL,.142,10)
  v.disk(.091,.056,.21,.018,.018,russet,M.GLOW,7)
 }
 for(let i=0;i<10;i++){
  let x=1.926-.201*i,k=i%3
  let y=[.18,.289,.247][k],c=[0x793f29,0xe3b573,0x702d2b][k]
  q.pole(x,.448,.946,y,.079,c,M.MATTE,.087,9)
  q.pole(x,.448,.947+y,.037,.094,0xb7b3a2,M.METAL,.094,9)
  q.box(x,1.034,.534,.083,.049,.012,paper,M.MATTE)
 }
 for(let i=0;i<3;i++){
  const x=-.816-i*.823
  q.box(x,.974,.633,.641,.081,.426,ink,M.CHARCOAL)
  q.box(x,.995,.634,.582,.049,.362,silver,M.METAL)
  if(l>1)for(let j=-1;j<=1;j++){
   let r=x+j*.182
   q.pole(r,.63,1.019,.011,.069,0x67645f,M.METAL,.072,10)
   q.pipe([r,.994,.628],[r+.039,1.134,.669],.008,silver,M.CHROME)
  }
 }
 for(let i=0;i<6;i++)stack(q.sub(-3.719-i*.147,.523,0,.924),l,18-i)
}
function market(f,l){
 const q=f.sub(-2.293,-7.419),w=3.049
 q.box(0,1.172,.257,w,2.34,.426,oak,M.PLANK)
 q.box(0,.383,.419,w,.757,.631,maple,M.MAPLE)
 for(let k of [-1,1])veneer(q.sub(k*1.034,.479,0,.702),.983,1.527,l)
 q.box(0,1.126,.555,1.233,2.116,.263,0x544b42,M.METAL)
 q.box(0,1.112,.683,1.151,2.019,.129,silver,M.METAL)
 q.box(0,1.04,.751,1.104,1.604,.055,slate,M.MATTE)
 q.box(0,2.011,.744,.932,.097,.096,iron,M.METAL)
 q.box(.293,2.006,.799,.134,.062,.013,0xcb4b2a,M.GLOW)
 // Segmented old-fashioned lightbox over the pints refrigerator.
 for(let i=0;i<6;i++){
  let j=i-2.5,u=q.sub(j*.492,.813-.087*abs(j),Math.sign(j)*-.176)
  u.box(0,2.512,0,.524,.442,.132,maple,M.MAPLE)
  u.box(0,2.512,.076,.481,.393,.022,0xfff5d9,M.GLOW)
  sign(u,0,2.509,.092,.461,.121,['LIFE','IS TOO','SHORT','FOR','ORDINARY','ICE CREAM'][i],slate,'Sans',680,2,false,true)
 }
 q.box(0,2.244,.671,1.231,.177,.237,oak,M.MAPLE)
 sign(q,0,2.247,.794,.839,.129,'PINTS   TO GO',cream,'Fraunces',590,7)
 if(!l)return
 const r=rng(9861)
 for(let j=0;j<6;j++){
  const y=.329+j*.244
  q.box(0,y,.831,1.036,.029,.139,cream,M.METAL)
  for(let i=-3;i<=3;i++){
   if(r()<.047)continue
   pint(q,.141*i,y+.013,.825,Math.floor((i+3)/3)+j,l)
  }
 }
 glass(q,0,1.076,.26,1.82,.909,.247)
 q.box(-.464,1.135,.94,.021,.575,.029,silver,M.CHROME)
 for(let k of [1,-1]){
  let v=q.sub(k*1.084,.59)
  for(let j=0;j<3;j++){
   let y=.754+j*.466
   v.box(0,y,0,.867,.037,.277,birch,M.PLANK)
   v.box(0,y-.022,.066,.749,.023,.061,0xffdf98,M.GLOW)
   for(let i=0;i<4;i++){
    let c=[paper,0x718473,0xbf4a2d,0xd59231][(i+j)%4]
    packet(v,(i-1.5)*.182,y+.019,.015,c,l)
   }
  }
 }
}
const birch=0xeac38d
function frontBar(f,l){
 let q=f.sub(-1.97,-.582)
 q.box(0,.963,0,2.715,.061,.423,oak,M.MAPLE)
 q.box(0,.947,.209,2.729,.093,.03,maple,M.MAPLE)
 for(let i of [-1,0,1]){
  q.box(1.139*i,.843,-.111,.041,.172,.157,ink,M.METAL)
  let p=f.sub(-1.984+i*.876,-1.222)
  p.pole(0,0,.721,.057,.187,russet,M.METAL,.192,12)
  p.pole(0,0,.688,.133,.142,0x8e2f25,M.METAL,.152,10)
  if(!l)continue
  for(let a of [-1,1])for(let b of [-1,1]){
   p.pipe([a*.168,.019,b*.162],[a*.088,.707,b*.088],.017,russet,M.METAL,.02,6)
   if(a>0)p.pipe([-.128,.265,b*.131],[.128,.265,b*.131],.012,0x902824,M.METAL)
   else p.pipe([b*.131,.265,-.128],[b*.131,.265,.128],.012,0x902824,M.METAL)
  }
 }
}
export function scoopRoom(b,l){
 const f=unit(b,s),H=3.641
 // Narrow beyond the eastern court. The two illuminated cases land
 // on the real recess instead of blocking the route down the alley.
 ceiling(f.sub(0,-3.76),l,s.w,7.52,H,0xc9bfb0,0x97938e,M.TERRAZZO)
 ceiling(f.sub(1.556,-9.911),l,4.446,4.782,H,0xc9bfb0,0x97938e,M.TERRAZZO)
 wall(f.sub(3.777,-6.151,pi/2),H,12.302,0xd5d1c7)
 const wing=f.sub(-3.777,-3.835,-pi/2)
 for(let k of [-1,1])wall(wing.sub(k*2.879,0),H,2.069,0xc6bcae)
 wing.box(0,3.544,0,3.691,.216,.051,0xc6bcae,M.STUCCO)
 wing.box(0,.672,0,3.691,1.349,.048,0xb4a291,M.STUCCO)
 wall(f.sub(-2.222,-7.52),H,3.111,0x786e68)
 wall(f.sub(-.668,-9.911,-pi/2),H,4.793,0x9f9183)
 wall(f.sub(1.557,-12.299),H,4.448,0xb29b84)
 const v=f.sub(-3.678,-3.986,-pi/2)
 tileWall(v,6.861,1.318,l)
 v.box(0,1.332,0,6.914,.057,.127,birch,M.MAPLE)
 f.box(.286,1.335,-11.798,1.792,2.671,.513,slate,M.METAL)
 f.box(.286,1.299,-11.351,1.677,2.561,.401,0x946745,M.MAPLE)
 sign(f,.286,1.991,-11.143,.889,.118,'THANK YOU',cream,'Fraunces',590,9)
 chalkboards(f,l)
 frontBar(f,l)
 market(f,l)
 counter(f,l)
 if(!l)return
 for(let i=-4;i<=4;i++)f.box(i*.763,H-.018,-3.935,.023,.022,7.017,0x767370,M.METAL)
 for(let i=0;i<6;i++)f.box(0,H-.019,-.871-i*1.217,7.439,.019,.019,0x73706c,M.METAL)
 for(let i=0;i<4;i++)for(let a of [-1,1]){
  let x=-1.198+a*1.416,d=1.064+i*1.831
  const p=f.sub(x,-d,0,H)
  p.box(0,-.027,0,.221,.029,.212,slate,M.METAL)
  p.box(0,-.043,0,.15,.009,.14,0xfff2cd,M.GLOW)
 }
 for(let i=0;i<2;i++)can(f,.523,8.178+i*2.521,H,l,.071)
}
