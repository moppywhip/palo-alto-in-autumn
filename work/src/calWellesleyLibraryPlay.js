// The fenced playground is scenery, visible through the high mesh.
// The pale hipped sail shelters the sandbox. The low timber trellis
// on the other side of the trike path is over the children's tables.
import {M,pi,cos,sin,tint} from './palette.js'
import {court} from './calWellesleyLibraryPaving.js'
import {ash} from './calAshPlan.js'
import {facet} from './willowApproachCraft.js'
import {sign} from './atlas.js'

const timber=0x83512c,rail=0xe6e6dc,sea=0x1b6c5b,yellow=0xf7ca54,
 blue=0x356889,red=0xd25631,iron=0x4b4b45,tan=0xb99468
// The small cycle path doubles back around the timber terrace.
const u=-531.293,v=-95.513,path=[]
for(let i=0;i<=18;i++)path.push(u-5.639*cos(i*pi/18),v+5.971*sin(i*pi/18))
for(let i=18;i>=0;i--)path.push(u-4.446*cos(i*pi/18),v+4.673*sin(i*pi/18))
court.put(ash(null),path,.163,0xb5ab9e,M.CONCRETE,.062)
court.slab(u+4.457,u+5.638,-96.783,-95.484,0xbcb4a3,M.CONCRETE,.171)

function sail(q,l){
 const a=4.965,b=3.278,k=1.388,h=4.286,tip=3.114
 const span=(h-tip)/(a-k),pitch=(h-tip)/b
 const shade=0xdecfad
 for(let s of [-1,1]){
  facet(q,[-k,0,-a,b*s,a,b*s,k,0],(x,z)=>h-pitch*z*s,0xece3c9,M.FABRIC,.021,shade)
  facet(q,[k*s,0,a*s,b,a*s,-b],(x,z)=>h-span*(s*x-k),0xe5d9bb,M.FABRIC,.021,shade)
  q.box(0,tip-.044,s*b,a*2,.123,.038,0xdecfae,M.FABRIC,51)
  q.box(a*s,tip-.044,0,.041,.123,b*2-.041,0xe1cfaa,M.FABRIC,60)
  if(l)q.box(0,tip-.056,s*(b-.214),a*2-.525,.11,.078,timber,M.STAINED,47)
  for(let j of [-1,1]){
   const u=(a-.321)*j,v=s*(b-.213)
   q.pole(u,v,.141,2.993,.068,0x6b4837,M.METAL,.069,8)
   if(l){
    q.pole(u,v,.159,.215,.088,iron,M.METAL,.088,8)
    q.pipe([u,2.972,v],[k*j,4.219,0],.028,0x8a7663,M.METAL,.028,7,false)
    q.beam([j*a,tip+.003,s*b],[k*j,h+.006,0],.013,.034,0xfff5dc,M.FABRIC)
   }
  }
 }
 if(l)q.box(0,h+.012,0,k*2+.014,.028,.046,rail,M.METAL)
}
function stop(q,l){
 q.pole(0,0,.178,.854,.048,sea,M.METAL,.05,7,false)
 for(let s of [0,pi]){
  const p=q.sub(0,0,s)
  // Start the facets halfway through a face to keep a flat top.
  for(let [r,z,c]of [[.231,.058,rail],[.217,.063,0xb82320]]){
   const point=i=>p.p(r*cos((i+.5)*pi/4),.956+r*sin((i+.5)*pi/4),z)
   for(let i=0;i<8;i++)p.b.tri(p.p(0,.956,z),point(i),point(i+1),c,M.METAL)
  }
  if(l)sign(p,0,.957,.069,.36,.142,'STOP',rail,'Narrow',730,4)
 }
}
// Smooth slide profile, with an upper landing, a short transition
// and a flatter toe. Each side wall follows the moulding.
function slide(q,l){
 const deck=1.19
 const height=t=>.206+(deck-.206)*(.5+.5*cos(pi*t))
 const n=l===2?14:7
 for(let i=0;i<n;i++){
  const a=i/n,b=(i+1)/n
  const p=(x,t,d=0)=>q.p(x,height(t)+d,.68+t*2.331)
  q.b.quad(p(-.248,b),p(.248,b),p(.248,a),p(-.248,a),0xe2d0a0,M.VINYL)
  if(l)q.b.quad(p(-.247,a,-.064),p(.247,a,-.064),p(.247,b,-.064),p(-.247,b,-.064),0xbaa77b,M.VINYL)
  for(let s of [-1,1]){
   // Share sections along each side of the slide. A run of square
   // beams leaves vertical slivers through the curved toe.
   const x=.271*s,u=x-.035,v=x+.035,high=.146,low=-.048
   const skin=(A,B,C,D)=>q.b.quad(A,B,C,D,0xf5e7bd,M.VINYL)
   skin(p(u,a,low),p(u,b,low),p(u,b,high),p(u,a,high))
   skin(p(v,b,low),p(v,a,low),p(v,a,high),p(v,b,high))
   skin(p(u,b,high),p(v,b,high),p(v,a,high),p(u,a,high))
   if(l)skin(p(u,a,low),p(v,a,low),p(v,b,low),p(u,b,low))
   if(i===n-1)skin(p(u,b,low),p(v,b,low),p(v,b,high),p(u,b,high))
  }
 }
 q.box(0,1.124,0,1.512,.146,1.39,0x425143,M.PLAY_MAT,63)
 for(let x of [-.723,.723])for(let z of [-.631,.631]){
  q.pole(x,z,.015,2.003,.055,sea,M.METAL,.051,7)
  if(l)q.ball(x,2.016,z,.065,0x527b65,M.METAL,.05,.065,7)
 }
 // Stair on the back, with the top return of each handrail sweeping
 // over the platform. One side of the deck has an entrance arch.
 q.box(.735,1.678,0,.067,.782,1.077,0x5a987c,M.VINYL)
 q.disk(.693,1.735,.037,.163,.177,0x366455,M.VINYL,12)
 for(let s of [-1,1]){
  q.pipe([.66*s,1.198,-2.36],[.66*s,1.969,-.656],.041,rail,M.METAL,.039,6,false)
  q.pipe([.66*s,.232,-2.27],[.66*s,1.219,-2.27],.049,sea,M.METAL,.047,6,false)
  q.pipe([.66*s,.228,-2.334],[.66*s,1.111,-.647],.079,rail,M.METAL,.074,6)
  q.pipe([.714*s,1.973,-.656],[.714*s,1.973,.656],.043,sea,M.METAL,.044,7)
  q.pipe([.713*s,1.976,.631],[.401*s,1.976,.631],.047,sea,M.METAL,.047,7)
  q.pipe([.39*s,1.969,.631],[.39*s,1.154,.631],.046,sea,M.METAL,.047,7)
 }
 for(let i=0;i<6;i++)
  q.box(0,deck-.214-i*.144,-.826-i*.272,1.279,.111,.293,i%2?0x9da696:0x858b7d,M.METAL,31)
 if(l)for(let i=-2;i<=2;i++){
  q.pipe([-.726,1.15,.202*i],[-.726,1.971,.202*i],.023,sea,M.METAL,.025,6,false)
  q.pipe([-.726,1.16,.211*i],[.741,1.16,.211*i],.036,iron,M.METAL,.036,5,false)
 }
 if(l===2)for(let s of [-1,1])for(let i=1;i<=4;i++){
  const z=-.656-.339*i,h=1.969-.155*i
  q.box(.665*s,h-.414,z,.048,.827,.049,0x59937a,M.METAL,15)
 }
}
function board(q,w,d,y=.137,h=.248){
 q.box(0,y+h*.5,0,w,h,d,0xa48764,M.HEARTWOOD,31)
}
function wall(q,w,d,y,h){
 for(let s of [-1,1]){
  board(q.sub(0,s*d*.5),w+.094,.092,y,h)
  board(q.sub(s*w/2,0),.094,d-.095,y,h-.009)
 }
}
function sand(q,l){
 wall(q,4.157,4.49,.157,.252)
 q.flat(0,.381,0,4.066,4.391,0xceb794,M.PEBBLE)
 if(!l)return
 // Soft, slack cover stretched between four corner ropes.
 const a=[[-1.366,-1.773],[1.601,-1.794],[1.838,1.105],[.76,1.568],[-1.861,1.276]]
 for(let i=0;i<5;i++){
  const pt=i=>q.p(a[i][0],.439+.041*(i%2),a[i][1])
  const c=tint(0x858987,.917+(i%3)*.119)
  q.b.tri(q.p(-.044,.384,.125),pt((i+1)%5),pt(i),c,M.FABRIC)
 }
 for(let [x,z,c]of [[-1.843,-.856,yellow],[1.196,1.786,red],[.617,-1.843,blue]]){
  q.pole(x,z,.386,.189,.087,c,M.VINYL,.114,8,false)
  q.pole(x,z,.55,.017,.109,tint(c,.549),M.VINYL,.107,8)
  q.pipe([x-.116,.534,z],[x-.052,.655,z],.011,rail,M.VINYL,.012,6)
  q.pipe([x-.052,.655,z],[x+.055,.655,z],.011,rail,M.VINYL,.012,6)
  q.pipe([x+.055,.655,z],[x+.116,.534,z],.011,rail,M.VINYL,.012,6)
 }
}
function playStand(q,l){
 const cream=0xf3ca4d
 q.box(0,.354,0,1.273,.677,.911,cream,M.VINYL,31)
 for(let s of [-1,1])for(let t of [-1,1])q.box(.574*s,1.034,.386*t,.141,.718,.143,cream,M.VINYL,15)
 q.box(0,1.436,0,1.267,.235,.91,cream,M.VINYL)
 q.box(0,.637,.483,1.162,.083,.179,blue,M.VINYL)
 for(let s of [-1,1]){
  q.beam([.799*s,1.486,0],[0,1.887,0],.114,1.156,blue,M.VINYL)
  const front=q.sub(0,0,s>0?pi:0)
  front.b.tri(front.p(0,1.882,.414),front.p(-.656,1.529,.414),front.p(.656,1.529,.414),cream,M.VINYL)
 }
 if(l)for(let i=-2;i<=2;i++)q.front(i*.226,.339,.459,.212,.317,tint(cream,.955),M.VINYL)
}
function raisedCourt(q,l){
 const w=5.312,d=3.463
 q.box(0,.394,0,w,.479,d,tan,M.SOIL,31)
 for(let s of [-1,1]){
  q.box(w*.5*s,.416,0,.107,.543,d+.034,0x876748,M.HEARTWOOD,31)
  q.box((w+1.431)*.25*s,.459,-d/2,(w-1.48)/2,.538,.127,timber,M.STAINED,31)
 }
 for(let i=0;i<3;i++)q.box(0,.285+.15*i,-d*.5-.793+.289*i,1.496,.107,.285,0x916844,M.PLANK,31)
 if(!l)return
 const a=q.sub(1.086,.018,.142)
 // Short timber crawl-through tube on the high terrace.
 for(let i=0;i<18;i++){
  const pt=i=>[.521*cos(i*pi/9),1.168+.521*sin(i*pi/9)]
  a.beam([...pt(i),0],[...pt(i+1),0],.069,.849,i%3?0x98704b:0xa7855e,M.PLANK)
 }
 a.box(0,.68,0,.862,.134,1.003,0x7c6042,M.HEARTWOOD)
 // The low stage along the fence is one board above the play surface.
 for(let i=0;i<5;i++)
  q.box(-1.227,.803,i*.262-.026,2.247,.136,.261,0x875838,M.HEARTWOOD,31)
}
// Short pedal trikes sit on the return bend, just clear of
// the wood-chip edge. The smaller back pair share a steel axle.
function trike(q,l,c){
 const rubber=0x342f29,bright=0xc9beae
 function wheel(x,y,z,R){
  const p=q.sub(x,z,pi/2,y)
  p.pipe([0,0,-.037],[0,0,.037],R,rubber,M.VINYL,R,10,true)
  if(l===2)for(let i of [-1,1]){
   const a=p.sub(0,0,i>0?0:pi)
   a.disk(0,0,.039,R*.707,R*.707,bright,M.METAL,9)
   a.disk(0,0,.042,R*.253,R*.253,c,M.METAL,7)
  }
 }
 wheel(0,.167,.304,.165)
 for(let s of [-1,1]){
  wheel(s*.215,.119,-.204,.116)
  q.pipe([s*.069,.171,.305],[s*.029,.421,.223],.021,c,M.METAL,.019,6,false)
  if(l===2){
   q.pipe([s*.083,.167,.311],[s*.087,.166+.071*s,.287],.012,bright,M.METAL,.012,5,false)
   q.box(.128*s,.167+.071*s,.287,.084,.031,.058,rubber,M.VINYL)
  }
  q.pipe([s*.156,.716,.186],[s*.21,.701,.112],.018,rubber,M.VINYL,.021,6)
 }
 q.pipe([-.209,.121,-.202],[.217,.121,-.207],.019,bright,M.METAL,.021,6,false)
 q.pipe([0,.117,-.205],[0,.31,-.054],.035,c,M.METAL,.037,7,false)
 q.pipe([0,.289,-.069],[0,.449,.221],.031,c,M.METAL,.03,7,false)
 q.pipe([0,.413,.238],[0,.726,.182],.023,bright,M.METAL,.023,7)
 q.pipe([-.168,.716,.18],[.167,.716,.18],.016,bright,M.METAL,.018,6)
 q.box(0,.346,-.109,.216,.054,.161,rubber,M.VINYL)
}
function waterTable(p,l){
 for(let x of [-.565,.565])for(let z of [-.253,.253])
  p.box(x,.246,z,.044,.468,.041,blue,M.PLA,15)
 p.box(0,.483,0,1.332,.142,.717,blue,M.VINYL,31)
 p.flat(0,.556,0,1.254,.65,0x647f7c,M.VINYL)
 for(let s of [-1,1]){
  p.box(s*.655,.571,0,.054,.076,.678,0x3c746f,M.VINYL)
  p.box(0,.569,.335*s,1.272,.069,.041,0x3c7879,M.VINYL,31)
 }
 if(l===2){
  p.pipe([-.431,.608,-.325],[-.431,.899,-.325],.023,rail,M.VINYL,.024,7)
  p.pipe([-.431,.872,-.325],[-.31,.872,-.166],.021,rail,M.VINYL,.021,7)
  p.ball(.211,.559,.063,.078,red,M.VINYL,.076,.073,6)
 }
}
export function outdoorPlay(f,l){
 sail(f.sub(-532.256,-110.385),l)
 sand(f.sub(-533.984,-110.054),l)
 const climb=f.sub(-533.297,-101.746)
 wall(climb,4.406,6.312,.165,.134)
 climb.flat(0,.228,0,4.309,6.194,0xb9a17f,M.SOIL)
 slide(climb.sub(-.214,.188,pi,.139),l)
 stop(climb.sub(2.171,3.117,-.894),l)
 raisedCourt(f.sub(u,-94.431),l)
 playStand(f.sub(-522.772,-96.43,-.511,.173),l)
 if(!l)return
 waterTable(f.sub(-527.484,-107.836,.19,.149),l)
 trike(f.sub(-536.266,-100.674,.081,.171),l,red)
 trike(f.sub(-528.413,-90.247,-2.477,.166),l,yellow)
}
