// Turned ceramic silhouettes. Use the same sections for the small
// pieces in the table displays and the larger vessels on either side
// of the fireplaces.
import {M,pi,TAU,sin,cos,rng,tint,min} from '../palette.js'
import {painting} from './paintings.js'
import {pic} from '../atlas.js'
import {rounded} from '../stanfordMall/retail.js'
import {leafPot} from '../stanfordMall/salon.js'
import {chair,bistro} from '../stanfordMall/table.js'
import {tray} from './dining.js'
import {cushion,throwPillow} from './upholstery.js'
import {sides} from './promenade.js'

const cream=0xf6f0e1,stone=0xbca48d,jet=0x49392a,wheat=0xd6b37b,oak=0x965434,coal=0x32271f
const gold=0xc2a36e,sage=0x6b7664
const glaze=[cream,0xdbcbaf,0x6a8c99,0x2e5970,sage,0xecd79d,0x834429]
const sections=[
 [[0,.52],[.05,.632],[.16,.799],[.35,1],[.58,.953],[.815,.706],[.919,.438],[1,.499]],
 [[0,.652],[.107,.682],[.614,.92],[.739,1],[.819,.926],[.93,.427],[1,.412]],
 [[0,.521],[.149,.823],[.671,.961],[.97,.992],[1,1]],
 [[0,.421],[.06,.473],[.42,.474],[.52,.853],[.811,1],[1,.936]]
]
export function ceramic(p,l,h,r,c,profile=0,material=M.GLAZE){
 const line=sections[profile],n=l===2&&h>.35?14:l?9:6
 if(!l){p.pole(0,0,0,h,.56*r,c,material,.759*r,n);return}
 for(let j=1;j<line.length;j++){
  const [y,a]=line[j-1],[Y,b]=line[j]
  p.pipe([0,h*y,0],[0,h*Y,0],r*a,c,material,r*b,n,false)
 }
 const tip=line.at(-1)[1]*r
 p.pole(0,0,h-.007,.012,tip,c,material,tip*1.026,n)
 p.pole(0,0,h+.004,.004,tip*.849,tint(c,.33),M.MATTE,tip*.88,n)
}
export function bouquet(p,l,h,k=0){
 const white=k===1,R=rng(161.16+h*674)
 ceramic(p,l,h*.473,.218*h,white?cream:stone,0)
 if(!l)return
 const count=l===2?13:6
 for(let j=0;j<count;j++){
  const u=p.sub(0,0,j*2.395)
  const dx=R.b(.097,.375)*h,y=h*R.b(.837,1.28)
  u.pipe([0,h*.41,0],[dx,y,.024],.0042*h,sage,M.MATTE,.003*h,4,false)
  for(let s of sides){
   const a=[dx*.626,y*.756,0],b=[dx*.694+.142*h,y*.774,s*.082*h],d=[dx+.131*h,y*.886,s*.182*h]
   const c=R.pick([0x4a663d,0xa89f58,0x738547])
   u.b.tri(u.p(...a),u.p(...b),u.p(...d),c,M.FABRIC)
   u.b.tri(u.p(...d),u.p(...b),u.p(...a),tint(c,1.13),M.FABRIC)
  }
  if(!k||k===1){
   const c=R.pick(white?[cream,0xfff4e9,0xf5e0c6]:[0xce8153,0xa75533,0xdfb351])
   u.ball(dx,y,.023,h*.057,c,M.FABRIC,h*.074,h*.072,6)
   if(l===2)for(let s of sides)u.ball(dx+s*h*.056,y+h*.014,h*.031,.052*h,tint(c,.947),M.FABRIC,h*.043,h*.045,5)
  }
 }
}
export function settee(p,l,w,d,[c,wood=oak,accent=stone,woven=false]){
 const n=w>1.89?3:w>1.31?2:1,arm=.16,t=(w-arm*2)/n
 const frame=woven?wood:c
 for(let i of sides)for(let s of sides)p.pole(i*(w/2-.118),s*(d/2-.132),.013,.176,.038,wood,M.MAPLE,.052,8)
 rounded(p,.163,.152,w,d,.086,frame,woven?M.MAPLE:M.FABRIC,7)
 for(let s of sides){
  const u=p.sub((w-arm)*.5*s,0)
  rounded(u,.296,.378,arm,d-.011,.059,frame,woven?M.MAPLE:M.FABRIC,6)
  u.pipe([0,.626,d*.5-.079],[0,.663,-d*.5+.08],.091,frame,woven?M.MAPLE:M.FABRIC,.091,10)
  if(l&&woven)for(let i=0;i<12;i++)
   u.pipe([0,.249+.031*i,d*.494],[0,.25+.033*i,-d*.49],.0148,i%2?wheat:oak,M.MAPLE,.016,5,false)
 }
 rounded(p.sub(0,.103-d/2),.278,.604,w-.038,.201,.084,frame,woven?M.MAPLE:M.FABRIC,7)
 for(let i=0;i<n;i++){
  const f=p.sub(t*(i-(n-1)/2),0)
  cushion(f.sub(0,.067,0,.398),l,t*.996,.198,d-.147,c,.022,.071,tint(c,.77))
  cushion(f.sub(0,.248-d*.5,0,.713),l,t*1.03,.214,.565,c,1.362,.061,tint(c,1.052))
 }
 if(!l)return
 for(let s of sides)if(n>1||s===-1)throwPillow(p.sub(s*(w*.5-.388),-.099,-s*.404,.719),l,.448,accent,1.17)
 if(woven&&l===2)for(let j=0;j<5;j++)
  p.box(0,.176+.028*j,d*.5,.985*w,.011,.012,tint(wheat,.843),M.MAPLE)
}
function medallions(k){
 return pic('home.wool.'+k,324,462,(g,w,h)=>{
  const [base,edge,petal,accent,ink]=[
   ['#a36645','#e4bd8d','#703128','#f5deb4','#394e51'],
   ['#bda485','#ead4b1','#957452','#eddfc9','#766c5d'],
   ['#587486','#d5c4a7','#9d703e','#f5e4c1','#383c40']
  ][k]
  const box=(n,c)=>{g.fillStyle=c;g.fillRect(n,n,w-2*n,h-2*n)}
  const disk=(x,y,r,c,d=r)=>{g.beginPath();g.ellipse(x,y,r,d,0,0,TAU);g.fillStyle=c;g.fill()}
  const flower=(x,y,r,a)=>{
   for(let i=0;i<8;i++){
    const t=pi*i*.25
    disk(x+cos(t)*r*.722,y+sin(t)*r*.722,r*.236,i%2?petal:a,r*.277)
   }
   disk(x,y,r*.48,a);disk(x,y,r*.262,ink)
  }
  box(0,edge);box(4,ink);box(9,base);box(11,edge);box(31,petal);box(34,edge);box(39,base)
  for(let j=21;j<h-19;j+=21)for(let x of [21,w-21])flower(x,j,8.8,ink)
  for(let i=41;i<w-36;i+=22)for(let y of [21,h-21])flower(i,y,8.8,ink)
  for(let i=-3;i<=3;i++)for(let j=-5;j<=5;j++){
   const x=w/2+i*34,y=h/2+j*34
   if(Math.abs(i)+Math.abs(j)>2)flower(x,y,(i+j)%2?12.9:7.1,accent)
  }
  flower(w/2,h/2,73,accent);flower(w/2,h/2,26,edge)
  const rand=rng(721)
  for(let i=0;i<2111;i++){
   g.fillStyle=i%3?'rgba(255,247,231,.105)':'rgba(51,27,16,.09)'
   g.fillRect(rand.b(-5,w),rand.b(0,h),rand.b(2,22),1)
  }
 })
}
export function carpet(q,l,w,d,k){
 q.flat(0,.006,0,w+.064,d+.046,0xb3a08b,M.FABRIC)
 if(!l)return
 q.flat(0,.009,0,w,d,cream,M.POSTER,medallions(k))
 if(l===2)for(let s of sides)for(let i=1;i<=w/.052;i++)
  q.flat(i*.052-w*.5,.0067,s*(d*.5+.042),.029,.115,0xe3d5b5,M.FABRIC)
}
export function footstool(q,l,w,d,c=0x955741){
 rounded(q,.042,.343,w-.075,d-.075,.093,c,M.MAPLE)
 for(let j=0;j<7&&l;j++)
  q.box(0,.09+j*.038,d*.5-.024,w-.162,.011,.018,wheat,M.MAPLE)
 cushion(q.sub(0,0,0,.424),l,w,.155,d,cream,0,.074,stone)
}
export function glassware(q,l,w,d,k){
 const c=k===2?0x845432:k?jet:wheat
 const h=.813
 for(let s of sides)for(let t of sides)q.box((w*.5-.11)*s,h*.5,(d*.5-.11)*t,.096,h,.077,c,M.MAPLE)
 q.box(0,h-.06,0,w,.117,d,c,M.MAPLE)
 q.box(.04,h+.036,.034,w*.847,.073,d*.666,tint(c,.627),M.MAPLE)
 q.box(.043,h+.079,.041,w*.653,.069,d*.384,c,M.MAPLE)
 const R=rng(21+k*62),blue=[0x7995af,0x687799,0x686584,0x477291,0x7c94ad]
 for(let i=0;i<Math.floor(w/.158);i++)for(let j of [-1,0,1]){
  if((i+4*j+2)%5===0)continue
  const x=i*.154-w*.5+.139,z=j*.366*d
  const y=j?h+.002:h+.114,f=q.sub(x,z,0,y)
  if(k!==1&&i%5===1){
   tray(f,l,cream,.074);continue
  }
  const t=R.b(.105,.165),C=k===1?R.pick(blue):R.pick(glaze)
  if(k===1){
   f.pole(0,0,0,.009,.041,C,M.GLAZE,.043,8)
   f.pole(0,0,.008,t*.618,.0061,C,M.CHROME,.006,6)
   f.pole(0,0,t*.541,t*.686,.029,C,M.GLAZE,.056,9)
   if(l===2)f.pole(0,0,t*1.227,.006,.05,tint(C,.646),M.GLAZE,.046,9)
  }else ceramic(f,l,t,.059,C,i%3)
 }
}
export function hutch(p,l,w,d,[c,k=0,h=2.389,back=0xe6d9c2]){
 const n=Math.max(1,Math.round(w/1.413)),t=w/n
 p.box(0,.382,0,w,.763,d,c,M.MAPLE)
 p.box(0,(h+.73)*.5,.066-d*.5,w,h-.73,.122,back,M.MAPLE)
 p.box(0,h,0,w+.019,.095,d+.037,c,M.MAPLE)
 for(let i=0;i<=n;i++)p.box((i-n*.5)*t,(h+.735)*.5,0,.069,h-.738,d-.036,c,M.MAPLE)
 for(let j=0;j<4;j++)p.box(0,.767+j*(h-.769)/4,0,w,.044,d,c,M.MAPLE)
 if(!l)return
 const R=rng(p.x*63)
 for(let i=0;i<n;i++){
  const f=p.sub((i+.5-n/2)*t,0)
  for(let s of sides){
   f.box(s*.249*t,.385,d*.5,t*.461,.617,.052,c,M.MAPLE,31)
   f.box(s*.249*t,.385,d*.5+.036,t*.386,.532,.03,tint(c,.911),M.MAPLE,31)
   f.pole(s*.087,.5*d+.069,.445,.115,.017,gold,M.CHROME,.017,7)
  }
  for(let j=0;j<4;j++){
   const y=.79+j*(h-.769)/4
   if(j===3)f.box(0,h-.066,d*.266,t-.259,.036,.057,0xf4da95,M.GLOW)
   for(let r=-1;r<=1;r++){
    const q=f.sub(r*(t-.263)*.333,R.b(.008,.057),0,y)
    if(k===2||k===3&&r===0){
     for(let m=0;m<4;m++){
      q.box(0,.038+.067*m,0,t*.244,.064,d*.627,k===2?R.pick(glaze):cream,M.FABRIC)
      if(l===2)q.box(0,.044+.067*m,d*.314,t*.221,.01,.013,tint(c,.768),M.FABRIC)
     }
    }else if((r+j)%3===0){
     if(j===3)leafPot(q,l,.269,c,true)
     else for(let m=0;m<4;m++)tray(q.sub(0,0,0,m*.025),l,cream,min(.129,t*.112))
    }else{
     const pitch=R.b(.101,.292)
     ceramic(q,min(l,1),pitch,min(t*.094,pitch*.431),k===1?glaze[(i+j+3)%6]:R.pick(glaze),j%3)
    }
   }
  }
 }
}
export function spread(q,l,w,d,[c,cloth,finish,frame=jet]){
 const n=Math.max(2,Math.floor((w-.24)/.728)),depth=d-1.156
 q.box(0,.729,0,w-.138,.118,depth,c,M.MAPLE)
 q.box(0,.523,0,w-.527,.117,.074,c,M.MAPLE)
 for(let s of sides){
  q.box((w*.5-.348)*s,.326,0,.169,.65,depth*.715,c,M.MAPLE)
  q.box((w*.5-.348)*s,.086,0,.323,.141,depth*.828,c,M.MAPLE)
  for(let i=0;i<n;i++){
   const x=(i+.5-n/2)*(w-.153)/n
   chair(q.sub(x,s*(d*.5-.28),s<0?0:pi),l,bistro,finish)
   const p=q.sub(x,s*(depth*.5-.176),s<0?pi:0,.79)
   p.flat(0,.003,0,.468,.336,cloth,M.FABRIC)
   tray(p,l,cream,.134)
   if(!l)continue
   tray(p.sub(.006,-.008,0,.026),l,0xa39373,.092)
   for(let k of sides)p.pipe([.171*k,.013,-.078],[.171*k,.012,.087],.007,gold,M.CHROME,.009,6)
   p.pole(.219,-.132,.001,.126,.033,oliveGlass,M.GLAZE,.043,8)
  }
 }
 q.flat(0,.799,0,w-.12,.163,cloth,M.FABRIC)
 for(let s of sides)for(let j of [1,2]){
  q.pole(s*j*.286,0,.799,.219,.027,frame,M.CHROME,.041,7)
  q.pole(s*j*.286,0,1.017,.126,.024,cream,M.MATTE,.023,7)
 }
 bouquet(q.sub(0,0,0,.801),l,.486,1)
}
const oliveGlass=0x8c9e88
export function brassLight(q,l,x,y,z,r,b,shade=cream){
 const f=q.sub(x,z,0,b)
 f.pole(0,0,r*.644,y-b-r*.594,.012,gold,M.CHROME,.015)
 f.pole(0,0,-r*.153,r*.825,r,shade,M.FABRIC,r*.716,l?22:9)
 f.pole(0,0,-r*.155,.025,r*.939,0xffe4aa,M.GLOW,r*.928,l?19:9)
 for(let t of [-.153,.642])f.pole(0,0,r*t,.023,r*(t>0?.735:1.005),gold,M.CHROME)
 if(l)for(let i=0;i<7;i++){
  const p=f.sub(0,0,i*TAU/7)
  p.pipe([0,0,0],[r,0,0],.006,stone,M.METAL,.005,5)
 }
}

// Original small landscape prints for the sample rooms.
function print(k){
 return pic('home.paper.'+k,224,288,(g,w,h)=>{
  const R=rng(k*649.55+3)
  const colors=[
   ['#ebdec4','#bb9a6d','#84968e','#556153','#474a41','#303825'],
   ['#d8d8c9','#889c9f','#c9af81','#749397','#5b6b66','#394444'],
   ['#efdec8','#ce794f','#b8925d','#817955','#525335','#343b32']
  ][k%3]
  g.fillStyle=colors[0];g.fillRect(0,0,w,h)
  g.fillStyle='#fff0cf'
  g.beginPath();g.arc(161,79,29,0,TAU);g.fill()
  for(let i=1;i<6;i++){
   g.beginPath()
   for(let j=-1;j<42;j++){
    const x=j*5.7
    const y=73+i*34+17*sin(x*.025+i)+16*cos(x*.016+k*7+i*1.14)
    g.lineTo(x,y+R.b(-2,2))
   }
   g.lineTo(w,h);g.lineTo(0,h);g.fillStyle=colors[i];g.fill()
  }
  for(let u=0;u<49;u++){
   const x=R.b(-8,225),y=R.b(235,287),d=R.b(39,u<4?208:65)
   g.fillStyle=colors[R.pick([3,4,5])]
   g.fillRect(x,y-d*.881,1.5,d)
   for(let j=0;j<21;j++){
    const a=j/21,r=d*(.117-.112*a)
    g.beginPath();g.ellipse(x+R.b(-.55,.55)*r,y-(.27+a*.72)*d,r*.679,r*.733,0,0,TAU);g.fill()
   }
  }
  for(let i=0;i<657;i++){
   g.fillStyle=i%3?'rgba(255,244,226,.09)':'rgba(42,31,11,.075)'
   g.fillRect(R.b(-5,w),R.b(0,h),R.b(3,21),R.b(.4,2.3))
  }
 })
}
export function galleryFrame(q,x,y,z,w,h,l,k,c=coal){
 q.box(x,y,z,w,h,.049,c,M.MAPLE)
 q.box(x,y,z+.024,w-.052,h-.052,.018,cream,M.MATTE)
 if(l)q.front(x,y,z+.037,w*.776,h*.758,cream,M.POSTER,k<3?print(k):painting((k-3)%11))
}
export function drapery(q,l,h,c){
 for(let side of sides){
  const n=l===2?22:l?12:6
  const point=(i,u)=>{
   const a=i/n
   return [side*(.362*a+.302-.091*sin(u*pi)),.068+h*u,.085*cos(a*10*pi+.282*sin(2*u))*(1.15-.314*u)]
  }
  for(let j=0;j<n;j++)for(let i=0;i<6;i++){
   const u=i/6,v=(i+1)/6
   const ps=[point(j,u),point(j+1,u),point(j+1,v),point(j,v)].map(t=>q.p(...t))
   q.b.quad(...ps,c,M.FABRIC)
   q.b.quad(...ps.reverse(),c,M.FABRIC)
  }
  if(l)q.pipe([side*.459,h*.427,-.051],[side*.459,h*.427,.102],.041,gold,M.CHROME,.035,8)
 }
 q.pipe([-.735,h+.072,0],[.735,h+.072,0],.017,jet,M.METAL,.019,8)
}
