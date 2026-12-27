// Forest Homes, 550–564. Eight small gabled dwellings. The paired
// outlines in the survey enclose two distinct roof pitches each.
// Put doors along the shared walk and balconies on the private side.
import {Frame,unit,segment} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {profile,spindles} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {skin,pair,border,pave,cart} from './eastHomeParts.js'
import {slider,boxDoor,rail} from './eastHomeModern.js'
import {forestParking} from './eastHomeForestCourt.js'
import {slats} from './eastHomeContemporary.js'
import {bush,tuft,pots} from './garden.js'
import {chair} from './props.js'

const h=pi/2,door=0x516553,red=0xba5848,brick=0xb16e52,copper=0x99543a,brown=0x695048
const ink=0x534234,lead=0x544d46,cedar=0x925b40
const paper=0xf2e7d4,porcelain=0xe8ded2,burlap=0xc6b09a,stone=0xb6a18c,ivory=0xf7e8c9
const straw=0xe2d3b5,cream=0xe2ceb5,plaster=0xe3d8c4
const bay=0x4f635c,evergreen=0x476031,box=0x46552c,fern=0x768141
const sage=0x848d6d,lawn=0x808751,walnut=0x76533a,slate=0x666160
const glazing=0xa6aaa2,blush=0xd67771,stem=0x7e863f,pink=0xe9a28c
const paving=0xb9b0a4,shale=0x606466,dune=0xd2c8b0
const root=0x735942,sand=0xbda992,chalk=0xf9ebdb,timber=0x86654b,olive=0x879744
const roof=0x65605c,white=0xfcf4dc,greenBlue=0x4a6067,iron=0x3d342c

function sash(f,l,x,y,w,t,trim,n=2,shade=.189,blind=true){
 const q=f.sub(x,.074,0,y)
 q.box(0,0,0,w+.188,t+.188,.187,tint(trim,.58),M.PLANK,29)
 slider(q,l,0,0,.098,w,t,n,trim,shade,glazing)
 q.box(0,-t*.5-.083,.115,w+.327,.123,.287,trim,M.PLANK,31)
 q.box(0,t*.5+.062,.091,w+.17,.088,.154,trim,M.PLANK,31)
 if(!l)return
 for(let j of pair)q.box(w*.5*j,0,.167,.078,t+.123,.084,trim,M.PLANK)
 if(blind)q.box(0,t*.182,.158,w,.038,.061,trim,M.PLANK)
 if(l===2)for(let j of pair)q.box(j*w*.357,-t*.5-.198,.091,.083,.14,.202,tint(trim,.861),M.PLANK,31)
}
function louver(f,l,x,y,w,t,c){
 const q=f.sub(x,.134,0,y)
 q.box(0,0,0,w,t,.103,c,M.PLANK,31)
 if(!l)return
 for(let k of pair)q.box((w-.046)*k*.5,0,.072,.063,t,.052,tint(c,1.093),M.PLANK)
 for(let i of [-1,0,1])q.box(0,i*(t-.106)*.499,.079,w,.081,.069,tint(c,1.149),M.PLANK,31)
 if(l===2)for(let i=0,n=Math.round(t/.097);i<n;i++)q.box(0,t*((i+.5)/n-.5),.06,w-.087,.053,.044,tint(c,1.046),M.PLANK,29)
}
function planter(f,l,w,seed){
 let R=rng(seed)
 f.box(0,.137,0,w,.263,.358,cedar,M.PLANK,31)
 f.flat(0,.269,0,w-.071,.271,root,M.SOIL)
 f.box(0,.259,.172,w+.061,.074,.076,timber,M.PLANK,31)
 if(!l)return
 for(let k of pair){
  f.box(k*(w-.043)*.5,.259,0,.08,.067,.392,timber,M.PLANK)
  f.beam([k*w*.37,-.211,-.155],[k*w*.37,.038,.151],.062,.049,ink,M.METAL)
 }
 if(l<2)return
 let bloom=R.pick([pink,red,blush,white])
 for(let j=0;j<12;j++){
  let x=w*(j/12-.467),y=R.b(.248,.431),z=R.b(-.12,.266)
  f.ball(x,y,z,R.b(.064,.185),R.pick([fern,stem,box]),M.MOSS,.131,.136,5)
  if(j%2)f.ball(x+.052,y+.086,z+.043,.064,bloom,M.FABRIC,.048,.059,5)
 }
}
function balcony(f,l,w,d,base,c,seed){
 f.box(0,base-.137,d*.482,w+.216,.253,d+.125,c,M.PLANK)
 f.box(0,base-.021,d*.519,w+.277,.081,d+.136,tint(c,1.3),M.PLANK)
 if(l===2)for(let j=0,n=Math.round(w/.118);j<n;j++)f.box(w*((j+.5)/n-.5),base+.018,d*.511,w/n-.011,.026,d+.006,tint(c,1.083+.033*(j*7%6)),M.PLANK,31)
 for(let k of pair){
  let x=w*.5*k
  f.box(x,base+.446,d,.117,1.119,.117,c,M.PLANK)
  f.box(x,base+1.021,d,.166,.089,.166,tint(c,1.165),M.PLANK)
  spindles(f.sub(x,d*.5,h*k),0,0,base,d,.981,c,l,false)
  if(l)f.beam([x*.844,base-.914,.047],[x*.844,base-.18,d*.767],.121,.146,c,M.PLANK)
 }
 spindles(f,0,d,base,w,.979,c,l,false)
 if(l)planter(f.sub(-w*.196,d+.17,0,base+.793),l,w*.347,seed)
}
function porch(f,l,number,base,colour,t,covered=true){
 const g=f.sub(0,0,0,base)
 g.box(0,1.097,.041,1.437,2.226,.159,t,M.PLANK,29)
 boxDoor(g.sub(-.148,.13),l,colour,true)
 g.front(.506,1.117,.143,.203,1.841,glazing,M.WINDOW)
 for(let i=0;i<5;i++)g.box(.502,.447+i*.342,.157,.225,.033,.041,t,M.PLANK,31)
 g.box(0,.047,.317,1.611,.091,.593,dune,M.STONE,31)
 g.box(0,.043,.688,1.407,.058,.264,paving,M.STONE,31)
 sconce(g,-.944,1.717,.071,l)
 g.box(.977,1.741,.101,.535,.231,.115,iron,M.METAL,31)
 if(l)sign(g,.977,1.744,.167,.473,.171,String(number),chalk,'Serif',651,3)
 if(!covered)return
 g.box(.044,2.274,.371,2.61,.147,.822,t,M.PLANK)
 for(let k of pair)g.beam([1.156*k,1.835,.062],[1.156*k,2.267,.763],.077,.08,t,M.PLANK)
 g.b.quad(g.p(-1.292,2.599,.042),g.p(-1.292,2.368,.804),g.p(1.303,2.368,.804),g.p(1.303,2.599,.042),roof,M.ROOF)
}
function chimney(f,l,b,t,c){
 f.box(0,(b+t)/2,0,.743,t-b,.652,c,M.STUCCO)
 f.box(0,t-.109,0,.874,.137,.813,tint(c,.902),M.STUCCO)
 f.box(0,t+.058,0,.789,.122,.74,paper,M.CONCRETE)
 for(let s of pair){
  f.pole(.177*s,0,t+.092,.422,.114,lead,M.METAL,.116,l===2?9:6)
  f.pole(.177*s,0,t+.51,.073,.151,ink,M.METAL,.157,7)
 }
}
function dormer(f,l,x,v,d,y,T,c){
 // Low shed projects from one roof slope over the second bedroom.
 // The measured section rises more gently over this part of the roof.
 let X=.491*Math.sign(x),u=f.p(X,T,v),a=f.p(x,y,v),b=f.p(x,y,v-d),p=f.p(X,T,v-d)
 f.b.quad(u,a,b,p,slate,M.ROOF,unit((T-y)*Math.sign(x)*f.u,Math.abs(x-X),(T-y)*Math.sign(x)*f.v),[0,0,1.5,1.7])
 f.box(x,y-.083,v-d/2,.145,.196,d+.147,c,M.PLANK)
 f.box(x*.981,y-.694,v-d/2,.148,1.338,d-.066,burlap,M.PLANK)
 for(let z of [v,v-d]){
  f.b.tri(f.p(X,T,z),f.p(x,y,z),f.p(x,y-1.326,z),burlap,M.PLANK)
  f.beam([X,T-.022,z],[x,y-.039,z],.132,.126,c,M.PLANK)
 }
 let q=f.sub(x,v-d/2,-h*Math.sign(x))
 slider(q,l,0,y-.737,.052,d-.39,.927,3,c,.171,glazing)
 if(l)q.box(0,y-1.293,.076,d,.113,.186,c,M.PLANK)
}
function gable(q,l,a,d,b,t,hl,hr,C,roof,fascia){
 const min=Math.min(hl,hr)
 skin(q,0,-.5*d,2*a,d,b,min-.017,C,M.STUCCO)
 profile(q,[[-a-.298,hl],[0,t],[a+.287,hr]],d,roof,C,fascia,l,M.STUCCO,M.ROOF,.317)
 for(let k of pair){
  const top=k<0?hl:hr
  if(top>min+.059)skin(q,k*(a-.078),-d*.5,.159,d-.031,min-.093,top-.024,C,M.STUCCO)
  q.box(k*a,(min+b)/2,.033,.159,min-b-.011,.148,tint(C,.919),M.STUCCO,31)
  q.box(k*a,top-.226,-d*.5,.431,.082,d+.616,burlap,M.PLANK)
  downspout(q.sub(k*a,-.043,-k*h),0,.101,top-.119,fascia,l)
  if(l)q.box(k*(a+.347),top-.063,-d*.5,.098,.133,d+.622,tint(fascia,1.047),M.METAL,31)
 }
 q.box(0,b+.087,.023,2*a,.197,.158,tint(C,.781),M.STUCCO,31)
 if(l){
  let g=q.sub(0,.094)
  for(let [i,w] of [.783,.676,.494,.297].entries())g.box(0,t-.921+i*.115,.052,w,.055,.101,fascia,M.PLANK,31)
  for(let s of pair)g.beam([s*(a+.26),s>0?hr-.061:hl-.061,-.073],[0,t-.031,-.073],.119,.181,tint(fascia,.855),M.PLANK)
 }
}
function bed(q,l,seed,w,d){
 const R=rng(seed)
 q.flat(0,.123,0,w,d,root,M.SOIL)
 if(!l)return
 let n=Math.max(3,Math.ceil(w*d*.621))
 for(let i=0;i<n;i++){
  const u=w*R.b(-.396,.389),v=d*R.b(-.371,.371)
  bush(q,u,.145,v,R.b(.274,.557),R.b(.616,.949),R.pick([box,evergreen,fern]),R,l,R()>.516?blush:0)
  if(l===2)tuft(q,u+.22,.138,v+.17,.372,R.b(.239,.579),R.pick([olive,lawn,sage]),R)
 }
}
function west550(b,r,l,nav){
 const f=new Frame(b,0,0),p=f.sub(619.896,311.139,pi-.019)
 forestParking(f,l,nav)
 if(nav){
  nav.rect(f,620.163,322.634,.133,6.623,.019)
  nav.rect(f,613.385,319.538,.137,10.057,.023)
  nav.rect(f,617.077,324.804,6.947,.149,.022)
  nav.rect(f,622.706,323.963,1.833,.783,.066)
  nav.rect(f,623.18,319.733,1.736,.843,.029)
  return
 }
 gable(p,l,4.648,8.19,.517,7.672,3.904,3.902,cream,0x635f5c,brown)
 dormer(p,l,-4.437,-2.621,3.782,5.619,7.531,walnut)
 // A full pair of French doors over the garage, below the high pair
 // of casements and the small louver just beneath the steep ridge.
 sash(p,l,.128,2.116,3.051,2.329,ivory,3,.19,false)
 for(let s of pair)sash(p,l,3.129*s,2.133,1.279,1.622,ivory,1,s<0?.327:.694)
 balcony(p.sub(.128,0),l,3.793,.789,.879,walnut,55071)
 sash(p,l,.122,5.183,2.158,1.87,ivory,2,.081)
 for(let k of pair)louver(p,l,.122+k*1.471,5.023,.502,1.682,bay)
 planter(p.sub(.135,.27,0,3.947),l,2.389,55074)
 for(let [u,z] of [[4.651,-5.684],[-4.654,-2.788]])sash(p.sub(u,z,-Math.sign(u)*h),l,0,2.153,1.379,1.695,paper,2,.479)
 const back=p.sub(0,-8.235,pi)
 porch(back.sub(2.729,.016),l,550,.246,door,ink,true)
 sash(back,l,-1.091,1.805,3.882,2.197,porcelain,3,.109,false)
 sash(back,l,.105,4.999,2.127,1.75,porcelain,2,.431)
 chimney(p.sub(4.173,-5.068),l,2.821,6.147,plaster)
 f.flat(619.137,.124,322.476,11.773,6.473,lawn,M.MOSS)
 slats(f.sub(613.397,319.534,h),l,10.076,1.822,walnut,.164)
 slats(f.sub(620.138,322.346,h),l,6.012,1.798,0x825536,.132)
 slats(f.sub(616.862,324.782),l,6.979,1.775,walnut,.162)
 pave(f.sub(622.621,319.618),1.272,2.293,.148,paving,M.TRAVERTINE)
 f.flat(617.138,.14,320.718,5.416,2.613,stone,M.TRAVERTINE)
 border(f.sub(622.768,323.982),l,1.936,.835,.962,fern,red,55074)
 bed(f.sub(616.326,323.075),l,550745,5.361,1.832)
 if(l){
  chair(f.sub(616.341,320.482,pi+.076,.144),l,0x716453)
  pots(f,623.868,320.417,rng(55088),l,.873,blush,.149)
 }
}
function east564(b,r,l,nav){
 const f=new Frame(b,0,0)
 const g=f.sub(636.326,311.899,pi-.051)
 if(nav){
  nav.rect(f,642.798,313.852,.112,11.513,.028)
  nav.rect(f,638.798,320.215,5.403,.156,.017)
  nav.rect(f,631.426,320.093,2.483,1.083,.042)
  return
 }
 gable(g,l,4.462,7.653,.717,7.79,4.291,4.081,plaster,0x535154,brown)
 dormer(g,l,-4.395,-2.386,3.913,5.857,7.675,walnut)
 // The extension at the left of unit 8 steps below the taller gable
 // and carries the upper terrace toward the stair.
 skin(f,630.569,316.045,3.082,7.388,.521,3.602,plaster,M.STUCCO)
 f.box(630.545,3.651,316.021,3.299,.237,7.617,brown,M.PLANK)
 f.flat(630.56,3.789,316.048,3.249,7.456,paving,M.TRAVERTINE)
 rail(f.sub(630.578,312.272),l,3.141,3.742,.943,ink,5)
 rail(f.sub(629.066,315.935,h),l,7.247,3.742,.943,ink,5)
 rail(f.sub(630.565,319.568),l,3.087,3.742,.943,ink,5)
 sash(f.sub(630.529,312.296,pi),l,0,2.213,1.732,1.572,paper,2,.57)
 sash(g,l,-.34,2.169,2.677,2.061,paper,2,.309,false)
 for(let x of [-3.012,2.47])sash(g,l,x,2.273,1.291,1.547,paper,2,.496)
 for(let x of [-.972,.984]){
  sash(g,l,x,5.28,1.359,1.823,ivory,2,.361)
  planter(g.sub(x,.279,0,4.006),l,1.501,564432+x)
 }
 for(let k of pair)louver(g,l,k*2.114,5.267,.442,1.673,bay)
 chimney(g.sub(-4.047,-6.11),l,2.184,6.348,straw)
 let rear=g.sub(0,-7.694,pi)
 sash(rear,l,-.247,4.922,2.581,1.839,ivory,3,.398)
 sash(rear,l,-1.298,1.956,3.035,1.843,porcelain,3,.09)
 for(let x of [1.831,3.278])sash(rear,l,x,1.977,.85,1.738,porcelain,1,.58)
 for(let z of [313.57,317.212])sash(f.sub(641.201,z,-h),l,0,2.097,2.074,1.455,paper,2,.31)
 porch(f.sub(629.028,318.989,h),l,564,.361,greenBlue,ink)
 sash(f.sub(629.041,314.558,h),l,0,2.031,1.697,1.513,porcelain,2,.431)
 slats(f.sub(642.796,313.929,h),l,11.728,1.673,walnut)
 slats(f.sub(638.823,320.134),l,5.488,1.81,walnut)
 border(f.sub(636.882,320.089),l,3.562,.687,1.029,box,0,56465)
 f.flat(641.932,.128,316.125,1.695,8.667,root,M.SOIL)
 if(l){
  pots(g,5.571,-1.894,rng(5642),l,.862,pink,3.801)
  pots(g,5.931,-4.979,rng(5641),l,.736,blush,3.801)
  pots(f,629.607,319.991,rng(5645),l,.826,pink,.138)
 }
}


function trellis(q,l,w,depth){
 for(let k of pair){
  q.box(k*(w/2-.129),1.297,depth-.152,.153,2.331,.147,walnut,M.PLANK)
  q.box(k*(w/2-.129),2.237,depth-.154,.271,.164,.257,cedar,M.PLANK)
  q.beam([k*(w/2-.13),1.996,depth-.162],[k*(w/2-.506),2.433,depth-.162],.108,.093,walnut,M.PLANK)
 }
 q.box(0,2.431,depth-.146,w+.176,.192,.159,cedar,M.PLANK)
 if(!l)return
 let n=Math.max(3,Math.round(w/.376))
 for(let i=0;i<=n;i++){
  let x=w*(i/n-.5)
  q.box(x,2.589,depth*.509,.076,.142,depth+.407,walnut,M.PLANK)
 }
}
function bedPath(q,x,z,X,Z,w=1.193,seed=0){
 let f=segment(q.b,x,z,X,Z)
 f.box(0,.132,0,f.len+.219,.027,w+.129,sand,M.CONCRETE,31)
 for(let s of pair)f.box(0,.135,w*.51*s,f.len+.029,.025,.111,tint(brick,.949+(s+2)*.035),M.BRICKWALK,31)
 for(let j=0,n=Math.max(1,Math.round(f.len/1.134));j<n;j++){
  let x=f.len*((j+.5)/n-.5)
  f.flat(x,seed?.149+seed*.001:.155,0,f.len/n-.013,w-.082,tint(paving,.97+((j+seed)*7%4)*.02),M.TRAVERTINE)
 }
}
function sharedWalk(q,l){
 q.flat(624.342,.115,330.424,22.504,20.754,lawn,M.MOSS)
 bedPath(q,626.907,319.302,626.907,337.616,1.461)
 bedPath(q,626.183,321.766,621.25,321.766,1.131,1)
 bedPath(q,627.643,322.191,628.686,323.127,.992,2)
 bedPath(q,627.617,325.633,628.941,325.662,1.127,1)
 bedPath(q,626.183,329.12,625.235,329.099,1.111,1)
 bedPath(q,625.284,329.135,622.732,329.364,1.268,2)
 bedPath(q,627.611,333.255,630.577,333.263,1.177,1)
 bedPath(q,626.181,333.776,624.689,333.785,1.074,2)
 bedPath(q,626.166,336.359,619.572,336.359,1.148,1)
 bedPath(q,619.677,336.354,619.662,337.911,1.143,2)
 bedPath(q,627.621,337.091,633.304,337.866,1.087,1)
 bedPath(q,633.257,337.928,634.35,339.681,1.047,2)
 bedPath(q,626.863,337.791,626.612,339.832,1.07,2)
 bed(q.sub(625.21,323.836),l,5503,1.421,1.973)
 bed(q.sub(627.883,324.272),l,5504,.841,.984)
 bed(q.sub(624.971,327.2),l,5505,1.293,1.813)
 bed(q.sub(624.817,331.319),l,5506,2.265,3.021)
 bed(q.sub(627.943,328.869),l,5507,.953,4.478)
 bed(q.sub(629.512,331.347),l,5508,1.923,2.117)
 bed(q.sub(628.714,335.174),l,5509,2.096,1.548)
 bed(q.sub(623.397,334.598),l,5510,1.383,.887)
 bed(q.sub(627.896,339.053),l,5511,1.19,1.188)
 if(!l)return
 for(let [x,z] of [[625.964,320.799],[627.812,324.851],[625.974,327.897],[627.789,332.255],[625.948,335.543],[627.974,337.963]]){
  q.pole(x,z,.121,.493,.061,iron,M.METAL,.057,7)
  q.pole(x,z,.604,.094,.098,0xffe6bc,M.GLOW,.124,9)
  q.pole(x,z,.694,.111,.167,lead,M.METAL,.032,9)
 }
}
function west552(b,r,l,nav){
 const q=new Frame(b,0,0)
 if(nav){
  nav.rect(q,613.184,330.377,.151,11.387,.026)
  nav.rect(q,623.718,334.527,1.336,.829,.017)
  nav.rect(q,624.179,327.296,1.491,1.826,.027)
  nav.rect(q,627.901,328.946,.676,4.164,.036)
  return
 }
 const g=q.sub(618.278,326.136,pi+.023)
 gable(g,l,4.425,8.623,.196,7.162,3.469,3.456,porcelain,slate,brown)
 dormer(g,l,-4.308,-2.754,3.372,5.324,7.065,walnut)
 sash(g,l,-.037,4.624,2.198,1.674,porcelain,2,.36)
 for(let s of pair){
  sash(g,l,s*2.069,1.746,2.518,1.538,burlap,2,s>0?.492:.153)
  louver(g,l,s*1.408,4.636,.438,1.428,door)
 }
 const east=q.sub(622.781,329.379,-h)
 porch(east,l,552,.218,greenBlue,ink)
 sash(east,l,-3.519,1.594,1.886,1.372,paper,2,.492)
 sash(east,l,2.019,1.534,1.446,1.181,paper,2,.217)
 const rear=q.sub(618.086,334.779,.019)
 sash(rear,l,.089,4.618,2.981,2.137,paper,3,.117,false)
 balcony(rear,l,3.553,.921,3.452,walnut,55218)
 sash(rear,l,-1.323,1.467,3.274,2.211,porcelain,3,.089,false)
 sash(rear,l,2.84,1.72,1.752,1.338,paper,2,.261)
 chimney(g.sub(3.562,-3.878),l,1.796,6.071,plaster)
 slats(q.sub(613.153,330.313,h),l,11.427,1.771,brown)
 slats(q.sub(616.159,335.779),l,6.221,1.733,walnut,.133)
 q.flat(616.299,.143,335.253,5.819,1.125,sand,M.TRAVERTINE)
 sharedWalk(q,l)
 if(l){
  const R=rng(552336)
  pots(q,623.061,328.054,R,l,1.031,blush)
  pots(q,623.103,332.064,R,l,.918,pink)
  cart(q.sub(623.66,334.54),l,greenBlue)
 }
}
function eastPair(b,r,l,nav){
 const q=new Frame(b,0,0)
 if(nav){
  nav.rect(q,642.831,334.914,.137,28.621,.017)
  nav.rect(q,630.278,334.789,.69,2.082,.041)
  nav.rect(q,628.716,323.151,.514,1.683,.024)
  nav.rect(q,638.187,326.465,.145,2.015,.032)
  nav.rect(q,639.883,327.552,3.504,.155,.028)
  nav.rect(q,628.105,327.687,.682,1.723,.046)
  return
 }
 // 562 and 560 have east–west ridges, with the southern peak
 // shifted along the parcel and a small stained-wood infill in between.
 const p=q.sub(629.142,325.558,h),s=q.sub(630.921,333.088,h)
 gable(p,l,4.195,8.552,.156,7.232,3.653,4.142,cream,roof,walnut)
 gable(s,l,3.612,9.587,.141,7.242,4.31,4.022,straw,slate,ink)
 const link=q.sub(636.426,328.571)
 skin(link,0,0,7.853,1.537,.089,3.732,sand,M.STUCCO)
 link.box(0,3.761,0,8.075,.175,1.835,brown,M.PLANK)
 for(let [f,num,w,d,t,doorC] of [[p,562,4.195,8.552,brown,greenBlue],[s,560,3.612,9.587,walnut,copper]]){
  porch(f,l,num,.196,doorC,t,true)
  for(let k of pair)sash(f,l,k*(w-.985),1.561,1.352,1.529,paper,1,k>0?.371:.175)
  sash(f,l,.026,4.574,2.38,1.675,porcelain,2,.324)
  for(let k of pair)louver(f,l,k*1.585,4.391,.481,1.463,doorC)
  planter(f.sub(.046,.295,0,3.527),l,2.363,num+4)
  let rear=f.sub(0,-d-.043,pi)
  sash(rear,l,.059,4.562,3.064,2.148,paper,3,.081,false)
  sash(rear,l,.056,1.591,3.339,2.212,paper,3,.068,false)
  balcony(rear,l,3.731,1.098,3.387,t,num+5)
  if(l){
   const R=rng(num)
   pots(f,-1.413,.372,R,l,.694,pink)
   pots(f,1.484,.332,R,l,.863,red)
  }
 }
 chimney(p.sub(-3.543,-3.176),l,2.388,6.204,cream)
 chimney(s.sub(3.409,-5.614),l,1.726,6.023,plaster)
 sash(p.sub(-4.231,-2.654,h),l,0,1.537,1.741,1.361,paper)
 sash(s.sub(3.648,-3.248,-h),l,0,1.617,2.322,1.512,paper)
 sash(s.sub(3.648,-7.517,-h),l,0,1.635,1.566,1.599,paper)
 q.flat(639.697,.132,324.012,3.791,6.835,stone,M.TRAVERTINE)
 q.flat(641.723,.133,332.117,2.106,8.941,stone,M.TRAVERTINE)
 slats(q.sub(642.852,334.927,h),l,28.713,1.869,brown)
 slats(q.sub(639.9,327.58),l,3.578,1.828,walnut)
 slats(q.sub(638.182,326.497,h),l,2.165,1.823,walnut)
 border(q.sub(641.89,323.072,h),l,5.203,1.365,1.516,evergreen,blush,56222)
 border(q.sub(629.965,334.873,h),l,2.161,.858,1.288,box,pink,56071)
 if(l)chair(q.sub(639.721,326.202,h,.139),l,0x745d48)
}
function endPair(b,r,l,nav){
 const q=new Frame(b,0,0)
 if(nav){
  nav.rect(q,613.146,344.614,.139,16.653,.034)
  nav.rect(q,619.225,352.517,12.183,.148,.036)
  nav.rect(q,622.548,350.809,.146,3.316,.071)
  nav.rect(q,632.668,352.541,14.807,.143,.051)
  nav.rect(q,615.673,350.978,4.042,1.473,.028)
  nav.rect(q,622.701,337.545,2.774,.656,.036)
  return
 }
 // The western half is turned a quarter turn. The eastern gable
 // sits further back with a shallow hip returning at the corner.
 const f=q.sub(614.977,342.587,h+.039),g=q.sub(626.989,340.078,pi+.038)
 gable(f,l,4.293,8.392,.113,7.161,4.372,4.881,ivory,shale,walnut)
 gable(g,l,4.023,9.638,.144,7.136,4.128,4.223,plaster,roof,brown)
 dormer(f,l,-4.141,-2.233,3.852,5.652,7.064,ink)
 skin(q,622.234,346.723,1.417,6.023,.021,4.782,cream,M.STUCCO)
 porch(q.sub(619.711,338.257,pi+.043),l,554,.223,copper,walnut)
 sash(q.sub(616.843,338.13,pi+.042),l,0,1.721,2.225,1.483,paper,2,.621)
 sash(q.sub(621.949,338.349,pi+.042),l,0,1.581,1.163,1.515,paper,1,.277)
 sash(f,l,.049,4.591,2.451,1.571,paper,2,.317)
 sash(f,l,.043,1.64,3.313,1.928,paper,3,.149)
 chimney(f.sub(3.846,-3.816),l,1.943,6.311,cream)
 let garden=q.sub(618.76,347.081,.043)
 sash(garden,l,-.693,1.552,3.697,2.312,paper,3,.113,false)
 trellis(garden,l,4.79,2.171)
 porch(g,l,556,.216,greenBlue,walnut)
 for(let k of pair){
  sash(g,l,k*2.628,1.866,1.557,1.414,paper,2,k<0?.416:.657)
  louver(g,l,1.523*k,4.693,.471,1.421,greenBlue)
 }
 sash(g,l,0,4.782,2.071,1.714,paper,2,.125)
 chimney(g.sub(-3.374,-4.18),l,1.631,6.26,straw)
 let back=g.sub(0,-9.678,pi)
 sash(back,l,.111,1.569,3.996,2.192,paper,3,.062,false)
 sash(back,l,0,4.519,2.819,2.098,paper,3,.121,false)
 balcony(back,l,3.638,1.113,3.346,brown,5562)
 q.flat(622.262,.123,349.413,17.961,6.265,lawn,M.MOSS)
 q.flat(618.414,.142,348.718,6.441,3.226,stone,M.TRAVERTINE)
 q.flat(626.688,.139,351.111,7.146,2.677,sand,M.TRAVERTINE)
 slats(q.sub(613.152,344.613,h),l,16.749,1.847,walnut,.137)
 slats(q.sub(626.945,352.519),l,27.484,1.818,walnut,.166)
 slats(q.sub(622.539,350.793,h),l,3.343,1.861,brown)
 border(q.sub(622.712,337.599),l,2.852,.768,1.029,box,red,55481)
 border(q.sub(615.708,350.962),l,4.129,1.525,1.668,evergreen,pink,55482)
 bed(q.sub(629.116,338.98),l,55483,1.716,1.131)
 if(l){
  chair(q.sub(618.561,348.943,pi-.154,.147),l,walnut)
  chair(q.sub(619.889,348.845,pi+.313,.146),l,bay)
  pots(q,620.994,347.878,rng(5543),l,1.088,pink)
 }
}
function end558(b,r,l,nav){
 const q=new Frame(b,0,0)
 if(nav){
  nav.rect(q,636.808,338.787,2.721,.876,.029)
  nav.rect(q,642.826,350.895,.131,3.354,.037)
  nav.rect(q,641.467,352.461,2.841,.118,.022)
  nav.rect(q,631.389,350.781,.172,3.867,.037)
  return
 }
 const f=q.sub(637.573,339.702,pi-.004)
 gable(f,l,4.168,8.654,.164,7.221,3.914,3.469,plaster,shale,walnut)
 skin(q,632.872,344.168,1.563,8.465,.102,2.96,cream,M.STUCCO)
 q.box(632.787,2.988,344.108,1.636,.161,8.957,brown,M.PLANK)
 porch(f.sub(3.086,.041),l,558,.243,ink,walnut)
 sash(f,l,-1.19,1.469,3.337,1.871,paper,3,.136,false)
 sash(f,l,0,4.639,2.196,1.632,porcelain,2,.287)
 for(let s of pair)louver(f,l,1.471*s,4.581,.424,1.496,door)
 planter(f.sub(0,.322,0,3.592),l,2.361,5589)
 chimney(f.sub(-3.316,-3.634),l,1.701,6.169,cream)
 const p=f.sub(0,-8.711,pi)
 sash(p,l,.019,4.56,3.097,2.146,paper,2,.064,false)
 balcony(p,l,3.823,1.041,3.353,walnut,55881)
 sash(p,l,-.807,1.569,3.992,2.283,paper,3,.093,false)
 sash(q.sub(632.037,344.457,h),l,0,1.643,1.384,1.165,paper)
 q.flat(637.179,.117,344.799,11.316,15.447,lawn,M.MOSS)
 q.flat(637.276,.143,349.788,6.361,2.681,paving,M.TRAVERTINE)
 slats(q.sub(631.381,350.763,h),l,3.858,1.784,walnut)
 slats(q.sub(642.824,350.827,h),l,3.614,1.882,walnut)
 slats(q.sub(641.508,352.475),l,2.997,1.801,walnut)
 border(q.sub(636.81,338.822),l,2.743,1.036,1.182,box,red,55861)
 bed(q.sub(641.011,350.529),l,55862,2.292,2.981)
 bed(q.sub(633.029,350.117),l,55863,1.851,2.647)
 if(!l)return
 for(let k of pair){
  pots(q,636.96+k*2.524,349.167,rng(5588+k),l,.971,pink)
  chair(q.sub(636.588+k*1.101,350.294,pi-.257*k,.152),l,0x705f45)
 }
}
export const forestHomes={55865:west550,55844:east564,55852:west552,55867:eastPair,55854:endPair,55853:end558}

export {courtyardCars} from './eastHomeForestCourt.js'

