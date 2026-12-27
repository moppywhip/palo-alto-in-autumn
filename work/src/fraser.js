// 180 University / 510 Emerson. Keep the second storey, the historic
// cornices and the ground floor conversion in the same local frame.
import {Frame,segment} from './mesh.js'
import {pi,sin,cos,abs,min,max,hypot,round,tint,rng,M} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {shell,pane,reveal,course,door,barnLamp,silver,paper,iron,bronze} from './millwork.js'
import {glass,glazing} from './display.js'
import {gallery,roomSolids} from './nodegallery.js'

const e=-9.16,s=11.445,w=-24.4,n=64.8,base=.162
const buff=0xcfb787,cream=0xe5cca4,lime=0xf4e3bf,blue=0x365471,bronzed=0x463832
const plaster=0xeae7de,black=0x262623,gray=0x6e716c,pewter=0x858883,pink=0xffb4ce
const h=4.866
function diamond(p,x,y,r){
 const tile=(d,z,c)=>p.b.quad(p.p(x-d,y,z),p.p(x,y-d,z),p.p(x+d,y,z),p.p(x,y+d,z),c,M.STONE)
 tile(r,.102,0xa08c71)
 tile(.942*r,.108,lime)
 tile(.679*r,.114,blue)
}
function cornice(f,len,l){
 // Buff brick, glazed diamonds, dentils and returning cast-stone bands.
 const upper=10.49
 f.box(0,9.721,-.214,len,1.778,.405,buff,M.BRICK)
 f.box(0,5.304,-.216,len,1.057,.437,cream,M.STONE)
 course(f,0,upper,0,len+.403,lime,[[-.341,.112,.096,.871],[-.143,.129,.303],[.018,.212,.447],[.151,.083,.531]])
 course(f,0,5.11,0,len+.248,cream,[[-.267,.085,.138,.781],[-.181,.145,.207],[-.049,.115,.338],[.062,.118,.391],[.195,.115,.233,.936],[.281,.093,.181]])
 if(!l)return
 let n=round(len/.543)
 for(let j=0;j<n;j++){
  let x=len*((j+.5)/n-.5)
  f.box(x,10.22,.173,.238,.176,.357,lime,M.STONE,61)
  if(l===2)f.box(x,10.132,.097,.181,.069,.172,cream,M.STONE,61)
 }
 f.box(0,5.764,.047,len,.126,.237,cream,M.STONE)
 f.box(0,5.612,.028,len,.109,.116,buff,M.BRICK)
}
// Layout is a series of masonry bays containing either one or two windows.
// Use an individual lintel of soldier bricks and recess the dark sash.
function upperBays(f,bays,l){
 const len=bays.reduce((t,[pitch])=>t+pitch,0),bottom=5.793,top=8.648
 const r=rng(len)
 cornice(f,len,l)
 let t=-len*.5
 for(let [pitch,panes] of bays){
  let q=f.sub(t+pitch*.5,0)
  t+=pitch
  let W=panes===1?min(1.394,pitch-1.245):min(2.874,pitch-.987)
  let width=(W-(panes-1)*.283)/panes
  for(let d of [-1,1]){
   q.box(d*(pitch+W)*.25,7.339,-.218,(pitch-W)*.5,3.168,.446,cream,M.BRICK)
   if(l)q.box(d*(pitch*.5-.087),7.721,.036,.171,4.045,.092,buff,M.BRICK)
  }
  if(panes>1)q.box(0,7.308,-.184,.297,3.071,.427,lime,M.BRICK)
  for(let j=0;j<panes;j++){
   let x=(j-(panes-1)*.5)*(width+.283)
   let recess=reveal(q,x,width,bottom,top,.201,buff,M.BRICK)
   const tone=r.pick([0x969795,0x998e7a,0x8e9da3,0x8e968e])
   pane(recess,0,width,bottom,top,1,bronzed,23,l,.008,7.275,.068,tone)
   q.box(x,8.756,-.031,width+.224,.247,.194,cream,M.BRICK)
   if(!l)continue
   q.box(x,5.789,.013,width+.288,.095,.299,cream,M.STONE)
   let k=round(width/.101)
   if(l===2)for(let i=0;i<k;i++)q.box(x+(i-(k-1)/2)*width/k,8.769,.054,width/k-.006,.237,.045,tint(cream,r.b(.883,1.105)),M.STONE,61)
   const shade=r.pick([0,0,.184,.257,.638,.349,1.262])
   if(shade){
    recess.front(0,top-.5*shade-.033,.063,width-.088,shade,0x918776,M.FABRIC)
    recess.box(0,top-shade-.023,.084,width-.082,.039,.038,bronzed,M.METAL)
    if(l===2)for(let a=.095;a<shade;a+=.063)recess.front(0,top-a,.066,width-.079,.014,0xa79f8d)
   }
   if(l===2)for(let a of [-1,1]){
    recess.box(a*(width*.5-.055),7.279,.073,.037,2.764,.049,bronzed,M.METAL,61)
    recess.box(0,7.289+a*.052,.062,width,.016,.031,0x896b54,M.METAL)
   }
  }
  if(!l)continue
  q.box(0,9.309,.019,pitch-.469,.459,.112,0xc5ad87,M.BRICK)
  for(let d of [-1,1]){
   q.box(0,9.309+d*.221,.061,pitch-.274,.072,.068,cream,M.STONE,61)
   q.box(d*(pitch/2-.173),9.309,.061,.068,.453,.068,cream,M.STONE,61)
   diamond(q,d*(pitch*.5-.399),8.917,.171)
   diamond(q,d*pitch*.279,9.311,.151)
  }
  diamond(q,0,9.316,.117)
 }
}


// The projecting sign is a small double-sided square. The folded N and
// open E stay legible at the shallow angle from the other end of the block.
function bladeMark(q,l){
 q.box(0,3.073,.321,.155,.619,.624,pewter,M.METAL)
 for(let d of [-1,1])q.box(0,3.076+d*.261,.058,.129,.044,.292,black,M.METAL)
 const logo=pic('NODE 180 blade',188,188,(g,W,H)=>{
  g.fillStyle='#f9e5eb';g.fillRect(0,0,W,H)
  g.lineWidth=4;g.strokeStyle='#17151c';g.lineJoin='round'
  g.beginPath();g.moveTo(33,107);g.lineTo(33,85)
  g.bezierCurveTo(33,81,37,81,39,84);g.lineTo(49,104);g.bezierCurveTo(51,108,55,108,55,104)
  g.lineTo(55,82);g.stroke()
  g.beginPath();g.arc(76,94,11.5,-.215*pi,1.68*pi);g.stroke()
  g.beginPath();g.moveTo(97,83);g.lineTo(106,83);g.bezierCurveTo(122,83,122,105,106,105)
  g.lineTo(97,105);g.closePath();g.stroke()
  g.beginPath();g.moveTo(151,83);g.lineTo(138,83)
  g.bezierCurveTo(122,83,122,105,138,105);g.lineTo(151,105);g.moveTo(130,94);g.lineTo(151,94);g.stroke()
 })
 for(let d of [-1,1]){
  let face=q.sub(d*.083,.323,d*pi*.5)
  face.front(0,3.073,0,.587,.584,0xffffff,M.SIGN,logo)
  if(l===2)for(let x of [-.263,.263])for(let a of [-.251,.251])face.disk(x,3.073+a,.006,.007,.007,pewter,M.METAL,7)
 }
}
const porch=.443
const gap=4.141
const corner=b=>segment(b,e-porch,s+porch+gap,e-porch-gap,s+porch)
const passage=2.239
function pivot(q,l,d){
 const span=passage/2
 let p=q.sub(d*span,0),start=p.b.vi
 let a=p.sub(-d*span*.5,0)
 glass(a,0,span-.049,.318,2.689,0,.422)
 for(let j of [-1,1]){
  a.box(j*(span/2-.033),1.469,0,.064,2.566,.062,black,M.METAL)
  a.box(-d*(span*.5-.121),1.455,.072*j,.029,1.249,.038,silver,M.METAL)
  if(l)for(let y of [.993,1.92])a.box(-d*(span*.5-.121),y,.046*j,.021,.028,.096,iron,M.METAL)
 }
 a.box(0,.261,0,span-.009,.166,.069,black,M.METAL)
 a.box(0,2.669,0,span,.104,.067,black,M.METAL)
 if(l===2)a.box(d*(span*.5-.198),2.652,-.081,.316,.069,.137,black,M.METAL)
 let [X,,Z]=p.p(0,0,0)
 for(let j=start;j<p.b.vi;j++){
  p.b.v[j*5+3]=-d*(4096+X)
  p.b.v[j*5+4]=4096+Z
 }
}
function galleryEntrance(b,l){
 const q=corner(b)
 const len=q.len,side=(len-passage)/2
 for(let d of [-1,1]){
  let u=d*(passage+side)*.5
  glazing(q,u,side,.191,4.374,1,bronzed,l,0,2.771,.081,.453)
  q.box(d*(passage/2+.046),1.493,.003,.087,2.65,.166,black,M.METAL)
  if(l){
   let v=q.sub(u,0)
   v.box(0,.261,0,side,.162,.147,black,M.METAL)
   if(d>0){
    v.front(.419,1.421,.083,.287,.378,paper,M.MATTE)
    sign(v,.417,1.552,.089,.244,.053,'NODE',iron,'Sans',753,3)
    for(let i=0;i<8;i++)v.front(.41,1.486-i*.023,.087,i===5?.122:.197,.009,gray)
    v.box(.298,.909,.087,.092,.144,.107,black,M.METAL)
    v.front(.299,.918,.142,.052,.031,0x7bb798,M.GLOW)
   }
  }
  pivot(q,l,d)
 }
 glazing(q,0,passage,2.759,4.374,1,black,l,0,0,.081,.396)
 q.box(0,2.762,.003,passage+.167,.101,.199,black,M.METAL)
 q.box(0,.159,0,passage+.136,.028,.248,silver,M.METAL)
 sign(q,0,2.974,.098,.538,.209,'180',paper,'Sans',500,11)
 q.flat(0,.166,-1.238,2.815,2.287,0x373537,M.FABRIC)
 // At the outer edge two sides of the shell meet over a single
 // rectangular pier, leaving a diagonal path across the shelter.
 let A=new Frame(b)
 A.box(e-2.641,4.753,s+2.652,5.319,.221,5.326,plaster,M.STUCCO)
 A.box(e-5.197,4.506,s+.231,10.431,.498,.551,plaster,M.STUCCO)
 A.box(e-.23,4.506,s+4.467,.551,.498,8.945,plaster,M.STUCCO)
 // Conceal the heads of the recessed frontage and the diagonal fanlight.
 for(let x of [e-.441,e-8.469])A.box(x,4.47,s+.556,.351,.467,.369,iron,M.METAL)
 q.box(0,4.479,0,len+.264,.398,.338,black,M.METAL)
 A.flat(e-2.51,.15,s+2.52,5.091,5.12,0xb5aaa0,M.PEBBLE)
 for(let [x,z] of [[-9.697,12.032],[-9.642,20.066],[-19.539,11.955]]){
  let p=A.sub(x,z)
  p.box(0,2.443,0,.829,4.812,.836,0x696962,M.AGGREGATE)
  p.box(0,.476,0,.904,.737,.925,0x676566,M.AGGREGATE)
  for(let [y,r,d] of [[.825,.926,.086],[.92,.897,.094],[3.624,.884,.066],[3.715,.912,.071],[4.436,.926,.082],[4.551,.973,.142]]){
   p.box(0,y,0,r,d,r,0x7b766f,M.AGGREGATE)
  }
  if(l)for(let a of [0,-pi/2,pi,pi/2])p.sub(0,0,a).front(0,4.074,.423,.652,.548,0x75726d,M.AGGREGATE)
 }
 for(let x of [-.817,.817]){
  q.pole(x,1.347,4.592,.037,.146,black,M.METAL,.153,12)
  q.pole(x,1.347,4.588,.015,.105,0xffdaa8,M.GLOW,.115,12)
 }
}


// Street-facing display windows terminate in the two walls that held
// West Elm’s lettering. The original white goose-neck lamps remain.
export function nodeFront(b,l){
 galleryEntrance(b,l)
 for(let [p,len] of [[new Frame(b,e,s,pi),w*-1+e],[new Frame(b,e,s,-pi/2),13.139]]){
  const d=p.a>0?1:-1,end=d>0?10.148:8.674
  const begin=gap+porch
  const v=p.sub(d*(begin+end)*.5,-porch)
  glazing(v,0,end-begin,.185,4.329,3,black,l,0,2.762,.083,.408)
  v.box(0,.22,0,end-begin,.147,.088,pewter,M.METAL)
  const wall=p.sub(d*(end+len)*.5,-.173)
  wall.box(0,2.43,0,len-end,h,.354,plaster,M.STUCCO)
  wall.box(0,.635,.171,len-end,1.233,.113,0x757679,M.AGGREGATE)
  wall.box(0,1.226,.226,len-end,.075,.075,0x928b7d,M.CONCRETE)
  if(l){
   for(let j=0;j<4;j++)barnLamp(wall,(j-1.5)*.778,4.255,.154,l,0xeee8da)
   bladeMark(wall.sub(d===1?-1.36:1.314,.154),l)
   if(d===-1){
    wall.box(.957,1.286,.237,.201,.241,.056,black,M.METAL)
    wall.disk(.957,1.306,.278,.065,.065,0x812c20,M.METAL,12)
   }
  }
 }
}


// Continue the storefront openings to the wing of offices along the
// side street. The recesses on the south half are service entrances.
const sideRuns=[
 [24.584,28.329,'view'],[28.329,31.438,'solid'],[31.438,35.154,'view'],
 [35.154,38.642,'office'],[38.642,42.561,'lobby'],[42.561,45.891,'office'],
 [45.891,49.814,'shade'],[49.814,53.196,'solid'],[53.196,56.48,'entry'],
 [56.48,60.641,'solid'],[60.641,63.092,'service'],[63.092,n,'end']
]
function sideWindows(f,b,l){
 for(let [a,c,type] of sideRuns){
  let q=f.sub(-(a+c)*.5,0)
  const len=c-a,W=len-.606
  const view=type==='view'
  // Step the full-depth return at each end. Light faces the sidewalk.
  q.box(len/2-.292,2.46,-.208,.617,4.928,.452,plaster,M.STUCCO)
  q.box(len/2-.292,.622,-.153,.643,1.246,.431,0x797c79,M.PEBBLE)
  q.box(len/2-.292,4.571,-.096,.715,.394,.416,plaster,M.STUCCO)
  let r=q.sub(-.303,0)
  if(view){
   glazing(r,0,W,.348,4.374,2,black,l,-.177,3.205,.078,.417)
   r.box(0,.215,-.179,W,.343,.401,gray,M.PEBBLE)
   r.box(0,4.506,-.141,W,.98,.329,plaster,M.STUCCO)
   if(l)r.box(0,3.976,-.233,W-.028,.85,.031,bronzed,M.FABRIC)
  }else if(type==='solid'||type==='end'){
   r.box(0,2.413,-.217,W+.01,h,.449,plaster,M.STUCCO)
   r.box(0,.607,-.173,W+.01,1.211,.47,0x6a6d68,M.AGGREGATE)
   r.box(0,1.183,.045,W+.008,.092,.066,gray,M.STONE)
   if(l&&a>55)for(let j=0;j<2;j++){
    let x=(j-.5)*W*.327
    r.box(x,1.008,.093,.523,.662,.084,pewter,M.METAL)
    r.front(x,.989,.14,.437,.554,iron,M.METAL)
    for(let i=0;i<11;i++)r.box(x,.735+i*.052,.15,.424,.027,.046,gray,M.METAL)
   }
  }else if(type==='office'||type==='shade'){
   const p=reveal(r,0,W,.491,4.436,.277,plaster,M.STONE)
   pane(p,0,W,.464,4.395,3,iron,23,l,0,3.11,.084)
   if(l){
    r.box(0,.303,-.143,W+.044,.443,.394,gray,M.STONE)
    r.box(0,4.617,-.143,W+.044,.438,.349,plaster,M.STUCCO)
    r.front(0,1.592,-.234,W-.04,2.185,0x434947,M.BLINDS)
   }
  }else{
   const lobby=type==='lobby',office=type==='entry'
   let dep=lobby?1.467:1.046
   const p=reveal(r,0,W,.155,4.317,dep,0xb0ada3,M.STONE)
   r.box(0,4.529,-dep*.497,W+.303,.566,dep+.17,plaster,M.STUCCO)
   p.box(0,2.328,-.119,W,.2+4.297,.15,bronzed,M.METAL)
   p.box(0,.141,dep*.497,W,.025,dep+.004,gray,M.STONE)
   if(lobby||office){
    let k=W-.278
    door(p,0,.021,min(2.346,k),3.557,black,l,lobby?'510':'',true,23,true)
    pane(p,0,W,3.549,4.249,2,black,23,l,.017,0,.046)
    if(lobby){
     for(let d of [-1,1]){
      pane(p,d*(W*.25+.588),(W-2.346)/2,.25,3.522,1,black,23,l,.017)
      r.box(d*W*.5,2.158,.091,.162,4.313,.144,black,M.METAL)
     }
     r.box(0,4.066,.105,W+.585,.318,.257,iron,M.METAL)
     sign(r,0,4.076,.246,1.896,.137,'510 EMERSON',paper,'Sans',552,7)
     r.sub(-W*.5+.045,-.333,-pi*.5).box(0,1.442,0,.384,.555,.176,silver,M.METAL)
    }
   }else{
    p.box(0,1.439,.013,W-.152,2.592,.085,0x4c5050,M.METAL)
    p.box(.642,1.134,.089,.166,.047,.097,silver,M.CHROME)
    for(let i=0;i<26;i++)p.front(0,2.457+i*.052,.069,W-.163,.025,iron,M.METAL)
   }
   if(l){
    p.pole(.019,.637,4.189,.09,.148,0xffe5c6,M.GLOW,.131,12)
    if(office)for(let d of [-1,1])r.pole(d*.988,-.266,.14,.829,.086,iron,M.METAL,.079,9)
   }
  }
  if(l&&a<54)barnLamp(q,len/2-.291,4.165,.026,l,0xf2ece2)
 }
}


export function fraser(b,rec,l){
 shell(b,rec,l,cream,M.BRICK,'ES')
 const U=new Frame(b,(w+e)*.5,s,pi)
 const E=new Frame(b,e,(s+n)*.5,-pi/2)
 const bays=[[3.854,1],[3.766,2],[3.766,2],[3.854,1]]
 upperBays(U,bays,l)
 upperBays(E,Array.from({length:14},(_,i)=>[(n-s)/14,i===0||i===13?1:2]),l)
 nodeFront(b,l)
 sideWindows(new Frame(b,e,0,-pi/2),b,l)
 // Return walls exposed behind the next block, above the back of
 // Exhibit 1. The taller roof continues over the Emerson office suites.
 const q=new Frame(b)
 q.box(-28.16,5.237,42.043,7.641,10.488,.238,buff,M.BRICK)
 q.box(-37.633,5.237,49.692,11.48,10.479,.263,buff,M.BRICK)
 q.box(-35.982,5.237,64.969,14.623,10.483,.391,buff,M.BRICK)
 gallery(b,l)
}
export function at180(x,z){
 if(z<s||z>n||x>e||x<w-5.34)return false
 if(z<=34.025)return x>=w&&z-s+e-x>=2*porch+gap
 if(z<=45.228)return x<=-14.807&&x>=-23.134
 return x>=-29.425
}
export function walls180(g){
 const f=new Frame(null)
 const rect=(X,Z,x,z,pad=.054)=>g.rect(f,(X+x)*.5,(Z+z)*.5,x-X,z-Z,pad)
 rect(w,s,e-gap-porch,s+.578)
 rect(w,s,w+.253,41.914)
 rect(e-.564,s+porch+gap,e,34.189)
 for(let [x,z] of [[-9.697,12.032],[-9.642,20.066],[-19.539,11.955]])g.rect(f,x,z,.891,.912,.046)
 rect(-14.894,33.834,e,45.423)
 rect(w,33.834,-23.031,42.097)
 rect(-31.98,41.921,-23.022,45.423)
 rect(-31.98,45.182,-29.304,n)
 rect(-43.361,49.545,-30.742,n+.441)
 rect(-30.891,n-.223,e,n+.449)
 rect(e-1.375,45.356,e,n)
 // Recessed paired glass doors. Allow the walker to pass under
 // the projecting corner of the building and around the pier.
 const q=corner(null)
 for(let d of [-1,1]){
  let [X,,Z]=q.p(d*passage/2,0,0)
  let [a,,b]=q.p(d*.5*q.len,0,0)
  g.wall(X,Z,a,b,.091)
  const [x,,z]=q.p(d*(passage/2-.008),0,-passage*.5)
  g.wall(X,Z,x,z,.076)
  const [u,,v]=q.p(d*(passage/2-.029),0,-passage*.5+.106)
  g.disc(u,v,.112)
 }
 roomSolids(g)
}

