// 340 University Avenue. The public room ends at the Forum, in front of
// the two-storey service wing. The glass hall has a 50-foot street frontage.
// Local +x points toward Bryant, -z goes into the building.
import {Frame,T,unit,up} from './mesh.js'
import {M,pi,TAU,rng,min,max,ceil,cos,sin,floor,round,abs,tint,mix,blend} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {bush} from './garden.js'
const porcelain=0xe3dfd9,white=0xfffdfa,ash=0xbcb8ae,oak=0xd8ae79
const rail=0x455256,steel=0x868e93,nickel=0xc1c4c5,ink=0x25292b,alum=0xd4d3ce
const wall=6.307,glassEdge=7.341,door=1.753,front=11.47,back=37.86,base=.162
export const storeFrame=b=>new Frame(b,257,front,pi,base)
export const inStore=(x,z)=>x>250.68&&x<263.32&&z>=front&&z<front+back
const stations=(f,show,pot,cube)=>{
 for(let row=0;row<4;row++)for(let lane of [-1,0,1]){
  const t=f.sub(lane*3.621,-(4.652+5.351*row)-(lane?.562:0))
  show(t,row,lane)
 }
 for(let d of [-1,1]){
  for(let i=0;i<3;i++)pot(f.sub(4.117*d,-24.819-i*3.633),i,d)
  for(let i=0;i<2;i++)for(let s of [-1,1])cube(f.sub(d*(1.728+i*.691),-33.011+s*.558))
 }
}
export function storeWalls(g){
 const f=storeFrame(null)
 for(let s of [-1,1]){
  g.rect(f,s*6.964,-back/2,1.312,back,.045)
  g.rect(f,s*4.693,-.034,5.886,.068,.036)
  g.rect(f,s*1.781,-.907,.073,1.779,.066)
  // flush shelves, then the protruding wood lip
  g.rect(f,s*6.113,-17.89,.432,29.916,.044)
 }
 g.rect(f,0,-47.061,15.24,18.402,.057)
 g.rect(f,0,-37.604,9.008,.518,.042)
 stations(f,
  t=>g.rect(t,0,0,1.306,3.313,.038),
  t=>g.post(t,0,0,.922),
  t=>g.rect(t,0,0,.576,.586,.036))
}
const clear=(k=.26)=>((round(k*255)<<16)|0xff00)
// A cubical wall module with a thin dry joint on all four sides.
function panels(q,w,y,t,num,rows,l,seed=8823){
 const r=rng(seed),dx=w/num,dy=(t-y)/rows
 q.front(0,(y+t)/2,-.023,w,t-y,l?0xb8b2a8:porcelain,M.LIMESTONE)
 if(!l)return
 for(let i=0;i<num;i++)for(let k=0;k<rows;k++){
  let x=-w/2+(i+.5)*dx
  q.front(x,y+(k+.5)*dy,0,dx-.006,dy-.006,tint(porcelain,r.b(.951,1.023)),M.LIMESTONE)
 }
}
function envelope(f,l){
 // Back-of-house block and the short solid end wall behind the hall.
 const rear=56.262
 f.box(0,4.113,-(rear+back)*.5,15.236,8.267,rear-back,0xdedcd1,M.STUCCO)
 f.front(0,4.109,-back+.012,wall*2,8.229,porcelain,M.LIMESTONE)
 f.box(0,8.245,-47.914,15.216,.213,16.631,0x827f78,M.ROOF)
 for(let d of [-1,1]){
  let a=f.sub(d*wall,-back*.5,d*pi*.5)
  panels(a,back,.001,8.951,23,12,l,d*4779)
  panels(f.sub(d*6.959,0),1.313,.001,8.98,2,13,l,d*3195)
  f.box(d*6.969,9.016,-back/2,1.337,.079,back+.021,0xb5afa4,M.METAL)
  f.sub(d*7.619,-back*.5,-d*pi*.5).front(0,4.491,0,back,8.99,0xb9b6ac,M.STUCCO)
  f.box(d*6.936,8.56,-47.062,1.331,.874,18.426,ash,M.STUCCO)
  f.box(d*6.94,9.012,-47.062,1.398,.049,18.426,steel,M.METAL)
 }
 const end=f.sub(0,-rear-.02,pi)
 for(let x of [-3.874,0,3.324]){
  end.box(x,1.311,.024,2.151,2.578,.085,0x908b7d,M.METAL)
  for(let d of [-1,1]){
   end.box(x+d*.519,1.275,.076,1.018,2.504,.058,0xaaa799,M.METAL)
   end.pole(x+d*.125,.129,.819,.49,.022,rail,M.METAL)
  }
  end.box(x,2.834,.096,.572,.116,.207,white,M.GLOW)
 }
 // Large pale limestone slabs, staggered variation across saw-cut joints.
 let R=rng(1907)
 f.box(0,-.069,-back/2,wall*2,.127,back,0xb6aea3,M.LIMESTONE)
 if(l){
  for(let k=0;k<12;k++)for(let j=0;j<36;j++){
   f.flat((k-5.5)*wall/6,.001,-(j+.5)*back/36,wall/6-.005,back/36-.005,tint(0xd6cfc4,R.b(.96,1.031)),M.LIMESTONE)
  }
 }
}


const crown=x=>7.792-.605*x*x/(glassEdge*glassEdge)
function rib(f,z,front,l){
 const n=front?20:l?14:8,r=front?glassEdge:wall,h=front?.063:.296
 const q=f.sub(0,z)
 const y=x=>crown(x)-(front?0:.762)
 for(let j=0;j<n;j++){
  const a=r*(j*2/n-1),b=r*((j+1)*2/n-1)
  if(!front){
   q.b.quad(q.p(a,y(a)-h,.048),q.p(b,y(b)-h,.048),q.p(b,y(b),.048),q.p(a,y(a),.048),nickel,M.METAL)
  }
  let A=y(a)-(front?.013:h),B=y(b)-(front?.013:h)
  q.beam([a,A,.009],[b,B,.009],front?h:.052,front?.109:.164,front?rail:steel,M.METAL)
  if(l&&!front)q.beam([a,y(a),.001],[b,y(b),.001],.044,.159,alum,M.METAL)
 }
 if(front||!l)return
 for(let d of [-1,1]){
  q.box(d*6.289,6.591,0,.136,.671,.467,steel,M.METAL)
  for(let x of [0,3.46,5.727]){
   if(d===1&&!x)continue
   let a=d*x
   q.box(a,y(a)+.327,0,.054,.762,.119,steel,M.METAL)
   q.box(a,y(a)+.662,0,.122,.087,.147,nickel,M.METAL)
  }
  q.pipe([0,y(0)-.379,.011],[6.115*d,6.303,.013],.014,steel,M.METAL,.014,6)
  q.pipe([0,y(0)-.369,-.033],[4.23*d,7.248,-.028],.011,steel,M.METAL,.011,5)
  if(l===2)for(let k=0;k<2;k++){
   q.pole(d*3.619,-.251-.294*k,6.177,.334,.086,nickel,M.METAL,.096,9)
   q.pole(d*3.619,-.251-.294*k,6.169,.024,.071,white,M.GLOW,.082,9)
  }
 }
}
function vault(f,l){
 const n=l?24:8,N=12,span=back/N
 // The return survey over the glass has a large void. 12 steel arches
 // estimated by perspective from the store entrance and track positions.
 for(let j=0;j<n;j++){
  const a=wall*(j*2/n-1),b=wall*((j+1)*2/n-1)
  f.b.quad(f.p(a,crown(a),0),f.p(b,crown(b),0),f.p(b,crown(b),-back),f.p(a,crown(a),-back),clear(.668),78)
 }
 for(let x of [-6.196,-3.453,0,3.453,6.196]){
  f.box(x,crown(x),-back/2,.088,.132,back,steel,M.METAL)
  if(l){
   f.box(x,crown(x)-.986,-back/2,.11,.046,back,nickel,M.METAL)
   if(x!==0&&abs(x)<5)f.box(x,crown(x)-1.014,-back/2,.037,.018,back,0xfff2d1,M.GLOW)
  }
 }
 for(let j=0;j<N;j++){
  let z=-span*(j+.664)
  rib(f,z,false,l)
  if(l===2)for(let x of [-3.435,0,3.435]){
   f.box(x,crown(x)-.114,z,.153,.131,.548,alum,M.METAL)
   f.box(x,crown(x)-.106,z,.222,.112,.093,steel,M.METAL)
  }
 }
}
export function emblem(f,l,scale=.00751,height=5.185){
 // One light box has a continuous edge. It reads correctly from the
 // shop floor as well as from the street, even at an extreme angle.
 const draw=(x,y,...curves)=>{
  let path=new T.Path()
  path.moveTo(x,y)
  for(let k=0;k<curves.length;k+=6)path.bezierCurveTo(...curves.slice(k,k+6))
  let loop=path.getPoints(l?12:5)
  const tri=T.ShapeUtils.triangulateShape(loop,[])
  const p=(i,z)=>f.p((loop[i].x-124)*scale,height-(loop[i].y-143)*scale,z)
  for(let [a,b,c]of tri){
   f.b.tri(p(a,.133),p(b,.133),p(c,.133),white,M.GLOW)
   f.b.tri(p(c,.021),p(b,.021),p(a,.021),white,M.GLOW)
  }
  for(let j=0;j<loop.length;j++){
   let k=(j+1)%loop.length
   f.b.quad(p(j,.021),p(k,.021),p(k,.133),p(j,.133),alum,M.METAL)
  }
 }
 draw(124,73,103,73,79,47,44,71,-12,108,11,204,58,260,83,291,98,265,127,265,
  161,265,170,292,202,249,214,233,226,208,230,195,175,172,169,117,218,89,
  205,70,182,62,164,62,151,62,136,73,124,73)
 draw(122,61,119,33,145,8,173,6,176,28,153,61,122,61)
}
// Store the hinge in the spare UV field of all vertices on the leaf.
// Rotation uses the player's distance. Keep metal grips rigid with the glass.
export function doorkit(f,d,l,span=door){
 const b=f.b,N=b.vi,x=d*span
 let bar=.129*d
 f.front(x*.5,1.534,.014,span-.019,3.026,clear(.32),78)
 f.box(x*.5,.034,.014,span-.012,.039,.036,rail,M.METAL)
 f.box(x*.5,3.039,.014,span-.012,.026,.036,rail,M.METAL)
 for(let y of [.093,2.934])f.box(d*(span-.112),y,.01,.211,.106,.092,steel,M.METAL)
 f.box(.013*d,1.533,.005,.015,2.933,.024,0x5e716f,M.METAL)
 for(let side of [-1,1]){
  f.pole(bar,.013+side*.106,.611,1.223,.02,rail,M.METAL,.019,7)
  if(l)for(let y of [.674,1.771])f.pipe([bar,y,.013],[bar,y,.013+side*.106],.015,steel,M.METAL,.015,7)
 }
 const [X,,Z]=f.p(x,0,.014)
 for(let k=N;k<b.vi;k++){
  b.v[5*k+3]=-d*(4096+X)
  b.v[5*k+4]=4096+Z
 }
}
function facade(f,l){
 rib(f,.042,true,l)
 // Four clear sheets terminate at glass fins. The centre pair sit over
 // the doors and a short glass canopy shades the opening below.
 for(let j=0;j<24;j++){
  let a=glassEdge*(j/12-1),b=glassEdge*((j+1)/12-1)
  f.b.quad(f.p(a,3.069,0),f.p(b,3.069,0),f.p(b,crown(b)-.013,0),f.p(a,crown(a)-.013,0),clear(.476),78)
 }
 for(let d of [-1,1]){
  let w=glassEdge-door
  f.front((door+w/2)*d,1.534,0,w-.008,3.067,clear(.42),78)
  f.box(d*glassEdge,3.567,.004,.076,7.17,.139,rail,M.METAL)
  f.box(d*3.639,1.514,0,.031,3.033,.052,rail,M.METAL)
  f.box(d*6.829,.023,0,1.098,.055,.132,nickel,M.METAL)
  f.box(d*(door+3.639)*.5,3.054,0,3.639-door,.036,.09,steel,M.METAL)
  doorkit(f,d,l)
 }
 for(let x of [-3.639,0,3.639]){
  let a=f.sub(x,-.234,pi*.5),top=crown(x)-.028
  a.front(0,(top+3.11)*.5,0,.512,top-3.11,clear(.721),78)
  for(let z of [-.504,.018])f.box(x,(3.11+top)*.5,z,.034,top-3.11,.037,0x365658,M.METAL)
  for(let y of [3.662,5.483,top-.162]){
   f.box(x,y,.015,.149,.216,.116,rail,M.METAL)
   if(l===2)for(let s of [-1,1])f.box(x+.045*s,y,.074,.027,.049,.016,nickel,M.METAL)
  }
 }
 f.flat(0,3.087,-.157,7.376,1.372,clear(.651),78)
 for(let z of [.535,-.848])f.box(0,3.089,z,7.431,.041,.047,0x498384,M.METAL)
 if(l)for(let d of [-1,1]){
  f.pipe([3.546*d,3.105,.502],[3.546*d,3.671,-.019],.012,steel,M.METAL)
  f.box(3.677*d,3.082,-.153,.051,.062,1.401,steel,M.METAL)
 }
 emblem(f,l)
}
export function apple(b,l){
 const f=storeFrame(b)
 envelope(f,l)
 vault(f,l)
 facade(f,l)
 wallDisplay(f,l)
 stations(f,(q,i,d)=>counter(q,l,i,d),(q,i,d)=>potTree(q,l,i,d),q=>cubes(q,l))
}


const shades=['#fc6847','#17799b','#f2ba38','#8fc3d5','#d77551','#425a8a','#448472','#d8c7ab']
const paint=['#181b22','#eef1ef','#b76342','#466993','#95715b','#d9995a']
function rect(c,x,y,w,h,r,ink){
 c.fillStyle=ink;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function circle(c,x,y,r,col){
 c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
}
const showArt=()=>pic('local forum',577,245,(c,w,h)=>{
 const R=rng(3437)
 c.fillStyle='#fcfaf4';c.fillRect(0,0,w,h)
 // An original autumn ride at the rear of the Forum.
 circle(c,278,138,117,'#f8cc72')
 for(let k=0;k<4;k++){
  let y=153+k*19
  c.fillStyle=['#e2a754','#cf7956','#a24e43','#53726c'][k]
  c.beginPath();c.moveTo(0,h)
  for(let i=-20;i<610;i+=13)c.lineTo(i,y-29*sin(i*.01+k*2.2)-8*sin(i*.038+k))
  c.lineTo(600,h);c.fill()
 }
 c.fillStyle='#2f4650'
 for(let i=0;i<220;i++){
  let x=R()*w
  if(x>158&&x<396)continue
  let y=R.b(127,221)
  c.save();c.translate(x,y);c.rotate(R()*pi)
  c.beginPath();c.ellipse(0,0,R.b(3,15),R.b(2,5),0,0,TAU)
  c.fillStyle=R.pick(['#f49a4a','#ce6139','#dda040','#9f4732','#edb167']);c.fill();c.restore()
 }
 const line=(x,y,a,b,r,t)=>{
  c.lineWidth=r;c.strokeStyle=t;c.lineCap='round'
  c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()
 }
 for(let [x,col] of [[178,'#fff9d9'],[377,'#e9bd4c']]){
  const f='#1c393e'
  for(let t of [-43,43]){
   c.lineWidth=5;c.strokeStyle=f;c.beginPath();c.arc(x+t,192,29,0,TAU);c.stroke()
  }
  line(x+43,192,x+29,145,4,col);line(x+29,145,x+17,145,4,col)
  line(x-43,192,x-13,156,4,col);line(x-13,156,x+30,156,4,col)
  line(x+30,156,x,192,4,col);line(x,192,x-43,192,4,col)
  line(x-13,151,x,192,4,col)
  line(x-14,151,x+16,161,13,f);line(x+16,161,x+8,190,10,f)
  line(x-16,147,x-6,111,25,col);line(x-6,111,x+18,143,8,col)
  circle(c,x+2,90,12,'#884325');circle(c,x-5,83,12,f)
  line(x-16,147,x-11,174,9,f);line(x-11,174,x-26,198,8,f)
  line(x-32,198,x-23,198,5,'#ece4db')
  for(let j=0;j<3;j++)line(x-12,106+j*5,x-39-j*8,106-j*3,3,'#d14936')
 }
 textFit(c,'Palo Alto',286,53,158,62,'Script',400,'#17333a')
})
export const campaign=k=>pic('spotlight'+k,347,213,(c,w,h)=>{
 c.fillStyle=k===2?'#131e2d':'#f4f1e9';c.fillRect(0,0,w,h)
 if(k===0){
  for(let i=0;i<6;i++){
   c.save();c.translate(46+i*51,128+28*sin(i*1.14));c.rotate(-.28)
   rect(c,-26,-74,64,137,11,'#242126')
   rect(c,-23,-71,58,131,10,shades[i])
   rect(c,-19,-66,36,36,10,i%2?'#cee0cd':'#ebb994')
   for(let [x,y]of [[-10,-57],[-10,-40],[7,-48]]){
    circle(c,x,y,7.2,'#1b2225');circle(c,x-1.85,y-2,2.7,'#516275')
   }
   circle(c,6,-4,5.2,'#ffffff98')
   c.restore()
  }
 }else if(k===1){
  for(let i=0;i<5;i++){
   c.save();c.translate(36+i*69,108);c.rotate(i*.39-.8)
   rect(c,-16,-88,32,176,13,shades[i])
   rect(c,-31,-36,62,72,17,paint[(i+1)%5])
   rect(c,-28,-33,56,66,15,'#131820')
   for(let j=0;j<3;j++){
    c.beginPath();c.arc(0,0,12+j*5,-1.42,2+j*.844)
    c.strokeStyle=shades[(i+j)%5];c.lineWidth=4;c.stroke()
   }
   c.restore()
  }
 }else{
  for(let j=0;j<3;j++){
   c.save();c.translate(74+j*94,112+(j===1?-7:14))
   c.rotate((j-1)*.32)
   rect(c,-56,-78,118,158,9,'#06070b')
   rect(c,-51,-72,108,146,5,'#171825')
   for(let i=0;i<18;i++){
    c.strokeStyle=shades[(i+j*2)%8];c.lineWidth=1.8
    c.beginPath();c.ellipse(0,0,23+i*.844,47+i*.68,(i-9)*.057,0,TAU);c.stroke()
   }
   c.restore()
  }
 }
})
export function cases(q,w,l,mode){
 // Narrow product boxes and silicone cases hung from maple slats.
 const colors=[0xb36152,0x324454,0x5b817c,0xa5bcc1,0x744d41,0x33333c,0xb09c7c,0xd6c492]
 for(let j=0;j<5;j++){
  let y=.79+j*.262
  q.box(0,y,.051,w-.212,.022,.047,0xb09b89,M.METAL)
  if(!l)continue
  const n=mode===0?18:11
  for(let i=0;i<n;i++){
   let x=(i-n*.5+.5)*(w-.324)/n
   if((i*4+7*j)%31===5)continue
   let c=colors[(floor(i/3)+j*3+mode*2)%colors.length]
   q.box(x,y+.071,.114,mode===0?.113:.212,.194,.086,white,M.MATTE,23)
   q.box(x,y+.055,.162,mode===0?.085:.146,.148,.024,c,M.MATTE,23)
   if(l===2){
    q.box(x,y+.163,.088,.035,.044,.027,alum,M.METAL)
    if(mode===0)q.box(x-.019,y+.095,.176,.037,.049,.009,ink,M.MATTE,1)
    else q.front(x,y+.036,.176,.127,.051,white,M.PLA)
   }
  }
 }
}
function shelves(q,w,l,j,d){
 const c=0xc39162
 q.box(0,1.547,.017,w,1.985,.069,c,M.MAPLE)
 q.box(0,1.545,.053,w-.127,1.813,.029,0xe9cb9f,M.MAPLE)
 q.box(0,2.474,.174,w,.076,.414,oak,M.MAPLE)
 q.box(0,2.411,.213,w-.143,.036,.276,0xffefcf,M.GLOW)
 q.box(0,.593,.184,w,.083,.437,oak,M.MAPLE)
 for(let s of [-1,1])q.box(s*(w/2-.028),1.551,.167,.057,1.908,.364,oak,M.MAPLE)
 if(j===0||j===5){
  const img=campaign(j===0?(d===1?0:2):1)
  q.box(0,1.544,.222,w-.095,1.861,.199,0xedeae7,M.METAL)
  sign(q,0,1.545,.324,w-.117,1.835,img,white,'Sans',500,0,true)
 }else if(j===4){
  q.front(0,1.545,.117,w-.089,1.771,0x426343,M.MOSS)
  if(l){
   const r=rng(138744+d)
   for(let j=0;j<4;j++)for(let i=0;i<12;i++){
    let x=(i-5.5)*(w-.36)/12,y=.912+j*.417
    q.b.spray(q.p(x,y,.264+r()*.078),q.a+r.b(-.356,.32),-.111,.912,.859,r.b(-1.31,1.41),r.pick([0x587635,0x6e9245,0x445428,0x799540]),M.SHRUB,up,.986)
   }
  }
 }else if(j===2||j===3){
  cases(q,w,l,j===3?1:0)
 }else{
  for(let y of [.967,1.556,2.098]){
   q.box(0,y,.232,w-.128,.048,.402,alum,M.METAL)
   if(!l)continue
   for(let i=-5;i<=5;i++){
    const c=i%3?white:ink,x=i*.394
    if(y===1.556)q.pole(x,.222,y+.024,.223,.103,c,M.FABRIC,.104,11)
    else q.box(x,y+.161,.201,.251,.25,.19,c,M.MATTE)
   }
  }
 }
}
function wallDisplay(f,l){
 for(let d of [-1,1])for(let j=0;j<6;j++){
  const a=f.sub(d*(wall-.004),-5.482-j*4.986,d*pi*.5)
  shelves(a,4.978,l,j,d)
 }
 f.box(0,2.473,-37.593,8.987,4.586,.528,ink,M.METAL)
 sign(f,0,2.475,-37.325,8.964,4.533,showArt(),0xe2ded4,'Sans',540,0,true)
 for(let d of [-1,1]){
  f.box(d*5.354,1.447,-37.746,1.509,2.873,.259,0xeae3d9,M.METAL)
  f.box(d*5.354,1.407,-37.599,1.438,2.731,.039,0xc7c2b7,M.LIMESTONE)
  f.pole(d*4.781,-37.522,.882,.721,.019,steel,M.METAL)
 }
}


const displayArt=i=>pic('display'+i,i<3?124:188,121,(c,w,h)=>{
 let g=c.createLinearGradient(0,13,w,128)
 const pal=[['#904228','#ecbb66','#fff998'],['#1f4a57','#85b1a2','#add3d2'],['#56294c','#d0737e','#c69a4e'],['#19184b','#3b57ca','#75daf6'],['#0c3031','#197670','#6fcdda']][i]
 g.addColorStop(0,pal[1]);g.addColorStop(1,pal[0])
 c.fillStyle=g;c.fillRect(0,0,w,h)
 for(let j=0;j<5;j++){
  let y=h*(.38+j*.14)
  c.beginPath();c.moveTo(-10,h)
  for(let k=0;k<=w+12;k+=4)c.lineTo(k,y-29*sin(k*.026+j*.645)-12*cos(k*.059+j*.643))
  c.lineTo(w+10,h);c.fillStyle=pal[2-j%3];c.fill()
 }
 circle(c,w*.672,20,14,pal[2])
})
const black=0x151821
function tilt(q,x,z,w,h,y,a,d,uv,l,c=nickel){
 q.beam([x,y,z],[x,y+h*cos(a),z-h*sin(a)],d,w,c,M.METAL)
 // Frame.beam's cross section runs across X for a tilt about X.
 const front=q.sub(0,.006+d*.5)
 const p2=(dx,t)=>front.p(x+dx*w*.5,y+t*h*cos(a)+.5*d*sin(a),z-t*h*sin(a))
 q.b.quad(p2(-1,0),p2(1,0),p2(1,1),p2(-1,1),black,M.MATTE)
 const on=q.sub(0,.011+d*.501)
 const px=(dx,t)=>on.p(x+dx*w*.5,y+t*h*cos(a)+.5*d*sin(a),z-t*h*sin(a))
 q.b.quad(px(-.929,.069),px(.929,.069),px(.929,.954),px(-.929,.954),0xc6bbc3,M.LIT,null,uv)
}
export function device(q,l,product,s){
 if(!l)return
 let c=[0xaab1af,0x969797,0x393441,0x59647d,0xc4b489][s%5]
 if(product<=1){
  const pad=product===1,w=pad?.199:.079,h=pad?.265:.157
  q.box(0,.009,0,w*.831,.017,.096,nickel,M.METAL)
  q.box(0,.058,-.024,.036,.084,.035,porcelain,M.MATTE)
  tilt(q,0,.044,w,h,.019,.468,.008,displayArt(s%3),l,c)
  if(l===2&&pad)q.pipe([w*.604,.007,-.027],[w*.604,.007,.143],.006,white,M.MATTE)
 }else if(product<=3){
  const mac=product===2,w=mac?.356:.461
  if(mac){
   q.box(0,.009,0,w,.019,.242,c,M.METAL)
   q.box(0,.019,.044,w*.395,.002,.081,tint(c,.92),M.METAL)
   q.flat(0,.02,-.053,.288,.104,0x222024)
   if(l===2)for(let k=0;k<5;k++)q.flat(0,.021,-.09+k*.019,.292,.001,steel)
   tilt(q,0,-.111,w,.218,.017,.332,.009,displayArt(3+s%2),l,c)
  }else{
   q.box(0,.009,-.016,.183,.014,.151,nickel,M.METAL)
   q.box(0,.121,-.074,.098,.238,.018,c,M.METAL)
   tilt(q,0,-.033,w,.284,.118,.061,.023,displayArt(3+s%2),l,c)
   q.box(0,.006,.158,.267,.012,.105,alum,M.MATTE)
   q.box(.191,.012,.151,.061,.024,.108,white,M.METAL)
  }
 }else{
  for(let i=-1;i<=1;i++){
   let t=q.sub(i*.108,0)
   t.box(0,.012,.004,.097,.022,.136,ash,M.MATTE)
   t.box(0,.054,.001,.061,.093,.069,c,M.FABRIC)
   t.box(0,.071,.038,.052,.057,.012,black,M.METAL)
   if(l>1)t.ring(0,.072,.044,.015,.015,.006,0x5ce396,M.GLOW)
  }
 }
 if(l===2){
  q.box(-.173,.004,.13,.084,.006,.071,white,M.PLA)
  for(let j=0;j<4;j++)q.flat(-.173,.0072,.111+j*.008,.068,.0026,steel)
  q.pipe([0,.012,-.031],[0,.012,-.262],.003,alum,M.METAL,.004,4)
 }
}
function counter(t,l,row,lane){
 const c=row%2?0xe2bc88:oak
 t.box(0,.819,0,1.306,.091,3.313,c,M.MAPLE)
 for(let s of [-1,1]){
  t.box(0,.392,s*1.536,1.237,.796,.127,c,M.MAPLE)
  t.box(0,.043,s*1.536,1.218,.066,.115,0x77614d,M.MAPLE)
 }
 t.box(0,.732,0,.963,.156,3.128,0xc19e78,M.MAPLE)
 if(!l)return
 const type=[[0,0,1],[1,2,3],[4,1,2],[2,2,4]][row][lane+1]
 let n=type===0?6:type===1?5:4
 for(let s of [-1,1])for(let i=0;i<n;i++){
  let u=t.sub(.354*s,((i+.5)/n-.5)*2.981,-s*pi*.5,.866)
  device(u,l,type,i+(s+1)*2+row)
 }
 t.flat(0,.866,0,.072,2.819,0xb08a65,M.MAPLE)
 if(l===2)for(let i=-4;i<5;i++)t.flat(0,.867,i*.305,.042,.124,0x946844,M.MAPLE)
}


function potTree(q,l,i,s){
 // The interior trees grow out of circular leather benches.
 const R=rng(i*729.64+s*732),N=l===2?32:15
 q.pole(0,0,.015,.068,.638,0x675441,M.METAL,.661,N)
 q.pole(0,0,.076,.348,.734,white,M.LIMESTONE,.882,N)
 q.pole(0,0,.421,.186,.886,white,M.LIMESTONE,.894,N)
 q.pole(0,0,.604,.109,.946,0xaf7547,M.FABRIC,.936,N)
 q.pole(0,0,.714,.003,.558,0x34251b,M.SOIL,.559,N)
 const sway=R.b(-.175,.175)
 q.pipe([0,.709,0],[sway*.621,2.223,.047],.093,0x58412b,M.BARK,.077,7)
 q.pipe([sway*.621,2.223,.047],[sway,3.875,0],.078,0x735235,M.BARK,.034,7)
 for(let k=0;k<6;k++){
  let a=k*TAU/6,y=R.b(2.117,2.665)
  q.pipe([sway*.726,y,.037],[cos(a)*.743,3.571,sin(a)*.743],.037,0x664a34,M.BARK,.016,5)
 }
 q.b.ball(q.p(0,3.816,0),1.107,1.212,1.134,0x43582e,M.MOSS,9,7)
 if(!l)return
 const leaves=[0x466028,0x5c7136,0x648345,0x6b843a,0x798844,0x526922]
 const n=l===2?98:37
 for(let k=0;k<n;k++){
  let a=k*2.3998,d=(k+.5)/n*2-1,r=Math.sqrt(1-d*d)
  let x=cos(a)*r,z=sin(a)*r
  const p=q.p(x*1.03,3.803+d*1.172,z*1.054)
  let normal=unit(-x,d+.236,-z)
  q.b.spray(p,a+pi/2,-d*.94,l===2?.861:1.323,l===2?.798:1.316,a,R.pick(leaves),M.OAK,normal,.8+.212*d,k%2)
 }
}
function cubes(q,l){
 q.box(0,.204,0,.564,.421,.58,0xd9aa76,M.MAPLE)
 q.box(0,.425,0,.586,.052,.597,oak,M.MAPLE)
 q.front(0,.221,.292,.221,.063,0xa9743f,M.MAPLE)
 q.box(0,.056,0,.514,.091,.515,0x624b3a,M.MAPLE)
}
