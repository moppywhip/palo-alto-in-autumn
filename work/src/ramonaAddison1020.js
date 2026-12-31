// The clapboard house has two different eave heights. Long, shallow
// slopes above the upstairs rooms end in parts of the old steep gable.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sash} from './carpentry.js'
import {course,sconce,transomDoor} from './woodwork.js'
import {pots} from './garden.js'
import {fountainGrass} from './straps.js'
import {bay,privet,yew,laurel} from './palySouthGarden.js'
import {attic,panelDoor} from './palySouthShell.js'
import {lot} from './ramonaAddisonLot.js'
import {ramonaAddisonRoofs} from './ramonaAddisonRoofs.js'
import {sillBand,corners,knee,shoulders,rails,meter} from './ramonaAddisonWood.js'

const body=0x758497,trim=0xf4ead5,sills=0xe9e4d5,tile=0x776e60,pine=0x414b38
const ash=0x766959,glass=0x829594
const base=.739,back=1.486

function loft(b,l){
 const q=new Frame(b,64.52,742.11,.0205)
 const n=q.sub(0,-5.842,pi-.01529),s=q.sub(0,5.624,-.01652)
 // The window heads, rebates and corner boards sit on the inset sides
 // of the upper storey. The downstairs wall projects beyond them.
 for(const [f,marks,x,h,start] of [[n,[-5.874,-3.895,-1.046,2.977,6.276],.201,5.443,4.261],
                                  [s,[-6.083,-3.207,.592,3.356,5.991],-.194,5.698,4.643]]){
  for(const [j,u] of marks.entries()){
   const pair=j===3||f===s&&j===1
   const high=j===2
   sash(f,u,h+(high?.218:0),.012,pair?1.642:.891,high?.773:1.186,pair?2:1,trim,l,1,glass)
  }
  if(!l)continue
  const top=f===n?6.328:6.623
  for(const side of [-1,1])f.box(x+side*7.575,(start+top)/2,.041,.153,top-start,.099,trim,M.PLANK)
  f.box(x,top,.037,15.486,.114,.081,trim,M.PLANK)
  f.box(x,start,.092,15.498,.137,.198,sills,M.PLANK)
  course(f,x,0,15.329,start,top,body,l,.149)
 }
 // The flashings follow the long row visible from the lane.
 if(l){
  for(const x of [-5.289,-1.721,1.712,6.218]){
   const z=.735,y=8.551+.002*x-.309*z
   q.box(x,y+.047,z,.472,.131,.41,0x5d5851,M.METAL)
   q.box(x,y+.129,z,.509,.042,.452,0xada79b,M.METAL)
  }
  for(const [x,z] of [[-7.984,-2.039],[-3.452,-2.223],[4.224,-5.436],[4.965,-5.474]]){
   const y=8.46+.011*x+.342*z
   q.pole(x,z,y-.171,.492,.082,ash,M.METAL,.082,8)
   q.pole(x,z,y+.276,.131,.147,0xb2aaa2,M.METAL,.091,8)
  }
 }
}

function ends(f,l){
 // Below the eaves of the upper room, the old pair of steep white
 // bargeboards still carries a projecting ridge beam and knee braces.
 for(const side of [-1,1]){
  const x=5.903*side
  f.beam([0,7.892,.696],[x,4.097,.696],.223,.145,trim,M.PLANK)
  f.beam([0,7.825,.335],[x,4.03,.335],.187,.611,sills,M.PLANK)
  if(!l)continue
  f.beam([0,7.994,.736],[x,4.199,.736],.071,.107,trim,M.PLANK)
  for(const u of [2.39,4.985])knee(f,side*u,7.836-u*.643,.018,.859,trim,l,.68)
  knee(f,side*4.455,6.814,.027,.513,trim,l,.421)
 }
 f.box(0,7.552,.491,.19,.58,1.03,trim,M.PLANK)
 if(l){
  f.box(0,7.519,.926,.226,.442,.158,sills,M.PLANK)
  f.beam([0,6.798,.045],[0,7.434,.704],.149,.118,trim,M.PLANK)
 }
}

function face(f,l){
 ends(f,l)
 const {door:q,d,w}=f.porch
 shoulders(f,.641,body,sills,l)
 panelDoor(q,.367,base,1.129,2.374,0x81442d,trim,l,3)
 sash(q,-1.143,2.109,.028,.964,1.387,1,trim,l,3,glass)
 sconce(q,1.224,2.569,.016,l)
 const g=q.sub(.318,0)
 rails(g,2.424,d+.077,base,4,.321,.858,l)
 if(l){
  q.flat(.361,base+.007,.557,1.061,.537,0x79583c,M.FABRIC)
  pots(q,-w*.5+.421,1.338,rng(932),l,.927,0xb84839,base)
  q.box(1.274,1.82,.129,.457,.327,.198,0x514b3e,M.METAL)
 }
 // The four low sashes share a single hood. Above them the divided
 // pairs flank one undivided middle sash and a small grille.
 const bay=f.sub(2.423,0)
 sash(bay,0,2.357,.074,4.059,1.718,4,sills,l,-2,glass)
 bay.box(0,1.319,.185,4.532,.146,.412,sills,M.PLANK)
 bay.beam([0,3.661,0],[0,3.479,.622],.073,4.817,tile,M.ROOF)
 bay.box(0,3.434,.608,4.835,.125,.112,trim,M.PLANK)
 if(l){
  for(const x of [-1.957,-1.018,0,1.018,1.957]){
   knee(bay,x,3.45,.109,.547,trim,l,.296)
   bay.box(x,1.246,.131,.124,.227,.266,trim,M.PLANK)
  }
 }
 sash(f,0,5.727,.019,1.016,1.263,1,trim,l,1,glass,false)
 for(const x of [-1.128,1.128])sash(f,x,5.727,.019,1.015,1.263,2,trim,l,-2,glass,false)
 f.box(0,5.023,.101,3.642,.122,.24,trim,M.PLANK)
 if(l===2){
  f.box(0,5.284,.128,.652,.302,.201,0xb1b5ae,M.METAL)
  for(let j=0;j<7;j++)f.front(0,5.172+j*.037,.231,.523,.018,0x5e6265,M.METAL)
 }
}

// A separate service entry faces the lane. The long pair of upper
// sashes and the little attic louver remain visible over the garage.
function lane(f,l){
 sillBand(f,3.768,sills,l)
 for(const [x,n,w,y,h] of [[-3.557,2,1.653,5.617,1.551],[-.598,1,.861,5.844,1.105],
                              [2.723,3,2.536,5.604,1.498],[-3.838,2,1.823,2.313,1.437],
                              [-.773,2,1.478,2.524,.981],[4.165,1,.866,2.364,1.287]]){
  sash(f,x,y,.011,w,h,n,trim,l,1,glass)
 }
 attic(f,.047,7.502,.784,.432,sills,l,7)
 const q=f.sub(back,0)
 transomDoor(q,.019,base,pine,trim,l,3)
 rails(q,1.454,.965,base,4,.295,.83,l)
 meter(f,-5.363,l)
 if(l){
  sconce(q,.864,2.651,.013,l)
  const c=0x91755b
  for(const x of [-1.071,1.071])knee(q,x,3.113,.038,1.037,c,l,.692)
  q.box(0,3.147,.531,2.492,.133,1.114,sills,M.PLANK)
  for(const x of [-1.176,-.589,0,.589,1.176])q.beam([x,3.289,0],[x,3.202,1.234],.103,.125,c,M.PLANK)
  for(let j=0;j<8;j++)q.box(0,3.364-j*.011,.152*j+.107,2.644,.058,.092,tint(c,1.119),M.PLANK)
  pots(f,2.946,.534,rng(1020),l,.813,0xa95f49)
 }
}

function details(F,l,b){
 loft(b,l)
 face(F[0],l)
 lane(F[2],l)
 for(const [i,marks] of [[1,[-5.706,-2.039,1.754,4.297,6.317]],[3,[-5.584,-2.651,1.418,4.616,6.467]]]){
  const f=F[i]
  for(const [j,x] of marks.entries()){
   const high=j===2||j===4,pair=j<2
   sash(f,x,high?2.548:2.249,.017,pair?1.718:.838,high?.961:1.581,pair?2:1,trim,l,1,glass)
  }
  sillBand(f,3.745,sills,l)
 }
 for(let i=0;i<4;i++){
  const f=F[i]
  corners(f,base,trim,l,[-1,1],i%2?1:0)
  if(i){
   sillBand(f,base+.008,sills,l)
   course(f,0,0,f.w,base+.081,3.627,body,l,.151)
  }else for(const [x,w] of [[-5.454,.928],[2.694,6.444]]){
   sillBand(f,base+.008,sills,l,w,x)
   course(f,x,0,w,base+.081,3.591,body,l,.151)
  }
 }
}

function grounds(p,F){
 const {door,w,d}=F[0].porch,f=door.sub(.318,0)
 const foot=p.steps(f,base,d+.088,2.424,4,0xad987d,M.CONCRETE,w,-.318,.321)
 p.walk(foot,1.937,0xc1b89f,M.CONCRETE,744.441,1.891)
 p.steps(F[2].sub(back,0),base,.965,1.454,4,ash,M.PLANK,1.841,0,.295)
 p.patch([54.044,742.667,54.955,742.593,54.881,744.326,54.032,744.267],.137,0xb5a58d,M.GRAVEL)
 p.rail(54.137,749.799,70.502,749.801,1.787,'boards',0x805c41)
 p.hedge(71.082,749.302,77.101,749.375,1.529,.946,privet)
 p.hedge(76.966,749.134,76.974,746.421,1.243,.778,yew)
 p.border(72.849,747.992,74.815,746.854,.872,1.374,bay,0xc89991)
 p.border(73.165,742.182,73.313,738.022,.814,1.217,yew)
 p.border(75.788,741.678,76.033,738.894,.631,.988,laurel,0xeee6d3)
 p.plant(75.081,742.402,.886,2.059,privet)
 p.plant(74.338,747.161,1.117,1.614,0x9a4e36)
 p.plant(74.881,740.049,.859,1.328,yew)
 p.at(80.301,738.202,0,(q,l)=>fountainGrass(q,l,0,0,rng(1023),.852,.718))
 p.border(54.981,736.819,54.955,740.668,.729,1.194,yew,0xe8b765)
 p.hedge(54.513,746.244,54.614,749.154,1.233,.911,privet)
}

export const twenty=lot(50564,ramonaAddisonRoofs[50564],{base,color:body,trim,shingles:tile,side:M.CLAP},grounds,details)
