import {M,pi,sin,cos,tint} from './palette.js'
import {pic} from './atlas.js'
import {lathe} from './tableware.js'
import {rattan,shibori} from './wildBrush.js'
import {boothZ,divider} from './wildPlan.js'

const blue=0x182740,canvas=0xf4ede1,ivory=0xe5ddce,honey=0xb3753c,oak=0xa96526
const metal=M.METAL,wood=M.PLANK,brass=0xc7a153
// 139, clear-coated and joined lengthwise in the Village frame.
const tabletop=-117
const fabric=M.FABRIC,paper=0xfff6e8

function windsor(q,l,c){
 const top=.465
 if(l<2){
  q.box(0,.437,0,.426,.052,.424,c,wood)
  q.box(0,.22,0,.076,.447,.073,c,wood,15)
  q.box(0,.824,-.238,.469,.082,.035,c,wood)
  for(let d of [-1,1])q.box(d*.189,.646,-.2,.026,.447,.027,c,wood)
  return
 }
 // Rounded corners and continuous grain across a dished saddle.
 q.box(0,top-.023,0,.361,.045,.441,c,wood)
 for(const d of [-1,1]){
  q.box(.2*d,top-.024,0,.041,.042,.378,c,wood,31)
  for(const s of [-1,1]){
   q.pole(.178*d,.181*s,top-.044,.041,.041,c,wood,.044,7)
   q.pipe([.211*d,.007,.218*s],[.141*d,.426,.134*s],.0145,c,wood,.021,6)
  }
  q.pipe([.186*d,.18,-.178],[.186*d,.18,.178],.014,c,wood,.014,6)
 }
 q.pipe([-.186,.178,0],[.186,.178,0],.014,c,wood,.014,6)
 const rail=u=>[u,.854,-.251+u*u*1.41]
 for(let i=-3;i<=3;i++){
  const u=.0685*i
  q.pipe([u*.804,.44,-.181+.43*u*u],rail(u),.0098,c,wood,.012,6)
 }
 for(let i=0;i<6;i++){
  const a=rail((i-3)*.081),b=rail((i-2)*.081)
  q.beam(a,b,.07,.031,c,wood)
  q.pipe([a[0],.889,a[2]],[b[0],.889,b[2]],.014,tint(c,1.13),wood,.014,5)
 }
}
function high(q,l,c,short=false){
 // A dished seat, with a shallower version at the tiled return.
 const cut=tint(c,1.078),drop=short?.12:0,p=q.sub(0,0,0,-drop)
 if(l===2)lathe(p,[[.0004,.689],[.159,.689],[.171,.693],[.175,.705],
  [.175,.752],[.172,.761,cut],[.162,.766],[.142,.765],[.108,.761,cut],[.0004,.76,cut]],c,M.MAPLE,22)
 else p.pole(0,0,.689,.071,.174,c,M.MAPLE,.173,12)
 for(const d of [-1,1])for(const s of [-1,1]){
  q.beam([d*.153,.004,s*.148],[d*.086,.701-drop,s*.09],.037,.04,c,wood)
  if(l===2)q.pole(d*.153,s*.148,.003,.008,.022,0x41301b,M.MATTE,.022,7)
 }
 if(!l)return
 const h=short?.184:.265,n=l===2?24:12
 for(let i=0;i<4;i++){
  const f=p.sub(0,0,i*pi/2)
  f.box(0,.633,.098,.207,.057,.035,c,wood)
 }
 const ring=(a,y)=>[.181*cos(a*2*pi/n),y,.181*sin(a*2*pi/n)]
 for(let i=0;i<n;i++){
  q.pipe(ring(i,h),ring(i+1,h),.015,c,wood,.015,8,false)
 }
 if(short){
  q.pipe([-.148,.184,.238],[.148,.184,.238],.014,c,wood,.014,8)
  for(let s of [-1,1])q.box(.141*s,.184,.18,.028,.022,.142,c,wood)
 }
}
function cane(q,l){
 const c=0xd8ab72
 q.box(0,.394,.002,.47,.066,.465,c,wood)
 q.box(0,.441,.011,.478,.048,.462,0xd3c5a4,fabric)
 for(const d of [-1,1]){
  q.beam([d*.217,.007,-.164],[d*.217,.824,-.247],.031,.039,c,wood)
  q.box(d*.217,.201,.179,.037,.401,.042,c,wood)
  q.box(d*.217,.223,-.011,.026,.032,.396,c,wood)
 }
 q.box(0,.666,-.229,.455,.326,.037,0xc79560,fabric)
 if(l<2)return
 for(let s of [-1,1]){
  const f=q.sub(0,-.229,s<0?pi:0)
  f.front(0,.666,.021,.435,.317,paper,M.SIGN,rattan())
  f.box(0,.666+s*.146,.024,.466,.034,.037,c,wood)
 }
}

const gild=()=>pic('wildseed • wire',124,96,(g,w,h)=>{
 g.strokeStyle='#f1d598';g.lineWidth=1.853
 g.beginPath()
 for(let j=0;j<=w;j+=8){g.moveTo(j,0);g.lineTo(j,h)}
 for(let j=0;j<=h;j+=8){g.moveTo(0,j);g.lineTo(w,j)}
 g.stroke()
})
function wire(q,l,tall=false){
 const Y=tall?.758:.465
 for(let i of [-1,1]){
  q.pipe([i*.199,.018,-.231],[i*.124,Y-.023,.12],.012,brass,metal,.012,5)
  q.pipe([i*.208,.018,.172],[i*.155,Y-.024,.024],.012,brass,metal,.012,5)
  q.pipe([i*.2,.019,.172],[i*.199,.019,-.231],.012,brass,metal,.012,5)
 }
 q.box(0,Y-.024,0,.447,.046,.414,0x9e6233,wood)
 if(l<2){
  q.box(0,Y+.191,-.219,.421,.381,.014,brass,metal)
  return
 }
 q.flat(0,Y+.003,0,.442,.418,paper,M.SIGN,gild())
 for(let i of [-1,1]){
  q.pipe([i*.223,Y-.023,.171],[i*.239,Y+.036,-.174],.011,brass,metal,.012,6)
  q.pipe([i*.24,Y+.036,-.181],[i*.209,Y+.341,-.251],.01,brass,metal,.01,5)
 }
 const edge=(x,s)=>q.p(x*(s?.886:1),Y+(s?.341:.01),(s?-.293:-.215)+x*x*.781)
 const uv=gild()
 for(let j=0;j<4;j++){
  const x=(j-2)*.121,X=x+.121
  q.b.quad(edge(x,0),edge(X,0),edge(X,1),edge(x,1),paper,M.SIGN,null,
   [uv[0]+(uv[2]-uv[0])*j/4,uv[1],uv[0]+(uv[2]-uv[0])*(j+1)/4,uv[3]])
  q.pipe([x*.886,Y+.342,-.293+x*x*.781],[X*.886,Y+.342,-.293+X*X*.781],.012,brass,metal,.012,5)
 }
 if(tall)q.pipe([-.187,.267,.124],[.187,.267,.124],.013,brass,metal)
}

export function wildChair(q,s,l){
 const k=s.style
 if(k==='ash'||k==='navy')windsor(q,l,k==='ash'?canvas:blue)
 if(k==='oak')high(q,l,tint(honey,1.097),s.short)
 if(k==='brass')wire(q,l,true)
 if(k==='wire')wire(q,l)
 if(k==='cane')cane(q,l)
}
export function pedestal(q,{w,d,y,round,kind},l,r){
 const out=kind==='garden'
 const c=out?0xede9df:tint(0xde9a50,r.b(.926,1.078))
 if(round){
  q.pole(0,0,y-.044,.044,w*.5,c,kind==='arcade'?M.MAPLE:tabletop,w*.5,l===2?25:14)
  if(l===2)q.pole(0,0,y-.047,.018,w*.5-.005,tint(c,.66),wood,w*.5+.002,24,false)
 }else{
  q.box(0,y-.031,0,w,.062,d,c,out?M.TERRAZZO:M.MAPLE,47)
  q.flat(0,y,0,w,d,c,out?M.TERRAZZO:tabletop)
  q.box(0,y-.067,0,w-.082,.012,d-.062,tint(c,.861),out?M.STONE:wood)
 }
 if(!l)return
 const n=w>1.219&&!round?2:1
 for(let j=0;j<n;j++){
  const v=q.sub(n===1?0:w*(j-.5)*.475,0)
  v.pole(0,0,.038,y-.102,.061,ivory,metal,.049,9)
  if(l===1)continue
  v.pole(0,0,.587,.119,.05,canvas,metal,.149,9)
  v.pole(0,0,.033,.106,.107,ivory,metal,.061,11)
  v.pole(0,0,.122,.023,.083,canvas,metal,.064,11)
  for(let j=0;j<4;j++){
   const p=v.sub(0,0,pi/4+j*pi/2)
   p.beam([0,.081,0],[.274,.028,0],.056,.048,canvas,metal)
   p.pole(.272,0,.015,.044,.039,ivory,metal,.03,7)
   p.pole(.277,0,0,.018,.026,0x554638,metal,.024,7)
  }
 }
}

// Cane, mirror and the plant trough return around the end of the bench.
// On the lounge side the oak panelling continues down to the floor.
// Continuous cloth around the soft top and bottom rolls. Loft the
// central cushion a little and tighten the fabric beside each seam.
function bolster(q,l,w,pattern){
 const tex=shibori(pattern)
 if(l<2){q.front(0,.786,.252,w,.582,paper,M.SIGN,tex);return}
 const [u,v,U,V]=tex
 const xs=[0,.007,.025,.073,.238,.5,.762,.927,.975,.993,1]
 const ys=[0,.017,.066,.161,.28,.471,.646,.825,.943,.988,1]
 const point=(x,y)=>{
  const body=Math.pow(sin(pi*x)*sin(pi*y),.443)
  const tension=.003*sin(32*y+cos(12*x))+.0018*sin(x*37+2*y)
  return q.p(w*(x-.5),.495+.582*y,.248+body*(.025+tension))
 }
 for(let i=1;i<xs.length;i++)for(let j=1;j<ys.length;j++){
  const x=xs[i-1],X=xs[i],y=ys[j-1],Y=ys[j]
  const shade=h=>.807+.193*Math.pow(Math.abs(sin(h*pi)),.299)
  q.b.quad(point(x,y),point(X,y),point(X,Y),point(x,Y),paper,M.SIGN,null,
   [u+x*(U-u),v+y*(V-v),u+X*(U-u),v+Y*(V-v)],
   [shade(y),shade(y),shade(Y),shade(Y)])
 }
}

export function banquet(f,l){
 const [a,b]=divider,m=(a+b)/2,w=b-a
 const z=boothZ
 f.box(m,.576,z,w,1.145,.309,honey,wood)
 f.box(m,.21,z+.433,w,.342,.613,0x152336,fabric)
 f.box(m,.42,z+.458,w,.086,.617,ivory,fabric)
 f.box(m,1.103,z,w,.057,.369,oak,wood)
 f.box(m,1.369,z,w,.071,.404,honey,wood)
 for(const [x,d]of [[a,.187],[b,-.157]]){
  f.box(x+d*.18,.694,z,.082,1.384,.537,honey,wood)
 }
 if(l){
  const c=0x754629
  f.box(m,.106,z-.169,w,.184,.073,oak,wood)
  for(let j=0;j<57;j++){
   const x=a+(j+.5)*w/57
   f.box(x,.611,z-.155,w/57-.004,1.155,.061,tint(0xbb7538,.91+.121*cos(j*7.14)),wood)
   f.box(x,.468,z+.165,.119,.013,.081,c,wood)
  }
 }
 for(let i=0;i<11;i++){
  const step=w/11,x=a+(i+.5)*step
  const p=f.sub(x,z)
  const c=tint(honey,.944+.093*cos(2*i))
  p.box(0,1.243,0,step-.016,.221,.29,0xb79a72,fabric,31)
  p.box(-step/2,1.241,.004,.037,.246,.359,c,wood,15)
  p.box(0,.776,.194,step-.009,.587,.105,0x1e2a40,fabric)
  p.box(0,.42,.451,step-.012,.089,.612,tint(0xefe2c8,.982+.022*sin(i)),fabric)
  bolster(p,l,step-.011,[0,0,1,1,3,2,0,0,2,2,1][i])
  if(l){
   p.front(0,1.243,.156,step-.012,.212,paper,M.SIGN,rattan())
   p.sub(0,0,pi).front(0,1.243,.156,step-.012,.212,paper,M.SIGN,rattan())
   p.pipe([-step/2,.499,.25],[step/2,.499,.25],.009,canvas,fabric,.009,5)
   p.pipe([-step/2,1.067,.25],[step/2,1.067,.25],.009,canvas,fabric,.009,5)
   if(l===2)p.pipe([-step/2,.405,.757],[step/2,.405,.757],.0045,0xf7f4e1,fabric,.0045,6,false)
   p.pipe([-step/2,.436,.757],[step/2,.436,.757],.006,0xd5b995,fabric,.006,5)
   p.pipe([-step/2,.509,.254],[-step/2,1.065,.254],.006,0xe7dfcb,fabric,.006,5)
  }
 }
 const end=f.sub(b,z,pi/2)
 end.box(0,.698,0,3.516,1.389,.102,honey,wood)
 for(let s of [-1,1]){
  end.box(s*1.012,.739,.061,1.389,.673,.064,blue,fabric)
  end.front(s*1.012,.739,.095,1.368,.661,paper,M.SIGN,shibori(s>0?1:3))
 }
 end.box(0,1.231,.076,3.381,.233,.029,0xabac99,M.CHROME)
 end.box(0,1.384,0,3.521,.055,.161,oak,wood)
}
