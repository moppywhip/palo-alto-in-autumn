// Two 2011 townhouses, sharing a long ridge between the two short
// south gables. Each has one garage accessed from Homer.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sconce,downspout} from './woodwork.js'
import {profile,skirt} from './carpentry.js'
import {slats} from './eastHomeContemporary.js'
import {slider,boxDoor,touchpad} from './eastHomeModern.js'
import {skin,pair,pave,border,landing} from './eastHomeParts.js'
import {sign} from './atlas.js'
import {bush,tuft,pots,gardenTree} from './garden.js'

const h=pi*.5,white=0xf1eee3,linen=0xe0d6c8,limestone=0xcabb9f,redwood=0x895536
const edge=0x595447,dark=0x383831,glass=0x849796,deck=0x865336,iron=0x484642
const roof=0x766c60,stone=0xb3a596
function glazing(f,l,x,y,w,b,n,drop=.267){
 slider(f,l,x,y,.052,w,b,n,iron,drop,glass)
 f.box(x,y-.515*b-.042,.081,w+.148,.051,.17,limestone,M.LIMESTONE,31)
 f.box(x,y+.5*b+.033,.058,w+.162,.068,.118,iron,M.METAL,31)
 if(l===2)f.box(x,y+b*.241,.139,w,.041,.043,dark,M.METAL,31)
}
function stoneTiles(f,l,w,y){
 f.box(0,y/2+.112,.054,w,y,.112,limestone,M.LIMESTONE)
 if(l<2)return
 let n=Math.round(w/.622),m=Math.round(y/.276)
 const R=rng(w*100)
 for(let j=0;j<m;j++){
  const h=y/m
  for(let i=0;i<n;i++){
   let d=w/n
   f.box((i+.5)*d-w/2,.114+(j+.5)*h,.109,d-.008,h-.008,R.b(.016,.052),tint(limestone,R.b(.895,1.133)),M.LIMESTONE,31)
  }
 }
}
function garage(f,l,s){
 // Clipped corners at the drive leave the flanking windows recessed.
 const p=f.sub(1.661*s,0)
 p.box(0,1.386,.036,3.106,2.526,.126,edge,M.METAL,31)
 p.box(0,1.347,.093,2.869,2.356,.101,0x9c805f,M.MAPLE,31)
 if(l){
  for(let i=0;i<13;i++){
   const y=.228+i*.181
   p.box(0,y,.145,2.82,.153,.029,tint(redwood,.794+i%4*.084),M.PLANK,17)
   if(i%3===0)p.box(0,y-.073,.162,2.764,.02,.021,edge,M.METAL,17)
  }
  for(let i=0;i<4;i++){
   p.box((i-1.5)*.626,2.104,.173,.585,.191,.043,edge,M.METAL)
   p.front((i-1.5)*.626,2.104,.199,.499,.141,0x9daca5,M.GLASS)
  }
  p.box(0,.221,.213,2.632,.042,.094,edge,M.METAL)
  touchpad(p.sub(1.567*s,.13),l)
 }
 p.flat(0,.152,2.627,3.318,5.141,stone,M.AGGREGATE)
 if(l)for(let v of [1.417,2.811,4.21])p.flat(0,.157,v,3.182,.022,0x867a6b)
 p.box(1.559*s,2.637,.127,.172,.269,.164,iron,M.METAL)
 p.box(1.559*s,2.67,.19,.096,.133,.067,0xffdfa1,M.GLOW)
 glazing(p,l,0,4.039,1.807,1.087,2,.821)
}
function end(f,l,s){
 // Natural stone piers under the two tall window stacks.
 stoneTiles(f.sub(-s*2.965,.045),l,.766,4.856)
 stoneTiles(f.sub(s*2.942,.045),l,.571,4.895)
 f.box(0,2.884,.141,5.263,.365,.291,redwood,M.MAPLE)
 if(s===1)glazing(f,l,-.174,1.619,4.409,2.097,3,.453)
 else glazing(f,l,-1.517,1.616,1.897,2.081,2,.411)
 glazing(f,l,.01,4.246,4.434,2.001,3,.192)
 f.box(.003,3.086,.091,4.986,.105,.192,edge,M.METAL)
 f.box(.034,5.433,.098,5.031,.151,.181,edge,M.METAL)
 // Four shaped panes fit below the sloping bargeboards.
 const q=f.sub(0,.147)
 for(let i=0;i<4;i++){
  const a=(i-2)*1.109+.029,b=a+1.067
  const y=x=>8.271-Math.abs(x)*.92
  q.b.quad(q.p(a,5.539,0),q.p(b,5.539,0),q.p(b,y(b),0),q.p(a,y(a),0),glass,M.GLASS)
  q.beam([a,y(a),.049],[b,y(b),.049],.101,.131,dark,M.METAL)
  for(let x of [a,b])q.box(x,(5.536+y(x))*.5,.042,.054,y(x)-5.507,.089,dark,M.METAL)
 }
 if(l===2)for(let j=0;j<7;j++)q.box(0,5.689+j*.093,.087,4.276-j*.072,.041,.107,redwood,M.PLANK)
}
function timberEntry(q,l,num){
 const p=q.sub(0,.199)
 p.box(0,.331,.816,3.044,.278,1.756,limestone,M.LIMESTONE)
 p.flat(0,.479,.837,2.994,1.612,redwood,M.PLANK)
 p.box(0,2.736,.91,3.049,.157,1.798,redwood,M.MAPLE)
 p.box(0,2.83,.917,3.119,.065,1.827,iron,M.METAL)
 for(let s of pair)p.box(s*1.309,1.59,1.519,.101,2.281,.119,iron,M.METAL)
 if(l)for(let j=0;j<10;j++)p.box((j-4.5)*.294,2.651,.943,.03,.056,1.72,tint(redwood,.827),M.PLANK,47)
 boxDoor(p.sub(.237,-.063,0,.487),l,deck,true)
 glazing(p,l,-.681,1.529,.637,1.972,1,.074)
 p.box(.981,1.616,.06,.239,2.128,.221,redwood,M.MAPLE)
 for(let i=0;i<3;i++){
  const a=String(num)[i],y=2.297-.219*i
  if(l)sign(p,.98,y,.181,.131,.183,a,white,'Sans',597,1)
 }
 sconce(p,-1.133,2.185,.01,l)
 landing(p.sub(0,1.773),l,1.783,.577,.482,2,stone)
 if(l)pots(p,-.878,.679,rng(num),l,.922,0xf8f1d5,.48)
}
function sideElevations(f,l){
 const x=667.513,z=405.323
 const q=f.sub(x,z,-h+.009)
 const back=f.sub(644.396,405.113,h+.008)
 for(let p of [q,back]){
  p.box(0,3.162,-.009,8.463,.198,.209,redwood,M.MAPLE)
  glazing(p,l,-2.284,1.72,2.031,1.951,2,.273)
  glazing(p,l,-2.339,4.434,2.382,1.964,2,.101)
  glazing(p,l,1.272,4.691,2.589,2.218,2,.384)
  p.box(2.481,2.711,.112,.789,5.073,.234,limestone,M.LIMESTONE)
  stoneTiles(p.sub(-3.707,.096),l,.616,4.513)
  p.box(0,6.184,.093,3.287,.237,.169,redwood,M.MAPLE)
  glazing(p,l,.076,6.866,1.834,1.052,3,.098)
  glazing(p,l,3.991,2.022,1.034,1.464,1,.61)
  for(let s of pair)downspout(p,4.069*s,.162,5.057,edge,l,.196)
 }
 timberEntry(q.sub(.951,.01),l,760)
 // The west unit has a separate entrance off the Homer walk.
 glazing(back,l,1.166,1.719,1.739,2.057,2,.377)
 timberEntry(f.sub(650.363,411.152,.01),l,595)
}
function garden(f,l){
 const d=f.sub(670.277,407.143,-h+.018)
 d.box(0,.185,0,4.959,.159,3.874,deck,M.PLANK)
 if(l)for(let i=0;i<26;i++)d.flat(0,.267,(i-12.5)*.145,4.922,.134,tint(deck,.798+(i*7)%6*.063),M.PLANK)
 pave(f.sub(669.831,404.347,-h),1.363,4.457,.147,0xb0a28e,M.AGGREGATE)
 pave(f.sub(650.565,413.443),1.483,1.078,.153,stone,M.AGGREGATE,2)
 slats(f.sub(672.929,400.847,-h),l,4.289,1.547,redwood)
 slats(f.sub(673.013,409.177,-h),l,7.277,1.225,redwood)
 slats(f.sub(668.914,412.785),l,8.219,1.191,redwood)
 border(f.sub(671.681,410.964,-h),l,2.443,1.121,1.314,0x465f3d,0,760,true)
 border(f.sub(647.274,412.651),l,4.864,1.457,1.232,0x466036,0xe79e69,595)
 border(f.sub(661.836,413.067),l,4.699,1.146,1.136,0x406337,0xf9ead1,596,true)
 border(f.sub(672.314,402.139,-h),l,2.403,.975,.68,0x788155,0,766)
 if(!l)return
 const R=rng(595)
 for(let i=0;i<25;i++)tuft(f,660.232+R()*6.429,.138,413.819+R()*.374,.366,.491,0x7b8e46,R)
 gardenTree(f,668.345,411.689,5.311,1.694,0x9c4527,759,l)
 for(let i=0;i<4;i++)bush(f,644.886+.643*i,.122,413.586,.476,.622,0x6b783e,R,l,0x9e583c)
 if(l<2)return
 const a=d.sub(-.831,.136,.253,.297)
 a.pole(0,0,0,.68,.079,iron,M.METAL)
 a.pole(0,0,.666,.056,.487,white,M.STONE,.48,12)
 for(let s of pair){
  const c=a.sub(.688*s,0,-s*h)
  c.box(0,.378,0,.54,.093,.547,0xc6b483,M.FABRIC)
  c.box(0,.684,.224,.548,.559,.058,deck,M.PLANK)
  for(let r of pair)c.box(r*.212,.197,0,.049,.354,.462,iron,M.METAL)
 }
}
export function install760(d){
 const r=d.b.find(r=>r[0]===55908)
 if(!r)return
 if(r[11]?.[2])r[11][2][3]=[-.261,-2.364]
}
export function webster760(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  nav.rect(f,673.017,409.174,.109,7.281,.057)
  nav.rect(f,672.926,400.847,.111,4.292,.053)
  nav.rect(f,668.907,412.784,8.211,.116,.062)
  nav.rect(f,668.382,404.403,1.469,2.697,.053)
  nav.rect(f,650.394,412.211,2.991,1.917,.04)
  return
 }
 const q=f.sub(667.443,405.364,-h+.009)
 skin(q,.143,-11.497,8.428,23.061,.098,5.32,white,M.STUCCO)
 skin(q,5.032,-11.478,2.213,23.054,.077,3.463,linen,M.STUCCO)
 profile(q,[[-4.462,5.186],[.017,9.34],[4.599,5.17]],23.108,roof,white,dark,l,M.STUCCO,M.ROOF,.466)
 const rear=f.sub(655.939,399.068,pi+.009)
 rear.box(0,3.379,.086,23.387,.159,.417,dark,M.PLANK)
 skirt(rear,0,23.479,3.484,.353,-2.213,1.362,roof,dark,l)
 for(let i=0;i<7;i++)glazing(rear,l,(i-3)*3.079,1.932,1.576,1.162,2,.741)
 const core=f.sub(656.062,410.711,.0086)
 skin(core,0,-.785,9.761,1.534,.091,5.335,linen,M.STUCCO)
 profile(core,[[-4.831,5.197],[.029,5.301],[4.876,5.194]],2.619,roof,white,dark,l,M.STUCCO,M.ROOF,.39)
 for(let s of pair){
  const a=f.sub(s===1?663.325:648.651,s===1?411.762:411.187,.0089)
  const w=s===1?6.331:7.337
  skin(a,0,-2.333,w,4.696,.086,5.279,white,M.STUCCO)
  profile(a,[[-w*.555,5.149],[.029,s===1?8.931:8.848],[w*.556,5.144]],6.245,roof,white,dark,l,M.STUCCO,M.ROOF,.396)
  end(a,l,s)
  garage(core,l,s)
  const k=q.sub(s*1.952,-8.607,-s*h)
  const A=(x,z,y)=>k.p(x,y,z)
  const rise=t=>9.376-(1.952+t-.017*s)*(s>0?.9101:.9274)
  for(let j=0;j<2;j++){
   const x=2.238-j*4.293
   for(let a of [0,.564]){
    const span=1.392
    const z=a-.301,Z=a+.229,I=x-span/2,J=x+span/2
    k.b.quad(A(I,z,rise(z)),A(I,Z,rise(Z)),A(J,Z,rise(Z)),A(J,z,rise(z)),glass,M.GLASS)
    if(l)for(let v of [I,J])f.beam(A(v,z,rise(z)),A(v,Z,rise(Z)),.069,.059,dark,M.METAL)
   }
  }
 }
 sideElevations(f,l)
 garden(f,l)
}

