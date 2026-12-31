// The lift sits between the curved apron and the stage. Three manuals,
// two rows of tabs and the fan of pedals are separate pieces so the
// cabinet still reads as a horseshoe from the aisles and the side stairs.
import {M,pi,TAU,sin,cos,min,max,abs,rng} from './palette.js'
import {sign} from './atlas.js'
import {house} from './uniTheatreWalkHousePlan.js'
import {oak,honey,walnut,ebony,gild,cream} from './uniTheatreWalkDecor.js'

const wood=M.PLANK,metal=M.METAL,sides=[-1,1],black=0x15121a
const piano=0x19171b,ivory=0xfff5d7,rail=0x332d2f,steel=0x93948f
const cherry=0x8c4223,beech=0xbf6b31,sole=0x21191e
const {stage,apron}=house
const platform=.803,run=2.186,deck=apron+1.43

function manual(f,j){
 const q=f.sub(0,.29-j*.109,0,.831+.067*j)
 q.box(0,-.036,0,.916,.062,.197,piano,metal,31)
 q.box(0,-.048,.11,.923,.018,.018,ebony,wood,29)
 const pitch=.0231
 // Five octaves with one additional natural at the right end.
 for(let i=0;i<36;i++){
  const x=(i-17.5)*pitch
  q.flat(x,.019,.03,pitch-.0011,.177,ivory,M.MATTE)
  q.front(x,.008,.119,pitch-.0011,.022,cream,M.MATTE)
  if(i%7===2||i%7===6||i===35)continue
  const X=x+pitch*.5
  q.box(X,.026,.004,.013,.018,.109,piano,metal,29)
 }
 for(let i=-7;i<=7;i++)q.disk(i*.048,-.026,.113,.008,.008,ivory,metal,6)
}

function cheek(q,s){
 const p=q.sub(.739*s,0)
 p.box(0,.896,.013,.424,.377,.931,cherry,wood,31)
 p.box(0,.708,.042,.469,.052,.925,beech,wood,31)
 p.box(0,.734,.486,.442,.018,.018,honey,metal,29)
 p.front(0,.915,.484,.333,.336,walnut,wood)
 p.front(0,.916,.488,.305,.306,0x984927,wood)
 const side=p.sub(.215*s,.015,-s*pi/2)
 side.front(0,.888,.001,.763,.303,walnut,wood)
 side.front(0,.888,.006,.699,.262,0x8f442a,wood)
 const r=q.sub(s*.884,-.162,-s*pi/2)
 r.box(0,.396,0,.659,.734,.103,walnut,wood,31)
 r.front(0,.397,.055,.525,.602,ebony,wood)
 r.front(0,.397,.061,.448,.53,cherry,wood)
 r.box(0,.048,0,.793,.096,.146,0x51281a,wood,31)
 for(let y of [.769,1.062])for(let x of [-.137,.137])p.disk(x,y,.49,.006,.006,gild,metal,6)
 p.box(-s*.196,.86,.295,.091,.197,.111,piano,metal,31)
}

function stops(q){
 const R=.574,z=.416
 const top=d=>1.268-.293*d
 const N=36
 const p=(a,r,t=0)=>{
  const d=z-r*cos(a)
  return q.p(r*sin(a),top(d)+t,d)
 }
 // Each strip extends from the curved inner lip to the square outside.
 const outside=a=>min(.959/max(.001,abs(sin(a))),.913/max(.001,cos(a)))
 for(let j=0;j<N;j++){
  const a=pi*(j/N-.5),b=a+pi/N
  const u=outside(a),v=outside(b)
  const C=j%2?0xa55429:0xa8532b
  q.b.quad(p(a,R),p(b,R),p(b,v),p(a,u),C,wood)
  q.b.quad(p(a,u),p(b,v),p(b,v,-.254),p(a,u,-.254),cherry,wood)
  q.b.quad(p(a,R,-.28),p(b,R,-.28),p(b,R),p(a,R),walnut,wood)
  for(let [r,t,h,c]of [[R-.011,-.061,.038,piano],[R-.016,-.141,.014,honey],
   [R-.016,-.169,.017,piano],[R-.016,-.245,.021,cherry],[R-.008,-.027,.026,gild]]){
   q.b.quad(p(a,r,t),p(b,r,t),p(b,r,t+h),p(a,r,t+h),c,metal)
  }
 }
 for(let j=0;j<2;j++){
  const n=j?58:64
  for(let i=0;i<n;i++){
   const a=pi*((i+.5)/n-.5),t=j?-.211:-.103
   if(i===n/2||i===n/2-1)continue
   const x=(R-.028)*sin(a),d=z-(R-.028)*cos(a)
   const b=q.sub(x,d,a,top(d)+t)
   const c=(i+5*j)%19<5?0xab2b23:(i+2*j)%27<3?gild:(i+j)%13===7?0x332329:ivory
   const dx=(R-.031)*pi/n*.425
   b.b.quad(b.p(-dx,-.0277,.008),b.p(dx,-.0277,.008),b.p(dx,.027,-.009),b.p(-dx,.027,-.009),c,M.MATTE)
   b.flat(0,.026,-.023,dx*2,.031,c,M.MATTE)
   b.front(0,.004,.002,.014,.003,0x513323,M.MATTE)
  }
 }
 q.box(.74,1.187,.299,.171,.006,.089,0xb79367,metal,17)
 q.box(-.74,1.187,.299,.171,.006,.089,0xb79367,metal,17)
 for(let s of sides)q.box(s*.762,1.124,.434,.384,.037,.049,honey,metal,29)
 q.box(0,1.143,-.104,.218,.056,.042,ebony,metal)
 sign(q,0,1.147,-.079,.187,.031,'WURLITZER',cream,'Serif',650,3)
}
function pedals(q){
 q.box(0,.089,.165,1.351,.121,.918,cherry,wood,31)
 q.box(0,.148,.157,1.286,.026,.846,black,M.MATTE,17)
 for(let i=-9;i<=9;i++){
  const k=abs(i/9),h=.043*k*k
  const p=q.sub(.059*i,.151,-.012*i,h)
  p.box(0,.174,0,.052,.041,.836,0xd8a369,wood,29)
  if((i+9)%7===2||(i+9)%7===6||i===9)continue
  p.box(.029,.216,-.231,.025,.054,.313,piano,wood,29)
 }
 // A pair of silver toe stud rails over the expression pedals.
 for(let s of sides)for(let i=0;i<6;i++){
  const x=s*(.148+i*.084)
  for(let j=0;j<2;j++){
   const y=.285+.065*j
   q.pipe([x,y,-.309],[x,y+.016,-.243],.013,steel,metal,.019,5,false)
   q.disk(x,y+.016,-.239,.023,.022,0xbaada1,M.CHROME,6)
  }
 }
 for(let i=-1;i<=1;i++)q.beam([i*.107,.204,-.107],[i*.107,.409,-.287],.024,.095,black,M.MATTE)
}

function bench(q){
 q.box(0,.586,0,1.124,.081,.36,cherry,wood,31)
 q.box(0,.506,0,1.038,.111,.305,walnut,wood,31)
 q.box(0,.144,.039,1.199,.057,.056,ebony,wood,15)
 for(let s of sides){
  q.box(.587*s,.046,0,.071,.093,.413,walnut,wood,31)
  for(let t of sides){
   const a=[s*.476,.518,t*.112],b=[s*.497,.359,t*.122],c=[s*.579,.238,t*.142],d=[s*.593,.067,t*.143]
   q.beam(a,b,.076,.074,cherry,wood)
   q.beam(b,c,.069,.068,cherry,wood)
   q.beam(c,d,.064,.067,walnut,wood)
  }
 }
}

function musicStand(q){
 const p=q.sub(0,-.324,0,1.313)
 p.box(0,.051,.006,.851,.033,.193,cherry,wood)
 p.box(0,.364,-.073,.892,.034,.048,walnut,wood)
 p.box(0,.195,-.041,.842,.027,.024,cherry,wood)
 for(let i of [-3,-1,1,3])p.beam([.137*i,0,0],[.137*i,.368,-.074],.027,.027,cherry,wood)
 // The rack is clear, with one reading lamp over each side.
 for(let s of sides){
  const a=p.sub(s*.208,-.058)
  a.pipe([0,.332,-.02],[0,.452,-.029],.012,steel,metal,.011,6,false)
  a.pipe([0,.452,-.029],[0,.479,.098],.011,steel,metal,.011,6,false)
  a.pipe([-.114,.47,.097],[.114,.47,.097],.047,piano,metal,.047,9)
  a.box(0,.437,.101,.198,.022,.064,0xffe4ad,M.GLOW,33)
 }
}
function consoleCabinet(q){
 q.box(0,.51,-.422,1.763,.776,.133,cherry,wood,31)
 q.box(0,.805,-.126,1.38,.184,.467,walnut,wood,31)
 q.box(0,.746,.162,1.869,.062,.469,cherry,wood)
 q.box(0,1.221,-.331,1.881,.266,.311,cherry,wood)
 for(let s of sides)cheek(q,s)
 for(let j=0;j<3;j++)manual(q,j)
 stops(q)
 pedals(q)
 bench(q.sub(0,.759))
 musicStand(q)
}

function bouquet(f){
 const R=rng(1120)
 f.pole(0,0,0,.151,.094,walnut,wood,.156,9)
 for(let i=0;i<36;i++){
  const a=TAU*.381966*i,u=(i+.5)/36
  const q=f.sub(0,0,a)
  const d=.317*(1-u),y=.139+.392*u+R.b(-.031,.031)
  const p=(x,t)=>q.p(x,.112+t*(y-.112)+.077*sin(t*pi),d*t)
  const C=R.pick([0x43532a,0x647343,0x687332])
  q.b.tri(p(0,0),p(.061,.742),p(0,1.208),C,M.MATTE)
  q.b.tri(p(0,0),p(0,1.208),p(-.061,.742),C,M.MATTE)
  const c=i%7===1?0xf4ce55:i%5===0?0xc04943:0xffecd8
  const r=R.b(.019,.044)
  const v=q.sub(0,d,.5*sin(i),y)
  for(let t=0;t<5;t++){
   const b=TAU*t/5,B=TAU*(t+1)/5
   v.b.tri(v.p(0,0,-r*.724),v.p(r*cos(b),r*sin(b),0),v.p(r*cos(B),r*sin(B),.004),c,M.MATTE)
  }
  v.disk(0,0,0,r*.321,r*.321,honey,M.MATTE,4)
 }
}

export function orchestraPit(f){
 const n=22
 const q=f.sub(0,-apron)
 const p=(x,y,v=0)=>q.p(5.946*x,y,-.47*x*x-v)
 for(let i=0;i<n;i++){
  const x=i*2/n-1,X=x+2/n
  q.b.quad(p(x,0),p(X,0),p(X,.773),p(x,.773),0xd6b593,M.STUCCO)
  q.b.quad(p(x,.775),p(X,.775),p(X,.775,.185),p(x,.775,.185),0xb58155,M.STONE)
  for(let [y,h,d,c]of [[.036,.089,.012,oak],[.693,.013,.014,walnut],[.737,.048,.024,gild]])
   q.b.quad(p(x,y,-d),p(X,y,-d),p(X,y+h,-d),p(x,y+h,-d),c,metal)
 }
 f.box(0,.093,-31.498,12.633,.203,2.269,black,M.MATTE,17)
 f.box(0,stage*.5,-33.136,14.817,stage,1.724,black,M.MATTE,17)
 f.box(0,stage-.041,-32.268,12.867,.087,.187,piano,metal,29)
 for(let s of sides){
  const steps=f.sub(6.367*s,-apron)
  steps.box(s*.916,.434,-1.263,1.092,.878,2.52,black,M.MATTE)
  for(let i=0;i<6;i++){
   const h=stage*(i+1)/6
   steps.box(0,h/2,.075-.184-i*.366,1.134,h,.369,sole,M.STONE,29)
   steps.box(0,h-.019,.073-i*.366,1.166,.035,.045,black,metal,29)
   steps.flat(0,h+.003,.033-i*.366,1.072,.029,rail,metal)
  }
  const x=s*.591
  for(let i of [0,3,6])steps.pole(x,-.349*i,.149*i,.827,.024,rail,metal,.021,6,false)
  steps.pipe([x,.82,.036],[x,1.731,-2.14],.031,rail,metal,.031,7)
  steps.pipe([x,1.731,-2.14],[x,1.731,-2.817],.031,rail,metal,.031,7)
  f.box(5.403*s,.471,-32.074,.767,.873,.672,black,M.MATTE,31)
  bouquet(f.sub(s*5.466,-32.067,0,stage))
 }
 const r=f.sub(0,-deck,0,platform)
 r.box(0,-.263,.057,2.764,.512,run+.307,walnut,wood,31)
 r.box(0,-.043,.069,2.811,.086,run+.314,0xd79255,wood,31)
 for(let s of sides){
  const a=r.sub(s*1.378,0)
  for(let i=0;i<=10;i++)a.pole(0,1.196-i*.231,.005,.766,i%10?.014:.023,rail,metal,i%10?.014:.023,5,false)
  a.pipe([0,.768,1.208],[0,.768,-1.124],.024,rail,metal,.024,6)
 }
 consoleCabinet(r.sub(0,-.163))
}
