// Four very different frontages between Madrono and Castilleja.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {sash,pediment,skirt} from './carpentry.js'
import {sconce} from './woodwork.js'
import {pots} from './garden.js'
import {survey,snow,pearl,brick,bronze,windows,drains,shutters,attic,stack,panelDoor,archDoor,garage,casement} from './palySouthShell.js'

const steel=0x343a39,blue=0x445d72,mahogany=0x583e30,pine=0x224438

// Short exposed lookouts and knee braces under the two gables at 30.
function lookout(f,x,y,z,w,trim,l){
 if(!l)return
 const q=f.sub(x,z)
 q.box(0,y,0,.121,.169,w,trim,M.PLANK)
 q.box(0,y-.212,-w*.41,.12,.461,.103,trim,M.PLANK)
 q.beam([0,y-.457,-w*.462],[0,y-.021,w*.443],.099,.091,trim,M.PLANK)
}

const thirty=survey(49840,[0xc7c4bf,snow,0x877265,.746],s=>{
 const {F,l,trim,base}=s,f=F[0],g=F[8],ink=0x363735
 // The attic sash straddles the joint where the smaller gable returns.
 f.box(-2.736,4.81,.133,2.009,1.108,.203,s.color,M.STUCCO,29)
 casement(f,-2.735,4.81,.244,1.826,.923,2,1,steel,l,0x5b6866)
 casement(g,-.079,2.212,0,2.511,1.73,3,1,steel,l,0x80908b)
 casement(f,1.236,2.181,0,1.526,1.668,2,1,steel,l,0x9fa89f)
 casement(F[6],-.135,2.148,0,1.185,1.314,2,1,steel,l)
 panelDoor(f,-1.291,base,1.093,2.138,blue,trim,l,2)
 for(const x of [-2.174,-.388])sconce(f,x,2.676,.025,l)
 f.box(-.378,1.58,.038,.347,.09,.069,0x33302b,M.METAL)
 f.box(-1.291,base+.013,.585,1.432,.022,.74,0x6b574a,M.FABRIC)
 // The principal gable continues above the wing. Its inner rake is
 // a high eave, so only the lower outline is in the perimeter mesh.
 f.beam([-2.878,6.314,.217],[.819-6.371,4.806,.217],.204,.137,trim,M.PLANK)
 f.beam([-2.905,6.359,.215],[3.226,2.69,.215],.194,.141,trim,M.PLANK)
 for(const [x,y] of [[-2.884,6.033],[-.084,4.419],[2.568,2.876]])lookout(f,x,y,.152,.524,trim,l)
 for(const [x,y] of [[-1.971,3.436],[-.066,4.512],[1.856,3.501]])lookout(g,x,y,.198,.555,trim,l)
 for(const x of [-1.668,.005,1.633])lookout(F[5],x,4.401-Math.abs(x)*.539,.189,.557,trim,l)
 if(l){
  // Woven chair and ivory cushion by the right window.
  const t=f.sub(.614,.747,-.19,base)
  for(const a of [-1,1])for(const b of [-1,1])t.box(a*.305,.323,b*.3,.053,.666,.056,0x5c4a3e,M.PLANK)
  t.box(0,.356,0,.653,.139,.622,0x655243,M.PLANK)
  t.box(0,.466,.013,.591,.126,.559,0xdbcec1,M.FABRIC)
  t.box(0,.684,-.265,.637,.459,.082,0x604e40,M.PLANK)
  t.box(0,.696,-.157,.455,.342,.162,0xa3c4ba,M.FABRIC)
  for(const side of [-1,1])t.box(side*.301,.674,0,.069,.038,.676,0x594539,M.PLANK)
  pots(f,-2.437,.573,rng(3030),l,.886,0xe9f0cd,base)
 }
 // A second entrance is set into the tiny south-facing return of the
 // kitchen. Its glazed diamond pattern is visible down the drive.
 const d=F[4]
 panelDoor(d,.137,base,.97,2.069,blue,trim,l,0)
 d.front(.137,base+1.511,.141,.78,.833,0x758989,M.WINDOW)
 if(l)for(const a of [-1,1])for(const b of [-1,1]){
  d.beam([.137+a*.377,base+1.511,.154],[.137,base+1.511+b*.39,.154],.032,.029,trim,M.PLANK)
  d.beam([.137+a*.388,base+.927,.157],[.137-a*.388,base+.279,.157],.037,.033,tint(blue,1.316),M.PLANK)
 }
 casement(F[5],.025,2.091,0,1.742,1.453,2,1,steel,l)
 windows(s,[
  [1,2.076,1.417,1.419,2,-4.159,-1.355,3.762],
  [2,2.033,1.671,1.48,2,-3.778,-1.015,2.198],
  [2,4.916,1.414,1.092,2,.626],[3,2.101,1.357,1.353,2,-1.592,1.675]
 ],0,steel)
 stack(s.q,.44,.774,6.988,.87,.57,0xd4cabe,l,M.STUCCO,5.267)
 drains(s,[-1,1,3,4,6,9],.339,trim)
})

const cottageSheds=[
 survey(49871,[0xc8c5bc,pearl,0x796652,.196],s=>{
  garage(s.F[0],-.134,4.261,2.112,0xd9d7d2,s.trim,s.l,6)
  attic(s.F[0],-.209,2.789,.446,.229,s.trim,s.l,4)
  panelDoor(s.F[2],.961,.193,.813,1.898,blue,s.trim,s.l,2)
  casement(s.F[2],-.875,1.448,0,1.279,.882,2,2,steel,s.l)
  windows(s,[[3,1.383,1.238,.832,2,-.482],[4,1.411,1.356,.817,2,-2.832,.195,2.613]])
  drains(s,[1,5,-4])
 }),
 survey(49872,[0xbd9e86,pearl,0x88604f,.155],s=>{
  garage(s.F[0],0,4.36,1.985,0xe1dfda,pearl,s.l)
  attic(s.F[0],0,2.687,.52,.253,pearl,s.l,5)
  windows(s,[[1,1.444,1.276,.801,2,.51],[3,1.493,1.173,.722,2,-.529]])
  drains(s,[1,-3])
 })
]

const thirtySix=survey(49917,[0xb77960,0xc9b799,0x8a5947,.418,M.BRICK],s=>{
 const {F,l,base,color,trim}=s,f=F[0]
 // Large leaded living room light on the left. The two slender lights
 // straddle an exposed masonry fireplace stack all the way to the ridge.
 casement(f,-4.167,1.823,0,2.591,1.432,5,4,0xd9cdb8,l,0x8c9691)
 for(const x of [.331,4.565])casement(f,x,1.702,0,1.036,2.162,1,1,0xe7dcc4,l,0x8a9692)
 const kiln=0xae7058
 stack(f,2.356,.13,7.983,1.13,.827,0xb2816b,l,M.BRICK,.064,0)
 f.box(2.356,1.221,.178,1.804,2.311,.877,kiln,M.BRICK,31)
 f.box(2.356,2.644,.158,1.562,.562,.852,color,M.BRICK,31)
 f.box(2.356,3.104,.145,1.316,.392,.839,tint(color,.98),M.BRICK,31)
 f.box(2.356,7.974,.132,1.234,.117,.884,kiln,M.BRICK,31)
 archDoor(f,-1.671,base,1.282,2.407,0x533d32,0xb58b73,l,M.BRICK,true)
 sconce(f,-.71,2.309,.024,l)
 // Sills, soldier courses and the corner returns of the front brickwork.
 for(const [x,y,w,h] of [[-4.167,1.823,2.591,1.432],[.331,1.702,1.036,2.162],[4.565,1.702,1.036,2.162]]){
  f.box(x,y-h/2-.087,.057,w+.286,.104,.164,0xd5c7ac,M.STONE,29)
  if(l){
   f.box(x,y+h/2+.132,.019,w+.246,.154,.044,tint(color,.874),M.BRICK,29)
   const n=Math.round(w/.1)
   if(l===2)for(let j=0;j<n;j++){
    const step=(w+.197)/n
    f.front(x+step*(j+.5-n/2),y+h/2+.138,.045,step-.009,.17,tint(color,.911+(j*13%7)*.033),M.STUCCO)
   }
  }
 }
 if(l)for(const x of [-5.833,-3.895,-2.417,1.309,3.527,5.646])
  f.box(x,3.147,.044,.094,.172,.158,kiln,M.BRICK,29)
 windows(s,[
  [1,1.752,1.258,1.589,2,-1.249,1.027],[2,1.708,1.236,1.512,2,.104],
  [3,1.702,1.474,1.491,2,-.455,3.791],[3,4.35,1.285,1.207,2,-1.987,2.254],
  [4,1.683,1.433,1.364,2,.128],[6,1.644,1.855,1.414,2,1.233],
  [6,4.044,1.219,1.166,2,-1.274],[7,1.634,1.721,1.432,2,-4.216,-1.251,2.057,4.822],
  [7,4.288,1.34,1.197,2,-2.797,.734,4.264],[9,1.749,1.638,1.628,2,-1.495,1.403]
 ],-2,trim)
 drains(s,[-1,1,-4,7,8],.233,0x78624f)
},[[3,-3.713,mahogany],[6,-1.438,mahogany]])

function carriageBay(f,x,l){
 const t=f.sub(x,.012,0,.162),r=1.172,h=1.915,rise=.269,c=0x403730,n=l?16:8
 t.box(0,h*.5,.029,2*r,h,.065,c,M.PLANK,29)
 t.ring(0,h,.089,r,rise,.104,0x837668,M.STONE,n)
 for(let j=0;j<n;j++){
  const p=a=>t.p(r*cos(a),h+rise*sin(a),.063)
  t.b.tri(t.p(0,h,.063),p(j*pi/n),p((j+1)*pi/n),c,M.PLANK)
 }
 for(const side of [-1,1])t.box(side*(r+.052),h*.5,.05,.096,h,.112,0x9f9286,M.STONE,29)
 if(!l)return
 for(let i=-5;i<=5;i++){
  const x=i*r/6,H=h+rise*Math.sqrt(1-(x/r)**2)-.026
  t.front(x,H*.5,.069,.021,H,tint(c,.604))
 }
 t.box(0,1.036,.081,.068,2.071,.033,tint(c,1.19),M.PLANK)
 for(let k of [-1,1]){
  const u=k*r*.5
  t.front(u,1.668,.077,.872,.394,0x68736f,M.WINDOW)
  for(let j=-1;j<=1;j++)t.box(u+j*.218,1.668,.093,.029,.413,.027,c,M.PLANK,29)
  for(const y of [.286,1.297])t.box(u,y,.089,1.108,.099,.062,tint(c,1.183),M.PLANK,29)
  t.beam([k*.098,.321,.086],[k*1.095,1.27,.086],.106,.059,tint(c,1.118),M.PLANK)
  t.box(k*.131,.938,.137,.047,.204,.072,bronze,M.METAL)
 }
 sconce(f,x,2.676,.021,l)
}

function balcony(s){
 const {F,l,trim,base}=s,f=F[10]
 casement(f,.517,4.196,0,1.135,1.536,2,4,trim,l)
 casement(f,.639,1.677,0,1.769,1.443,2,4,trim,l)
 panelDoor(f,-1.144,base,.901,2.037,0x57412e,trim,l,3)
 f.box(0,3.024,.86,3.963,.19,1.739,trim,M.PLANK)
 f.box(-.046,3.119,.864,3.849,.063,1.766,0xb49771,M.PLANK)
 for(let k of [-1,1])f.box(k*1.687,1.595,1.421,.156,2.988,.154,snow,M.PLANK)
 for(const [x,z,a,w] of [[0,1.659,0,3.81],[-1.87,.811,pi/2,1.627]]){
  const q=f.sub(x,z,a,3.153)
  q.box(0,.857,0,w+.109,.112,.134,trim,M.PLANK)
  q.box(0,.1,0,w,.061,.087,trim,M.PLANK)
  const n=l?Math.round(w/.197):3
  for(let j=0;j<=n;j++)q.box((j/n-.5)*w,.434,0,j%n?.059:.127,.889,.093,trim,M.PLANK)
 }
 skirt(f,.48,3.025,2.651,1.984,.42,.268,s.shingles,trim,l)
 if(l)for(const u of [-1.718,-.222,1.091,1.648])
  f.beam([u,2.461,.074],[u,2.942,1.401],.108,.112,trim,M.PLANK)
}

const fifty=survey(49933,[0xeceae2,0x46392f,0x504a44,.438],s=>{
 const {F,l,base,trim,shingles}=s,f=F[0],g=F[2],a=-3.596
 // Asymmetrical English revival gable. The dark timbers are full
 // thickness, including the verge above the recessed central casement.
 const t=f.sub(a,0)
 t.box(0,3.255,.098,3.472,.221,.164,trim,M.PLANK)
 t.box(0,5.546,.098,3.472,.161,.169,trim,M.PLANK)
 casement(t,0,4.411,.023,1.106,1.917,2,5,trim,l,0x737e7d)
 for(const side of [-1,1]){
  for(const [u,lo,hi] of [[.634,3.316,6.722],[1.674,3.198,5.861]])
   t.box(side*u,(lo+hi)*.5,.081,.148,hi-lo,.135,trim,M.PLANK)
  t.beam([side*.685,3.317,.078],[side*1.607,5.485,.078],.13,.132,trim,M.PLANK)
  t.beam([-.016,7.374,.336],[side*2.038,5.554,.336],.176,.162,trim,M.PLANK)
 }
 // Rendered stoop and raised quoin over the recessed arched panel.
 t.box(0,1.568,.067,1.974,2.799,.155,0xd7d0c0,M.STONE,29)
 archDoor(t.sub(0,.157),.023,base,1.154,2.331,mahogany,0xcebfaa,l,M.STONE)
 t.box(.025,2.889,.279,.273,.302,.221,0xd9cbb7,M.STONE)
 sconce(t,-1.066,2.198,.068,l)
 casement(f,-.005,1.624,.017,1.799,1.448,3,4,trim,l)
 casement(f,3.422,1.485,.016,1.242,1.757,2,5,trim,l)
 pediment(f,3.44,2.725,.431,2.323,1.081,1.39,trim,s.color,shingles,l,M.STUCCO)
 f.box(3.435,2.503,.04,1.804,.117,.186,trim,M.PLANK)
 for(const x of [-1.373,1.373])carriageBay(g,x,l)
 casement(g,.084,4.324,.034,1.93,1.705,3,4,0x66554a,l)
 g.box(.079,3.412,.072,2.233,.098,.187,0xcbbda6,M.STONE)
 balcony(s)
 stack(s.q,-1.834,-.744,9.465,.988,.764,0xd3c6b2,l,M.STUCCO,6.655,0)
 stack(s.q,9.327,.107,7.668,.863,.759,0xd9cbb1,l,M.STUCCO,5.291,0)
 for(const [i,y,w,h,n,...centres] of [
  [3,1.554,1.284,1.377,2,-1.583,.957],[3,4.267,1.366,1.596,2,-1.455,1.013],
  [4,1.694,1.582,1.291,2,-1.755],[4,4.33,1.658,1.474,2,-1.411,1.015],
  [6,1.774,2.046,1.507,3,-3.878,2.283],[6,4.414,1.848,1.569,2,-3.791,-.43,3.428],
  [8,1.65,1.788,1.41,2,-.147],[8,4.437,1.559,1.425,2,-.083],
  [9,1.566,1.771,1.377,2,-2.039,1.857],[9,4.403,1.578,1.639,2,-2.019,1.663]
 ])for(const x of centres)casement(F[i],x,y,.019,w,h,n,3,trim,l)
 for(const x of [-1.567,-.653,3.886])panelDoor(F[6],x,base,.808,2.181,trim,pearl,l,2)
 drains(s,[-1,1,3,-4,7,10],.295,0x554a3f)
},[[4,1.534,mahogany]])

// The rear pavilion and its rectangular array postdate the 2020 point cloud.
const poolHouse=survey(65882,[0xe6ddd1,0xe8e2d6,0x665b52,.241],s=>{
 const {F,l,base,trim}=s
 for(const x of [-3.155,-.04,3.082])casement(F[3],x,1.482,0,2.312,2.226,3,1,bronze,l)
 windows(s,[[0,1.488,1.878,1.471,2,-2.103,.222],[1,1.49,1.239,1.201,2,-3.137,.115,3.123],[2,1.388,2.047,1.511,2,-2.155,1.014]],0,bronze)
 panelDoor(F[0],2.509,base,1.03,2.147,0x78604e,trim,l,3)
 for(const sign of [-1,1]){
  const g=sign<0?s.q.sub(0,0,pi):s.q
  for(let j=0;j<4;j++){
   const z=(j-1.5)*1.254
   g.beam([.207,4.731,z],[3.931,3.078,z],.091,1.201,0x3f4b53,M.METAL)
   if(l){
    for(const z0 of [z-.582,z+.582])g.beam([.205,4.783,z0],[3.93,3.131,z0],.035,.033,0xaca89a,M.METAL)
    for(let k=1;k<=4;k++)g.box(.201+k*.744,4.795-k*.331,z,.031,.033,1.185,0x828885,M.METAL)
   }
  }
 }
 drains(s,[-2,3,4])
})

function dormer(s,x){
 const {F,l,trim,shingles}=s,f=F[0].sub(x,-.431)
 f.box(0,4.302,-.91,1.461,1.702,1.853,trim,M.CLAP,31)
 pediment(f,0,5.117,.129,1.819,.554,1.897,trim,trim,shingles,l)
 sash(f,0,4.545,.038,.771,.985,1,trim,l,2,0x889490)
 for(const u of [-1,1]){
  f.box(u*.613,4.49,.083,.13,1.31,.202,trim,M.PLANK)
  if(l)f.box(u*.602,4.942,.133,.24,.073,.199,tint(trim,.91),M.PLANK)
 }
}

const fiftyFour=survey(49865,[0xecece7,snow,0x484443,.438,M.CLAP],s=>{
 const {F,l,base,trim,shingles}=s,f=F[0]
 for(const x of [-3.134,3.014]){
  dormer(s,x)
  sash(f,x,1.867,0,1.214,1.621,1,trim,l,3)
  shutters(f,x,1.867,1.214,1.621,pine,l,.443)
 }
 // A narrow pediment over the green door, brick steps and raised
 // panel pilasters. The little vent in the apex faces Churchill.
 pediment(f,-.023,2.986,.573,2.721,1.183,1.101,trim,s.color,shingles,l)
 f.box(-.022,1.603,.119,2.315,2.858,.273,s.color,M.CLAP,29)
 panelDoor(f.sub(0,.269),-.02,base,1.153,2.268,pine,trim,l,0)
 for(const sign of [-1,1]){
  f.box(sign*.841,1.701,.35,.23,2.481,.227,trim,M.PLANK)
  for(const y of [.575,2.735])f.box(sign*.841,y,.366,.357,.139,.286,trim,M.PLANK)
 }
 sconce(f,-.022,3.271,.67,l)
 f.box(-.021,2.892,.448,2.124,.104,.316,trim,M.PLANK)
 garage(F[2],.775,4.781,2.228,0xe5e5e1,trim,l,4)
 casement(F[2],-2.42,1.57,.024,.792,.751,2,2,trim,l)
 // Both chimney heads show above the steeply pitched roof.
 stack(s.q,5.827,.163,7.479,.852,.634,pearl,l,M.BRICK,5.348,0)
 stack(F[3],.306,.191,5.518,.791,.561,pearl,l,M.BRICK,.116,0)
 windows(s,[
  [1,1.739,1.079,1.328,1,.411],[3,1.583,1.025,.836,1,-1.544,1.948],
  [4,1.468,1.128,.872,2,-7.223,-4.119],[4,1.814,1.268,1.473,1,1.217,4.992,7.308],
  [5,1.861,1.219,1.537,1,-2.328,1.577],[5,4.863,1.149,1.377,1,.085]
 ],2)
 attic(F[5],.052,5.978,.337,.211,trim,l,4)
 drains(s,[-1,1,3,5,6],.25,trim)
},[[4,-.832,pine]])

export const churchillMiddle=[thirty,thirtySix,fifty,poolHouse,fiftyFour,...cottageSheds]
