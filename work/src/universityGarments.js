// Hanging garments on the two sides of 470. Full pieces have a raised
// lapel and return sleeves. Racks share a lower-poly folded silhouette.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {vessel} from './ceramic.js'

const brass=0xc39a54,silver=0xb8b9b6,oak=0x995d34,white=0xf5ebdc
const fabric=M.FABRIC,matte=M.MATTE,metal=M.METAL,chrome=M.CHROME
const sides=[-1,1]
function hook(q,l,x,y,z,turn,c,width){
 const h=q.sub(x,z,turn,y)
 h.pole(0,0,-.123,.123,.004,c,chrome,.004,6)
 if(l)h.ring(.023,-.017,0,.023,.031,.005,c,chrome,9,-.364,pi*1.113)
 for(let s of sides){
  h.beam([0,-.096,0],[s*width,-.19,0],.023,.019,oak,M.MAPLE)
 }
}
function textile(q,c,h,w,k,full,dress){
 const n=full?33:10
 const cloth=full?[
  [.038,.062,.041],[.131,.194,.101],[.203,.207,.111],[.302,.176,.104],[.437,.146,.086],
  [.581,.172,.111],[h-.063,w*.959,.147],[h,w,.151]
 ]:[
  [.059,.066,.021],[.14,.184,.048],[.231,.215,.052],[.47,.16,.034],[h,w,.055]
 ]
 const p=(i,j)=>{
  const [y,a,b]=cloth[i],r=Math.min(1,(y-.011)/h),t=TAU*j/n,flute=(.18+r)*.083
  const X=a*(1+.442*flute*cos(t*8+k)),Z=b*(1+flute*(cos(t*9+k)+.45*sin(t*5+r+k)))
  return q.p(X*cos(t)+r*.018*sin(k),-y+.011*r*r*sin(5*t+k),Z*sin(t)+.005*r*cos(k))
 }
 const cf=cloth.length-1
 for(let j=0;j<n;j++){
  const u= TAU*(j+.5)/n
  for(let i=0;i<cf;i++){
   const light=(full?1:.978)+.083*cos(u*9+k)
   const color=tint(c,((i===0||i===cf-1&&dress)?.9:1)*light)
   q.b.quad(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j),color,fabric)
  }
  if(full)q.b.tri(p(cf,j),p(cf,j+1),q.p(0,-h+.048,.009),tint(c,.56),fabric)
 }
}
function details(q,c,h,col,l,dress,belt){
 const paper=dress?tint(c,1.166):white
 if(l){
  // Crossed bodice and faceted lapels, with a shallow inner collar.
  q.b.tri(q.p(-.082,-.077,.063),q.p(.001,-.338,.138),q.p(.082,-.072,.061),col,fabric)
  const r=q.sub(0,0,0,-.09)
  vessel(r,0,.014,-.014,.188,.074,.142,paper,fabric,
   [[1,0,.8],[.78,1],[.719,.976],[.611,.061,.51]],13)
  for(let s of sides){
   const a=q.p(s*.147,-.122,.077),b=q.p(s*.071,-.048,.049)
   const corner=q.p(s*.048,-.21,.147),e=q.p(-s*.041,-.341,.139)
   q.b.quad(a,b,corner,e,paper,fabric,[-q.v,.141,q.u])
   q.b.tri(a,e,q.p(s*.186,-.202,.131),tint(paper,.898),fabric,[-q.v,.21,q.u])
   q.beam([s*.071,-.053,.051],[-s*.044,-.354,.138],.009,.011,col,fabric)
  }
 }
 if(!dress){
  q.beam([.011,-.311,.107],[-.012,-h+.016,.151],.018,.019,tint(c,.819),fabric)
  if(l===2){
   for(let y=.382;y<h-.055;y+=.115)q.ball(.005,-y,.127+(y-.38)*.071,.011,col,M.GLAZE,.011,.006,7)
   for(let s of sides){
    q.front(s*.132,-.593,.107,.102,.068,tint(c,.804),fabric)
    q.front(s*.132,-.569,.112,.11,.024,tint(c,1.1),fabric)
   }
  }
 }
 if(!belt)return
 vessel(q,0,-.476,0,.353,.079,.221,tint(c,.862),fabric,[[.981,0],[1,.21],[.989,1]],21)
 q.ball(-.044,-.439,.138,.039,c,fabric,.046,.044,8)
 for(let s of sides){
  q.beam([-.044,-.427,.139],[-.052+s*.054,-.78-s*.048,.183],.038,.022,tint(c,1.12),fabric)
  q.ring(-.053+s*.059,-.414,.144,.057,.026,.014,c,fabric,13,0,TAU)
 }
}
export function garment(p,l,c,h,dress=false,belt=false,accent=white){
 textile(p,c,h,dress?.255:.196,.215,true,dress)
 details(p,c,h,accent,l,dress,belt)
 for(let s of sides){
  const a=[s*.173,-.147,-.012],b=[s*.243,-.354,-.004],d=[s*.218,-.62,.091]
  p.pipe(a,b,.083,c,fabric,.069,l?11:7)
  if(l)p.ball(s*.243,-.354,-.004,.07,c,fabric,.071,.073,8)
  p.pipe(b,d,.069,tint(c,.936),fabric,.055,l?10:6)
  p.pipe([s*.221,-.576,.078],d,.063,tint(c,.845),fabric,.062,l?10:6)
  if(l)p.ball(s*.176,-.161,-.012,.079,c,fabric,.086,.084,8)
 }
}
export function rowClothes(f,l,key,w,colors,packed=false){
 // The carrier faces the customer. Each garment turns almost edge-on.
 const r=rng(key),c=packed?silver:brass
 f.pipe([-w*.5,0,0],[w*.5,0,0],.016,c,chrome,.016,8)
 const N=Math.floor((w-.08)/(packed?.126:.139))
 const gap=key%7===0?3:key%3===1?7:19
 for(let i=0;i<N;i++){
  if(!packed&&i===gap)continue
  const x=(i+.5-N/2)*(w-.117)/N+r.b(-.014,.014)
  const d=r.b(-.031,.046),a=pi*.5+r.b(-.246,.315)
  const long=!packed&&r()>.615
  const H=long?r.b(1.013,1.299):r.b(.718,.987)
  const pigment=colors[Math.min(colors.length-1,Math.floor((.36+i)*colors.length/N))]
  const u=f.sub(x,d,a,-.049)
  const C=tint(pigment,r.b(.863,1.116))
  if(l===2)hook(f,1,x,-.012,d,a,c,.144)
  else f.box(x,-.085,d,.011,.169,.013,c,metal)
  if(l===1){
   u.box(0,-H*.561,0,.377,H*.866,.112,C,fabric)
   continue
  }
  textile(u,C,H,long?.225:.187,i*.653+x,false,long)
  if(l===2){
   const hem=packed?.631:r.b(.255,.684)
   for(let s of sides){
    const x=s*(.205+r.b(-.011,.021))
    u.pipe([s*.173,-.162,.009],[x,-hem,.037],.057,tint(C,.964),fabric,.039,6)
    u.pipe([x,-hem+.041,.035],[x,-hem,.039],.044,tint(C,1.176),fabric,.043,6)
    if(!packed&&i%5===1)for(let m=0;m<3;m++){
     u.pipe([x,-hem+.044+m*.026,.035],[x,-hem+.053+m*.026,.035],.045,white,fabric,.045,6)
    }
   }
   if(packed){
    // A hanging dry-cleaning bag has a thin blue seam and numbered tag.
    for(let z of [-.057,.054]){
     u.beam([-.18,-.134,z],[.18,-.134,z],.009,.009,white,matte)
     u.beam([-.209,-H-.077,z],[.205,-H-.077,z],.008,.008,silver,matte)
    }
    for(let s of sides){
     const w=.221*s
     u.front(w*.983,-H*.439,.016,.009,H*.721,0x97afbb,metal)
     const t=u.sub(w,.014,-s*pi/2)
     t.front(0,-.257,.011,.063,.101,i%4?white:0xf3b5a4)
     t.front(0,-.237,.013,.043,.012,i%2?0x922e2b:0x34435f)
    }
   }else if(i%3===1){
    u.box(-.222,-.378,.021,.018,.107,.062,white,matte)
    u.box(-.232,-.378,.023,.006,.022,.048,brass,metal)
   }
  }
 }
}
