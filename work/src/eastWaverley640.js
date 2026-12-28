// The old bungalow on Waverley has a deep boxed-in window to the
// left of a recessed porch. The tall hipped roof and small dormer read
// together in silhouette from Forest.
import {Frame} from './mesh.js'
import {pi,M,sin,cos,rng} from './palette.js'
import {glass,tracklights} from './display.js'
import {sash} from './carpentry.js'
import {sign,pic} from './atlas.js'
import {door} from './millwork.js'
import {bungalowHip,rainPipe,porchRail,galleryGround} from './eastWaverley646.js'

const H=pi/2,blue=0xb4bec3,plinth=0xa7adb3,slate=0x484648,trim=0xecece6
const white=0xf3ede1,brass=0xd8ba83,iron=0x454444,cedar=0x86513f,ash=0xa07654
const black=0x332d29,linen=0xeae1cc,stone=0xb7aa93,stain=0x663c2b
const paneled=0xa5aaaf
// Original colour lithograph studies in a warm and a cool palette.
// Glazing, matboard, print, label and shadow all sit at separate depths.
function study(i){
 const palettes=[
  ['#f4edd2','#1e4a55','#e6472d','#b7c172','#e6a241','#1f2022'],
  ['#20242f','#8fafae','#fff5dc','#9fbbb4','#335c6a','#cfc9aa'],
  ['#eee7cf','#c9482e','#dd8f59','#304769','#a02b1b','#34291f'],
  ['#f5e7d5','#786673','#362528','#a37d87','#756984','#342129']
 ]
 return pic('Waverley colour studies '+i,220,276,(c,W,T)=>{
  const col=palettes[i%4],R=rng(782+i*53)
  c.fillStyle=col[0];c.fillRect(0,0,W,T)
  for(let j=0;j<6;j++){
   c.fillStyle=col[1+j%4]
   const a=R.b(.6,2.1),x=W*R.b(.19,.78),y=T*R.b(.16,.85),w=R.b(21,69),d=R.b(13,49)
   c.beginPath()
   for(let k=0;k<=37;k++){
    let ang=k/37*pi*2,r=.946+cos(ang*3+j)*.174
    let u=r*cos(ang)*w,v=r*sin(ang)*d
    c.lineTo(x+cos(a)*u-sin(a)*v,y+sin(a)*u+cos(a)*v)
   }
   c.closePath();c.fill()
  }
  c.strokeStyle=col[5]
  c.beginPath();c.moveTo(W*R.b(.11,.8),T*R.b(.116,.344))
  for(let j=0;j<4;j++){
   c.lineWidth=R.b(1.23,3.57)
   c.bezierCurveTo(R()*W,R()*T,R()*W,R()*T,R()*W,R()*T)
   c.stroke()
  }
  for(let j=0;j<5;j++){
   c.fillStyle=col[j===3?2:5]
   c.beginPath();c.ellipse(R.b(17,W-17),R.b(13,T-13),R.b(2,13),R.b(2,14),R.b(-1,1),0,pi*2);c.fill()
  }
 })
}
function frame(f,l,i,k=1){
 const w=k*.798
 f.box(0,0,.034,w+.211,k+.227,.072,i%2?iron:stain,M.PLANK)
 f.front(0,0,.075,w+.164,k+.183,white,M.FABRIC)
 f.front(0,.013,.079,w,k,0xffffff,M.SIGN,study(i))
 if(!l)return
 f.box(w/2+.252,-k*.341,.022,.128,.097,.018,linen,M.MATTE)
 for(let y of [0,.026,-.026])f.front(w/2+.252,-k*.341+y,.035,.081,.006,iron)
 f.box(0,k*.5+.131,.063,w+.219,.024,.078,brass,M.METAL)
}
function gallery(f,l){
 const g=f.sub(-1.579,-.052)
 g.box(0,.956,-2.783,4.126,.151,5.641,0x9f7f5c,M.PLANK)
 g.box(0,3.261,-2.783,4.114,.133,5.662,white,M.STUCCO)
 g.box(0,2.13,-5.448,4.169,2.325,.122,white,M.STUCCO)
 g.box(-2.067,2.128,-3.869,.103,2.329,3.259,white,M.STUCCO)
 g.box(2.036,2.143,-2.761,.127,2.261,5.482,linen,M.STUCCO)
 frame(g.sub(-.944,-5.377,0,2.156),l,3,1.192)
 frame(g.sub(.713,-5.377,0,2.198),l,1,1.268)
 frame(g.sub(1.968,-2.517,H,2.221),l,2,1.18)
 frame(g.sub(-1.987,-3.318,-H,2.122),l,5,1.239)
 tracklights(g,0,-4.198,3.145,3.819,4,l,white)
 // Framer's table, storage drawers, paper and two leaning studies.
 const t=g.sub(.617,-3.739)
 t.box(0,1.418,0,1.758,.801,.622,ash,M.PLANK)
 t.box(0,1.826,0,1.838,.061,.764,white,M.STONE)
 if(l){
  for(let j=0;j<5;j++){
   const y=1.178+.132*j
   t.box(0,y,.326,1.613,.117,.054,0xc18b57,M.PLANK)
   for(let s of [-1,1])t.box(s*.61,y,.364,.184,.019,.054,black,M.METAL)
  }
  for(let j=0;j<5;j++)t.box(.228,1.871+j*.021,.114,.625,.017,.386,j%2?linen:iron,M.PLANK)
  const easel=g.sub(-.783,-1.433,.137,1.061)
  for(let s of [-1,1])easel.beam([s*.318,0,-.039],[s*.061,1.457,-.031],.044,.046,ash,M.PLANK)
  easel.beam([0,0,-.439],[0,1.127,-.059],.034,.036,ash,M.PLANK)
  easel.box(0,.509,.042,.92,.054,.104,stain,M.PLANK)
  frame(easel.sub(0,.085,0,1.005),l,0,.704)
 }
}
function window640(q,l,w,count,b=1.503,t=2.984){
 glass(q,0,w,b,t,.022,.353)
 const mid=(b+t)*.5
 for(let i=0;i<=count;i++){
  const a=(i/count-.5)*w
  q.box(a,mid,.024,.089,t-b+.103,.147,trim,M.PLANK)
  if(l)q.box(a,mid,.106,.041,t-b+.017,.027,white,M.PLANK)
 }
 for(let y of [b,t])q.box(0,y,.026,w+.153,.107,.166,trim,M.PLANK)
 q.box(0,b-.063,.064,w+.199,.061,.25,trim,M.PLANK)
 q.box(0,t+.099,.062,w+.222,.073,.221,trim,M.PLANK)
 if(l)q.box(0,2.667,.074,w,.039,.057,trim,M.PLANK)
}
function vent(f,l,x){
 f.box(x,.579,.047,.471,.179,.053,iron,M.METAL)
 if(l)for(let i=-2;i<=2;i++)f.box(x,.582+i*.034,.081,.436,.012,.031,plinth,M.METAL)
}
function bay(f,l){
 const g=f.sub(-1.579,0)
 gallery(f,l)
 g.box(0,.568,-.046,4.161,.984,.153,plinth,M.CLAP)
 g.box(0,1.257,-.043,4.153,.453,.151,blue,M.CLAP)
 g.box(0,1.067,.018,4.207,.129,.169,trim,M.PLANK)
 for(let s of [-1,1])g.box(s*1.847,2.205,-.047,.491,2.089,.149,blue,M.CLAP)
 g.box(0,3.13,-.047,4.184,.251,.156,blue,M.CLAP)
 window640(g.sub(0,.051),l,3.162,3)
 for(let x of [-1.122,1.48])vent(g,l,x)
 for(let s of [-1,1])g.box(s*2.031,1.692,.074,.117,3.19,.101,trim,M.PLANK)
 const side=f.sub(-3.668,-1.106,H)
 side.box(0,.766,-.086,2.31,1.433,.134,plinth,M.CLAP)
 side.box(0,1.061,.006,2.29,.105,.142,trim,M.PLANK)
 for(let s of [-1,1])side.box(s*.908,2.117,-.065,.416,2.093,.123,blue,M.CLAP)
 side.box(0,3.104,-.064,2.245,.226,.127,blue,M.CLAP)
 window640(side,l,1.377,1)
}
// The entry is set back about 1.58 m from the picture window.
function galleryDoor(f,l){
 const p=f.sub(1.349,-1.579)
 p.box(.747,.59,-.191,3.176,.945,.397,plinth,M.CLAP)
 p.box(-.697,2.134,-.078,.326,2.133,.119,blue,M.CLAP)
 p.box(1.438,2.143,-.079,1.819,2.156,.121,blue,M.CLAP)
 p.box(0,3.177,-.071,1.631,.133,.104,blue,M.CLAP)
 p.box(.659,1.001,-1.807,2.856,.187,3.67,ash,M.PLANK)
 p.box(-.738,2.11,-1.841,.099,2.153,3.722,white,M.STUCCO)
 p.box(2.07,2.149,-1.838,.121,2.143,3.679,linen,M.STUCCO)
 p.box(-.668,1.142,-1.76,.049,.113,3.601,trim,M.PLANK)
 p.box(1.355,1.532,-2.688,.846,.936,.881,linen,M.STUCCO)
 p.pole(1.355,-2.688,2.03,.227,.158,iron,M.METAL,.212,13)
 p.pole(1.355,-2.688,2.257,.148,.204,0x718b8c,M.STONE,.087,13)
 p.pole(1.355,-2.688,2.4,.106,.085,iron,M.METAL,.118,11)
 p.box(.615,2.159,-3.649,2.804,2.296,.11,linen,M.STUCCO)
 frame(p.sub(.113,-3.586,0,2.146),l,6,1.017)
 tracklights(p,0,-2.701,3.126,1.401,2,l)
 p.box(.683,3.219,-1.824,2.813,.115,3.66,white,M.STUCCO)
 glass(p,0,.839,1.604,3.018,.018,.269)
 p.box(0,1.374,.03,1.023,.587,.108,cedar,M.PLANK)
 p.box(0,1.356,.089,.819,.339,.025,stain,M.PLANK)
 for(let s of [-1,1]){
  p.box(s*.526,2.089,.027,.149,2.119,.121,cedar,M.PLANK)
  p.box(s*.631,2.107,.029,.081,2.139,.139,trim,M.PLANK)
 }
 for(let y of [1.657,3.026])p.box(0,y,.045,1.139,.115,.115,cedar,M.PLANK)
 p.box(0,3.129,.047,1.429,.076,.201,trim,M.PLANK)
 p.box(0,1.103,.036,1.258,.049,.306,ash,M.PLANK)
 p.pole(.486,.174,1.855,.382,.017,brass,M.CHROME)
 for(let y of [1.875,2.189])p.pipe([.486,y,.058],[.486,y,.183],.021,brass,M.CHROME)
 p.box(1.469,2.043,.033,1.099,.481,.067,black,M.METAL)
 sign(p,1.469,2.112,.071,.994,.12,'MASTERWORKS',white,'Fraunces',546,2)
 sign(p,1.469,1.962,.072,.616,.08,'FINE ART',brass,'Sans',572,11)
 sign(p,0,2.831,.034,.423,.156,'640',white,'Sans',542,8)
 if(l){
  p.box(1.469,2.265,.078,1.058,.009,.011,brass,M.CHROME)
  p.box(1.469,1.822,.078,1.058,.009,.011,brass,M.CHROME)
  p.box(.761,2.225,.057,.097,.168,.068,iron,M.METAL)
  p.disk(.761,2.185,.096,.023,.023,brass,M.CHROME,8)
  p.box(0,1.093,.513,.921,.013,.502,0x6d5a41,M.FABRIC)
 }
}

// The little hipped dormer sits nearly flush with the front eave.
function roof(f,l){
 bungalowHip(f.sub(0,-5.782),l,8.977,13.532,3.389,2.416,4.436,trim,slate)
 const d=f.sub(0,.736)
 d.box(0,3.884,-1.653,3.389,.747,3.326,blue,M.CLAP)
 d.box(0,3.502,-.036,3.489,.171,.136,trim,M.PLANK)
 for(let s of [-1,1])sash(d,.797*s,3.931,.025,1.349,.471,2,trim,l,0,0x797d78)
 bungalowHip(d.sub(0,-1.451),l,3.911,3.692,4.456,.691,1.711,trim,slate)
 // Back wing extends to the lot's second porch. The two hips meet
 // behind the higher ridge. There is no second fascia over the porch.
 const a=f.sub(1.554,-12.927)
 a.box(0,3.126,-.687,6.236,.283,7.222,trim,M.PLANK)
 for(let s of [-1,1]){
  const q=a.sub(s*3.155,-.761,-s*H)
  q.b.quad(q.p(-3.464,3.278,0),q.p(3.464,3.278,0),q.p(3.464,4.891,-3.155),q.p(-3.464,4.891,-3.155),slate,M.ROOF)
  q.box(0,3.224,0,6.943,.147,.131,trim,M.PLANK)
 }
 const end=a.sub(0,-4.187,pi)
 end.b.tri(end.p(-3.158,3.24,0),end.p(3.158,3.24,0),end.p(0,4.89,0),blue,M.CLAP)
 end.box(0,3.641,.035,1.193,.379,.092,trim,M.PLANK)
 if(l)for(let j=-2;j<=2;j++)end.box(0,3.649+.062*j,.089,1.027,.021,.032,iron,M.METAL)
 for(let s of [-1,1])end.beam([s*3.175,3.26,.051],[0,4.933,.051],.126,.14,trim,M.PLANK)
}
function porch(f,l){
 const p=f.sub(2.084,-.777)
 p.box(0,.574,0,3.171,.956,1.602,blue,M.CLAP)
 p.box(0,1.037,0,3.224,.094,1.619,trim,M.PLANK)
 porchRail(f.sub(2.936,-.117),l,1.29,1.086)
 porchRail(f.sub(3.551,-.831,-H),l,1.412,1.079)
 p.box(1.429,2.541,.614,.188,1.496,.185,trim,M.PLANK)
 for(let y of [1.943,3.109])p.box(1.429,y,.614,.277,.116,.252,white,M.PLANK)
 p.box(.081,3.214,.625,3.577,.137,.207,trim,M.PLANK)
 p.pole(.287,.146,3.079,.181,.091,iron,M.METAL)
 p.pole(.287,.146,3.033,.146,.124,0xffe8ac,M.GLOW,.111,8)
 p.pole(.287,.146,3.004,.036,.107,black,M.METAL,.131,8)
 if(l){
  p.box(1.128,1.483,.781,.401,.308,.156,iron,M.METAL)
  p.box(1.128,1.646,.801,.427,.041,.172,black,M.METAL)
  sign(p,1.128,1.476,.863,.233,.075,'640',white,'Sans',568,7)
 }
 galleryDoor(f,l)
}
function service(f,l){
 const a=f.sub(-1.831,-8.827,H)
 for(let x of [-2.193,1.005]){
  const t=x===1.005
  sash(a,x,t?1.945:2.121,1.849,t?1.768:1.054,t?1.371:1.282,t?2:1,trim,l,1,0x8c9596)
 }
 const t=f.sub(-3.679,-6.837,H)
 t.box(0,.857,.038,9.977,.101,.177,trim,M.PLANK)
 t.box(0,.744,.038,9.969,.068,.104,plinth,M.PLANK)
 for(let x of [-3.478,-1.86,2.084])vent(t,l,x)
 rainPipe(t,l,-4.868,3.356)
 rainPipe(t,l,4.414,3.37)
 const bay=t.sub(1.657,0)
 bay.box(0,1.976,.243,1.921,1.759,.515,blue,M.CLAP)
 sash(bay,0,2.051,.512,1.628,1.293,3,trim,l,1,0x92938a)
 bay.box(0,2.884,.224,2.057,.083,.686,trim,M.PLANK)
 bay.box(0,2.947,.23,2.098,.059,.687,slate,M.ROOF)
 const n=f.sub(3.675,-8.84,-H)
 for(let x of [-5.878,-3.372,-1.273,3.119,5.992]){
  sash(n,x,2.165,.046,1.089,1.197,1,white,l,1)
  vent(n,l,x)
 }
 n.box(-.369,.897,.026,15.102,.111,.187,trim,M.PLANK)
 rainPipe(n,l,6.987,3.292)
}
function sideEntry(b,l){
 const p=new Frame(b,313.925,234.022)
 p.box(-.341,.447,.686,2.604,.695,1.369,stone,M.STONE)
 p.box(-.349,.767,.688,2.684,.062,1.414,plinth,M.STONE)
 p.box(-.342,3.002,.671,2.815,.223,1.62,trim,M.PLANK)
 p.box(-.331,3.134,.678,2.843,.072,1.641,slate,M.ROOF)
 porchRail(p.sub(-1.171,1.334),l,.949,.798)
 p.box(-1.529,1.86,1.327,.137,2.107,.147,trim,M.PLANK)
 p.box(.848,1.971,1.169,.174,2.012,.136,trim,M.PLANK)
 door(p.sub(0,.018,0,.673),0,0,.996,2.191,ash,l,'',false,23,true,.836)
 sash(p,-1.108,1.932,.042,.732,1.153,1,trim,l,1)
 const west=new Frame(b,310.805,231.948,H)
 for(let x of [-1.113,1.108])sash(west,x,2.046,.074,1.171,1.228,1,trim,l,1)
 west.box(0,.857,.05,4.22,.107,.159,trim,M.PLANK)
 rainPipe(west,l,-1.943,3.194)
}
export function gallery640(b,r,l){
 galleryGround(b,l)
 const a=new Frame(b)
 a.box(316.378,1.695,231.858,11.138,3.234,4.308,blue,M.CLAP)
 a.box(318.819,1.697,235.509,6.254,3.241,3.064,blue,M.CLAP)
 a.box(315.295,1.597,234.518,.788,3.026,1.155,paneled,M.CLAP)
 a.box(323.684,1.661,236.963,3.537,3.21,.134,blue,M.CLAP)
 a.box(323.97,1.673,229.76,4.239,3.156,.113,blue,M.CLAP)
 a.box(326.861,2.059,232.872,1.552,2.383,.116,blue,M.CLAP)
 const f=new Frame(b,327.632,233.371,-H)
 bay(f,l)
 porch(f,l)
 roof(f,l)
 service(f,l)
 sideEntry(b,l)
}
