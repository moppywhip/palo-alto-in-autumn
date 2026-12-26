import {Frame,segment,edge,unit,up} from './mesh.js'
import {pi,TAU,cos,sin,atan2,abs,round,floor,hypot,clamp,max,min,rng,M,blend,tint,cream,rail,coal,gold,brick} from './palette.js'
import {hip,gable} from './house.js'
import {upperWindow} from './shop.js'
import {sign,pic,textFit} from './atlas.js'
import {greens,blooms,bush,pots,bed,tuft} from './garden.js'
const stucco=0xf4e6c9, pale=0xfff4dc, ochre=0xca9a67, brown=0x624032,terr=0xb95c3e,paint=0x1c533d
export const towerPos=[-445.44,963.04,1.751]
function academicWindows(t,X,Y,width,level,arched=false){
 let pairs=max(1,round(width/1.057)),w=width/pairs
 for(let j=0;j<pairs;j++){
  let f=t.sub(X+(j-(pairs-1)*.5)*w,0)
  upperWindow(f,0,Y,w-.114,2.17,0x765243,arched?2:1,level,0x93a4ab)
  if(level===2)for(let y of [Y-.625,Y+.539]){
   f.front(0,y,.097,w-.125,.024,brown)
   f.front(0,Y,.099,.028,2.095,brown)
  }
 }
 t.box(X,Y-1.22,.098,width+.25,.134,.28,0xedd4ae,M.STONE,61)
 t.box(X,Y+1.24,.085,width+.31,.137,.263,pale,M.STUCCO,61)
}
export function school(b,record,level){
 const [id,kind,h,rise,p,iz,ds,visible,tag,plan]=record
 const r=rng(id*1.55)
 const c=r.pick([0xe2c69c,0xe1c9a8,0xebd5b3,0xe7d9bc,0xe2cbae,0xdac8a8])
 const roof=r.pick([0xae5136,0xbd6045,0xa85b40,0xbc6442])
 const exterior=[59415,65284,63582,59413,65394,51562].includes(id)
 const H=exterior?max(h,7.84):h
 b.poly([p],H,0x9c6952,M.ROOF)
 for(let i=0;i<p.length/2;i++){
  let e=edge(p,i),w=e.w,f=new Frame(b,e.cx,e.cz,e.a)
  f.front(0,H*.5,0,w,H,c,M.STUCCO,null,[.718,.718,1,1])
  if(w<1.3)continue
  f.box(0,.328,.06,w,.438,.179,0xbea683,M.STONE,29)
  f.box(0,H-.086,.092,w+.12,.265,.313,pale,M.STUCCO,61)
  if(w<3.8)continue
  let n=max(1,round(w/5.47))
  const rows=max(1,round(H/4.26)),dy=H/rows
  for(let j=0;j<n;j++){
   let x=((j+.5)/n-.5)*w
   let front=j===floor(n/2)&&w>12
   for(let k=0;k<rows;k++){
    let Y=dy*(k+.532)
    if(k===0&&front){
     f.box(x,1.576,.073,2.56,2.906,.229,brown,M.PLANK,29)
     for(let s of [-1,1]){
      f.front(x+s*.585,1.702,.204,1.03,2.38,0x818a87,M.WINDOW,[0,0,1,1])
      f.box(x+s*.166,1.291,.245,.045,.38,.076,gold,M.METAL,29)
     }
     f.box(x,3.024,.537,3.34,.155,1.24,terr,M.TILE)
    }else if(level>0&&w>4.5)academicWindows(f,x,Y,min(w/n-1.34,3.025),level,false)
    else f.front(x,Y,.078,min(3,w/n*.67),1.99,0x718388,M.WINDOW,[0,0,1,1])
   }
  }
  if(w>20&&level>=1){
   for(let j=0;j<=n;j++){
    let x=(j/n-.5)*w
    f.box(x,1.807,1.943,.402,3.372,.402,pale,M.STUCCO)
    f.box(x,.417,1.943,.525,.614,.525,0xb09c83,M.STONE)
   }
   f.box(0,3.579,1.135,w+.495,.246,2.594,terr,M.TILE)
  }
 }
 if(plan){
  let[a,...blocks]=plan
  blocks.forEach(([x,z,w,d],i)=>{
   let f=new Frame(b,x,z,a)
   hip(f,w,d,H+.13-i*.044,clamp(min(w,d)*.209,1.22,3.88),roof,pale,level)
  })
 }
}
// Build an actual opening through the wall. Triangles cover the spandrels
// and the curved soffit joins both faces of the arcade.
export function spandrel(f,x,y,z,w,h,depth,col,seg=12){
 const r=w*.5
 for(let j=0;j<seg;j++){
  let a=pi*j/seg,t=pi*(j+1)/seg
  let x1=x+r*cos(a),x2=x+r*cos(t),y1=y+r*sin(a),y2=y+r*sin(t)
  f.b.quad(f.p(x2,y2,z),f.p(x1,y1,z),f.p(x1,y+h,z),f.p(x2,y+h,z),col,M.STUCCO)
  f.b.quad(f.p(x1,y1,z-depth),f.p(x2,y2,z-depth),f.p(x2,y+h,z-depth),f.p(x1,y+h,z-depth),col,M.STUCCO)
  f.b.quad(f.p(x1,y1,z-depth),f.p(x1,y1,z),f.p(x2,y2,z),f.p(x2,y2,z-depth),tint(col,.806),M.STUCCO)
 }
}
function bell(b,f,level){
 const w=5.12
 f.box(0,7.884,0,w,15.75,w,stucco,M.STUCCO)
 const r=1.14,span=1.062,height=3.612
 const top=15.72+height
 for(let j=0;j<4;j++){
  const q=f.sub(0,0,j*pi/2).sub(0,w/2)
  for(let s of [-1,1]){
   q.box(s*(w/2-.401),18.026,-.323,.802,4.65,.647,stucco,M.STUCCO)
   q.pole(s*.58,0,15.653,3.841,.132,pale,M.STONE,.101,10)
   q.box(s*.58,19.321,-.09,.291,.32,.334,pale)
   q.box(s*.58,19.533,-.098,.422,.138,.424,pale)
   q.arch(s*.481,11.625,.011,.531,1.783,0x72513d)
   q.ring(s*.481,13.16,.024,.265,.263,.063,0xe3c6a5)
   q.front(s*.481,12.364,.018,.534,1.47,0xb6744e,M.FENCE,[0,0,1,2])
   q.box(s*.481,11.559,.042,.723,.102,.165,pale,M.STONE)
  }
  for(let i=0;i<3;i++)spandrel(q,(i-1)*1.17,top,.018,1.18,1.072,.62,stucco,11)
  q.box(0,15.666,.071,3.78,.172,.322,0xbb8358,M.STONE)
  q.box(0,15.779,.097,3.733,.105,.368,pale,M.STONE)
  q.box(0,20.663,-.214,3.661,.56,.435,stucco,M.STUCCO)
  q.box(0,21.204,-.209,w,.583,.461,stucco,M.STUCCO)
  for(let j=-3;j<=3;j++)q.ring(j*.498,20.49,.029,.151,.157,.038,0xb4a082)
  if(level>0)for(let j=-9;j<=9;j++){
   q.box(j*.257,21.573,.076,.138,.315,.159,0xc39362)
   q.box(j*.257,21.776,.11,.152,.097,.267,pale)
   if(abs(j)<7)q.box(j*.243,15.497,.031,.097,.197,.152,0xdcb584)
  }
 }
 f.box(0,21.697,0,w+.198,.389,w+.198,0xdbc297,M.STONE)
 f.box(0,21.905,0,w+.445,.137,w+.445,brown)
 f.box(0,22.06,0,w+.56,.19,w+.56,terr,M.TILE)
 hip(f,w+.11,w+.12,22.145,.541,terr,0xaa7256,1)
}
function entrance(f,level){
 let r=rng(290)
 f.box(0,4.452,.143,4.665,8.535,.462,pale,M.STUCCO)
 for(let i=0;i<26;i++){
  let x1=(i/26-.5)*4.66,x2=x1+4.66/26
  const y=x=>8.728+1.322*(.42+.58*cos(x*pi/2.33))+.44*Math.abs(x/2.33)
  f.b.quad(f.p(x1,8.72,.363),f.p(x2,8.72,.363),f.p(x2,y(x2),.363),f.p(x1,y(x1),.363),pale,M.STUCCO)
  f.beam([x1,y(x1),.394],[x2,y(x2),.394],.115,.166,0xf6ebd2)
 }
 f.ball(0,10.24,.353,.204,ochre,M.STONE,.242)
 f.box(0,2.373,.425,3.154,3.761,.225,0xab6b3b,M.STONE)
 f.box(0,1.937,.552,2.451,2.988,.172,0x442b27,M.PLANK)
 for(let s of [-1,1]){
  const x=s*.566
  f.box(x,1.96,.655,1.075,2.798,.143,brown,M.PLANK)
  f.front(x,2.093,.732,.832,1.91,0x525b50,M.GLASS)
  f.box(x,1.627,.75,.991,.097,.081,0xcc9854,M.METAL)
  f.box(s*.178,1.505,.784,.046,.481,.115,gold,M.METAL)
  let j=0
  for(let y=.58;y<4;y+=.309)f.box(1.414*s,y,.566,j++%2?.394:.49,.289,.362,r.pick([0xbe8b59,0xc99164,0xb98155,0xcfa376]),M.STONE)
  f.arch(s*.768,5.385,.409,1.325,2.343,0x422f21)
  f.arch(s*.768,5.472,.418,1.166,2.17,0x385260)
  f.front(s*.768,6.223,.434,1.086,1.502,0x938774,M.FENCE,[0,0,1,1.41])
  f.ring(s*.768,7.061,.446,.67,.666,.09,0xcda179)
 }
 for(let y of [4.29,4.537,5.153])f.box(0,y,.52,3.737,.159,.529,0xe6c08c,M.STONE)
 f.front(0,3.779,.763,2.89,.423,0xb97342)
 sign(f,0,3.794,.775,2.71,.294,'PALO ALTO HIGH SCHOOL',0xffe4b4,'Fraunces',710,7,false,true)
 for(let j=0;j<4;j++)f.box(0,.144+j*.135,1.87-j*.326,4.99,.172,1.133,0xd5c2a6,M.STONE)
 for(let s of [-1,1]){
  f.box(2.534*s,.347,1.344,.444,.577,2.093,0xbeaa8e,M.STONE)
  if(level===2)pots(f,2.49*s,2.441,r,2,1.166,0xc44929,.424)
 }
}
export function tower(b,level){
 const f=new Frame(b,...towerPos)
 const roof=0xaf573a
 const r=rng(13864)
 // Redwood and stucco administration building. Tower centre from survey (-444.7,946.9).
 f.box(-3,4.371,-8.98,69.1,8.677,17.975,stucco,M.STUCCO)
 f.box(-3,.527,.062,69.323,.92,.209,0xdcc5a7,M.STONE,29)
 hip(f.sub(-3,-8.97),69.33,18.1,8.759,4.493,roof,pale,level)
 for(let j of [-27.7,22.1]){
  let q=f.sub(j,4.825)
  q.box(0,4.3,0,9.55,8.561,19.937,stucco,M.STUCCO)
  hip(q,9.85,20.158,8.62,3.826,roof,pale,level)
  for(let i of [-1,1]){
   let t=q.sub(i*4.784,0,i<0?pi/2:-pi/2)
   for(let x of [-7.12,-2.4,2.4,7.12])for(let y of [2.6,6.537])academicWindows(t,x,y,2.846,level)
   t=q.sub(0,9.98)
   for(let y of [2.6,6.537])academicWindows(t,i*2.236,y,2.643,level)
  }
 }
 for(let x of [-20.785,-10.35,-5.484,5.193,9.873,14.48])for(let y of [2.63,6.5]){
  academicWindows(f,x,y,2.463,level)
 }
 for(let i of [-1,1]){
  const q=f.sub(-3+i*34.556,-8.96,i<0?pi/2:-pi/2)
  for(let j=0;j<3;j++)for(let y of [2.6,6.5])academicWindows(q,(j-1)*4.736,y,2.88,level)
 }
 const back=f.sub(-3,-17.993,pi)
 for(let j=-6;j<=6;j++)for(let y of [2.637,6.588])academicWindows(back,j*5.08,y,2.86,level)
 bell(b,f.sub(-16.01,2.279),level)
 entrance(f,level)
 if(level<1)return
 f.flat(0,.167,17.64,4.34,35.64,0xb26952,M.BRICKWALK)
 f.flat(-2.27,.176,17.64,.116,35.64,0xd7b487,M.STONE)
 f.flat(2.27,.176,17.64,.116,35.64,0xd7b487,M.STONE)
 for(let i of [-1,1]){
  for(let j=0;j<5;j++){
   let x=i*(3.25+j*2.62)
   f.box(x,1.12,3.791,.096,2.082,.092,coal,M.METAL)
   f.box(x,.385,3.796,2.62,.531,.362,0xe1cbad,M.STONE)
  }
  f.box(i*8.46,.72,3.794,13.1,.061,.061,rail)
  f.box(i*8.46,2.013,3.794,13.1,.062,.064,rail)
  if(level===2)for(let j=0;j<83;j++)f.box(i*(1.998+j*.158),1.417,3.785,.027,1.481,.026,rail)
  bed(f,8.75*i,.139,4.512,11.79,1.283,level,r)
  for(let j=0;j<3;j++){
   const x=i*(5.6+j*4.05)
   tuft(f,x,.154,6.18,2,1.148,0x8c7645,r)
   bush(f,x+.704,.147,6.247,.789,.658,0x777f32,r,level,r.pick(blooms))
  }
  for(let j=0;j<2;j++){
   let x=i*(5.472+j*2.286)
   f.box(x,.579,25.261,1.92,.178,.587,0xd3b996,M.STONE)
   for(let y of [-.688,.688])f.box(x+y,.331,25.26,.336,.39,.519,0xd9c3a5,M.STONE)
  }
  f.pole(i*1.89,26.827,.16,1.16,.071,paint,M.METAL)
  f.pole(i*1.89,26.827,1.052,.128,.079,0xe7ce89)
 }
 for(let [x,z] of [[-5.324,9.42],[5.274,8.31],[-19.257,14.48],[14.62,11.183]]){
  f.pole(x,z,.133,3.566,.165,0x726451,M.BARK,.106,8)
  for(let j=0;j<5;j++){
   let a=j*TAU/5,A=x+cos(a)*1.07,B=z+sin(a)*1.07
   f.pipe([x,1.902,z],[A,3.63,B],.085,0x726451,M.BARK,.038,6)
   bush(f,A,2.741,B,1.871,r.b(2.618,3.76),r.pick([0x8a913c,0x789238,0x7e9749]),r,level)
  }
 }
 // Flag and marker at the front lawn
 f.pole(12.4,14.264,.145,13.47,.084,0xafa89c,M.METAL,.046,10)
 f.ball(12.4,13.611,14.264,.119,gold,M.METAL)
 const flag=f.sub(12.4,14.264,.28)
 for(let i=0;i<16;i++){
  const x=i*.159,t=(i+1)*.159
  function p(x,y){return flag.p(x,13.436-y-x*.099,.217*sin(x*4.65))}
  for(let j=0;j<13;j++){
   let y=j*.107
   b.quad(p(x,y),p(t,y),p(t,y+.107),p(x,y+.107),j<7&&i<7?0x313c60:j%2?pale:0xa62c24,M.FABRIC)
  }
 }
 schoolPlaque(f.sub(-8.494,26.345),level,1.03)
}
export function schoolPlaque(f,level,scale=1){
 const r=rng(326)
 for(let i of [-1,1]){
  f.box(3.17*i,1.12,0,.545,2.04,.64,0xdfc9a3,M.STUCCO)
  f.box(3.17*i,2.205,0,.701,.212,.715,0xb66948,M.TILE)
 }
 f.box(0,1.158,0,6,1.542,.255,0x164337,M.PLANK)
 for(let side of [0,pi]){
  let q=f.sub(0,0,side)
  for(let y of [.487,1.835])q.front(0,y,.138,5.72,.019,0xefcc8c)
  sign(q,0,1.329,.151,5.48,.653,'Palo Alto High School',0xfff3d3,'Fraunces',580,1,false,true)
  sign(q,0,.776,.151,3.134,.253,'HOME OF THE VIKINGS',0xe5c48e,'Sans',650,13)
 }
 if(level>0)bed(f,0,.129,.54,6.781,.697,level,r,0xf9d682)
}
