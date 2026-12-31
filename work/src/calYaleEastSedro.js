// The cut-through under 2209 connects College with the alley.
// Three numbered bays face Sedro. The stair at its northern end
// serves the private upper floor and has its own guard at grade.
import {M,pi} from './palette.js'
import {labelUV,sign} from './atlas.js'
import {span,facet} from './willowApproachCraft.js'
import {ash,bollard} from './calAshPlan.js'
import {pane,service} from './calAshMasonry.js'
import {lot,row,tarmac,stripedLot} from './calYaleLots.js'

const wall=0xe2d2b7,grey=0x858684,white=0xe4ddca,iron=0x393b3e,al=0xb2b5b0
const x0=-126.032,z0=-166.745,x1=-121.945,z1=-182.263
const soffit=3.554,landing=4.151
// Carry the bearing of the College curb to the inner edge of the apron.
// The garage itself is square to the building and turns farther in.
export const collegeLip=x=>-182.4174-(x+131.47)*.012642
const alley=f=>span(f,x0,z0,x1,z1)
const R=alley(ash(null)),angle=R.a-ash(null).a
function at(x,z){
 return [(x0+x1)/2+x*Math.cos(angle)-z*Math.sin(angle),
   (z0+z1)/2+x*Math.sin(angle)+z*Math.cos(angle)]
}
const [u,v]=at(.857,-2.674)
const car=lot(row(u,v,0,0,angle-pi/2,[[0,2]],5.31,false))
export const sedroCars=car.add

const inner=[
 -134.275,-181.34,-134.275,-175.867,...at(.204,-5.587),...at(-3.287,-5.587),
 ...at(-3.287,-4.858),...at(-6.421,-4.858),...at(-6.421,-2.174),
 ...at(-7.719,-2.174),...at(-7.719,.034),x0,z0]
export const enclosed=inner.slice().reduce((a,v,i,s)=>i%2?[s[i-1],v,...a]:a,[])
export function sedroPaving(p,f){
 p.put(f,[-134.331,collegeLip(-134.331),-128.659,collegeLip(-128.659),-128.66,-181.519,-121.998,-181.316,
  -125.937,-166.647,-134.565,-166.271],tarmac,0x565454,M.ROAD)
 p.put(f,[-126.494,-166.377,-125.016,-166.406,-120.173,-182.932,-121.892,-182.441],
   .143,0x958979,M.CONCRETE)
}
function interior(f,l){
 const q=alley(f)
 // Masonry returns behind the three parking stalls. Services for the
 // upstairs units are recessed at the back and protected by the posts.
 for(let i=0;i<inner.length-2;i+=2){
  const t=span(f,...inner.slice(i+2,i+4),inner[i],inner[i+1])
  t.front(0,1.828,0,t.len,3.608,wall,M.STUCCO)
 }
 const outside=span(f,-128.68,-181.342,-122.166,-181.342)
 outside.front(0,1.814,0,outside.len,3.594,wall,M.STUCCO)
 facet(f,[-134.311,-181.247,-134.311,-166.249,x0,z0,-122.194,-181.259],
  ()=>landing,white,M.CONCRETE,landing-soffit,0xc3b39c)
 pane(q,l,-4.864,1.412,-4.741,2.801,2.482,al,0x7b7e79,5,3,true)
 for(let x of [-2.326,-.716])service(q,l,x,-5.497,0xcbbb9c,1.136,2.331)
 if(!l)return
 const signboard=span(f,...at(.204,-5.587),-134.275,-175.867)
 signboard.box(.037,1.961,.021,.439,.637,.036,0xe3ebf6,M.METAL)
 signboard.front(.037,2.056,.043,.414,.401,0x325581,M.MATTE)
 sign(signboard,.037,2.066,.048,.32,.317,'♿',white)
 sign(signboard,.037,1.781,.047,.396,.076,'PARKING',0x325581)
 for(const [x,z]of [[-2.539,-2.473],[.572,-2.108],[3.301,-4.875],[-5.631,-2.161]]){
  q.pole(x,z,soffit-.053,.056,.153,grey,M.METAL,.159,8)
  q.pole(x,z,soffit-.061,.016,.104,0xffeccb,M.GLOW,.109,8)
 }
 // Red risers, pressure hardware and a yellow bollard.
 const r=q.sub(-7.152,-1.893)
 for(let j=0;j<3;j++){
  const x=(j-1)*.259
  r.pole(x,.083,.233,3.346,.055,0x695145,M.METAL,.055,8,false)
  r.pole(x,.083,.863,.361,.092,0x983326,M.METAL)
  r.pipe([x,1.016,.118],[x,1.016,.275],.049,iron,M.METAL,.049,7)
  r.disk(x,1.016,.277,.096,.096,0xc35134,M.METAL,9)
  r.disk(x,1.016,.279,.053,.053,0xb1a493,M.METAL,7)
 }
 r.pipe([-.312,.683,.081],[.302,.683,.081],.064,iron,M.METAL,.067,7)
 q.pole(-7.057,-.674,.128,1.214,.074,0xe5b135,M.METAL)
}
function paint(f,l){
 const q=alley(f)
 q.flat(-1.083,.149,.137,13.801,.069,0x383432,M.METAL)
 for(let x of [-3.197,3.057]){
  q.box(x,1.877,-.852,.241,3.618,.297,wall,M.STUCCO,15)
  q.pole(x,-.813,.126,1.352,.282,0xded2ba,M.CONCRETE,.261,10)
 }
 if(!l)return
 for(let x of [-6.39,-3.565,-2.794,-.152,2.465])
  q.flat(x,.155,-2.462, .078,4.921,white,M.WHITELINE)
 for(const [x,t]of [[-4.971,'301'],[-1.435,'201'],[1.072,'202']])
  q.flat(x,.157,-.35,.818,.319,white,M.SIGN,labelUV(t,'Narrow',820,5,2.57))
 q.box(.247,.15,-1.136,.639,.012,.583,grey,M.METAL)
 q.pole(.247,-1.136,.155,.008,.251,0x837664,M.METAL,.249,15,'end')
 for(let i=-2;i<=2;i++)q.flat(.247+i*.091,.166,-1.136,.021,.314,iron,M.METAL)
 const r=f.sub(-132.983,-178.679)
 for(let x of [-1.219,1.231])r.flat(x,.153,0,.071,5.157,white,M.WHITELINE)
 stripedLot(r.sub(2.009,0,pi/2),l,4.486,1.407)
 r.sub(2.027,-2.454,pi).flat(0,.156,0,1.671,.232,white,M.SIGN,
   labelUV('NO PARKING','Narrow',720,3,7.272))
 r.box(3.434,.149,-.531,.789,.015,.881,iron,M.METAL)
 for(let i=-3;i<=3;i++)r.flat(3.435+i*.097,.16,-.531,.043,.846,grey,M.METAL)
}
function stair(q,l){
 const run=3.203,start=7.041,rise=(landing-.134)*.5
 const end=start-run,n=11
 for(let upper=0;upper<=1;upper++){
  const dx=upper?1:-1,z=upper?-1.94:-.684
  const y=.149+rise*upper,x=upper?end:start
  for(let j=0;j<n;j++){
   const u=x+dx*(j+.5)*run/n
   q.box(u,y+(j+.5)*rise/n,z,run/n+.007,rise/n,1.178,grey,M.CONCRETE,23)
   if(l)q.box(u-dx*.131,y+(j+1)*rise/n-.009,z,.046,.034,1.173,iron,M.METAL,29)
  }
  for(const h of [-.563,.563]){
   q.beam([x,y+.012,z+h],[x+dx*run,y+rise+.012,z+h],.204,.058,grey,M.METAL)
   q.pipe([x,y+1.033,z+h],[x+dx*run,y+1.033+rise,z+h],.038,iron,M.METAL,.038,6)
   if(!l)continue
   for(let i=0;i<=3;i++){
    q.pole(x+dx*run*i/3,z+h,y+rise*i/3,.996,.033,grey,M.METAL,.031,6)
   }
   q.pipe([x,y+.862,z+h],[x+dx*run,y+rise+.862,z+h],.022,iron,M.METAL,.022,6)
   for(let k=0;k<3;k++){
    const s=.253+k*.172
    q.pipe([x,y+s,z+h],[x+dx*run,y+s+rise,z+h],.014,grey,M.METAL,.014,5,false)
   }
  }
 }
 q.box(end-.417,.051+rise,-1.307,.91,.193,2.535,grey,M.CONCRETE)
 q.box(end-.406,1.064,-1.307,.703,2.054,2.335,0x59534a,M.METAL,15)
 q.box(5.116,.806,-.142,3.956,1.337,.047,iron,M.FENCE,3)
 q.box(5.108,1.457,-.118,3.998,.063,.067,iron,M.METAL)
 q.box(end-.776,1.849+rise/2,-.823,.174,1.626,1.461,grey,M.METAL)
 q.box(7.073,2.044,-.957,.247,4.037,1.976,wall,M.STUCCO,15)
 q.box(4.903,.864,-1.279,3.041,1.583,.113,iron,M.METAL,15)
 if(!l)return
 const r=q.sub(5.026,-.023)
 r.box(0,1.157,0,.659,.341,.023,0xddd7ce,M.METAL)
 sign(r,0,1.226,.017,.53,.091,'PRIVATE',0x963f36,'Narrow',665,3)
 sign(r,0,1.09,.018,.526,.073,'RESIDENTS',iron,'Narrow',668,3)
}
function balcony(q,l,h){
 q.box(-1.171,3.909,-.501,13.741,.517,1.017,grey,M.METAL,15)
 for(let y of [3.682,4.164])q.box(-1.117,y,.079,13.82,.097,.358,al,M.METAL)
 q.box(0,(h+landing)*.5,-1.945,q.len,h-landing,.259,wall,M.STUCCO,15)
 q.box(0,h-.118,-.944,q.len+.171,.253,2.31,white,M.STUCCO)
 for(let s of [-1,1])q.box(s*(q.len*.5-.118),7.876,-.971,.251,7.411,2.13,wall,M.STUCCO,15)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*3.733
  pane(q,l,x,9.662,-1.709,3.395,2.028,al,0x5c6b70,1,3,j===1)
  if(j===3)service(q.sub(0,0,0,4.038),l,x,-1.671,0x858077,1.093,2.363)
  else pane(q,l,x,5.792,-1.701,3.367,2.963,al,0x566772,2,2)
 }
 q.box(0,7.739,-.811,q.len-.072,.222,2.244,wall,M.STUCCO)
 for(let s of [-1,1])q.box(s*2.041,5.937,-.523,.171,3.616,.142,wall,M.STUCCO,15)
 const w=q.len-.629,n=15
 for(let i=0;i<=n;i++){
  const x=w*(i/n-.5)
  q.box(x,4.726,.167,.043,1.213,.044,grey,M.METAL)
  if(i<n)q.box(x+w/(2*n),4.761,.138,w/n-.084,.963,.031,0x849497,M.GLASS,3)
  if(l)for(let y of [4.384,5.131])q.box(x,y,.164,.128,.054,.069,al,M.METAL)
 }
 q.box(0,5.324,.161,w+.179,.049,.059,al,M.METAL)
 q.box(0,8.919,-.489,w,1.054,.117,wall,M.STUCCO)
 q.box(0,9.486,-.487,w+.157,.101,.213,al,M.METAL)
}
export function sedro(f,l,g,h){
 const q=alley(f)
 if(g){
  car.block(g)
  g.rect(q,5.168,-1.219,4.256,2.537,.045)
  for(let x of [-3.197,3.057])bollard(g,q,x,-.816,.282)
  bollard(g,q,-7.057,-.674,.079)
  g.rect(q,-7.064,-1.934,.963,.679,.061)
  return
 }
 interior(f,l)
 paint(f,l)
 balcony(q,l,h)
 stair(q,l)
}
