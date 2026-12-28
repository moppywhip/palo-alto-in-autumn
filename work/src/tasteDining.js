// The old hardware store has a gabled dining room. Daylight comes from
// the glass in the doors behind the terrace. A chain of blown glass
// pendants runs down the ridge, with pools of yellow at the side tables.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {vessel} from './ceramic.js'
import {at423,half,taste,terrace,counter,shadeLine,rowD} from './university423Plan.js'
import {tasteKitchen} from './tasteKitchen.js'

const cream=0xf4dfb9,paint=0x625043,lime=0x766754,charcoal=0x39302d
const bronze=0x56352b,black=0x282320,dark=0x45261d,brass=0xa98249
const wall=M.STUCCO,metal=M.METAL,wood=M.PLANK,stone=M.TRAVERTINE
const spring=3.147,peak=4.317
const depth=counter-terrace

function shell(f,l){
 const end=-taste.depth,F=f.p.bind(f)
 f.flat(0,-.005,(end-terrace)/2,half*2,taste.depth-terrace,0x382f2a,wood)
 for(let s of [-1,1]){
  // A continuous wall from the outer glass to the stainless hood.
  const side=f.sub(s*half,(end-terrace)*.5,s*pi/2)
  side.front(0,1.581,0,taste.depth-terrace+.004,3.203,paint,wall)
  f.b.quad(F(0,peak,-terrace),F(s*half,spring,-terrace),
   F(s*half,spring,-counter),F(0,peak,-counter),lime,wall,[.309*s,-.951,0])
  let q=f.sub(s*half,-(terrace+counter)*.5,s*pi/2)
  q.box(0,3.053,.046,depth,.213,.114,cream,M.MATTE)
  q.box(0,.119,.017,depth,.232,.051,dark,wood)
  q.box(0,.635,.007,depth,1.006,.031,bronze,wood)
  q.box(0,1.156,.023,depth,.084,.051,dark,wood)
  if(l)for(let d of [4.817,7.743,10.131,12.726,15.314]){
   const p=f.sub(half*s,-d,s*pi/2)
   p.box(0,1.513,.038,.268,3.033,.087,charcoal,wood)
   p.box(0,2.911,.054,.335,.248,.099,dark,wood)
   if(l===2)p.box(0,2.843,.06,.351,.057,.126,bronze,wood)
  }
 }
 // Triangular end returns. The counter extends beneath a flat soffit
 // and the entrance has a dark panel above the transom on its inside.
 for(let q of [f.sub(0,-terrace,pi),f.sub(0,-counter)]){
  q.b.tri(q.p(-half,spring,0),q.p(half,spring,0),q.p(0,peak,0),paint,wall)
 }
 const back=f.sub(0,-counter)
 back.front(0,3.052,0,half*2,.196,paint,wall)
 back.box(0,3.014,.014,half*2,.133,.114,charcoal,wood)
 back.box(0,3.592,.016,1.193,.654,.041,charcoal,metal)
 back.front(0,3.594,.039,1.128,.595,0x141311,M.MATTE)
 for(let s of [-1,1]){
  back.disk(s*2.219,3.279,.026,.132,.132,cream,M.MATTE)
  back.disk(s*2.219,3.279,.03,.107,.107,0xd5cfbb,M.MATTE)
 }
 f.box(0,3.025,-(counter+taste.depth)*.5,half*2,.161,taste.depth-counter,0x78614b,wall,32)
 f.front(0,1.504,end,half*2,3.036,0x57392d,wall)
 if(!l)return
 for(let i=-3;i<=3;i++)back.box(i*.148,3.594,.049,.026,.599,.016,lime,metal,13)
 let roof=f.sub(0,-(terrace+counter)*.5)
 roof.box(0,4.242,0,.24,.148,depth,cream,wood)
 for(let [i,d]of [4.739,6.61,8.323,10.636,12.56,14.053,15.438].entries()){
  for(let s of [-1,1]){
   let h=spring-.053
   f.beam([0,peak-.068,-d],[s*half,h,-d],.157,.222,cream,wood)
   if(l===2)f.beam([0,peak-.131,-d-.013],[s*half,h-.063,-d-.013],.05,.204,0xd0be9c,M.MATTE)
  }
  if(i&&l===2)f.box(0,4.033,-d,.218,.235,.219,cream,wood,15)
 }
 // Broad staggered boards with dark edge joints.
 let r=rng(141771)
 for(let j=0;j<24;j++){
  const x=(j-11.5)*half/12
  for(let a=terrace;a<counter-.017;){
   const b=Math.min(counter,a+r.b(1.548,3.663))
   f.flat(x,.0008,-(a+b)*.5,half/12-.004,b-a-.005,tint(0x825843,r.b(.815,1.096)),wood)
   a=b
  }
 }
 f.flat(0,.001,(end-counter)*.5,half*2,taste.depth-counter,0x8d836f,stone)
}

function strand(f,l){
 const r=rng(42343),colors=[
  [0x83330e,0xdc710a,0xffd79a],[0x0a4659,0x0a9383,0x9be4de],[0x791515,0xc64414,0xffb455]
 ]
 for(let [i,d]of shadeLine.entries()){
  const shade=colors[i%3],x=.061
  const p=f.sub(x,-d,0,2.376+.099*sin(i*5))
  f.pole(x,-d,4.141,.037,.079,bronze,metal,.081,9,false)
  f.pole(x,-d,p.y-f.y+.227,4.162+f.y-p.y-.218,.005,black,metal,.005,5,false)
  p.pole(0,0,.162,.082,.028,black,metal,.033,7)
  const [shadow,c,hot]=shade
  const gradient=[
   [.721,0,1,shadow],[.793,.035,1,shadow],[.906,.256,1,c],
   [1,.507,1,hot],[.992,.549,1,hot],[.921,.739,1,c],
   [.861,.854,1,shadow],[.657,.958,1,tint(c,.862)],[.561,1,1,shadow]
  ]
  vessel(p,0,-.209,0,.151,.433,.151,c,M.GLOW,gradient,l===2?16:9)
  p.pole(0,0,-.216,.018,.055,shadow,M.GLAZE,.061,12,false)
  if(l!==2)continue
  for(let j=0;j<33;j++){
   const y=r.b(-.17,.173),a=r()*TAU,t=.077-.018*Math.abs(y/.194)**1.21
   const v=p.sub(-sin(a)*t,cos(a)*t,a,y)
   const c=r.pick([shade[1],shade[2],0xfffacc])
   v.b.tri(v.p(-.006,0,0),v.p(.006,.004,0),v.p(.002,r.b(.009,.023),.003),c,M.GLOW)
  }
 }
}

function sides(f,l){
 for(let s of [-1,1]){
  const x=s*2.738
  for(let [j,d]of rowD.entries()){
   const p=f.sub(x,-d,0,2.566-.053*cos(j))
   const h=3.405-p.y+f.y
   p.pole(0,0,.16,h-.147,.005,black,metal,.006,5)
   p.pole(0,0,h-.037,.054,.049,black,metal,.051,7)
   p.pole(0,0,.103,.061,.04,brass,M.CHROME,.025,7)
   p.pole(0,0,-.142,.264,.112,j===2?0xffd049:0xf5ab3c,M.GLOW,.116,13,false)
   p.pole(0,0,-.166,.029,.081,0xffd473,M.GLOW,.113,13)
   p.pole(0,0,.115,.025,.117,brass,M.CHROME,.076,12)
   if(l===2)for(let i=0;i<3;i++){
    const a=i*TAU/3
    p.pipe([.111*cos(a),-.147,.111*sin(a)],[.114*cos(a),.131,.114*sin(a)],.003,brass,M.CHROME,.004,4)
   }
  }
  const q=f.sub(s*half,-10.131,s*pi/2)
  q.box(0,2.143,.113,.132,.572,.087,black,metal)
  q.pipe([0,2.061,.139],[0,2.061,.273],.022,brass,metal)
  q.pole(0,.261,2.066,.068,.096,brass,M.CHROME,.082,9)
  q.pole(0,.261,2.123,.321,.084,0xffdfa3,M.GLOW,.089,12)
  q.pole(0,.261,2.446,.027,.105,brass,M.CHROME,.097,9)
  if(l===2)for(let [a,b]of [[5.611,10.014],[10.361,15.152]]){
   const u=s*1.739
   f.box(u,3.689,-(b+a)*.5,.046,.062,b-a,black,metal)
   for(let j=0;j<4;j++){
    const z=-a-.264-j*(b-a-.522)/3
    f.pole(u,z,3.591,.099,.018,black,metal,.017,7)
    const X=u-s*.053
    f.pipe([X,3.489,z],[u,3.61,z],.053,black,metal,.053,7)
    f.pipe([X,3.487,z],[X-.002*s,3.481,z],.039,0xf9dfa1,M.GLOW,.038,7)
   }
  }
 }
}

export function tasteDining(b,l){
 const f=at423(b)
 shell(f,l)
 tasteKitchen(f,l)
 if(!l)return
 strand(f,l)
 sides(f,l)
}
