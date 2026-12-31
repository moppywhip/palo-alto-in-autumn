// A shallow splay either side of the stage conceals the organ chambers.
// Cut a pointed leaf pattern out of the grille, with a dark screen set
// back behind it and a carved stone reflector for the uplights.
import {M,TAU,abs,hypot} from './palette.js'
import {pic} from './atlas.js'
import {house,wingPanel} from './uniTheatreWalkHousePlan.js'
import {plaster,honey,gild,bronze} from './uniTheatreWalkDecor.js'
const sides=[-1,1],metal=M.METAL,cast=M.STUCCO
const stone=0xe8c497,panel=0xcf9c6b,shaft=0xebb370,amber=0xb77b40,brown=0x674026
const {half,start,wing,face}=house

function fret(){
 return pic('221 pierced organ screen',374,434,(g,w,h)=>{
  const leaf=(x,y,v)=>{
   g.save();g.translate(x,y)
   for(let s of sides){
    g.save();g.scale(s,1)
    g.fillStyle='#a86d33'
    g.beginPath();g.moveTo(0,-54);g.bezierCurveTo(23,-39,47,-13,48,23)
    g.lineTo(41,34);g.bezierCurveTo(29,28,22,-5,0,-18);g.closePath();g.fill()
    g.strokeStyle='#673e2f';g.lineWidth=4;g.stroke()
    g.strokeStyle=v?'#ecab59':'#f9cc7a';g.lineWidth=8
    g.beginPath();g.moveTo(0,-47);g.bezierCurveTo(21,-37,39,-1,41,20);g.stroke()
    g.strokeStyle='#fff1b9';g.lineWidth=2.4;g.stroke()
    g.fillStyle='#e1a34d';g.beginPath();g.ellipse(15,-5,4,12,-.323,0,TAU);g.fill()
    for(let [x,y]of [[8,-33],[21,-14],[33,9]]){
     g.fillStyle='#ffe7a0';g.beginPath();g.ellipse(x,y,4,6,-.555,0,TAU);g.fill()
    }
    g.restore()
   }
   g.beginPath();g.moveTo(0,5);g.bezierCurveTo(13,35,20,29,0,58)
   g.bezierCurveTo(-17,34,-16,30,0,5);g.fillStyle='#d9a654';g.fill()
   g.fillStyle='#fce8aa';g.beginPath();g.ellipse(0,31,4,11,0,0,TAU);g.fill()
   g.restore()
  }
  for(let j=-1;j<=5;j++)for(let i=-1;i<=4;i++)leaf((i+.5)*w/4,j*h/4,(i+j)%2)
 })
}
function crest(){
 return pic('221 carved palm',273,348,(g,w,h)=>{
  g.translate(w*.5,h)
  for(let s of sides){
   g.save();g.scale(s,1)
   for(let [u,c]of [[0,'#704328'],[9,'#ca8544'],[14,'#edb565'],[23,'#8b532c'],[32,'#c6884c']]){
    g.beginPath();g.moveTo(-1,-h+u+4)
    g.bezierCurveTo(47,-284+u,132-u,-253+u,132-u,-178)
    g.lineTo(132-u,0);g.lineTo(-1,0);g.fillStyle=c;g.fill()
   }
   for(let i=0;i<7;i++){
    const x=38+i*7,y=124+i*16,r=.31+i*.071
    g.beginPath();g.moveTo(7,-81);g.bezierCurveTo(x-41,-y+42,x+16,-y+24,x,-y-13)
    g.bezierCurveTo(x+39,-y+17,x,-y+86,7,-75)
    g.fillStyle=i%2?'#c08145':'#e6a75c';g.fill()
    g.strokeStyle='#835631';g.lineWidth=5;g.stroke()
    g.fillStyle='#ffd184';g.beginPath();g.ellipse(x-1,-y,7,18,-r,0,TAU);g.fill()
   }
   g.strokeStyle='#fcba69';g.lineWidth=9
   g.beginPath();g.moveTo(0,-42);g.bezierCurveTo(31,-58,56,-86,76,-59)
   g.bezierCurveTo(103,-22,49,-9,45,-41);g.stroke()
   g.restore()
  }
  for(let [y,w,h,c]of [[-171,24,88,'#965c30'],[-155,18,82,'#ffd891'],[-105,26,21,'#70462c'],
   [-94,23,24,'#d89b4e'],[-98,13,16,'#fac075'],[-53,17,23,'#9a6334'],[-56,11,18,'#eca74d']]){
   g.fillStyle=c;g.beginPath();g.ellipse(0,y,w,h,0,0,TAU);g.fill()
  }
  g.fillStyle='#b0723d';g.fillRect(-104,-14,208,14)
  g.fillStyle='#fac475';g.fillRect(-99,-8,198,4)
 })
}

function mosaic(){
 return pic('221 plaster scroll',294,212,(g,w,h)=>{
  g.fillStyle='#ebd5b6';g.fillRect(0,0,w,h);g.translate(w*.5,0)
  for(let s of sides){
   g.save();g.scale(s,1)
   for(let j=0;j<5;j++){
    const x=18+j*25
    g.strokeStyle='#a58a70';g.lineWidth=5
    g.beginPath();g.moveTo(0,198);g.bezierCurveTo(x*1.3,153,x*.174,11,x,15)
    g.bezierCurveTo(x+37,27,x+4,87,x,49);g.stroke()
    g.fillStyle='#b49a7c';g.beginPath();g.ellipse(x,38,6,9,.74,0,TAU);g.fill()
   }
   g.restore()
  }
  g.fillStyle='#96745e';g.beginPath();g.ellipse(0,122,11,37,0,0,TAU);g.fill()
 })
}

function reflector(q){
 q.box(0,.511,.265,.796,1.059,.574,plaster,cast,31)
 q.box(0,.119,.29,.891,.227,.646,stone,cast,31)
 const p=(s,w,h,d)=>q.p(s*w,h,d)
 let y=.776,w=.419,v=.557
 for(let [Y,W,V]of [[1.346,.353,.48],[1.511,.343,.53],[2.498,1.017,.902],[2.614,1.072,.94]]){
  q.b.quad(p(-1,w,y,v),p(1,w,y,v),p(1,W,Y,V),p(-1,W,Y,V),plaster,cast)
  for(let s of sides){
   const a=s>0?v:-.024,b=s<0?v:-.024,A=s>0?V:-.024,B=s<0?V:-.024
   q.b.quad(p(s,w,y,a),p(s,w,y,b),p(s,W,Y,B),p(s,W,Y,A),plaster,cast)
  }
  if(Y===2.498)q.b.quad(p(-1,w,y,v+.007),p(1,w,y,v+.007),p(1,W,Y,V+.007),p(-1,W,Y,V+.007),
   0xffefd4,M.SIGN,null,mosaic())
  y=Y;w=W;v=V
 }
 q.box(0,2.657,.471,2.241,.134,.997,plaster,cast,61)
 q.box(0,2.809,.471,2.193,.199,.948,0xa88769,cast,29)
 q.box(0,3.037,.471,2.322,.092,1.022,plaster,cast,61)
 q.flat(0,3.088,.512,2.157,.83,0x321f1a,metal)
 for(let i=-2;i<=2;i++)for(let s of sides){
  const a=i*.413
  q.beam([a-.204*s,2.735,.954],[a+.203*s,2.994,.954],.056,.055,plaster,cast)
  q.disk(a+.192*s,2.867,.979,.038,.062,plaster,cast,6)
 }
 for(let x of [-.802,-.409,0,.409,.802])q.box(x,3.103,.609,.25,.056,.184,0xffc388,M.GLOW,17)
}

function pipe(q){
 q.pole(0,.188,2.665,.326,.19,bronze,metal,.184,9)
 q.pole(0,.188,2.991,6.956,.143,shaft,cast,.106,10,false)
 q.pole(0,.188,9.946,.357,.104,gild,cast,.253,10)
 for(let [y,r,h,c]of [[3.003,.17,.082,honey],[3.127,.157,.063,gild],[9.665,.136,.067,honey],[9.853,.143,.061,gild],[10.276,.247,.079,honey]]){
  q.pole(0,.188,y,h,r,c,metal,r,9,false)
 }
 q.front(0,10.072,.391,.41,.591,0xfed18a,M.SIGN,crest())
}
function pilaster(q){
 q.box(0,6.366,.088,.758,7.361,.285,panel,cast,29)
 q.box(0,2.876,.119,.774,.373,.323,amber,cast,29)
 q.box(0,9.947,.126,.79,.522,.352,honey,cast,29)
 for(let i=-3;i<=3;i++){
  q.box(i*.103,6.409,.238,.052,6.698,.043,shaft,cast,13)
  q.front(i*.103+.037,6.409,.243,.018,6.698,brown,cast)
 }
 q.front(0,9.98,.32,.765,.813,0xffd9a8,M.SIGN,crest())
}
function crown(q){
 const W=6.526
 for(let [y,w,h,z,d,c]of [[10.281,W,.167,.161,.518,amber],[10.413,W-.121,.076,.146,.416,shaft],
  [10.67,W-.119,.486,.089,.329,panel],[10.984,W,.114,.144,.49,shaft]]){
  q.box(0,y,z,w,h,d,c,cast,61)
 }
 const uv=crest()
 for(let i=-8;i<=8;i++)q.front(i*.368,10.67,.263,.335,.431,0xfedbb0,M.SIGN,uv)
 for(let i=-2;i<=2;i++){
  const x=i*(abs(i)===1?1.494:1.356),h=abs(i)===2?1.137:i?1.453:2.237
  q.front(x,11.014+h*.5,.147,i?1.091:1.521,h,0xffedbd,M.SIGN,uv)
  q.box(x,11.122,.158,i?1.077:1.623,.229,.201,amber,cast,61)
  q.box(x,11.207,.199,i?1.133:1.641,.076,.224,shaft,cast,61)
 }
 for(let s of sides)for(let x of [.906,2.111]){
  const h=x>1.5?1.461:1.793
  q.box(s*x,11.016+h*.5,.118,.124,h,.137,gild,cast,29)
  q.pole(s*x,.118,10.973+h,.203,.13,shaft,cast,.068,7)
 }
}

function grille(q){
 for(let x of [-1.733,0,1.733]){
  const w=x?1.697:1.949
  q.box(x,6.492,.011,w,7.616,.1,0x281e26,M.FABRIC,29)
  q.box(x,6.528,.064,w,.075,.079,honey,metal,29)
  const uv=fret()
  for(let j=0;j<4;j++)q.front(x,3.766+j*1.844,.082,w,1.845,0xffe4ab,M.SIGN,uv)
  for(let s of sides)q.box(x+s*(w/2-.034),6.521,.079,.051,7.474,.075,honey,metal,13)
 }
 for(let s of sides){
  pilaster(q.sub(s*2.877,.057))
  pipe(q.sub(s*.938,.053))
 }
 crown(q)
 reflector(q.sub(0,.097))
}

export function screens(f){
 for(let s of sides){
  const w=hypot(half-wing,face-start),a=wingPanel(f,s)
  const p=a.sub(s*.528,0)
  p.box(0,6.949,-.167,w+.067,14.442,.339,plaster,cast,13)
  p.box(0,1.36,.045,w+.024,2.839,.094,0xd3ab86,cast,13)
  p.box(0,2.753,.067,w+.02,.191,.159,honey,cast,29)
  p.box(0,2.633,.086,w+.018,.044,.123,0x995b43,cast,13)
  grille(a.sub(0,.095))
 }
}
