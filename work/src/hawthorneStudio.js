// 120 Hawthorne Avenue and the connected roof over 222 High.
// Metres along the Hawthorne facade run from High toward the well.
import {Frame} from './mesh.js'
import {M,pi,min,max,clamp,rng} from './palette.js'
import {sign} from './atlas.js'
import {smallTree} from './understory.js'
import {bush,tuft} from './garden.js'

const half=10.783,length=62.601,seam=33.062,sill=.149
const low=4.534,cap=5.173,front=0x474851,shade=0x38383f
const bone=0xe6e4da,fog=0xc4c0b6,light=0xb6bfbd,carbon=0x343537
const brick=140,mat=M.METAL,plaster=M.STUCCO,oak=M.PLANK
const pair=[-1,1]
export const studio=b=>new Frame(b,-115.295,-407.614,pi+.00453)
export const highEntry=b=>studio(b).sub(-half,-(seam+length)*.5,pi/2)

// Bowed rafters on the two halves meet a low saddle across the block.
// The clerestory panels sit in the roof rather than on a flat slab.
const rise=(x,d,lo,hi)=>low+1.951*min(clamp((d-lo)/6.313),clamp((hi-d)/6.319),1-(x/half)**2)
function roof(q,lo,hi,l){
 const b=q.b,m=(lo+hi)*.5
 const go=(x,d)=>q.p(x,rise(x,d,lo,hi),-d)
 const n=l===2?36:l?16:10
 for(let i=0;i<n;i++){
  const x=half*(2*i/n-1),X=half*(2*(i+1)/n-1)
  const a=6.313*(1-(x/half)**2),A=6.313*(1-(X/half)**2)
  for(let [z,u,Z,U]of [[lo,lo,lo+a,lo+A],[lo+a,lo+A,hi-a,hi-A],[hi-a,hi-A,hi,hi]]){
   const p=go(x,z),r=go(X,u),v=go(X,U),w=go(x,Z)
   const c=lo?0xcec9bb:0xbab4a7
   if(z===Z)b.tri(p,r,v,c,M.ROOF)
   else if(u===U)b.tri(p,r,w,c,M.ROOF)
   else b.quad(p,r,v,w,c,M.ROOF)
  }
 }
 if(!l)return
 if(lo){
  // Three groups of seven racks on the later office. The west edge
  // sits a metre below the eastern rail along High.
  const f=q.sub(0,-m),H=x=>7.621-x*.085
  for(let z of [-7.445,-4.221,-.918,2.311,5.563,7.938]){
   for(const x of [-5.682,-1.842,1.842,5.682]){
    const y=rise(x,m-z,lo,hi)
    f.box(x,(H(x)+y-.17)/2,z,.117,H(x)-y-.17,.135,carbon,mat)
    f.beam([x,y-.091,z],[x-.74,H(x-.74)-.166,z],.063,.076,carbon,mat)
   }
   f.beam([-6.21,H(-6.21)-.134,z],[6.21,H(6.21)-.134,z],.104,.123,light,mat)
  }
  for(let i=-1;i<=1;i++){
   const x=i*4.181
   for(let j=0;j<14;j++){
    const z=(j-6.5)*1.113
    f.beam([x-2.049,H(x-2.049),z],[x+2.049,H(x+2.049),z],.121,1.067,0x233343,M.GLASS)
    if(l===2)for(let d of [-2.045,0,2.045])f.box(x+d,H(x+d)+.024,z,.021,.096,1.069,light,mat)
   }
  }
 }else{
  for(const x of [-4.728,4.728])for(let d of [7.694,13.877,20.101,26.118]){
   const y=rise(x,d,lo,hi)
   q.box(x,y-.061,-d,1.996,.476,2.596,fog,mat)
   q.box(x,y+.197,-d,1.833,.086,2.384,0xd4dedd,M.GLASS)
   q.box(x,y+.242,-d,.056,.063,2.41,bone,mat)
  }
 }
}
function services(f,l){
 if(!l)return
 for(const [x,z]of [[-4.021,1.628],[-1.341,1.783],[1.159,1.484],[3.744,1.842]]){
  const fan=f.sub(x,z)
  fan.box(0,5.596,0,1.816,1.94,2.06,0x9d9c93,M.TIN)
  fan.box(0,6.66,0,1.88,.266,2.109,0xcac4b7,mat)
  fan.pole(0,0,6.792,.059,.631,carbon,mat)
  if(l===2){
   for(let i=-5;i<=5;i++)
    fan.box(0,6.866,i*.11,2*Math.sqrt(.402-i*i*.0121),.025,.023,light,mat)
   fan.pole(0,0,6.863,.033,.14,light,mat)
   for(let y=5.3;y<6.39;y+=.104)fan.box(0,y,1.044,1.708,.048,.054,shade,mat)
  }
 }
}
function desk(f,l,warm){
 const t=warm?0x9a674b:0x86523a
 f.box(0,.892,0,2.621,.066,1.343,t,oak)
 for(let d of pair){
  f.box(d*1.16,.498,0,.162,.72,1.079,carbon,mat)
  for(let j of pair){
   const t=f.sub(j*.632,0,d<0?pi:0)
   t.box(0,.957,.168,.263,.031,.122,light,mat)
   t.box(0,1.059,.162,.043,.2,.022,light,mat)
   t.box(0,1.217,.181,.536,.315,.041,carbon,M.MATTE)
   t.front(0,1.221,.204,.507,.282,warm?0x334546:0x333340,M.GLASS)
   t.box(0,.939,.533,.319,.017,.111,light,mat)
   t.pole(0,.938,sill,.409,.043,carbon,mat)
   t.box(0,.591,.932,.46,.096,.458,carbon,M.FABRIC)
   t.box(0,.854,1.126,.481,.568,.073,warm?0x363435:0xd6d3c8,M.FABRIC)
   if(l===2){
    for(let k of pair)t.pipe([0,sill+.03,.938],[k*.236,sill+.021,1.029],.017,carbon,mat)
    t.box(0,.762,1.18,.074,.464,.034,carbon,mat)
    t.box(.22,.965,.513,.054,.042,.083,0xbfc3c3,M.MATTE)
   }
  }
 }
}
function lighting(f,l){
 f.box(0,3.987,0,1.836,.066,.092,light,mat)
 f.box(0,3.946,0,1.804,.019,.079,0xfff2d8,M.GLOW)
 if(l===2)for(let d of pair)f.pole(d*.771,0,4.016,1.177,.007,carbon,mat)
}
function studioInside(q,l){
 q.flat(0,sill,-seam*.5,2*half,seam,0xbcb6ab,M.CONCRETE)
 q.box(0,2.302,-seam,2*half,4.555,.181,bone,plaster)
 if(!l)return
 // The floor drawing puts a glazed meeting room down the centre,
 // desks to camera-left and a high communal table on the right.
 const room=q.sub(.073,-14.592)
 room.box(0,1.886,0,4.192,3.484,7.213,0x8b8109,78,15)
 for(let d of pair){
  room.box(d*2.1,3.61,0,.07,.105,7.37,light,mat)
  for(let z of [-3.585,0,3.585])room.box(d*2.1,1.938,z,.074,3.597,.089,light,mat)
 }
 room.box(0,3.71,0,4.339,.093,7.46,bone,plaster)
 room.box(0,.908,0,1.18,.079,4.459,0xa27450,oak)
 for(const x of pair)for(const z of [-1.923,-1.14,-.315,.506,1.334,2.14]){
  room.box(x*.819,.599,z,.424,.086,.429,carbon,M.FABRIC)
  room.box(x*1.007,.839,z,.073,.487,.404,carbon,M.FABRIC)
 }
 for(let x of [-8.027,-4.465])for(let z of [-3.428,-6.138,-20.89,-23.45]){
  const f=q.sub(x,z)
  desk(f,l,z< -5)
  lighting(f,l)
 }
 for(let z of [-4.573,-8.39,-11.845])lighting(q.sub(6.234,z),l)
 q.box(4.37,1.304,-5.788,.68,.138,6.731,0xb2815a,oak)
 q.box(4.31,.762,-5.788,.44,1.103,6.689,0x302b29,M.PLANK)
 q.box(8.26,.628,-4.877,1.349,.919,6.587,0xa67a5c,oak)
 for(const z of [-3.14,-4.47,-5.81,-7.16]){
  const f=q.sub(5.178,z)
  f.box(0,.946,0,.48,.108,.438,carbon,M.FABRIC)
  f.box(.207,1.217,0,.09,.552,.42,carbon,M.FABRIC)
  f.pole(0,0,.194,.75,.044,carbon,mat)
  f.pole(0,0,sill,.058,.216,carbon,mat)
 }
 for(let x of [.105,3.523,9.191])for(let z of [-5.011,-12.164,-21.272]){
  let f=q.sub(x,z)
  f.pole(0,0,3.714,.884,.011,carbon,mat)
  f.pole(0,0,3.622,.164,.218,0xd9d4c9,mat,.053,16)
  f.pole(0,0,3.611,.015,.196,0xffedcf,M.GLOW,.196,16)
 }
 for(let z=-2.204;z> -seam;z-=4.147){
  const p=q.sub(0,z)
  p.box(0,4.411,0,21.383,.183,.156,0x975432,oak)
  for(let i=-5;i<5;i++){
   const x=i*2.091,X=x+2.091
   const Y=a=>rise(a,-z,0,seam)-.144
   p.beam([x,Y(x),0],[X,Y(X),0],.164,.128,0x895035,oak)
   p.beam([i<0?X:x,4.431,0],[i<0?x:X,Y(i<0?x:X),0],.086,.084,0x85442a,oak)
   if(l===2)p.pole(x,0,4.441,max(.052,Y(x)-4.441),.033,carbon,mat)
  }
 }
 if(l===2){
  for(let x=-9.8;x<=9.81;x+=.98){
   const y=rise(x,8,0,seam)-.105
   q.box(x,y,-16.475,.108,.123,20.324,0x9a6747,oak)
  }
  for(let x of [-9.52,-3.22,3.02,9.315]){
   q.pole(x,-1.34,.145,.544,.192,0x6e6b6a,M.GLAZE,.278,14)
   bush(q,x,.68,-1.34,.53,.827,0x78905d,rng(x*8101),2)
  }
 }
}


// Recessed three-by-three steel sash. A thin shadow under the paint
// separates the frames from the dark masonry.
function sash(f,l,w,h,bottom){
 const mull=0xd5d5cb
 const center=bottom+h/2
 f.front(0,center,-.119,w,h,l?0x960000:0x40505a,l?78:M.GLASS)
 if(!l)return
 f.box(0,bottom,-.068,w+.081,.089,.307,mull,mat)
 f.box(0,bottom+h,-.088,w+.018,.05,.189,carbon,mat)
 for(let d of pair){
  f.box(d*(w/2-.02),center,-.089,.056,h,.201,shade,mat)
  f.box(d*(w/2-.031),center,-.044,.041,h-.026,.136,mull,mat)
 }
 const a=3
 for(let i=1;i<a;i++)f.box(w*(i/a-.5),center,-.089,.041,h,.115,mull,mat)
 for(let y of [bottom+h/3,bottom+2*h/3]){
  f.box(0,y,-.077,w-.066,.039,.104,mull,mat)
  if(l===2)f.box(0,y-.022,-.051,w-.082,.01,.061,0x878886,mat)
 }
}
function entry(f,l){
 const w=2.356
 // Two leaves in alternating boards of weathered timber, wrapped by
 // tall steel sidelights and a deeper portico with white soffits.
 for(let d of pair){
  const q=f.sub(2.248*d,0,-d*pi/2)
  q.box(-.029*d,1.835,.023,.106,3.406,.144,shade,mat)
  q.sub(0,0,pi).front(-d*.768,1.836,.027,1.397,3.393,l?0x900004:0x34434a,l?78:M.GLASS)
  for(let z of [.062,.781,1.412])q.box(d*z,1.844,.017,.067,3.415,.157,light,mat)
  if(l)for(let y of [.175,1.606,2.596,3.48])q.box(d*.736,y,.012,1.446,.053,.169,light,mat)
 }
 f.box(0,3.577,-.677,w*2,.173,1.581,0xe2dfd4,plaster)
 f.box(0,.149,-.68,w*2,.024,1.56,0xc3c0b9,M.AGGREGATE)
 const g=f.sub(0,-1.372)
 if(!l){
  g.front(0,1.805,0,4.483,3.387,0x6e4b36,oak)
  return
 }
 for(let d of pair){
  const j=g.sub(1.624*d,0)
  j.front(0,1.808,.002,1.176,3.353,0x930000,78)
  for(let h of [.173,1.005,1.862,2.702,3.473])j.box(0,h,.038,1.213,.037,.067,light,mat)
  for(let x of [-.583,0,.583])j.box(x,1.824,.036,.044,3.369,.084,light,mat)
 }
 g.box(0,1.799,.003,2.073,3.391,.126,0x2f2823,M.PLANK)
 const R=rng(212828),wood=[0x77503b,0x64402a,0x8f6142,0x987754,0x453327,0x715039,0x917863,0x5a3927,0x3e3026]
 for(let d of pair){
  for(let j=0;j<25;j++){
   const y=.177+j*.131
   g.box(d*.517,y+.063,.082,.998,.126,.068,R.pick(wood),oak)
   if(l===2)for(let x of [.067,.986])g.pipe([x*d,y+.072,.116],[x*d,y+.072,.122],.005,0x3b3329,mat,.007,5)
  }
  for(const y of [.611,2.343])g.pipe([d*.078,y,.108],[d*.078,y,.246],.011,light,mat)
  g.pole(d*.078,.246,.568,1.83,.018,0xd0ccc4,M.CHROME)
  for(let z of [.566,1.311])g.pole(1.117*d,z,3.469,.033,.064,0xfff1d9,M.GLOW)
 }
 g.flat(0,.165,.632,2.052,.967,0x343234,M.FABRIC)
 const p=g.sub(2.077,.114)
 p.box(0,1.343,0,.095,.156,.057,carbon,mat)
 p.front(0,1.382,.031,.052,.026,0x6fba7e,M.GLOW)
}
function northFace(f,l){
 const top=3.558,base=1.574,w=2.943
 f.box(0,(cap+top)/2,-.147,2*half,cap-top,.295,front,brick)
 // Left and right piers are set back the width of the reveals.
 for(let d of pair){
  for(const [x,X]of [[2.246,4.836-w/2],[4.836+w/2,8.501-w/2],[8.501+w/2,half]]){
   if(X<=x)continue
   f.box(d*(x+X)/2,(top+.113)*.5,-.144,X-x,top-.113,.289,front,brick)
  }
  for(const x of [4.836,8.501]){
   f.box(d*x,(base+.113)/2,-.144,w,base-.113,.289,front,brick)
   sash(f.sub(d*x,0),l,w,top-base,base)
  }
 }
 entry(f,l)
 f.box(0,cap,-.141,2*half+.13,.072,.387,0x62676b,mat)
 const R=rng(122736)
 for(let d of pair){
  const p=f.sub(d*6.591,0)
  p.box(0,.166,.42,8.25,.096,.783,0x634b38,M.SOIL)
  p.box(0,.243,.821,8.294,.211,.089,0x6b6760,M.CONCRETE)
  for(let s of pair)p.box(s*4.137,.256,.425,.092,.227,.84,0x8b8378,M.CONCRETE)
  if(!l)continue
  for(let i=-14;i<=14;i++){
   const x=i*.274+R.b(-.063,.063),a=R.pick([0x537733,0x88a046,0x7a9748,0x658741])
   tuft(p,x,.233,R.b(.344,.602),.657,R.b(.489,.847),a,R)
   if(i%3===0)bush(p,x,.209,.314,.406,.443,a,R,1)
  }
  for(let y of [1.026,2.372,4.443])f.box(10.25*d,y,.105,.151,.041,.198,shade,mat)
  f.pole(10.25*d,.126,.219,4.773,.068,0x505053,mat)
  f.pipe([10.246*d,4.92,.125],[10.246*d,4.999,-.039],.071,0x494b54,mat)
  f.box(5.026*d,4.949,.172,.311,.137,.355,0x726f63,mat)
  f.box(5.026*d,4.876,.222,.208,.036,.215,0xffedca,M.GLOW)
  f.pole(.846*d,.364,.131,.965,.068,light,mat,.068,14)
  f.pole(.846*d,.364,.729,.354,.07,0xe2c35c,mat,.07,14)
  f.pole(.846*d,.364,.131,.076,.133,0x818485,mat)
 }
 if(!l)return
 sign(f,0,4.031,.027,2.613,.293,'120 HAWTHORNE',0xe3e2da,'Sans',571,4,false,true)
 f.box(2.945,2.111,.061,.577,.617,.134,0xdfdccd,mat)
 f.front(2.945,2.115,.137,.509,.549,0xf6f2ea,plaster)
 for(let d of pair){
  const p=f.sub(d*9.886,0)
  p.box(0,4.711,.087,.077,.139,.167,carbon,mat)
  p.pipe([0,4.715,.167],[-.084*d,4.659,.273],.058,light,mat)
  p.ball(-.086*d,4.653,.28,.044,0x272527,M.GLASS)
 }
}


// Four broad bays on High end at the two high square windows beside
// the trolley barn. Both ends of the curtain wall have their own doors.
const postColor=0xd7cfbc,postTrim=0x77847f,postBlue=0x444058
const pale=0xd8d8cc,felt=0x585771
export const postDoor=-5.762
function post(f,l){
 const w=length-seam,entry=postDoor
 let left=-w/2
 const panel=(x,y,W,H)=>{
  if(W>.015)f.box(x,y,-.121,W,H,.238,postColor,plaster)
 }
 panel(0,4.528,w,1.255)
 for(let [idx,x]of [-11.678,entry,.154,6.07].entries()){
  const W=5.58,a=W/2,X=x-a
  panel((left+X)/2,2.012,X-left,3.78)
  left=x+a
  const t=f.sub(x,0),main=idx===1
  t.front(0,2.027,-.143,W,3.786,l?0xd00003:0x305461,l?78:M.GLASS)
  const N=main?5:4
  for(let i=0;i<=N;i++){
   if(main&&(i===2||i===3))continue
   t.box(-a+i*W/N,2.013,-.079,.053,3.804,.161,postTrim,mat)
  }
  for(let y of [.179,1.309,2.35,3.291,3.892]){
   const k=main&&y<2.4
   if(k)for(let d of pair)t.box(d*1.956,y,-.054,1.674,.061,.145,postTrim,mat)
   else{
    const tail=idx===3&&y<2.35?1.396:0
    t.box(-tail/2,y,-.058,W-tail,.058,.161,postTrim,mat)
   }
  }
  if(!l)continue
  if(main){
   for(let d of pair){
    t.box(d*1.108,2.008,-.056,.079,3.793,.161,pale,mat)
    t.box(d*.053,1.282,-.051,.091,2.196,.166,pale,mat)
    t.box(d*.561,.297,-.051,1.085,.258,.166,pale,mat)
    t.box(d*.561,1.041,-.049,1.085,.071,.168,pale,mat)
    t.box(d*.561,2.389,-.051,1.085,.085,.166,pale,mat)
    t.pole(d*.132,.117,.934,.874,.018,light,M.CHROME)
    for(let y of [.977,1.762])t.pipe([d*.132,y,.012],[d*.132,y,.119],.019,pale,mat)
   }
   t.flat(0,.154,.545,2.379,1.045,0x4b473d,M.FABRIC)
   t.box(-1.333,1.371,.047,.094,.181,.088,carbon,mat)
   t.front(-1.333,1.4,.098,.068,.033,0x9cbbae,M.GLASS)
  }
  if(idx===3){
   t.box(1.451,1.276,-.053,.081,2.228,.17,pale,mat)
   t.box(2.053,1.291,-.122,1.127,2.187,.011,0x273537,M.GLASS)
   t.box(2.689,1.291,-.073,.087,2.227,.141,pale,mat)
   t.box(2.06,2.391,-.051,1.298,.089,.174,pale,mat)
   t.box(2.06,.301,-.055,1.246,.235,.158,pale,mat)
   t.pole(1.63,.093,.945,.365,.018,pale,mat)
  }
  if(!main){
   for(let i=0;i<4;i++){
    const x=(i-1.5)*W/4,h=[2.096,1.422,.743,1.977][(i+idx)%4]
    t.box(x,3.337-h/2,-.211,W/4-.043,h,.026,idx===2&&i<2?0x61767b:0x659098,M.FABRIC)
    t.box(x,3.302-h,-.202,W/4-.051,.031,.044,light,mat)
   }
   t.box(0,3.179,-.164,W-.066,.229,.024,0x538893,M.GLASS)
  }
 }
 for(let x of [10.102,13.499]){
  const W=1.776
  panel((left+x-W/2)/2,2.012,x-W/2-left,3.78)
  left=x+W/2
  panel(x,1.171,W,2.112)
  panel(x,3.785,W,.248)
  const t=f.sub(x,0)
  t.front(0,2.941,-.146,W,1.473,0x494139,M.GLASS)
  for(let k=-1.5;k<2;k++)t.box(W*k/3,2.939,-.082,.034,1.479,.132,light,mat)
  for(let k=-1.5;k<2;k++)t.box(0,2.939+k*.484,-.08,W,.034,.144,light,mat)
 }
 panel((left+w/2)/2,2.012,w/2-left,3.78)
 f.box(0,5.135,-.09,w+.082,.114,.39,postTrim,mat)
 f.box(0,.147,-2.393,w,.049,4.712,0xb6afa6,M.CONCRETE)
 f.box(0,2.112,-4.731,w,4.117,.244,0xbeb396,plaster)
 const awning=f.sub(entry,0)
 awning.beam([0,4.119,-.031],[0,3.504,1.826],.069,5.915,felt,M.FABRIC)
 awning.box(0,3.383,1.826,5.929,.265,.047,postBlue,M.FABRIC)
 if(!l)return
 sign(awning,0,3.399,1.859,.876,.176,'222',0xe3decc,'Serif',637,8)
 for(let d of pair){
  const x=d*2.891
  awning.beam([x,3.346,1.826],[x,3.346,-.029],.067,.067,postTrim,mat)
  awning.beam([x,3.346,1.826],[x,4.105,-.029],.079,.077,postBlue,mat)
 }
 f.pole(11.702,.125,.163,3.763,.047,0xbaa58c,mat)
 f.pipe([11.702,3.897,.125],[11.702,3.931,-.046],.053,pale,mat)
 for(const [x,d]of [[-10.718,1],[1.667,0],[6.998,1]]){
  const t=f.sub(x,-2.043)
  t.box(0,.727,0,3.747,1.086,.673,0x91633e,oak)
  if(d)for(let k=-2;k<=2;k++)t.box(k*.641,1.443,0,.521,.324,.077,0x2e3637,M.MATTE)
  lighting(t,l)
 }
 const R=rng(22309)
 for(let x of [-12.56,-9.124,3.628]){
  f.pole(x,-1.2,.139,.563,.274,bone,M.GLAZE,.346,14)
  bush(f,x,.705,-1.2,.626,1.338,0x6a7c3d,R,l)
 }
}
export const planterCenter=3.471,planterWidth=11.432
function court(f,l){
 const p=f.sub(planterCenter,0)
 p.box(0,1.013,2.674,planterWidth-.3,.324,1.963,0x4f4134,M.SOIL)
 for(const d of pair)p.box(d*5.62,.729,2.691,.183,1.211,2.285,0xb2a58c,M.SPLITFACE)
 p.box(0,.727,3.828,planterWidth,1.221,.197,0x9b8e77,M.SPLITFACE)
 p.box(0,.719,1.612,planterWidth,1.185,.151,0xae9f85,M.SPLITFACE)
 p.box(0,1.356,3.832,planterWidth+.056,.093,.281,0xc3b8a2,M.STONE)
 for(let d of pair){
  const q=f.sub(postDoor+d*3.704,5.413)
  q.box(0,.347,0,3.079,.424,2.256,0xb6ac96,M.CONCRETE)
  q.flat(0,.567,0,2.814,2.017,0x554534,M.SOIL)
 }
 if(!l)return
 const R=rng(8502551)
 for(let i=0;i<21;i++){
  const x=R.b(-4.932,4.915)
  bush(p,x,1.137,R.b(2.013,3.277),R.b(.189,.449),R.b(.292,.633),R.pick([0x647250,0x647c49,0x7a844a,0x8c8362]),R,l,i%5?0:0xb48caa)
 }
 const badge=p.sub(-3.487,3.954)
 badge.box(0,.701,-.002,2.371,.057,.091,0x65442d,mat)
 sign(badge,0,.965,.047,2.291,.351,'P O S T',0x453024,'Serif',600,6,false,true)
 sign(badge,0,.548,.047,2.431,.161,'PENINSULA OPEN SPACE TRUST',0x4b3626,'Sans',614,2,false,true)
 for(let d of pair){
  const q=f.sub(postDoor+d*3.704,5.413)
  if(f.b.growth)smallTree(q.sub(0,0,0,.443),0,0,d===1?6.42:5.18,1.964,0x83874c,80512+d,0)
  for(let j=0;j<14;j++){
   const x=R.b(-1.27,1.27),z=R.b(-.911,.911)
   if(x*x+z*z>.26)tuft(q,x,.559,z,.415,.328,R.pick([0x75744a,0x736f4c,0x8b8657]),R)
  }
 }
 for(let j=0;j<12;j++)tuft(f,-9.531+R.b(-.697,.702),.137,R.b(.621,3.696),.595,.534,R.pick([0x695f44,0x948956,0x79554e]),R)
}
function side(q,l,d,lo,hi){
 const a=hi-lo,p=q.sub(d*half,-(lo+hi)/2,-d*pi/2)
 const c=lo?0xd8d1bd:0x555359
 p.box(0,2.557,-.104,a-.454,4.969,.211,c,lo?plaster:brick)
 p.box(0,5.051,-.083,a-.271,.121,.312,postTrim,mat)
 if(!l)return
 for(let i of [-.408,-.156,.131,.401]){
  p.pole(i*a,.066,.224,4.73,.044,postTrim,mat)
  p.pipe([i*a,4.9,.064],[i*a,5.021,-.098],.054,postTrim,mat)
  for(let y of [.419,2.418,4.51])p.box(i*a,y,.055,.128,.041,.146,carbon,mat)
 }
}
export function hawthorneStudio(b,record,l){
 const q=studio(b)
 northFace(q,l)
 if(l)studioInside(q,l)
 for(let [lo,hi] of [[0,seam],[seam,length]]){
  roof(q,lo,hi,l)
  side(q,l,1,lo,hi)
  if(lo===0)side(q,l,-1,lo,hi)
 }
 const h=highEntry(b)
 post(h,l)
 court(h,l)
 services(q.sub(0,-seam),l)
 const rear=q.sub(0,-length,pi)
 rear.box(0,2.572,-.136,half*2,4.969,.274,postColor,M.CONCRETE)
 rear.box(0,5.101,-.109,half*2+.05,.135,.331,postTrim,mat)
 for(let i of [0,1]){
  const t=rear.sub([-6.066,5.617][i],0)
  t.box(0,1.434,.051,1.459,2.625,.122,postTrim,mat)
  t.front(0,1.421,.119,1.337,2.525,0x676a64,mat)
  if(!l)continue
  t.box(.503,1.163,.171,.201,.051,.105,light,mat)
  t.box(0,3.148,.123,.344,.163,.255,postTrim,mat)
  t.front(0,3.131,.257,.276,.088,0xffefcf,M.GLOW)
 }
}
