// Gifts and apparel at the Stanford Shop, Suite 109. All the marks
// here are small vector drawings for the game’s sign atlas.
import {pi,TAU,cos,sin,tint,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {lathe,surface} from './tableware.js'

export const red=0x981528,fog=0xa9a7a4,wood=0xcfac7b,stone=0x575554,cream=0xf5eee2,dark=0x252529,spruce=0x204638
const alum=0x9f9990
export const team=[red,cream,0x8b0e21,0x25292e,0xb1ada7,0xc32939,0x651829,0xeee6d7,0x232123]
const poly=(g,color,p,line='',w=0)=>{
 g.beginPath()
 p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))
 g.closePath();g.fillStyle=color;g.fill()
 if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke()}
}
function block(g,x,y,s,mono=false){
 g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round'
 const ivory='#fff9ee',cardinal=mono?ivory:'#94172c'
 const p=[[38,7],[118,7],[146,34],[146,73],[107,73],[107,43],[49,43],[49,66],[118,91],[146,118],[146,177],[116,205],[39,205],[10,179],[10,143],[49,143],[49,170],[107,170],[107,144],[35,117],[10,92],[10,33]]
 poly(g,cardinal,p,ivory,9);poly(g,cardinal,p,mono?'#552231':'#881129',3)
 const branches=[[0,16],[-6,34],[-4,31],[-17,49],[-9,47],[-25,65],[-10,61],[-31,83],[-17,79],[-29,94],[-12,90],[-34,112],[-18,105],[-42,132],[-23,125],[-38,149],[-28,144],[-42,164],[-25,158],[-12,149],[-6,151],[-7,186],[-18,198]]
 const tree=branches.concat([[0,199]],branches.slice(1).reverse().map(([a,b],i)=>[-a+.97*sin(i),b+1.95*cos(i)]))
 poly(g,mono?'#981528':'#16463e',tree.map(([u,v])=>[78+u,v]),ivory,2.2)
 g.restore()
}
const tree=()=>pic('109 • sequoia',180,230,(g,w,h)=>block(g,11,9,1))
export const teamArt=k=>pic('109 • jersey '+k,336,198,(g,w,h)=>{
 const ink=k%2?'#fffaf0':'#94182a',edge=k%2?'#640d1a':'#f4eedc'
 if(k<2){
  // Individual letters follow the shallow curve of the chest print.
  for(let [i,c] of [...'STANFORD'].entries()){
   let x=(i-3.5)*37.99
   g.save();g.translate(168+x,42+x*x*.0018);g.rotate(x*.0033)
   textFit(g,c,0,0,38,51,'Narrow',808,ink,.11)
   g.restore()
  }
  block(g,130,85,.486)
 }else if(k<4){
  block(g,96,1,.902)
 }else if(k<6){
  textFit(g,'Stanford',168,94,331,93,'Serif',688,ink,-1)
  textFit(g,'UNIVERSITY',168,151,319,22,'Sans',657,ink,6)
 }else{
  textFit(g,'STANFORD',168,51,312,61,'Narrow',759,ink,3)
  g.fillStyle=ink;g.fillRect(54,92,226,48)
  textFit(g,'CARDINAL',168,117,209,28,'Sans',800,edge,3)
  textFit(g,'18      91',168,164,255,20,'Serif',646,ink,4)
 }
})
const bandArt=i=>pic('109 • cup '+i,256,228,(g,w,h)=>{
 if(i===1){
  textFit(g,'Stanford',128,115,241,65,'Serif',670,'#a9222d',.1)
  textFit(g,'UNIVERSITY',128,163,225,17,'Sans',640,'#a9222d',3)
 }else if(i===2){
  for(let n=0;n<4;n++){
   textFit(g,n%2?'CARDINAL':'STANFORD',128,34+53*n,240,48,'Narrow',761,n%2?'#991827':'#232321',3)
  }
 }else{
  if(i===0){
   g.fillStyle='#fffbee';g.beginPath();g.arc(128,114,110,0,TAU);g.fill()
   g.strokeStyle='#ab824c';g.lineWidth=3;g.stroke()
  }
  block(g,66,28,.806)
 }
})
// Apply the print over a truncated cone at the cup radius. Its outside
// normal follows the glaze around the handle, even at shelf height.
function decal(q,y,h,r,t,id,fraction=.987){
 const uv=bandArt(id)
 for(let i=0;i<6;i++){
  const k=i/6,K=(i+1)/6,a=(2*k-1)*fraction,b=(2*K-1)*fraction
  const point=(u,R,Y)=>q.p(sin(u)*(R+.0016),Y,cos(u)*(R+.0016))
  q.b.quad(point(a,r,y),point(b,r,y),point(b,t,y+h),point(a,t,y+h),cream,M.SIGN,null,
   [uv[0]+k*(uv[2]-uv[0]),uv[1],uv[0]+K*(uv[2]-uv[0]),uv[3]])
 }
}
export function drinkware(q,l,i,k){
 const c=[dark,cream,red,cream,0xc4ced0,0x3d413e,0xf4ece6,red][i%8],ceramic=i<=3
 const n=l===2?13:7
 if(ceramic){
  const u=i===2?.052:.044,h=i===2?.091:.111
  lathe(q,[[.032,0],[.034,.007],[u-.003,.031],[u,h-.003],[u-.001,h],[u-.006,h],[u-.006,h-.009],[u-.008,.026],[.02,.016],[.001,.014]],c,M.GLAZE,n)
  q.ring(u-.004,h*.551,0,.031,h*.314,.0075,c,M.GLAZE,n,-1.962,2.002)
  if(l===2)decal(q,h*.232,h*.609,u-.002,u-.0002,i===3?3:i===1&&k%3===1?1:0,i===2?.787:.902)
 }else if(i===4){
  // Clear double-wall cold tumbler with lid, straw and printed band.
  lathe(q,[[.034,0],[.036,.007],[.045,.164],[.042,.171],[.038,.173]],0xadbdb8,M.CHROME,n)
  q.pole(0,0,.168,.016,.048,0x403c37,M.METAL,.049,10)
  q.pipe([.003,.157,0],[.017,.222,-.005],.004,red,M.MATTE,.004,6)
  if(l===2)decal(q,.063,.058,.041,.044,1,1.325)
 }else{
  const high=i===6||i===7
  const h=high?.186:.126
  lathe(q,[[.031,0],[.033,.006],[.041,h*.57],[.043,h-.012],[.044,h-.006],[.044,h]],c,M.GLAZE,n)
  q.pole(0,0,h,.016,.046,dark,M.MATTE,.046,9)
  q.pole(0,0,h+.014,.009,.043,dark,M.MATTE,.035,9)
  if(!high)q.ring(.041,.077,0,.023,.031,.007,cream,M.GLAZE,11,-1.828,1.852)
  if(l===2)decal(q,h*.216,h*.694,.037,.044,k%2===0&&i===6?2:3,1.074)
 }
}
export function cap(q,l,c,style=0){
 const n=l===2?20:9
 // The five-panel crown is shallower at the nape. Curve the visor
 // across the brow and roll its lower edge under the front seam.
 surface(q,n,l===2?6:3,(u,v)=>{
  const a=TAU*u,h=v*1.536,r=cos(h)*(1+.019*cos(a*6))
  return [sin(a)*r*.101,.018+sin(h)*.113-.008*cos(a)*r,-cos(a)*.109*r,c]
 },M.FABRIC)
 surface(q,n-3,3,(u,v)=>{
  const a=2.03*(u-.5),r=.091+.104*v*(1.057-.803*a*a)
  return [r*sin(a),.036-.022*a*a-.009*v,r*cos(a),style%2?dark:tint(c,.912)]
 },M.FABRIC,false)
 if(l===2){
  q.ball(0,.133,0,.009,c,M.FABRIC,.004,.009,6)
  q.front(0,.063,.108,.064,.079,cream,M.SIGN,tree())
  for(let j=0;j<6;j++){
   const a=j*TAU/6+.5236
   q.ball(sin(a)*.061,.106,cos(a)*.068,.004,tint(c,.52),M.METAL,.004,.004,5)
  }
 }
}
const tone=c=>c===cream||c===fog||c===team[4]||c===team[7]?0:1
export function sweatshirt(q,l,c,style=0){
 // Origin is the collar. Ribbing at the waist and cuffs, drawcords
 // and a raised hood are separate from the printed fleece.
 if(!l)return
 const hood=style===1||style===4,zip=style===4||style===3
 const long=style!==0,hem=long?.706:.637
 const radii=[.142,.261,.251,.227,.226,.238,.231,.221]
 surface(q,l===2?16:8,7,(u,v,j)=>{
  const a=u*TAU,t=radii[j],fold=.007*cos(5*a+.71*v)*sin(v*pi)
  return [(t+fold)*cos(a),-v*hem-.009*cos(a*3),(.071+fold)*sin(a)-.018*cos(3*a)*v,c]
 },M.FABRIC,true,true)
 const rib=tint(c,.843)
 q.pole(0,0,-.026,.026,.103,rib,M.FABRIC,.114,12)
 for(let s of [-1,1]){
  const low=long?[s*.266,-.683,.026]:[s*.34,-.295,.007]
  q.pipe([s*.212,-.096,0],[s*.31,-.268,0],.089,c,M.FABRIC,.075,8)
  if(long)q.pipe([s*.31,-.268,0],low,.076,c,M.FABRIC,.053,7)
  q.pipe(low,[low[0],low[1]-.033,low[2]],long?.052:.077,rib,M.FABRIC,long?.049:.074,8)
  if(hood){
   q.ball(.064*s,-.047,.032,.074,rib,M.FABRIC,.071,.062,8)
   if(l===2)q.pipe([.042*s,-.076,.096],[s*.032,-.206,.092],.004,cream,M.FABRIC,.004,5)
  }
 }
 if(hood)q.ball(0,.021,-.052,.147,c,M.FABRIC,.137,.057,8)
 if(l!==2)return
 q.box(0,-hem+.013,0,.426,.054,.097,rib,M.FABRIC)
 if(zip){
  q.box(0,-.353,.084,.009,.662,.009,alum,M.METAL)
  q.box(.007,-.089,.094,.018,.049,.009,stone,M.METAL)
  q.front(.119,-.231,.089,.077,.098,cream,M.SIGN,tree())
 }else{
  q.front(0,-.29,.089,.354,.211,cream,M.SIGN,teamArt((style%4)*2+tone(c)))
  if(hood){
   q.front(0,-.531,.083,.308,.156,rib,M.FABRIC)
   for(let s of [-1,1])q.pipe([.106*s,-.46,.086],[s*.148,-.538,.087],.006,c,M.FABRIC,.007,5)
  }
 }
}
export function stack(q,l,c,n=3,i=0){
 const h=.066
 for(let j=0;j<n;j++){
  let a=q.sub(.009*cos(j*4.81+i),.009*sin(3*j+i),.054*cos(4.2*j+i),h*j)
  const r=tint(c,1.021-j*.029)
  a.box(0,.034,-.012,.304,.057,.263,r,M.FABRIC)
  if(l!==2)continue
  a.pipe([-.152,.034,.12],[.152,.034,.12],.029,r,M.FABRIC,.029,8)
  a.front(-.061,.032,.151,.035,.025,cream,M.MATTE)
  if(j===n-1){
   a.box(0,h-.004,-.106,.172,.011,.086,tint(r,.9),M.FABRIC)
   a.flat(.006,.068,.039,.241,.126,cream,M.SIGN,teamArt((i%4)*2+tone(c)))
  }
 }
}
export function rail(q,l,w,y,i,style,signage=false){
 q.pipe([-w/2,y,0],[w/2,y,0],.022,alum,M.METAL,.022,7)
 if(!l)return
 const n=Math.floor(w/.118)
 for(let j=0;j<n;j++){
  const t=(j+.5)/n,X=w*(t-.5),c=team[(i+Math.floor(t*3)*2)%team.length]
  let a=q.sub(X,0,.5*pi+.015*cos(j),y-.064+.004*cos(i+j))
  if(l===2)a.ring(0,.045,0,.029,.035,.004,alum,M.METAL,7,-.588,pi+.58)
  if(signage&&j===0)sweatshirt(a,l,c,style)
  else{
   // A rack displays the folded shoulder of each garment with narrow
   // side folds, cuffs and hangers. Leave gaps between colour groups.
   a.pipe([-.226,-.048,0],[.226,-.048,0],.018,wood,M.MAPLE,.019,6)
   a.box(0,-.318,.004,.451,.601,.092,c,M.FABRIC)
   if(l===2){
    for(let s of [-1,1])a.pipe([s*.219,-.108,0],[s*.208,-.539,.013],.052,c,M.FABRIC,.04,6)
    a.box(0,-.608,0,.41,.031,.095,tint(c,.884),M.FABRIC)
    a.pipe([-.171,-.058,0],[.171,-.058,0],.054,c,M.FABRIC,.052,7)
   }
  }
 }
}
export function pennant(q,l,c,w=.486){
 const h=w*1.907
 q.b.tri(q.p(w/2,0,0),q.p(-w/2,0,0),q.p(-.074,-h,.017),c,M.FABRIC)
 q.box(0,-.016,.002,w,.051,.008,tint(c,.812),M.FABRIC)
 if(!l)return
 const p=q.sub(0,.022,0,-.291*h)
 p.front(-.019,0,.006,.376*w,.471*w,cream,M.SIGN,tree())
 sign(q,-.013,-.087*h,.011,w*.755,w*.121,'STANFORD',c===cream?red:cream,'Narrow',721)
}
