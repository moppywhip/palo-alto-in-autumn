// The four angled runs between the deli and produce sections, with
// short displays near the registers. A shelf is filled with groups
// of labelled goods, with separate cans and jars at the aisle ends.
import {M,pi,tint,rng} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {black,white,bronze,steel,nickel} from './calOxfordTerracePlan.js'

const names=[
 ['Basmati','Bulgur','Couscous','Lentils','Jasmine','Chickpeas','Fava beans','Freekeh'],
 ['Tahini','Olive oil','Ghee','Molasses','Olives','Tomato','Vinegar','Pickles'],
 ['Cumin','Cardamom','Sumac','Oregano','Cinnamon','Saffron','Turmeric','Mint'],
 ['Tea','Coffee','Cocoa','Nectar','Chamomile','Earl Grey','Chai','Jasmine tea'],
 ['Dates','Pistachios','Apricots','Figs','Walnuts','Almonds','Cashews','Raisins'],
 ['Baklava','Cookies','Rusks','Halva','Honey','Wafers','Sesame','Chocolate'],
 ['Yogurt','Kefir','Milk','Labneh','Feta','Cream','Butter','Ayran']]
const color=['#8e3835','#c09039','#2e6a52','#908849','#2c4b74','#6c3250','#c46735','#578594']
const numbers=['1','2','3','4']
const aisle=['Rice & grains','Oils & olives','Herbs & spices','Teas & coffee']
const silver=0xb6ad98,ink=0x262520,brace=0x504733
function packets(kind,i){
 const j=i%8
 return pic('Oxford pantry '+kind+'/'+j,279,80,(c,w,h)=>{
  const R=rng(500+kind*203+j*13),n=kind===1||kind===2?7:5
  c.fillStyle='#3c3225';c.fillRect(0,0,w,h)
  for(let a=0;a<n;a++){
   const x=a*w/n,v=(a<3?j:(j+2)%8),d=w/n-2
   const label=names[kind][v],base=color[(v+kind)%8]
   const H=h-(kind===1||kind===2?11:0)-R.b(0,4)
   c.save();c.translate(x+1,h-H)
   if(kind===1||kind===2){
    c.fillStyle='#bba367';c.fillRect(2,-5,d-4,6)
    c.fillStyle='#604721';c.fillRect(1,0,d-2,H)
   }else{
    c.fillStyle='#ece0bf';c.fillRect(0,0,d,H)
    c.fillStyle=base;c.fillRect(0,0,d,5)
    c.fillStyle='#ecd29a';c.fillRect(4,H*.499,d-8,H*.328)
   }
   c.fillStyle=base;c.fillRect(0,H*.123,d,H*.365)
   c.fillStyle='#f1c171';c.fillRect(0,H*.474,d,1)
   textFit(c,label,d*.5,H*.31,d*.901,12,'Serif',672,'#fff3ce')
   c.fillStyle=kind===1?'#403623':'#bb6a35'
   for(let k=0;k<7;k++){
    c.beginPath();c.ellipse(d*R.b(.31,.693),H*R.b(.571,.765),3,5,R.b(-2,2),0,pi*2);c.fill()
   }
   c.fillStyle=base;c.fillRect(0,H-7,d,7)
   c.restore()
  }
 })
}
function side(q,l,len,kind,seed,n=5,d=.461){
 const count=Math.max(1,Math.round(len/1.134)),width=len/count
 const R=rng(seed),h=.364
 for(let j=0;j<n;j++){
  const y=.239+j*h
  q.box(0,y-.017,d*.519,len-.008,.039,d,0xddd3b9,M.METAL,29)
  q.front(0,y-.012,d*1.02,len-.021,.041,0x594732)
  for(let i=0;i<count;i++){
   const x=(i+.5-count/2)*width,r=q.sub(x,0)
   const H=R.b(.232,.314),z=d-R.b(.011,.063),k=(i*3+j*5+seed)%8
   const c=parseInt(color[k].slice(1),16)
   r.box(0,y+H/2,z*.56,width-.034,H,z*.88,c,M.MATTE,l>1?28:29)
   if(l<2)continue
   r.front(0,y+H*.503,z+.002,width-.028,H+.002,0xffffff,M.SIGN,packets(kind,k))
   r.front(.059,y-.013,d*1.027,.151,.052,0xf3da88)
   if(j===2||j===3)sign(r,.059,y-.012,d*1.039,.145,.04,names[kind][k],ink,'Sans',613)
   if(kind!==1&&kind!==2&&kind!==6)continue
   if(i&&i+1<count&&j!==2)continue
   for(let a=0;a<4;a++){
    const x=(a-1.5)*width*.201
    r.pole(x,z+.014,y,H*.68,.074,c,M.VINYL,.068,6,false)
    r.pole(x,z+.014,y+H*.68,.021,.075,k%2?nickel:0xb78639,M.METAL,.075,6,'end')
    r.front(x,y+.098,z+.089,.092,.064,0xf0d99a)
   }
  }
 }
}
function run(q,l,g,len,k,short=false){
 const rows=short?3:5,h=rows*.364+.166,d=.936
 if(g){g.rect(q,0,0,len+.751,d,.036);return}
 q.box(0,.105,0,len+.783,.207,d+.036,black,M.METAL,15)
 q.box(0,h*.521,0,len-.035,h*.943,.054,brace,M.METAL,15)
 if(!l){q.box(0,h*.511,0,len+.669,h*.859,d-.063,k%2?0xb1a272:0x985743,M.MATTE,31);return}
 for(let s of [-1,1]){
  const p=q.sub(0,0,s>0?0:pi)
  side(p,l,len,k,k*2337+(s===1?47:1),rows)
  const r=q.sub(len*.5*s,0,-s*pi/2)
  r.box(0,h/2,-.062,d-.014,h,.056,bronze,M.METAL)
  side(r,l,d,(k+2)%6,465+k*75,rows,.351)
 }
 if(short)return
 const a=q.sub(-len*.5+.428,0,pi/2)
 a.box(0,2.647,0,1.361,.582,.062,0x426339,M.METAL)
 a.box(-.472,2.647,.047,.383,.519,.057,0xe2c574,M.MATTE)
 sign(a,-.47,2.65,.082,.223,.354,numbers[k],0x254638,'Serif',679)
 sign(a,.188,2.654,.042,.888,.193,aisle[k],white,'Sans',680)
 for(let s of [-1,1])a.box(.471*s,3.397,0,.013,.941,.013,steel,M.METAL,15)
}
export function dryGoods(q,l,g){
 for(let [i,x]of [-8.392,-5.814,-3.236,-.658].entries())run(q.sub(x,-12.634,-1.671),l,g,9.842,i)
 for(let [i,x]of [-8.416,-5.751,-3.086].entries())run(q.sub(x,-5.767,.012),l,g,1.565,4+i%2,true)
 const r=q.sub(-14.596,-15.938,-pi/2)
 if(g){g.rect(r,0,.374,6.863,.772,.033);return}
 r.box(0,1.279,.175,6.841,2.529,.341,black,M.METAL,31)
 r.box(0,.132,.401,6.872,.241,.817,ink,M.METAL,15)
 r.box(0,2.282,.429,6.933,.427,.733,white,M.METAL)
 if(!l)return
 side(r.sub(0,.284),l,6.841,6,73,5)
 sign(r,0,2.303,.801,2.68,.252,'DAIRY',0x38638a,'Sans',731,11)
 for(let i=0;i<7;i++){
  const x=(i-3)*.971
  r.box(x-.485,1.14,.775,.034,1.872,.053,steel,M.METAL)
  r.front(x,1.151,.778,.925,1.837,0x4aff00,78)
  r.box(x-.359,1.083,.807,.042,.426,.048,nickel,M.METAL)
 }
}
