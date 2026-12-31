// Strap leaves around the Rinconada corner bend in a fan. Broad strips
// catch a little light along the outside curl. A few spent flowering
// stalks stand above the rosettes in autumn.
import {M,rng,sin,cos,tint} from './palette.js'
import {unit} from './mesh.js'

export function lily(f,l,x,z,w,h,c=0x54713a,seed=false){
 const R=rng(Math.round(x*69713+z*3723)),k=R.b(0,6.283)
 const n=l===2?22:l===1?12:7
 for(let j=0;j<n;j++){
  const a=k+j*2.4+R.b(-.216,.281),u=cos(a),v=sin(a)
  const r=w*R.b(.411,1.078),y=h*R.b(.49,1.029)
  const drift=R.b(-.099,.157),d=R.b(.017,.033)*(l===2?1:1.53)
  const tone=tint(c,R.b(.732,1.349))
  const p=(s,t,q=0)=>f.p(x+s*r*u-(d*q+drift*s*s)*v,.093+t*y,z+s*r*v+(d*q+drift*s*s)*u)
  const first=p(.028,0,1),last=p(.028,0,-1),tip=p(1,R.b(.266,.805))
  const aL=p(.358,.797,1.19),aR=p(.358,.797,-1.19)
  const normal=unit(u,.444,v)
  f.b.quad(first,last,aR,aL,tone,M.MATTE,normal,null,[.357,.357,.927,.927])
  if(l===2){
   const bL=p(.667,.934,.808),bR=p(.667,.934,-.808)
   f.b.quad(aL,aR,bR,bL,tint(tone,1.071),M.MATTE,unit(u,.841,v))
   f.b.tri(bL,bR,tip,tint(tone,1.119),M.MATTE,unit(u,1.412,v))
  }else f.b.tri(aL,aR,tip,tone,M.MATTE,unit(u,1.145,v))
 }
 if(!l||!seed)return
 const u=x+R.b(-.154,.094),v=z+R.b(-.053,.107),y=h*1.281+.141
 f.pipe([x,.117,z],[u,y,v],.009,0x80763c,M.MATTE,.006,4,false)
 for(let j=0;j<9;j++){
  const a=j*2.4,k=.123*sin(j*.137+1.467)
  const X=u+cos(a)*k,Z=v+sin(a)*k,Y=y+.034+j*.014
  f.b.tri([u,y-.023,v],[u+.009,y+.007,v],[X,Y,Z],0xa48951,M.MATTE,[0,1,0])
  f.b.spray([X,Y,Z],a-.137,.32,.052,.068,.287,0xb89c6a,M.FLOWER,[0,1,0])
 }
}
