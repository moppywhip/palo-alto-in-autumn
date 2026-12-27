// Twin gate piers at the east end of the Arboretum. Model each as
// four corner piers sharing a groin vault. Do not fill the footprint.
// Local positive Z looks back towards the bridge.
import {M,pi,TAU,cos,sin,atan2,mix,abs,round,min,max,rng,tint} from './palette.js'
import {Frame,segment,up,normal,sub} from './mesh.js'
import {wall} from './pathPaving.js'
import {tuft,bush,greens} from './garden.js'

const angle=atan2(-.423,1)-pi*.5
const sites=[[-474.618,36.643,1],[-465.851,56.993,-1]]
const sand=0xc7ac7f,body=0xd1bb93,faint=0xe3ceaa,earth=0x8c7358,dust=0xb09a7d,red=0x9e5038
const R=.967,spring=3.582,H=7.707,corner=2.277,k=1.527
const place=(x,z,b)=>new Frame(b,x,z,angle,.17)
for(let [x,z] of sites){
 const f=place(x,z,null)
 for(let i=0;i<4;i++){
  const q=f.sub(0,0,pi*i*.5)
  const p=(X,Z)=>{const [u,,v]=q.p(X,0,Z);return [u,v]}
  wall(p(1.065,1.021),p(2.22,1.021),.096)
  wall(p(1.026,1.052),p(1.026,2.228),.096)
  wall(p(1.039,2.221),p(2.22,2.221),.123)
  wall(p(2.22,1.042),p(2.22,2.221),.123)
 }
}
// Shape the figures as a very low relief in the stone panels.
// Small details and folds are inferred from sidewalk views.
function relief(f,l,flip){
 const dark=0x9e886e,stone=0xc3aa87
 for(let s of [-1,1]){
  f.beam([0,6.982,.021],[s*.548,6.031,.021],.107,.051,dust,M.STONE)
  f.beam([s*.548,6.031,.021],[0,5.263,.021],.107,.051,dust,M.STONE)
 }
 f.ball(0,6.327,.056,.279,stone,M.STONE,.394,.115,9)
 f.ball(0,6.738,.067,.177,dark,M.STONE,.204,.086,8)
 f.ball(0,6.713,.137,.129,body,M.STONE,.156,.082,9)
 f.ball(0,6.696,.213,.027,faint,M.STONE,.033,.021,5)
 f.ball(0,6.036,.088,.365,body,M.STONE,.245,.114,8)
 for(let s of [-1,1]){
  f.pipe([s*.163,6.528,.111],[s*.413,6.132,.109],.087,stone,M.STONE,.099,8)
  f.pipe([s*.415,6.145,.121],[s*.247,6.035,.201],.098,stone,M.STONE,.062,7)
  f.ball(.412*s,6.117,.111,.101,sand,M.STONE,.098,.083,7)
  f.pipe([s*.224,5.978,.124],[s*.103,5.581,.14],.141,dust,M.STONE,.074,8)
  f.ball(s*.083,5.507,.136,.062,stone,M.STONE,.135,.056,7)
  for(let j=0;j<3;j++){
   const v=5.782+j*.109
   f.beam([s*(.262+j*.047),v+.07,.198],[0,v-.04,.216],.041,.036,faint,M.STONE)
  }
  if(l===2){
   f.pipe([s*.103,6.531,.156],[s*.214,6.131,.188],.011,faint,M.STONE,.018,6)
   f.ball(s*.054,6.757,.208,.017,earth,M.STONE,.009,.008,5)
   for(let j=-1;j<2;j++)f.ball(.127*s,6.785+j*.054,.137,.064,dust,M.STONE,.063,.083,6)
  }
 }
 f.beam([-.31,6.067,.159],[.31,6.092,.179],.074,.156,sand,M.STONE)
 f.box(-.06*flip,6.173,.215,.363,.198,.022,body,M.STONE)
}
function towerFace(q,l,r,face){
 // The arched cut is open all the way to the crossing at the centre.
 const cap=R+spring+.047,front=corner-.148
 const stone=M.LIMESTONE
 const P=(a,t,z)=>q.p(t*cos(a),spring+t*sin(a),z)
 const n=l===2?24:12
 for(let i=0;i<n;i++){
  const a=i*pi/n,c=(i+1)*pi/n
  const A=P(a,R,front),B=P(c,R,front)
  q.b.quad(A,q.p(R*cos(a),cap,front),q.p(R*cos(c),cap,front),B,body,stone,[-q.v,0,q.u])
  // The inner end of each strip is exactly on the diagonal of the
  // other vault so there is no doubled translucent cap at the apex.
  q.b.quad(A,B,P(c,R,R*abs(cos(c))),P(a,R,R*abs(cos(a))),tint(sand,r.b(.879,.935)),stone,null,[0,i*.113,1.459,(i+1)*.113],[.985,.985,.684,.684])
 }
 for(let s of [-1,1]){
  q.box(s*(k+R)*.5,(cap+spring)*.5,(front+k)*.5,k-R,cap-spring,front-k,body,stone)
  for(let y of [spring-.131,spring-.073,spring])q.box(s*1.171,y,front-.077,.509,.052,.294,tint(sand,1.029+(y-spring)*.869),stone)
 }
 q.front(0,(cap+H)/2,front,2*k,H-cap,body,stone)
 q.box(0,5.038,front+.043,3.113,.106,.152,tint(body,.932),stone)
 q.box(0,5.108,front+.058,3.102,.04,.173,faint,stone)
 if(l){
  const mat=M.STONE
  for(let s of [-1,1]){
   q.box(s*1.198,spring*.5,front,.442,spring,.098,sand,mat)
   q.box(s*1.019,spring*.5,front+.062,.117,spring,.108,body,mat)
   for(let j=1;j<7;j++)q.box(s*1.221,.472*j,front+.047,.374,.009,.012,dust,mat)
  }
  for(let [t,d,z,c]of [[.966,.066,.064,dust],[1.033,.034,.102,faint],[1.072,.204,.041,sand],[1.285,.051,.063,body],[1.336,.032,.084,earth]]){
   q.ring(0,spring,front+z,t,t,d,c,mat,24)
  }
  for(let i=0;i<27;i++){
   const a=pi*(i+.5)/27
   let e=.042
   q.b.quad(P(a-e,1.331,front+.087),P(a-e,1.411,front+.089),P(a+e,1.411,front+.089),P(a+e,1.331,front+.087),tint(body,r.b(.91,1.063)),mat)
  }
  for(let i=-2;i<=2;i++){
   q.box(i*.562,7.494,front+.082,.149,.213,.212,body,mat)
   q.box(i*.562,7.433,front+.054,.144,.108,.178,dust,mat)
  }
  if(face%2===0)relief(q.sub(0,front),l,face?1:-1)
  else{
   const panel=q.sub(0,front)
   for(let s of [-1,1]){
    panel.box(s*.512,6.355,.034,.14,1.702,.078,sand,mat)
    panel.box(s*.514,6.376,.067,.075,1.503,.05,body,mat)
   }
   panel.box(0,6.378,.024,.388,1.627,.046,dust,mat)
   panel.box(0,6.378,.058,.24,1.598,.037,body,mat)
  }
  if(l===2)for(let i=0;i<13;i++){
   const a=(i+.52)*pi/13
   q.b.quad(P(a,1.077,front+.044),P(a,1.275,front+.044),P(a+.008,1.275,front+.044),P(a+.008,1.077,front+.044),dust,mat)
  }
 }
}
function tiledRoof(f,l,r){
 const rim=2.579,y=H+.077,h=9.023
 f.box(0,H-.13,0,4.681,.239,4.681,sand,M.STONE)
 f.box(0,H-.037,0,4.865,.127,4.865,faint,M.STONE)
 f.box(0,H+.049,0,5.143,.093,5.143,earth,M.STONE)
 for(let i=0;i<4;i++){
  const q=f.sub(0,0,pi*.5*i)
  q.b.tri(q.p(-rim,y,rim),q.p(rim,y,rim),q.p(0,h,0),red,M.TILE,null,[0,0,2.174,0,1.087,1.217])
  q.pipe([-rim,y+.049,rim],[0,h+.05,0],.124,0xbc6841,M.TILE,.098,8)
  if(l)for(let j=-8;j<=8;j++){
   const x=j*.293,d=rim-abs(x)
   const tile=z=>[x,y+.031+(h-y)*(z/d)*(d/rim),rim-z]
   const n=l>1?max(1,round(d/.334)):1
   for(let t=0;t<n;t++){
    q.pipe(tile(t*d/n),tile((t+1)*d/n),.097,tint(0xb95b37,r.b(.814,1.137)),M.TILE,.072,l===2?9:5)
   }
   if(l===2)q.disk(x,y+.029,rim+.015,.07,.056,0x572e23,M.MATTE,9)
  }
 }
}
function gate(b,[x,z,s],l){
 const f=place(x,z,b),r=rng(x*36+z*13)
 for(let i=0;i<4;i++){
  const q=f.sub(0,0,i*pi*.5)
  const p=q.sub((R+corner)*.5,(R+corner)*.5)
  const d=corner-R
  p.box(0,spring*.5-.01,0,d,spring+.02,d,sand,M.LIMESTONE)
  q.box((k+R)*.5,spring+.529,(k+R)*.5,k-R,1.058,k-R,body,M.LIMESTONE)
  const u=corner-k
  const h=q.sub((corner+k)*.5,(corner+k)*.5)
  h.box(0,(H+spring)/2,0,u,H-spring,u,sand,M.LIMESTONE)
  for(let [y,w,c] of [[.143,d+.199,dust],[.824,d+.083,sand],[1.456,d+.163,body],[1.527,d+.089,dust]]){
   p.box(0,y,0,w,y===.824?1.182:.141,w,c,M.STONE)
  }
  if(l)for(let j=0;j<12;j++){
   const height=.484,y=1.628+(j+.5)*height
   h.box(0,y,0,u+.023,height-.007,u+.023,tint(body,r.b(.923,1.047)),M.LIMESTONE)
  }
  towerFace(q,l,r,i)
 }
 tiledRoof(f,l,r)
 if(l)for(let j=0;j<14;j++){
  const a=j*2.399,d=.081+.544*r()
  const X=-s*(2.726+.65*d*cos(a)),Z=3.95+d*sin(a)*2.51
  if(j%3===1)tuft(f,X,0,Z,.911,.711+j*.016,0xaf7844,r)
  else bush(f,X,0,Z,r.b(.388,.917),r.b(.37,.717),r.pick(greens),r,l)
 }
}
export function palmGates(insert){
 for(const row of sites)insert(row[0],row[1],gate,row,8)
}
