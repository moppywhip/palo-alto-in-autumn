// The two smaller side entrances have very different garages, but
// both photographs show sectional doors with painted panel mouldings.
import {M,round,tint,rng} from './palette.js'
import {wood} from './porchFrame.js'

export function clearBed(data,x0,z0,x1,z1){
 const s=data.shrub
 if(!s)return
 let n=0
 for(let j=0;j<s.length;j+=3){
  const x=s[j]*.125,z=s[j+1]*.125
  if(x>x0&&x<x1&&z>z0&&z<z1)continue
  s[n++]=s[j];s[n++]=s[j+1];s[n++]=s[j+2]
 }
 s.length=n
}

export function sectionalDoor(f,w,h,l,c,trim,cols){
 const top=h+.144,y=top-h*.5
 const shadow=tint(c,.729),deep=tint(c,.492),edge=tint(trim,.873)
 wood(f,0,y,.019,w+.072,h+.043,.034,deep)
 wood(f,0,top+.081,.091,w+.383,.174,.156,trim)
 for(const s of [-1,1])wood(f,s*(w/2+.091),y,.067,.164,h,.121,trim)
 for(let j=0;j<4;j++){
  const v=y+(j-1.5)*h/4
  wood(f,0,v,.048,w-.028,h/4-.013,.049,tint(c,1-.009*j))
  if(!l)continue
  for(let i=0;i<cols;i++){
   const u=((i+.5)/cols-.5)*(w-.064),a=(w-.064)/cols-.084,b=h/4-.112
   f.front(u,v,.074,a,b,shadow,M.PLANK)
   f.front(u,v-.006,.079,a-.027,b-.029,tint(c,.973),M.PLANK)
   if(l!==2)continue
   for(const s of [-1,1]){
    wood(f,u,v+s*(b*.5-.033),.084,a-.067,.019,.019,s>0?edge:trim)
    wood(f,u+s*(a*.5-.032),v,.081,.019,b-.07,.022,tint(c,.961))
   }
  }
 }
 if(!l)return
 wood(f,0,top+.173,.155,w+.445,.042,.185,tint(trim,1.034))
 for(const s of [-1,1])wood(f,s*(w/2+.037),y,.131,.035,h,.048,edge)
 f.box(0,.157,.087,w,.032,.041,0x55524a,M.PLA)
 for(const t of [-1,1])f.box(.074*t,.957,.089,.022,.026,.061,0x5b5852,M.METAL)
 f.box(0,.957,.121,.167,.021,.027,0x4e4c43,M.METAL)
}

// Straight fences are built out from the soil. Give both sides grain
// and rails, including the faces seen walking back towards the street.
export function boards(f,w,h,l,c,spacing=.148,offset=.133){
 const n=round(w/spacing),r=rng(58154*w+h)
 if(!l){
  wood(f,0,offset+h/2,0,w,h,.055,c)
  return
 }
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5),top=h+r.b(-.022,.019)
  wood(f,x,offset+top*.5,0,w/n-.006,top,.043,tint(c,r.b(.882,1.131)))
  if(l===2)for(const y of [.202,h-.188])
   f.disk(x,offset+y,.023,.013,.013,0x464238,M.METAL,5)
 }
 for(const y of [.202,h-.188])wood(f,0,offset+y,-.053,w,.079,.07,tint(c,.811))
}
