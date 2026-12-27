
// A pair of limestone second-floor openings share each bay with the braced
// shade above and one broad storefront below them.
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {Frame} from './mesh.js'
import {paper,silver,iron,pane,door} from './millwork.js'
import {pic,sign,textFit} from './atlas.js'
import {glazing,glass,entry,tracklights,displayCase,counter,tablet} from './display.js'
import {openings,sides,letters,twoTop} from './eastMasonry.js'
import {bush,pots} from './garden.js'
import {chair} from './props.js'

const ochre=0xd9c3a1,reveal=0xc9b28f,frame=0x665f57,metal=0x968f83,gray=0x485253,pewter=0x949b97
const dark=0x2e302e,pink=0xf4acba,wood=0x906342,fog=0xe0d5c6
const x0=562.911,z0=11.529,step=6.973,w=step*5,corner=x0-w
const low=4.231,high=9.133,crown=13.488,ground=.153

function floorTwo(f,l,n,dx,full=false){
 const width=dx*n,R=rng(f.z+5.223*f.x)
 if(full){
  // Continuous glazing folds round both ends of the building.
  pane(f,width*.5,width,low+.191,high+.03,n*3,gray,23,l,-.027,low+1.111,.057,0xb3bdbe)
  f.box(width/2,low+.143,-.036,width+.01,.442,.234,metal,M.METAL)
  f.box(width/2,high-.033,.045,width+.092,.139,.253,pewter,M.METAL)
  for(let j=0;j<=n;j++)f.box(j*dx,(low+high)/2,.036,.089,high-low,.173,gray,M.METAL)
 }else{
  const windows=[]
  for(let j=0;j<2*n;j++){
   const u=dx/2*j,k=.379
   windows.push([u+k,u+dx/2-k,5.646,8.377,.228])
  }
  for(let q of openings(f,width,low,high,ochre,M.LIMESTONE,windows)){
   pane(q,0,q.w,q.s,q.h,2,frame,23,l,.005,6.414,.073,tint(0x9ba7a8,R.b(.873,1.187)))
   q.box(0,q.s-.057,.144,q.w+.046,.083,.347,reveal,M.LIMESTONE)
   if(l){
    q.box(0,q.h+.041,.025,q.w,.061,.104,0x5f594f,M.METAL)
    q.box(0,q.s+.058,.149,q.w-.076,.021,.083,0xb8b5af,M.CHROME)
   }
  }
  for(let j=0;j<=n;j++)f.front(dx*j,(low+high)/2,.012,.023,high-low,reveal,M.CONCRETE)
  for(let y of [low+.873,high-.053])f.front(width/2,y,.018,width,.029,0xb29e80,M.CONCRETE)
 }
}
function clerestory(f,l,n,dx,depth=1.812){
 const width=dx*n,R=rng(f.x+f.z)
 f.box(width/2,high-.029,-.007,width+.022,.083,.126,0xb8a58d,M.METAL)
 for(let i=0;i<n;i++){
  let x=(i+.5)*dx
  pane(f,x,dx-.148,high,crown-.255,4,gray,23,l,-.192,11.977,.082,tint(0x809398,R.b(.933,1.158)))
  for(let s of sides)f.box(x+s*(dx/2-.081),(high+crown)/2,-.039,.172,crown-high,.414,frame,M.METAL)
  if(l)for(let j=0;j<4;j++){
   let u=x+(j-1.5)*dx/4
   f.box(u,12.52,-.089,.058,.979,.166,metal,M.METAL,29)
   if(l===2&&R()<.317){
    const h=R.b(.321,1.197)
    f.front(u,11.929-h*.5,-.128,dx/4-.121,h,0x9f978a,M.BLINDS)
   }
  }
 }
 f.box(width/2,crown-.201,-.054,width+.301,.414,.354,metal,M.METAL)
 f.box(width/2,11.984,.065,width+.047,.105,.198,pewter,M.METAL)
 f.box(width/2,12.717,depth,width+.427,.172,.188,frame,M.METAL)
 f.box(width/2,12.812,depth+.048,width+.547,.069,.291,metal,M.METAL)
 for(let j=0;j<=n;j++){
  const a=f.sub(j*dx,0)
  a.box(0,12.659,depth/2,.181,.204,depth+.134,pewter,M.METAL)
  if(l)for(let s of sides){
   const u=s*.093
   a.beam([u,11.051,.123],[u,12.617,depth-.184],.088,.061,pewter,M.METAL)
   a.beam([u,10.213,.089],[u,12.481,.444],.098,.051,metal,M.METAL)
   a.box(u,11.152,.132,.138,.289,.135,frame,M.METAL)
  }
 }
 if(l)for(let i=0;i<n;i++)for(let j=1;j<=13;j++){
  const u=dx*(i+j/14)
  f.box(u,12.684,depth/2,.297,.088,depth-.072,j%2?metal:pewter,M.METAL)
 }
}
function column(f,u,l){
 f.box(u,2.051,-.445,.652,4.035,.924,ochre,M.LIMESTONE)
 f.box(u,.228,-.445,.685,.252,.978,reveal,M.LIMESTONE)
 f.box(u,4.123,-.367,.631,.225,.734,0xb59f83,M.LIMESTONE)
 if(l===2){
  for(let x of [u-.275,u+.275])f.front(x,2.063,.024,.018,3.439,0xd9c4a7)
  for(let y of [1.234,3.271])f.front(u,y,.029,.619,.017,0xbcaa92)
 }
}
function eyebrow(f,l,n,dx){
 let width=n*dx
 f.box(width/2,3.979,-.367,width,.524,.569,0x383934,M.METAL)
 f.box(width/2,3.797,.394,width+.073,.051,1.121,0x827968,M.METAL)
 f.box(width/2,3.8,.956,width+.112,.077,.091,pewter,M.METAL)
 if(l)for(let j=0;j<=n*2;j++){
  let u=(j+.052)*dx/2
  f.pipe([u,4.219,-.026],[u,3.804,.862],.02,silver,M.CHROME,.02,6)
  f.box(u,3.756,.421,.052,.066,.953,frame,M.METAL)
 }
}

function onTheGlass(){
 return pic('east:joe-stamp',186,186,(g,w,h)=>{
  g.fillStyle='#f0b3bd'
  g.beginPath();g.arc(93,93,91,0,TAU);g.fill()
  g.fillStyle='#281f25'
  g.beginPath();g.arc(93,93,59,0,TAU);g.fill()
  textFit(g,'JOE',93,79,73,37,'Sans',780,'#f4bac3',3)
  textFit(g,'& THE',93,103,57,13,'Sans',640,'#f4bac3',6)
  textFit(g,'JUICE',93,122,78,16,'Sans',644,'#f4bac3',5)
  for(let i=0;i<24;i++){
   const a=i*pi/12
   g.beginPath();g.arc(93+74*cos(a),93+74*sin(a),2.4,0,TAU);g.fill()
  }
 })
}

function juiceMenu(i){
 return pic('east:juice-board-'+i,218,145,(g,w,h)=>{
  g.fillStyle=i===1?'#f3bcc9':'#2b2623';g.fillRect(0,0,w,h)
  const txt=i===1?'#362925':'#f6eddc'
  const heading=['JUICES','SHAKES','SANDWICHES'][i]
  textFit(g,heading,108,21,172,18,'Sans',715,txt,4)
  g.fillStyle=txt
  g.fillRect(11,34,196,1.26)
  for(let row=0;row<7;row++){
   g.fillRect(13,45+row*14,55+(row%4)*16,3.1)
   g.fillRect(174,45+row*14,29,3.1)
   g.fillRect(13,51+row*14,117+(row%3)*11,1.31)
  }
 })
}
function takeAway(f,x,z,y,l,a=0){
 let v=f.sub(x,z,a)
 v.pole(0,0,y,.157,.047,pink,M.STONE,.068,9)
 v.pole(0,0,y+.159,.021,.071,dark,M.METAL,.068,9)
 if(l===2){
  v.disk(0,y+.084,.061,.034,.033,dark,M.METAL)
  v.pipe([0,y+.133,0],[.044,y+.274,0],.006,paper,M.METAL,.006,5)
 }
}


const tablePlan=[
 // Rounded two-tops, then two high communal tables. Distances are local to
 // the 508 frontage so the same transforms can place the seated patrons.
 [2.067,-1.631,.183],[5.116,-1.887,-.159],[8.849,-1.611,.039],
 [11.724,-1.659,.219],[14.652,-1.631,-.081],[21.719,-1.468,.025],
 [24.791,-1.646,-.243],[2.763,-5.86,-.069],[5.697,-5.682,.254],[25.673,-5.527,.034]
]
const coffee=new Set([1,2,5,6,7])
function juiceTables(f,l,dine){
 for(let [i,[x,z,a]] of tablePlan.entries()){
  const q=f.sub(x,z,a,ground)
  if(dine){
   if(i===1||i===2||i===5||i===7||i===8||i===9){
    for(let s of sides){
     if(s<0&&(i===1||i===5))continue
     dine(q.sub(s*.56,.027,s*pi/2),[22,29,25,26,31,35,27][(s+2*i+2)%7])
    }
   }
   continue
  }
  twoTop(q,l,i%3===0?0x47424a:0x52403b,0x885431,false)
  if(l===2&&coffee.has(i))takeAway(q,.145,.031,.795,l)
 }
 if(dine||!l)return
 for(let [x,z] of [[4.641,-3.845],[23.749,-3.737]]){
  let q=f.sub(x,z)
  q.pole(0,0,1.105,.068,.804,wood,M.PLANK,.81,19)
  for(let i=0;i<5;i++){
   const a=i*TAU/5
   const seat=q.sub(1.046*cos(a),1.046*sin(a),a+pi/2)
   seat.pole(0,0,.895,.064,.176,0x5c3a2b,M.PLANK,.179,10)
   for(let s of sides)for(let t of sides)seat.beam([s*.1,.889,t*.091],[s*.137,ground,t*.134],.024,.026,iron,M.METAL)
   q.pole(.483*cos(a),.483*sin(a),ground,.987,.027,iron,M.METAL,.027,7)
  }
  takeAway(q,.321,.331,1.178,l)
 }
}
function orb(f,x,z,l){
 f.pole(x,z,2.332,1.416,.01,dark,M.METAL,.01,6)
 f.pole(x,z,2.602,.233,.057,0x532d1b,M.METAL,.046,6)
 f.ball(x,2.453,z,.346,0xc4794e,M.CHROME,.348,.345,l===2?16:9)
 f.pole(x,z,2.16,.042,.178,0xffbd78,M.GLOW,.152,12)
}
function pendants(f,l){
 for(let i=0;i<5;i++){
  const x=9.226+i*2.242
  f.pole(x,-5.266,2.468,1.358,.01,dark,M.METAL,.01,6)
  for(let j=0;j<4;j++){
   f.pole(x,-5.266,2.296+j*.057,.058,.245*cos(j*pi/9),dark,M.METAL,.245*cos((j+1)*pi/9),l===2?13:8)
  }
  f.pole(x,-5.266,2.288,.019,.216,0xfadaad,M.GLOW,.214,12)
 }
 for(let x of [4.641,23.749])orb(f,x,-3.737,l)
}
function bar(f,l){
 const x=13.772,w=12.386
 f.box(x,2.383,-7.172,w+.551,1.798,.538,0xb6a492,M.TILE)
 f.box(x,3.583,-6.017,w+1.343,.422,3.588,paper,M.STUCCO)
 f.box(x,.725,-6.743,w,.981,1.078,0x64584b,M.METAL)
 for(let j=0;j<3;j++){
  const u=x+(j-1)*1.884
  f.box(u,2.479,-6.788,1.875,1.247,.128,dark,M.METAL)
  sign(f,u,2.477,-6.709,1.804,1.179,juiceMenu(j),paper,'Sans',500,0,true)
 }
 counter(f.sub(x,-4.885),w,1.122,1.104,0x383632,0xada093,M.METAL)
 sign(f,x-4.701,.728,-4.32,2.046,.199,'JOE & THE JUICE',paper,'Sans',532,1,true)
 if(!l)return
 for(let i=0;i<35;i++)f.front(x-w/2+(i+1)*w/36,.604,-4.319,.013,.741,0x191818,M.METAL)
 tablet(f,x-4.442,-4.54,1.134,l)
 tablet(f,x-5.269,-4.573,1.134,l,1)
 for(let x0 of [9.821,19.126]){
  f.box(x0,1.395,-5.081,1.115,.466,.597,iron,M.METAL)
  f.box(x0,1.487,-5.077,1.181,.258,.651,silver,M.CHROME)
  for(let i=-1;i<=1;i++){
   f.pole(x0+i*.317,-4.727,1.349,.114,.052,silver,M.CHROME,.075,7)
   f.box(x0+i*.317,1.337,-4.597,.051,.047,.211,dark,M.METAL)
   f.pole(x0+i*.318,-4.987,1.637,.122,.046,pink,M.STONE,.064,8)
  }
 }
 displayCase(f,14.132,-4.875,6.537,.744,.758,1.119,l,0x8e8377)
 glass(f,14.117,6.488,1.131,1.833,-4.47,.129)
 const R=rng(508)
 for(let j=0;j<14;j++){
  let x=11.345+.405*j
  let c=R.pick([0xd06e2a,0x75a853,0x673239,0xc94448,0xffaf35,0xd45724])
  f.box(x,1.21,-4.798,.362,.097,.411,wood,M.PLANK)
  for(let i=0;i<(l===2?6:2);i++){
   f.ball(x+i%2*.147-.08,1.319+Math.floor(i/2)*.144,-4.719,.089,c,M.STONE,.092,.085,5)
  }
  f.front(x,1.24,-4.578,.127,.059,paper)
 }
 for(let i=0;i<7;i++)takeAway(f,x-2.221+.743*i,-4.732,1.892,l)
 if(l===2)for(let j=0;j<3;j++){
  let x=17.264+j*.426
  f.pole(x,-6.51,1.161,.178,.097,iron,M.METAL,.122,7)
  f.pole(x,-6.51,1.339,.365,.094,[0x9db555,0xe17855,0xe7b753][j],M.GLASS,.117,8)
  f.pole(x,-6.51,1.701,.034,.12,dark,M.METAL,.119,9)
 }
 pendants(f,l)
}
function joes(f,l){
 const R=rng(857)
 // Curtain corners at both ends are visible through the windows. Black
 // mechanical services under the high ceiling, then a lower white soffit.
 f.box(2*step,.107,-4.107,4*step,.091,7.469,0xbeaba0,M.TERRAZZO)
 f.box(2*step,3.964,-4.043,4*step,.166,7.819,dark,M.METAL)
 f.front(2*step,2.016,-7.778,4*step,3.874,0xeddbca,M.STUCCO)
 f.sub(4*step,-3.952,pi/2).front(0,2,0,7.741,3.842,0xe2d5c0,M.STUCCO)
 if(l){
  for(let z of [-2.788,-3.853])f.pipe([.35,3.583,z],[4*step-.354,3.583,z],.117,iron,M.METAL,.117,8)
  for(let j=0;j<=21;j++)f.box(.546+j*1.211,3.844,-4.242,.079,.173,6.881,iron,M.METAL)
  for(let z of [-1.63,-4.449]){
   tracklights(f,13.873,z,3.487,25.156,17,l,z<-3?paper:iron)
  }
  for(let x of [.904,6.47,12.151,15.589,21.007,26.831]){
   f.pole(x,-.985,.172,.397,.183,0x493f37,M.STONE,.24,9)
   f.pole(x,-.985,.543,1.15,.037,0x715948,M.BARK,.022,6)
   for(let j=0;j<3;j++)bush(f,x,.831+.383*j,-.985,.328,.511,0x557237,R,l)
  }
 }
 bar(f,l)
 juiceTables(f,l)
 const aperture=step-.624
 for(let i=0;i<4;i++){
  const x=step*(i+.5)
  if(i===2){
   entry(f,x,-.935,2.576,3.683,dark,l,'508',true,2.612,.164,true)
   for(let s of sides)glazing(f,x+s*(aperture+2.576)/4,(aperture-2.576)/2,.164,3.683,1,dark,l,-.935,2.761,.047,.412)
   f.box(x,3.371,-.366,3.758,.071,.096,dark,M.METAL)
   if(l)for(let s of sides)f.pole(x+s*1.444,-.328,3.421,.437,.012,iron,M.METAL,.012,5)
   letters(f,x,3.393,-.228,3.386,.309,'JOE & THE JUICE',0xffdae2,'Sans',554,2,true)
   pots(f,x+2.802,-.383,R,l,.883)
  }else glazing(f,x,aperture,.154,3.734,3,gray,l,-.851,2.764,.041,.419)
  if(i===3)sign(f,x-1.765,1.842,-.793,.801,.801,onTheGlass())
 }
}


const arcade=519.882,cowperZ=13.393,end=34.579,sw=(end-cowperZ)/3
function workspace(f,l){
 // A transparent corner, recessed behind the limestone street columns.
 const width=step-.632,r=f.sub(4.5*step,-.882),R=rng(18)
 glazing(r,0,width,.162,3.692,3,gray,l,0,2.697,.049,.33)
 r.box(0,.109,-3.247,width,.088,6.611,0xb29f91,M.TERRAZZO)
 r.front(0,1.978,-6.493,width,3.689,0xba9777,M.PLANK)
 r.sub(-width/2,-3.32,-pi/2).front(0,1.899,0,6.656,3.731,0xbd9f7e,M.MAPLE)
 r.box(0,1.922,-6.36,3.445,2.917,.16,0x91482d,M.PLANK)
 letters(r,0,2.189,-6.232,1.925,.496,'Accel',paper,'Sans',751,0)
 counter(r.sub(0,-4.83),3.761,1.207,.857,0xa86546,0xefe1c6,M.PLANK)
 if(!l)return
 tablet(r,.218,-4.73,1.207,l)
 for(let s of sides){
  pots(r,s*2.393,-4.242,R,l,1.171)
  tracklights(r,s*1.531,-2.512,3.533,2.823,3,l)
 }
}
function terrace(q,l,width){
 // The upper canopy on Cowper is a terrace railing and clear setback
 // glazing instead of the Avenue's continuous third-storey curtain wall.
 const dx=width/3
 q.box(width/2,9.142,-1.266,width,.243,3.072,reveal,M.LIMESTONE)
 pane(q,width/2,width,9.226,crown-.27,12,frame,23,l,-2.366,12.05,.089,0x8d8983)
 for(let i=0;i<=3;i++){
  const a=q.sub(dx*i,0)
  a.box(0,8.631,-.172,.242,8.288,.251,gray,M.METAL)
  for(let s of sides){
   a.beam([0,9.865,-.161],[s*1.291,12.752,-.161],.081,.098,metal,M.METAL)
   a.beam([0,9.815,-.122],[0,12.687,1.544],.09,.112,metal,M.METAL)
  }
  a.box(0,12.691,-.412,.196,.236,4.218,metal,M.METAL)
 }
 q.box(width/2,12.747,1.618,width+.412,.233,.223,metal,M.METAL)
 q.box(width/2,12.81,-1.204,width,.208,2.324,metal,M.METAL)
 if(l){
  for(let j=0;j<=42;j++)q.box(width*j/42,12.792,.876,.201,.084,1.775,pewter,M.METAL)
  for(let j=0;j<=15;j++)q.box(width*j/15,9.772,-.114,.053,1.069,.048,metal,M.METAL)
  for(let j=0;j<7;j++)q.box(width/2,9.368+j*.156,-.114,width,j===6?.055:.018,.035,metal,M.METAL)
 }
}
function westSide(b,l){
 const q=new Frame(b,arcade,cowperZ,pi/2),width=3*sw
 const returnWidth=corner-arcade
 floorTwo(q,l,3,sw,true)
 terrace(q,l,width)
 const front=new Frame(b,corner,cowperZ,pi)
 floorTwo(front,l,1,returnWidth,true)
 clerestory(front,l,1,returnWidth,1.063)
 // Short end of the masonry where the building steps in for the arcade.
 const offset=new Frame(b,corner,z0,pi/2)
 offset.front((cowperZ-z0)/2,(low+crown)/2,0,cowperZ-z0,crown-low,ochre,M.LIMESTONE)
 q.box(width/2,4.061,-returnWidth/2,width,.426,returnWidth,0xbba485,M.LIMESTONE)
 q.box(width/2,8.683,-2.946,width,.247,5.994,metal,M.METAL)
 q.box(width/2,13.341,-4.974,width,.274,6.441,0xb1aaa0,M.GRAVEL)
 q.box(width/2,.112,-4.156,width+.823,.079,8.753,0xbaa994,M.CONCRETE)
 const R=rng(548.5)
 // Paired office doors in the shaded northwest corner. A full-height
 // vertical glass fin and the long perimeter hedge border the side walk.
 for(let i=0;i<=3;i++)column(q,sw*i,l)
 let a=q.sub(sw*1.5,-2.729)
 a.box(0,3.77,-2.712,width,.184,5.532,0xcfae90,M.PLANK)
 a.front(2.569,1.964,-5.528,width-4.398,3.79,0xe3c7a0,M.LIMESTONE)
 a.box(3.421,.121,-2.69,width-6.793,.093,5.522,fog,M.STONE)
 const w1=sw-.23
 for(let j=0;j<3;j++){
  let x=(j-1)*sw
  if(j!==0)glazing(a,x,sw,.19,3.693,3,gray,l,0,0,.064,.527)
  else{
   entry(a,x,0,2.397,3.572,dark,l,'500',true,2.619,.158,true)
   for(let s of sides)glazing(a,x+s*(sw+2.397)/4,(sw-2.397)/2,.171,3.665,2,dark,l,0,2.611,.06,.501)
  }
  if(l)tracklights(a,x,-1.452,3.438,w1,5,l)
 }
 // West wall coordinates are along Cowper. The north return looks back
 // onto University, so its unit vector is reversed across the arcade.
 const back=new Frame(b,corner,cowperZ,pi)
 const extent=corner-arcade-2.729
 glazing(back,extent/2,extent,.169,3.852,3,gray,l,0,2.663,.05,.439)
 q.box(10.622,.366,-1.178,6.043,.452,1.279,0xc9b9a2,M.LIMESTONE)
 if(l){
  for(let i=0;i<12;i++)bush(q,7.944+.494*i,.576,-1.198,.467,.623,0x6f8b43,R,l)
  for(let j=0;j<=53;j++)q.box(width*(j+.5)/54,3.827,-1.464,.054,.157,2.821,frame,M.METAL)
  for(let i=0;i<7;i++)q.pole((i+.5)*width/7,-1.461,3.733,.029,.089,0xffdbac,M.GLOW,.089,9)
  for(let i=0;i<3;i++){
   let v=a.sub(i*2.289-1.534,-2.923)
   v.box(0,.703,0,1.942,.911,.173,0xb59c86,M.MAPLE)
   v.box(0,1.186,0,1.962,.067,.811,0xe7d3b8,M.LIMESTONE)
   chair(v.sub(.31,.738,pi,.15),l,0x584435)
   tablet(v,-.392,0,1.235,l,2)
  }
 }
 // The freestanding outlines of the address project above the corner beam.
 front.box(returnWidth/2,4.083,.716,returnWidth+.058,.129,1.592,metal,M.METAL)
 front.box(returnWidth/2,4.11,1.508,returnWidth+.518,.135,.106,frame,M.METAL)
 if(l)for(let i=-2;i<=2;i++)sign(front,5.707,4.726,1.355+i*.054,3.637,1.253,'500',i===2?0xdeebed:0x565859,'Sans',386,1)
 else sign(front,5.707,4.726,1.483,3.637,1.253,'500',paper,'Sans',409,1)
 sign(q,1.123,4.614,.367,2.361,.775,'500',silver,'Sans',425,1)
}

function sideWalls(b,l){
 const p=new Frame(b,x0,end,-pi/2),width=end-z0,dx=width/3
 floorTwo(p,l,3,dx,true)
 clerestory(p,l,3,dx,1.148)
 eyebrow(p,l,3,dx)
 for(let j=0;j<3;j++){
  let x=(j+.5)*dx
  column(p,j*dx,l)
  if(j===2)glazing(p,x,dx-.613,.163,3.769,4,gray,l,-.852,2.734,.061,.336)
  else if(j===1)door(p,x,-.854,dx-.632,3.788,gray,l,'',true,23,false,.253)
  else pane(p,x,dx-.636,.165,3.814,3,gray,23,l,-.843,2.766,.049,0xa0aeb0)
 }
 p.box(width/2,4.211,-2.261,width,.121,4.496,0xc7ad91,M.LIMESTONE)
 // Setback lower wings separate the garage entry from the east passage.
 let q=new Frame(b,corner,40.601)
 q.box(w/2,6.278,-2.993,w,12.562,6.163,ochre,M.LIMESTONE)
 for(let j=0;j<5;j++){
  let x=step*(j+.5)
  for(let y of [1.903,6.908,10.926])pane(q,x,step-.811,y-1.442,y+1.465,4,gray,23,l,.137,0,.059,0x657676)
 }
 let y=new Frame(b,arcade,end)
 y.box((corner-arcade)/2,6.47,-.164,corner-arcade,12.919,.406,0xdcc49e,M.LIMESTONE)
 y.box((corner-arcade)/2,4.728,-.163,corner-arcade,.217,.768,metal,M.METAL)
 pane(y,(corner-arcade)/2,corner-arcade-.571,4.98,8.49,4,gray,23,l,.053,0,.062,0x849390)
 y.box(4.743,2.017,.093,5.341,4.062,.137,0x615c54,M.METAL)
 if(l)for(let i=0;i<11;i++)y.front(4.741,.354+i*.283,.176,5.316,.051,0x343634,M.METAL)
 // Screened plant rooms visible from the hotel.
 const roof=new Frame(b,(corner+x0)/2,(z0+end)/2)
 roof.box(0,13.307,0,w,.407,width,0xac9d90,M.GRAVEL)
 roof.box(0,3.842,0,w,.292,width,0xbdaca0,M.CONCRETE)
 roof.box(0,8.941,0,w,.432,width,0xd2c1aa,M.CONCRETE)
 for(let x of [-11.165,9.209]){
  roof.box(x,15.032,2.096,6.968,3.097,8.481,0x92958b,M.METAL)
  roof.box(x,16.638,2.096,7.156,.165,8.601,0xb4b3a6,M.METAL)
  if(l)for(let i=0;i<12;i++)roof.front(x,13.915+i*.21,6.362,6.379,.124,0x6d716b,M.METAL)
 }
}
export function accel(b,r,l){
 const f=new Frame(b,x0,z0,pi)
 floorTwo(f,l,5,step)
 clerestory(f,l,5,step)
 eyebrow(f,l,5,step)
 for(let i=0;i<=5;i++)column(f,i*step,l)
 joes(f,l)
 workspace(f,l)
 westSide(b,l)
 sideWalls(b,l)
}
export function accelWalls(g){
 const x=arcade+2.729,z=z0+.85
 g.poly([x,cowperZ,corner,cowperZ,corner,z,x0-.81,z,x0-.81,end,x0,end,
  x0,40.65,corner,40.65,corner,end,arcade,end,arcade,end-.15,x,end-.15],.125)
 const f=new Frame(null,x0,z0,pi)
 for(let i=0;i<=5;i++)g.rect(f,step*i,-.411,.687,.956,.072)
 const v=new Frame(null,arcade,cowperZ,pi/2)
 for(let i=0;i<3;i++)g.rect(v,sw*i,-.398,.667,.948,.079)
 g.rect(v,10.622,-1.178,6.043,1.279,.111)
 const q=new Frame(null,x0,end,-pi/2)
 for(let i=0;i<3;i++)g.rect(q,(end-z0)*i/3,-.397,.684,.959,.078)
}
export function juiceGuests(dine,stand){
 juiceTables(new Frame(null,x0,z0,pi),0,dine)
 stand(new Frame(null,521.496,15.03,1.408),29)
 stand(new Frame(null,521.663,16.118,-1.681),28)
}

