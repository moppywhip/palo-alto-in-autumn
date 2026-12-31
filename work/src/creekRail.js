// Palo Alto Avenue at the railway. Keep the four flangeways open in
// the angled panels. The two gate arms pivot parallel to the tracks.
import {trackX,crossX,crossZ,crossAxis,crossHeight,streetFactor,gatePost} from './track.js'
import {Frame,up} from './mesh.js'
import {M,abs,min,max,mix,pi,sin,cos} from './palette.js'
import {sign,labelUV} from './atlas.js'
const c=0x999d98,white=0xe5e5d9,black=0x242524,red=0xb12826,metal=M.METAL
const panel=(x,v,h=0)=>{
 const X=x+crossX,z=crossAxis(X)+v/streetFactor
 return [X,h+(crossHeight(X,z)??(abs(v)>5.41?.144:.002)),z]
}
function pavement(b,l){
 const band=(a,d,v,w,h,col,m=M.ROAD)=>{
  let count=1+Math.floor((d-a)/2.1)
  for(let j=0;j<count;j++){
   const x=mix(a,d,j/count),X=mix(a,d,(j+1)/count)
   b.quad(panel(x,w,h),panel(X,w,h),panel(X,v,h),panel(x,v,h),col,m,up)
  }
 }
 for(let side of [-1,1]){
  const a=side===1?4.235:-8.40,d=side===1?8.40:-4.235
  band(a,d,-5.41,5.41,.006,0x666661)
  for(let f of [-1,1]){
   const v=f>0?5.41:-7.81
   band(a,d,v+.002,v+2.398,.007,0xb7b5a9,M.CONCRETE)
   band(a,d,4.04*f-.062,4.04*f+.062,.011,white,M.MATTE)
   const k=side*6.789
   band(k-.235,k+.235,v+.06,v+2.34,.014,0xe0aa32,M.STONE)
   if(l===2)for(let n=-3;n<=3;n++)for(let j=0;j<28;j++){
    const [x,y,z]=panel(k+n*.061,v+.158+j*.076,.015)
    new Frame(b,x,z).pole(0,0,y,.008,.0135,0xeac54b,M.MATTE,.011,5,false)
   }
  }
  for(let k of [-.092,.092])band(a,d,k-.048,k+.048,.013,0xe2b635,M.MATTE)
 }
 // Form panels across each rail with the skew ends tied to the edge stripe.
 const stripes=(r,d)=>{
  let z=crossZ
  for(let i=0;i<5;i++)z=crossAxis(trackX(z,d)+r)
  return z
 }
 const tie=(r,d,t)=>{
  let z=stripes(r,d)+t/streetFactor
  for(let i=0;i<4;i++)z=crossAxis(trackX(z,d)+r)+t/streetFactor
  return [trackX(z,d)+r,.301,z]
 }
 for(let d of [-1,1]){
  for(let [r,R]of [[-2.003,-.782],[-.585,.585],[.782,2.003]]){
   for(let j=0;j<10;j++){
    const v=-7.819+j*1.564,w=v+1.549
    b.quad(tie(r,d,w),tie(R,d,w),tie(R,d,v),tie(r,d,v),j%3?0x5b5b56:0x61615e,M.CONCRETE,up)
   }
  }
 }
 for(let j=0;j<10;j++){
  const v=-7.813+j*1.564,w=v+1.548
  b.quad(tie(2.003,1,w),tie(-2.003,-1,w),tie(-2.003,-1,v),tie(2.003,1,v),0x555450,M.ROAD,up)
 }
 // Set stop bars and bicycle lane edge stripes on the actual street axis.
 const q=new Frame(b,crossX,crossZ,Math.acos(streetFactor))
 for(let s of [1,-1]){
  let f=s>0?q:q.sub(0,0,pi)
  f.flat(17.292,.023,-2.759,.41,5.201,white,M.MATTE)
  for(let i=0;i<6;i++)f.flat(18.42+i*1.54,.025,-4.19,.744,.116,white,M.MATTE)
  if(l){
   let st=f.sub(19.321,-2.19,-pi/2)
   for(let t of [-1,1]){
    st.beam([-.818*t,.024,-1.732],[.818*t,.024,1.732],.107,.006,white,M.MATTE)
    st.flat(t*.92,.03,0,.131,.753,white,M.MATTE)
    st.flat(t*.92+.227,.03,-.346,.451,.116,white,M.MATTE)
    st.flat(t*.92+.227,.03,.038,.417,.108,white,M.MATTE)
    st.flat(t*.92+.432,.03,-.18,.107,.411,white,M.MATTE)
    st.beam([t*.92+.151,.03,.063],[t*.92+.486,.03,.38],.117,.007,white,M.MATTE)
   }
  }
 }
}
export function tag(batch,first,u,v){
 for(let j=first;j<batch.vi;j++){batch.v[5*j+3]=u;batch.v[5*j+4]=v}
}
export function crossbuck(f){
 for(let s of [-1,1]){
  const fwd=s>0?f:f.sub(0,0,pi)
  for(let u of [-1,1]){
   let a=.536*u,y=3.589,z=u>0?.154:.204
   const p=(t,h,k=0)=>fwd.p(t*cos(a)-h*sin(a),y+t*sin(a)+h*cos(a),z+k)
   fwd.b.quad(p(-.977,-.119),p(.977,-.119),p(.977,.119),p(-.977,.119),white,M.MATTE)
   const label=(txt,x,r)=>fwd.b.quad(p(x-r,-.071,.004),p(x+r,-.071,.004),p(x+r,.071,.004),p(x-r,.071,.004),black,M.SIGN,undefined,labelUV(txt,'Narrow',730,6,2*r/.142))
   if(u<0)label('CROSSING',0,.854)
   else{label('RAIL',-.537,.354);label('ROAD',.537,.359)}
  }
  fwd.box(0,2.883,.131,.736,.31,.055,white,M.MATTE)
  sign(fwd,0,2.883,.166,.657,.202,'2 TRACKS',black,'Narrow',740,3)
 }
}
export function lamps(f,l){
 f.box(0,2.374,0,1.23,.083,.098,c,metal)
 for(let s of [-1,1]){
  const q=f.sub(.431*s,0)
  for(let k of [-1,1]){
   let v=k===1?q:q.sub(0,0,pi)
   v.pipe([0,2.403,.056],[0,2.403,.224],.117,black,metal,.163,12)
   v.pipe([0,2.403,.222],[0,2.403,.26],.271,black,metal,.271,16)
   v.pipe([0,2.403,.259],[0,2.403,.279],.171,0x4e2420,metal,.158,14)
   const i=v.b.vi
   v.pipe([0,2.403,.281],[0,2.403,.296],.132,0xff321c,M.GLOW,.117,15)
   tag(v.b,i,s,-4160)
   if(!l)continue
   const p=(a,h)=>v.p(.174*cos(a),2.403+.174*sin(a),h)
   for(let j=0;j<9;j++){
    const a=j*pi/9,b=a+pi/9
    v.b.quad(p(a,.241),p(b,.241),p(b,.476),p(a,.476),0x181a1a,metal)
   }
  }
 }
}
function signal(b,d,l){
 const [x,z]=gatePost(d),q=new Frame(b,x,z)
 const face=q.sub(0,0,d>0?-.75:pi-.75)
 const frame=q.sub(.269*d,0,d*pi/2)
 q.box(0,.202,0,.595,.428,.63,0xacaca1,M.CONCRETE)
 q.pole(0,0,.332,3.921,.104,c,metal,.078,12)
 q.pole(0,0,.388,.147,.182,0x848581,metal,.178)
 q.box(0,1.11,0,.394,1.02,.472,c,metal)
 q.box(.215*d,1.101,0,.105,.663,.555,0x797b77,metal)
 q.pipe([0,1.364,0],[.394*d,1.364,0],.127,black,metal,.119,11)
 q.pipe([.398*d,1.364,0],[.42*d,1.364,0],.074,c,metal,.061,9)
 lamps(face,l)
 if(l)crossbuck(face)
 if(l===2){
  for(let u of [-1,1])for(let v of [-1,1])q.pole(.231*u,.2*v,.403,.066,.029,black,metal,.027,6)
  for(let h of [.768,.863,.958])face.box(0,h,.306,.217,.03,.063,0x73766e,metal)
  face.box(0,1.698,.186,.432,.246,.056,0x1c4a7c,metal)
  sign(face,0,1.712,.218,.389,.081,'CALTRAIN',white,'Narrow',736,3)
  sign(face,0,1.638,.218,.373,.043,'CROSSING',white,'Narrow',643,3)
  face.pole(0,0,4.224,.098,.13,black,metal,.131,11)
  face.pole(0,0,4.334,.146,.132,0x41433d,metal,.081,12)
 }
 // The shorter upper section stays level as the counterweight raises
 // the lower section. This keeps the arm below the power lines.
 for(let j=0;j<2;j++){
  let first=b.vi
  if(!j){
   frame.box(-.356,1.364,-.057,1.267,.214,.141,0x5e6561,metal)
   frame.box(-.61,1.364,-.057,.61,.341,.184,0x777f7d,metal)
  }
  for(let k=0;k<9;k++){
   const t=j*4.032+.224+.448*k
   frame.box(t,1.364,-.057,.448,.147,.091,(j+k)%2?white:red,metal,3|16|32|(k===8?4:0))
  }
  if(!j)frame.pipe([4.032,1.364,-.162],[4.032,1.364,.057],.116,c,metal,.113,9)
  for(let t of j?[5.631,7.921]:[1.691]){
   frame.box(t,1.464,-.057,.094,.098,.062,black,metal)
  }
  tag(b,first,-z*d,-4096-j*16)
  first=b.vi
  for(let t of j?[5.631,7.921]:[1.691]){
   frame.pole(t,-.057,1.496,.091,.067,0xff3414,M.GLOW,.059)
  }
  tag(b,first,-z*d,-4096-j*16)
 }
}
export function railCrossing(b,unused,l){
 pavement(b,l)
 for(let d of [-1,1])signal(b,d,l)
}
