// Everett frontage of 535, from the low succulent beds up to the
// slatted podium wall and down to the signed vehicle grille.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
import {pair} from './eastHomeParts.js'
import {deck,street,walk,stair,drive,incline,gateZ,slope} from './eastEverett535Plan.js'

const m=M.METAL,h=pi*.5,pale=0xe4decb,black=0x34312f,iron=0x4d4946
const paint=0x958b82,soil=0x5c4636,sand=0xcabcab,white=0xf8f3e7
const cedar=0xb47d52,trim=0xaca093,shadow=0x463b38
const ext=(f,x,X,z,Z,b,t,c,mat=M.STUCCO,mask=31)=>f.box((x+X)*.5,(b+t)*.5,(z+Z)*.5,X-x,t-b,Z-z,c,mat,mask)

export function slats(p,l,w,height,seed,c=cedar){
 const n=Math.round(height/.121),dy=height/n,R=rng(seed)
 p.box(0,height*.5,0,w,height-.01,.059,l?shadow:c,M.PLANK,31)
 if(!l)return
 for(let j=0;j<n;j++){
  p.box(0,(j+.5)*dy,.047,w+.009,dy-.009,.054,tint(c,R.b(.887,1.123)),M.MATTE,31)
  if(l===2)for(let i=0;i<4;i++)p.front(R.b(-.314,.314)*w,(j+.156+i*.207+R.b(-.054,.054))*dy,.075,Math.min(1.119,R.b(.128,.313)*w),R.b(.001,.005),tint(c,R.b(.814,.949)),M.MATTE)
 }
 for(let s of pair)p.box(s*(w*.5-.082),height*.5,-.053,.084,height+.048,.089,iron,m,31)
}
// Pierced concrete units. Each course of these long diamonds has a
// narrow web above and below, with solid end webs at each joint.
export function breeze(p,l,w,height,n,k,c=0xaaa49b){
 if(!l){
  p.box(0,height*.5,0,w,height,.129,0x877e72,M.STONE,15)
  return
 }
 const a=w/n,b=height/k,point=(x,y,z=.023)=>p.p(x,y,z)
 for(let j=0;j<=k;j++){
  p.box(0,j*b,0,w,.035,.138,c,M.STONE,63)
  if(j===k)continue
  for(let i=0;i<n;i++){
   const x=(i+.5)*a-w*.5,y=(j+.5)*b
   p.box(x,y,0,.041,b-.024,.133,c,M.STONE,15)
   for(let s of pair){
    const u=x+a*s*.5
    for(let side of pair){
     const v=y+side*b*.316,t=v+side*.031
     // Narrow wedge, with light catching the inner return.
     p.b.quad(point(x,y),point(u,v),point(u,t),point(x,y+side*.031),c,M.STONE,[-p.v,0,p.u])
     if(l===2)p.b.quad(point(x,y+.009),point(u,v+.009),point(u,v+.009,-.073),point(x,y+.009,-.073),0x82796e,M.STONE)
    }
   }
  }
 }
}
function agave(p,l,r,seed,c){
 const R=rng(seed),n=l===2?29:11
 for(let j=0;j<n;j++){
  const q=p.sub(0,0,j*2.407),k=(j+.5)/n
  const w=r*R.b(.056,.127),L=r*R.b(.824,1.093)*(1.13-k*.887)
  const H=r*(.164+k*1.203),t=tint(c,R.b(.812,1.208))
  const o=q.p(0,0,0),a=q.p(-w,H*.648,L*.386),b=q.p(w,H*.648,L*.386),v=q.p(0,H*.697,L*.333),tip=q.p(0,H,L)
  q.b.tri(o,a,v,t,M.MATTE)
  q.b.tri(o,v,b,tint(t,.882),M.MATTE)
  q.b.tri(a,tip,v,t,M.MATTE)
  q.b.tri(v,tip,b,tint(t,.817),M.MATTE)
 }
}
function planted(f,l,x,X,z,Z,y,kind,seed){
 const w=X-x,d=Z-z,R=rng(seed)
 f.flat((x+X)*.5,y,(z+Z)*.5,w,d,soil,M.SOIL)
 if(!l)return
 const n=Math.ceil(w*(kind===1?3.31:1.89))
 for(let j=0;j<n;j++){
  const u=x+w*(j+.5)/n,v=(z+Z)*.5+R.b(-.268,.268)*d
  const k=R.b(.291,.476),c=R.pick(kind===1?[0x7d9583,0x849e93,0x567970]:kind===2?[0x864a35,0xaa6332,0x8c7b35]:[0x596633,0x698339,0x4a6334,0x59704e])
  if(kind===1&&j%3===1)agave(f.sub(u,v,.231,y),l,k*.865,j+seed,0x71918a)
  else bush(f,u,y-.021,v,k,kind===1?k*.53:kind===2?k*.824:k*1.347,c,R,l,kind===2&&j%4===1?0xe89255:0)
  if(kind===2&&j%3===0)agave(f.sub(u,(z+Z)*.5,.437,y),l,R.b(.425,.695),76*j+seed,0x75413b)
  if(kind===3&&l===2)tuft(f,u+.043,y,v+.116,.633,R.b(.491,.983),R.pick([0x5e7b41,0x799245]),R)
 }
}
function wall(f,l,x,X,z,Z,y,k,seed){
 ext(f,x,X,z,Z,.063,y,paint)
 ext(f,x-.014,X+.014,z-.012,Z+.012,y-.022,y+.027,trim,M.LIMESTONE)
 if(k)planted(f,l,x+.112,X-.112,z+.085,Z-.097,y+.03,k,seed)
}
// Individually formed letters and two lines of bevelled blue and white
// lozenges on the low monument beside the stairs.
function emblem(p,l){
 const w=1.149
 p.box(0,.596,0,w,1.19,.056,trim,m,31)
 if(!l)return
 for(let s of pair)for(let t of pair)p.disk(s*.531,.593+t*.55,.032,.008,.008,black,m,8)
 for(let row of [0,1])for(let j=0;j<6;j++){
  const x=(j-2.5)*.132,y=.735-row*.157,d=j%2?-1:1
  const pt=(u,v)=>p.p(x+u,y+v,.061+d*u*.24)
  p.b.quad(pt(-.065,-.053-d*.018),pt(.065,-.053+d*.018),pt(.065,.053+d*.018),pt(-.065,.053-d*.018),j%2?0x435e77:0xf5f5ef,m,[0,0,1])
 }
 sign(p,0,.966,.051,.717,.191,'mia',white,'Sans',376,.72)
 sign(p,0,.396,.052,.753,.097,'P A L O   A L T O',white,'Sans',602,.981)
 sign(p,0,.262,.052,.883,.068,'LUXURY APARTMENTS',white,'Sans',479,1.249)
 sign(p,0,.132,.052,.624,.063,'miapaloalto.com',white,'Sans',461,.959)
}
function steps(f,l){
 const {x,w,start,end,gate,count}=stair
 const a=x-w*.5,b=x+w*.5,d=(start-end)/count,r=(deck-street)/count
 ext(f,568.967,b,start,walk,.104,street,pale,M.CONCRETE)
 ext(f,571.667,a,-294.482,start-.002,.107,street,pale,M.CONCRETE)
 ext(f,b+.001,576.281,-292.479,walk,.107,street,pale,M.CONCRETE)
 for(let j=0;j<count;j++){
  const z=start-j*d,y=street+r*(j+1)
  ext(f,a,b,z-d-.003,z,y-.161,y,pale,M.CONCRETE)
  if(l)f.box(x,y-.012,z+.003,w-.016,.024,.026,0xc0bcaf,M.METAL,29)
 }
 ext(f,a,b,gate-.001,end,.108,deck,sand,M.AGGREGATE)
 for(let s of pair){
  const X=x+s*(w*.5-.127)
  const a=[X,street+.891,start-.042],b=[X,deck+.885,end-.043]
  f.pipe(a,b,.025,black,m,.025,8)
  f.pipe(b,[X,b[1],end-.693],.025,black,m,.025,8)
  for(let j of [0,4,8,10]){
   const y=street+r*j
   f.pole(X,start-j*d-.043,y-.033,.923,.025,black,m,.025,8)
   if(l)f.pole(X,start-j*d-.04,y+.139,.029,.057,iron,m)
  }
  f.pole(X,end-.693,deck-.021,.912,.025,black,m)
 }
 // A pair of patterned metal leaves in line with the timber screen.
 const q=f.sub(x,gate,0,deck)
 q.box(0,.927,-.014,w+.087,1.837,.046,0x655a51,m)
 for(let s of pair){
  const p=q.sub(s*w*.25,.064)
  breeze(p,l,w*.5-.077,1.837,3,9,0xcac1b4)
  p.box(-s*(w*.25-.024),.915,.098,.039,1.821,.061,iron,m,15)
 }
 q.box(-.119,1.021,.141,.07,.347,.081,black,m)
 q.box(.18,1.034,.143,.108,.181,.076,iron,m)
 if(l){
  q.box(.18,1.058,.186,.076,.074,.023,0x4c564f,m)
  q.disk(.18,.982,.188,.013,.013,0x83bf5c,M.GLOW,7)
 }
 wall(f,l,571.68,a-.006,-297.914,-294.432,1.357,1,82)
 wall(f,l,568.832,571.71,-299.193,-296.253,.775,1,72)
 wall(f,l,568.908,a+.013,gate-.323,-298.341,1.667,3,52)
 wall(f,l,b+.003,576.255,-296.522,-292.443,.708,1,65)
 wall(f,l,b+.024,576.304,gate-.219,-296.507,1.683,3,53)
 if(l)for(let j=0;j<9;j++){
  const p=f.sub(b+.34+(j%2)*.338,-292.783-.427*j,0,.745)
  agave(p,l,.318,j*529,0x7b8e77)
 }
 slats(f.sub(570.984,gate-.044,0,1.689),l,4.307,1.563,238)
 slats(f.sub(575.757,gate-.047,0,1.712),l,1.129,1.551,778)
 emblem(f.sub(572.421,-294.392,0,.154),l)
 f.pole(572.421,-295.009,1.371,.472,.06,iron,m,.06,10)
 f.pole(572.421,-295.009,1.829,.031,.072,0xffecc1,M.GLOW)
}

function ramp(f,l,r,c,n){
 const {x,w,start,end,gate}=r,a=x-w*.5,b=x+w*.5
 const low=slope(end,r)
 f.flat(x,street,(start+walk)/2,w,walk-start+.06,c,M.AGGREGATE)
 f.flat(x,low,(end+gate)/2,w,end-gate+.009,c,M.AGGREGATE)
 f.b.quad([a,low,end],[a,street,start],[b,street,start],[b,low,end],c,M.AGGREGATE,[0,.988,(low-street)/(start-end)])
 if(!l)return
 const y0=slope(start,r),Y=slope(end,r)
 for(let j=1;j<n;j++){
  const z=start+j*(end-start)/n
  f.flat(x,slope(z,r)+.004,z,w-.071,n>14?.021:.017,tint(c,n>14?.784:.707),M.AGGREGATE)
 }
 for(let j=1;j<4;j++){
  const u=a+w*j/4
  f.b.quad([u,Y+.003,end],[u,y0+.003,start],[u+.014,y0+.003,start],[u+.014,Y+.003,end],tint(c,.682),M.AGGREGATE)
 }
}
function garage(f,l){
 const {x,w,start,end,gate,y}=drive,a=x-w*.5,b=x+w*.5
 ramp(f,l,drive,0xb7ab9b,47)
 ext(f,a-.145,b+.167,gate-.238,gateZ,1.151,deck,shadow,M.CONCRETE,63)
 for(let s of pair){
  const u=x+s*(w*.5+.074)
  ext(f,u-.119,u+.119,gate-.25,-297.177,y-.076,1.897,paint)
  ext(f,u-.116,u+.116,-297.182,-294.41,y-.051,1.009,paint)
  ext(f,u-.11,u+.11,-294.418,-292.52,y-.044,.519,paint)
 }
 const p=f.sub(x,gate,0,y)
 p.box(0,1.13,-.923,w+.136,2.371,.09,0x262625,m,15)
 p.box(0,.009,-.44,w+.046,.017,.894,0x50453e,M.CONCRETE)
 for(let u of [-3.016,-2.386,.513,2.988]){
  p.box(u,1.122,-.552,.151,2.364,.596,0x827969,M.CONCRETE,15)
 }
 for(let v of [.079,1.076,2.185])p.box(0,v,.04,w+.017,.063,.048,iron,m)
 if(l){
  for(let j=0;j<53;j++){
   p.box(w*((j+.5)/53-.5),1.141,.047,.018,2.218,.025,iron,m,15)
  }
  for(let j=1;j<7;j++){
   p.box(w*(j/7-.5),1.131,.051,.049,2.211,.051,iron,m,15)
   p.front(w*(j/7-.5),1.085,.079,.095,.054,0xad4531,m)
  }
  p.box(-2.423,1.062,.074,.087,.323,.075,black,m)
  p.front(-.11,2.093,.072,.271,.142,0xe6b04c,m)
  p.box(0,2.223,.751,.821,.07,.332,0xffe4ac,M.GLOW)
  p.flat(0,.007,1.122,w-.193,.152,black,m)
  if(l===2)for(let j=0;j<74;j++)p.flat(w*((j+.5)/74-.5)*.963,.011,1.122,.026,.145,0x746964,m)
  const q=f.sub(b-.059,-298.54,h,.153)
  q.box(0,.334,0,1.595,.694,.041,0x796659,m)
  for(let s of pair){
   q.box(.391*s,.335,.023,.76,.653,.028,paint,m)
   q.box(.063*s,.318,.062,.029,.107,.057,iron,m,29)
  }
 }
 const q=f.sub(x,gateZ,0,1.127)
 slats(q,l,w+.146,.834,832,0xc48a5a)
 q.box(0,1.006,-.472,w-.318,.388,.832,iron,m,31)
 planted(f,l,a+.246,b-.246,gateZ-.741,gateZ-.147,2.331,2,334)
 if(l){
  sign(q,-2.147,.334,.097,1.076,.274,'mia',white,'Sans',367,.857)
  sign(q,2.021,.329,.101,1.139,.166,'535 Everett',white,'Sans',456,.921)
 }
}
function planting(f,l){
 // Distinct high and low series of walls, kept clear of the two ramps.
 wall(f,l,582.58,589.243,-299.044,-297.061,1.962,3,990)
 wall(f,l,582.55,589.251,-297.084,-295.207,.818,1,272)
 wall(f,l,582.499,584.762,-295.333,-293.746,.423,1,163)
 wall(f,l,597.74,610.086,-299.717,-294.632,.786,3,175)
 if(l){
  const R=rng(346)
  for(let j=0;j<16;j++){
   const t=j/15
   tuft(f,598.057+t*11.762,.81,-295.131,.615,R.b(.286,.691),R.pick([0x3e6c4b,0x819b67,0x7f8c61]),R)
   bush(f,598.017+t*11.743,.794,-298.85,R.b(.491,.693),R.b(.393,1.246),R.pick([0x516634,0x67793a,0x36573c]),R,l,j%4===2?0xffe69e:0)
  }
 }
 wall(f,l,604.127,610.68,-302.205,-299.752,1.429,3,176)
 ext(f,582.445,589.341,-302.961,-299.032,.067,deck+.005,trim)
 ext(f,597.664,604.111,-302.763,-299.615,.071,deck+.013,trim)
 if(!l)return
 const R=rng(1526)
 for(let [x,X,z,Z] of [[567.144,568.991,-299.123,-291.677],[568.997,571.687,-296.204,-294.025],[582.6,589.212,-295.141,-291.619],[597.873,610.597,-294.59,-291.747]]){
  f.flat((x+X)*.5,.124,(z+Z)*.5,X-x,Z-z,soil,M.SOIL)
  for(let j=0;j<(X-x)*1.846;j++){
   const u=R.b(x+.247,X-.281),v=R.b(z+.139,Z-.228)
   if(j%4===0)agave(f.sub(u,v,.323,.13),l,R.b(.231,.471),j*41,0x61827a)
   else tuft(f,u,.117,v,R.b(.539,.852),R.b(.187,.651),R.pick([0x666c3c,0x597349,0x8f8635]),R)
  }
 }
 // White-flowering shrubs between the first magnolia and the cut.
 f.flat(571.414,.12,-288.745,8.329,1.172,0xad8965,M.SOIL)
 for(let j=0;j<9;j++)bush(f,567.727+j*.886,.125,-288.755+R.b(-.064,.112),.435,R.b(.274,.461),R.pick([0x426034,0x486737,0x60784b]),R,l,0xfff8ec)
 for(let u of [582.826,583.146]){
  f.pole(u,-297.367,1.744,.704,.05,0x92938c,m)
  f.pipe([u,2.391,-297.376],[u,2.39,-296.914],.053,0x9ca29a,m)
  f.pipe([u,2.392,-296.992],[u,2.392,-296.856],.093,0x9fa9a2,m)
 }
}
export function street535(f,l){
 steps(f,l)
 garage(f,l)
 planting(f,l)
 ramp(f,l,incline,0xc2b7a6,6)
}
