// Palo Alto 230. Native dimensions run into the shop along negative z.
// Camera-facing clothes are distinct pieces on shallow iron ladder rails.
// Counter, paired display forms, light boxes and floor respond to the
// local store's opening photograph. The reverse view is interpreted.
import {pi,TAU,M,tint,sin,cos,rng} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {paper,silver,barnLamp} from './millwork.js'
import {tablet} from './display.js'
import {fox} from './plazaTwinPlan.js'
import {pine,moss,sky,deep,brick,gold,hues,crest,scaled,jacket,mannequin,pack,trekking,folded} from './plazaGear.js'

const red=0xbf2925,steel=0x2e3031,bronze=0x52463c,warm=0xf1e8d9,oak=0xae8561,black=0x181c22
const cream=0xe4dccc,cobalt=0x164e81
export function fieldLetters(f,l){
 f.disk(-2.078,4.154,.058,.511,.51,0x6c463c,M.METAL,23)
 f.front(-2.079,4.181,.139,1.033,1.034,paper,M.LIT,crest())
 for(let j=0;j<2;j++)sign(f,.597+j*.008,4.142+j*.052,.076+j*.069,4.176,.739,'FJÄLLRÄVEN',j?red:0x744236,'Sans',842,1,!!j,true)
 for(let j of [-1,0,1])barnLamp(f,1.839*j,4.946,.057,l,steel)
 f.box(0,3.337,.036,7.137,.108,.203,oak,M.PLANK)
}
function wilderness(scene){
 const w=scene===0?364:282,h=scene===0?358:443
 return pic('230 trail '+scene,w,h,(g,w,h)=>{
  const R=rng(42900+scene),dawn=scene===2,autumn=scene===3
  const fill=(c,p)=>{
   g.fillStyle=c;g.beginPath()
   for(let j=0;j<p.length;j+=2)if(j===0)g.moveTo(p[j],p[j+1]);else g.lineTo(p[j],p[j+1])
   g.closePath();g.fill()
  }
  const circ=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
  const sky=dawn?['#cea093','#edc9ae','#fbedd4']:autumn?['#78a6b3','#b9c9c6','#f4e9c8']:['#80aec6','#a7cadd','#ecede1']
  for(let k=0;k<3;k++){g.fillStyle=sky[k];g.fillRect(0,k*h*.092,w,h*.743)}
  for(let i=0;i<31;i++){
   let x=R()*w,y=h*(.066+R()*.211),s=R.b(.05,.325)*w
   fill(i%3?'#eceee4':'#d6e2e0',[x-s*.824,y+2,x,y-3,x+s*.25,y-2,x+s*.4,y])
  }
  if(dawn||autumn)circ(w*.701,h*.179,h*.056,'#ffebaf')
  for(let j=0;j<4;j++){
   let k=j+1,a=[0,h]
   const edge=(x)=>h*(.294+k*.082+.086*cos(x*.014+k*1.13+scene*.917)+.026*sin(x*.036*k+k*3.77)+.012*cos(x*.063))
   for(let x=0;x<w+6;x+=4)a.push(x,edge(x)+R.b(-4,3))
   a.push(w,h)
   let ink=(autumn?['#aab0a5','#b59f80','#8b8559','#676947']:dawn?['#ac9193','#8e787c','#726c70','#495053']:['#95a7b0','#6f8b96','#466b71','#365456'])[j]
   fill(ink,a)
   if(j===0&&!autumn)for(let i=2;i<a.length-8;i+=6){
    let x=a[i],y=a[i+1]+5
    fill(i%5?'#cbd8d9':'#e4e8e1',[x-3,y,x+9,y-2,x+16,y+R.b(8,38),x+5,y+12])
   }
   if(j>1)for(let i=0;i<97;i++){
    const x=R()*w,y=edge(x)+R.b(1,28),l=R.b(7,28)
    const c=autumn?R.pick(['#ae803e','#c79543','#7a7135','#535d3c']):R.pick([ink,'#354d48','#416058','#5a7772'])
    fill(c,[x-3,y,x,y-l,x+3,y])
   }
  }
  if(!dawn){
   fill(autumn?'#b8ac89':'#afcdd1',[0,.57*h,w,.545*h,w,.761*h,0,.812*h])
   for(let i=0;i<82;i++){
    let x=R()*w,y=R.b(.58,.754)*h
    g.fillStyle=autumn?'#f1dbae':R.pick(['#d6e1de','#9ab4be','#91a9b9'])
    g.fillRect(x,y,R.b(8,56),R.b(1,5))
   }
  }
  const ground=autumn?'#a3844f':dawn?'#5c604f':'#365045'
  fill(ground,[0,h*.832,0,h*.571,w*.428,h*.674,w*.651,h*.637,w,h*.691,w,h,0,h])
  const dirt=autumn?'#d9bd83':dawn?'#b18b70':'#748780'
  fill(dirt,[w*.344,h*.67,w*.559,h*.698,w*.492,h*.728,w*.745,h*.785,w*.857,h,w*.427,h,w*.514,h*.816,w*.415,h*.729,w*.514,h*.699])
  for(let i=0;i<290;i++){
   const x=R()*w,y=(.72+R()*.334)*h,s=R.b(1,9)
   fill(R.pick([ground,dirt,autumn?'#b1873d':'#415951',autumn?'#dbc159':'#698172']),[x,y,x+s,y-1,x+1.22*s,y+s*.47,x+s*.4,y+s*.58])
  }
  for(let i=0;i<13;i++){
   const x=R.b(-2,w*.35),y=R.b(.627,.962)*h,l=R.b(36,149),ink=i%2?'#1b3532':'#293d36'
   g.fillStyle=ink;g.fillRect(x-1,y-l,3,l)
   for(let k=0;k<6;k++){
    let a=y-l-l*.076+k*.12*l,e=l*(.041+.017*k)
    fill(ink,[x-e,a+l*.24,x,a,x+e,a+l*.25,x+1,a+l*.22])
   }
  }
  const figure=(x,y,size,k)=>{
   g.save();g.translate(x,y);g.scale(size,size)
   const blue=k?'#275372':'#b45127',leg='#202a34'
   fill(leg,[-11,-49,8,-52,8,-24,16,-6,10,-2,0,-21,-5,-39,-6,-21,-11,-5,-17,-4,-13,-24])
   fill('#151d25',[-17,-7,-11,-8,-6,-3,-6,0,-19,0])
   fill('#151d25',[9,-6,14,-8,22,-4,22,-1,10,-1])
   fill(blue,[-15,-51,-13,-84,0,-88,12,-83,16,-68,26,-71,28,-67,17,-61,10,-63,8,-47,-2,-43])
   fill('#462c21',[-16,-83,-18,-38,1,-39,3,-74,-2,-81])
   fill('#88653a',[-16,-81,-13,-43,-1,-44,1,-79,-4,-81])
   fill('#392821',[-17,-59,2,-61,0,-58,-16,-56])
   circ(1,-94,8,'#ca956b');circ(-3,-95,8,leg)
   fill(leg,[-8,-96,-6,-102,5,-104,10,-99,17,-96])
   g.fillStyle='#332e27';g.fillRect(27,-72,1.5,70);g.restore()
  }
  if(scene===0){
   figure(w*.571,h*.77,.512,false)
   figure(w*.61,h*.761,.46,true)
  }else figure(w*.582,h*.91,scene===3?1.83:2.304,scene===1)
  textFit(g,'FJÄLLRÄVEN',w*.81,h*.076,w*.277,h*.038,'Narrow',868,'#bd2c28')
 })
}
function lightbox(f,l,w,t,scene){
 f.box(0,0,-.024,w+.076,t+.083,.115,pine,M.MAPLE)
 f.box(0,0,.033,w+.009,t+.012,.038,0xbfac8f,M.METAL)
 f.front(0,0,.057,w,t,paper,M.LIT,wilderness(scene))
 if(l===2)for(let s of [-1,1])f.box(s*(w*.5+.017),0,.053,.029,t+.073,.024,0xf3debb,M.MAPLE)
}
function plant(f,l,short=false){
 let y=short?.146:.283,a=short?.076:.131
 f.pole(0,0,.003,y,a,0x232a29,M.METAL,a*1.161,11)
 f.pole(0,0,y,.021,a*1.106,0x3b3127,M.SOIL,a*1.103,10)
 if(!l)return
 const R=rng(short?821:910),length=short?.17:.86
 f.pipe([0,y,0],[.016,y+length,-.02],.012,moss,M.PLANK,.008,5)
 for(let i=0;i<(short?8:15);i++){
  let k=i/13,z=i*2.411,d=length*R.b(.21,.461),m=k*.697+.23,b=y+m*length
  let x=sin(z)*d,t=cos(z)*d,p=f.sub(x,t,pi/2-z)
  f.pipe([0,b-.181*length,0],[x,b,t],.007,moss,M.PLANK,.003,5)
  let s=short?.047:.108
  let ink=R.pick([0x809b52,0x55712f,0x698438,0x99a047])
  p.ball(0,b+.017,.003,s,ink,M.FABRIC,.021,.61*s,6)
  p.pipe([0,b+.032,0],[s,b+.03,0],.004,0xb4b86e,M.FABRIC,.003,4)
 }
}
function pendants(f,l){
 const H=3.776
 for(let [x,z]of [[-2.087,-10.114],[2.116,-10.097]]){
  let v=f.sub(x,z)
  v.box(0,H-.413,0,.07,.08,18.23,warm,M.METAL)
  for(let i=-5;i<=5;i++)v.pole(0,1.788*i,H-.389,.437,.01,paper,M.METAL,.01,5)
  for(let i=-11;i<=11;i++){
   const z=.758*i,a=i%3===1?0.082:.109,d=x<0?-1:1
   v.box(0,H-.473,z,.074,.056,.074,silver,M.METAL)
   let start=[0,H-.502,z],end=[d*a,H-.669,z+(i%2?.062:-.039)]
   let point=[end[0]+a*d*.12,end[1]-.019,end[2]]
   v.pipe(start,end,.051,warm,M.METAL,.055,8)
   v.pipe(end,point,.053,0xfff4ce,M.GLOW,.052,9)
  }
 }
 f.box(.196,H-.123,-7.254,.318,.292,14.477,0xe8e3db,M.STUCCO)
 for(let i=0;i<12;i++){
  f.box(.194,H-.279,-.756-1.164*i,.097,.034,.829,silver,M.METAL)
  f.box(.194,H-.296,-.755-1.164*i,.073,.021,.808,0xfff7e6,M.GLOW,47)
 }
 f.box(.127,H-.128,-17.662,.33,.282,1.956,0xe7e1d7,M.STUCCO)
 for(let x of [-.812,-.096,.624]){
  f.pole(x,-16.491,2.732,.996,.009,steel,M.METAL,.009,5)
  f.pole(x,-16.491,2.629,.117,.072,0x43594a,M.METAL,.048,9)
  f.pole(x,-16.491,2.508,.132,.186,0x44534c,M.METAL,.071,14)
  f.pole(x,-16.491,2.502,.018,.168,0xffedd0,M.GLOW,.164,12)
 }
 if(l===2)for(let x of [-1.507,1.283]){
  f.pole(x,-17.947,2.756,.943,.013,steel,M.METAL,.013,6)
  f.ball(x,2.757,-17.946,.063,steel,M.METAL,.071,.064,8)
 }
}

function ladder(q,l,w){
 for(let s of [-1,1]){
  let x=s*(w-.064)*.5
  q.box(x,1.443,.053,.066,2.851,.077,pine,M.MAPLE)
  if(l===2)for(let i=0;i<10;i++)q.front(x,.437+.211*i,.094,.009,.031,bronze)
 }
 q.box(0,.119,.316,w-.089,.069,.604,pine,M.MAPLE)
 q.box(0,2.701,.041,w-.073,.071,.062,oak,M.MAPLE)
 if(l===2)q.box(0,2.634,.071,w-.163,.02,.027,0xffefd7,M.GLOW)
}
function satchels(q,l,w,n,R,offset,large=false){
 ladder(q,l,w)
 const rows=large?3:4,h=large?.718:.567,a=(w-.127)/n
 q.box(0,1.382,-.006,w-.099,2.473,.057,large?0xd6b892:warm,M.MATTE)
 for(let i=0;i<rows;i++){
  let y=.287+h*i
  q.box(0,y,.318,w-.118,.037,.516,large?pine:0xe7ddcd,large?M.MAPLE:M.METAL)
  if(l===2)q.box(0,y+h-.058,.379,w-.192,.016,.031,0xffeccc,M.GLOW)
  for(let j=0;j<n;j++){
   let c=hues[(i*5+j+offset)%hues.length]
   if(!j&&i===1&&large)continue
   let v=q.sub((j-(n-1)/2)*a,.335+R.b(-.032,.019),R.b(-.076,.068),y+.019)
   if(large)trekking(v,c,l)
   else{
    let mini=(j+2*i)%7===0,grade=mini?.797:((i+j)%5===1?1.052:1)
    scaled(v,grade,p=>pack(p,c,l,l===2&&j%3===i%3))
    if(mini&&l===2){
     v.box(.151,.043,.136,.083,.078,.026,0xf4f2e8,M.MATTE)
     sign(v,.151,.058,.153,.071,.028,'MINI',steel,'Sans',700,1)
     v.front(.152,.023,.153,.043,.004,bronze)
    }
   }
  }
 }
 if(!large){
  for(let i=0;i<=n;i++)q.box((i-n*.5)*a,1.433,.258,.021,2.311,.463,0xece6dd,M.MATTE)
  q.box(0,2.585,.326,w-.108,.069,.503,0xe8dfd0,M.MATTE)
 }else q.box(0,2.471,.321,w-.104,.064,.525,pine,M.MAPLE)
}
function hangerRow(q,l,w,c,R){
 ladder(q,l,w)
 for(let s of [-1,1])q.box(s*(w-.069)*.5,1.348,.219,.027,.036,.383,bronze,M.METAL)
 q.pipe([-w*.5,1.344,.389],[w*.5,1.344,.389],.025,steel,M.METAL,.023,7)
 q.box(0,1.439,.205,w-.034,.041,.421,pine,M.MAPLE)
 const n=Math.floor((w-.197)/.173)
 const shade=(i)=>c[Math.floor(i*c.length/n)%c.length]
 for(let i=0;i<n;i++){
  let a=(i-(n-1)*.5)*.177,ink=shade(i),angle=R.b(1.376,1.513)
  if(R()<.052)continue
  let scale=R.b(.867,1.033)
  let p=q.sub(a,.384,angle,1.348-.789*scale)
  scaled(p,scale,v=>jacket(v,tint(ink,R.b(.893,1.16)),l,i%5===0,true))
  if(l===2&&i%3===2){
   q.box(a,.852,.672,.061,.09,.009,0xece0c9,M.MATTE)
   q.front(a,.862,.679,.031,.019,0x2a2830)
  }
 }
 const free=w*.701
 for(let i=0;i<3;i++){
  let x=(i-1)*free*.429,p=q.sub(x,.176,0,1.562),ink=c[(i+1)%c.length]
  if(i===1){
   p.box(0,.417,.093,.897,.898,.067,0xada385,M.MAPLE)
   for(let s of [-1,1])p.box(.447*s,.445,.179,.037,.939,.462,pine,M.MAPLE)
   p.box(0,.901,.182,.917,.049,.486,pine,M.MAPLE)
   p.box(0,.005,.186,.938,.051,.483,pine,M.MAPLE)
   p.pole(0,.266,.702,.192,.017,bronze,M.METAL)
   jacket(p.sub(0,.294,0,.029),ink,l,true)
  }else{
   p.box(0,.641,.009,.033,.069,.121,steel,M.METAL)
   jacket(p.sub(0,.09,-i*.121,-.084),ink,l,false)
  }
 }
}
function stands(f,l){
 const R=rng(7730)
 for(let [s,lo,hi,type,c]of [
  [-1,1.641,4.489,'packs',7],
  [-1,4.505,7.757,'hang',[deep,0x191e29,moss,gold,deep]],
  [-1,7.772,8.975,'poster',1],
  [-1,8.991,11.505,'hang',[moss,0x354953,brick,cream]],
  [-1,11.525,14.421,'trek',6],
  [-1,14.437,15.731,'poster',2],
  [-1,15.748,18.559,'hang',[0x617b7e,0x773d31,cream,brick]],
  [1,1.638,4.436,'trek',2],
  [1,4.455,7.989,'hang',[0x303d46,0x474335,0x17232d,gold,brick]],
  [1,8.006,9.222,'poster',3],
  [1,9.241,12.496,'hang',[0xd2c8be,moss,0x814534,0x3e6754]],
  [1,12.512,16.728,'packs',1]
 ]){
  let w=hi-lo,q=f.sub(s*3.546,-(lo+hi)*.5,s*pi/2)
  if(type==='packs')satchels(q,l,w,Math.floor(w/.433),R,c)
  else if(type==='trek')satchels(q,l,w,5,R,c,true)
  else if(type==='hang')hangerRow(q,l,w,c,R)
  else{
   lightbox(q.sub(0,.179,0,1.616),l,w-.085,1.978,c)
   q.box(0,.535,.24,w-.057,.068,.493,oak,M.MAPLE)
   q.box(0,.276,.186,w-.101,.472,.361,pine,M.MAPLE)
   for(let k of [-1,1])folded(q.sub(.233*k,.263,0,.571),hues[c*2+(k>0?1:0)],l,2)
  }
 }
}
function displayForms(q,l,front){
 if(front)q.box(0,.061,0,2.807,.113,1.239,pine,M.MAPLE)
 if(front)q.box(0,.238,0,2.737,.294,1.211,pine,M.MAPLE)
 const y=front?.387:.004
 mannequin(q.sub(front?-.511:-.446,front?-.006:-.188,front?-.215:.107,y),l,front?2:0)
 const woman=q.sub(front?.344:.259,front?.147:.094,front?.236:-.103,y)
 scaled(woman,.935,v=>mannequin(v,l,1))
 plant(q.sub(front?1.047:.657,front?-.306:-.238,0,y),l)
 if(front){
  q.box(-1.036,.673,.022,.452,.577,.546,oak,M.MAPLE)
  pack(q.sub(-1.022,.054,.391,.965),0x6d5648,l,true)
  folded(q.sub(.912,.353,-.073,y),deep,l,5)
 }
}
function legs(q,H,W,D){
 for(let x of [-1,1])for(let z of [-1,1]){
  let v=q.sub(x*(W-.042)*.5,z*(D-.046)*.5)
  v.box(0,H*.5,0,.046,H,.046,pine,M.MAPLE)
  v.disk(0,H-.063,.026,.008,.008,steel,M.METAL,6)
 }
 q.box(0,H,0,W+.034,.046,D+.027,pine,M.MAPLE)
}
function table(q,l,hue){
 legs(q,.326,1.345,1.131)
 legs(q.sub(0,-.148),.684,1.279,.867)
 legs(q.sub(0,-.381),1.057,1.186,.377)
 for(let i=-1;i<=1;i++){
  let p=q.sub(i*.411,.017)
  folded(p.sub(0,.462,.062*i,.349),[hue,deep,0x91795c][i+1],l,3+(i&1))
  folded(p.sub(0,.069,-.058*i,.708),[cream,hue,0x798589][i+1],l,i<1?4:2)
 }
 if(hue===cobalt){
  pack(q.sub(-.337,-.372,.039,1.082),sky,l,true)
  lightbox(q.sub(.158,-.563,0,1.39),l,.389,.573,1)
  plant(q.sub(.433,-.298,.077,1.085),l,true)
 }else{
  for(let i of [-1,0,1])folded(q.sub(.381*i,-.367,.021,1.082),[brick,deep,moss][i+1],l,3)
 }
}
function trail(q,l,small){
 const d=small?.451:.754,y=small?1.311:1.512
 for(let s of [-1,1]){
  q.box(0,.106,d*s,1.451,.036,.039,black,M.METAL)
  q.box(.679*s,.104,0,.041,.051,2*d+.063,black,M.METAL)
  q.box(.659*s,y*.528,0,.043,y,.042,steel,M.METAL)
  for(let k of [-1,1]){
   let x=s*.687,z=k*d
   q.beam([x,.096,z],[x,y,.011*k],.05,.047,pine,M.MAPLE)
   q.pole(x,z,0,.08,.031,steel,M.METAL,.031,6)
  }
 }
 q.box(0,y+.026,0,1.46,.059,.094,pine,M.MAPLE)
 const styles=small?[gold,cream,0x635c43,deep]:[0x2a4147,0x566357,0x6b8c89,sky]
 for(let s of small?[0]:[-1,1]){
  let z=s*d*.462
  for(let k of [-1,1])q.box(.653*k,y-.103,z*.5,.036,.037,d*.505,steel,M.METAL)
  q.pipe([-.698,y-.101,z],[.699,y-.101,z],.019,steel,M.METAL,.019,8)
  for(let i=0;i<7;i++)jacket(q.sub((i-3)*.177,z,1.482-.177*sin(i*.85),y-.88),styles[Math.floor((i+1)/2)%4],l,s===-1,true)
 }
 if(l===2&&!small){
  q.box(0,y+.149,.075,.026,.271,.031,steel,M.METAL)
  q.box(0,y+.247,.119,.441,.217,.037,oak,M.MAPLE)
  sign(q,0,y+.244,.148,.364,.076,'G-1000',0x302c27,'Sans',713,2)
 }
}
function service(f,l){
 const cabin=f.sub(.626,-20.024)
 cabin.box(0,1.871,0,5.909,3.741,2.308,0x66705d,M.STUCCO)
 cabin.front(-.381,1.11,1.164,1.072,2.22,0x445046,M.MATTE)
 cabin.front(-.362,1.085,1.169,1.002,2.17,0x728172,M.MATTE)
 const fitting=f.sub(-2.641,-20.026)
 fitting.box(0,1.836,0,1.809,3.671,2.303,0x6a7461,M.STUCCO)
 fitting.front(.003,1.131,1.159,1.153,2.263,0x354639,M.MATTE)
 if(!l)return
 for(let j=0;j<13;j++){
  let x=(j-6)*.075
  fitting.pole(x,1.161+sin(j*1.42)*.042,.031,2.072,.069,j%3===1?0x484f41:0x505642,M.FABRIC,.074,7)
 }
 fitting.box(.014,2.472,1.206,.528,.197,.107,warm,M.MATTE)
 sign(fitting,.016,2.469,1.268,.478,.134,'FITTING',steel,'Sans',714,3)
 fitting.box(.508,3.026,1.209,.45,.224,.115,0x2a8869,M.METAL)
 sign(fitting,.509,3.03,1.275,.35,.16,'EXIT',paper,'Sans',747,5,true)
 const q=f.sub(2.642,-17.974,pi/2)
 q.box(0,.477,0,2.323,.936,1.446,pine,M.MAPLE)
 q.box(0,.974,0,2.356,.117,1.519,oak,M.MAPLE)
 q.box(0,1.887,-.566,2.33,1.912,.119,warm,M.MATTE)
 q.box(0,2.528,-.449,2.201,.312,.176,0x526052)
 sign(q,0,2.527,-.351,2.039,.171,'G-1000    /    WAXING',paper,'Sans',704,1)
 for(let y of [1.388,1.78,2.208]){
  q.box(0,y,-.36,2.028,.038,.352,pine,M.MAPLE)
  for(let i=0;i<8;i++){
   let x=(i-3.5)*.241
   q.box(x,y+.103,-.302,.136,.164,.112,(i%3?0xbc8e55:0xa79d7e),M.MATTE)
   q.front(x,y+.124,-.244,.098,.061,0xd7c2a0)
   if(l===2)q.front(x,y+.121,-.241,.047,.047,paper,M.SIGN,crest())
  }
 }
 folded(q.sub(-.769,.206,-.027,1.037),moss,l,2)
 q.box(.218,1.064,.309,.76,.051,.583,charcoal,M.FABRIC)
 q.box(.426,1.123,.178,.251,.092,.128,paper,M.MATTE)
 q.box(.428,1.207,.173,.158,.088,.071,steel,M.METAL)
 plant(q.sub(.763,.341,0,1.037),l,true)
}
const charcoal=0x2b2c2c
function desk(q,l){
 q.box(0,.064,0,2.417,.117,.711,oak,M.MAPLE)
 q.box(0,.554,0,2.477,.922,.787,pine,M.MAPLE)
 q.box(0,1.083,0,2.529,.139,.836,0xe3c797,M.MAPLE)
 if(!l)return
 for(let i=-3;i<=3;i++)q.box(.36*i,.566,.391,.002,.81,.008,0xb89971,M.PLANK)
 for(let s of [-1,1]){
  tablet(q,s*.914,-.031,1.156,l)
  q.box(s*.87,1.197,.191,.26,.077,.153,steel,M.METAL)
 }
 q.box(-.066,1.21,-.107,.352,.111,.322,0xa6845e,M.MAPLE)
 for(let j=0;j<4;j++)q.box(-.165+.07*j,1.279,-.096,.061,.084,.094,hues[4+j],M.FABRIC)
}
export function fieldInterior(f,l){
 service(f,l)
 if(l){stands(f,l);pendants(f,l)}
 for(let [k,x,d]of fox.items){
  const q=f.sub(x,-d)
  if(k==='counter')desk(q,l)
  else if(k==='poster'){
   q.box(0,1.664,-.012,2.184,3.317,.154,warm,M.STUCCO)
   lightbox(q.sub(0,.084,0,1.947),l,1.978,1.937,0)
   for(let s of [-1,1])q.pole(1.032*s,0,3.177,.607,.013,steel,M.METAL,.013,5)
  }else if(k==='packs'){
   q.box(0,.233,.017,1.561,.453,1.309,oak,M.MAPLE)
   lightbox(q.sub(0,-.602,0,1.642),l,1.471,2.292,2)
   for(let i of [-1,0,1]){
    let y=i===0?.967:.679
    q.box(i*.465,y-.269,.016,.427,.536,.447,pine,M.MAPLE)
    pack(q.sub(i*.482,.048,.227*i,y+.003),[brick,gold,sky][i+1],l,true)
   }
  }else if(k==='window')displayForms(q,l,true)
  else if(!l)continue
  else if(k==='pair')displayForms(q,l,false)
  else if(k==='trail'||k==='entry rack')trail(q,l,k==='entry rack')
  else if(k==='trousers'||k==='sweaters')table(q,l,k==='sweaters'?cobalt:deep)
 }
}
