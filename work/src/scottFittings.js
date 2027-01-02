import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {diningSeat} from './benches.js'
import {pic,textFit} from './atlas.js'

const iron=0x242728,bronze=0x39332c
const steel=0xaaa99e,wood=0x885039,ivory=0xddd3bb

function lettering(g,w,h){
 const paint=(c,x,y,W,H)=>{g.fillStyle=c;g.fillRect(x,y,W,H)}
 g.save()
 g.scale(w/600,h/153)
 // Shallow routed border with parallel boards showing through the stain.
 const r=rng(641)
 paint('#25292a',0,0,600,153)
 for(let j=0;j<6;j++){
  paint(j%2?'#302f2e':'#342f2b',0,j*25.5,600,24)
  for(let i=0;i<14;i++)paint(r()<.5?'#443936':'#24292a',r()*592,j*25.5+r()*21,5+r()*119,.6)
 }
 const line='#2d8970'
 for(const y of [22,127])paint(line,21,y,558,4)
 for(const x of [21,575])paint(line,x,25,4,102)
 paint('#185747',211,5,269,40)
 textFit(g,'City of Palo Alto',346,24,234,30,'Serif',600,'#fff5df',2,true)
 // The initial S and P are taller than the other capitals.
 const ink='#f9f4e2'
 for(const [s,x,y,W,H] of [['S',60,76,53,80],['COTT',171,86,175,53],['P',292,82,65,65],['ARK',389,86,144,54]]){
  textFit(g,s,x+1,y+4,W,H,'Serif',600,'#102522',-3)
  textFit(g,s,x,y,W,H,'Serif',600,ink,-3)
 }
 g.beginPath();g.moveTo(418,97);g.quadraticCurveTo(449,139,486,133)
 g.quadraticCurveTo(448,153,412,109);g.fillStyle=ink;g.fill()
 g.restore()
}
// Draw the pine in relief. It rises above the upper edge of the timber.
export function pine(f,l){
 f.box(0,0,.003,.255,.536,.04,0x18403a,M.PLANK)
 for(const s of [1,-1]){
  const q=f.sub(0,0,s===1?0:pi)
  q.disk(0,.033,.039,.185,.358,0x154638,M.PLANK,20)
  q.ring(0,.033,.043,.171,.345,.013,0x36896a,M.METAL,24,0,TAU)
  q.front(0,0,.048,.023,.536,0xf0a739)
  if(!l)continue
  for(let j=0;j<15;j++){
   const h=.332-j*.036,R=.047+j*.0061,c=j<5?0xd26843:j<10?0xe59138:0xe1b644
   for(let side of [-1,1]){
    const a=q.p(0,h,.054),b=q.p(side*R,h-.074,.054),d=q.p(side*.026,h-.05,.054)
    q.b.tri(a,...(side===1?[d,b]:[b,d]),c,M.PLA)
   }
  }
 }
}
export function parkBoard(f,l){
 const timber=0x3a3430
 for(const s of [-1,1]){
  f.box(s*.942,.557,0,.171,1.117,.16,0x393935,M.PLANK)
  f.box(s*.942,.087,0,.204,.174,.191,0x403c39,M.METAL)
 }
 f.box(0,.916,0,2.59,.697,.181,timber,M.PLANK)
 if(!l)return
 const art=pic('scott-park-channing',600,153,lettering)
 f.front(0,.919,.092,2.536,.647,0xffffff,M.SIGN,art)
 pine(f.sub(.919,.1,0,.95),l)
 for(const h of [.69,1.16]){
  f.box(0,h,-.116,2.258,.079,.06,0x534332,M.PLANK)
  for(const s of [-1,1])f.pipe([s*.942,h,-.136],[s*.942,h,-.162],.018,0x868074,M.METAL)
 }
}
export function parkBench(f,l){
 // The looped arms and slats are one dark painted metal assembly.
 for(const side of [-1,1]){
  const x=.904*side
  for(const s of [-1,1]){
   f.pipe([x,.016,s*.256],[x,.429,s*.151],.026,iron,M.METAL)
   f.box(x,.011,s*.256,.111,.026,.088,iron,M.METAL)
  }
  f.pipe([x,.413,-.201],[x,.413,.208],.027,iron,M.METAL)
  f.pipe([x,.392,-.206],[x,.894,-.337],.026,iron,M.METAL)
  const n=l===2?10:5
  const arm=i=>[x,.434+.308*sin(pi*i/n),-.014+.286*cos(pi*i/n)]
  for(let j=0;j<n;j++)f.pipe(arm(j),arm(j+1),.021,iron,M.METAL,.021,l?7:4,false)
 }
 if(l){
  for(let i=-3;i<=3;i++)f.box(0,.449+.001*i*i,i*.064,1.884,.032,.054,iron,M.METAL)
  for(let j=0;j<7;j++)f.box(0,.494+.064*j,-.219-.017*j,1.882,.05,.038,iron,M.METAL)
  for(let x of [-.443,.443])f.pipe([x,.416,-.23],[x,.885,-.35],.016,bronze,M.METAL)
 }else{
  f.box(0,.45,0,1.844,.031,.45,iron,M.METAL)
  f.box(0,.692,-.269,1.844,.398,.033,iron,M.METAL)
 }
}
// Picnic seats are reached from the ends. Both the seat and its approach
// use the slight turn of the slab. Keep the bag to the aisle side.
export function tableSeats(g,f,site='Scott Park',approach=.84){
 g.rect(f,0,0,2.144,1.734)
 for(const side of [-1,1]){
  const seat=f.sub(0,.718*side,side===1?pi:0)
  for(const arm of [-1,1]){
   diningSeat(g,seat.sub(.633*arm,0),site,-arm,.449)
   const s=g.seatRows.at(-1)
   s.approach=approach
   s.packOffset=.708
  }
 }
}
export function table(f,l){
 const top=0x9c876f,c=0x434440
 for(let i=-1;i<=1;i++){
  f.box(0,.746,i*.256,2.142,.081,.246,tint(top,1+.039*i),M.PLANK)
 }
 for(const s of [-1,1]){
  f.box(0,.41,s*.718,2.127,.078,.281,0x91806c,M.PLANK)
  f.box(s*.659,.369,0,.128,.703,.127,c,M.METAL)
  f.box(s*.659,.019,0,.226,.038,.214,c,M.METAL)
  f.box(s*.659,.329,0,.102,.083,1.612,c,M.METAL)
  f.box(s*.659,.676,0,.119,.069,.751,c,M.METAL)
  if(l)for(const end of [-1,1]){
   f.beam([s*.659,.083,0],[s*.659,.329,end*.612],.067,.09,c,M.METAL)
   for(const z of [.124,.31,.699])f.pole(s*.659,z*end,z>.6?.442:.782,.009,.013,0x87867e,M.METAL,.012,6)
  }
 }
}

// Wooden lending box in the stones. Each little book gets a separate
// back and two foil rules. Keep the cover a single recessed glass sheet.
export function bookCase(f,l){
 const C=0xa65832
 f.box(0,.717,0,.111,1.433,.117,wood,M.PLANK)
 f.box(0,1.317,-.08,.55,.484,.19,0x633729,M.PLANK)
 for(let s of [-1,1]){
  f.box(s*.252,1.314,0,.046,.49,.401,C,M.PLANK)
  f.box(0,1.315+s*.217,0,.553,.052,.415,C,M.PLANK)
  f.beam([s*.36,1.52,0],[0,1.784,0],.048,.509,0x945031,M.PLANK)
  if(l){
   f.b.tri(...(s===1?[[0,1.78,.188],[-.323,1.534,.188],[.323,1.534,.188]]:
                               [[0,1.78,-.188],[.323,1.534,-.188],[-.323,1.534,-.188]])
      .map(p=>f.p(...p)),0x844127,M.PLANK)
   for(let i=0;i<4;i++){
    const u=s*i*.086,y=1.81-i*.063
    f.beam([u,y,0],[u+s*.133,y-.096,0],.023,.557,tint(wood,1+.062*i),M.PLANK)
   }
   f.box(s*.213,1.317,.189,.038,.392,.042,C,M.PLANK)
  }
 }
 if(!l)return
 f.box(-.218,1.394,.224,.036,.051,.028,steel,M.METAL)
 f.ball(.214,1.306,.226,.023,0xd6af68,M.METAL)
 const r=rng(2901)
 for(let i=-4;i<=4;i++){
  const x=i*.042,h=r.b(.197,.34)
  f.box(x,1.13+h*.5,.075,.039,h,.145,
   r.pick([0x4e8d78,0x803439,0xc3a649,0x386173,0x2c3e44,0xb79364]),M.FABRIC)
  for(const k of [.156,.791])f.front(x,1.13+h*k,.149,.031,.008,ivory)
 }
 f.front(0,1.32,.184,.387,.356,0xb1bbb1,M.GLASS)
}
export function fountain(f,l){
 const c=0x1d5647
 f.pole(0,0,.003,.051,.161,c,M.METAL)
 f.pole(0,0,.048,.632,.078,c,M.METAL)
 f.pipe([0,.636,0],[0,.773,.186],.077,c,M.METAL)
 f.pipe([0,.771,.158],[0,.771,.414],.074,c,M.METAL)
 f.pole(0,.403,.721,.119,.119,c,M.METAL,.207,14)
 f.pole(0,.403,.837,.043,.217,0x184e46,M.METAL,.217,14)
 f.pole(0,.403,.873,.016,.189,steel,M.METAL,.194,14)
 if(!l)return
 f.pole(0,.403,.884,.007,.044,bronze,M.METAL)
 f.pole(0,.247,.884,.076,.026,0xbabab5,M.METAL)
 f.ball(0,.953,.259,.04,0xb2b4ac,M.METAL,.024,.051)
 f.pipe([0,.802,.612],[0,.802,.636],.047,steel,M.METAL)
 for(let j=0;j<4;j++)f.pole(.104*sin(j*pi*.5),.104*cos(j*pi*.5),.05,.014,.011,steel,M.METAL,.009,6)
}
// Slatted municipal bins with a blue recycling partner, rolled rims and
// pierced ironwork. Their dark liners stay just inside the cage.
export function twinBins(f,l){
 for(const s of [-1,1]){
  const q=f.sub(s*.445,0),c=s>0?0x24669c:iron
  q.pole(0,0,.047,.798,.271,0x303336,M.PLA,.282,l?16:8)
  q.pole(0,0,.812,.079,.287,c,M.METAL,.318,l?18:9)
  q.pole(0,0,.888,.008,.243,0x191b1d,M.MATTE)
  if(!l)continue
  q.pole(0,0,.029,.052,.304,c,M.METAL,.304,16)
  q.pole(0,0,.719,.043,.308,c,M.METAL,.308,16)
  const n=l===2?22:12
  for(let i=0;i<n;i++){
   const p=q.sub(0,0,i*TAU/n)
   p.box(0,.469,.294,.038,.827,.023,c,M.METAL)
   if(i%2===0&&l===2)p.ring(0,.804,.305,.048,.043,.008,c,M.METAL,9,0,TAU)
  }
  if(s<0){
   q.ball(0,.896,.012,.194,0xb1af9e,M.METAL,.132,.193,12)
   q.box(0,.893,.156,.254,.05,.089,iron,M.METAL)
  }else{
   q.pole(0,0,.888,.03,.255,c,M.METAL,.233,16)
   q.pole(0,0,.913,.009,.117,0x152433,M.MATTE)
  }
 }
}
