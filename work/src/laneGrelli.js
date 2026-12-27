import {Frame} from './mesh.js'
import {pi,round,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,pane} from './millwork.js'
import {chair} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {lantern} from './laneDetails.js'

import {paintedDoor,woodenSash} from './laneCottage.js'
import {gable} from './lanePerry.js'
import {grelliCars} from './laneCars.js'
// The Grelli, 440–446 Webster. A long low gable between two hipped-down
// sheds, a deck wrapping the outer corner and single-storey carports.
const east=-pi/2,west=pi/2,z0=-57.389,
 plaster=0xd2be9e,trim=0xf4ecdc,walnut=0x775548,taupe=0xa58a71,
 teal=0x385650,sill=0xbfa993,roof=0x6f6359,deck=0x816654,
 sand=0xcab9a2,steel=0x42464a,paving=0xb6a492,railing=0x543d32,
 garageX=651.886,front=664.578,end=646.972
function shed(q,l,w,y,h,d){
 q.b.quad(q.p(-w/2,y,d),q.p(w/2,y,d),q.p(w/2,y+h,0),q.p(-w/2,y+h,0),roof,M.ROOF)
 q.b.quad(q.p(w/2,y-.103,d),q.p(-w/2,y-.103,d),q.p(-w/2,y+h-.103,0),q.p(w/2,y+h-.103,0),walnut,M.PLANK)
 q.box(0,y-.103,d,w+.181,.218,.147,walnut,M.PLANK)
 for(let s of [-1,1])q.beam([s*w/2,y-.115,d+.058],[s*w/2,y+h-.115,-.038],.198,.172,walnut,M.PLANK)
 if(l)for(let j=-6;j<=6;j++)q.beam([j*w/13.3,y-.183,d-.046],[j*w/13.3,y+h-.183,.011],.093,.124,deck,M.PLANK)
}
function handrail(q,l,w,b=3.036,h=.954){
 for(let y of [b+.138,b+h])q.box(0,y,0,w,.063,.089,railing,M.METAL)
 for(let x of [-w/2,0,w/2])q.box(x,b+h/2,0,.061,h+.146,.071,railing,M.METAL)
 if(!l)return
 let n=round(w/.126)
 for(let i=0;i<n;i++)q.box(((i+.5)/n-.5)*w,b+h*.549,0,.031,h-.082,.032,railing,M.METAL)
}
function deckSide(q,l){
 // An uninterrupted low rail terminates at the side stair.
 let v=q.sub(666.07,z0,east),w=12.668
 v.box(0,2.946,0,w,.226,2.791,deck,M.PLANK)
 v.box(0,2.833,1.344,w+.094,.243,.144,walnut,M.PLANK)
 handrail(v.sub(0,1.304),l,w)
 for(let s of [-1,1]){
  let t=v.sub(s*(w/2-.042),0,-s*pi/2)
  v.beam([s*6.298,5.109,1.165],[s*6.298,6.103,-1.591],.192,.169,walnut,M.PLANK)
  v.beam([s*6.298,4.559,1.095],[s*6.298,5.488,.105],.092,.132,walnut,M.PLANK)
  v.beam([s*6.298,4.617,-1.16],[s*6.298,5.498,-.133],.093,.13,walnut,M.PLANK)
  handrail(t,l,2.668)
  for(let u of [-1.154,1.094]){
   t.box(u,1.484,0,.164,2.718,.166,deck,M.PLANK)
   t.box(u,.304,0,.241,.356,.243,taupe,M.STONE)
   t.box(u,4.139,0,.127,2.299,.142,walnut,M.PLANK)
  }
 }
 for(let s of [-1,1])v.box(s*1.923,1.584,1.274,.129,2.899,.194,deck,M.PLANK)
 if(l){
  let R=rng(444)
  for(let x of [-4.53,-3.317,1.927,4.827])pots(v,x,.86,R,l,.813,x<0?0xc36e55:0,3.065)
  chair(v.sub(-1.636,.034,-.313,3.061),l,taupe,walnut)
  chair(v.sub(.761,-.022,.477,3.061),l,trim,walnut)
  v.pole(-.403,0,3.07,.592,.087,steel,M.METAL,.073,7)
  v.pole(-.403,0,3.656,.038,.381,0xab7550,M.PLANK,.373,11)
 }
 let e=q.sub(663.838,-51.372)
 e.box(0,2.938,0,1.721,.211,1.841,deck,M.PLANK)
 e.box(.614,1.457,.671,.144,2.724,.148,walnut,M.PLANK)
 handrail(e.sub(0,.868),l,1.666)
 let h=2.832,n=15,d=.251
 for(let j=0;j<n;j++){
  let y=3.022-h*(j+.24)/n
  e.box(-.821-d*(j+.5),y,.169,d+.013,.091,1.203,walnut,M.PLANK)
  if(l)e.box(-.847-d*(j+.84),y-.061,.169,.052,.076,1.144,taupe,M.PLANK)
 }
 for(let z of [-.426,.739]){
  e.beam([-.842,2.894,z],[-.832-d*n,.061,z],.212,.112,walnut,M.PLANK)
  e.beam([-.878,3.948,z],[-.884-d*n,1.162,z],.067,.073,railing,M.METAL)
  if(l)for(let i=0;i<=n*2;i++)e.box(-.853-d*i*.5,3.416-h*i/(2*n),z,.027,1.088,.034,railing,M.METAL)
 }
}
function units(q,l){
 let w=front-end,v=q.sub((front+end)*.5,z0),r=rng(440)
 gable(q.sub(front+.411,z0,east),l,12.952,w+.858,5.418,2.213,roof,plaster,walnut,M.CLAP)
 shed(q.sub(front-.058,z0,east),l,13.817,5.207,1.138,2.95)
 shed(q.sub(end+.084,z0,west),l,11.574,5.339,.91,2.174)
 v.box(0,4.171,0,w,2.723,10.592,plaster,M.STUCCO)
 v.box(0,1.443,-2.57,w,2.938,5.711,plaster,M.STUCCO)
 v.box(5.395,1.375,2.796,w-10.753,2.794,5.066,sand,M.STUCCO)
 v.box(0,2.911,-.052,w+.116,.185,10.93,walnut,M.PLANK)
 v.box(0,5.382,0,w+.222,.188,11.321,trim,M.PLANK)
 let e=q.sub(front,z0,east)
 for(let x of [-3.29,3.073]){
  woodenSash(e,l,x,.937,2.417,1.236,2,0,trim,0xa7a898,0)
  pane(e,x,2.212,3.239,5.127,2,trim,23,l,.079,0,.066,0x8e9599)
  e.box(x,3.172,.149,2.431,.122,.254,taupe,M.STONE)
 }
 paintedDoor(e.sub(.021,0,0,.266),l,1.119,2.142,teal,trim,444,.572)
 lantern(e,-.899,2.176,.209,l,false,steel)
 e.box(0,.19,.513,1.804,.178,1.051,paving,M.CONCRETE)
 woodenSash(e,l,-.021,3.979,1.285,.803,2,0,trim)
 if(l){
  e.box(0,5.928,.542,1.973,.681,.172,trim,M.CLAP)
  for(let i=-2;i<=2;i++)e.box(0,5.921+i*.089,.656,1.773,.05,.054,walnut,M.PLANK)
 }
 let t=q.sub((front+end)/2,z0-5.442,pi)
 for(let i=0;i<4;i++)for(let y of [1.254,3.968])woodenSash(t,l,(i-1.5)*4.018,y,1.642,1.011,2,0,trim,0x9ca196,0)
 paintedDoor(t.sub(4.019,.028,0,.242),l,.969,2.049,0x6a7865,trim,442,.243)
 let s=q.sub((front+end)/2,z0+5.306)
 for(let x of [-6.88,-3.061,.837,4.769])woodenSash(s,l,x,3.77,1.671,1.243,2,0,trim)
 paintedDoor(s.sub(7.721,.043,0,3.054),l,.976,2.13,teal,trim,440,.361)
 woodenSash(s,l,7.165,1.039,1.421,1.198,2,0,trim)
 paintedDoor(s.sub(2.801,.011,0,.233),l,.912,2.08,0x855442,trim,446,.184)
 lantern(s,3.466,2.143,.191,l)
 let w0=q.sub(end,z0,west)
 for(let x of [-3.057,2.781])woodenSash(w0,l,x,3.844,1.713,1.23,2,0,trim)
 pane(w0,-2.714,3.127,.321,2.432,3,trim,23,l,.109,0,.06)
 w0.box(-2.742,.171,.915,4.928,.142,1.931,paving,M.CONCRETE)
 for(let x of [-4.336,-.792])pots(w0,x,.748,r,l,.934)
}
function parking(q,l){
 let g=q.sub(garageX,-51.486)
 g.box(0,.065,-2.39,11.518,.171,5.847,0x9f948b,M.CONCRETE)
 g.box(0,2.797,-2.636,11.717,.183,6.057,deck,M.PLANK)
 g.box(0,1.451,-5.561,11.537,2.763,.151,sand,M.STUCCO)
 g.box(0,2.714,.348,11.591,.321,.134,walnut,M.PLANK)
 for(let x of [-5.457,.038,5.304])g.box(x,1.426,.093,.149,2.769,.158,walnut,M.PLANK)
 for(let k=-2;k<=2;k++){
  if(l){
   g.box(k*2.666,.149,-2.408,.046,.019,5.052,0xd7d3c8,M.STONE)
   g.box(k*2.666,2.611,-2.635,.093,.227,5.823,deck,M.PLANK)
  }
 }
 for(let x of [-2.716,2.693])g.box(x,2.669,-4.395,1.194,.051,.146,paper,M.GLOW)
 g.box(-5.349,1.345,-4.963,.487,2.331,.564,deck,M.PLANK)
}
function yard(q,l){
 let R=rng(446)
 q.box(670.938,.058,z0,12.431,.165,1.362,0xbba997,M.CONCRETE)
 for(let [x,z,w,d]of [[670.967,-60.611,6.923,4.611],[670.936,-54.438,6.858,4.352]]){
  let v=q.sub(x,z)
  v.flat(0,.142,0,w,d,0x688142,M.GRASS)
  for(let j=-2;j<=2;j++)bush(v,-2.788,.162,j*.695,.455,R.b(.46,.856),R.pick([0x506d32,0x6c763c,0x55703a]),R,l,j===1?0xc45d4a:0)
  if(l)for(let j=0;j<17;j++)tuft(v,R.b(-3.1,1.881),.147,R.b(-d*.39,d*.39),.14,.212,0x8b8841,R)
 }
 let h=q.sub(671.54,-58.807,east)
 h.box(0,.659,0,.101,1.156,.133,deck,M.PLANK)
 for(let i=0;i<4;i++){
  let y=.574+i*.161
  h.box(0,y,0,.441,.139,.264,0x797b76,M.METAL)
  h.box(0,y+.038,.149,.286,.029,.032,steel,M.METAL)
 }
 h.box(0,1.26,0,.637,.219,.175,deck,M.PLANK)
 if(l)sign(h,0,1.271,.103,.551,.125,'440 – 446',trim,'Sans',638,0)
}
function grelli(b,r,l){
 let q=new Frame(b)
 units(q,l)
 deckSide(q,l)
 parking(q,l)
 yard(q,l)
}
export const grelliApts={57907:grelli}
export function grelliWalls(g,r){
 if(r[0]!==57907)return false
 let q=new Frame(null)
 g.poly([end,z0-5.427,end,z0+.277,657.733,z0+.277,657.733,z0+5.288,front,z0+5.288,front,z0-5.427],.191)
 for(let z of [-6.29,6.29])for(let x of [664.965,667.18])g.rect(q,x,z0+z,.176,.207)
 for(let z of [-1.923,1.923])g.rect(q,667.344,z0+z,.178,.222)
 for(let i of [-5.457,.038,5.304])g.rect(q,garageX+i,-51.393,.213,.19)
 g.rect(q,661.176,-51.244,4.266,1.211)
 g.rect(q,664.446,-50.701,.194,.218)
 g.rect(q,671.54,-58.807,.267,.534)
 g.rect(q,668.06,-60.612,.877,3.467)
 g.rect(q,668.058,-54.438,.881,3.471)
 grelliCars(g)
 return true
}

