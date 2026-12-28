// Paper Source, suite 63. The shelves carry folded stationery, rolls of
// paper, greeting cards, boxed gifts and postcards of the nearby streets.
import {M,pi,TAU,cos,sin,round,rng,tint,min,max} from './palette.js'
import {sign} from './atlas.js'
import {paperMark,postcard,occasion,wrapping,poster} from './paperArt.js'
import {paperSource as store} from './villageSuitePlan.js'
import {shopDoor,envelope,placard} from './villageRoom.js'
import {tablet,tracklights} from './display.js'

const white=0xfffef8,cotton=0xf7ecd9,vanilla=0xf0e3c8,ink=0x212e31,brass=0xb29252,red=0xb42823,teal=0x116f72,
 ash=0xc69a65,maple=0xe0ba86,wood=0x915a34,beam=0x7b614c,smoke=0x88786c,taupe=0xaf9174,green=0x406557,orange=0xd56229
const stock=[0xa63530,0xdc6038,0xdeb762,0xf1dcbb,0xeab1ac,0xd9786b,0x793648,0x896783,0xc4929a,0x929db1,
 0x2d587d,0x213d46,0x316e6b,0x74b5a4,0xbfc991,0x8c9b70,0x617746,0xe3b35e]
const swatch=i=>stock[(i+stock.length)%stock.length]

export function paperFront(q,v,l){
 shopDoor(q,v,l,store,{b:.228,h:2.197,spacing:1.993,bar:2.129,glassStrength:.15,hardware:brass})
 if(l)for(let x of [-4.279,4.279]){
  q.front(x,1.425,.023,.783,.131,white,M.SIGN,paperMark())
  for(let s of [-1,1])q.front(x+s*.436,1.425,.022,.054,.005,cotton,M.METAL)
 }
}
function chest(q,w,d,h,c=vanilla){
 q.box(0,.052,0,w-.087,.099,d-.096,tint(c,.672),M.PLANK)
 q.box(0,h*.5+.031,0,w-.024,h-.11,d-.027,c,M.PLANK)
 q.box(0,h-.021,0,w,.042,d,maple,M.PLANK)
}
function framed(f,x,y,z,w,h,id){
 f.box(x,y,z-.016,w+.061,h+.061,.056,beam,M.PLANK)
 f.front(x,y,z+.015,w+.034,h+.034,white,M.MATTE)
 f.front(x,y,z+.018,w,h,white,M.SIGN,postcard(id))
}
function sticker(q,x,y,z,label,w=.321){
 q.box(x,y,z,w+.019,.11,.027,ink,M.METAL)
 q.front(x,y,z+.016,w,.094,cotton,M.MATTE)
 sign(q,x,y,z+.019,w-.031,.058,label,green,'Sans',650,6)
}
// A plane of printed stock creased down the middle of each petal. The two
// neighbouring folds catch different amounts of light under the arcade.
function flower(f,x,y,z,r,c,C,spin,n=10){
 const v=f.sub(x,z,0,y),p=(t,a,b)=>v.p(t*r*cos(a),t*r*sin(a),b*r)
 const b=f.b
 for(let layer of [0,1]){
  const a0=spin+pi*layer/n,scale=layer?.658:1,col=layer?C:c
  for(let i=0;i<n;i++){
   const a=a0+i*TAU/n,u=scale*.673,h=layer*.16
   const mid=p(.043,a,h),apex=p(scale,a,h+.228),P=p(u,a,h+.041),D=p(.252,a,h+.023)
   for(let s of [-1,1]){
    const side=p(u,a+s*pi/n*.894,h+.163),Y=p(scale*.926,a+s*pi/n*.609,h+.214)
    const dye=tint(col,s>0?1:.84)
    if(s===-1){
     b.tri(mid,side,D,dye,M.MATTE);b.quad(D,side,Y,P,dye,M.MATTE);b.tri(P,Y,apex,col,M.MATTE)
    }else{
     b.tri(mid,D,side,dye,M.MATTE);b.quad(D,P,Y,side,dye,M.MATTE);b.tri(P,apex,Y,col,M.MATTE)
    }
   }
  }
 }
 v.ball(0,0,.217*r,.165*r,brass,M.METAL,.168*r,.099*r,9)
 v.disk(0,0,.311*r,.072*r,.072*r,cotton,M.MATTE)
}
function bow(f,x,y,z,w,c){
 const q=f.sub(x,z,0,y),b=q.b
 for(let s of [-1,1]){
  const at=(u,d)=>q.p((.174+.19*cos(u))*s*w,w*(.124+.083*sin(u)+.061*cos(u)),w*(d*.051+.028*sin(u)))
  for(let i=0;i<12;i++){
   const t=i*pi/6,a=t+pi/6
   b.quad(at(t,-1),at(t,1),at(a,1),at(a,-1),c,M.FABRIC)
  }
  q.beam([0,.016*w,0],[s*.291*w,.016*w,.278*w],.008,.089*w,c,M.FABRIC)
 }
 q.ball(0,.051*w,0,.094*w,c,M.FABRIC,.069*w,.072*w,7)
}
function present(f,l,x,y,z,w,h,d,i,show=true){
 const col=swatch(i*5),band=i%3===1?red:i%3?cotton:teal
 const q=f.sub(x,z,0,y)
 q.box(0,h*.5,0,w,h,d,col,M.MATTE)
 q.box(0,h-.026,0,w+.006,.052,d+.007,tint(col,1.095),M.MATTE)
 if(!l)return
 if(l===2){
  for(let s of [-1,1]){
   const t=q.sub(0,0,s>0?0:pi)
   t.front(0,h*.5,d*.5+.006,w,h,white,M.SIGN,wrapping(i))
   t.sub(0,0,pi/2).front(0,h*.5,w*.5+.006,d,h,white,M.SIGN,wrapping(i))
  }
  q.flat(0,h+.001,0,w,d,white,M.SIGN,wrapping(i))
 }
 q.box(0,h*.5,0,w*.09,h+.005,d+.018,band,M.FABRIC,31)
 q.box(0,h*.5+.001,0,w+.018,h+.006,d*.082,band,M.FABRIC,31)
 if(l===2&&show)bow(q,0,h+.005,0,w,band)
}
function bear(f,l,x,y,z,S,c){
 const p=f.sub(x,z,0,y)
 const patch=(x,y,z,w,h,d,c,N=10)=>p.ball(x*S,y*S,z*S,w*S,c,M.FABRIC,h*S,d*S,l===2?N:6)
 patch(0,.16,0,.129,.162,.114,c)
 patch(0,.365,0,.154,.128,.124,c)
 if(!l)return
 for(let s of [-1,1]){
  patch(s*.111,.45,-.027,.062,.062,.043,c,8)
  patch(s*.118,.449,.009,.037,.035,.014,taupe,7)
  patch(s*.053,.381,.112,.014,.016,.013,ink,8)
  patch(s*.087,.066,.107,.082,.069,.083,c)
  patch(s*.09,.069,.166,.061,.061,.028,vanilla)
  patch(s*.135,.163,.016,.062,.113,.061,c)
 }
 patch(0,.328,.102,.079,.056,.053,vanilla)
 patch(0,.349,.151,.028,.018,.015,ink)
 p.pole(0,0,.219*S,.052*S,.124*S,c===ash?red:teal,M.FABRIC,.116*S,15)
 if(l===2){
  p.beam([0,.241*S,.127*S],[.103*S,.164*S,.14*S],.046*S,.016*S,red,M.FABRIC)
  p.beam([0,.241*S,.128*S],[-.097*S,.139*S,.138*S],.041*S,.016*S,red,M.FABRIC)
 }
}
// Stationery leans back into the display. Each pack has a coloured envelope
// behind the printed sheet and a short notch of unprinted stock on the side.
function lean(f,l,x,y,z,w,h,uv,c){
 const q=f.sub(x,z,0,y),b=q.b
 const a=w/2,r=h*.157
 b.quad(q.p(-a,0,0),q.p(a,0,0),q.p(a,h,-r),q.p(-a,h,-r),white,M.SIGN,null,uv,[.78,.78,1,1])
 if(l!==2)return
 q.box(.002,.495*h,-r-.014,w+.004,h+.003,.025,c,M.MATTE,31)
 q.front(0,h*.55,-r-.0005,w*.957,h*.882,vanilla)
 for(let s of [-1,1])b.quad(q.p(s*a,0,-r),q.p(s*a,0,0),q.p(s*a,h,-r),q.p(s*a,h,-r-.004),cotton,M.MATTE)
}


function cardShelf(q,w,l,rows,names,k,local=false){
 const height=.481+rows*.184
 const count=round(w/(local?.266:.171)),width=(w-.055)/count,d=.065+.056*rows
 const c=local?teal:vanilla
 q.box(0,.224,d*.5,w,.441,d-.013,c,M.PLANK)
 q.box(0,height*.5,.012,w,height,.042,c,M.PLANK)
 q.box(0,height+.039,.011,w,.081,.048,c,M.PLANK)
 for(let i=0;i<rows;i++){
  const y=.441+i*.184,z=d-i*.056
  q.box(0,y-.017,z*.5,w,.034,z,tint(c,.811),M.PLANK)
  q.box(0,y+.083,(z-.077)*.5,w-.024,.166,z-.077,smoke,M.PLANK)
  if(l===2)q.box(0,y+.019,z+.004,w,.036,.009,brass,M.METAL)
  if(!l){q.front(0,y+.089,z-.021,w-.026,.18,swatch(k+i));continue}
  for(let j=0;j<count;j++){
   const x=(j+.5-count*.5)*width,id=k+5*i+j*13
   if(id%47===9)continue
   const W=width*(local?.877:.817),h=local?W*.679:W*(id%7?1.317:1.193)
   lean(q,l,x,y,z-.011,W,h,local?postcard((k+i*2+j)%6):occasion(id),swatch(id))
   if(l===2&&j%3===2){
    q.box(x,y-.016,z+.002,.084,.024,.004,cotton,M.MATTE,1)
    q.front(x,y-.016,z+.005,.046,.005,ink)
   }
  }
 }
 const W=w/names.length
 if(l)for(let j=0;j<names.length;j++){
  const x=W*(j+.5-names.length*.5)
  q.box(x,height+.064,.048,W-.036,.15,.022,white,M.PLANK)
  sign(q,x,height+.066,.064,min(W-.091,1.123),.083,names[j],teal,'Sans',680,9)
 }
}
function island(f,l,local=false){
 const w=local?2.32:2.44
 chest(f,w+.141,1.131,.408,local?teal:vanilla)
 for(let s of [-1,1]){
  const p=f.sub(0,.162*s,s<0?pi:0)
  cardShelf(p,w,l,5,local?['P A L O   A L T O']:s===1?['BIRTHDAY','THANK YOU']:['LOVE','CONGRATS'],s<0?10:43,local)
 }
 for(let s of [-1,1]){
  let p=f.sub(s*(w*.5+.031),0,-s*pi*.5)
  p.box(0,.777,0,1.084,.736,.041,local?teal:white,M.PLANK)
  if(local)framed(p,0,.822,.012,.793,.539,s<0?1:0)
  else if(l){
   for(let j=0;j<3;j++)for(let i=-2;i<=2;i++)lean(p,l,i*.191,.537+.187*j,.096,.134,.179,occasion(17+j+3*i),cotton)
   for(let j=0;j<3;j++)p.box(0,.524+.187*j,.059,1.064,.031,.108,ash,M.PLANK)
  }
 }
}
function showcase(q,w,h,d,l,seed,stacked=false){
 chest(q,w,d,h,seed%2?red:maple)
 const p=q.sub(0,0,0,h)
 const W=w*.91
 p.box(0,.117,-d*.134,W,.233,d*.674,cotton,M.PLANK)
 p.box(0,.341,-d*.292,W*.926,.228,d*.362,teal,M.PLANK)
 if(stacked){
  p.box(0,.564,-d*.354,1.244,.221,d*.206,swatch(3),M.PLANK)
  p.box(0,.938,-d*.421,.051,.823,.047,ink,M.METAL)
  p.arch(0,.744,-d*.359,.711,.926,red,M.PLANK,24)
  p.arch(0,.772,-d*.355,.641,.868,vanilla,M.PLANK,24)
  p.front(0,1.178,-d*.348,.612,.779,white,M.SIGN,poster())
  const rev=p.sub(0,-d*.439,pi)
  rev.arch(0,.739,.022,.707,.926,teal,M.PLANK,24)
  rev.front(0,1.161,.027,.597,.746,white,M.SIGN,poster())
  rev.box(0,1.184,.008,.643,.739,.022,teal,M.PLANK)
  if(l){
   for(let s of [-1,1])flower(p,.339*s,1.429,-d*.341,.122,green,s<0?orange:red,s)
   flower(p,0,1.617,-d*.313,.144,red,0xe55027,.24)
  }
 }
 for(let t=0;t<3;t++){
  const y=[0,.236,.456][t],z=d*[.346,.047,-.267][t]
  const count=round(w/(.209+t*.054)),space=(w-t*w*.091)/count
  for(let i=0;i<count;i++){
   const x=space*(i+.5-count*.5),n=t*count+seed+i*7
   if(stacked&&t===2&&Math.abs(x)<.636)continue
   const g=p.sub(x,z,sin(n*.46)*.073,y)
   if(t===2&&i%4===1)bear(g,l,0,0,0,space*2.25,n%2?ash:0x9e6138)
   else if(n%6<2){
    const h=.201+t*.07
    g.box(0,h/2,-.03,space*.85,h,.142,n%2?red:teal,M.MATTE)
    if(l)g.front(0,h*.5,.043,space*.781,h-.024,white,M.SIGN,occasion(n))
   }else if(n%4===0){
    if(l)lean(g,l,0,.006,.068,.163,.205,occasion(n),swatch(n))
   }else present(g,l,0,0,0,space*.864,.091+.043*(n%3),min(.259,d*.214),n)
  }
 }
 // Packs of note cards along the back of the seasonal riser.
 if(l){
  const wall=p.sub(0,-d*.473,pi)
  const count=round(w/.251)
  for(let k=0;k<2;k++){
   const y=.038+.226*k
   wall.box(0,y-.012,.037,w*.864,.019,.092,ash,M.PLANK,31)
   for(let i=0;i<count;i++){
    const x=(i+.5-count*.5)*w*.83/count
    lean(wall,l,x,y,.091,.148,.19,occasion(seed+i*3+k*4),swatch(i+9))
   }
  }
  if(!stacked){
   for(let j of [-1,1]){
    const a=wall.sub(.223*w*j,.043)
    a.box(0,.694,0,.043,.434,.044,wood,M.PLANK)
    framed(a,0,.79,.047,.556,.39,(seed+j+1)%6)
    framed(a.sub(0,0,pi),0,.79,.047,.556,.39,(seed+j+4)%6)
   }
  }
 }
 if(stacked){
  const a=p.sub(0,-.263*d)
  for(let j of [-1,1]){
   present(a,l,j*.242,.682,0,.391,.119,.321,15+j,false)
   bear(a,l,j*.252,.803,.009,.827,j===1?ash:0x483429)
  }
 }
}
function windows(f,l){
 // Flower garlands are hung on separate threads so their shadows and
 // highlights move over the boxes below when the camera travels the arcade.
 for(let s of [-1,1]){
  const p=f.sub(s<0?-3.929:3.91,s<0?-.812:-.844)
  const left=s<0
  p.box(0,2.286,.317,4.363,.036,.031,teal,M.METAL)
  if(l)for(let j=-4;j<=4;j++){
   const x=j*.48,y=1.958-.217*sin(j*1.81)-Math.abs(j%3)*.067,r=.168+.096*cos(j*.884)**2
   const z=.331+.06*sin(j*1.81)
   p.pipe([x,2.295,.321],[x,y,z],.005,brass,M.METAL,.007,5)
   flower(p,x,y,z,r,swatch(2*j+7),swatch(j+17),j*1.8,8+(j+4)%5)
  }
  if(left)showcase(p,4.105,.498,.98,l,61)
  else{
   chest(p,4.062,1.069,.482,0x458781)
   for(let i=-3;i<=3;i++){
    const q=p.sub(i*.554,-.128,0,.482)
    if(i%2===0){
     const k=i/2+1
     q.box(0,.282,-.011,.42,.564,.309,swatch(k+1),M.MATTE)
     framed(q,0,.572,.139,.61,.414,k)
     framed(q.sub(0,0,pi),0,.521,.168,.609,.413,k+3)
     present(q,l,0,.002,.396,.281,.201,.221,22+k)
     if(l)lean(q.sub(0,-.281,pi),l,0,.002,0,.191,.235,occasion(i+6),cotton)
    }else{
     present(q,l,0,0,.034,.492,.264,.431,17+i,false)
     present(q,l,0,.274,.032,.38,.213,.366,30+i,false)
     bear(q,l,0,.489,.02,.842,i>0?ash:ink)
     if(l)lean(q,l,0,.001,.391,.191,.235,occasion(i+5),red)
    }
   }
  }
 }
}


// Map a strip of printed paper around a cylinder, including the round
// cardboard core. Use the same stock rolled upright or hung from a spindle.
function roll(f,x,y,z,r,h,i,upright,l){
 const s=f.b,n=l===2?12:6
 const [u,v,U,V]=wrapping(i)
 const a=s.vi,at=(t,d)=>upright?f.p(x+r*cos(t),y+h*d,z+r*sin(t)):f.p(x+h*d,y+r*cos(t),z+r*sin(t))
 s.space(2*(n+1),6*n)
 for(let j=0;j<=n;j++){
  const t=j*TAU/n
  const N=upright?[f.u*cos(t)-f.v*sin(t),0,f.v*cos(t)+f.u*sin(t)]:[-f.v*sin(t),cos(t),f.u*sin(t)]
  for(let d of [0,1])s.vert(at(t,d),N,white,M.SIGN,u+(U-u)*j/n,v+(V-v)*d,.92+.08*d)
  if(!j)continue
  const k=a+j*2
  s.idx(k-2,k-1,k);s.idx(k-1,k+1,k)
 }
 if(!upright||l<2)return
 f.pole(x,z,y+h-.004,.004,r,cotton,M.MATTE,r,n)
 f.pole(x,z,y+h,.001,r*.614,wood,M.MATTE,r*.614,8)
}
function wrapRack(p,w,l,seed){
 chest(p,w,.951,.407,teal)
 if(!l)return
 for(let s of [-1,1]){
  const u=p.sub(0,.217*s,s<0?pi:0)
  const N=round(w/.149)
  for(let j=0;j<N;j++){
   const x=w*((j+.5)/N-.5),r=rng(61+j*11+s+seed)
   for(let k=0;k<3;k++){
    const i=k*2+seed+Math.floor(j/3)*3+s+3
    if(k===1&&r()<.176)continue
    roll(u,x+(k%2)*.012,.402,.116-k*.119,.054,.825+r.b(-.106,.115)+k*.083,i,true,l)
   }
  }
  u.box(0,.683,.231,w,.543,.029,cotton,M.PLANK)
  u.box(0,.951,.227,w,.039,.067,wood,M.PLANK)
  for(let j=-2;j<=2;j++){
   const x=(w-.046)*j*.249
   u.box(x,.676,0,.034,.559,.451,taupe,M.PLANK)
   u.pole(x,.218,.951,.166,.012,brass,M.METAL)
  }
  u.pipe([-w*.5,1.116,.218],[w*.5,1.116,.218],.013,brass,M.METAL)
  sign(u,0,.697,.252,1.799,.136,'GIFT WRAP',ink,'Sans',580,18)
 }
}
function paperWall(q,w,l,kind){
 const N=round(w/1.066),W=w/N
 q.box(0,1.119,-.214,w,2.235,.141,cotton,M.PLANK)
 q.box(0,.225,.024,w,.45,.538,ash,M.PLANK)
 q.box(0,2.155,.041,w,.062,.544,maple,M.PLANK)
 for(let j=0;j<=N;j++)q.box((j-N/2)*W,1.277,.032,.037,1.688,.56,ash,M.PLANK)
 for(let j=0;j<N;j++){
  const g=q.sub((j+.5-N/2)*W,0)
  g.box(0,.243,.297,W-.023,.332,.035,cotton,M.PLANK)
  if(l)g.box(0,.285,.327,.188,.032,.041,brass,M.METAL)
  const index=kind*7+j*11
  for(let i=0;i<(kind===1?10:7);i++){
   const y=.452+i*(kind===1?.166:.233)
   const k=index+i*2
   if(!l){
    g.box(0,y+.066,.043,W-.09,.122,.39,swatch(k),M.MATTE,31)
    continue
   }
   if(kind===1){
    roll(g,-W*.462,y+.086,.202,.071,W*.924,k,false,l)
    g.pipe([-W*.5,y+.086,.199],[W*.5,y+.086,.199],.019,brass,M.METAL)
    continue
   }
   g.box(0,y,.055,W-.04,.024,.477,maple,M.PLANK)
   if(kind===2&&l===2){
    // Sorted spools, recessed cores and paper flanges.
    const r=rng(381*j+i+564)
    const z=.176,t=y+.104
    g.pipe([-W*.49,t,z],[W*.49,t,z],.014,brass,M.METAL,.014,6)
    for(let m=-5;m<=5;m++){
     const x=(W-.104)*m/11,R=r.b(.051,.092),d=(W-.178)/22
     g.pipe([x-d,t,z],[x+d,t,z],R,swatch(i*5+Math.floor(m/3)+4+j*2),M.FABRIC,R,9)
     for(let s of [-1,1])g.pipe([x+s*d,t,z],[x+s*(d+.005),t,z],R+.007,cotton,M.MATTE,R+.007,9,false)
    }
    if(i%2===1)g.box(0,y-.012,.296,.143,.042,.007,cotton,M.MATTE)
   }else if(kind===3){
    for(let m=-2;m<=2;m++){
     const x=m*W*.176
     present(g,l,x,y+.017,.148,W*.137,.183,.181,k+m+3,false)
    }
   }else{
    // Stacked reams and envelopes sorted into a continuous colour ramp.
    const F=kind===0?3:4
    for(let m=0;m<F;m++){
     const x=(m+.5-F/2)*(W-.058)/F
     const h=.041+.008*sin(index+i*2+m)
     for(let n=0;n<4;n++){
      const c=swatch(j*3+m+i%4)
      g.box(x,y+.012+h*(n+.5),.072,W/F-.034,h-.003,.395,tint(c,.822+i*.031+n*.023),M.MATTE,31)
     }
     if(l===2){
      g.box(x,y,.299,.121,.037,.01,white,M.MATTE)
      g.front(x,y,.307,.083,.008,ink)
     }
    }
   }
  }
 }
 if(!l)return
 q.box(0,2.282,-.174,w,.232,.115,cotton,M.PLANK)
 sign(q,0,2.291,-.111,min(w*.729,2.783),.146,['PAPER & ENVELOPES','FINE PAPER','RIBBON & TRIM','GIFTS'][kind],teal,'Sans',740,12)
}
function notebooks(f,l,seed,W,D,h){
 chest(f,W,D,h,maple)
 const r=rng(174*seed)
 for(let s of [-1,1]){
  const a=f.sub(0,0,s>0?0:pi)
  let N=round(W/.298)
  for(let j=0;j<N;j++){
   const x=W*((j+.5)/N-.5)
   const p=a.sub(x,D*.346,r.b(-.114,.13),h)
   const k=1+Math.floor(r()*7)
   const w=W/N*.832,d=min(.315,D*.261),id=seed+j*3+s
   for(let i=0;i<k;i++){
    const q=p.sub(.003*sin(i*6),0,.024*cos(j+i),i*.031)
    q.box(0,.014,0,w,.029,d,swatch(id),M.MATTE)
    if(l)q.box(0,.015,.003,w-.018,.022,d-.0025,cotton,M.MATTE,1)
    if(l===2&&i===k-1)q.flat(0,.016+.0001+.014,0,w,d,white,M.SIGN,wrapping(id))
   }
   if(!l)continue
   if(j%3===0){
    const pp=a.sub(x,D*.098,0,h)
    pp.pole(0,0,0,.157,.075,cotton,M.GLAZE,.078,11)
    for(let m=0;m<10;m++){
     const t=m*2.39
     const u=.048*cos(t),v=.047*sin(t),h=r.b(.207,.261)
     pp.pipe([u*.5,.064,v*.5],[u*1.42,h,v*1.274],.009,swatch(id+5),M.MATTE,.009,5)
     pp.pipe([u*1.42,h,v*1.274],[u*1.514,h+.018,v*1.37],.009,ash,M.PLANK,.002,5)
    }
   }else present(a,l,x,h,D*.097,w-.032,.194+.036*(j%2),D*.151,id)
  }
 }
}
function counter(q,l){
 chest(q,3.741,.957,.916,vanilla)
 q.box(0,.487,.482,3.705,.722,.047,teal,M.PLANK)
 q.front(0,.509,.508,1.75,.322,white,M.SIGN,paperMark())
 for(let i of [-1,1]){
  const f=q.sub(i*.947,0)
  tablet(f.sub(0,0,pi),-.066,.173,.922,l)
  tablet(f,.174,.334,.922,l,1)
  f.box(-.297,.94,.015,.343,.046,.437,ink,M.METAL)
  if(l){
   const t=f.sub(-.297,.024,-.116,.963)
   t.flat(0,.003,0,.328,.209,white,M.SIGN,postcard(i===1?2:0))
  }
 }
 chest(q.sub(-1.538,-.786),.696,.596,.914)
 if(l)for(let j=0;j<6;j++){
  const t=q.sub(-1.551,-.558-.073*j,.143,.918)
  t.box(0,.153,0,.377,.306,.052,j%2?white:ash,M.MATTE)
  if(!j)t.front(0,.143,.029,.334,.074,white,M.SIGN,paperMark())
  for(let s of [-1,1])t.pipe([s*.104,.284,.002],[0,.427,.006],.006,wood,M.FABRIC,.005,6)
 }
}


function worktop(f,l){
 chest(f,4.31,1.32,.883,ash)
 for(let i=-2;i<=2;i++){
  const q=f.sub(i*.825,0,0,.883)
  q.flat(0,.005,.021,.784,.852,tint(teal,.967+i*.054),M.MATTE)
  if(!l)continue
  for(let j=0;j<2;j++){
   const p=q.sub(0,.041,-.2+j*.314,.008+j*.004)
   p.flat(0,.002,0,.618,.462,white,M.SIGN,wrapping(9+i+j))
  }
  if(i%2===0){
   present(q,l,.044,.023,.079,.298,.207,.244,7+i)
  }else{
   const p=q.sub(-.063,-.081,-.483,.024)
   p.box(.188,.002,.076,.032,.008,.409,brass,M.METAL)
   for(let s of [-1,1]){
    p.beam([-.241,.01,.114*s],[.117,.01,-.051*s],.012,.026,ink,M.METAL)
    p.pole(-.216,.101*s,.018,.012,.056,red,M.MATTE,.056,14)
    p.pole(-.216,.101*s,.031,.003,.033,ink,M.MATTE,.033,10)
   }
  }
 }
 for(let i of [-1,1]){
  let q=f.sub(i===1?1.707+2.881:-.038,-2.31)
  chest(q,1.068,.518,.828,green)
  for(let j=-2;j<=2;j++){
   const p=q.sub(j*.197,0,0,.834)
   p.box(0,.123,0,.166,.235,.144,cotton,M.MATTE)
   p.front(0,.122,.076,.164,.233,white,M.SIGN,wrapping(j+7+2*i))
  }
 }
}
function lights(q,l){
 const b=0x604e40
 for(let i=0;i<7;i++)q.box(0,2.621,-1.019-i*2.848,13.336,.211,.196,beam,M.PLANK)
 for(let i of [-1,1]){
  const x=i<0?-3.26:3.363
  q.box(x,2.544,-10.914,.273,.262,21.78,b,M.PLANK)
  for(let z of [-8.301,-13.294]){
   q.box(x,1.317,z,.312,2.618,.344,beam,M.PLANK)
   q.box(x,2.341,z,.423,.154,.402,taupe,M.PLANK)
  }
 }
 for(let i=-2;i<=2;i++){
  const x=i*2.804
  tracklights(q.sub(x,-9.79,pi*.5),0,0,2.499,18.808,11,l,smoke)
 }
 tracklights(q,0,-20.477,2.623,8.831,6,l,smoke)
}
export function paperStock(f,l){
 envelope(f,store,0xb18d67,0xf3e0bd,0xefe3cc,0x887460,0x604c40)
 lights(f,l)
 windows(f,l)
 const d=l===2?2:0
 const a=f.sub(-3.413,-4.178,pi*.5)
 notebooks(a,d,3,2.439,1.198,.791)
 showcase(f.sub(0,-4.336),1.98,.477,1.817,l,4,true)
 counter(f.sub(3.697,-4.401,pi*.5),l)
 island(f.sub(-3.26,-8.391,-pi*.5),l,true)
 island(f.sub(3.363,-8.575,-pi*.5),l)
 showcase(f.sub(.031,-8.374),2.155,.592,2.178,d,12)
 for(let [x,z] of [[-3.26,-13.361],[.044,-13.271]])wrapRack(f.sub(x,z,pi*.5),2.987,d,x===.044?4:8)
 notebooks(f.sub(3.363,-13.348,-pi*.5),d,8,3.116,1.184,.779)
 notebooks(f.sub(2.998,-17.558,-pi*.5),d,5,2.04,1.22,.936)
 paperWall(f.sub(-6.35,-5.82,-pi*.5),7.942,d,0)
 paperWall(f.sub(-6.35,-14.574,-pi*.5),8.616,d,1)
 paperWall(f.sub(6.317,-15.596,pi*.5),6.461,d,2)
 paperWall(f.sub(5.441,-19.18),1.73,d,3)
 const e=f.sub(6.525,-6.714,pi*.5)
 const signs=[['BIRTHDAY','LOVE'],['WEDDING','BABY'],['THANK YOU','FRIENDSHIP'],['CONGRATS','BLANK']]
 for(let i=0;i<4;i++){
  const q=e.sub((i-1.5)*2.423,0)
  cardShelf(q,2.408,d,7,signs[i],i*5)
  if(l)for(let j of [-1,1])flower(q,.45*j,2.178,.102,.185,swatch(i*5),swatch(12-j),i-j)
 }
 worktop(f.sub(-2.881,-17.651),l)
 paperWall(f.sub(-6.97,-20.756,-pi*.5),2.135,d,3)
 const invites=f.sub(-1.021,-21.651)
 chest(invites,10.048,.571,.858,ash)
 sign(invites,0,2.371,-.233,3.669,.187,'CUSTOM INVITATIONS',green,'Sans',560,15)
 for(let i=-4;i<=4;i++){
  let p=invites.sub(i*1.079,0)
  p.box(0,1.502,-.154,1.024,1.19,.134,cotton,M.PLANK)
  if(i%2===0)framed(p,0,1.562,-.065,.904,.614,i/2+2)
  else for(let j=0;j<4;j++){
   const x=.217*(j-1.5)
   if(l)for(let m of [0,1,2]){
    const y=1.159+m*.31
    p.box(x,y,-.074,.195,.263,.067,swatch(4+i*j+17),M.MATTE)
    p.front(x,y,-.035,.17,.221,white,M.SIGN,occasion(11+i+j*2+m))
   }
  }
  if(l)for(let j=-2;j<=2;j++){
   const u=p.sub(j*.172,.129,0,.86)
   u.box(0,.045,0,.152,.086,.213,swatch(i+j+6),M.MATTE)
   u.flat(0,.091,0,.144,.201,white,M.SIGN,wrapping(i+7+j))
  }
 }
}
