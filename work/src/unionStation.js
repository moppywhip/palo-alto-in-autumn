// At the end of the bar the short refrigerator faces University. The
// narrow worktop to its right turns the corner to meet the back bar.
// Keep the tops, bottles and glass inset from both sliding door tracks.
import {M,rng,pi,TAU,cos,sin,tint} from './palette.js'
import {paper,silver,iron,bronze} from './millwork.js'
import {serviceEnd} from './unionTables.js'
import {pic,textFit} from './atlas.js'
import {lathe} from './tableware.js'
import {glassWall} from './stemware.js'

const coal=0x1e2022,alloy=0x878882,steel=0xb9b8af,satin=0xa4a59e
const wire=0x788585,ice=0x74918d,mint=0xc3ded8
const counterHeight=.9655

// A green line through the punt, sloping shoulders and a short neck.
// Empty ones stand behind the full ones on the bottom shelf.
function bottle(f,l,filled){
 const n=l===2?11:7
 const c=filled?0x81a69b:0x628580
 lathe(f,[[.022,.002],[.033,.006],[.036,.011],[.035,.149],[.033,.176],
  [.02,.195],[.016,.208],[.016,.249],[.019,.253],[.013,.258],[.01,.244]],c,M.GLASS,n)
 lathe(f,[[.016,.003],[.035,.007],[.035,.017],[.026,.019]],wire,M.GLAZE,n)
 if(l<2)return
 f.pole(0,0,.248,.009,.0184,filled?paper:ice,M.GLAZE,.0183,10)
 f.pipe([.026,.022,.023],[.026,.156,.023],.0015,mint,M.CHROME,.0019,4)
 f.pipe([.024,.181,.019],[.013,.202,.013],.0016,mint,M.CHROME,.0008,4)
 if(filled){
  f.box(.018,.248,.004,.006,.012,.013,0x8b3e25,M.METAL)
  f.pipe([.019,.248,.003],[.031,.173,0],.0017,silver,M.CHROME,.0018,4)
 }
}

function glasses(f,l){
 const n=l===2?13:7
 lathe(f,[[.033,0],[.036,.001],[.037,.014],[.031,.099],[.027,.106],[.011,.108]],0x7c9694,M.GLASS,n)
 if(l<2)return
 lathe(f,[[.017,.107],[.028,.108],[.031,.11],[.026,.115],[.006,.116]],0xc0cfc2,M.CHROME,n)
 f.pipe([.021,.005,.029],[.018,.074,.027],.0019,mint,M.METAL,.0012,4)
}

function cabinet(f,l){
 const edge=serviceEnd.width/2
 f.box(0,.061,-.034,1.367,.102,.594,coal,M.METAL)
 f.box(0,.929,0,serviceEnd.width,.073,serviceEnd.length,satin,M.METAL)
 f.box(0,.941,.375,serviceEnd.width,.018,.005,steel,M.CHROME)
 f.box(0,.969,-.358,serviceEnd.width,.017,.023,alloy,M.METAL)
 f.box(.14,.478,-.299,1.049,.779,.069,0x182621,M.METAL)
 for(const s of [-1,1]){
  f.box(s*(edge-.052),.478,-.002,.064,.829,.694,alloy,M.METAL)
  f.box(s*(edge-.028),.459,.34,.014,.808,.028,steel,M.CHROME)
  f.box(.143,.48+s*.382,.017,1.126,.067,.674,iron,M.METAL)
 }
 // The compressor is on the outside of the aisle. The dark slots
 // in its grille sit behind a brushed steel frame and digital control.
 f.box(-.548,.453,.011,.306,.863,.689,satin,M.METAL)
 f.box(-.392,.471,-.009,.032,.824,.729,coal,M.METAL)
 for(let d of [-1,1]){
  const p=f.sub(-.559,.36,0,.484+d*.19)
  p.front(0,0,.001,.261,.31,coal,M.MATTE)
  if(l===2){
   for(let k=-7;k<=7;k++){
    p.box(0,.021*k,.008,.266,.009,.019,steel,M.METAL)
    p.front(0,.021*k+.003,.018,.264,.0027,0xd2d7cb,M.CHROME)
   }
   for(let x of [-.117,-.069,.069,.117])p.box(x,0,.017,.005,.313,.006,alloy,M.METAL)
  }
 }
 f.front(-.555,.479,.365,.109,.05,0x333839,M.METAL)
 f.front(-.571,.479,.367,.042,.027,0x77a6cb,M.GLOW)
 for(let k=0;k<3;k++)f.disk(-.532+.012*k,.48,.37,.004,.004,alloy,M.METAL,7)
 const R=rng(11421)
 for(let j=0;j<2;j++){
  const bay=f.sub(-.11+j*.519,0)
  for(let h of [.14,.476,.62]){
   bay.box(0,h-.012,-.006,.532,.023,.551,wire,M.METAL)
   if(l===2){
    bay.front(0,h-.01,.27,.527,.007,ice,M.CHROME)
    for(let k=-11;k<=11;k++)bay.box(k*.022,h-.015,.281,.003,.024,.018,ice,M.METAL)
   }
  }
  if(l){
   for(let row=0;row<(l===2?3:1);row++)for(let i=-2;i<=2;i++){
    const p=bay.sub(.092*i+R.b(-.004,.004),.199-row*.136,R.b(-.548,.485))
    if(i!==1||!row||j)bottle(p.sub(0,0,0,.14),l,row===0||i<1)
    for(let y of [.476,.62]){
     if(y>.52&&i>0&&j)continue
     glasses(p.sub(0,0,0,y),l)
    }
   }
  }
  const rail=bay.sub(0,.332+j*.019)
  rail.front(0,.478,0,.489,.651,0x0c3206,78)
  for(let s of [-1,1]){
   rail.box(.257*s,.482,.005,.033,.738,.026,coal,M.METAL)
   rail.box(0,.482+s*.354,.008,.537,.034,.025,coal,M.METAL)
   rail.box(0,.482+s*.335,.013,.478,.006,.008,wire,M.METAL)
  }
  const x=(j?1:-1)*.245
  rail.box(x,.529,.04,.013,.261,.016,coal,M.METAL)
  for(let s of [-1,1])rail.box(x,.529+s*.124,.028,.015,.017,.032,iron,M.METAL)
 }
}

const tea=()=>pic('271 tea band',207,63,(g,w,h)=>{
 g.fillStyle='#222d30'
 g.fillRect(0,0,w,h)
 g.strokeStyle='#d2e4d6'
 g.strokeRect(4,4,w-8,h-8)
 textFit(g,'ICED TEA',w/2,h/2,w*.883,h*.657,'Narrow',605,'#f8f6e7',4)
})
function urn(p,l,i){
 const n=l===2?22:12
 lathe(p,[[.11,0],[.122,.004],[.122,.027],[.117,.035],[.115,.44],[.12,.446],[.12,.458],[.109,.46],[.013,.463]],satin,M.METAL,n)
 for(let y of [.019,.432,.446]){
  lathe(p,[[.121,y],[.123,y+.003],[.122,y+.006]],steel,M.CHROME,n)
 }
 p.pole(0,0,.461,.011,.031,iron,M.METAL,.028,11)
 p.box(0,.479,0,.074,.014,.029,coal,M.MATTE)
 for(let s of [-1,1]){
  p.box(.12*s,.398,0,.019,.039,.076,iron,M.METAL)
  p.box(.129*s,.415,0,.018,.011,.096,alloy,M.METAL)
 }
 const tap=p.sub(0,.116,0,.194)
 tap.pipe([0,0,-.014],[0,0,.056],.023,coal,M.METAL,.018,10)
 tap.pole(0,.054,-.048,.089,.014,iron,M.METAL,.019,10)
 tap.pole(0,.054,-.051,.013,.015,silver,M.CHROME,.015,8)
 tap.pipe([0,.014,.053],[0,.081,.071],.011,coal,M.METAL,.009,8)
 tap.box(0,.081,.069,.039,.036,.018,coal,M.MATTE)
 if(l===2){
  tap.front(0,.081,.079,.024,.007,silver,M.METAL)
  for(let k=0;k<3;k++)tap.pole(0,.054,-.041+k*.009,.003,.015,alloy,M.CHROME,.015,10)
  if(!i)return
  const [u,v,U,V]=tea()
  for(let k=0;k<12;k++){
   const corner=(t,y)=>p.p(.119*sin((t-.5)*1.706),y,.119*cos((t-.5)*1.706))
   const a=k/12,b=(k+1)/12
   p.b.quad(corner(a,.314),corner(b,.314),corner(b,.376),corner(a,.376),paper,M.SIGN,null,
    [u+(U-u)*a,v,u+(U-u)*b,V])
  }
 }
}


// Slender yellow sprays cross the dark bar from the entrance. Keep the
// stems grouped at the neck, then spread out into different planes.
function spray(p,l){
 const R=rng(52392)
 lathe(p,[[.052,.002],[.058,.014],[.057,.047],[.04,.231],[.039,.247],[.035,.25],[.033,.239]],
  0xe4dac2,M.GLAZE,l===2?19:10)
 p.pole(0,0,.234,.007,.031,bronze,M.MATTE,.031,12)
 if(!l)return
 function bud(t){
  if(l===1){
   t.ball(0,0,0,.016,0xffdd3d,M.FABRIC,.019,.012,5)
   return
  }
  const gold=R.pick([0xffce0b,0xffe819,0xffbb00,0xffd410])
  for(let j=0;j<4;j++){
   const f=t.sub(0,0,j*pi/2)
   const tip=f.p(.03,.018,0),knot=f.p(0,0,0)
   const a=f.p(.019,.01,.013),b=f.p(.019,.01,-.013),mid=f.p(.021,.005,0)
   const bright=j===2?0xffef71:0xffe434
   t.b.quad(knot,a,tip,mid,bright,M.FABRIC)
   t.b.quad(knot,mid,tip,b,gold,M.FABRIC)
   t.b.quad(knot,b,tip,a,gold,M.FABRIC)
  }
  t.ball(0,.004,0,.0055,0xc87815,M.MATTE,.006,.006,4)
 }
 for(let j=0;j<12;j++){
  const a=j*2.4,h=j%4===2?R.b(.743,1.017):R.b(.36,.726),w=R.b(.216,.437)*(1.481-h)
  const f=p.sub(.018*sin(a),0,a)
  let root=[0,.232,0]
  for(let k=1;k<=7;k++){
   const u=k/7,tip=[w*u**1.21+.017*sin(23*u),.238+h*u,.049*sin(2.7*a+4*u)]
   const r=.0038-.0024*u
   f.pipe(root,tip,r,0x695533,M.MATTE,.84*r,5,false)
   root=tip
   if(k<2||j%4===2&&k>5)continue
   const v=k%2?-1:1
   const t=f.sub(tip[0],tip[2],a+.34*k,tip[1])
   const len=R.b(.059,.145)
   t.pipe([0,0,0],[len*v,len*.79,0],.0017,0x807534,M.MATTE,.001,4)
   for(let i=0;i<6;i++){
    const m=(i+.41)/5.58
    bud(t.sub(m*len*v,.01*sin(3*i),i,m*len*.79))
   }
   if(k>3&&l===2)t.ball(-.007*v,.011,0,.007,0xffd136,M.GLAZE,.012,.007,4)
   if(k<6){
    const tip=t.p(-v*.068,.049,.037),mid=t.p(-v*.048,.041,.019)
    const a=t.p(-v*.034,.022,.025),b=t.p(-v*.031,.029,.007),base=t.p(0,0,0)
    t.b.quad(base,a,tip,mid,0x708d2d,M.MATTE)
    t.b.quad(base,mid,tip,b,0x869b41,M.MATTE)
    t.b.quad(base,b,tip,a,0x74912c,M.MATTE)
   }
  }
 }
}
function napkins(q){
 q.box(0,.039,0,.212,.076,.154,0x784727,M.PLANK)
 for(let k=0;k<9;k++){
  q.box(0,.011*k+.008,0,.229,.007,.169,k%2?0x976338:0xba8157,M.PLANK)
  q.box(.003*sin(k*17),.074+.007*k,0,.202,.006,.144,0x414043,M.FABRIC)
 }
 for(let d of [-1,1])for(let i=-4;i<=4;i++){
  q.box(i*.024,.046,d*.085,.004,.087,.003,0x714229,M.PLANK)
 }
}
export function cooler(f,l){
 cabinet(f,l)
 const top=f.sub(0,0,0,counterHeight)
 for(let j=0;j<2;j++){
  const p=top.sub(-.617+j*.218,.216)
  const n=l===2?17:8
  for(let k=0;k<8-j*2;k++){
   const t=p.sub(.003*cos(k*9),.004*sin(4*k),0,k*.019)
   lathe(t,[[.058,0],[.066,.005],[.086,.012],[.097,.018],[.096,.021],[.088,.02],[.062,.008],[.001,.008]],
    tint(0xf3f0e4,.841+.147*k/7),M.GLAZE,n)
  }
  urn(top.sub(.085+j*.308,.083,.085-j*.117),l,j)
 }
 napkins(top.sub(-.215,.019,.018))
 spray(top.sub(-.421,-.179,-.3),l)
}

// Clear hoppers, dark handles, a fluted cover over the drip tray and
// the compressor vents, seen mostly from the side at the first tables.
function dispenser(f,l){
 const n=l===2?20:10
 f.box(0,.032,.262,.613,.061,.466,iron,M.METAL)
 f.box(0,.233,.259,.634,.399,.494,coal,M.METAL)
 f.box(0,.488,.127,.618,.352,.215,coal,M.METAL)
 f.box(0,.427,.306,.639,.029,.609,0x414348,M.METAL)
 for(let s of [-1,1]){
  f.box(.304*s,.258,.264,.025,.327,.488,0x303537,M.METAL)
  f.box(.312*s,.597,.117,.017,.28,.191,iron,M.METAL)
  if(l===2)for(let i=0;i<19;i++){
   f.box(.318*s,.131+i*.011,.233,.003,.006,.251,0x15191b,M.MATTE)
  }
 }
 for(let i=-1;i<=1;i++){
  const g=f.sub(.209*i,0)
  const lid=0x28292f
  g.box(0,.046,.583,.197,.031,.191,iron,M.METAL)
  g.box(0,.069,.579,.191,.016,.184,wire,M.METAL)
  g.box(0,.264,.512,.19,.265,.015,0x35363c,M.METAL)
  g.front(0,.382,.522,.118,.018,0x989d9e,M.MATTE)
  if(l===2)for(let d=-7;d<=7;d++)g.front(d*.011,.263,.521,.004,.174,coal,M.MATTE)
  // The vertical flutes stop just below the fill line. A narrower
  // inner drum remains visible through the transparent polymer bowl.
  const shade=[0xd6cdb0,0x673325,0xe7d7a9][i+1]
  const h=.571+.029*i
  const shape=(a,r,y,c)=>[r*cos(a),y,.379+2.166*r*Math.sign(sin(a))*Math.abs(sin(a))**.615,c]
  lathe(g,[[.071,.432],[.087,.464],[.091,h],[.087,h+.003],[.001,h]],
   shade,M.GLAZE,n,shape)
  lathe(g,[[.074,.425],[.087,.432],[.096,.461],[.099,.503],[.098,.658],[.094,.669],[.085,.671]],
   glassWall(4.3),78,n,shape)
  lathe(g,[[.096,.655],[.102,.669],[.101,.688],[.086,.699],[.001,.699]],lid,M.METAL,n,shape)
  g.pipe([0,.504,.516],[0,.504,.609],.046,steel,M.CHROME,.042,12)
  g.pole(0,.6,.375,.097,.019,iron,M.METAL,.026,10)
  g.pole(0,.6,.359,.036,.013,silver,M.CHROME,.014,9)
  g.pipe([0,.48,.597],[0,.584,.69],.012,coal,M.METAL,.019,9)
  g.pipe([0,.581,.689],[0,.626,.701],.024,coal,M.METAL,.022,10)
  g.disk(0,.514,.651,.017,.017,iron,M.METAL,11)
  if(l<2)continue
  for(let k=-5;k<=5;k++)g.box(.015*k,.078,.578,.007,.004,.137,coal,M.MATTE)
  for(let k=-1;k<=1;k++){
   g.box(k*.024,.1,.517,.017,.009,.007,alloy,M.METAL)
   g.disk(k*.024,.102,.522,.003,.003,k?mint:0xef9365,M.GLOW,6)
  }
  for(let a of [-.078,.078]){
   g.pipe([a,.454,.503],[a,.653,.505],.0018,steel,M.CHROME,.0022,5)
   g.pipe([a,.443,.371],[a,.63,.371],.0016,silver,M.CHROME,.0016,4)
  }
 }
}
function till(p,l){
 p.box(0,.008,0,.192,.016,.159,iron,M.METAL)
 p.box(0,.078,0,.049,.15,.038,iron,M.METAL)
 p.box(0,.174,0,.259,.184,.025,coal,M.METAL)
 p.front(0,.176,.014,.239,.155,0x7c97a7,M.MATTE)
 if(l===2){
  p.front(0,.237,.015,.234,.021,0x303e4d,M.MATTE)
  for(let j=0;j<4;j++)for(let i=0;i<3;i++){
   p.front(-.083+.053*i,.21-.027*j,.015,.046,.022,i===1?ice:0xa8bbc0,M.MATTE)
  }
  p.front(.077,.159,.015,.058,.122,0xc5c2ad,M.MATTE)
  p.pipe([0,.14,-.012],[.038,.009,-.073],.0038,iron,M.METAL,.0038,6)
 }
 const printer=p.sub(-.21,0)
 printer.box(0,.067,0,.124,.134,.136,coal,M.METAL)
 printer.box(0,.104,.074,.09,.012,.022,iron,M.METAL)
 printer.box(0,.152,.004,.081,.048,.004,paper,M.FABRIC)
 if(l===2)for(let k=0;k<4;k++){
  printer.front(-.008,.145+k*.008,.007,.047,.0027,wire,M.MATTE)
 }
}
export function pantry(f,l){
 // The small console wraps the open side of the cabinet, just aft of
 // the last stool at the right-hand high table.
 const c=f.sub(2.892,-7.548)
 c.box(0,.46,0,1.14,.92,.406,0x30251d,M.MAPLE)
 c.box(0,.949,0,1.18,.059,.433,0x4a3a31,M.MAPLE)
 for(let i=-2;i<=2;i++){
  c.box(i*.22,.472,.213,.21,.801,.026,i%2?0x86593b:0x76503f,M.MAPLE)
 }
 till(c.sub(-.281,-.006,-.246,.9785),l)
 for(let j=0;j<2;j++){
  const p=c.sub(.263+.13*j,.12,.16*j,.9785)
  p.pole(0,0,0,.123,.052,j?0x364a40:0x94714f,M.GLAZE,.056,10)
  if(l===2)for(let i=-4;i<=4;i++){
   const r=p.sub(.009*i,0,-i*.63)
   r.box(0,.139,.009*cos(6*i),.035,.078,.005,i%2?paper:0xdaac64,M.MATTE)
  }
 }
 dispenser(f.sub(3.499,-8.283,pi/2,.8855),l)
}
