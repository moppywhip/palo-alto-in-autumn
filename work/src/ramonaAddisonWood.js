// Ground-floor and attic joinery along the west side of Ramona. The
// Craftsman houses have a shallow lower skirt and built-up sill bands.
import {M,round,tint,max,pi} from './palette.js'
import {downspout} from './woodwork.js'
import {clearance} from './roof.js'

const soot=0x403a31,bronze=0x756445
export function sillBand(f,y,t,l,w=f.w,x=0){
 f.box(x,y,.029,w+.027,.141,.081,t,M.PLANK,29)
 if(!l)return
 f.box(x,y+.076,.059,w+.102,.036,.143,tint(t,1.087),M.PLANK,29)
 f.box(x,y-.079,.023,w+.051,.029,.063,tint(t,.713),M.PLANK,29)
 if(l===2)f.box(x,y+.024,.077,w+.026,.021,.036,tint(t,1.052),M.PLANK,29)
}

export function corners(f,y,c,l,posts=[-1,1],rain=0){
 if(!l)return
 for(const s of posts){
  const x=(f.w/2-.062)*s,top=clearance(f.knots,x,.11)-.121
  f.box(x,(top+y)*.5,.021,.144,top-y,.071,c,M.PLANK,29)
  if(s===rain){
   const u=x-s*.184
   downspout(f,u,.019,clearance(f.knots,u)-.169,c,l,.303)
  }
 }
}

export function knee(f,x,y,z,depth,t,l,reach=.533){
 const q=f.sub(x,z)
 q.box(0,y-.061,depth/2,.128,.122,depth+.035,t,M.PLANK)
 if(!l)return
 q.box(0,y-reach*.5,.057,.139,reach,.107,t,M.PLANK)
 q.beam([0,y-reach+.059,.036],[0,y-.082,depth-.085],.087,.095,t,M.PLANK)
 if(l===2){
  q.box(0,y-.139,depth-.044,.135,.049,.105,tint(t,.841),M.PLANK)
  q.box(0,y-reach+.061,.115,.032,.033,.021,soot,M.IRON)
 }
}

// A small open gable above a landing. The two slopes include a mitred
// rake, exposed outriggers and an underside seen from the front steps.
export function hood(f,w,d,h,rise,t,roof,l,siding=t){
 const q=f.sub(0,d*.5),x=w*.5,z=d*.5
 const ridge=h+rise
 q.b.tri(q.p(-x,h,z-.183),q.p(x,h,z-.183),q.p(0,ridge,z-.183),siding,M.SHAKE,
  [-q.v,0,q.u],[0,0,w/2.2,0,w/4.4,rise/2.2])
 q.box(0,h-.073,0,w-.108,.122,d-.047,t,M.PLANK,31)
 for(const s of [-1,1]){
  const pitch=Math.atan2(rise,x),slope=Math.hypot(x,rise)
  const norm=[q.u*s*Math.sin(pitch),Math.cos(pitch),q.v*s*Math.sin(pitch)]
  q.b.quad(q.p(0,ridge,-z*s),q.p(0,ridge,z*s),q.p(x*s,h,z*s),q.p(x*s,h,-z*s),
    roof,M.ROOF,norm,[0,0,d/2.7,0,d/2.7,slope/2.7,0,slope/2.7])
  q.beam([0,ridge-.074,z-.014],[s*x,h-.074,z-.014],.151,.137,t,M.PLANK)
  q.box(s*(x-.051),h-.083,0,.137,.153,d+.067,t,M.PLANK)
  if(!l)continue
  q.beam([0,ridge-.022,z+.042],[s*x,h-.022,z+.042],.052,.094,tint(t,1.048),M.PLANK)
  q.box(s*x*.716,h+rise*.284-.139,z-.103,.111,.122,.351,t,M.PLANK)
  if(l===2){
   q.beam([0,ridge-.12,z-.241],[s*x,h-.12,z-.241],.118,.158,tint(t,.753),M.PLANK)
   q.box(s*x*.716,h+rise*.284-.206,z+.039,.119,.038,.086,tint(t,.823),M.PLANK)
  }
 }
 if(l){
  q.box(0,ridge-.113,z-.151,.158,.208,.423,t,M.PLANK)
  q.box(0,ridge+.011,0,.112,.052,d+.072,tint(roof,1.037),M.ROOF)
 }
}

export function rails(f,w,start,base,n,step,r,l,c=soot){
 const length=(n-1)*step,slope=(base-.139)/n
 for(const s of [-1,1]){
  const q=f.sub((w*.5-.041)*s,start),b=base+r
  const end=b-(n-1)*slope
  q.pipe([0,b+.011,-.035],[0,end,length+.037],.024,c,M.IRON,.024,7)
  for(const [z,h] of [[0,b],[length-.047,end]]){
   q.pole(0,z,h-r-.117,r+.122,.024,c,M.IRON,.024,7,false)
   if(l)q.ball(0,h,z,.03,c,M.IRON,.031,.03,6)
  }
  if(!l)continue
  q.pipe([0,b-r+.18,0],[0,end-r+.18,length-.047],.016,c,M.IRON,.016,6)
  const count=max(2,round(length/.145))
  for(let j=1;j<count;j++){
   const k=j/count
   q.box(0,b+(end-b)*k-r*.5+.079,k*length,.021,r-.171,.021,c,M.IRON)
  }
 }
}

export function meter(f,x,l){
 if(!l)return
 const t=f.sub(x,.039)
 t.box(0,1.568,0,.369,.697,.154,0x8d9188,M.METAL,29)
 t.disk(0,1.651,.081,.122,.122,soot,M.IRON,10)
 t.disk(0,1.651,.086,.104,.104,0x97a9a0,M.GLASS,10)
 if(l===2){
  for(const u of [-.094,.094])t.pole(u,.022,.118,1.138,.021,0x79796e,M.METAL,.021,6,false)
  t.box(.112,1.339,.091,.087,.122,.038,bronze,M.METAL)
  t.front(0,1.674,.088,.128,.048,0xd2cab1)
 }
}

// Shallow shoulders on the two enclosed porches. Give the arch a
// full return into the opening, including the little painted edge.
export function shoulders(f,radius,color,edge,l){
 const {x,w,h}=f.porch
 const steps=l===2?12:6,d=.145
 f.box(x,h,-d*.48,w+.093,.047,d+.04,edge,M.PLANK)
 for(const side of [-1,1]){
  const x0=x+side*w/2,q=f.sub(x0,0)
  q.box(0,h/2,-d/2,.041,h,d,edge,M.PLANK)
  for(let j=0;j<steps;j++){
   const a=j*pi/(2*steps),b=(j+1)*pi/(2*steps)
   const A=(Math.cos(a)-1)*radius*side,Y=h+radius*(Math.sin(a)-1)
   const B=(Math.cos(b)-1)*radius*side,Z=h+radius*(Math.sin(b)-1)
   q.b.tri(q.p(0,h,.001),q.p(A,Y,.001),q.p(B,Z,.001),color,M.CLAP,[-q.v,0,q.u])
   q.beam([A,Y,-.072],[B,Z,-.072],.048,.187,edge,M.PLANK)
  }
 }
}
