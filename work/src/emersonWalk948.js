// 948 is the Emerson entrance to the corner garden. From the street
// the visitor sees over a short timber fence to the raised side deck.
// The detached garage opens the other way onto the Addison driveway.
import {Frame,edge,inside} from './mesh.js'
import {M,pi,tint,rng,cos,sin} from './palette.js'
import {wood,facing,dividedLight} from './porchFrame.js'
import {roof,roofProfile,wall} from './roof.js'
import {course,downspout} from './woodwork.js'
import {cedarFence} from './lincolnDetails.js'
import {bush,pots,tuft} from './garden.js'
import {boards,sectionalDoor,clearBed} from './emersonWalkGates.js'
import {arbor,mailbox,patio,walker} from './emersonWalkPatio.js'
import {ogee} from './emersonWalkOgee.js'

const ash=0x8c775d,pearl=0xe5deca,brown=0x885843,iron=0x3e4742
const clay=0xb08c67
const deck=.696,entry=667.564
const asphalt=[-8.755,659.931,-15.405,659.931,-15.405,669.683,-8.755,669.683]
const service=[-29.763,667.553,-24.928,667.553,-24.865,668.518,-24.271,669.876,
 -23.872,670.273,-23.761,672.384,-24.526,673.772,-26.447,674.571,-29.355,674.926,
 -30.231,674.923,-30.213,667.558]
const walk=[-15.404,666.963,-16.265,666.963,-16.716,667.145,-17.029,667.557,
 -17.289,668.961,-17.631,669.516,-18.277,669.765,-24.528,669.765,-24.505,670.837,
 -18.862,670.837,-18.862,672.879,-16.824,672.879,-16.824,670.706,
 -16.437,669.913,-16.074,669.299,-15.856,668.355,-15.685,668.217,-15.404,668.217]
const paved=.142,slab=.145

function outbuilding(b,row,l){
 const shell=0xd7d2bf,trim=0xe2d6bc
 roof(b,row,l,{color:shell,side:M.CLAP,trim,shingles:0x857971,finish:M.ROOF,chimney:false})
 for(let i=0;i<4;i++){
  const f=facing(b,row,i),w=edge(row[4],i).w
  wall(f,roofProfile(row,i,w),.198,shell,M.CLAP,0x958979)
  for(let s of [-1,1])wood(f,s*(w*.5-.048),1.173,.008,.116,2.133,.073,trim)
  if(i%2){
   if(i===3)sectionalDoor(f,4.726,1.807,l,0xddd9cd,trim,7)
   wood(f,0,2.183,.071,w+.046,.121,.112,trim)
   for(let s of [-1,1])f.beam([0,3.284,.044],[s*2.912,2.168,.044],.092,.078,trim,M.PLANK)
   if(l){
    f.front(0,2.873,.017,.565,.271,0x594736,M.PLANK)
    for(let j=-2;j<=2;j++)wood(f,0,2.873+j*.052,.042,.556,.024,.051,trim)
    for(let s of [-1,1])f.beam([s*1.487,2.266,.044],[s*.387,2.833,.044],.085,.086,trim,M.PLANK)
   }
  }else{
   const x=i===0?1.916:-1.916
   dividedLight(f,x,1.682,.699,.796,1,2,0xd6c8aa,l,.021,0x607365)
   for(let s of [-1,1])wood(f,x+s*.378,1.684,.069,.045,.886,.061,0x765f47)
   course(f,0,0,w,.193,2.162,shell,l,.137)
   if(l)for(let j=-5;j<=5;j++){
    const u=j*.586
    f.beam([u,2.207,.013],[u,2.121,.197],.067,.065,trim,M.PLANK)
   }
   downspout(f,2.859,.028,2.227,0xb6ae98,l,.132)
  }
 }
}

function deckDoor(q,l){
 const ink=0x2d353a,casing=0xf0e8d4
 wood(q,0,1.75,.048,1.198,2.176,.101,casing)
 wood(q,0,1.703,.109,1.005,2.044,.081,ink)
 wood(q,0,2.864,.073,1.284,.088,.146,casing)
 wood(q,0,.707,.123,1.115,.07,.189,0x776653)
 if(l){
  for(let s of [-1,1]){
   for(let [y,h] of [[1.092,.544],[1.774,.664],[2.315,.292]]){
    const x=s*.231
    wood(q,x,y,.159,.399,h,.035,0x465055)
    wood(q,x,y,.176,.345,h-.054,.02,0x242d33)
    wood(q,x,y,.188,.302,h-.108,.016,0x374046)
   }
   q.beam([0,2.621,.188],[s*.409,2.413,.188],.025,.028,0x505958,M.PLANK)
  }
  q.box(.427,1.662,.181,.067,.206,.071,0x856338,M.METAL)
  q.ball(.427,1.672,.258,.04,0xb08547,M.METAL)
  q.box(.762,2.013,.069,.093,.154,.072,0x735a3d,M.METAL)
  q.disk(.762,2.016,.107,.035,.035,0xc7b788,M.METAL)
  for(let s of [-1,1]){
   q.pipe([0,3.495,.143],[s*.137,3.416,.228],.036,iron,M.METAL)
   q.pipe([s*.137,3.417,.228],[s*.202,3.353,.287],.049,iron,M.METAL,.08)
   q.ball(s*.201,3.345,.291,.054,0xffdda1,M.GLOW,.046)
  }
  q.box(0,3.482,.064,.187,.113,.138,iron,M.METAL)
 }
}

function rail(f,w,l){
 wood(f,0,1.573,0,w+.059,.067,.104,clay)
 wood(f,0,.767,0,w,.063,.074,ash)
 for(let s of [-1,1])wood(f,s*w*.5,1.09,0,.092,.996,.092,ash)
 const n=Math.round(w/(l?.142:.237))
 for(let i=1;i<n;i++)wood(f,(i/n-.5)*w,1.086,.027,.04,.957,.045,i%2?clay:0x9d815f)
}

function veranda(f,l,nav){
 const side=f.sub(-17.47,673.01,pi-.00174)
 if(nav){
  nav.rect(f,-20.976,671.955,4.541,2.149,.061)
  nav.rect(f,-18.272,671.998,.977,1.598,.044)
  return
 }
 // Side elevation of 181. The deep blue door is almost at the stair,
 // with one of the short curved upper lights immediately to the left.
 deckDoor(side.sub(2.17,0),l)
 ogee(side,.886,2.404,.987,1.128,l)
 ogee(side,3.791,2.011,1.014,1.558,l,'plain')
 for(let x of [-4.47,-2.19])ogee(side,x,2.136,.897,1.432,l)
 wood(side,0,3.521,.06,11.52,.201,.158,brown)
 course(side,0,.003,11.39,.876,3.414,pearl,l,.145)
 downspout(side,-1.053,.024,3.493,0xb2a58d,l,.244)
 const core=f.sub(-20.977,671.944)
 wood(core,0,deck-.077,0,4.598,.146,2.159,ash)
 for(let x of [-2.196,0,2.189])for(let z of [-.962,.957])
  wood(core,x,.356,z,.119,.541,.117,0x6e5640)
 if(l)for(let i=-7;i<=7;i++)
  wood(core,0,deck-.008,i*.142,4.594,.036,.135,tint(clay,.91+.026*(i%3)))
 rail(core.sub(0,-1.023,pi),4.516,l)
 rail(core.sub(-2.236,0,pi/2),1.993,l)
 patio(core.sub(-.617,-.034,pi,deck+.011),l)
 const toe=f.sub(-17.776,671.973,-pi/2)
 for(let i=0;i<3;i++){
  const h=paved+(deck-paved)*(i+1)/4
  wood(toe,0,h-.035,-.158-i*.302,1.425,.077,.312,0x9f805e)
  wood(toe,0,h-.102,-.037-i*.302,1.404,.114,.053,0x6f563c)
 }
 for(let s of [-1,1]){
  const x=.731*s
  toe.beam([x,.183,.008],[x,.643,-.974],.111,.063,ash,M.PLANK)
  toe.beam([x,1.069,.051],[x,1.575,-1.005],.072,.092,clay,M.PLANK)
  for(let j=0;j<6;j++)wood(toe,x,.614+j*.092,-.029-j*.183,j?.046:.091,.956,j?.046:.091,ash)
 }
 if(!l)return
 // A bundled hose hangs beside the corner service cabinet.
 wood(side,-.78,.77,.194,.852,1.227,.337,0xbbaa89)
 wood(side,-.78,1.408,.204,.933,.087,.396,0x786d54)
 for(let i=0;i<27;i++){
  const t=j=>[-.148+.102*cos(j*.682),.782+.519*sin(j*.682),.171+.0044*j]
  side.pipe(t(i),t(i+1),.018,0x28493f,M.PLA,.018,6,false)
 }
}

function doorleaf(q,l){
 const frame=0x35493f,honey=0xb2763e
 for(let s of [-1,1]){
  wood(q,s*.563,.638,0,.085,.982,.091,0x95663c)
  wood(q,0,.653+s*.334,0,1.114,.072,.085,0x85613c)
 }
 for(let j=-4;j<=4;j++){
  const x=j*.116,h=.866+.081*cos(j*.723)
  wood(q,x,.193+h/2,.051,.079,h,.035,j%2?honey:0x9e6738)
  q.ball(x,h+.19,.051,.041,honey,M.PLANK,.052,.02,6)
 }
 if(l){
  q.box(-.504,.889,.119,.173,.053,.082,frame,M.METAL)
  q.box(-.486,.698,.107,.046,1.086,.046,pearl,M.METAL)
 }
}

function fence(f,l,nav){
 const q=f.sub(-15.408,entry,-pi/2)
 const gate=q.sub(.694,0,-1.742).sub(-.565,0)
 const rollingFrame=f.sub(-16.828,666.463,-.214,.118)
 const northern=f.sub(-20.151,659.881)
 cedarFence(northern,21.685,1.277,l,nav,0x8b684c,.251)
 if(nav){
  nav.wall(-15.409,659.881,-15.409,666.859,.052)
  nav.wall(-15.409,668.276,-15.409,669.742,.078)
  nav.wall(-15.409,669.735,-9.301,669.735,.068)
  nav.rect(gate,0,0,1.166,.142,.054)
  nav.rect(rollingFrame,0,0,.633,.761,.043)
  return
 }
 boards(q.sub(-1.434,0),1.469,1.427,l,ash,.163)
 boards(q.sub(4.188,0),6.995,1.359,l,0x877354,.162)
 boards(f.sub(-12.337,669.738,pi),6.175,1.408,l,0x9d7651)
 for(let u of [-2.141,-.724,.717,2.457,4.223,5.979,7.631])
  wood(q,u,.851,-.057,.105,1.477,.143,u<0?0x755944:0x9d744d)
 for(let x of [-9.405,-11.396,-13.419])
  wood(f,x,.855,669.737,.115,1.478,.123,0x7d5637)
 mailbox(q.sub(-1.058,.006),l)
 doorleaf(gate,l)
 if(l)walker(rollingFrame,l)
}

function planting(f,l,nav){
 if(nav){
  nav.rect(f,-19.803,664.048,1.168,.926,.083)
  nav.wall(-21.741,661.428,-18.943,663.092,.496)
  nav.wall(-24.241,667.76,-23.823,668.884,.396)
  nav.disc(-14.038,670.877,.624)
  return
 }
 const r=rng(948125)
 arbor(f.sub(-19.803,664.048,-.128),l)
 for(let [x,z,w,h,c] of [
  [-12.049,670.499,.669,1.66,0x355034],[-14.038,670.877,1.218,2.383,0x4f632d],
  [-15.163,671.491,.916,1.971,0x5b7039],[-13.648,672.188,.594,1.027,0x6b7841],
  [-16.028,661.878,.716,1.763,0x435630],[-17.049,661.638,.593,1.13,0x6e7633],
  [-17.861,662.581,.667,1.426,0x596933],[-18.997,662.915,.754,1.614,0x385831],
  [-19.815,662.657,.686,1.716,0x527432],[-20.723,662.47,.886,1.921,0x406036],
  [-21.417,661.742,.838,1.313,0x4a7035],[-22.064,661.123,.789,1.466,0x597732],
  [-23.981,667.975,.634,1.162,0x426138],[-23.929,668.871,.678,1.098,0x456a34],
  [-23.671,671.477,.387,1.394,0x426235],[-23.182,672.31,.42,2.086,0x48612e]
 ])bush(f,x,.112,z,w,h,c,r,l,h<1.21?0xd9c185:0)
 if(!l)return
 for(let i=0;i<19;i++){
  let x=r.b(-22.976,-16.61),z=r.b(660.218,662.451)
  tuft(f,x,.132,z,r.b(.351,.535),r.b(.342,.618),0x648047,r)
 }
 pots(f,-15.735,668.927,r,l,.639,0xf9cb83,.106)
 pots(f,-16.513,672.117,r,l,.671,0xae5152,.115)
}

function paving(f,nav){
 if(nav){
  nav.drives.push({id:51609,f:new Frame(null,-5.442,665.391,-pi/2),drive:[0,0,5.416],ds:0})
  return
 }
 f.b.poly([asphalt],paved,0x78746c,M.ROAD)
 f.b.poly([service],slab,0xbdb1a1,M.CONCRETE)
 f.b.poly([walk],paved,0xc1b6a5,M.CONCRETE)
}

function prepare(data){
 clearBed(data,-25.613,659.813,-9.316,673.016)
}

export const emerson948={
 id:51609,prepare,
 extent:[-30.331,659.912,-8.754,674.927],
 grade:(x,z)=>inside(x,z,asphalt)||inside(x,z,walk)?paved:inside(x,z,service)?slab:null,
 draw(b,row,l){
  const f=new Frame(b)
  outbuilding(b,row,l)
  paving(f,null)
  fence(f,l,null)
  veranda(f,l,null)
  planting(f,l,null)
 },
 walls(g,row){
  const f=new Frame(null)
  g.poly(row[4])
  paving(f,g)
  fence(f,0,g)
  veranda(f,0,g)
  planting(f,0,g)
 }
}
