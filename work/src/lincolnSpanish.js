// 1102 Emerson, the single-storey Spanish Colonial Revival on the
// south-west corner of Lincoln. The tall flat-topped volume faces the
// Lincoln driveway at the end of Lane B East. See references/lincoln.md.
import {Frame,unit,edge} from './mesh.js'
import {M,pi,sin,cos,hypot,abs,min,max,rng,tint,round} from './palette.js'
import {sign} from './atlas.js'
import {sash} from './carpentry.js'
import {sconce,downspout} from './woodwork.js'
import {bush,greens,pots} from './garden.js'
import {strapLeaves} from './straps.js'
import {cedarFence} from './lincolnDetails.js'

const adobe=0xeeeade,band=0xe4decc,sand=0xc9bca4,limestone=0xc6ac8f
const iron=0x342d25,oak=0x634739,clay=0xad5335,copper=0x735740
const body=[-33.471,857.18,-33.471,861.31,-28.81,861.31,-28.81,867.045,-16.596,867.045,-16.596,857.18]
const rear=[-40.746,857.271,-40.746,862.351,-33.427,862.351,-33.427,857.271]
export const spanishHomes={50444:courtyard}
export function courtyardLot(data){
 const row=data.b.find(r=>r[0]===50444)
 if(row)row[4]=[...rear.slice(0,-2),-33.427,861.31,...body.slice(4)]
 // Lane B East stops across the road. The street tree whose crown
 // reaches over this property grows behind the fence at the lot line.
 const tree=data.t.find(t=>t[0]===-43.75&&t[1]===858.25)
 if(tree)tree.splice(0,2,-42.934,856.776)
}
// The two coats of the return make a deep, rounded reveal. Its shade
// changes over the arch even though the glass lies in a single plane.
function archway(f,r,bottom,h,cap,deep,l,window=false){
 const rim=l===2?22:l?14:10
 const fc=0xf2ecdf,frame=0x594537
 const point=(a,d=0,R=r)=>f.p(R*cos(a),h+R*sin(a),d)
 for(let j=0;j<rim;j++){
  let a=j*pi/rim,b=(j+1)*pi/rim
  let A=point(a),B=point(b),C=point(b,-deep),D=point(a,-deep)
  f.b.quad(A,f.p(r*cos(a),cap,0),f.p(r*cos(b),cap,0),B,adobe,M.STUCCO,[-f.v,0,f.u])
  f.b.quad(B,C,D,A,band,M.STUCCO,unit(-f.u*cos((a+b)/2),-sin((a+b)/2),-f.v*cos((a+b)/2)),null,[.94,.67,.67,.94])
  if(!window)continue
  f.b.tri(f.p(0,h,-deep),D,C,0x979c8e,M.WINDOW,[-f.v,0,f.u],[.5,.686,.5+.5*cos(a),.686+.314*sin(a),.5+.5*cos(b),.686+.314*sin(b)])
 }
 const H=h-bottom,mid=h-H*.5
 for(let s of [-1,1]){
  const q=f.sub(s*r,-deep*.5,s*pi/2)
  q.front(0,mid,0,deep,H,band,M.STUCCO,null,[.624,.996,.996,.624])
 }
 if(l)f.ring(0,h,.003,r,r,.031,fc,M.STUCCO,rim)
 if(!window)return
 f.flat(0,bottom,-deep*.5,2*r,deep,limestone,M.STONE)
 f.front(0,mid,-deep,r*2,H,0x979c8e,M.WINDOW,[0,0,1,.686])
 f.ring(0,h,.021-deep,r-.069,r-.069,.069,frame,M.PLANK,rim)
 for(let s of [-1,1])f.box(s*(r-.037),mid,.024-deep,.071,H,.043,frame,M.PLANK,29)
 f.box(0,h,.018-deep,r*2,.054,.061,frame,M.PLANK,29)
 f.box(0,bottom+.047,.027-deep,r*2,.081,.071,frame,M.PLANK,29)
 if(!l)return
 const bars=r>.54?6:4
 for(let j=1;j<bars;j++){
  let u=(j/bars-.5)*(r*2-.1)
  f.box(u,mid,.033-deep,.021,H,.034,frame,M.PLANK)
  let t=pi*j/bars
  f.beam([0,h,.029-deep],[(r-.041)*cos(t),h+(r-.041)*sin(t),.029-deep],.022,.033,frame,M.PLANK)
 }
 for(let j=1;j<5;j++)f.box(0,bottom+H*j/5,.031-deep,r*2,.019,.022,frame,M.PLANK)
 f.box(0,bottom-.04,.021,r*2+.097,.092,.118,limestone,M.STONE)
}
// Real barrel ends, lapped in short courses. Face direction is along
// local +z for both the side canopy and each fall of the entry roof.
function pantiles(q,w,d,h,H,l){
 const a=-w*.5,b=w*.5,k=hypot(d,H-h),c=0xa14c34
 q.b.quad(q.p(a,h,d),q.p(b,h,d),q.p(b,H,0),q.p(a,H,0),clay,M.TILE,unit(-q.v*(H-h),d,q.u*(H-h)),[0,0,w/2.22,k/2.48])
 q.box(0,h-.083,d-.037,w,.159,.097,oak,M.PLANK)
 q.box(0,h-.049,d-.083,w,.081,.196,c,M.STUCCO)
 if(!l)return
 const r=rng(q.x*81+q.z)
 const n=round(w/.212),run=l===2?max(1,round(k/.368)):1
 for(let i=0;i<n;i++){
  const x=a+(i+.5)*w/n
  for(let j=0;j<run;j++){
   const P=t=>[x,h+(H-h)*t+.021,d*(1-t)]
   q.pipe(P((j-.096)/run),P((j+1)/run),.071,tint(clay,r.b(.809,1.291)),M.STUCCO,.054,l===2?8:6)
  }
  q.ring(x,h-.008,d+.041,.051,.048,.018,0xbd6d50,M.STUCCO,8)
  q.front(x,h-.007,d+.026,.104,.052,0x583127)
 }
}
function fanlights(q,l){
 const a=-.64,b=5.083,top=4.348
 // Triple arch with a wider centre. The three openings telescope
 // into one room, with a shallow wrought-iron balcony outside.
 const windows=[[.722,.384,2.432],[2.027,.732,2.316],[3.344,.386,2.433]]
 let prev=a
 for(let [x,r,h] of windows){
  q.front((prev+x-r)/2,top/2,0,x-r-prev,top,adobe,M.STUCCO)
  q.front(x,.521,0,2*r,1.042,adobe,M.STUCCO)
  archway(q.sub(x,0),r,1.042,h,top,.206,l,true)
  prev=x+r
 }
 q.front((prev+b)/2,top/2,0,b-prev,top,adobe,M.STUCCO)
 q.box(2.061,1.006,.103,3.677,.109,.295,band,M.STUCCO)
 for(let y of [1.088,1.644])q.box(2.047,y,.281,3.526,.031,.039,iron,M.METAL)
 if(!l)return
 for(let j=0;j<=26;j++){
  let x=.291+j*.135
  q.box(x,1.37,.281,.018,.568,.018,iron,M.METAL)
  if(j%2&&l===2){
   q.ring(x,1.371,.288,.093,.148,.011,iron,M.METAL,14,0,2*pi)
   q.box(x,1.37,.283,.035,.041,.036,0x7e6744,M.METAL)
  }
 }
 for(let x of [.301,1.212,2.927,3.789]){
  q.box(x,1.655,.111,.024,.027,.366,iron,M.METAL)
  q.pipe([x,.97,.233],[x,.852,.015],.017,iron,M.METAL,.017,6)
 }
}


function vestibule(q,l){
 const x=-1.467,h=2.381,r=.517,d=1.072
 // Offset arcade inside a short wing with a tiled gable. The edge of
 // the porch casts a real shadow on the fan and the inset oak door.
 q.front(-2.713,2.174,-.047,4.142,4.348,adobe,M.STUCCO)
 const g=q.sub(-2.786,d)
 for(let s of [-1,1])g.sub(s*1.993,-d*.5,s<0?pi/2:-pi/2).front(0,1.585,0,d+.024,3.17,adobe,M.STUCCO)
 g.front(-.5955,1.583,0,2.795,3.166,adobe,M.STUCCO)
 g.front(1.914,1.583,0,.158,3.166,adobe,M.STUCCO)
 archway(q.sub(x,d),r,.806,h,3.166,d,l)
 g.b.tri(g.p(-2.018,3.163,0),g.p(2.018,3.163,0),g.p(0,4.202,0),adobe,M.STUCCO,[-g.v,0,g.u])
 for(let s of [-1,1]){
  let e=g.sub(0,-.49,-s*pi/2)
  pantiles(e,1.489,2.146,3.149,4.269,l)
  g.beam([0,4.194,.119],[s*2.11,3.107,.119],.098,.189,oak,M.PLANK)
  g.beam([0,4.219,.191],[s*2.106,3.139,.191],.088,.068,clay,M.STUCCO)
 }
 g.pipe([0,4.286,.319],[0,4.286,-1.203],.104,clay,M.STUCCO,.096,10)
 for(let z of [-.766,-.308])for(let s of [-1,1])g.box(2.071*s,3.038,z,.342,.126,.142,oak,M.PLANK)
 const door=q.sub(x,.016)
 door.box(0,1.873,-.029,1.068,2.152,.148,oak,M.PLANK)
 door.front(0,2.306,.056,.412,.794,0x675e47,M.GLASS,[0,0,1,1])
 for(let k=-2;k<=2;k++)door.box(k*.101,2.306,.082,.021,.794,.027,iron,M.METAL)
 door.box(.399,1.72,.054,.127,.411,.052,copper,M.METAL)
 door.ball(.398,1.756,.086,.047,iron,M.METAL)
 q.box(x,.456,d/2,1.133,.71,d+.024,sand,M.STONE)
 q.box(x,.664,d+.206,1.482,.277,.441,limestone,M.CONCRETE)
 for(let j=0;j<4;j++){
  const top=.792-.162*j,z=d+.562+j*.314
  q.box(x,top/2+.047,z,1.62+.188*j,top-.094,.312,limestone,M.STUCCO,29)
  q.box(x,top-.025,z+.014,1.674+.188*j,.054,.339,0xbdac99,M.CONCRETE,61)
 }
 for(let s of [-1,1])q.box(x+s*.733,.547,d+.153,.263,.834,.333,band,M.STUCCO)
 sash(g,-.917,1.98,.027,.376,.9,1,oak,l,-2,0x5f6860,false)
 if(!l)return
 for(let i=0;i<3;i++){
  const t=i===2?0:i?.122:-.122
  g.ring(t,3.409+(i===2?.207:0),.013,.054,.054,.034,limestone,M.STONE,12,0,2*pi)
  g.front(t,3.409+(i===2?.207:0),.012,.118,.118,iron)
 }
 sconce(g,-.008,2.36,.036,l)
 for(let s of [-1,1]){
  let u=-.913+s*.271
  for(let y of [1.719,2.239])g.box(u,y,.107,.044,.052,.113,iron,M.METAL)
 }
 for(let i=-2;i<=2;i++)g.box(-.913+i*.118,1.979,.17,.019,1.044,.02,iron,M.METAL)
 g.front(-.181,1.753,.021,.376,.154,0x44617a)
 sign(g,-.184,1.754,.037,.344,.105,'1102',0xf9f5de,'Sans',631,3)
}
function casements(q,x,y,w,h,n,l,c=0x624839){
 sash(q,x,y,.003,w,h,n,c,l,-3,0x70807d,false)
 q.box(x,y-h/2-.076,.012,w+.261,.086,.253,band,M.STUCCO)
 if(!l)return
 for(let u of [-1,1])q.box(x+u*(w/2+.091),y,.022,.071,h+.197,.092,band,M.STUCCO)
 q.box(x,y+h/2+.079,.029,w+.179,.079,.081,band,M.STUCCO)
}
function roofSkin(f){
 // Very shallow sectional falls under continuous white parapets.
 const a=-33.471,b=-28.81,c=-16.596,n=857.18,m=861.31,u=862.366,s=867.045
 const p=(x,z)=>f.p(x,4.263-.081*abs(z-u),z)
 for(let [l,r,z,Z]of [[a,c,n,m],[b,c,m,u],[b,c,u,s]]){
  f.b.quad(p(l,z),p(l,Z),p(r,Z),p(r,z),0xcabfb1,M.GRAVEL)
 }
 f.flat(-37.085,5.726,859.812,7.324,5.079,0xbeb8ad,M.GRAVEL)
}
function enclosure(f,p,h,l,back=false){
 for(let i=0;i<p.length/2;i++){
  const e=edge(p,i),q=f.sub(e.cx,e.cz,e.a)
  if(back||i!==4)q.front(0,h*.5,0,e.w,h,adobe,M.STUCCO)
  q.box(0,h-.119,-.086,e.w-.016,.252,.161,adobe,M.STUCCO,18)
  q.box(0,h+.039,-.079,e.w+.021,.08,.203,band,M.STUCCO,31)
  if(l){
   q.box(0,h-.007,.02,e.w,.029,.019,sand,M.STUCCO)
   if(i!==4||back)q.box(0,.288,.018,e.w,.409,.053,band,M.STUCCO,29)
  }
 }
}
function garage(q,l){
 // Wide timber door divided into two pairs of folding leaves.
 q.box(0,1.297,.041,4.51,2.52,.127,0x765948,M.PLANK)
 q.front(0,1.348,.121,4.318,2.328,0xa3927d,M.PLANK)
 for(let i=0;i<4;i++){
  let x=(i-1.5)*1.076
  q.box(x,2.001,.147,.875,.544,.083,oak,M.PLANK)
  q.front(x,2.001,.195,.776,.474,0x62666a,M.GLASS,[0,0,1,1])
  if(!l)continue
  q.box(x,2.012,.207,.048,.497,.046,walnutColor,M.PLANK)
  q.box(x,2.012,.206,.788,.047,.045,walnutColor,M.PLANK)
  q.box(x-.535,1.312,.146,.055,2.316,.044,oak,M.PLANK)
  for(let y of [.475,1.495])for(let s of [-1,1]){
   q.box(x+s*.411,y,.164,.156,.051,.04,iron,M.IRON)
   q.pole(x+s*.411,.178,y-.042,.084,.021,iron,M.IRON,.021,6)
  }
  q.beam([x+.403,1.515,.139],[x-.398,.307,.139],.077,.047,0xb4a487,M.PLANK)
 }
 casements(q,0,4.137,2.328,1.185,3,l)
 pantiles(q.sub(0,.021),3.028,.689,4.918,5.301,l)
 for(let s of [-1,1])q.beam([s*1.29,4.553,.043],[s*1.29,4.921,.547],.119,.092,oak,M.PLANK)
}
const walnutColor=0x785a4a


function paleFence(f,w,l,nav,h=1.896){
 if(nav){nav.rect(f,0,0,w,.143,.061);return}
 const c=0xa7a297,count=Math.ceil(w/1.918),pieces=Math.ceil(w/.151)
 f.box(0,h/2+.069,0,w,h-.116,.088,0x827e70,M.PLANK)
 f.box(0,h+.033,0,w+.045,.07,.158,0xb7b2a5,M.PLANK)
 for(let j=0;j<=count;j++){
  const u=(j/count-.5)*w
  f.box(u,h/2+.141,0,.129,h+.027,.144,c,M.PLANK)
  f.box(u,h+.148,0,.161,.044,.176,0xbbb5a4,M.PLANK)
 }
 if(!l)return
 const r=rng(81.13+w)
 for(let i=0;i<pieces;i++)f.box(((i+.5)/pieces-.5)*w,h/2+.089,.019,w/pieces-.004,h-.179,.078,tint(c,r.b(.944,1.047)),M.PLANK,13)
 f.box(0,h-.15,.058,w,.077,.043,0x8c8a82,M.PLANK)
 f.box(0,.245,.073,w,.146,.071,0x928f81,M.PLANK)
}
function courtyardGround(f,l,nav){
 // Beyond the street corner the courtyard turns parallel to Lincoln.
 const q=f.sub(-16.596,862.263,-pi/2)
 paleFence(f.sub(-16.899,855.21,-pi/2),4.087,l,nav)
 paleFence(f.sub(-24.467,853.192,pi),15.157,l,nav)
 paleFence(f.sub(-32.046,855.2,pi/2),4.035,l,nav)
 cedarFence(f.sub(-34.694,866.991),11.863,2.008,l,nav,0x826850,.176)
 if(nav){
  nav.rect(q,-2.786,.519,4.026,1.112,.049)
  nav.rect(q,-1.463,1.913,1.974,1.761,.031)
  return
 }
 const r=rng(983)
 q.flat(-1.474,.125,5.205,1.339,5.245,0xc8b49d,M.STONE)
 for(let j=0;j<6;j++)q.flat(-1.471,.129,3.026+j*.862,1.32,.836,tint(0xcbbba7,r.b(.95,1.02)),M.CONCRETE)
 q.flat(2.812,.117,.743,6.234,1.549,0x68412c,M.SOIL)
 q.flat(-3.814,.122,1.979,2.095,1.786,0x7d5e46,M.SOIL)
 q.flat(5.767,.122,.974,4.815,1.354,0x6c5942,M.SOIL)
 f.flat(-36.779,.123,854.718,6.394,5.217,0x90826f,M.CONCRETE)
 for(let i of [-1,1])for(let j of [-1,1])f.flat(-36.779+1.594*i,.129,854.73+1.287*j,3.176,2.564,tint(0xb5aa98,1+.023*i-.014*j),M.CONCRETE)
 if(!l)return
 for(let [x,z,w,h,col]of [[1.207,.651,.803,.512,0xf8f0d5],[2.367,.857,.738,.556,0],[3.515,.791,.851,.826,0],[4.781,.772,.704,.621,0],[5.972,.827,.58,.446,0xeee1d5],[6.816,.504,.661,.697,0],[7.523,.907,.703,.588,0xfefedf],[-4.586,1.522,.572,.943,0],[-3.652,1.664,.593,.474,0],[-2.968,1.878,.498,.427,0xeee9b9]])
  bush(q,x,.121,z,w,h,r.pick(greens),r,l,col)
 for(let x of [-42.216,-41.551,-40.685,-33.224,-32.749])bush(f,x,.108,856.267,.628,.73,r.pick(greens),r,l)
 for(let j=0;j<12;j++)bush(f,-16.22-j*1.398,.111,852.934,r.b(.427,.67),r.b(.458,.971),r.pick(greens),r,l,j%5===3?0xf4ece1:0)
 if(l===2){
  for(let x of [-4.251,-3.817,-3.073,.276,1.956,3.839,4.211,6.904])
   strapLeaves(q,x,.131,x<0?2.269:1.447,.287,r.b(.338,.531),0x6b813f,r)
  for(let s of [-1,1])pots(q,-1.474+1.114*s,1.417,r,l,.786,0xffffff)
 }
}
function courtyard(b,row,l,nav){
 const f=new Frame(b)
 courtyardGround(f,l,nav)
 if(nav)return
 const q=f.sub(-16.596,862.263,-pi/2),side=f.sub(-24.999,857.18,pi)
 enclosure(f,body,4.348,l)
 enclosure(f,rear,6.003,l,true)
 roofSkin(f)
 fanlights(q,l)
 vestibule(q,l)
 q.front(-.7165,2.174,0,.153,4.348,adobe,M.STUCCO)
 // A shallow clay-tile awning returns around to the Lincoln
 // elevation. Three timber knees show beneath it from the corner.
 pantiles(side.sub(-2.144,.013),3.886,1.13,3.174,3.834,l)
 for(let x of [-3.857,-2.078,-.421]){
  side.box(x,3.235,.451,.116,.132,1.006,oak,M.PLANK)
  side.beam([x,2.834,.021],[x,3.209,.765],.104,.109,oak,M.PLANK)
 }
 for(let [x,w,h,n,y] of [[-6.697,1.08,1.461,1,2.142],[-2.109,2.726,1.509,3,2.015],[2.57,1.397,1.173,2,2.32],[6.37,1.767,1.212,2,2.217]])casements(side,x,y,w,h,n,l)
 for(let x of [-7.995,4.365,7.979])downspout(side,x,.081,4.268,copper,l)
 const g=f.sub(-37.087,857.271,pi)
 garage(g.sub(-.648,0),l)
 const sideEntry=g.sub(2.493,.031)
 sideEntry.box(0,1.236,0,1.101,2.296,.217,0xac9482,M.PLANK)
 sideEntry.front(0,1.803,.112,.839,.797,0x866957,M.BLINDS,[0,0,1,1])
 for(let u of [-.409,0,.409])sideEntry.box(u,1.799,.127,.048,.824,.057,oak,M.PLANK)
 sideEntry.ball(-.407,1.177,.148,.043,copper,M.METAL)
 sideEntry.box(0,.136,.259,1.383,.122,.722,0x9f907c,M.CONCRETE)
 if(l){
  sconce(g,1.322,2.073,.03,l)
  sconce(g,-3.282,2.073,.03,l)
  downspout(g,3.486,.065,5.839,copper,l)
 }
 const rearSide=f.sub(-40.746,859.81,pi/2)
 for(let y of [1.871,4.385])casements(rearSide,.427,y,1.874,.932,2,l)
 const rearEnd=f.sub(-37.087,862.351)
 for(let x of [-1.525,1.512])casements(rearEnd,x,4.245,1.233,1.251,2,l)
 const s=f.sub(-22.693,867.045)
 for(let x of [-4.28,-1.663,.799,3.86])casements(s,x,2.102,1.312,1.307,2,l)
 const service=f.sub(-28.81,864.172,pi/2)
 casements(service,1.138,1.815,1.503,1.317,2,l)
 service.front(-1.134,1.36,.054,1.167,2.237,oak,M.PLANK)
 service.front(-1.134,1.834,.067,.843,.904,0x645d55,M.GLASS,[0,0,1,1])
 if(!l)return
 // Small clay scuppers below the cap, vents and stepped return.
 for(let x of [-7.617,.613,4.01,6.947]){
  side.pipe([x,3.942,0],[x,3.931,.293],.078,clay,M.TILE,.074,9)
  side.front(x,3.929,.294,.081,.091,0x574638)
 }
 f.box(-26.833,4.238,860.2,.353,.598,.36,0xe2dccc,M.STUCCO)
 f.box(-26.833,4.566,860.2,.476,.091,.481,clay,M.TILE)
 f.pole(-31.05,859.11,4.133,.551,.113,0x958d83,M.METAL,.112,8)
 f.box(-31.05,4.716,859.11,.349,.093,.351,0x766759,M.METAL)
}

