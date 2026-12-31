// Woodmark at University Park. The west side turns twice around the
// live oak. Only the two shorter wings come right out to Channing.
// Dimensions in metres in the city frame. See references/channing.md.
import {Frame,scales} from './mesh.js'
import {M,pi,tint,clamp,cos,sin,rng} from './palette.js'
import {bench} from './props.js'
import {sign} from './atlas.js'
import {bush,tuft,bed} from './garden.js'
import {casing,linen,shakes,roof,brick,sash,brass,iron,windowSet,balcony,hood,stack,shed,pergola,canopy,leafDoor} from './woodmarkDetails.js'

const north=500.633,south=547.97,west=184.036,east=248.974
const center=215.662,entry=547.151,left=210.889,right=220.221
const garage=509.079,throat=2.903,low=.126,dais=.847
const eave=9.634,high=13.049,clay=0x985740
const apron=551.36,sidewalk=554.38,rise=(dais-low)/5,step=.361
const street=b=>new Frame(b)
const portal=b=>new Frame(b,center,entry)
const doorFrame=b=>new Frame(b,west,garage,pi/2)
const plan=[
 // Masonry level only. The exposed stairs and planted edges are separate.
 [west,north,east,513.699],
 [west,513.699,206.827,529.41],[187.028,529.41,206.827,541.342],
 [191.626,541.342,left,south],[206.827,538.907,left,541.342],
 [224.117,513.699,246.09,540.244],[246.09,513.699,east,516.812],
 [right,538.981,224.117,540.244],[right,540.244,east,south]
]
const privateSteps=[196.51,207.271,234.814]
const benches=[[180.654,542.888,.16],[183.373,546.902,-.17]]
function prepare(data){
 // The street returns include upright pieces of the entry fence
 // and cars low enough to be classified as hedge material.
 const s=data.shrub
 if(s){
  let n=0
  for(let i=0;i<s.length;i+=3){
   const x=s[i]/8,z=s[i+1]/8
   if(x>180.53&&x<251.783&&z>497.03&&z<552.788)continue
   if(z>552.76&&z<557.92&&(Math.abs(x-center)<2.696||privateSteps.some(u=>Math.abs(x-u)<1.666)))continue
   if(x>175.693&&x<184.135&&Math.abs(z-garage)<4.614)continue
   s[n++]=s[i];s[n++]=s[i+1];s[n++]=s[i+2]
  }
  s.length=n
 }
}
function walls(g){
 const f=street(null)
 for(const [x,z,X,Z] of plan)g.rect(f,(x+X)/2,(z+Z)/2,X-x,Z-z,.052)
 g.drives.push({id:59634,f:doorFrame(null),drive:[0,0,2*throat+.193],ds:west-176.19})
 const gate=portal(null)
 g.rect(gate,0,0,9.48,.145,.043)
 for(const s of [-1,1]){
  g.rect(gate,s*3.28,1.915,2.641,3.831,.047)
  g.rect(gate,s*1.593,.11,.643,.539)
  g.rect(gate,s*1.84,3.598,.045,1.66,.026)
 }
 g.rect(gate,0,3.491,.049,1.746,.025)
 for(const [x,z,yaw] of benches)g.rect(f.sub(x,z,yaw),0,0,1.853,.581,.039)
 for(const [x,w] of [[195.044,6.279],[201.874,5.055],[207.652,5.737],[226.266,10.879],[234.814,2.495],[242.834,11.65]])
  g.rect(f,x,549.351,w,2.752,.05)
 for(const s of [-1,1])g.post(doorFrame(null),s*(throat-.303),.161,.092)
 // Low garden walls and brick steps at the four Bryant verandas.
 for(const [z,w] of bryantBeds)g.rect(f,182.489,z,3.103,w,.053)
 g.rect(f,188.968,542.576,3.38,2.469,.055)
}
// Match the joints to the nosings so either stair flight can be climbed.
function grade(x,z){
 if(x>=179.374&&x<=west&&Math.abs(z-garage)<throat+.128)return .136
 if(z>sidewalk||z<entry)return null
 if(z>=south&&privateSteps.some(u=>Math.abs(x-u)<1.111))return .136
 if(Math.abs(x-center)>1.914)return null
 if(z>apron)return .136
 return low+clamp(Math.floor((apron-z)/step+1),0,5)*rise
}
const bryantBeds=[[503.248,5.042],[514.921,4.947],[520.418,5.575],[526.193,5.014]]

function wall(f,w,base=.018){
 f.front(0,(base+eave)/2,0,w,eave-base,shakes,M.SHAKE)
 if(base<.66){
  f.front(0,.374,.012,w,.636,brick,M.BRICK)
  f.box(0,.669,.06,w,.092,.133,casing,M.LIMESTONE)
 }
}
// A sloping skirt runs from the third storey to the recessed plant
// deck. Adjust both ends independently where roofs meet at a hip.
function skirt(f,w,l,a=0,b=0){
 const d=3.619,x=w/2
 const p=f.p(-x-.019,eave,.506),q=f.p(x+.019,eave,.506)
 const r=f.p(x-b,high,-d),s=f.p(-x+a,high,-d)
 f.b.quad(p,q,r,s,roof,M.ROOF)
 f.b.quad(s,r,q,p,0x9f9179,M.STUCCO)
 f.box(0,eave-.081,.486,w+.039,.185,.143,casing,M.STUCCO)
 f.box(0,eave-.113,.212,w,.093,.507,linen,M.STUCCO,32)
 if(l){
  f.box(0,eave+.013,.532,w+.043,.048,.166,linen,M.METAL)
  for(const [i,t] of [[-1,a],[1,b]])if(t>0)
   f.beam([i*x,eave+.018,.49],[i*(x-t),high+.021,-d],.073,.11,tint(roof,1.14),M.ROOF)
 }
}
// Projecting ends on Channing and on the paths around the park.
// One continuous elevation through each roof valley. Building each
// half separately left a second bargeboard across the attic windows.
function peaks(q,line,span,l,forward=.649){
 const f=q.sub(0,forward),size=scales[M.SHAKE],base=line[0][1]
 const uv=(x,y)=>[(x-line[0][0])/size,(y-.018)/size]
 const panel=(a,b,c)=>f.b.tri(f.p(...a,0),f.p(...b,0),f.p(...c,0),shakes,M.SHAKE,
   null,[...uv(...a),...uv(...b),...uv(...c)])
 const end=line.length-1
 for(let i=1;i<=end;i++){
  const [x,y]=line[i-1],[u,v]=line[i]
  if(v>base)panel([x,base],[u,base],[u,v])
  if(y>base)panel([x,base],[u,v],[x,y])
  f.b.quad(f.p(x,y,.246),f.p(u,v,.246),f.p(u,v,-span),f.p(x,y,-span),roof,M.ROOF)
  f.beam([x,y-.064,.261],[u,v-.064,.261],.174,.124,linen,M.STUCCO)
  f.beam([x,y-.113,-.011],[u,v-.113,-.011],.145,.535,casing,M.STUCCO)
  if(l)f.beam([x,y+.046,.295],[u,v+.046,.295],.054,.081,linen,M.METAL)
 }
 const [a,h]=line[0],[d]=line[end]
 f.box((a+d)/2,h-.047,-forward/2,d-a,.123,forward+.021,casing,M.STUCCO)
 for(const j of [0,end]){
  const [u,y]=line[j]
  f.box(u,y-.073,(.331-span)/2,.137,.167,span+.331,casing,M.STUCCO)
  if(l){
   const s=j?1:-1
   f.box(u-s*.208,y-.161,.027,.563,.077,.661,linen,M.STUCCO)
   f.box(u-s*.278,y-.231,.043,.179,.093,.287,casing,M.STUCCO)
  }
 }
 return f
}
function gable(q,x,width,span,height,l,small=false){
 const a=width/2,edge=eave-.05,peak=edge+height
 const f=peaks(q.sub(x,0),[[-a,edge],[0,peak],[a,edge]],span,l)
 if(width<4.5)return
 if(small){
  if(l)for(let i=0;i<7;i++)f.front(0,peak-.526-.061*i,.029,1.14+.021*i,.04,0x684539,M.IRON)
 }else windowSet(f,0,9.961,Math.min(2.265,width*.295),1.472,width>7?3:2,l)
}
function doubleGable(q,a,b,l){
 const e=eave-.034
 const f=peaks(q,[[a-3.776,e],[a,13.346],[(a+b)*.5,11.661],[b,13.284],[b+3.646,e]],4.517,l)
 for(const x of [a,b])windowSet(f,x,9.906,1.839,1.428,2,l)
}
function cornice(f,x,y,w,l){
 f.box(x,y,.088,w,.247,.207,casing,M.STUCCO)
 if(l)f.box(x,y+.131,.137,w+.111,.069,.295,linen,M.STUCCO)
}
function rain(q,x,l){
 if(!l)return
 q.pole(x,.141,.726,eave-1.326,.046,casing,M.METAL,.046,6)
 q.pipe([x,eave-.62,.141],[x,eave-.118,.47],.046,casing,M.METAL)
 q.pipe([x,.739,.141],[x,.509,.349],.046,casing,M.METAL)
 if(l===2)for(const y of [1.085,4.617,7.829])q.box(x,y,.135,.115,.058,.152,linen,M.METAL)
}
// Gap in the shingle wall at the drive, with an arch, clearance beam,
// key reader and a view into the shadow of the ramp.
function tunnel(b,l){
 const f=doorFrame(b),a=throat
 wall(f,2*a,3.36)
 f.box(0,3.371,-3.654,2*a,.137,7.316,0xafa287,M.CONCRETE)
 f.flat(0,.134,-3.582,2*a,7.197,0x58544e,M.CONCRETE)
 f.front(0,1.702,-6.535,2*a,3.355,0x272222,M.IRON)
 for(const s of [-1,1]){
  const q=f.sub(s*a,-3.399,s*pi/2)
  q.front(0,1.695,0,6.809,3.302,0xb5a592,M.STUCCO)
  f.box(s*(a-.098),1.322,.074,.203,2.56,.264,casing,M.STUCCO)
  f.pole(s*(a-.288),.163,.129,1.029,.069,linen,M.METAL)
  if(l){
   f.pole(s*(a-.288),.163,1.065,.094,.075,0x9d8557,M.METAL)
   for(let j=0;j<4;j++)q.box(-2.644+j*1.58,.398,.043,.082,.628,.11,0xb9a796,M.CONCRETE)
  }
 }
 const edge=x=>3.127-.74*(x/a)**2
 for(let i=0;i<20;i++){
  const x=a*(i/10-1),X=a*((i+1)/10-1)
  f.b.quad(f.p(x,edge(x),0),f.p(X,edge(X),0),f.p(X,3.36,0),f.p(x,3.36,0),shakes,M.SHAKE)
  f.beam([x,edge(x),.087],[X,edge(X),.087],.181,.277,casing,M.STUCCO)
  if(l){
   f.beam([x,edge(x)+.081,.208],[X,edge(X)+.081,.208],.046,.104,linen,M.STUCCO)
   f.beam([x,edge(x)-.024,-.364],[X,edge(X)-.024,-.364],.113,.78,casing,M.STUCCO)
  }
 }
 if(l){
  const q=f.sub(0,-.659)
  q.box(0,2.224,0,3.821,.106,.112,iron,M.METAL)
  for(const s of [-1,1])q.pole(s*1.47,0,2.225,.972,.01,iron,M.METAL)
  sign(q,0,2.228,.059,2.481,.077,'CAUTION   LOW CLEARANCE',linen,'Narrow',600,3)
  f.box(-2.421,.716,.218,.138,1.18,.141,iron,M.METAL)
  f.box(-2.421,1.342,.221,.307,.233,.177,0x71706a,M.METAL)
  f.front(-2.421,1.35,.316,.171,.097,0x242728,M.GLASS)
  for(let k=0;k<19;k++)f.front(0,.221+.162*k,-6.494,5.452,.054,0x302a25,M.METAL)
  for(const u of [-1.41,1.41])f.box(u,3.286,-3.186,.217,.056,1.311,0xffdfa6,M.GLOW)
 }
 f.flat(0,.136,2.331,a*2+.256,4.662,0xb7b0a4,M.CONCRETE)
}
// The broad concrete cut is on Bryant between two street trees. The
// twin gables immediately to the south make this elevation quite
// different from the one either side of the iron gate on Channing.
function bryant(b,l){
 const f=new Frame(b,west,0,pi/2)
 const start=garage-throat,end=garage+throat
 wall(f.sub((north+start)/2,0),start-north)
 wall(f.sub((end+529.41)/2,0),529.41-end)
 tunnel(b,l)
 skirt(f.sub((north+529.41)/2,0),529.41-north,l,3.619,.141)
 for(const z of [508.154,520.117,528.368])stack(f.sub(z,-3.035),10.891,14.043,l)
 peaks(f,[[500.932,9.61],[504.657,13.449],[508.369,9.61]],4.681,l)
 peaks(f,[[500.676,9.563],[503.119,12.348],[505.7,9.563]],2.283,l,.981)
 doubleGable(f,521.204,524.769,l)
 shed(f,511.026,3.184,l)
 shed(f,515.752,3.342,l)
 balcony(f,511.143,10.022,3.38,1.428,l)
 balcony(f,515.684,10.048,3.592,.448,l)
 for(const z of [north+.102,529.29])f.box(z,4.996,.058,.171,9.139,.179,casing,M.STUCCO)
 // The little shed roof and white rafters over the two sash windows
 // are separate. The latter open against the taller gable.
 windowSet(f,503.481,4.395,1.153,1.845,1,l)
 windowSet(f,503.481,7.119,1.153,1.991,1,l)
 windowSet(f,505.789,4.41,.949,1.861,1,l)
 windowSet(f,505.857,7.739,1.774,1.417,2,l)
 hood(f,503.481,6.608,1.844,.66,.442,l)
 pergola(f,505.784,6.818,1.893,l)
 windowSet(f,503.276,1.121,3.071,1.918,3,l)
 canopy(f,503.103,5.431,2.045,l)
 // The white balcony is cantilevered over the left half of the arch.
 windowSet(f,508.968,3.995,2.163,2.424,2,l)
 balcony(f,509.098,3.871,2.885,1.337,l)
 windowSet(f,510.312,7.187,3.413,1.982,3,l)
 hood(f,510.323,6.783,4.573,.532,.186,l)
 windowSet(f,515.353,7.055,3.743,2.201,4,l)
 balcony(f,515.586,6.853,4.666,1.375,l)
 windowSet(f,515.44,4.272,3.162,2.068,3,l)
 leafDoor(f,513.043,l)
 windowSet(f,515.867,1.071,2.672,1.974,3,l)
 canopy(f,514.873,5.565,1.749,l)
 // Garden wall and high balcony continue toward the corner oak.
 windowSet(f,520.802,1.181,2.385,1.866,3,l)
 pergola(f,520.821,3.444,4.163,l)
 windowSet(f,525.356,1.204,3.017,1.793,3,l)
 windowSet(f,520.637,4.195,2.766,2.158,3,l)
 windowSet(f,525.287,4.53,2.821,1.793,3,l)
 windowSet(f,520.471,7.019,2.456,2.336,3,l)
 windowSet(f,524.844,7.084,2.626,2.248,3,l)
 balcony(f,521.558,6.915,6.419,1.55,l)
 balcony(f,527.143,3.971,3.431,1.326,l)
 for(const z of [501.28,504.627,512.608,518.411,523.14,528.996])rain(f,z,l)
}
function channing(b,l){
 const f=new Frame(b,0,south)
 const segment=(a,b)=>wall(f.sub((a+b)/2,0),b-a)
 segment(191.626,left)
 segment(right,east)
 for(const [u,v] of [[191.626,left],[right,east]]){
  skirt(f.sub((u+v)/2,0),v-u,l,3.619,3.619)
  for(const x of [u+.09,v-.09])f.box(x,4.986,.053,.164,9.126,.178,casing,M.STUCCO)
 }
 // Brick chimneys begin on the court side and rise through the laps.
 for(const x of [193.238,201.541,209.827,221.438,230.481,238.886,247.214]){
  const r=x<230?13.479:13.879
  stack(f.sub(x,-2.957),10.936,r,l)
 }
 // The single western peak frames the light above a full balcony.
 gable(f,203.768,7.851,5.081,3.855,l)
 shed(f,198.703,3.062,l)
 shed(f,195.018,2.964,l)
 windowSet(f,195.039,4.572,3.416,1.864,4,l)
 windowSet(f,194.594,7.037,3.536,2.267,4,l)
 balcony(f,194.604,6.893,3.921,1.453,l)
 windowSet(f,199.009,4.731,1.074,1.78,1,l)
 windowSet(f,199.019,7.499,1.074,1.683,1,l)
 hood(f,199.011,6.691,1.766,.554,.359,l)
 windowSet(f,203.725,4.619,2.735,1.814,3,l)
 windowSet(f,203.757,7.032,3.318,2.238,4,l)
 balcony(f,203.806,6.907,5.364,1.574,l)
 windowSet(f,208.691,4.103,2.195,2.245,2,l)
 windowSet(f,208.687,7.484,2.268,1.742,2,l)
 balcony(f,208.685,4.022,2.838,1.387,l)
 windowSet(f,193.538,1.103,2.631,1.897,3,l)
 leafDoor(f,196.506,l)
 windowSet(f,199.421,1.065,2.665,1.941,3,l)
 canopy(f,196.357,9.525,1.824,l)
 windowSet(f,203.651,1.119,3.024,1.891,3,l)
 pergola(f,203.722,3.253,4.961,l)
 leafDoor(f,207.269,l)
 windowSet(f,209.29,1.024,1.421,1.973,2,l)
 hood(f,208.081,3.371,5.427,1.85,.538,l)
 // The right wing on Channing has two tall end gables. Between the
 // flanking rooms the entry recess carries three levels of galleries.
 shed(f,226.718,3.675,l)
 shed(f,230.659,3.184,l)
 shed(f,238.32,3.567,l)
 balcony(f,226.671,9.966,3.871,1.301,l)
 balcony(f,238.291,10.065,3.813,.513,l)
 doubleGable(f,242.967,246.397,l)
 for(const [x,w,k] of [[222.551,2.889,3],[226.206,2.084,2],[230.047,2.661,3],[238.788,3.366,3],[243.342,2.847,3],[247.228,1.566,2]]){
  const deck=x>241||x<224
  windowSet(f,x,4.539,w,1.789,k,l)
  windowSet(f,x,deck?7.034:7.477,w,deck?2.211:1.79,k,l)
 }
 balcony(f,222.43,6.929,3.749,1.146,l)
 balcony(f,244.926,6.931,6.974,1.578,l)
 hood(f,230.073,6.797,3.459,.451,.218,l)
 cornice(f,238.834,6.93,4.375,l)
 leafDoor(f,222.155,l)
 windowSet(f,225.03,1.063,2.41,1.982,3,l)
 canopy(f,223.567,6.518,1.856,l)
 windowSet(f,229.415,1.073,3.139,1.898,3,l)
 pergola(f,229.371,3.329,4.217,l)
 leafDoor(f,234.814,l)
 windowSet(f,238.803,1.029,2.71,2.037,3,l)
 windowSet(f,243.223,1.081,2.662,1.979,3,l)
 windowSet(f,247.24,1.136,1.414,1.897,2,l)
 canopy(f,244.756,7.832,1.884,l)
 for(const y of [4.082,7.115]){
  windowSet(f,234.425,y,2.775,2.207,3,l)
  balcony(f,234.413,y-.111,3.953,1.696,l)
 }
 hood(f,234.412,9.518,4.129,1.934,.84,l)
 for(const x of [192.01,196.731,201.399,207.055,210.469,220.673,224.385,232.316,236.598,241.308,245.496,248.551])rain(f,x,l)
}
// Park-facing bays, alleys, and the more shaded inner galleries.
function run(f,width,l,pieces,flags={}){
 wall(f,width)
 skirt(f,width,l,flags.start||0,flags.end||0)
 const count=pieces.length
 let a=-width/2
 for(let i=0;i<count;i++){
  const [span,peak,porch,doors]=pieces[i],u=a+span/2
  const q=f.sub(u,0)
  if(peak>0){
   gable(q,0,Math.min(8.16,span+.29),4.398,peak,l,span<6.428)
  }else if(peak===0)shed(q,0,Math.min(3.28,span-.964),l,span<4.413?2:3)
  if(peak>=0&&span>5.34)stack(q.sub(-span*.41,-3.564),10.119,13.752,l)
  if(l)rain(f,a+.173,i%2||span>5.85?l:0)
  let w=span*.579,n=w>3.13?4:w>2.29?3:2
  if(span>7.277){
   // Two groups of tall pairs either side of a wide shingle pier.
   for(const s of [-1,1]){
    const x=s*span*.247
    windowSet(q,x,4.512,2.034,1.823,2,l)
    windowSet(q,x,porch===2?7.135:7.474,2.042,porch===2?2.167:1.833,2,l)
    if(porch===2)balcony(q,x,6.955,2.876,1.327,l)
   }
  }else{
   windowSet(q,0,porch===1?4.014:4.527,w,porch===1?2.351:1.808,n,l)
   windowSet(q,0,porch===2?7.088:7.431,w,porch===2?2.226:1.87,n,l)
   if(porch)balcony(q,0,porch===2?6.982:3.913,w+.906,flags.court?.727:1.253,l)
   if(l===2&&!porch&&i%2===1)hood(q,0,6.735,w+.676,.461,.276,l)
  }
  if(doors&&span>4.23){
   leafDoor(q,-span*.267,l)
   windowSet(q,span*.177,1.074,Math.min(2.674,span*.416),1.89,n>3?3:2,l)
   canopy(q,0,span-.227,flags.court?1.279:1.752,l)
  }else{
   windowSet(q,0,1.066,Math.min(3.119,w),1.919,n,l)
   if(doors)hood(q,0,3.352,span-.124,1.137,.641,l)
   else if(l===2&&peak>0)pergola(q,0,3.241,w+.746,l)
  }
  a+=span
 }
}
function faces(b,l){
 const f=street(b)
 // All clockwise walks turn their local +z out from the building.
 const edge=(x,z,X,Z,parts,opts)=>{
  const w=Math.hypot(X-x,Z-z)
  const sum=parts.reduce((t,k)=>t+k[0],0)
  run(f.sub(.5*(x+X),.5*(z+Z),Math.atan2(Z-z,X-x)),w,l,
   parts.map(([a,...v])=>[a*w/sum,...v]),opts)
 }
 edge(187.028,529.41,187.028,541.342,[[5.963,0,1,0],[5.408,0,0,1]])
 edge(191.626,541.342,191.626,south,[[6.73,3.343,2,1]],{start:1,end:3.619})
 edge(east,north,west,north,
  [[7.672,3.529,2,0],[4.786,0,0,1],[5.922,0,1,0],[4.918,-1,0,1],
   [6.352,3.018,2,0],[6.823,-1,1,1],[6.266,0,2,1],[4.3,0,0,0],
   [5.786,-1,1,1],[5.019,0,2,0],[6.986,3.631,0,1]],{start:3.619,end:3.619})
 edge(east,516.812,east,north,[[4.521,0,0,0],[4.413,0,1,0],[7.473,3.373,2,0]],{end:3.619})
 edge(246.09,540.244,246.09,516.812,[[6.811,3.109,1,0],[4.347,0,0,0],[3.916,0,1,0],[3.214,-1,0,0],[5.825,0,2,0]])
 edge(east,south,east,540.244,[[7.512,3.181,2,0]],{start:3.619})
 edge(206.827,538.907,206.827,513.699,[[5.697,0,1,1],[5.459,0,2,1],[4.079,-1,0,0],[4.079,0,0,1],[5.891,0,1,0]],{court:true,end:-3.619})
 edge(224.117,513.699,224.117,538.981,[[5.441,0,2,1],[4.465,-1,0,0],[4.856,0,1,1],[4.68,-1,0,0],[5.688,0,2,1]],{court:true,start:-3.619})
 edge(206.827,513.699,224.117,513.699,[[5.681,-1,1,1],[5.894,0,2,0],[5.64,-1,1,1]],{court:true,start:-3.619,end:-3.619})
 for(const [a,c,d,e] of [[west,529.41,187.028,529.41],[187.028,541.342,191.626,541.342],
  [246.09,516.812,east,516.812],[east,540.244,246.09,540.244],
  [left,538.907,206.827,538.907],[224.117,538.981,right,538.981]]){
  const q=f.sub(.5*(a+d),e,c===e&&d>a?0:pi)
  wall(q,Math.abs(a-d))
  skirt(q,Math.abs(a-d),l)
  for(let i=0;i<3;i++)windowSet(q,0,1.328+3.139*i,1.176,1.558,1,l)
 }
}
// The return walks at the court entry have a different roof line
// from the front gables. Each carries a brick shoulder beside the gate.
function returns(b,l){
 const gap=portal(b)
 for(const s of [-1,1]){
  const start=s<0?left:right
  const q=new Frame(b,start,south-4.521,s*pi/2)
  wall(q,9.043)
  skirt(q,9.043,l,2.95,2.95)
  const cut=q.sub(s*.162,0)
  windowSet(cut,0,7.541,2.851,1.753,3,l)
  windowSet(cut,0,4.646,2.438,1.765,3,l)
  leafDoor(cut,-1.003,l)
  hood(cut,.074,3.479,4.959,1.297,.434,l)
  balcony(cut,.043,4.067,4.985,1.177,l)
  const x=s*(s===1?5.421:5.623)
  const t=gap.sub(x,1.398)
  stack(t,.282,11.431,l)
  t.box(0,2.179,-.173,1.728,3.862,.831,brick,M.BRICK)
  for(const d of [-1,1])t.beam([d*.949,3.922,.216],[d*.483,5.725,.216],.182,.936,brick,M.BRICK)
 }
}
// Parapets wrap around the two lowered equipment wells, leaving the
// central garden open to the sky all the way to the back gallery.
function plantDeck(b,l){
 const f=street(b)
 for(const [x,z,X,Z] of [[187.642,504.238,245.367,510.085],[187.645,510.085,203.214,525.897],
  [190.627,525.897,203.214,539.66],[194.175,537.012,207.68,544.439],
  [227.724,510.085,242.483,540.367],[223.411,538.816,245.367,544.439]]){
  f.box((x+X)/2,11.121,(z+Z)/2,X-x,3.429,Z-z,0xc3b9ad,M.CONCRETE,31)
 }
 for(const [x,z,X,Z] of [[187.7,504.29,245.297,510.035],[187.66,510.035,203.208,525.871],
  [190.643,525.871,203.208,537.12],[194.203,537.12,207.68,544.413],
  [227.743,510.035,242.46,538.818],[223.438,538.818,245.35,544.413]]){
  f.flat((x+X)*.5,13.041,(z+Z)*.5,X-x,Z-z,0xb7b0a4,M.CONCRETE)
  for(const u of [x,X])f.box(u,12.955,(z+Z)*.5,.16,.278,Z-z,0xaba49a,M.METAL)
  for(const v of [z,Z])f.box((x+X)*.5,12.947,v,X-x,.273,.17,0xaba49a,M.METAL)
 }
 if(!l)return
 for(const [x,z,n] of [[195.065,515.773,10],[197.221,515.761,9],[234.327,515.714,10],[236.488,513.732,8]]){
  const q=f.sub(x,z)
  for(let j=0;j<n;j++){
   const v=j*1.782
   q.box(0,13.297,v,1.077,.534,1.238,0xaba496,M.METAL,31)
   q.pole(0,v,13.558,.042,.436,0x595449,M.IRON,.427,10)
   if(l===2)for(let a=0;a<pi;a+=pi/5)
    q.pipe([-.414*cos(a),13.606,v-.414*sin(a)],[.414*cos(a),13.606,v+.414*sin(a)],.013,0xb0a8a0,M.METAL)
  }
 }
}
function brickBed(q,w,d,y,h,l,r,flower=0){
 q.box(0,(y+.046)*.5,0,w,y-.046,d,brick,M.BRICK,31)
 q.box(0,y+.039,0,w+.052,.078,d+.073,0xd5c4ac,M.STONE)
 q.flat(0,y+.089,0,w-.317,d-.314,0x775340,M.SOIL)
 if(!l)return
 const n=Math.ceil(w/.854)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5)
  bush(q,x,y+.072,r.b(-.127,.062),r.b(.438,.703),h*r.b(.81,1.205),
   r.pick([0x415724,0x4a652f,0x5b7332,0x637841]),r,l,flower&&r()<.418?flower:0)
  if(l===2)tuft(q,x-.178,y+.078,.33*d,r.b(.34,.618),r.b(.294,.527),0x718542,r)
 }
}
function threshold(q,l){
 const length=apron-entry
 q.box(0,(dais+.031)/2,(length-5*step)/2,3.992,dais-.031,length-5*step,0xbaa991,M.LIMESTONE)
 // Five limestone steps from the public walk. Keep a path up each
 // side of the small centre rail.
 for(let j=0;j<5;j++){
  const z=length-(j+.5)*step,top=low+(1+j)*rise
  q.box(0,(top+.044)*.5,z,3.951,top-.044,step,0xc1b7a2,M.CONCRETE)
  q.box(0,top-.016,z+.012,3.963,.038,step+.033,linen,M.LIMESTONE)
 }
 q.flat(0,dais+.007,1.224,3.897,2.467,0xd4c8b4,M.BRICKWALK)
 q.flat(0,.136,length+(sidewalk-apron)*.5,3.826,sidewalk-apron+.013,0xc5b59f,M.BRICKWALK)
 for(const x of [0,-1.841,1.841]){
  const rear=x===0?2.411:.796
  for(const z of [2.61,length+.066]){
   const hi=z>3?low+.917:dais+.914
   q.pole(x,z,low,hi-low,.032,iron,M.IRON)
   if(l)q.pole(x,z,z>3?low:dais,.063,.067,iron,M.METAL)
  }
  q.pipe([x,low+.917,length+.078],[x,dais+.914,2.61],.033,iron,M.IRON)
  q.pipe([x,dais+.914,2.61],[x,dais+.914,rear],.033,iron,M.IRON)
  q.pole(x,rear,dais,.914,.031,iron,M.IRON)
 }
 for(const s of [-1,1]){
  const p=q.sub(s*1.564,0)
  p.box(0,1.82,0,.609,2.033,.604,brick,M.BRICK)
  p.box(0,2.823,0,.711,.112,.701,0xcfc4b2,M.STONE)
  p.box(0,2.921,0,.425,.124,.415,iron,M.METAL)
  p.box(0,3.178,0,.346,.427,.336,0xffeec7,M.GLOW)
  p.box(0,3.411,0,.426,.064,.414,iron,M.METAL)
  if(!l)continue
  for(let j=0;j<=3;j++){
   const t=p.sub(0,0,j*pi*.5)
   t.b.tri(t.p(-.22,3.438,.218),t.p(.22,3.438,.218),t.p(0,3.545,0),iron,M.IRON)
   t.box(-.17,3.187,.169,.032,.425,.032,iron,M.IRON)
   for(let k=0;k<3;k++)t.front(0,3.039+k*.136,.173,.341,.022,iron,M.IRON)
   t.front(0,3.198,.176,.021,.391,iron,M.IRON)
  }
  if(s<0){
   p.box(0,2.373,.319,.52,.391,.048,brass,M.METAL)
   p.front(0,2.373,.348,.493,.364,0x383738,M.IRON)
   sign(p,0,2.462,.355,.306,.04,'325 CHANNING AVENUE',0xe4bf8e,'Serif',520,2,false,true)
   sign(p,0,2.366,.356,.444,.074,'WOODMARK',0xe2b179,'Serif',540,3,false,true)
   sign(p,0,2.281,.355,.329,.039,'at University Park',0xf5c592,'Serif',530,1,false,true)
  }else{
   p.box(0,1.988,.314,.28,.397,.063,sash,M.METAL)
   p.front(0,2.083,.354,.216,.127,0x776b5a,M.METAL)
   for(let i=0;i<3;i++)for(let j=0;j<4;j++)
    p.front((i-1)*.043,1.854+.039*j,.356,.031,.029,0xb4b3a2,M.METAL)
  }
 }
 // Double-leaf ironwork. The old cedar canopy remains visible through it.
 const curve=x=>2.795-.338*x*x
 for(let j=0;j<=20;j++){
  const x=2.421*(j/20-.5),y=curve(x)
  q.pole(x,.041,dais+.101,y-dais-.047,.018,iron,M.IRON,.018,6)
  if(l){
   q.pole(x,.041,y+.061,.095,.034,iron,M.METAL,.002,6)
   q.ball(x,y+.041,.041,.028,brass,M.METAL)
  }
  if(j){
   const a=x-2.421/20
   q.beam([a,curve(a),.041],[x,y,.041],.057,.062,iron,M.IRON)
   if(l)q.beam([a,curve(a)-.186,.041],[x,y-.186,.041],.029,.031,iron,M.IRON)
  }
 }
 for(const x of [0,-1.208,1.208])q.box(x,(dais+curve(x))/2,.04,.07,curve(x)-dais,.08,iron,M.IRON)
 for(const h of [1.039,1.352,1.959])q.box(0,h,.041,2.502,.054,.068,iron,M.METAL)
 if(l)q.box(-.079,1.88,.12,.135,.188,.086,sash,M.METAL)
}
function court(b,l,r){
 const q=portal(b)
 threshold(q,l)
 q.box(0,dais-.406,-16.718,17.31,.803,33.462,0xcebea5,M.BRICKWALK,31)
 for(const s of [-1,1]){
  brickBed(q.sub(s*3.115,1.82,pi/2),3.652,2.421,1.055,.978,l,r)
  brickBed(q.sub(s*3.588,-5.125,pi/2),6.139,1.423,1.221,.939,l,r)
  for(const z of [-12.428,-18.914,-25.314])brickBed(q.sub(s*6.103,z,pi/2),5.221,1.667,1.371,.839,l,r)
  q.box(s*2.915,1.051,-.123,2.353,.481,.223,brick,M.BRICK)
 }
 // Small round fountain on axis between the wings.
 const water=q.sub(.044,-11.88)
 water.pole(0,0,dais,.659,1.3,brick,M.BRICK,1.409,24)
 water.pole(0,0,dais+.656,.085,1.457,casing,M.LIMESTONE,1.481,32)
 water.pole(0,0,dais+.737,.017,1.334,0x849b8e,M.GLASS,1.334,32)
 brickBed(q.sub(-.072,-22.456),5.259,3.088,1.437,.829,l,r)
 brickBed(q.sub(-2.414,-17.248,pi/2),3.371,1.716,1.372,.852,l,r)
 if(l){
  for(const d of [.079,.273,.531])for(let i=0;i<(d<.1?1:6);i++){
   const a=i*pi/3
   water.pole(d*cos(a),d*sin(a),1.577,.608-d*.779,.035,0xd7e2d7,M.GLASS,.009,6)
  }
 }
}
function yards(b,l,r){
 const f=street(b)
 for(const [x,w,d] of [[194.144,4.547,1.513],[199.871,4.523,1.163],[204.054,3.455,1.128],[209.258,2.368,1.683],
  [222.942,3.821,1.559],[227.426,4.311,1.506],[231.693,2.023,1.729],[239.123,3.801,1.434],[244.069,2.911,1.329],[247.544,3.241,1.645]]){
  brickBed(f.sub(x,550.138),w,d,.654,r.b(.602,1.051),l,r,x===222.942?0xc25e6a:0)
 }
 for(const u of privateSteps){
  f.flat(u,.136,(south+sidewalk)/2,2.222,sidewalk-south,0xcac0b0,M.BRICKWALK)
  for(let j=0;j<4;j++){
   const h=.135+.145*(j+1),z=550.693-j*.411
   f.box(u,h*.5,z,1.878,h,.412,0xd4b997,M.LIMESTONE)
   f.box(u,h-.026,z+.183,1.962,.053,.067,casing,M.STONE)
  }
  f.box(u,.358,548.568,1.906,.716,1.185,0xb39b81,M.LIMESTONE)
  for(const s of [-1,1]){
   const x=u+.884*s
   f.pole(x,550.851,.126,1.042,.026,iron,M.IRON)
   f.pole(x,549.402,.726,1.009,.026,iron,M.IRON)
   f.pipe([x,1.168,550.851],[x,1.735,549.402],.027,iron,M.IRON)
   f.pipe([x,1.735,549.402],[x,1.735,548.633],.027,iron,M.IRON)
  }
 }
 const drive=doorFrame(b)
 for(const s of [-1,1]){
  const t=drive.sub((throat+.332)*s,1.397,pi/2)
  brickBed(t,2.655,.644,.731,.582,l,r)
  if(l)tuft(drive,s*(throat+.347),.113,3.88,.982,.812,0x688145,r)
 }
 for(const [z,w] of bryantBeds)brickBed(f.sub(181.639,z,pi/2),w,1.557,.704,.991,l,r,z<511?0xd7a048:0)
 // Recessed seating around the great oaks at the turn onto Channing.
 f.flat(185.337,.124,536.649,3.191,12.845,0xc4baa9,M.CONCRETE)
 f.flat(187.947,.127,546.178,7.567,9.638,0xbebaaa,M.BRICKWALK)
 f.flat(182.532,.123,545.377,5.473,9.322,0xc3bcae,M.CONCRETE)
 brickBed(f.sub(188.909,543.327),3.333,1.944,.575,.852,l,r)
 if(!l)return
 for(const [x,z,yaw] of benches)bench(f.sub(x,z,yaw,.129),1.832,l,0x81523a,iron)
 for(const [x,z] of [[182.25,541.25],[185.75,550.75]]){
  f.pole(x,z,.119,.022,1.213,0x765942,M.SOIL,1.227,17)
  for(let j=0;j<14;j++){
   const a=2*pi*j/14,t=.927+r.b(-.049,.132)
   if(sin(a)<.661)tuft(f,x+cos(a)*t,.129,z+sin(a)*t,r.b(.372,.671),r.b(.289,.584),r.pick([0x7e9a4c,0x869151,0x556733]),r)
  }
 }
 for(const x of [188.044,199.671,212.327,225.992,238.378,245.892])
  bed(f.sub(x,499.106,pi),0,.115,0,5.832,1.526,l,r)
 for(const z of [505.1,513.13,521.8,527.6,534.17,543.112])
  bed(f.sub(z<516||z>540?250.43:247.655,z,-pi/2),0,.108,0,5.159,1.773,l,r)
}
function draw(b,rec,l){
 const r=rng(59634)
 channing(b,l)
 bryant(b,l)
 returns(b,l)
 faces(b,l)
 plantDeck(b,l)
 court(b,l,r)
 yards(b,l,r)
}
export const woodmark={id:59634,prepare,walls,draw,grade,extent:[179.365,garage-3.205,center+21,sidewalk]}
