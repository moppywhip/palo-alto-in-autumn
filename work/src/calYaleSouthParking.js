// Cambridge sees three adjacent entrances with very different
// characters. Pale wood screens separate the 2305 drive from the
// dentists' visitor aisle. The next lot has the long shaded approach.
import {M,pi,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {span} from './willowApproachCraft.js'
import {bollard} from './calAshPlan.js'
import {fence,cart,vehicles} from './calYaleEastBlockDetail.js'
import {hedge,lip} from './calYaleLots.js'
import {tuft} from './garden.js'

const mint=0xbaced0,wood=0x756255,white=0xece8db,grey=0x979794,slate=0x383d41
const notice=0x8b3830
export const yaleCars=vehicles(
 [-314.063,-58.329,-pi/2+.009,2,5],
 [-314.106,-52.593,-pi/2-.003,8,1],
 [-314.039,-29.116,-pi/2+.016,0,6],
 [-313.991,-23.23,-pi/2-.013,10,11],
 [-314.044,-17.867,-pi/2+.016,1,1]
)
function boards(f,l,g,x,z,X,Z,h,c){
 const q=span(f,x,z,X,Z),w=q.len
 if(g)return g.rect(q,0,0,w,.088,.033)
 const N=Math.max(1,Math.round(w/2.064))
 q.box(0,h+.161,0,w+.037,.087,.132,tint(c,.818),M.PLANK,31)
 for(let i=0;i<=N;i++){
  const t=(w-.079)*(i/N-.5)
  q.box(t,.147+h*.5,-.044,.094,h+.028,.091,wood,M.PLANK,31)
 }
 const n=l<2?1:Math.round(w/.172)
 for(let i=0;i<n;i++){
  const t=w*((i+.5)/n-.5),k=(i*11)%7
  q.box(t,.154+h*.5,.028,w/n-(n===1?0:.008),h-.021,.049,tint(c,.943+k*.015),M.PLANK,15)
 }
 for(let y of [.379,h-.124])q.box(0,y,-.032,w,.085,.061,wood,M.PLANK,15)
}
function restrictions(q,l,type,y){
 const w=type===1?1.091:.619,h=type===1?1.226:.832
 if(type===1)for(let s of [-1,1])q.box(s*.416,(y+.143)*.5,0,.071,y-.119,.083,grey,M.METAL)
 else q.pole(0,0,.13,y-.083,.031,grey,M.METAL,.031,l?7:5)
 q.box(0,y,.052,w,h,.035,white,M.METAL)
 if(!l)return
 const uv=pic('Cambridge lot '+type,208,242,(c,W,H)=>{
  c.fillStyle='#e9e8e0';c.fillRect(0,0,W,H)
  c.strokeStyle='#696866';c.lineWidth=2;c.strokeRect(4,4,200,234)
  const text=(label,v,d,col='#343940')=>textFit(c,label,W/2,v,W-24,d,'Narrow',617,col,2)
  if(type===1){
   text('2345 YALE',28,29,'#81322d')
   text('PRIVATE PARKING',61,23)
   text('PATIENTS AND VISITORS',90,17)
  }else{
   text('PRIVATE PROPERTY',23,21,'#652d28')
   text('PARKING',52,28)
   text('BY PERMIT ONLY',80,19)
  }
  for(let i=0;i<6;i++){
   c.fillStyle=i%2?'#827a71':'#99948d'
   c.fillRect(21+i%3*6,112+8*i,W-42-i%3*12,3.8)
  }
  c.fillStyle='#2e404f';c.fillRect(9,166,W-18,29)
  text('NO PUBLIC PARKING',180,16,'#fff')
  text('TOW AWAY',216,20,'#782d27')
 })
 q.front(0,y,.071,w-.008,h-.011,0xffffff,M.SIGN,uv)
 for(let s of [-1,1])q.disk(0,y+s*(h*.5-.049),.075,.009,.009,grey,M.METAL,7)
}
function smallPier(f,l,g,x,z,a,type,y){
 const q=f.sub(x,z,a)
 if(g){
  if(type===1)g.rect(q,0,0,.993,.107,.026)
  else bollard(g,q,0,0,.043)
 }else restrictions(q,l,type,y)
}
export function residential(f,l,g){
 boards(f,l,g,-287.741,-90.362,-287.781,-67.683,1.827,mint)
 boards(f,l,g,-287.824,-67.684,-292.199,-67.681,1.812,0x91846c)
 fence(f,l,g,-292.951,-67.692,-306.717,-67.723,1.756,0x836950,.15,.015)
 cart(f,l,g,-292.245,-81.231,0x436b8e,pi*.713,.151)
 cart(f,l,g,-292.233,-82.095,0x296a9c,pi*.697,.151)
 cart(f,l,g,-292.236,-82.942,0x4c5546,pi*.628,.151)
 if(g)return g.rect(f,-293.271,-77.728,.302,4.338,.034)
 const q=f.sub(-293.189,-77.728,-pi/2)
 q.box(0,1.431,-.102,4.341,2.564,.207,0xd0bb97,M.STUCCO,15)
 q.box(0,2.749,.024,4.451,.125,.423,0xe0d4b5,M.PLANK)
 q.box(0,1.341,.023,3.941,2.325,.064,0xd2c4ac,M.PLANK,31)
 for(const s of [-1,1])q.box(s*2.014,1.326,.057,.105,2.394,.141,white,M.PLANK)
 q.box(0,2.584,.067,4.154,.167,.15,white,M.PLANK)
 if(!l)return
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.944
  q.front(x,2.082,.061,.813,.313,0x475258,M.WINDOW)
  for(let y of [.504,1.069,1.628]){
   q.front(x,y,.06,.831,.402,0xaf9d82,M.PLANK)
   q.front(x,y,.063,.778,.36,0xdbcbb4,M.PLANK)
  }
 }
}
export function privateAisles(f,l,g){
 if(g)yaleCars.block(g)
 smallPier(f,l,g,-285.785,-90.907,pi-.064,1,1.268)
 smallPier(f,l,g,-277.779,-91.206,pi+.027,2,1.69)
 smallPier(f,l,g,-267.484,-90.384,pi+.13,3,1.644)
 hedge(f,g,l,-277.544,-90.553,-274.663,-90.572,.864,.821)
 hedge(f,g,l,-271.386,-90.726,-267.752,-90.721,1.045,1.107)
 boards(f,l,g,-271.796,-87.842,-271.756,-75.555,1.722,0xa4b9a1)
 lip(f,g,l,-277.828,-91.351,-277.828,-84.191)
 // The blue curbside box and dark collection bin are on the lot side
 // of the broad walk and leave the full width of the entry open.
 cart(f,l,g,-273.221,-90.346,0x1967a0,pi-.176,.178)
 cart(f,l,g,-272.437,-90.392,0xb0ae99,pi+.187,.178)
 if(g)return
 if(l){
  const R=rng(626)
  for(let x of [-277.282,-276.389,-275.836,-271.316,-269.943,-268.94])
   for(let i=0;i<4;i++)tuft(f,x+R.b(-.23,.27),.19,-91.188+R.b(-.109,.117),.467,R.b(.461,.736),0x7f8b43,R)
 }
}
export function northPanda(f,l,g){
 // Paired safety posts protect the projecting meter at the northeast end.
 for(let x of [-239.931,-238.933]){
  const q=f.sub(x,-89.673)
  if(g){bollard(g,q,0,0,.089);continue}
  q.pole(0,0,.142,1.074,.076,0xecc137,M.METAL,.075,l?9:6)
  q.ball(0,1.219,0,.075,0xe7b936,M.METAL,.034,.075,7)
  if(l)q.pole(0,0,1.049,.081,.078,0xeee3be,M.METAL,.078,8,false)
 }
 if(g)return
 const panel=f.sub(-238.669,-89.328,pi)
 panel.box(0,1.46,-.108,1.077,2.502,.378,grey,M.METAL,31)
 panel.box(0,1.427,.098,.953,2.278,.031,0xb2aa97,M.METAL)
 if(l){
  panel.box(.348,1.486,.129,.034,.19,.04,slate,M.METAL)
  for(let j=0;j<6;j++)panel.front(0,2.157-j*.052,.122,.723,.018,0x585853,M.METAL)
  panel.front(0,1.137,.123,.293,.143,notice,M.MATTE)
  sign(panel,0,1.132,.128,.238,.088,'NOTICE',white,'Narrow',655)
 }
}
