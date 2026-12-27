// Visitor spaces at 180 University. Floor plan and display sizes published
// by NODE at nodefoundation.com/space. All moving works are new for the game.
// The access geometry is shared with the renderer to keep the angled doorway,
// service aisle and both sides of the light room passable.
import {Frame} from './mesh.js'
import {pi,TAU,abs,sin,cos,round,rng,tint,M} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {silver,paper,iron} from './millwork.js'
const base=.162,top=4.768
const slate=0x363739,light=0xfaffec,wall=0x282729,brushed=0x595754
const trim=0x1e1e23,dark=0x19191d,taupe=0x9b827e,alum=0xbfbeba
const brick=0x785b4e,cement=0x675f5e,coal=0x323039,felt=0x222121
const pool=0x329d9b,pink=0xec7c80,chrome=0xaeb4b4
const center=-19.285,along=39.524
function build(b,l,g){
 let f=new Frame(b)
 // Solid rectangles are supplied as ranges in city coordinates.
 const block=(x,z,X,Z,c,m=0,height=top,r=.023,y=0)=>{
  if(g){g.rect(f,(x+X)*.5,(z+Z)*.5,X-x,Z-z,r);return}
  f.box((x+X)/2,(y+height)/2,(z+Z)/2,X-x,height-y,Z-z,c,m)
 }
 // Party wall, front display, columns and the two sides of the cross aisle.
 block(-24.328,11.729,-24.064,34.01,brick,M.BRICK)
 block(-24.133,20.478,-23.66,31.406,trim,M.METAL,3.539)
 block(-24.268,33.841,-23.068,34.066,wall,M.METAL)
 block(-23.231,33.912,-22.973,45.487,wall,M.METAL)
 block(-14.911,33.836,-9.311,34.064,wall,M.METAL)
 block(-14.874,33.858,-14.683,45.524,wall,M.METAL)
 block(-14.834,45.266,-9.944,45.416,wall,M.METAL)
 block(-29.417,45.233,-23.042,45.449,brick,M.BRICK)
 for(let j=0;j<7;j++){
  const z=12.813+j*3.367
  block(-17.326,z-.195,-16.935,z+.195,0x29282b,M.METAL)
 }
 // The NODE is a rounded concrete enclosure with openings on both long
 // sides. Segments and rounded quadrants make up the two curved end caps.
 for(let d of [-1,1]){
  let z=along+d*3.792
  block(center-1.18,z-.193,center+1.18,z+.193,cement,M.STUCCO,4.257)
  for(let u of [-1,1]){
   const C=center+u*1.182,Z=z-d*.892
   if(g){
    for(let j=0;j<6;j++){
     let a=j*pi/12,h=(j+1)*pi/12
     g.wall(C+.898*u*sin(a),Z+.899*d*cos(a),C+.898*u*sin(h),Z+.899*d*cos(h),.18)
    }
    g.rect(f,C+.354*u,Z+.347*d,.706,.738,.111)
   }else{
    let p=f.sub(C,Z)
    const n=l?14:6
    for(let j=0;j<n;j++){
     let a=(j+.5)*pi*.5/n
     let v=p.sub(.898*u*sin(a),.898*d*cos(a),-d*u*a)
     v.box(0,2.109,0,1.09*pi*.5/n+.002,4.222,.383,cement,M.STUCCO)
    }
   }
   let x=center+u*2.076
   let A=along+d*.97,B=along+d*2.913
   block(x-.191,Math.min(A,B),x+.191,Math.max(A,B),cement,M.STUCCO,4.227)
  }
 }
 // Divider between the projection and the white room, with short
 // passages at either end. Two exposed structural columns in Exhibit 2.
 block(-29.423,45.301,-29.17,64.624,0xaaa49e,M.BRICK)
 block(-10.673,45.327,-10.371,55.921,wall,M.METAL)
 block(-10.686,55.819,-10.332,64.648,0xa59488,M.BRICK)
 block(-29.221,64.488,-10.292,64.694,paper,M.STUCCO)
 block(-27.694,55.299,-11.931,55.791,0x999696,M.STUCCO)
 for(let x of [-23.896,-17.147])block(x-.191,48.321,x+.191,48.704,0x313032,M.METAL)
 // Museum seating and the movable pieces in this installation.
 furnishings(b,l,g)
}
function deck(b,l){
 let f=new Frame(b)
 const plane=(x,z,X,Z,y,c,m)=>f.flat((x+X)/2,y,(z+Z)/2,X-x,Z-z,c,m)
 const cell=(x,z,X,Z,c=slate,m=M.CHARCOAL)=>{
  plane(x,z,X,Z,.162,c,m)
  f.box((x+X)*.5,4.784,(z+Z)*.5,X-x,.132,Z-z,c===slate?dark:0xd0cbc6,M.STUCCO)
 }
 // Clip at the diagonal rather than rendering the interior out into the portico.
 b.poly([[-9.494,34.022,-9.494,16.214,-13.962,11.75,-24.28,11.75,-24.28,34.022]],.162,0x5c5350,M.CHARCOAL)
 f.box(-16.795,4.763,22.766,15.13,.144,22.574,0x201f21,M.STUCCO)
 cell(-23.12,33.998,-14.755,45.396)
 cell(-29.311,45.347,-10.478,55.833)
 cell(-29.311,55.831,-10.481,64.601,0xaca8a1,M.PEBBLE)
 // A pair of expansion joints inset in the dark floor delineates the
 // illuminated display wall and the repeated line of columns.
 for(let x of [-23.13,-17.143,-11.864])plane(x,12.026,x+.021,33.97,.164,0x1d1b19,M.METAL)
 for(let j=0;j<7;j++){
  let z=12.813+j*3.367
  plane(-24.075,z,j!==0?-10.031:-16.019,z+.012,.165,trim,M.METAL)
 }
}


// The low curved seats use one continuous profile with a padded back
// and piping. Each piece follows a circular centre line. The same angle
// seats the people, builds their barrier and rotates the fabric colours.
const seats=[
 [-20.505,19.033,2.784,1.93,1.213,9,[0xb99464,0x617e79,0x426677,0x78a198,0x929693]],
 [-20.482,25.488,-.218,1.572,.927,7,[0xb3633f,0x8a4236,0x945346,0xc8815d,0xc9885a]],
 [-21.09,29.798,3.42,2.706,.842,6,[0xc99e4d,0xc49a52,0x936a39,0xa47142]]
]
function cushions(b,l,g){
 const edges=[[-.361,.059],[-.388,.156],[-.381,.357],[-.354,.409],[-.322,.448],[.114,.454],[.149,.471],[.156,.697],[.234,.774],[.326,.78],[.389,.711],[.396,.081]]
 for(let [x,z,a,da,r,n,colors] of seats){
  let p=new Frame(b,x,z)
  for(let k=0;k<n;k++){
   let A=a+da*(k/n-.5),B=A+da/n
   const col=colors[Math.floor(k*colors.length/n)]
   let from=(ang,s)=>[x-s*cos(ang),z+s*sin(ang)]
   if(g){
    g.wall(...from(A,r),...from(B,r),.391)
    continue
   }
   let pt=(angle,[u,h])=>[x-(r+u)*cos(angle),base+h,z+(r+u)*sin(angle)]
   for(let j=0;j<edges.length;j++){
    let y=edges[j],v=edges[(j+1)%edges.length]
    b.quad(pt(B,y),pt(A,y),pt(A,v),pt(B,v),tint(col,j===6||j===7?.91:1),M.FABRIC)
    if(l===2&&j===2)p.b.tube(pt(A,v),pt(B,v),.009,.009,tint(col,.65),M.FABRIC,5,false)
   }
   if(k===0||k===n-1){
    let a=k===0?A:B,c=pt(a,[.268,.341])
    for(let j=0;j<edges.length;j++){
     const y=pt(a,edges[j]),v=pt(a,edges[(j+1)%edges.length])
     if(!k)b.tri(c,v,y,col,M.FABRIC);else b.tri(c,y,v,col,M.FABRIC)
    }
   }
  }
 }
}
const plinths=[[-17.148,16.238],[-19.285,39.524],[-17.147,48.513],[-20.123,60.203]]
function furnishings(b,l,g){
 cushions(b,l,g)
 const f=new Frame(b)
 const rect=(x,z,w,d)=>g.rect(f,x,z,w,d,.042)
 if(g){
  rect(-13.112,19.881,1.019,3.349)
  rect(-21.861,14.679,.936,3.318)
  for(let d of [-1,1]){
   g.disc(center-d*1.124,along+d*2.606,.578)
   g.disc(center+d*1.165,along+d*2.829,.357)
  }
  for(let [x,z] of plinths)g.rect(f,x,z,.614,.627,.068)
  g.disc(-20.123,60.203,1.827)
  for(let x of [-15.621,-21.603])rect(x,51.621,2.398,.491)
  return
 }
 // Rounded black reception desk and a two-level publications table.
 const counter=f.sub(-13.112,19.881,pi*.5,base)
 counter.box(0,.416,0,3.067,.804,.818,dark,M.METAL)
 for(let z of [-.313,.312])for(let y of [.773,1.011]){
  counter.pipe([-1.447,y,z],[1.447,y,z],.124,dark,M.METAL,.124,13)
  for(let d of [-1,1])counter.ball(1.445*d,y,z,.128,dark,M.METAL,.125,.125,11)
 }
 counter.box(0,.938,0,2.979,.353,.619,wall,M.METAL)
 counter.box(0,1.084,0,2.968,.068,.815,0x38363a,M.METAL)
 if(l){
  counter.box(.677,1.309,.024,.476,.311,.04,trim,M.METAL)
  counter.box(.677,1.178,.039,.046,.121,.076,trim,M.METAL)
  counter.front(.677,1.31,.048,.451,.285,0x6c8592,M.GLOW)
  counter.box(.677,1.138,.065,.225,.035,.204,brushed,M.METAL)
  counter.box(-.476,1.124,.026,.234,.026,.313,paper)
 }
 const books=f.sub(-21.861,14.679,pi*.5,base)
 for(let i of [-1,1])books.box(i*1.423,.443,0,.041,.861,.822,trim,M.METAL)
 for(let i=0;i<2;i++){
  let y=.443+i*.401
  books.box(0,y,0,3.251,.061,.889,trim,M.METAL)
  if(l)for(let j=0;j<8;j++){
   let p=books.sub((j-3.5)*.358,-.028,(j%3-1)*.036,y)
   let w=.212+.014*(j%3)
   for(let k=0;k<3;k++){
    const c=[0xcc677e,0x488c82,0xd5b548,0x32404b][(i+j+k)%4]
    p.box(0,.06+k*.031,0,w,.029,.313,c,M.FABRIC)
    if(l===2)p.box(-.006,.059+k*.031,.014,w-.009,.024,.302,paper)
   }
  }
 }
 for(let d of [-1,1]){
  let p=f.sub(center-d*1.124,along+d*2.606,0,base)
  p.ball(0,.186,0,.587,0x3b3535,M.FABRIC,.248,.547,14,8)
  p.ball(0,.399,d*.328,.49,0x443939,M.FABRIC,.423,.265,14,8)
  p=f.sub(center+d*1.165,along+d*2.829,0,base)
  p.pole(0,0,.041,.37,.349,coal,M.FABRIC,.358,18)
 }
 for(let x of [-15.621,-21.603]){
  let t=f.sub(x,51.621,0,base)
  t.box(0,.44,0,2.355,.091,.447,felt,M.FABRIC)
  for(let d of [-1,1])t.box(.96*d,.205,0,.044,.403,.388,trim,M.METAL)
 }
 // White installation room. A table of mirrored panels in a black pit.
 const table=f.sub(-20.123,60.203,0,base)
 table.pole(0,0,.013,.67,1.801,wall,M.METAL,1.806,42)
 table.pole(0,0,.676,.027,1.741,0x695e56,M.CHROME,1.741,42)
 for(let i=0;i<5;i++){
  let p=table.sub(0,0,i*.4*pi)
  p.box(0,1.299,.527,.827,1.101,.067,black,M.METAL)
  p.front(0,1.299,.565,.789,1.065,paper,M.EPHEMERIS)
 }
 const middle=f.sub(center,along,0,base)
 middle.box(0,.551,0,.528,1.105,.553,0x504b50,M.METAL)
 middle.pole(0,0,1.109,.085,.249,0x121523,M.METAL,.223,20)
 // Thin, tilted concentric filaments. Keep the view through to both openings.
 if(l)for(let i=0;i<4;i++){
  let q=middle.sub(0,0,pi*i/4),r=.167+i*.044
  q.ring(0,1.628,0,r,r,.012,i%2?0xce8351:0x67ffdf,i%2?M.METAL:M.GLOW,39,0,TAU)
 }
}
const black=0x1c1c21


function fixtures(b,l){
 let f=new Frame(b)
 for(let [x,z,X,Z,white] of [[-24.079,16.293,-9.752,33.881,false],[-22.987,33.892,-14.809,45.346,false],
  [-29.111,45.404,-10.636,55.357,false],[-29.132,55.688,-10.637,64.517,true]]){
  const c=white?0xe0dbd0:0x1b1b1c
  let nx=round((X-x)/2.017),nz=round((Z-z)/2.063)
  for(let j=0;j<=nx;j++){
   let u=x+j/nx*(X-x)
   f.box(u,4.401,(z+Z)/2,.065,.106,Z-z,c,M.METAL)
   if(l===2){
    f.pipe([u-.073,4.512,z],[u-.073,4.512,Z],.052,c,M.METAL,.052,7)
    for(let k=0;k<9;k++)f.pole(u,z+(Z-z)*(k+.5)/9,4.397,.346,.011,c,M.METAL,.011,5)
   }
  }
  for(let k=0;k<=nz;k++){
   let v=z+k/nz*(Z-z)
   f.box((X+x)/2,4.378,v,X-x,.071,.068,c,M.METAL)
   if(l===2){
    f.box((X+x)/2,4.318,v,X-x,.031,.133,c,M.METAL)
    if(!white&&k%3===1)f.box((X+x)/2,4.302,v,X-x,.012,.037,0xabbdcb,M.GLOW)
   }
   if(l)for(let j=0;j<nx;j++){
    if((j+3*k)%3>0)continue
    let u=x+(j+.417)/nx*(X-x)
    if(v>33.761&&v<45.234&&abs(u-center)<2.2)continue
    const light=white||j===1||k<=1||j===nx-1
    f.pole(u,v,4.111,.238,.093,c,M.METAL,.091,8)
    f.pole(u,v,4.101,.012,.082,light?(white?0xffe5c6:0xe7e5dc):gray,light?M.GLOW:M.METAL,.083,8)
   }
  }
 }
 // Black metal panels and low guide lights flank the concrete room.
 for(let d of [-1,1]){
  const q=f.sub(d>0?-22.963:-14.901,along,-d*pi*.5)
  for(let i=-4;i<=4;i++){
   const x=i*1.213
   q.box(x,2.291,.026,1.2,4.235,.073,0x343238,M.METAL)
   if(l){
    q.box(x,.284,.071,.327,.043,.037,0xf3b76d,M.GLOW)
    if(l===2)for(let j of [-.524,.524])q.disk(x+j,.309,.073,.011,.011,brushed,M.METAL,7)
   }
  }
  // Headers span the openings on each long side of the drum.
  f.box(center+d*2.076,3.561,along,.382,1.374,1.954,cement,M.STUCCO)
 }
 f.box(center,4.381,along,4.453,.297,7.657,cement,M.STUCCO)
 for(let i of [-1,1])f.box(center+i*2.144,4.266,along,.047,.031,6.726,0x65e8d5,M.GLOW)
 if(l){
  for(let [x,z,n] of [[-23.381,33.546,6],[-22.265,33.518,5],[-15.495,33.52,11]]){
   for(let i=0;i<n;i++)f.pole(x+(i-(n-1)*.5)*.083,z,.168,4.208,.072,tint(0x262424,(i%4+13)/15),M.FABRIC,.063,7)
  }
  for(let i=0;i<7;i++){
   let z=12.813+i*3.367
   for(let d of [-1,1]){
    f.box(-17.133+d*.211,2.201,z,.024,3.804,.391,0x414041,M.METAL)
    for(let y of [.593,1.386,2.176,2.96,3.752])f.box(-17.131+d*.223,y,z,.041,.044,.36,silver,M.METAL)
   }
  }
  // Views back to the street through the side glazing.
  let t=f.sub(-9.484,27.917,pi/2)
  t.box(0,2.474,-.099,3.211,4.634,.174,wall,M.METAL)
  t.box(0,3.995,.054,13.781,1.297,.21,wall,M.METAL)
  t.box(-5.79,2.404,.03,4.137,4.568,.231,wall,M.METAL)
  t.box(6.606,2.404,.03,1.042,4.568,.217,wall,M.METAL)
  let side=f.sub(-20.205,11.832)
  side.box(-1.872,2.459,.051,4.387,4.665,.129,wall,M.METAL)
 }
}
const gray=0x4c4947
function movingArt(b,l){
 const f=new Frame(b)
 // 35.7 x 10 foot LED, 44 x 10.92 foot projection, 19.7 x 8.2 foot
 // ceiling display and two circular 6.56 foot displays at the ends.
 const s=f.sub(-23.648,25.942,-pi/2)
 s.front(0,1.938,0,10.881,3.048,0xf98642,M.HILLS)
 const screen=f.sub(-19.839,55.224,pi)
 screen.box(0,2.271,-.025,13.658,4.275,.194,0x131318,M.METAL)
 screen.front(0,2.083,.081,13.411,3.329,0x7766ff,M.ORCHARD)
 f.box(center,4.193,along,2.502,.069,6.004,0x5694ea,M.CURRENT,32)
 for(let d of [-1,1]){
  let q=f.sub(center,along+d*3.595,d>0?pi:0)
  q.disk(0,2.003,.028,1.033,1.033,black,M.METAL,l?58:26)
  q.disk(0,2.003,.035,1,1,0xea6749,M.SPHERE,l?66:24)
 }
 if(!l)return
 for(let [x,z,a,title,desc] of [
  [-24.027,19.884,-pi/2,'November','Light over the Santa Cruz Mountains'],
  [-17.051,37.446,-pi/2,'Tide','A pair of moon gates'],
  [-27.039,55.223,pi,'Orchard','Wind and the passage of time'],
  [-24.641,64.399,pi,'Dusk','Five glimpses of the sky']
 ]){
  let q=f.sub(x,z,a)
  q.box(0,1.501,0,.312,.398,.021,paper,M.MATTE)
  q.front(0,1.498,.013,.309,.395,0xffffff,M.SIGN,pic('caption'+title,146,186,(g,w,h)=>{
   g.fillStyle='#e9e5de';g.fillRect(0,0,w,h)
   textFit(g,'PALO ALTO IN AUTUMN',72,23,128,9,'Narrow',560,'#25242a',3)
   textFit(g,title,72,77,122,27,'Sans',600,'#1a141d',0)
   const words=desc.split(' '),split=Math.ceil(words.length/2)
   textFit(g,words.slice(0,split).join(' '),72,113,120,11,'Sans',370,'#373239')
   textFit(g,words.slice(split).join(' '),72,129,120,11,'Sans',370,'#373239')
   textFit(g,'Game installation',72,163,89,9,'Sans',465,'#624e49')
  }))
 }
}
export function gallery(b,l){
 deck(b,l)
 build(b,l,null)
 fixtures(b,l)
 movingArt(b,l)
}
export function roomSolids(g){build(null,0,g)}


export function galleryPeople(visit){
 for(let [index,angles] of [[0,[-.57,.24]],[1,[.069]],[2,[-.366,.492]]]){
  const [x,z,a,,r]=seats[index]
  for(let phase of angles){
   const angle=phase+a
   visit(x-(r-.155)*cos(angle),z+(r-.155)*sin(angle),-angle,0,index===0?phase>0?31:26:index===1?23:phase>0?25:28,.962)
  }
 }
 for(let [x,z,a,p,k,t,c] of [
  [-14.113,19.561,.018,2,27,.967],
  [-14.296,20.317,-.647,1,24,.916],
  [-12.211,19.613,3.202,2,29,.934,0x1f2024],
  [-20.831,14.289,3.031,3,29,.981],
  [-18.744,22.35,2.764,1,21,.941],
  [-18.925,23.019,3.148,1,30,.923],
  [-21.201,23.196,3.059,4,25,.972],
  [-14.183,26.762,-3.117,1,31,1.053],
  [-14.112,27.484,-2.36,2,36,.978],
  [-18.188,29.407,-2.781,4,22,.981],
  [-15.202,32.178,2.065,1,35,.951],
  [-20.672,37.983,-.613,1,27,.917],
  [-18.042,41.599,1.64,1,23,.958],
  [-20.263,47.038,1.506,1,38,.936],
  [-15.897,51.626,1.539,0,26,.946],
  [-16.538,51.626,1.129,0,29,.949],
  [-21.087,51.626,1.707,0,22,1.001],
  [-24.612,52.832,.585,4,20,.974],
  [-17.626,59.642,3.008,1,30,.972],
  [-22.185,61.833,-.431,1,28,.941]
 ])visit(x,z,a,p,k,t,c)
}

