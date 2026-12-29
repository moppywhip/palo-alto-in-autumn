import {M,pi,TAU,cos,sin,tint,rng} from '../palette.js'
import {unit,sub,normal,add,mul} from '../mesh.js'

// Pale guardians on glazed tile. The roughness and stone run across the
// assembled pieces. Joints in the base stay straight in the local frame.
const ivory=0xd6cdbc,cool=0xb9ae98,gold=0xc5b790,shade=0x988c79
const tile=0x292c30,rock=M.LIMESTONE,deep=0x6b6359
function plinth(q,w,d,h,l){
 q.box(0,h/2,0,w,h,d,tile,M.GLAZE,31)
 q.box(0,h-.019,0,w+.051,.064,d+.06,0x474745,M.CHARCOAL)
 if(l===2)for(let i=0;i<4;i++){
  const f=q.sub(0,0,i*pi*.5),a=i%2?d:w,b=i%2?w:d,n=Math.round(a/.172)
  for(let j=1;j<n;j++)f.front(a*(j/n-.5),h*.48,b*.5+.003,.006,h-.039,0x757574,M.METAL)
  for(let j=1;j*h<Math.ceil(h/.17)*h;j++)f.front(0,j*h/Math.ceil(h/.17),b*.5+.004,a,.006,0x767673,M.METAL)
 }
}
// Contours across a horizontal body or an upright neck. Use the fore and
// aft tangents of each ring for a smooth transition at the shoulder.
function sculpt(q,p,c,n,l,upright=false){
 const b=q.b
 if(!l)n=7
 const k=b.vi
 const rows=[]
 for(let [y,z,w,h,x=0]of p){
  let ring=[]
  for(let i=0;i<n;i++){
   const a=TAU*i/n
   ring.push(upright?q.p(x+w*cos(a),y,z+h*sin(a)):q.p(x+w*cos(a),y+h*sin(a),z))
  }
  rows.push(ring)
 }
 b.space(rows.length*n,(rows.length-1)*n*6)
 for(let j=0;j<rows.length;j++){
  const row=rows[j],a=rows[j-1]||row,d=rows[j+1]||row
  for(let i=0;i<n;i++){
   const t=sub(row[(i+1)%n],row[(i+n-1)%n]),s=sub(d[i],a[i])
   const N=upright?normal(s,t):normal(t,s)
   const k0=b.vert(row[i],N,c,rock,i/n,j*.14,.886+.141*N[1])
   if(!j)continue
   const prev=i?k0-1:k0+n-1
   if(upright){b.idx(prev-n,prev,k0);b.idx(k0,k0-n,prev-n)}
   else{b.idx(prev-n,k0,prev);b.idx(k0,prev-n,k0-n)}
  }
 }
}
function ring(f,x,y,z,w,h,c,l,r=.018){
 const n=l===2?15:8
 let prev
 for(let i=0;i<=n;i++){
  const p=[x+w*cos(i*TAU/n),y+h*sin(i*TAU/n),z]
  if(prev)f.pipe(prev,p,r,c,rock,r,5,false)
  prev=p
 }
}
export function horse(q,l){
 plinth(q,1.141,2.596,.763,l)
 const f=q.sub(0,-.173,0,.775)
 // Torso, croup and forward-reaching shoulder.
 sculpt(f,[
  [1.282,-1.066,.026,.038],[1.301,-1.016,.218,.211],
  [1.307,-.854,.334,.339],[1.308,-.647,.372,.437],
  [1.236,-.407,.357,.438],[1.206,-.157,.362,.413],
  [1.23,.114,.391,.452],[1.256,.395,.413,.458],
  [1.286,.652,.355,.444],[1.283,.822,.235,.328],
  [1.287,.939,.052,.118],[1.291,.951,.021,.057]
 ],ivory,17,l)
 sculpt(f,[
  [1.22,.511,.358,.403],[1.47,.516,.342,.408],
  [1.707,.592,.261,.322],[1.923,.695,.202,.281],
  [2.08,.843,.178,.244],[2.19,.941,.156,.171],
  [2.224,1.016,.11,.087]
 ],ivory,15,l,true)
 const head=f.sub(0,.986,.112,2.136)
 sculpt(head,[
  [.002,-.157,.067,.072],[.004,-.072,.179,.164],
  [-.041,.094,.213,.196],[-.078,.229,.181,.181],
  [-.16,.316,.137,.127],[-.294,.412,.118,.103],
  [-.342,.478,.136,.126],[-.378,.532,.119,.089],
  [-.386,.576,.044,.056],[-.392,.587,.011,.018]
 ],0xddd2bd,14,l)
 for(let s of [-1,1]){
  const x=s*.224
  // Cinched hocks and offset hoof positions.
  for(let fore of [false,true]){
   const z=fore?.538:-.672
   const t=(fore?.068:-.103)*s,ankle=fore?z+t:z-.157+t
   sculpt(f,[
    [.042,ankle+.028,.082,.092,x],[.096,ankle+.012,.075,.069,x],
    [.177,ankle-.024,.061,.066,x],[.299,ankle-.046,.052,.054,x],
    [.484,fore?z+t-.058:z-.234+t,.054,.061,x],[.583,fore?z-.051:z-.219,.081,.081,x],
    [.701,fore?z-.041:z-.168,.09,.115,x],[.856,fore?z-.025:z-.034,.104,.17,x],
    [1.056,z+.004,.137,fore?.192:.229,x],[1.232,z,.144,.253,x],
    [1.47,z-.028,.124,.237,x*.846],[1.578,z-.024,.063,.195,x*.704]
   ],fore?ivory:0xcabfae,11,l,true)
   f.pole(x,ankle+.038,.002,.102,.10,shade,rock,.072,l?10:6)
   if(l)f.ball(x,.139,ankle,.077,cool,rock,.031,.081,7)
  }
  head.pipe([.102*s,.052,.026],[.125*s,.239,.073],.055,ivory,rock,.014,8)
  head.ball(.176*s,-.022,.198,.032,deep,rock,.022,.047,8)
  head.pipe([.181*s,-.011,.245],[.157*s,.029,.149],.023,cool,rock,.011,6)
  head.ball(.099*s,-.321,.519,.024,shade,rock,.031,.033,7)
  if(l){
   head.pipe([.137*s,-.226,.424],[.209*s,-.117,.138],.018,cool,rock)
   head.pipe([.209*s,-.117,.139],[.159*s,.067,.004],.021,cool,rock)
   head.pipe([.146*s,-.301,.397],[.227*s,-.321,.117],.014,cool,rock)
   head.pipe([.229*s,-.321,.117],[.317*s,-.423,-.369],.015,cool,rock)
   head.pipe([.317*s,-.423,-.369],[.211*s,-.365,-.885],.015,cool,rock)
   head.ball(.152*s,-.291,.419,.043,gold,rock,.048,.032,7)
  }
 }
 f.pipe([0,1.459,-.907],[0,1.153,-1.154],.121,cool,rock,.08,9)
 f.pipe([0,1.153,-1.154],[.105,.516,-1.107],.081,cool,rock,.118,9)
 f.pipe([.105,.516,-1.107],[.164,.244,-1.156],.118,cool,rock,.027,8)
 if(!l)return
 for(let j=0;j<8;j++){
  const t=j/7,z=.251+.561*t
  f.pipe([-.008,1.739+.512*t,z],[.201-.076*t,1.56+.482*t,z+.023],.063,cool,rock,.028,6)
  f.ball(.023,1.706+.491*t,z,.102,cool,rock,.068,.083,7)
 }
 // The moulded blanket and saddle drop below the belly on both sides.
 f.ball(0,1.649,-.163,.322,cool,rock,.11,.44,12)
 f.ball(0,1.771,-.351,.266,gold,rock,.095,.086,10)
 f.ball(0,1.737,.117,.248,shade,rock,.111,.086,10)
 for(let s of [-1,1]){
  const side=f.sub(.34*s,-.124,-s*pi*.5)
  side.box(0,1.349,0,.815,.612,.079,cool,rock)
  side.box(0,1.046,.064,.826,.071,.094,shade,rock)
  side.front(0,1.349,.049,.704,.469,0xd2c7b2,rock)
  side.box(.039,1.181,.095,.064,.613,.042,shade,rock)
  ring(side,.039,.854,.087,.101,.087,cool,l,.021)
  for(let x of [-.314,.311])side.disk(x,1.296,.062,.04,.046,shade,rock,9)
  if(l===2)for(let j=0;j<12;j++){
   let x=(j-5.5)*.067
   side.pole(x,.067,.928,.082,.021,cool,rock,.011,6)
  }
 }
}
export function guard(q,l,right=false){
 plinth(q,.781,.866,.651,l)
 let p=q.sub(0,0,right?-.129:.129,.672)
 p.pole(0,0,0,.116,.323,cool,rock,.314,9)
 for(let s of [-1,1]){
  p.ball(.124*s,.16,.065,.097,cool,rock,.063,.125,8)
  p.pipe([s*.117,.194,0],[s*.126,.676,.036],.067,ivory,rock,.106,9)
  p.pole(s*.122,.017,.247,.087,.087,cool,rock)
 }
 sculpt(p,[
  [.477,0,.298,.216],[.519,0,.317,.219],[.88,0,.233,.173],
  [1.011,.008,.191,.131],[1.16,0,.224,.154],[1.309,.008,.285,.16],
  [1.402,0,.253,.145],[1.432,0,.097,.106]
 ],0xccbca6,13,l,true)
 p.box(0,.946,.002,.459,.068,.357,cool,rock)
 p.box(0,.95,.199,.122,.085,.05,gold,rock)
 p.pole(0,0,1.423,.105,.097,shade,rock)
 const h=p.sub(0,.019,0,1.601)
 h.ball(0,0,.008,.141,ivory,rock,.194,.153,12)
 h.ball(0,-.121,.041,.099,cool,rock,.101,.103,9)
 h.pole(0,0,.113,.061,.167,cool,rock,.154,12)
 h.ball(0,.164,-.008,.158,cool,rock,.075,.133,9)
 h.ball(0,.247,-.011,.082,cool,rock,.063,.098,8)
 for(let s of [-1,1]){
  const recede=right?s<0:s>0
  p.ball(s*.276,1.304,0,.126,ivory,rock,.131,.132,8)
  p.pipe([s*.272,1.287,.005],[s*.363,1.062,.074],.108,ivory,rock,.078,8)
  let A=[s*.365,1.069,.081],B=recede?[s*.219,.993,.144]:[s*.281,1.173,.285]
  p.pipe(A,B,.087,cool,rock,.063,9)
  p.ball(...B,.067,ivory,rock,.064,.072,8)
  if(!recede){
   p.pole(B[0],B[2],.068,1.737,.024,cool,rock)
   p.pole(B[0],B[2],1.679,.165,.065,ivory,rock,.029,7)
   p.pole(B[0],B[2],1.838,.141,.021,shade,rock,.002,6)
  }
  if(!l)continue
  h.ball(s*.131,-.048,.025,.033,cool,rock,.079,.037,8)
  h.pipe([s*.013,.024,.151],[s*.101,.048,.093],.021,cool,rock,.013,6)
  h.ball(s*.056,.002,.137,.021,shade,rock,.008,.012,6)
  h.ball(s*.141,.17,.035,.043,ivory,rock,.063,.036,7)
  h.pipe([s*.005,-.073,.141],[s*.069,-.095,.104],.015,shade,rock,.011,6)
  p.beam([s*.129,1.421,.086],[s*-.064,1.206,.156],.049,.044,cool,rock)
  if(l===2)for(let j=0;j<5;j++){
   let t=j*.035
   p.beam([s*(.04+t),.897,.153-.18*t],[s*(.068+1.19*t),.509,.216-.3*t],.019,.025,cool,rock)
  }
 }
 if(!l)return
 h.pipe([0,.018,.144],[0,-.049,.164],.014,ivory,rock,.026,8)
 h.front(0,-.121,.151,.069,.006,shade,rock)
 p.disk(0,1.159,.17,.077,.074,gold,rock,10)
 for(let j=0;j<3;j++)p.box(0,1.032+.062*j,.159,.393,.023,.022,cool,rock)
}
