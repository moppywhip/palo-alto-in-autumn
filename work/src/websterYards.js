import {Frame,unit} from './mesh.js'
import {cos,sin,rng,M,tint} from './palette.js'
import {bush,tuft,fence,pots} from './garden.js'
import {pave,border,cart} from './eastHomeParts.js'
import {half,white} from './websterPorches.js'

const rock=0xb6ad99,iron=0x56504b,cedar=0x865936,leaf=0x365834
const rail=[
 [55803,692.072,152.01,692.072,162.327,.847,0xb59873,2],
 [55803,692.072,162.327,695.514,162.327,.837,0xb59873,2],
 [55803,692.072,152.01,695.467,152.01,.824,0xb59873,2],
 [55803,715.282,165.99,724.974,165.99,1.73,cedar,0],
 [55801,695.491,166.783,720.091,166.783,1.53,0x8d7158,0],
 [55801,715.102,167.021,715.102,178.367,1.554,cedar,0],
 [55800,699.464,182.401,729.051,182.401,1.576,0x907157,0],
 [55800,729.051,182.401,729.051,186.986,1.576,0x907157,0],
 [55800,721.863,197.074,731.747,197.074,1.596,cedar,0],
 [55799,714.81,208.738,722.012,208.738,1.61,0xa37250,0],
 [55886,692.078,213.2,692.078,218.672,.876,white,1],
 [55886,692.078,220.625,692.078,225.467,.876,white,1],
 [55886,692.078,225.467,697.886,225.467,.881,white,1],
 [55886,692.078,213.2,699.335,213.2,.881,white,1],
 [55886,716.77,216.053,736.734,216.053,1.284,0x956540,0],
 [55885,701.434,228.585,723.21,228.585,1.797,0x77583b,0],
 [55885,714.299,228.636,714.299,238.83,1.571,cedar,0],
 [55885,699.44,239.998,710.132,239.998,1.277,cedar,0]
]
const hedges=[
 [55803,693.352,155.087,.492],[55803,694.332,157.672,.697],[55803,695.15,162.942,.732],
 [55801,695.451,169.082,1.418],[55801,696.704,171.13,.837],[55801,696.363,175.494,1.149],
 [55801,694.332,176.848,.986],[55801,696.417,177.907,.674],[55801,689.191,177.699,.142],
 [55800,697.346,182.653,.396],[55800,699.317,188.637,.565],[55800,699.134,190.112,.368],
 [55799,696.709,201.87,.775],[55799,700.023,202.214,.436],
 [55886,696.891,215.29,.855],[55886,696.926,223.229,.89],
 [55885,694.238,232.218,.716],[55885,695.805,237.243,.887],[55885,696.075,231.574,1.232]
]
export function gardenEdges(g,id){
 for(let [k,x,z,u,v]of rail)if(k===id)g.wall(x,z,u,v,.058)
 for(let [k,x,z,r]of hedges)if(k===id)g.disc(x,z,r*.741)
 const f=new Frame(null)
 if(id===55801)g.rect(f,718.508,174.609,1.128,2.101)
 if(id===55799){
  g.rect(f,692.322,203.187,.711,7.468)
  g.rect(f,695.566,197.395,6.54,.671)
  g.rect(f,701.079,207.547,1.41,.751)
 }
 if(id===55886){
  g.rect(f,699.631,226.554,1.438,1.073)
  g.rect(f,717.178,219.965,1.182,1.197)
 }
}
function trellis(b,l,id){
 for(let [k,x,z,u,v,h,c,kind] of rail)if(k===id){
  const q=new Frame(b,(x+u)*.5,(z+v)*.5,Math.atan2(v-z,u-x))
  let w=Math.hypot(x-u,z-v)
  if(kind===1){
   fence(q,w,false,c,rng(37),l,h)
   continue
  }
  const n=Math.round(w/1.706)
  for(let i=0;i<=n;i++){
   let a=(i/n-.5)*w
   q.box(a,.144+h*.51,0,.118,h+.095,.128,c,M.PLANK,31)
   if(l===2)q.box(a,.237+h,.01,.152,.05,.163,tint(c,1.107),M.PLANK)
  }
  if(kind===2){
   q.box(0,h+.111,0,w+.152,.101,.165,c,M.PLANK)
   if(!l)continue
   for(let j=1;j<8;j++)q.box(0,.135+j*h/9,.041,w,.011,.017,iron,M.METAL,15)
   const count=Math.round(w/.212)
   if(l>1)for(let t=0;t<count;t++)q.box(w*((t+.5)/count-.5),.099+h*.5,.037,.011,h,.011,iron,M.METAL,15)
  }else{
   q.box(0,.141+h*.49,0,w-.019,h-.094,.061,c,M.PLANK,15)
   q.box(0,.122+h,0,w+.156,.069,.127,tint(c,1.113),M.PLANK)
   if(!l)continue
   for(let j of [.239,.811])q.box(0,.114+h*j,.061,w,.092,.069,tint(c,.846),M.PLANK)
   if(l===2){
    const n=Math.ceil(w/.157)
    for(let j=0;j<n;j++)q.front(w*((j+.5)/n-.5),.145+h*.491,.034,.012,h-.123,tint(c,.668),M.PLANK)
   }
  }
 }
}
// Individual blades curve away from the crown. The bottom is tucked
// into the previous year's pale, bent leaves.
function grass(f,x,z,r,h,c,R,l){
 if(!l)return
 const n=l===2?55:19,seed=rng(x*211+z*753.182)
 for(let j=0;j<n;j++){
  const a=j*2.39996+seed()*.331,t=Math.sqrt(seed()),older=t>.867
  const H=h*seed.b(.781,1.151)*(1-.617*t*t),reach=r*(.158+.929*t)*seed.b(.871,1.122)
  const s=seed.b(.011,.023)*(l===1?1.48:1),A=f.a+a
  const p=(u,v,b)=>f.p(x+cos(a)*u+sin(a)*b,.129+H*v,z+sin(a)*u-cos(a)*b)
  const col=tint(older?0xb48243:c,seed.b(.746,1.202))
  let P=p(reach*.176,0,-s*.552),Q=p(reach*.176,0,s*.552)
  for(const [u,v,w,k]of [[.34,.51,1,.71],[.583,.886,.741,1],[.827,1,.398,1.129]]){
   let U=p(u*reach,v,-s*w),V=p(u*reach,v,s*w)
   f.b.quad(P,Q,V,U,tint(col,k),M.MOSS,unit(cos(A),u*u*2,sin(A)))
   P=U;Q=V
  }
  f.b.tri(P,Q,p(reach,1.121-t*t*.499,0),tint(col,1.21),M.MOSS,unit(-cos(A)*t,1,-sin(A)*t))
 }
 // Keep adjacent clumps stable as detail comes in.
 R()
}
function walk(f,x,z,t,d,w,y=.151,c=rock,m=M.CONCRETE,n=0){
 pave(f.sub(x,z,t),w,d,y,c,m,n)
}
function curbBins(f,l,x,z){
 for(let [j,c] of [[-1,0x3c694d],[0,0x363739],[1,0x4183a1]])cart(f.sub(x+j*.052,z+j*.685,half+.103*j),l,c,.951+.051*j)
}
export function plant601(q,l){
 const f=new Frame(q.b),R=rng(601)
 trellis(q.b,l,55803)
 walk(f,720.905,151.786,0,6.427,5.317,.148,0xbab198)
 walk(f,711.128,151.48,0,1.41,1.547,.154,0xb3a387)
 walk(f,716.899,152.244,0,12.865,1.143,.148,0xb8a795)
 if(!l)return
 f.flat(693.759,.138,157.346,3.387,10.328,0x68533e,M.SOIL)
 border(f.sub(694.584,157.415,half),l,8.694,.97,.869,0x657134,0xe49e39,642)
 for(let j=0;j<=11;j++){
  const z=152.739+j*.752
  grass(f,R.b(692.411,693.851),z,R.b(.351,.79),R.b(.701,1.709),R.pick([0x867445,0x7a5341,0x857c43]),R,l)
  if(j%2===1)tuft(f,692.81,.185,z,.582,.397,0x7d9044,R)
 }
 border(f.sub(699.073,151.821),l,4.917,.482,.772,0x716237,0,691)
 border(f.sub(707.663,151.786),l,4.862,.437,.691,0x536332,0,619)
 for(let [x,z,r,h]of [[701.495,151.782,.466,2.144],[707.441,151.801,.54,1.606],[709.894,151.786,.462,1.842],[695.837,163.418,1.16,2.285]]){
  bush(f,x,.136,z,r,h,0x607145,R,l)
 }
 pots(f,717.641,157.97,R,l,.788,0xbb4723)
 if(l===2)for(let j=-1;j<2;j++)tuft(f,689.137,.114,159.175+j*.822,.724,.51,0x88a533,R)
}
export function plant611(q,l){
 const f=new Frame(q.b),R=rng(611)
 trellis(q.b,l,55801)
 walk(f,691.793,173.11,-half,4.949,1.407,.149,0xbdb299)
 walk(f,691.871,180.673,-half,27.969,2.873,.143,0xb2a699)
 walk(f,715.126,178.766,-half,4.69,1.448,.152,rock)
 if(!l)return
 for(let [x,z,r,h]of [[695.655,169.013,1.964,3.232],[696.417,171.087,.92,2.112],[696.334,175.794,1.263,2.824],[694.402,176.866,1.107,1.942],[696.454,177.782,.986,2.388],[695.941,167.598,1.131,1.866]]){
  bush(f,x,.133,z,r,h,R.pick([0x465632,0x5b713f,0x6c7b45]),R,l)
 }
 border(f.sub(699.721,178.914),l,3.763,.61,.536,0x627332,0xe7dedd,613)
 // Burgundy cordyline on the grass strip alongside the drive.
 const trunk=f.sub(689.161,177.664)
 trunk.pole(0,0,.117,1.069,.087,0x856042,M.BARK,.069)
 for(let j=0;j<58;j++){
  let a=j*2.3997,H=1.008+R.b(-.183,.12),d=.75+(j%12)*.027
  let h=j<19?-.709:R.b(-.207,1.014),w=R.b(.04,.065)
  const p=(u,v,s)=>trunk.p(cos(a)*u+sin(a)*s,H+v,sin(a)*u-cos(a)*s)
  const n=unit(cos(a),.42,sin(a)),c=tint(j<19?0x97704c:0x9e4743,R.b(.651,1.19))
  const A=p(.041,0,-w*.41),B=p(.041,0,w*.41),C=p(d*.39,h*.674+.211,w),D=p(d*.39,h*.674+.211,-w)
  q.b.quad(A,B,C,D,c,M.MOSS,n)
  q.b.tri(C,D,p(d*(h>.851?.622:.95),h,0),tint(c,1.168),M.MOSS,n)
 }
 curbBins(f,l,718.52,174.573)
}
export function plant621(q,l){
 const f=new Frame(q.b),R=rng(621)
 trellis(q.b,l,55800)
 walk(f,691.783,185.11,-half,6.928,1.273,.149,0xc4b296)
 walk(f,691.852,194.929,-half,7.825,2.851,.145,0xbbad9c)
 walk(f,694.992,192.171,-half,4.116,1.292,.153,0xc6b296)
 walk(f,695.634,192.624,0,1.307,1.274,.154,0xc3b097)
 walk(f,692.168,193.898,-2.101,3.637,1.086,.152,0xc9b694)
 walk(f,721.618,192.632,-half,10.38,9.632,.141,0x9d958b,M.AGGREGATE)
 walk(f,718.54,189.651,-half,3.237,4.021,.151,0x928a79,M.GRAVEL)
 if(!l)return
 border(f.sub(695.751,182.714),l,7.471,.918,.955,0x475934,0,636)
 border(f.sub(699.881,188.693,half),l,3.9,1.011,.712,0x426432,0xda7231,651)
 for(let i=0;i<6;i++)grass(f,699.417,187.236+i*.514,.265,.556,0x769239,R,l)
 pots(f,699.892,191.153,R,l,.613,0xe99d52)
 pots(f,700.091,193.356,R,l,.748,0xd84c32)
 for(let i=0;i<3;i++)bush(f,693.145+i*.477,.13,183.122,.377,.659,leaf,R,l,0xca5775)
}

function curve(f,l){
 const b=f.b
 // A bend around the north end of the lawn toward the side of the porch.
 function at(t,s){
  const c=cos(t),z=sin(t)
  return f.p(691.878+(6.916+s)*c,.148,204.161+(5.885+s)*z)
 }
 const n=l===2?29:16
 for(let i=0;i<n;i++){
  const t=-half+half*i/n,v=t+half/n
  b.quad(at(t,-.548),at(t,.548),at(v,.548),at(v,-.548),i%5===0?0xb6ab98:0xc2b7a4,M.CONCRETE,[0,1,0])
 }
}
export function plant627(q,l){
 const f=new Frame(q.b),R=rng(627)
 trellis(q.b,l,55799)
 curve(f,l)
 walk(f,698.773,204.084,0,1.804,1.092,.152,0xbfb19c)
 walk(f,699.186,205.309,-half,1.219,1.186,.157,0xbaae9a)
 walk(f,691.814,210.774,-half,23.649,3.042,.149,0x9d9688,M.GRAVEL)
 walk(f,718.192,204.428,0,3.824,4.269,.141,0xb6a898,M.AGGREGATE)
 border(f.sub(692.493,203.163,half),l,7.633,1.391,1.557,0x4a6332,0,627,true)
 border(f.sub(695.557,197.39),l,7.108,.753,.947,0x516232,0,626,true)
 if(!l)return
 for(let i=0;i<8;i++){
  let x=R.b(696.139,697.172),z=R.b(201.467,202.82)
  bush(f,x,.129,z,R.b(.446,.677),R.b(.688,1.453),R.pick([0x868648,0x57643a]),R,l)
 }
 bush(f,700.023,.129,202.214,.458,.98,0x57643a,R,l)
 grass(f,700.121,203.751,.338,.721,leaf,R,l)
 pots(f,700.598,206.537,R,l,.697,0xeee1cb)
 border(f.sub(709.947,208.95),l,6.028,.38,.554,0x477640,0xc7554c,651)
}
export function plant637(q,l){
 const f=new Frame(q.b),R=rng(637)
 trellis(q.b,l,55886)
 walk(f,691.893,219.651,-half,4.094,1.834,.147,0xb5ac9e)
 walk(f,691.862,226.588,-half,24.486,2.06,.139,0xb9ac9c)
 walk(f,714.013,217.487,-half,19.102,1.119,.146,0xb3af9c,M.STONE)
 border(f.sub(697.203,215.755,half),l,4.387,1.313,.794,0x364d2e,0,634,true)
 border(f.sub(697.287,222.787,half),l,3.998,1.222,.917,0x404e2b,0xedd5d2,636)
 walk(f,718.284,217.899,0,5.438,1.175,.149,rock)
 walk(f,716.469,221.71,-half,1.287,1.261,.147,rock)
 if(!l)return
 for(let j=0;j<9;j++){
  const z=213.316+1.28*j
  if(Math.abs(z-219.65)<1.48)continue
  tuft(f,692.528,.136,z,1.072,.454,R.pick([0xb3b34c,0x61813f,0x85a642]),R)
 }
 pots(f,696.119,218.579,R,l,.629,0xdc6141)
 pots(f,696.035,220.731,R,l,.757,0xffc9be)
 for(let s of [-1,1])cart(f.sub(699.311+s*.341,226.613),l,s>0?0x3b657b:0x5c694a)
 f.box(717.137,.691,219.986,1.126,1.176,1.146,0x776e58,M.STUCCO)
 f.box(717.137,1.318,219.986,1.214,.118,1.204,0x9d957f,M.STONE)
}
export function plant643(q,l){
 const f=new Frame(q.b),R=rng(643)
 trellis(q.b,l,55885)
 walk(f,691.847,234.187,-half,4.773,1.288,.146,rock)
 walk(f,692.034,241.286,-half,37.437,3.06,.143,0xaba497,M.AGGREGATE,17)
 if(!l)return
 for(let [x,z,r,h]of [[694.431,232.388,1.101,1.584],[695.908,231.581,1.733,2.643],[697.837,230.391,.931,1.271],[696.144,237.17,1.081,1.357],[697.216,238.874,.714,1.031]]){
  bush(f,x,.135,z,r,h,0x526737,R,l,0xeae2aa)
 }
 border(f.sub(697.917,237.526,half),l,3.138,.892,.867,0x47643c)
 for(let j=0;j<6;j++)grass(f,R.b(692.292,694.001),R.b(235.389,238.681),.347,.509,0x6f9044,R,l)
}
