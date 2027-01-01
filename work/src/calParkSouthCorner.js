// Pre-redevelopment corner at Park and Sherman. On the Sherman side the
// circular windows and gate belong to the same white shell as the Park
// lobby. The brick apron wraps around the glass under the corner canopy.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
import {door} from './millwork.js'
import {site,west,east,glass,solid,extent,local,plant} from './calParkFrame.js'
import {white,ink,lead,awning,drain} from './calParkSpans.js'

const shell=0xe7e1d4,metal=0xa79e8f,felt=0xa19482,sash=0x392f29
const side=254.138,edge=113.789,red=0xac7256
const base=.148
const grade=(x,z)=>{
 const [u,v]=local(x,z)
 if(u>254.509&&u<258.528&&v>114.161&&v<115.532)return base
 if(u>254.504&&u<256.611&&v>121.21&&v<132.751)return base
 return null
}

function porthole(t,l,x,y){
 const n=l===2?20:12
 t.pipe([x,y,.002],[x,y,.049],.529,sash,M.METAL,.506,n)
 t.pipe([x,y,.053],[x,y,.064],.469,0x777882,M.GLASS,.468,n)
 if(!l)return
 const p=i=>t.p(x+.509*Math.cos(2*pi*i/n),y+.509*Math.sin(2*pi*i/n),.072)
 for(let i=0;i<n;i++)t.b.tube(p(i),p(i+1),.026,.026,0xc8b9a7,M.METAL,5,false)
}
function screen(q,l,w,h=2.294){
 const n=Math.ceil(w/2.95),u=w/n
 q.box(0,.203,.019,w,.133,.147,metal,M.METAL)
 q.box(0,h+.214,.009,w,.066,.058,metal,M.METAL)
 for(let j=0;j<=n;j++){
  const x=-w/2+j*u
  q.pole(x,.062,.123,h+.154,.032,metal,M.METAL,.033,6)
  if(j===n)break
  const mid=x+u/2
  q.box(mid,h/2+.223,.02,u-.076,h-.106,.018,0x254233,M.FABRIC)
  if(l){
   q.front(mid,.323,.038,u-.117,.037,0x182e25,M.FABRIC)
   for(let k=0;k<6;k++){
    for(let s of [-1,1])q.front(mid+s*(u*.5-.086),.414+k*.321,.043,.033,.021,0x909082,M.METAL)
   }
  }
 }
}

function cart(f,l,c){
 f.box(0,.689,0,.584,.881,.714,c,M.MATTE)
 f.box(0,1.105,.009,.656,.108,.803,tint(c,1.11),M.MATTE)
 for(let s of [-1,1])f.pipe([s*.234,.248,-.242],[s*.355,.248,-.242],.111,ink,M.MATTE,.111,7)
 if(!l)return
 for(const s of [-1,1])f.box(s*.228,.701,.366,.043,.683,.028,tint(c,1.149),M.MATTE)
 f.box(0,1.133,-.444,.421,.047,.057,ink,M.MATTE)
 f.front(0,.882,.367,.144,.081,0xb7beb4)
}

function parkBays(f,l,g){
 const open=f.sub(256.458,129.885,west)
 const low=f.sub(256.449,123.933,west)
 const board=low.sub(-.027,1.078)
 const carts=[[127.911,0x324741,.087],[130.472,0x393a39,-.058],[131.211,0x2b5781,.061]]
 if(g){
  g.rect(board,0,.068,3.065,.314,.041)
  for(let [v]of carts)g.rect(f,254.886,v,.785,.674,.04)
  return
 }
 f.flat(255.5575,base,126.9805,2.107,11.541,0xb7b09f,M.CONCRETE)
 f.flat(256.5181,base+.005,129.888,.122,5.541,red,M.BRICKWALK)
 for(let v of [127.192,132.522])f.flat(255.512,base+.007,v,2.112,.114,red,M.BRICKWALK)
 screen(open,l,5.336,2.201)
 screen(low,l,5.272,2.262)
 for(let [v,c,a]of carts)cart(f.sub(254.886,v,west+a),l,c)
 // No commercial artwork is set on the development notice. Its simple
 // massing diagram uses the stepped roof profile and paired courtyards.
 board.box(0,1.861,.137,2.994,1.211,.092,0x49434b,M.METAL)
 board.front(0,1.982,.198,2.844,.848,0x899bad,M.MATTE)
 board.front(0,1.419,.202,2.867,.218,white)
 if(l){
  sign(board,0,1.425,.209,2.241,.126,'123 SHERMAN AVENUE',sash,'Sans',700,13)
  for(let i=0;i<4;i++){
   const t=board.sub((i-1.5)*.612,.191)
   const y=1.799+(i===1||i===2?.131:0)
   t.front(0,y,.019,.599,.396,0xd4c7b2)
   for(let k=0;k<3;k++)t.front(0,y-.113+k*.113,.028,.574,.069,0x54596a)
  }
  board.front(0,1.655,.232,2.85,.088,0x637548)
  for(let s of [-1,1]){
   board.box(1.313*s,.912,.066,.076,1.524,.082,0x997455,M.PLANK)
   board.beam([s*1.599,.174,.073],[s*.804,1.46,.077],.093,.118,metal,M.METAL)
  }
 }
}

function sherman(f,l,g){
 // Two projecting piers enclose the recessed steel and glass doors.
 solid(f,g,258.172,edge,261.556,115.516,7.901,shell)
 solid(f,g,266.877,edge+.012,270.451,115.513,7.894,shell)
 if(g){g.rect(f,264.195,113.971,5.356,.129,.041);return}
 const q=f.sub(264.215,edge-.012,pi)
 const left=q.sub(4.373,0),right=q.sub(-4.443,0)
 porthole(left,l,0,1.653)
 porthole(left,l,.085,5.453)
 porthole(right,l,0,1.647)
 screen(q.sub(0,-.217),l,5.32,2.466)
 glass(q,l,0,3.162,-1.709,5.153,5.712,7,sash,0x827973,M.GLASS,.054,5.181)
 awning(q,l,0,5.395,6.031,0x948775,.883,1.017,0)
 q.box(0,6.708,-.809,5.333,1.109,1.638,shell,M.STUCCO)
 for(let t of [left,right]){
  for(let y of [2.904,4.239,7.169])t.front(0,y,.021,3.348,.023,0xa19485)
  t.box(0,7.889,.011,3.367,.089,.162,metal,M.METAL)
 }
 // Under the awning, leave a clear view into the recess from both streets.
 f.flat(256.5185,base,114.8465,4.019,1.371,0xa37961,M.BRICKWALK)
 f.box(255.55,4.174,114.443,6.024,.535,6.051,shell,M.STUCCO)
 f.box(255.565,3.922,114.443,6.097,.104,6.119,0xc2b7a4,M.METAL)
 f.box(255.579,1.981,115.543,3.157,3.806,.169,0x575050,M.METAL)
 const t=f.sub(256.129,115.369,pi)
 glass(t,l,0,1.978,.028,4.103,3.589,4,sash,0x777267,M.GLASS,.044,2.858)
 f.pole(253.996,115.419,.141,3.816,.063,ink,M.IRON,.063,8)
 sign(t,.192,3.372,.143,1.371,.334,'2501',white,'Sans',540,17)
 if(l)for(let x of [254.729,256.766]){
  f.box(x,3.841,113.772,.234,.072,.236,metal,M.METAL)
  f.flat(x,3.799,113.772,.174,.181,0xfbd5a2,M.GLOW)
 }
}

function southGate(f,l,g){
 const q=f.sub(254.822,137.387,west)
 if(g){
  g.rect(q,0,.266,9.017,.781,.056)
  return
 }
 q.box(0,.602,.118,9.113,1.041,.228,0xcdbca7,M.STUCCO)
 q.box(0,1.073,.113,9.122,.076,.289,shell,M.CONCRETE)
 screen(q.sub(0,.111,0,.914),l,8.99,1.439)
 q.box(0,.236,.506,8.904,.242,.577,0x675143,M.SOIL)
 const r=rng(14801)
 for(let i=0;i<13;i++){
  const x=(i-6)*.692
  bush(q,x,.219,.522,.403,r.b(.425,.898),r.pick([0x716c3c,0x617345,0x687733]),r,1,i<5?0xc487b8:0)
  if(l)tuft(q,x,.242,.735,.492,.527,0x738446,rng(Math.round(563*x)))
 }
}

function corner(f,l,g){
 const back=256.516
 // Inset lobby, full-depth entrance closed behind the green screen,
 // and the three projecting pilasters below the flat upper floor.
 solid(f,g,back,115.522,270.445,132.818,7.222,shell)
 solid(f,g,side,115.472,back-.004,121.238,7.214,shell)
 solid(f,g,side+.018,121.248,back-.008,127.08,4.109,shell,M.STUCCO,3.047)
 solid(f,g,side+.031,127.088,back-.011,132.803,7.283,shell,M.STUCCO,3.031)
 solid(f,g,side+.013,126.678,back-.021,127.184,3.178,shell)
 solid(f,g,side+.01,132.461,back-.018,132.821,3.108,shell)
 sherman(f,l,g)
 parkBays(f,l,g)
 southGate(f,l,g)
 if(g)return

 const q=f.sub(side-.009,123.975,west)
 glass(q,l,0,5.423,-2.369,5.877,2.552,5,sash,0x7d746d,M.GLASS)
 awning(q,l,0,6.047,5.998,felt,.965,1.011,0)
 for(let s of [-1,1]){
  q.beam([s*2.198,6.347,-.461],[s*.621,4.08,-.442],.134,.149,sash,M.METAL)
  q.box(s*2.586,5.145,-.429,.114,2.24,.191,sash,M.METAL)
 }
 q.box(.047,6.877,-1.018,6.143,.764,2.133,0xcec4af,M.STUCCO)
 q.box(3.536,7.593,-.084,10.602,1.012,.226,shell,M.STUCCO)
 q.box(-5.216,7.516,-.098,6.997,1.156,.248,shell,M.STUCCO)
 q.front(5.928,6.52,.004,5.598,1.16,0xc2b6a3)
 q.front(-5.619,6.504,.021,5.54,1.144,0xc2b6a3)
 for(const k of [2.962,4.063,7.092])q.front(3.892,k,.09,9.94,.017,0xac9c88)
 for(let v of [121.56,126.534,129.87])q.front(v-123.975,5.592,.092,.019,4.903,0xb9aa95)
 const w=f.sub(side-.013,117.892,west)
 // The Park sidewalk runs right up to the projecting metal sill.
 // Set the sill 20 mm above the paving while keeping the head level.
 glass(w,l,-.395,2.034,.018,3.693,3.703,4,sash,0x6b6867,M.GLASS,.047,2.853)
 door(w,-.649,.164,1.886,2.812,sash,l,'',true,M.GLASS)
 sign(w,-.62,3.364,.132,1.137,.286,'2501',white,'Sans',510,16)
 for(let a of [3.681,6.249,7.976])w.front(2.279,a,.058,1.838,.017,metal)
 const gap=q.sub(3.566,-2.205)
 gap.box(-3.523,3.031,1.173,5.379,.102,2.099,0x938370,M.METAL)
 gap.box(2.328,3.006,1.114,5.254,.107,2.239,0x968b7d,M.METAL)
 const line=f.sub(269.784,129.831)
 // The roof sits behind the street parapet. Close the soffit over the
 // glass bay instead of carrying a thin gravel plane past the front wall.
 f.box(262.337,7.214,124.076,15.814,.208,17.396,shell,M.STUCCO)
 f.flat(262.331,7.326,124.093,15.739,17.347,0xaeaaa0,M.GRAVEL)
 f.box(256.289,7.185,115.487,4.264,.41,.426,shell,M.CONCRETE)
 line.box(.412,7.606,-6.109,.221,.783,18.124,shell,M.STUCCO)
 for(let v of [116.373,117.645,123.979,125.986])plant(f,l,v<120?265.389:262.054,v,7.358,1.244,1.108,.827)
 if(!l)return
 const meter=q.sub(-3.525,.064)
 meter.box(0,1.28,.051,.383,.728,.314,metal,M.METAL)
 meter.pipe([0,1.381,.197],[0,1.381,.453],.137,ink,M.METAL,.116,8)
 meter.pipe([0,1.381,.451],[0,1.381,.491],.109,white,M.GLASS,.093,8)
 for(let x of [-.107,.12])meter.pole(x,.118,.155,.842,.037,metal,M.METAL,.037,6)
}

function shed(f,g,l,a,b,c,x,X,y,Y,h,gray){
 // Two different sloped roofs, both ridges running east-west.
 const u=(x+X)/2,w=X-x
 if(g){
  solid(f,g,x,a,X,c,Math.min(y,Y),gray,M.METAL)
  return
 }
 // One UV cycle is one rib. Give the sloping faces the same vertical
 // alignment and 123 mm spacing as the full-height wall below.
 const ribs=1/.123
 for(const [z,v,r]of [[a,y,pi],[c,Y,0]]){
  const q=f.sub(u,z,r)
  q.front(0,(v+.013)/2,0,w,v-.013,gray,M.FLUTED_METAL,[0,0,w*ribs,v])
 }
 const p=(z,t,s)=>f.p(u+s*(w/2+.081),t,z)
 f.b.quad(p(a,y,-1),p(b,h,-1),p(b,h,1),p(a,y,1),tint(gray,1.093),M.TIN)
 f.b.quad(p(b,h,-1),p(c,Y,-1),p(c,Y,1),p(b,h,1),gray,M.TIN)
 for(let s of [-1,1]){
  const t=f.sub(u+s*(w/2),0,s<0?west:east)
  const m=Math.min(y,Y),start=s===1?c:a
  const facet=points=>{
   if(s>0)points.reverse()
   const uv=points.flatMap(([z,v])=>[-s*(z-start)*ribs,v])
   t.b.tri(...points.map(([z,v])=>t.p(-s*z,v,0)),gray,M.FLUTED_METAL,null,uv)
  }
  t.front(-s*(a+c)/2,(m+.013)/2,0,c-a,m-.013,gray,M.FLUTED_METAL,[0,0,(c-a)*ribs,m])
  facet([[c,Y],[b,h],[a,y]])
  // The rear wall of the lower shed has a taller eave than its front.
  if(y<Y){
   facet([[a,y],[c,y],[c,Y]])
  }
  for(let [z,v]of [[a,y],[c,Y]]){
   const offset=z===a?.064:.068
   t.beam([-s*z,v,offset],[-s*b,h,offset],.086,.147,0x8a847c,M.METAL)
   if(l)t.box(-s*z,m/2-.022,.023,.096,m-.032,.093,metal,M.METAL)
  }
 }
 f.box(u,h,b,w+.235,.104,.183,0x838280,M.METAL)
 for(let z of [a,c]){
  const v=z===a?y:Y
  f.box(u,v,z,w+.119,.137,.13,metal,M.METAL)
 }
}

function northShed(f,l,g){
 shed(f,g,l,113.721,117.26,120.911,270.46,281.192,3.77,4.651,5.822,0x92908b)
 solid(f,g,270.488,120.921,273.164,130.119,2.719,0x7b776f,M.TIN)
 solid(f,g,279.089,120.941,279.285,130.06,2.238,0x736852,M.VERTICAL_SIDING)
 if(g)return
 const t=f.sub(275.827,113.693,pi)
 // Ribbed frontage and an older, contrasting steel service door.
 t.box(0,3.503,.074,10.913,.273,.153,0x73665c,M.METAL)
 t.box(0,3.565,.155,10.897,.083,.073,0x983729,M.METAL)
 t.box(3.821,1.419,.032,1.188,2.616,.098,sash,M.METAL)
 t.front(3.823,1.409,.088,1.069,2.498,0x99372b,M.METAL)
 t.front(3.821,2.471,.096,.866,.258,0x596261,M.GLASS)
 if(l)t.box(3.384,1.176,.142,.038,.347,.042,metal,M.METAL)
 t.box(-.866,1.651,.041,5.892,3.137,.171,0x635b51,M.METAL)
 t.front(-.87,1.66,.136,5.656,2.997,0xa19e94,M.TIN)
 if(l){
  for(let j=1;j<=14;j++)t.front(-.879,.186+j*.204,.149,5.631,.022,0x726c5b)
  t.box(-.91,.451,.166,.336,.052,.093,lead,M.IRON)
 }
 for(let i of [-1,1])plant(f,l,275.618+1.881*i,118.227,5.475,.551,.686,.294)
 drain(t,-4.81,3.463)
}

function tallShed(f,l,g){
 shed(f,g,l,130.109,134.977,139.936,270.497,279.34,6.657,6.684,9.571,0x64727b)
 solid(f,g,269.584,132.909,269.881,141.998,3.105,shell)
 if(g)return
 for(let j=0;j<5;j++)plant(f,l,271.216+j*1.769,134.053,8.914,.66,1.183,.677)
 const t=f.sub(279.362,134.966,east)
 t.box(1.499,4.845,.064,.239,9.633,.163,metal,M.METAL)
 t.box(1.501,9.697,.057,.341,.111,.253,0xbab2a6,M.METAL)
 t.box(0,3.292,.043,9.931,.107,.139,0x677174,M.METAL)
 if(l)for(let j=0;j<4;j++)t.box(-4.703+j*3.122,3.273,.031,.091,6.347,.052,0x536266,M.METAL)
 const y=f.sub(275.061,139.961)
 y.box(0,2.308,.038,6.271,4.663,.261,0x424949,M.METAL)
 y.front(0,2.256,.199,6.069,4.291,0x747a79,M.TIN)
}

export const parkCorner=[
 site(65541,8.284,corner,{extent:extent(254.35,114.04,258.86,132.954),grade}),
 site(65542,6.042,northShed),
 site(65543,9.812,tallShed)
]
