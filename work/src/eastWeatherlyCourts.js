// Two secured entrances on Homer. Each gate splits the hammered
// metal disc in half, between lanterns on dressed-stone piers.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {pair,border} from './eastHomeParts.js'
import {bush,gardenTree,tuft} from './garden.js'
import {trim,pale,plinth,umber} from './eastWeatherlyWood.js'
import {porch,steps} from './eastWeatherlyDrive.js'

const h=pi/2,dress=0xb7a284,cut=0xd2b990,stone=0xac9474,path=0xcbad92,soil=0x724f3c
const iron=0x403930,bronze=0x685139,black=0x342c26,plaque=0x655645
const dark=0x3e572d,pine=0x394521,laurel=0x48602d,sage=0x758046
const pink=0xcd8971,ivory=0xf8e4c6
// Stagger the large facing blocks. Vertical returns use the same
// courses, with a narrow cap that projects on all sides.
function pier(q,l,w,d,b,t,n,seed=62){
 const R=rng(seed+q.x*4)
 q.box(0,(b+t)/2,0,w,t-b,d,dress,M.SPLITFACE,15)
 q.box(0,t+.032,0,w+.063,.131,d+.076,cut,M.LIMESTONE)
 if(!l)return
 q.box(0,t-.059,0,w+.037,.042,d+.041,stone,M.LIMESTONE,15)
 for(let side of pair){
  const f=q.sub(0,side*d*.5,side===1?0:pi)
  if(l===1&&side===-1)continue
  const len=w<.8?w:.577,num=Math.ceil(w/len)
  const dy=(t-b-.069)/n
  for(let i=0;i<n;i++){
   const offset=i%2&&num>1
   let left=-w*.5
   for(let j=0;j<num+offset;j++){
    const dw=offset&&(!j||j===num)?w*.5/num:w/num
    f.front(left+dw*.5,b+dy*(i+.5),.009+R()*.009,dw-.013,dy-.017,tint(0xc3aa7d,R.b(.883,1.08)),M.LIMESTONE)
    if(l===2&&side>0)f.front(left+dw*.5,b+dy*(i+.995),.003,dw,.017,0x887050,M.LIMESTONE)
    left+=dw
   }
  }
 }
}
function lantern(q,l){
 q.pole(0,0,.005,.113,.145,iron,M.METAL,.114,8)
 q.pole(0,0,.103,.174,.092,bronze,M.METAL,.119,8)
 q.pole(0,0,.283,.209,.104,0xffedbd,M.GLOW,.119,8)
 q.pole(0,0,.496,.061,.194,iron,M.METAL,.193,12)
 q.pole(0,0,.538,.116,.171,bronze,M.METAL,.037,12)
 q.pole(0,0,.651,.049,.035,iron,M.METAL,.028,7)
 if(l===2)for(let j=0;j<6;j++){
  const x=.11*cos(j*pi/3),z=.11*sin(j*pi/3)
  q.pipe([x,.271,z],[x*1.12,.515,z*1.12],.012,bronze,M.METAL,.012,5)
 }
}
function half(q,l,s){
 const base=porch+.069
 for(let y of [base,base+.154,base+1.704])q.box(s*.557,y,.005,1.094,.047,.058,iron,M.METAL)
 q.box(s*.033,base+.945,0,.038,1.918,.069,black,M.METAL)
 q.box(s*1.087,base+.848,0,.049,1.774,.067,iron,M.METAL)
 for(let j=0;j<8;j++){
  const x=(j+.841)*.134
  const y=base+1.902-x*.182
  q.box(s*x,(y+base)*.5,0,.027,y-base,.034,iron,M.METAL,15)
  if(l){
   q.pole(s*x,0,y,.069,.027,bronze,M.METAL,.005,5)
   q.box(s*x,y-.043,0,.048,.052,.047,bronze,M.METAL)
  }
 }
 q.beam([s*.039,base+1.856,.041],[s*1.091,base+1.676,.043],.047,.054,bronze,M.METAL)
 const point=a=>q.p(s*(.014+.529*cos(a)),base+.896+.529*sin(a),.093)
 const n=l?18:9
 for(let j=0;j<n;j++){
  const a=Math.PI*(j/n-.5),b=a+pi/n,A=point(a),B=point(b)
  q.b.tri(q.p(s*.013,base+.896,.092),A,B,tint(0x745136,.962+.044*Math.cos(j*3.422)),M.METAL,[0,0,1])
  if(l)q.b.tube(A,B,.013,.013,bronze,M.METAL,5,false)
 }
 if(l===2)for(let j=0;j<3;j++){
  const p=q.sub(s*.31,0,0,base+.581+j*.316)
  p.disk(0,0,.101,.014,.014,0xb09261,M.METAL,5)
 }
}
function gate(q,l){
 for(let s of pair){
  half(q,l,s)
  const p=q.sub(1.427*s,0)
  pier(p,l,.596,.644,.164,2.28,7)
  lantern(p.sub(0,0,0,2.378),l)
  if(s>0||!l)continue
  p.box(0,1.757,.363,.437,.247,.051,black,M.METAL)
  p.front(0,1.756,.392,.421,.231,0xb0966c)
  p.front(0,1.756,.395,.405,.207,plaque)
  sign(p,0,1.803,.401,.342,.054,'WEATHERLY',0xe7d09a,'Serif',619,1.14)
  sign(p,0,1.712,.401,.296,.034,'AT UNIVERSITY PARK',0xe3d3b1,'Serif',537,1.12)
 }
 if(l){
  const p=q.sub(1.423,.347)
  p.box(0,1.537,.012,.292,.548,.075,bronze,M.METAL)
  p.box(0,1.533,.067,.257,.521,.06,0x998671,M.METAL)
  p.front(0,1.689,.099,.196,.123,iron,M.MATTE)
  if(l===2){
   for(let j=0;j<4;j++)for(let i=-1;i<2;i++)p.box(i*.046,1.53-.053*j,.107,.031,.031,.027,black,M.METAL,31)
   p.disk(.096,1.38,.119,.012,.012,0x9b4934,M.GLOW,6)
   for(let j=0;j<5;j++)p.front(0,1.566+j*.013,.106,.167,.006,umber)
  }
 }
}
// The path on the west side of the eastern gate slopes up behind
// its stone cheek. Three short steps lead to the same landing.
function approach(f,l,g,G){
 const {x,z,l:L,r:H,stepZ:Z}=G
 const east=x>210,landing=Z-3*steps,dx=east?2.665:2.691
 const q=f.sub(x,z)
 if(g){
  for(let s of pair){
   const edge=s<0?L:H
   g.rect(f,x+s*1.43,z,.611,.644,.072)
   g.rect(f,(edge+x+s*1.695)/2,z,Math.abs(edge-x)-1.693,.358,.052)
   if(s>0||!east)g.rect(f,x+s*1.52,(z+Z)*.5,.379,Z-z+.153,.056)
  }
  g.wall(x,landing-.522,x,Z+.124,.037)
  if(east){
   g.rect(f,229.416,410.949,4.614,.348,.048)
   g.rect(f,x-1.567,411.478,.374,1.128,.046)
  }
  return
 }
 gate(q,l)
 for(let s of pair){
  const edge=s<0?L:H,u=Math.abs(edge-x)
  // Short, curved return between the gatepost and the lower wall.
  for(let [a,b,t] of [[1.731,2.208,1.902],[2.208,2.478,1.708],[2.478,2.769,1.489],[2.769,u,1.118]]){
   const p=q.sub(s*(a+b)*.5,-.036)
   pier(p,l,b-a-.017,.352,.137,t,Math.max(3,Math.round(t/.288)))
   if(a===2.769){
    const n=Math.floor((b-a)/.126)
    for(let j=0;j<n;j++)p.box((b-a)*((j+.5)/n-.5),1.439,0,.024,.528,.032,bronze,M.METAL,15)
    p.box(0,1.692,.003,b-a+.019,.04,.058,bronze,M.METAL)
   }
  }
  if(s>0||!east){
   const m=f.sub(x+s*1.511,(z+.206+Z)*.5,h)
   pier(m,l,Z-z-.366,.352,.108,.693,2)
   if(l){
    const k=f.sub(x+s*1.219,z)
    k.pipe([0,1.317,.257],[0,1.315,landing-z-.098],.024,iron,M.METAL,.024,7)
    k.pipe([0,1.315,landing-z-.098],[0,1.003,Z-z+.006],.024,iron,M.METAL,.024,7)
    k.pipe([0,1.003,Z-z+.006],[0,.731,Z-z-.022],.023,iron,M.METAL,.023,7)
   }
  }
 }
 // Three limestone risers, short central handrail and the route strips.
 f.flat(x,.144,(414.274+Z)/2,3.373,414.274-Z,path,M.AGGREGATE)
 f.flat(x,porch,(landing+z)*.5,dx,landing-z,path,M.AGGREGATE)
 for(let j=0;j<3;j++){
  const Y=.145+(porch-.145)*(j+1)/3
  f.box(x,(.096+Y)*.5,Z-(j+.5)*steps,dx,Y-.096,steps-.001,path,M.AGGREGATE,19)
  if(l)f.box(x,Y-.013,Z-j*steps+.001,dx-.038,.043,.069,0x876646,M.STONE,29)
 }
 if(east){
  const r=226.746,m=231.566
  f.b.quad([r,.151,410.792],[m,porch,410.792],[m,porch,409.457],[r,.151,409.457],path,M.AGGREGATE)
  f.flat(r-.579,.149,411.879,1.177,4.859,path,M.AGGREGATE)
  pier(f.sub(229.416,410.949),l,4.614,.346,.096,.748,3)
  pier(f.sub(x-1.568,411.48,h),l,1.027,.371,.117,.772,3)
  if(l)f.pipe([227.168,.981,410.683],[231.615,1.305,410.683],.026,bronze,M.METAL,.026,7)
 }
 const A=landing-.474,B=landing-.084,C=Z+.084
 for(let [a,y] of [[A,porch],[C,.142]]){
  f.pole(x,a,y,.872,.027,iron,M.METAL,.027,7)
  f.pole(x,a,y,.052,.054,bronze,M.METAL,.046,7)
 }
 f.pipe([x,1.352,A],[x,1.352,B],.029,iron,M.METAL,.029,7)
 f.pipe([x,1.352,B],[x,1.003,C],.029,iron,M.METAL,.029,7)
}
function courtPlants(f,l,G){
 const {x,z,l:L,r:H,bridge:B}=G,R=rng(x+.461)
 f.flat((L+H)/2,porch-.004,(B+z)*.5,H-L,z-B,path,M.AGGREGATE)
 f.flat((L+H)/2,porch-.006,B-1.128,H-L,2.262,0xb99378,M.STONE)
 for(let s of pair){
  const d=z-B-3.217,w=3.032,m=x+s*3.241
  f.box(m,porch+.129,(z+B)*.5,w,.274,d,plinth,M.SPLITFACE,31)
  f.box(m,porch+.261,(z+B)*.5,w+.091,.066,d+.087,0xd0ae82,M.LIMESTONE,31)
  f.flat(m,porch+.298,(z+B)*.5,w-.252,d-.303,soil,M.SOIL)
  if(l){
   for(let i=0;i<9;i++){
    const z0=B+2.381+(d-1.569)*i/8
    bush(f,m+R.b(-1,1),porch+.222,z0,R.b(.464,.801),R.b(.626,1.226),R.pick([laurel,dark,sage,pine]),R,l,i%4?0:pink)
   }
   const q=f.sub(0,0,0,porch+.24)
   gardenTree(q,m-s*.502,z-3.748,4.361,1.679,x>210?s<0?0x994d21:dark:s<0?laurel:0x974445,132+x+s,l)
   gardenTree(q,m+s*.626,B+2.714,4.922,1.478,0x639043,322+x+s,l)
  }
 }
 for(let j=0;j<5;j++)f.flat(x,porch+.001,B+1.351+j*(z-B-2.134)/5,3.241,.019,stone,M.STONE)
}
export function courtyard(f,l,g,G){
 approach(f,l,g,G)
 if(!g)courtPlants(f,l,G)
}

// Woven metal backs between the deep stone arms of the two pergolas.
function arbor(q,l,g){
 if(g){
  g.rect(q,0,-.119,2.914,.761,.081)
  for(let s of pair)g.rect(q,1.267*s,.448,.543,.819,.051)
  return
 }
 q.flat(0,.148,.628,3.551,3.328,path,M.AGGREGATE)
 for(let s of pair){
  const p=q.sub(s*1.267,0)
  pier(p,l,.584,.63,.146,1.008,4)
  pier(p.sub(0,.583),l,.434,.489,.148,.674,2)
  p.box(0,1.744,0,.143,1.42,.155,trim,M.PLANK)
  p.box(0,1.157,0,.237,.178,.25,pale,M.PLANK)
  p.beam([0,2.007,0],[0,2.431,.561],.092,.087,trim,M.PLANK)
  p.box(0,2.426,.045,.161,.193,1.757,trim,M.PLANK)
 }
 for(let z of [-.417,.499])q.box(0,2.531,z,3.189,.18,.151,trim,M.PLANK)
 for(let j=-4;j<=4;j++)q.box(j*.381,2.633,0,.118,.151,1.457,trim,M.PLANK)
 q.box(0,.589,.077,2.071,.084,.446,0x4c4237,M.METAL)
 for(let y of [.677,1.071])q.box(0,y,-.153,2.156,.052,.063,iron,M.METAL)
 if(!l)return
 for(let i=-4;i<=4;i++)q.box(0,.638,.062+i*.048,2.039,.014,.023,0x746251,M.METAL,29)
 for(let i=-2;i<=2;i++){
  const p=q.sub(.396*i,-.15)
  for(let s of pair){
   p.beam([s*.197,.681,0],[-s*.197,1.063,0],.036,.037,iron,M.METAL)
   p.beam([s*.198,.682,-.013],[s*.198,1.06,-.013],.034,.043,0x675541,M.METAL)
  }
  if(l===2)p.disk(0,.867,.032,.023,.023,bronze,M.METAL,8)
 }
}
function valves(f,l,g){
 const x=181.732,z=384.316
 if(g){
  g.disc(178.152,380.911,.156)
  g.rect(f,x,z,.323,1.272,.099)
  g.disc(183.117,416.784,.157)
  return
 }
 // White hydrant below the red curb and matching riser caps just
 // above grade in the first Bryant hedge.
 for(let [X,Z,a]of [[178.152,380.911,h],[183.117,416.784,0]]){
  const p=f.sub(X,Z,a),c=a?0xf6ecde:0xe8c288
  p.pole(0,0,.102,.637,.114,c,M.METAL,.118,9)
  for(let y of [.221,.727])p.pole(0,0,y,.065,.143,c,M.METAL,.139,9)
  p.pole(0,0,.783,.111,.139,c,M.METAL,.021,9)
  for(let A of [-h,h,0]){
   const q=p.sub(0,0,A)
   q.pipe([0,.548,0],[0,.548,.165],.076,c,M.METAL,.071,7)
   if(l)q.pipe([0,.548,.145],[0,.548,.191],.077,a?c:0x883825,M.METAL,.063,6)
  }
 }
 for(let i=-1;i<=1;i++){
  const p=f.sub(x,z+i*.47,h),c=i===0?0xb8301d:0xb99862
  p.pole(0,0,.105,.437,.074,c,M.METAL,.074,8)
  p.pole(0,0,.439,.053,.095,0x834032,M.METAL,.092,8)
  for(let s of pair){
   p.pipe([0,.493,0],[s*.092,.637,.083],.054,c,M.METAL,.055,7)
   p.pipe([s*.088,.633,.081],[s*.106,.659,.138],.064,0xad3926,M.METAL,.064,7)
  }
  if(l){
   p.pole(0,-.092,.113,.745,.016,0x464540,M.METAL,.016,7)
   p.box(0,.804,-.073,.215,.138,.029,0xab3429,M.METAL)
   p.front(0,.819,-.049,.183,.018,0xebe3cd)
   p.front(0,.782,-.049,.118,.012,pale)
  }
 }
}
function rear(f,l,g){
 if(g){
  g.rect(f,187.792,380.842,10.732,.219,.041)
  for(let [x,z,w]of [[201.572,380.561,5.876],[215.971,380.526,4.417]])g.rect(f,x,z,w,.193,.044)
  return
 }
 // Around the existing redwood, low masonry and planting close off
 // the three private porches facing 737 Bryant.
 const R=rng(319)
 for(let [x,z,w]of [[187.792,380.842,10.732],[201.572,380.561,5.876],[215.971,380.526,4.417]]){
  pier(f.sub(x,z),l,w,.209,.103,.832,3)
  f.flat(x,.148,(z+383.65)/2,w,383.65-z,tileColor,M.AGGREGATE)
  border(f.sub(x,z-.611),l,w,.851,.896,dark,0,x,true)
  if(l)for(let s of pair)bush(f,x+s*(w*.5-.429),.153,z+.396,.473,R.b(.848,1.457),R.pick([pine,laurel,sage]),R,l,ivory)
 }
 border(f.sub(195.716,382.097),l,4.834,2.279,.971,dark,pink,83)
 border(f.sub(209.257,381.987),l,8.595,2.293,.871,pine,0,793)
 border(f.sub(212.698,379.953),l,1.879,.997,.869,dark,ivory,536)
 border(f.sub(186.732,382.131,h),l,1.977,.638,1.379,pine,0,528,true)
 border(f.sub(216.911,377.413,h),l,3.873,.797,.813,sage,ivory,518)
 // These shrubs are above the service lane, behind the screen.
 border(f.sub(254.173,383.03,h),l,19.121,.793,.822,pine,0,529)
}
export function frontGardens(f,l,g){
 valves(f,l,g)
 rear(f,l,g)
 arbor(f.sub(216.3,412),l,g)
 arbor(f.sub(182.528,398.855,h),l,g)
 const hedge=[
  [185.876,411.49,0,6.416],[182.581,406.913,h,8.261],[245.617,411.423,0,6.352]
 ]
 if(g){
  for(let [x,z,a,w] of hedge)g.rect(f.sub(x,z,a),0,0,w,.543,.119)
  for(let [x,z,a,w] of [[181.939,389.524,h,13.9],[209.665,410.674,0,6.589],[222.765,410.792,0,4.577]])g.rect(f.sub(x,z,a),0,0,w,.521,.118)
  return
 }
 const R=rng(31564)
 // Raised ground-floor patios at the southwest and southeast corners.
 f.flat(185.213,.167,409.278,4.77,3.773,tileColor,M.AGGREGATE)
 f.flat(183.467,.171,406.185,1.595,4.071,tileColor,M.AGGREGATE)
 f.flat(245.731,.162,410.367,6.187,1.926,tileColor,M.AGGREGATE)
 for(let [x,z,a,w] of hedge)border(f.sub(x,z,a),l,w,.744,1.261,0x793c31,0,87+x*3.611,true)
 const beds=[
  [182.268,384.731,h,4.213,.67,.923,0x79402f,0,1],
  [181.769,391.626,h,9.246,.889,1.073,dark,0,1],
  [182.877,396.883,h,1.194,1.335,.658,laurel,0,0],
  [183.924,398.619,h,3.156,.718,1.03,dark,0,1],
  [182.477,401.839,h,1.501,1.283,.892,pine,ivory,0],
  [181.865,407.031,h,6.674,.495,.369,sage,0,0],
  [184.561,412.729,0,5.319,.988,.512,laurel,ivory,0],
  [188.768,412.771,0,1.777,.858,.549,dark,0,0],
  [191.979,410.188,0,4.794,1.095,.63,pine,0,0],
  [195.994,411.192,0,2.587,1.922,.615,sage,ivory,0],
  [203.007,411.363,0,2.63,2.114,.754,dark,0,0],
  [209.665,410.674,0,6.589,.829,1.145,laurel,0,1],
  [213.644,412.017,0,1.578,1.416,.934,pine,pink,0],
  [216.025,410.838,0,3.957,.849,1.351,dark,0,1],
  [219.598,411.989,0,2.867,1.366,.817,dark,ivory,0],
  [222.765,410.792,0,4.577,.913,1.178,pine,0,1],
  [229.005,412.252,0,3.913,1.836,.647,laurel,0,0],
  [234.965,412.802,0,.687,.798,.424,sage,ivory,0],
  [237.637,411.527,0,5.312,1.531,.716,laurel,0,0],
  [241.301,410.835,0,1.36,1.226,.843,pine,0,0],
  [245.442,412.461,0,6.595,.672,.439,laurel,ivory,0],
  [250.784,403.666,h,10.952,.882,1.253,dark,0,1],
  [258.824,388.677,h,26.735,1.079,1.512,pine,0,1]
 ]
 for(let [x,z,a,w,d,H,c,b,r]of beds)border(f.sub(x,z,a),l,w,d,H,c,b,31+x*z,!!r)
 // Individual clumps of phormium and cream annuals in brown mulch.
 if(l){
  gardenTree(f,185.119,412.887,5.36,1.444,0xaf7f33,8881,l,0,true)
  for(let [x,z]of [[182.061,385.928],[182.214,397.622],[182.349,408.28],[188.171,413.348],[190.973,413.619],[195.736,412.617],[241.716,413.117]]){
   const fz=R.b(.477,.827)
   for(let j=0;j<(l===1?6:17);j++){
    const a=j*2.417,r=R.b(.151,.412),H=fz*R.b(.667,1.196)
    const q=f.sub(x,z,a)
    q.b.tri(q.p(-.047,.126,0),q.p(.045,.127,0),q.p(.056,H,r),R.pick([0x858f3f,0xbba852,0xa49841,0xd5c06c]),M.FABRIC)
   }
  }
 }
 for(let [x,w]of [[190.954,6.723],[210.371,7.816],[222.664,4.948],[238.441,6.437],[245.494,7.382]]){
  f.flat(x,.127,412.888,w,2.281,soil,M.SOIL)
  if(l)for(let i=0;i<Math.round(w*2.21);i++){
   const u=x+R.b(-.49,.49)*w,v=R.b(411.964,413.693)
   if(x===210.371&&u>213.059&&v<413.29)continue
   tuft(f,u,.126,v,R.b(.375,.732),R.b(.293,.814),R.pick([0x99a460,0xadad61,0x698442,0x59692c]),R)
  }
 }
 // A narrow path cuts across perennial groundcover in the tree strip.
 for(let [x,w]of [[183.269,3.603],[188.763,3.467],[193.731,2.238],[197.667,2.18],[202.272,2.069],
  [206.152,4.38],[213.504,2.565],[218.07,2.503],[224.209,3.879],[230.012,4.358],[236.785,3.23],[244.211,4.071]]){
  if(l)border(f.sub(x,416.745),l,w,.933,.274,0x627937,ivory,x*46)
 }
 for(let x of [195.779,232.756,243.538])f.flat(x,.119,416.783,.997,1.469,0xbeb2a1,M.AGGREGATE)
 if(l){
  gardenTree(f,228.876,412.079,4.886,1.634,0xc37932,3112,l,0,true)
  gardenTree(f,236.919,412.682,4.077,1.284,0xa35e2d,3132,l,0,true)
 }
}
const tileColor=0xb3987d
