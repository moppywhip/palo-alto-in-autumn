// University and Ramona, former First National Bank and its lower east wing.
// The two street fronts have independently measured offsets from the curb.
// Positive z in each frame faces out over the sidewalk.
import {Frame} from './mesh.js'
import {M,pi,TAU,sin,cos,tint,clamp,rng} from './palette.js'
import {bronze,iron,silver,paper,pane,reveal,course} from './millwork.js'
import {pic,textFit,sign} from './atlas.js'
import {entry,room,glazing,tablet,counter,displayCase,tracklights} from './display.js'
const X=94.51,Z=-11.539,D=41.894+Z,A=108.26-X,W=115.88-X
const ash=0xede6d8,ivory=0xfff7e8,lintel=0xd6ccbc,putty=0xb4aa94,inset=0x8a8170
const base=0xb2aa9b,travertine=0xc6bdb1,coal=0x353333,brass=0xb4874c,glass=0x443a34
const oldGold=0xdebd79,walnut=0x6f5341,coffee=0x3f3332,ochre=0xb54832,brassLit=0xffdaa3
const stepBase=.146,rise=.1786,stoop=stepBase+5*rise,porch=1.352,back=1.36,mid=A*.5
const bank=(b,y=0)=>new Frame(b,X,Z,0,y)
const ram=(b,y=0)=>new Frame(b,X,Z-D,pi/2,y)
export const stepHeight=(x,z)=>Math.abs(x-X-mid)<1.266&&z>Z-back-.1&&z<Z+porch+.095?
 stepBase+(stoop-stepBase)*clamp((Z+porch+.091-z)/(porch+.059)):null
export function steps251(g){
 const f=bank(null)
 for(let s of [-1,1])g.rect(f,1.15*s+mid,.711,.12,1.482,.073)

}
const medal=()=>pic('first national clipper',139,139,(g,w,h)=>{
 // Plaster relief of a sailboat, with a bead moulding and a corded rim.
 let c=69.5
 for(let [r,color] of [[68,'#b6ac98'],[64,'#f9f3e8'],[60,'#8b806e'],[56,'#d3cab5'],[51,'#ac9f86']]){
  g.beginPath();g.arc(c,c,r,0,TAU);g.fillStyle=color;g.fill()
 }
 for(let i=0;i<46;i++){
  g.fillStyle=i%2?'#fff4df':'#e4daca';g.beginPath()
  g.arc(c+59*cos(i*TAU/46),c+59*sin(i*TAU/46),2.43,0,TAU);g.fill()
 }
 g.strokeStyle='#edeadd';g.lineJoin='round';g.lineWidth=3
 for(let [x,b,y]of [[41,42,92],[66,25,92],[91,40,92]]){
  g.beginPath();g.moveTo(x,y);g.lineTo(x,b);g.stroke()
  g.fillStyle='#faf5e6';g.beginPath();g.moveTo(x,b);g.lineTo(x+14,b+6);g.lineTo(x,b+6);g.fill()
  for(let i=0;i<3;i++){
   let t=(78-b)/3,j=b+9+t*i
   g.beginPath();g.moveTo(x-9,j);g.lineTo(x+9,j-2);g.quadraticCurveTo(x+13,j+t/2,x+10,j+t-3);g.lineTo(x-10,j+t-2)
   g.quadraticCurveTo(x-6,j+t/2,x-9,j);g.fillStyle=i%2?'#f1e9d5':'#fff6e2';g.fill()
  }
 }
 g.fillStyle='#fff5dc';g.beginPath();g.moveTo(31,87);g.lineTo(114,87);g.lineTo(93,101);g.lineTo(46,101);g.fill()
 g.beginPath();for(let k=0;k<6;k++){let u=41+10*k;g.moveTo(u,106);g.quadraticCurveTo(u+4,100+8*(k%2),u+10,106)}g.stroke()
})
function capital(f,x,l){
 const v=f.sub(x,0)
 course(v,0,7.933,-.168,1.111,ash,[[.091,.057,.319],[.024,.059,.393],[-.057,.094,.353,.903]])
 v.box(0,7.569,-.094,1.037,.539,.412,lintel,M.STUCCO)
 if(!l)return
 for(let d of [-1,1]){
  v.disk(.406*d,7.738,.171,.138,.129,inset,M.STONE)
  v.disk(.406*d,7.738,.18,.116,.111,ivory,M.STONE)
  v.disk(.406*d,7.738,.19,.081,.082,lintel,M.STONE)
  v.disk(.406*d,7.738,.202,.047,.046,ash,M.STONE)
 }
 for(let row=0;row<2;row++)for(let j=0;j<5-row;j++){
  let x=(j-2+.5*row)*.212,y=7.293+.191*row
  const a=v.p(x,y,.13+row*.028),b=v.p(x,y+.211,.279)
  for(let s of [-1,1]){
   const c=v.p(x+s*.085,y+.167,.171)
   if(s>0)v.b.tri(a,c,b,ivory,M.STONE)
   else v.b.tri(a,b,c,ash,M.STONE)
  }
  v.ball(x,y+.203,.214,.053,ash,M.STONE,.051,.043,5)
 }
 v.disk(0,7.764,.226,.078,.078,ivory,M.STONE,9)
 course(v,0,7.287,.028,.941,ash,[[0,.049,.164],[-.058,.052,.132,.944]])
}
function pilaster(f,x,l){
 f.box(x,4.343,-.109,.891,5.894,.384,ash,M.STUCCO)
 f.box(x,1.529,-.123,.964,.147,.492,lintel,M.STONE)
 capital(f,x,l)
 if(l){
  for(let j=0;j<6;j++)f.front(x,1.867+j*.946,.085,.886,.011,0xaa9c87,M.STUCCO)
  for(let d of [-1,1])f.box(x+d*.444,4.463,.063,.026,5.692,.083,ivory,M.STUCCO)
 }
}
function crown(f,w,l,tile=true,capWest=false){
 const lap=capWest?.603:.027
 f.box(w/2,8.407,-.241,w,.978,.509,putty,M.STUCCO)
 course(f,w/2,8.066,-.023,w+.377,ash,[
  [-.061,.09,.172],[.031,.098,.202,.871],[.111,.037,.241],
  [.157,.072,.303],[.238,.094,.189],[.638,.067,.124,.93],
  [.74,.091,.212,.929],[.82,.066,.274],[1.129,.111,.828],[1.221,.082,.884,.971]])
 f.box((w-lap)/2,9.14,.292,w+lap+.18,.259,1.019,ash,M.STUCCO)
 const n=Math.round(w/.916)
 if(l){
  for(let i=0;i<n;i++){
   const x=w*(i+.5)/n
   f.box(x,8.942,.468,.182,.313,.638,ash,M.STONE)
   f.box(x,8.929,.266,.182,.499,.271,lintel,M.STONE)
   f.box(x,9.021,.532,.273,.068,.529,ash,M.STONE)
   f.box(x,8.863,.724,.104,.071,.174,ivory,M.STONE)
   f.box(x,8.745,.347,.091,.124,.14,ash,M.STUCCO)
   if(i+1<n)f.box(x+w/(2*n),8.997,.439,w/n-.391,.026,.471,putty,M.STUCCO)
  }
  for(let i=0;i<n*6;i++)f.box((i+.297)*w/(n*6),8.71,.157,.084,.132,.112,ash,M.STONE)
 }
 if(tile){
  const z=.798,d=1.987
  f.b.quad(f.p(-lap,9.322,z),f.p(w+.033,9.322,z),f.p(w+.033,9.985,z-d),f.p(-lap,9.985,z-d),ochre,M.TILE)
  if(l){
   const R=rng(w),N=Math.ceil((w+lap)/.217)
   for(let j=0;j<N;j++){
    const x=(j+.5)*(w+lap)/N-lap
    f.pipe([x,9.328,z+.017],[x,9.996,z-d],.082,tint(ochre,R.b(.721,1.223)),M.STUCCO,.091,7)
    f.disk(x,9.323,z+.049,.057,.064,coffee,M.MATTE,8)
   }
  }
 }else f.box(w/2,9.283,-.068,w,.131,1.784,travertine,M.STONE)
}


const marque=()=>pic('sun251',352,116,(c,w,h)=>{
 c.fillStyle='#fff';c.beginPath();c.arc(57,56,49,0,TAU);c.fill()
 c.globalCompositeOperation='destination-out'
 for(let j=0;j<13;j++){
  let a=j*pi/12
  c.beginPath();c.moveTo(57,78)
  for(let d of [-1,1])c.lineTo(57+62*cos(a+d*.033),78-62*sin(a+d*.033))
  c.fill()
 }
 c.fillRect(1,79,111,18)
 c.globalCompositeOperation='source-over'
 c.beginPath();c.moveTo(26,97);c.lineTo(56,48);c.lineTo(87,97);c.closePath();c.fill()
 textFit(c,'Fidelity',225,44,226,65,'Sans',849,'#fff',-6,true)
 textFit(c,'INVESTMENTS',225,94,218,22,'Sans',721,'#fff',16)
})
function bankName(q,l){
 for(let k=l?4:0;k>=0;k--)sign(q,k*.004,5.431-k*.012,.153-k*.041,2.013,.668,marque(),k?bronze:0xdcb968)
 if(l)for(let s of [-1,1]){
  q.pipe([s*.762,5.942,.007],[s*.762,5.953,.311],.016,iron,M.METAL)
  q.box(s*.762,5.949,.307,.281,.068,.124,bronze,M.METAL)
  q.box(s*.762,5.909,.284,.214,.021,.091,brassLit,M.GLOW)
 }
}
function mainSteps(q,w,l){
 // Five shallow concrete steps. Keep the rail ends anchored to the
 // projecting cheeks and leave the whole central flight walkable.
 for(let i=0;i<5;i++){
  let h=stepBase+rise*(i+1),u=porch*(1-(i+.5)/5)
  q.box(0,h*.5,u,w,h,porch*.2,travertine,M.TRAVERTINE)
  q.box(0,h-.029,u+.137,w,.053,.042,lintel,M.STONE)
  q.box(0,h+.002,u+.094,w*.994,.009,.028,0x574a43,M.FABRIC)
 }
 // The recessed doorway already supplies the finished landing.
 q.box(0,stoop*.5,-back/2,w,stoop,back,travertine,M.TRAVERTINE,46)
 const p=reveal(q,0,w,stoop,4.773,back,ivory)
 entry(p,0,0,1.27,4.76,ash,l,'',false,3.436,stoop)
 for(let d of [-1,1]){
  const dx=d*1.102
  glazing(p,d*(w*.5+.635)*.5,w/2-.635,stoop,4.759,1,ash,l,0,3.436,.077,.553)
  let u=q.sub(dx,0)
  u.box(0,.603,.666,.176,1.209,1.371,base,M.TRAVERTINE)
  u.box(0,1.196,.677,.201,.062,1.451,travertine,M.STONE)
  u.pipe([0,1.271,1.437],[0,1.932,.226],.032,iron,M.METAL)
  u.pipe([0,1.931,.226],[0,1.931,-.051],.032,iron,M.METAL)
  u.pole(0,1.424,.788,.484,.031,iron,M.METAL)
  u.pipe([0,.808,1.43],[0,.806,1.321],.031,iron,M.METAL)
  if(l){
   q.box(1.586*d,1.876,.117,.546,.361,.057,brass,M.METAL)
   q.box(1.586*d,1.878,.159,.509,.314,.046,oldGold,M.METAL)
   sign(q,1.586*d,1.875,.191,.443,.169,marque(),walnut)
   lamp(q,1.538*d,3.611)
  }
 }
 q.box(0,4.682,-.685,w,.124,1.414,walnut,M.PLANK)
 if(l){
  sign(p,0,3.229,.091,.331,.113,'251',paper,'Sans',643,11)
  sign(p,.025,2.337,.062,.583,.203,marque(),paper)
  p.box(0,3.51,-.031,w+.018,.154,.19,lintel,M.METAL)
  p.box(0,1.209,.045,1.253,.294,.062,ash,M.METAL)
  for(let s of [-1,1])p.box(.531*s,2.252,.071,.111,2.342,.081,ash,M.METAL)
  for(let [y,m] of [[1.963,'INVESTOR CENTER'],[1.859,'251 University Avenue'],[1.783,'Palo Alto, CA 94301']])sign(p,0,y,.067,.491,.062,m,paper,'Sans',538)

  p.pole(0,.748,4.524,.11,.135,bronze,M.METAL)
  p.pole(0,.748,4.507,.03,.109,0xffe1aa,M.GLOW)
  p.flat(0,stoop+.005,.702,w*.906,.838,0x40403f,M.FABRIC)
 }
}
function lamp(q,x,y){
 q.box(x,y,.124,.177,.456,.099,bronze,M.METAL)
 q.pipe([x,y-.156,.128],[x,y-.156,.465],.029,iron,M.METAL)
 q.pole(x,.365,y-.254,.224,.047,iron,M.METAL,.096,7)
 q.ball(x,y+.168,.365,.147,brassLit,M.GLOW,.235,.147,8)
 q.pole(x,.365,y+.298,.098,.156,bronze,M.METAL,.079,8)
 q.pole(x,.365,y+.384,.084,.045,iron,M.METAL,.019,7)
 for(let i=0;i<6;i++){
  let a=i*pi/3
  q.pole(x+.138*cos(a),.365+.138*sin(a),y-.006,.369,.011,iron,M.METAL,.008,5)
 }
}
function groundSash(q,w,l,isFront){
 const z=-.264
 q.box(0,.801,-.141,w,1.61,.413,base,M.TRAVERTINE)
 q.box(0,1.568,-.064,w+.11,.163,.431,travertine,M.TRAVERTINE)
 const v=reveal(q,0,w,1.627,4.939,-z,ash)
 let n=w>1.168?5:2
 glazing(v,0,w,1.622,4.922,n,coal,l,0,2.862,.037,.792)
 for(let y of [1.668,3.671,4.512])v.box(0,y,0,w,.043,.085,iron,M.METAL)
 if(l){
  v.box(0,4.822,-.256,w,.209,.185,walnut,M.PLANK)
  v.box(0,4.704,-.291,w-.013,.026,.063,brassLit,M.GLOW)
  if(w>1.201){
   for(let j=0;j<14;j++)v.box(0,4.681-.052*j,-.228,w,.049,.07,0xd6c6a7,M.FABRIC)
   if(isFront){
    v.front(0,2.181,.019,w-.091,.889,ivory,M.SIGN,pic('frost251',179,74,(c,w,h)=>{
     c.fillStyle='#fdfafb99';c.fillRect(0,0,w,h)
     textFit(c,'Fidelity',89,36,116,27,'Sans',768,'#27643b',-5,true)
    }))
   }
  }
 }
}
function bankSide(q,span,posts,l,university){
 crown(q,span,l,true,university)
 // The small end bays have just two lights. Each tall window sits
 // behind the projecting pilaster, with a recessed spandrel panel.
 for(let i=0;i<posts.length-1;i++){
  const a=posts[i],b=posts[i+1],w=b-a-.87,x=(a+b)/2
  const p=q.sub(x,0)
  p.box(0,5.424,-.131,w+.032,1.109,.246,putty,M.STUCCO)
  for(let y of [4.87,5.962,7.984])p.box(0,y,-.117,w+.044,.135,.345,lintel,M.STONE)
  let v=reveal(p,0,w,6.01,7.95,.274,lintel)
  pane(v,0,w,6.01,7.949,w<1.12?1:2,glass,M.GLASS,l,0,0,.069,0x594c3b)
  const door=university&&i===2,alley=!university&&i===0
  if(door||(!university&&i===posts.length-3))bankName(p,l)
  if(door)mainSteps(p,w,l)
  else if(alley)sideDoor(p,w,l)
  else groundSash(p,w,l,university)
  if(l&&i%3===0){
   p.disk(0,8.504,.097,.214,.214,ivory,M.STONE,16)
   sign(p,0,8.504,.111,.451,.451,medal(),paper)
  }
 }
 for(let u of posts)pilaster(q,u,l)
 for(let [a,b]of [[0,posts[0]],[posts.at(-1),span]]){
  q.box((a+b)/2,4.041,-.255,b-a,8.076,.504,ash,M.STUCCO)
  q.box((a+b)/2,.784,-.058,b-a,1.582,.221,base,M.TRAVERTINE)
 }
 for(let u of posts)q.box(u,.804,-.152,.928,1.611,.497,base,M.TRAVERTINE)
}


function sideDoor(q,w,l){
 const v=reveal(q,0,w,.163,4.941,.472,ash)
 entry(v,0,0,1.124,4.911,bronze,l,'',false,2.638)
 for(let d of [-1,1]){
  const a=(w-1.124)/2
  glazing(v,d*(w+1.124)*.25,a,.166,4.911,1,bronze,l,0,2.638)
 }
 q.box(0,4.232,-.223,w,.082,.419,bronze,M.METAL)
 q.box(0,3.62,-.319,w,1.176,.172,putty,M.STUCCO)
 // Bowed entrance canopy, with a pair of curved metal struts.
 const R=w*.5+.244
 for(let i=0;i<15;i++){
  const A=(t,u,d=0)=>q.p((R-d)*cos(t*pi/15),2.97+(.699-d)*sin(t*pi/15),u)
  q.b.quad(A(i,.016),A(i+1,.016),A(i+1,1.202),A(i,1.202),0x69625a,M.METAL)
  q.b.quad(A(i,1.202,.019),A(i+1,1.202,.019),A(i+1,.016,.019),A(i,.016,.019),0xb5ae9e,M.METAL)
  q.b.quad(A(i,1.202),A(i+1,1.202),A(i+1,1.202,.019),A(i,1.202,.019),iron,M.METAL)
  if(l)for(let z of [.018,.614,1.205])q.b.tube(A(i,z),A(i+1,z),.034,.034,iron,M.METAL,7,true)
 }
 for(let s of [-1,1]){
  q.box(R*s,2.943,.601,.084,.083,1.231,iron,M.METAL)
  q.pipe([R*s,2.526,0],[R*s,2.972,1.011],.029,iron,M.METAL)
 }
}
function offices(q,l){
 q.box(A*.5,1.017,-D*.5,A-.224,.067,D-.198,0xb59b76,M.MAPLE)
 q.box(A*.5,4.778,-D*.5,A-.405,.211,D-.622,0xbeb5a4,M.STUCCO)
 q.box(A-.151,2.406,-D*.5,.217,4.821,D-.464,putty,M.STUCCO)
 q.box(3.144,2.316,-16.989,.189,4.642,D-5.942,0x9a8171,M.PLANK)
 q.box(8.483,2.647,-6.866,10.534,3.869,.301,0xb5a58a,M.STUCCO)
 q.box(8.428,2.42,-6.658,5.438,2.674,.122,0x5a6953,M.STUCCO)
 sign(q,9.854,3.223,-6.557,1.935,.739,marque(),whiteGold)
 if(!l)return
 counter(q.sub(8.379,-4.848,0,stoop),4.368,1.048,.986,walnut,ash)
 for(let x of [7.583,9.254])tablet(q,x,-4.793,2.108,l)
 for(let j=0;j<7;j++){
  let p=q.sub(1.92,-3.193-j*3.538,pi/2,stoop)
  p.box(0,.803,0,1.936,.073,.847,putty,M.MAPLE)
  p.box(.073,1.185,.08,.556,.374,.074,coal,M.METAL)
  p.box(0,1.046,.08,.065,.417,.046,bronze,M.METAL)
  p.box(0,.496,-.882,.526,.12,.534,walnut,M.FABRIC)
  p.box(0,.693,-1.114,.526,.664,.087,walnut,M.FABRIC)
  for(let d of [-1,1])p.box(d*.826,.386,0,.072,.78,.625,walnut,M.PLANK)
  p.box(1.401,1.527,0,.119,3.176,2.574,0x9b896b,M.STUCCO)
  p.box(0,3.579,0,1.141,.083,.738,0xffe9c1,M.GLOW)
 }
 for(let j=0;j<4;j++){
  let t=2.416+j*2.676
  q.box(t,4.594,-3.139,.626,.113,1.473,0xffdca6,M.GLOW)
 }
}
const whiteGold=0xffecbf
function necklace(q,n){
 // Leather necklace bust with a chain, and matching brass pendant.
 const ivory=n%3?0xede3ce:0x373232
 q.box(0,.014,0,.247,.027,.161,coffee,M.PLANK)
 q.ball(0,.148,0,.139,ivory,M.FABRIC,.135,.082,9)
 q.pole(0,0,.191,.121,.102,ivory,M.FABRIC,.083,9)
 q.pole(0,0,.296,.012,.085,bronze,M.METAL,.086,9)
 for(let u of [-1,1]){
  q.pipe([u*.101,.249,.064],[u*.066,.202,.084],.005,oldGold,M.METAL,.005,5)
  q.pipe([u*.066,.202,.084],[0,.151,.087],.005,oldGold,M.METAL,.005,5)
 }
 q.disk(0,.137,.091,.024,.026,oldGold,M.METAL,8)
 q.disk(0,.136,.093,.017,.017,[0x29585c,0xfcd898,0x8e2937][n%3],M.CHROME,7)
}
function arnoldi(q,l){
 const w=W-A,v=q.sub(w/2,0),x=w*.5
 // Low eave continues the dentil course but drops behind the bank tiles.
 q.box(x,6.923,-.266,w,3.432,.516,lintel,M.STUCCO)
 course(q,x,8.371,.011,w+.112,lintel,[[-.193,.158,.133],[-.052,.072,.154],[.127,.211,.279],[.302,.113,.356],[.448,.173,.601]])
 for(let k=0;k<4;k++){
  let u=(k-1.5)*1.544
  v.box(u,6.614,.071,1.578,2.329,.174,ash,M.STUCCO)
  pane(v,u,1.327,5.731,7.734,1,bronze,M.GLASS,l,.174,0,.114,0x47443d)
 }
 v.box(0,5.427,.098,w-.523,.126,.261,ash,M.STONE)
 if(l)for(let j=0;j<39;j++)v.box((j-19)*.194,8.664,.249,.094,.207,.219,ash,M.STONE)
 v.box(0,4.611,-.149,w,1.28,.321,ash,M.STUCCO)
 for(let s of [-1,1])v.box(3.476*s,2.426,-.198,.673,4.853,.521,ash,M.STUCCO)
 course(v,0,5.023,-.042,w+.026,lintel,[[.141,.089,.236],[.055,.106,.203],[.334,.212,.104]])
 for(let j=l?3:0;j>=0;j--)sign(v,.016+j*.001,4.534-j*.004,.101-j*.021,5.961,.541,'ARNOLDI JEWELERS',j?coffee:0xaa894e,'Fraunces',620,3,false,true)
 const a=reveal(v,0,6.318,.147,4.105,.379,putty)
 entry(a,0,-1.014,1.193,4.038,bronze,l,'255',false,2.733)
 for(let s of [-1,1]){
  let u=1.883*s
  glazing(a,u,2.534,.494,4.041,1,bronze,l,0,3.184,.079,.431)
  a.box(u,.299,-.127,2.576,.415,.386,coffee,M.STONE)
  a.box(s*.626,2.27,-.491,.053,3.507,1.044,bronze,M.METAL)
  a.box(u,1.004,-.614,2.471,1.037,.981,0x644c43,M.PLANK)
  a.box(u,1.477,-.602,2.461,.126,.941,lintel,M.FABRIC)
  if(l){
   displayCase(a,u,-.449,2.344,.693,.691,1.553,l,brass)
   for(let i=-2;i<=2;i++){
    let p=a.sub(u+.44*i,-.452,i*-.113,1.584)
    necklace(p,i+2)
    p.box(.032,.085,.197,.106,.053,.009,ash,M.FABRIC)
   }
   tracklights(a,u,-.662,3.912,2.542,6,l)
  }
 }
 room(v,w-.422,4.052,10.525,0xd0b28e,travertine,ash,.169,.388)
 if(l){
  for(let j=0;j<3;j++){
   const x=(j-1)*2.213
   displayCase(v,x,-6.115,2.077,.537,.701,.886,l,brass)
   v.box(x,.522,-6.115,2.094,.79,.741,walnut,M.PLANK)
   tracklights(v,x,-4.707,3.888,2.87,4,l)
  }
  sign(v,0,2.77,-10.879,3.782,.546,'Arnoldi',oldGold,'Script',400,0,true)
 }
}


export function bank251(b,r,l){
 const f=bank(b),v=ram(b)
 const half=mid
 bankSide(f,A,[.516,half-4.728,half-1.593,half+1.593,half+4.728,A-.516],l,true)
 bankSide(v,D,[.507,3.774,7.021,8.837,12.091,15.318,18.644,21.911,25.118,28.303,D-.591],l,false)
 offices(f,l)
 arnoldi(f.sub(A,.062),l)
 // Two main levels, lighter rear shop roof, tile ridge returns behind parapet.
 f.box(A*.5,6.378,-D/2,A-.861,3.168,D-.868,putty,M.STUCCO)
 f.box(A*.5,8.725,-D/2,A-.46,1.262,D-.426,0xafa799,M.ROOF)
 f.box(A-.083,9.298,-D/2,.111,1.351,D-.142,putty,M.STUCCO)
 f.box((A+W)/2,7.699,-13.91,W-A,1.581,27.217,0xb9b1a1,M.ROOF)
 f.box((A+W)/2,6.244,-D+2.711,W-A,1.617,5.432,0xb3a693,M.ROOF)
 f.box(W-.116,3.611,-D*.5,.239,7.232,D-.065,putty,M.STUCCO)
 const g=f.sub(W,-D,pi)
 g.box(W/2,3.541,-.116,W,7.106,.232,putty,M.STUCCO)
 g.box(13.751,7.751,-.107,13.438,2.078,.229,ash,M.STUCCO)
 g.box(13.76,7.406,.066,13.461,.192,.226,lintel,M.STONE)
 g.box(3.81,5.439,.063,7.059,.158,.226,lintel,M.STONE)
 if(l){
  for(let j=0;j<6;j++){
   let x=j*3.104+3.107
   pane(g,x,1.926,3.617,5.039,3,bronze,M.GLASS,l,.064,4.57,.06,0x503f39)
   g.box(x,1.442,.092,1.221,2.662,.192,bronze,M.METAL)
   g.box(x,2.746,.193,1.513,.128,.457,coffee,M.METAL)
  }
  for(let k=0;k<4;k++){
   f.box(3.935+k*2.539,9.587,-19.878,1.673,.983,1.234,0xa09c90,M.METAL)
   f.pole(3.935+k*2.539,-19.878,10.054,.132,.433,iron,M.METAL,.481,12)
  }
 }
}

