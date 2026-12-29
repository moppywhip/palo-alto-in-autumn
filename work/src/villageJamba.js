// Jamba, suite 85. An open counter faces the long run of side windows.
import {M,pi,sin,cos,tint} from './palette.js'
import {sign} from './atlas.js'
import {swingPair} from './doors.js'
import {glazing,tracklights,glass} from './display.js'
import {jamba as room,juiceTables} from './villageCorners.js'
import {envelope} from './villageRoom.js'
import {register} from './shopTill.js'
import {bladeArt,swirlArt,jarStamp,sticker,inset,menu85} from './jambaArt.js'

const oak=0xa75e30,shade=0x753d1e,light=0xc07d46,rough=0xbba88e,cream=0xf7f4e9,ink=0x272829,
 orange=0xea4b08,lime=0x9fbc0d,pine=0x365847,apple=0x75962d,gold=0xf1b930,steel=0xb7baba,
 quartz=0xd2c7ad,grain=0xcc985e,birch=0xe0bc85,cut=0x98502e,white=0xffffff
function blade(q,l){
 const h=2.313
 q.box(0,h,0,1.106,.279,.078,ink,M.PLANK)
 for(let s of [1,-1]){
  q.pole(.389*s,0,h+.135,.31,.009,ink,M.METAL,.011,5)
  const p=q.sub(0,0,s>0?0:pi)
  p.front(0,h,.042,1.091,.259,white,M.SIGN,bladeArt())
 }
}
export function jambaBeam(f,v,l,y){
 const x=-.451,z=v.d+.202
 f.box(x,y,z,2.422,.317,.081,shade,M.PLANK)
 f.front(x,y,z+.043,2.389,.286,white,M.SIGN,bladeArt())
 f.box(.994,y,z,.349,.27,.093,0x53382b,M.PLANK)
 sign(f,.994,y,z+.049,.243,.164,'85',cream,'Serif',634)
 if(l)blade(f.sub(1.834,1.264,pi/2),l)
}
function window85(q,l,w,count,base=.143){
 q.box(0,base*.5,-.026,w,base,.195,oak,M.MAPLE)
 q.box(0,.049,.018,w+.005,.094,.188,light,M.PLANK)
 glazing(q,0,w-.1,base,2.339,count,oak,l,-.029,.982,.079,.437)
 for(let y of [base,.982,2.344]){
  q.box(0,y,-.036,w+.04,y===.982?.153:.108,.169,oak,M.MAPLE)
  if(l===2)for(let j of [-1,1]){
   q.box(0,y+j*(y===.982?.067:.049),.018,w,.014,.107,light,M.PLANK)
   q.box(0,y+j*(y===.982?.037:.026),.052,w,.013,.006,shade,M.PLANK)
  }
 }
 for(let j=0;j<=count;j++){
  const x=(j/count-.5)*(w-.098)
  q.box(x,1.236,-.023,.135,2.352,.18,oak,M.MAPLE)
  if(l===2)for(let s of [1,-1])q.box(x+s*.057,1.214,.068,.012,2.344,.018,light,M.PLANK)
 }
}
function table85(q,l,i){
 const w=.861,d=.719
 q.box(0,.729,0,w,.065,d,orange,M.METAL)
 for(let u of [-1,1])for(let s of [-1,1]){
  q.box(u*(w/2-.023),.357,s*(d/2-.024),.047,.717,.048,orange,M.METAL)
  q.box(u*(w/2-.023),.017,s*(d/2-.024),.046,.028,.047,ink,M.MATTE)
 }
 if(!l)return
 if(l===2)for(let s of [-1,1])q.box(0,.697,s*(d/2-.073),w-.081,.026,.025,0xc73608,M.METAL)
 for(let s of [-1,1]){
  const f=q.sub(s*.457,.024*sin(i+s),s*pi/2+.06*sin(i*6+s))
  f.box(0,.454,0,.448,.034,.421,lime,M.METAL)
  f.box(0,.794,-.22,.421,.166,.031,lime,M.METAL)
  for(let u of [-1,1]){
   f.pipe([u*.196,.012,.191],[u*.185,.439,.177],.015,lime,M.METAL,.016,7)
   f.pipe([u*.205,.008,-.196],[u*.192,.841,-.226],.015,lime,M.METAL,.015,7)
   f.pipe([u*.193,.428,-.21],[u*.185,.428,.177],.013,lime,M.METAL,.013,6)
  }
  if(l===2)for(let u of [-1,0,1])f.box(u*.091,.472,-.008,.011,.003,.18,apple,M.METAL)
 }
 if(l===2&&i===1){
  smoothie(q.sub(-.13,.128,.591,.763),l,1)
  q.flat(-.136,.764,-.094,.164,.18,cream,M.MATTE)
 }
}
export function jambaFront(f,v,l){
 const {offset:x,opening:w,recess:d,returnLength:L}=room
 const t=-v.w/2,q=f.sub(t,-L,pi/2)
 const entry=f.sub(x,-d)
 f.box(t+.134,1.242,-.038,.361,2.454,.304,rough,M.STUCCO)
 f.box(t+.196,2.407,.059,.548,.103,.281,rough,M.PLANK)
 f.box(x,2.322,-d,w+.192,.261,.151,oak,M.MAPLE)
 for(let s of [-1,1])f.box(x+s*(w*.5+.041),1.198,-.036,.109,2.401,.249,oak,M.MAPLE)
 swingPair(entry,l,null,w,2.224,oak,steel,(p,n,s,W)=>{
  p.box(0,1.011,0,W-.063,.181,.106,oak,M.MAPLE)
  for(let u of [-1,1])p.box((W*.5-.062)*u,1.153,0,.104,2.112,.109,oak,M.MAPLE)
  if(!n)return
  const pull=-s*(W/2-.117)
  p.box(pull,1.071,.06,.128,.441,.018,steel,M.METAL)
  for(let y of [.889,1.238])for(let u of [-1,1])p.disk(pull+u*.043,y,.071,.007,.007,ink,M.METAL,7)
  // Notices on the door move with the glass. The broad cross rail
  // remains clear of the poster. The lower notice sits on the right.
  p.front(s*.037,1.562,.014,s<0?.647:.446,s<0?.825:.624,white,M.SIGN,sticker(s<0?0:1))
  if(s>0)p.front(.03,.524,.017,.281,.367,white,M.SIGN,sticker(4))
  for(let y of [.193,2.039])p.box(0,y,.035,W-.086,.036,.047,light,M.PLANK)
 })
 const left=x+w/2+.118,right=v.w/2-.129,W=right-left
 window85(f.sub((left+right)*.5,0),l,W,1)
 f.front((left+right)*.5,2.115,-.018,W-.198,.29,white,M.SIGN,sticker(2))
 f.front(1.638,1.429,-.015,1.182,1.354,white,M.SIGN,swirlArt())
 // At the corner and between window groups, the stippled plaster runs
 // down into a kick plate. The glazing at the side is split into threes.
 q.box(L*.5,2.62,-.056,L,.493,.299,rough,M.PLANK)
 q.box(L*.5,2.398,-.027,L,.143,.302,rough,M.PLANK)
 q.box(L*.5,-.103,-.732,L,.129,1.617,rough,M.CONCRETE)
 for(let [x,r]of [[.372,.747],[5.176,.407],[9.314,.312]]){
  q.box(x,1.201,-.037,r,2.423,.207,rough,M.STUCCO)
  q.box(x,.082,-.023,r+.009,.162,.224,0xa2937b,M.CONCRETE)
 }
 for(let [a,b] of [[.719,4.987],[5.36,9.189]]){
  window85(q.sub((a+b)*.5,0),l,b-a,3,.269)
  for(let [i,k]of (a<2?[-2,5,-3]:[0,-1,3]).entries()){
   let mid=a+(i+.5)*(b-a)/3
   if(k>=0){
    if(l)q.front(mid,1.681,-.011,.786,1.109,white,M.SIGN,sticker(k))
   }else if(k===-3&&l)q.front(mid,1.481,-.011,.37,.484,white,M.SIGN,sticker(4))
   else if(k===-1)q.front(mid,1.572,-.011,.973,1.112,white,M.SIGN,swirlArt())
  }
 }
 if(l){
  blade(q.sub(3.189,1.057,pi/2),l)
  q.box(8.821,2.439,.186,.301,.186,.206,ink,M.MATTE)
  for(let x of [8.747,8.901])q.disk(x,2.424,.291,.051,.051,0x3a3936,M.METAL,10)
 }
 for(let [i,[u,a]]of juiceTables.entries())table85(f.sub(t-.538,u,pi/2+a),l,i)
}

function smoothie(q,l,k=0,empty=false){
 const c=[0xe09010,0xcf4f6c,0x9abc55,0x873b42,0xf1ac35][k%5],lid=0xe6e9dc
 const h=k===2?.143:.168,n=l===2?14:8
 q.pole(0,0,0,h,.034,empty?cream:c,M.GLAZE,.049,n)
 q.pole(0,0,h-.006,.008,.052,lid,M.GLAZE,.052,n)
 if(!empty){
  q.pole(0,0,h+.001,.004,.047,tint(c,1.12),M.GLAZE,.045,n)
  q.pipe([0,h,0],[.023,h+.083,-.013],.004,orange,M.MATTE,.004,n)
 }
 if(l<2)return
 const uv=jarStamp()
 for(let i=0;i<7;i++){
  const p=(z,y)=>q.p(sin(z)*(y?.048:.039),y?.82*h:.216*h,cos(z)*(y?.048:.039))
  const a=i/7,b=(i+1)/7,s=(a-.5)*2.564,t=(b-.5)*2.564
  q.b.quad(p(s,0),p(t,0),p(t,1),p(s,1),white,M.SIGN,null,
   [uv[0]+a*(uv[2]-uv[0]),uv[1],uv[0]+b*(uv[2]-uv[0]),uv[3]])
 }
}
export function jambaStock(f,l){
 envelope(f,room,0x49443d,0xeedec7,0x92a52f,cream,ink)
 if(!l)return
 interior(f,l)
}

function interior(f,l){
 counter(f.sub(.272,-6.463,pi/2),6.713,l,0)
 const A=Math.atan2(1.156,.943)
 counter(f.sub(.744,-2.533,A),1.494,l,1)
 counter(f.sub(1.856,-1.955),1.278,l,2)
 register(f.sub(.995,-2.739,.841,1.11),l,'Jamba',pine,['Smoothies','Juice','Food','Bowls','Boosts','Shots'])
 steelCounter(f,l)
 handoff(f,l)
 case85(f,l)
 snackShelf(f,l)
 for(let j=0;j<5;j++){
  const v=f.sub(0,-.639-j*2.223)
  v.box(0,2.58,0,5.16,.26,.203,cream,M.PLANK)
  for(let x of [-1.316,1.018])v.beam([x-.726,2.758,.224],[x+.019,2.453,.099],.131,.129,cream,M.PLANK)
 }
 tracklights(f.sub(-1.635,-5.144,pi/2),0,0,2.48,9.936,8,l,cream)
 const m=f.sub(2.223,-4.977,pi/2)
 for(let j=0;j<8;j++){
  const p=m.sub((j-3.5)*.589,0)
  p.box(0,1.994,0,.569,.799,.077,grain,M.MAPLE)
  p.front(0,1.994,.042,.543,.764,0xffead3,M.LIT,j===0?sticker(5):j===7?sticker(3):menu85(j-1))
  for(const s of [-1,1])p.pole(.184*s,0,2.39,.348,.007,steel,M.METAL,.007,5)
 }
}

function counter(q,w,l,part){
 q.box(0,.557,-.292,w-.009,.994,.479,grain,M.MAPLE)
 q.box(0,.082,-.31,w-.046,.142,.43,ink,M.METAL)
 q.box(0,1.069,-.292,w+.017,.082,.718,quartz,M.TERRAZZO)
 q.box(0,.983,-.298,w,.088,.61,cut,M.MAPLE)
 if(part===1){
  q.front(0,.534,-.048,w-.025,.713,0xc95520,M.GLAZE)
  q.front(-.012,.524,-.043,w-.192,.294,white,M.SIGN,inset())
 }
 if(!l)return
 for(let i=0;i<6;i++){
  const y=.207+i*.141
  const dy=[.016,.004,.014,.006,.02,.011][i]
  const block=(a,b)=>q.box((a+b)*.5,y,-.03+dy,b-a,.13,.1,[(i%2?grain:birch),birch,grain][part],M.MAPLE)
  if(part===1&&i>0&&i<5){
   block(-w/2,-w/2+[.038,.106,.028,.089,.181][i])
   if(i!==2&&i!==3)block(w/2-(i===1?.223:.271),w/2)
  }else block(-w*.5+.001,w*.5-.001)
  if(i===5)q.box(0,.942,.047,w-.074,.011,.017,0xf6b26f,M.GLOW)
 }
}

function blender(q,l,k){
 const j=k%3
 q.box(0,.021,0,.246,.035,.261,ink,M.MATTE)
 q.box(0,.121,-.03,.229,.172,.179,steel,M.METAL)
 q.box(0,.101,.077,.221,.129,.1,ink,M.GLAZE)
 q.box(0,.19,0,.163,.049,.173,ink,M.MATTE)
 q.pole(0,0,.214,.212,.062,0xabb3ac,M.CHROME,.088,8)
 if(j){
  let h=j===1?.124:.172
  q.pole(0,0,.216,h,.066,j===1?0xca583b:0xb8b456,M.GLAZE,.063+h*.138,8)
 }
 q.pole(0,0,.424,.018,.094,ink,M.GLAZE,.092,8)
 q.pole(0,0,.442,.026,.04,ink,M.MATTE,.036,10)
 for(let y of [.251,.399])q.pipe([.062,y,0],[.122,y,0],.008,steel,M.METAL,.01,6)
 q.pole(.12,0,.251,.146,.01,steel,M.METAL,.009,6)
 glass(q,0,.252,.148,.519,.137,.191)
 if(l===2){
  for(let s of [-1,1])q.box(s*.121,.341,-.033,.014,.386,.062,ink,M.MATTE)
  q.box(0,.522,0,.26,.024,.286,0x393c3b,M.METAL)
  q.front(0,.119,.13,.077,.037,0x90b99b,M.GLOW)
  for(let i=0;i<6;i++)q.disk((i-2.5)*.027,.078,.13,.007,.008,i===5?0xd05435:cream,M.MATTE,8)
  for(let i=0;i<8;i++)q.front(.008,.24+i*.021,.074+i*.0025,i%2?.016:.03,.002,cream)
 }
}
function steelCounter(f,l){
 const len=7.995,q=f.sub(2.544,-5.963,pi/2)
 q.box(0,1.452,-.008,8.687,2.543,.06,0xeadac0,M.EGGSHELL)
 if(l===2)for(let i=1;i<=21;i++)q.box(0,.16+i*.112,.022,8.689,.006,.004,0xc4af8f,M.PLANK)
 q.box(0,.487,.311,len,.829,.621,0x9c9789,M.METAL)
 q.box(0,.946,.353,len+.019,.089,.721,steel,M.CHROME)
 for(let i=0;i<13;i++){
  const a=q.sub(-3.708+i*.618,0)
  a.box(0,.486,.633,.61,.803,.074,i<5?steel:0xcfc9b6,M.METAL)
  a.box(0,.703,.695,.267,.023,.051,ink,M.METAL)
 }
 const r=q.sub(-1.158,0)
 for(let j of [-1,1])r.box(.84*j,1.322,.268,.036,.72,.46,steel,M.METAL)
 for(let i=0;i<3;i++){
  const u=r.sub(0,.26,0,.988+i*.332)
  u.box(0,.031,0,1.703,.039,.444,steel,M.METAL)
  if(i<2)for(let a=0;a<4;a++){
   const t=u.sub((a-1.5)*.399,0)
   t.box(0,.131,0,.347,.167,.341,0x605b52,M.METAL)
   t.box(0,.217,0,.365,.02,.367,steel,M.CHROME)
   if(l===2)for(let j=0;j<12;j++){
    const p=(j%4-1.5)*.078,z=(Math.floor(j/4)-1)*.091
    t.ball(p,.247+sin(j)*.018,z,.046,[orange,gold,0xd14b35,apple][(a+i)%4],M.GLAZE,.046,.051,6)
   }
  }
 }
 for(let k=0;k<5;k++)blender(q.sub(.111+k*.396,.361,.015*cos(k),.987),l,k)
 for(let i=0;i<3;i++){
  const p=q.sub(2.346+i*.351,.237,0,.992)
  p.pole(0,0,0,.369,.118,cream,M.MATTE,.113,12)
  p.pole(0,0,.37,.032,.114,apple,M.METAL,.107,12)
  p.front(0,.206,.118,.129,.14,white,M.SIGN,jarStamp())
  sign(p,0,.156,.122,.127,.037,['whey','soy','chia'][i],leafColor,'Sans',776)
 }
 q.box(3.592,1.244,.33,.716,.499,.683,steel,M.METAL)
 q.box(3.59,1.247,.676,.617,.402,.036,ink,M.MATTE)
 q.box(3.59,1.243,.702,.493,.203,.026,0x37474a,M.GLAZE)
 q.box(3.59,1.418,.751,.461,.031,.064,steel,M.CHROME)
 sign(q,3.589,1.248,.724,.238,.05,'READY',0xffce76,'Narrow',751)
}
const leafColor=0x466728
function snackShelf(f,l){
 const q=f.sub(-1.269,-10.083)
 q.box(0,1.286,-.116,1.673,2.529,.179,birch,M.MAPLE)
 q.box(0,.261,.127,1.665,.512,.51,grain,M.MAPLE)
 for(let i=0;i<4;i++){
  const t=q.sub(0,.11,0,.485+i*.354)
  t.box(0,.028,0,1.613,.046,.417,grain,M.MAPLE)
  t.box(0,.058,.209,1.606,.041,.019,steel,M.METAL)
  for(let j=0;j<7;j++){
   const s=t.sub((j-3)*.223,.016,-.105*sin(i*9+j)),k=(i+Math.floor(j/4))%4
   const bag=[0xb54b2c,0x8b395c,0xefaa2c,leafColor][k]
   s.box(0,.171,0,.176,.218,.106,bag,M.GLAZE)
   s.box(0,.281,0,.187,.043,.037,tint(bag,1.222),M.MATTE)
   if(l===2){
    s.disk(0,.181,.057,.065,.056,cream,M.MATTE,12)
    sign(s,0,.18,.061,.113,.034,['fruit','berry','mango','kale'][k],bag,'Sans',815)
    for(let h=0;h<3;h++)s.box(0,.269+.009*h,.019,.184,.003,.003,bag,M.MATTE)
   }
  }
 }
 q.box(0,2.137,0,1.234,.326,.129,cream,M.PLANK)
 sign(q,0,2.136,.068,1.014,.154,'on the go',leafColor,'Sans',755,-1)
 const p=f.sub(1.514,-10.026)
 p.box(0,1.219,0,1.753,2.409,.147,0xc4c696,M.PLANK)
 p.box(0,1.106,.092,1.095,2.155,.058,0x925e42,M.MAPLE)
 p.box(-.413,1.012,.163,.063,.329,.042,steel,M.METAL)
 p.front(0,1.554,.123,.516,.161,pine)
 sign(p,0,1.546,.126,.466,.081,'TEAM',cream,'Sans',750,4)
}

function handoff(f,l){
 const q=f.sub(.485,-6.118,pi/2,1.111)
 // The pickup sign hangs over the cold shelf, parallel to the door.
 const v=f.sub(-.747,-6.721,-.122)
 v.box(0,2.296,0,.784,.41,.083,birch,M.MAPLE)
 for(let s of [-1,1]){
  v.pole(s*.31,0,2.471,.267,.012,steel,M.METAL)
  const face=v.sub(0,0,s<0?pi:0)
  face.front(0,2.293,.043,.739,.365,0xf5ead3)
  sign(face,0,2.373,.047,.661,.093,'mobile order',leafColor,'Sans',708)
  sign(face,0,2.214,.047,.674,.111,'PICK UP',pine,'Narrow',594,2)
 }
 q.box(-.249,.044,.005,1.827,.086,.451,steel,M.METAL)
 for(let i=0;i<3;i++){
  const t=q.sub(-.416+i*.355,.026,0,.087)
  smoothie(t,l,i)
  t.front(0,.084,.054,.053,.063,cream)
  sign(t,0,.084,.057,.043,.027,'0'+(i+6),ink,'Narrow',719)
 }
 // Recessed stainless ingredient wells and splash guard.
 const h=q.sub(1.777,-.054)
 h.box(0,.068,0,1.616,.136,.493,steel,M.METAL)
 for(let i=0;i<5;i++){
  const t=h.sub((i-2)*.302,0)
  t.box(0,.155,0,.271,.037,.392,ink,M.METAL)
  t.box(0,.177,0,.253,.019,.37,steel,M.CHROME)
  t.box(0,.213,0,.141,.033,.042,ink,M.METAL)
 }
 for(let x of [-.863,.863]){
  h.box(x,.323,.185,.039,.644,.037,ink,M.METAL)
  h.pipe([x,.608,.195],[x,.53,-.238],.017,steel,M.METAL)
 }
 glass(h,0,1.736,.072,.619,.194,.316)
 h.box(0,.611,.193,1.773,.034,.031,ink,M.METAL)
 h.front(0,.382,.198,.479,.122,cream,M.SIGN,bladeArt())
 const k=q.sub(2.758,-.114)
 for(let j=0;j<3;j++){
  const a=k.sub(0,-j*.119)
  smoothie(a,l,j,true)
  for(let i=0;i<17;i++)a.pole(0,0,.159+i*.011,.012,.051,cream,M.GLAZE,.051,9)
 }
 const b=q.sub(-1.635,-.001)
 b.box(0,.093,0,.311,.186,.293,ink,M.MATTE)
 b.box(0,.194,0,.282,.027,.21,steel,M.METAL)
 b.box(0,.229,0,.186,.076,.15,cream,M.MATTE)
 for(let j=0;j<3;j++){
  const u=b.sub(-.244,-.123+j*.114)
  u.pole(0,0,0,.17,.053,steel,M.CHROME,.048,10)
  for(let h=0;h<(l===2?16:3);h++){
   const x=sin(1.3*h)*.027,z=cos(4.694*h)*.031
   u.pipe([x,.166,z],[x*1.347,.25+.021*sin(h*9.61),z*1.483],.005,j===1?orange:cream,M.GLAZE,.005,6)
  }
 }
}
function case85(f,l){
 const q=f.sub(1.521,-1.783,.517)
 q.box(0,.439,0,.665,.815,.549,grain,M.MAPLE)
 q.box(0,.698,.193,.657,1.156,.173,ink,M.METAL)
 q.box(0,.799,.267,.613,.969,.049,steel,M.METAL)
 for(let n=0;n<3;n++){
  const y=.247+n*.319
  q.box(0,y,.293,.613,.031,.339,steel,M.METAL)
  q.box(0,y-.019,.45,.599,.023,.026,0xffeab8,M.GLOW)
  for(let j=0;j<5;j++){
   const p=q.sub((j-2)*.114,.364,0,y+.017)
   const c=[0xcd6336,0x82ad53,0xc54725,0xf4bf3a,0xc3553e][(n+j)%5]
   p.pole(0,0,0,.169,.044,c,M.GLAZE,.042,10)
   p.pole(0,0,.164,.022,.042,c,M.GLAZE,.024,10)
   p.pole(0,0,.182,.017,.022,ink,M.MATTE,.022,10)
   if(l===2)p.front(0,.098,.044,.062,.084,white,M.SIGN,jarStamp())
  }
 }
 q.box(0,1.217,.292,.636,.181,.361,leafColor,M.METAL)
 sign(q,0,1.222,.477,.568,.078,'fresh juices',cream,'Sans',740)
 glass(q,0,.631,.216,1.148,.471,.313)
 const t=f.sub(2.125,-.537,-.18)
 t.box(0,.463,0,.691,.853,.551,grain,M.MAPLE)
 t.box(0,.907,0,.71,.079,.576,quartz,M.TERRAZZO)
 t.pole(0,0,.941,.012,.184,ink,M.MATTE,.175,15)
 t.box(0,.748,.29,.17,.194,.025,leafColor,M.METAL)
 sign(t,0,.749,.305,.148,.071,'CUPS',white,'Sans',617)
}
