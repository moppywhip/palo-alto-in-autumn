// Three narrow storefronts between the old Woolworth and Decker Oak.
// Widths from parcel edges. The west door at Avocado sits well back
// behind the plate-glass return, opposite the bed in the front window.
import {Frame} from './mesh.js'
import {M,pi,TAU,cos,sin,abs,min,max,rng,round,tint} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {pane,door,bronze,paper,iron,silver,reveal,shell,course} from './millwork.js'
import {entry,glazing,tracklights,room,glass,tablet,counter} from './display.js'
import {chair} from './props.js'
const white=0xf7f1e8,flax=0xe1cdb5,honey=0xcc935e
const brass=0xc4a15b,deep=0x332d29,rail=0x252933,cedar=0xa46038
const maple=0xdbb384
const shop=(b,x)=>new Frame(b,x,11.47,pi)

function envelope(f,r,w,l,color,m){
 let rec=r.slice(),right=f.x,left=right-w
 rec[4]=[right,40.4,right,11.47,left,11.47,left,40.4]
 shell(f.b,rec,l,color,m,'S')
}
function bed(f,l,duvet=0xd0c5ad){
 f.box(0,.299,0,1.995,.097,2.182,honey,M.PLANK)
 f.box(0,.481,0,1.91,.269,2.103,white,M.FABRIC)
 for(let s of [-1,1]){
  for(let a of [-1,1])f.pole(s*.842,a*.901,.011,.264,.054,honey,M.PLANK,.069,7)
  f.box(s*.97,.331,0,.034,.099,2.184,maple,M.PLANK)
 }
 f.box(0,.563,-1.043,1.995,.766,.109,maple,M.PLANK)
 f.box(0,.664,-.347,1.921,.133,1.296,duvet,M.FABRIC)
 f.box(0,.722,.231,1.971,.092,.246,tint(duvet,1.113),M.FABRIC)
 for(let s of [-1,1]){
  f.box(s*.963,.532,-.351,.065,.345,1.383,duvet,M.FABRIC)
  for(let j=0;j<2;j++)f.ball(s*.459,.801+j*.115,-.584-j*.184,.454,j?creamPillow:paper,M.FABRIC,.107,.246,l===2?13:7)
  if(l===2){
   f.box(0,.457+.107*s,1.052,1.892,.013,.007,0x786d59,M.FABRIC)
   f.box(s*.495,.47,1.056,.153,.042,.018,0xe6d4b8,M.FABRIC)
  }
 }
 if(l){
  sign(f,0,.469,1.057,.382,.044,'AVOCADO',deep,'Sans',550,6)
  f.front(-.763,.483,1.061,.192,.089,0x6c8f64,M.FABRIC)
 }
}
export const thirdBlock={59387:avocado,59388:marufuku,59389:dolma}
const creamPillow=0xe6d6bb
function fiddle(f,l,scale){
 f.pole(0,0,.005,.436*scale,.157*scale,0x986544,M.STONE,.243*scale,10)
 f.pole(0,0,.412*scale,.047*scale,.255*scale,0xb2855e,M.STONE,.252*scale,12)
 f.pole(0,0,.458*scale,.01,.224*scale,0x382f24,M.SOIL,.224*scale,10)
 if(!l)return
 const R=rng(f.x)
 f.pole(0,0,.462*scale,1.134*scale,.026,0x684f35,M.BARK,.013,7)
 for(let k=0;k<(l===2?19:9);k++){
  let y=(.63+.921*R())*scale,d=R.b(.158,.357)*scale,a=2.4*k
  let v=f.sub(0,0,a,y)
  v.pipe([0,0,0],[d,.187*scale,0],.011,0x616739,M.PLANK,.004,4)
  const c=R.pick([0x526231,0x496232,0x82904c])
  v.ball(d,.157*scale,0,.129*scale,c,M.GRASS,.036*scale,.143*scale,6)
 }
}
function cane(f,l){
 f.pole(0,0,0,.703,.009,deep,M.METAL)
 f.ball(0,.031,0,.124,0xffdbc1,M.GLOW,.112,.122)
 for(let j=0;j<3;j++)f.pole(0,0,-.122+.143*j,.024,.344-.047*j,honey,M.MAPLE,.326-.047*j,14)
 if(!l)return
 let n=l===1?9:25
 for(let j=0;j<n;j++){
  const p=(r,h,t)=>[r*cos(TAU*(j+t)/n),h,r*sin(TAU*(j+t)/n)]
  f.beam(p(.335,-.108,0),p(.235,.174,1.251),.016,.017,0xcca46c,M.PLANK)
  if(l===2)f.beam(p(.235,.174,1.251),p(.057,.246,2.379),.014,.018,0xe3bf84,M.PLANK)
 }
}
function avocado(b,r,l){
 const f=shop(b,301.81),w=9.11
 envelope(f,r,w,l,white,M.BRICK)
 const end=3.641
 f.box(4.555,4.986,-.237,w,3.026,.474,white,M.BRICK)
 f.box(4.555,3.781,.379,w,.606,1.621,white,M.STUCCO)
 f.box(4.555,6.504,-.104,w,.073,.361,silver,M.METAL)
 f.box(.196,1.81,-.836,.392,3.631,1.674,white,M.BRICK)
 f.box(8.588,1.805,-.16,1.044,3.619,.32,white,M.BRICK)
 f.box(4.555,3.428,-.831,w-.032,.073,3.952,0xb17b59,M.PLANK)
 f.box(4.562,5.385,.123,5.902,.814,.26,0x9d795d,M.PLANK)
 const brand=pic('avocado channel',436,59,g=>{
  g.save();g.translate(186,0);g.scale(1.431,1)
  textFit(g,'AVOCAD',0,30,259,46,'Sans',600,'#fff',1)
  g.restore()
  g.fillStyle='#fff';g.beginPath();g.ellipse(403,30,14,21,-.838,0,TAU);g.fill()
  g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.ellipse(400,29,30,20.2,-.03,0,TAU);g.stroke()
 })
 if(l===2)for(let k=0;k<4;k++)f.front(4.561,5.369,.257+k*.019,5.264,.609,0xe7d7c1,M.SIGN,brand)
 f.front(4.561,5.389,.337,5.265,.61,white,M.LIT,brand)
 let a=f.sub(2.0165,-1.672)
 a.sub(-1.624,.836,-pi/2).front(0,1.686,0,1.672,3.392,cedar,M.PLANK)
 a.flat(0,.174,.839,3.264,1.685,0xa46d52,M.BRICKWALK)
 entry(a,.311,0,1.99,3.391,creamPillow,l,'370',true,2.579)
 glazing(a,-1.173,.932,.174,3.395,1,creamPillow,l,0,2.579)
 glazing(a,1.455,.322,.174,3.395,1,creamPillow,l,0,2.579)
 let cheek=a.sub(-1.615,.759,-pi/2)
 cheek.front(0,1.788,0,1.59,3.249,0x835034,M.PLANK)
 if(l){
  cheek.front(0,1.976,.027,1.167,.157,0xffebbc,M.LIT,brand)
  sign(cheek,0,1.636,.029,1.263,.069,'GREEN MATTRESS',flax,'Sans',550,6)
  sign(cheek,0,1.481,.026,.754,.052,'HANDMADE IN CALIFORNIA',white,'Sans',503)
  f.box(8.396,.864,.015,.245,.235,.028,silver,M.METAL)
  f.disk(8.396,.871,.034,.089,.089,deep,M.METAL)
  for(let j=0;j<16;j++)f.box(.488+j*.539,3.387,-.764,.021,.015,3.734,0x926345,M.PLANK)
 }
 glazing(f,5.854,4.425,.173,3.392,3,creamPillow,l,-.095,.846,.046,.312)
 // Thick glass return on the left. The centre display is viewed diagonally.
 glazing(f.sub(end,-.889,pi/2),0,1.579,.172,3.392,1,creamPillow,l,0,.846,.049,.298)
 room(f.sub(4.259,0),7.77,3.421,15.814,0xf0e4d6,0xc7b69c,white)
 f.flat(4.26,.172,-8.772,7.725,14.184,0xb8ada0,M.LIMESTONE)
 f.flat(5.864,.172,-.883,4.377,1.62,0xb8ada0,M.LIMESTONE)
 if(!l)return
 // Oak peg display of different fabrics. The back wall opens up into
 // the dressing tables, linen shelves and a standing mirror.
 for(let side of [-1,1]){
  const v=f.sub(4.259+side*3.789,-6.147,side*pi/2)
  v.box(0,1.461,.041,5.178,2.494,.087,0xe9d6be,M.MAPLE)
  for(let i=0;i<4;i++){
   let x=(i-1.5)*1.288
   v.box(x,1.461,.118,1.192,2.419,.056,0xfcf6ed,M.STUCCO)
   for(let j=0;j<(i===3?3:2);j++){
    let y=1.176+j*.611
    v.box(x,y,.269,1.181,.041,.419,honey,M.MAPLE)
    for(let k=0;k<3;k++){
     let c=[0xaba98f,creamPillow,0x9e7560,0xe3cfac,0xf8f5ed][(i+k+j)%5]
     const a=x+.346*(k-1)
     if(i===1&&k===0){
      v.pole(a,.304,y+.016,.193,.113,white,M.STONE,.147,11)
      v.pole(a,.304,y+.207,.097,.146,white,M.STONE,.054,11)
      v.pole(a,.304,y+.301,.067,.052,white,M.STONE,.052,11)
     }else for(let z=0;z<(k%2?3:2);z++)v.box(a,y+.062+z*.078,.311,.309,.071,.245,tint(c,1-z*.06),M.FABRIC)
    }
   }
   v.box(x,.507,.311,1.24,.693,.599,maple,M.PLANK)
   for(let j=0;j<2;j++){
    v.box(x,.341+j*.312,.638,1.186,.277,.065,0xe7bb8c,M.MAPLE)
    v.box(x,.335+j*.324,.701,.18,.023,.047,brass,M.CHROME)
   }
  }
 }
 bed(f.sub(5.635,-1.938,-.241,.175),l)
 bed(f.sub(5.665,-6.357,-.766,.175),l,0xc9c3ab)
 bed(f.sub(1.827,-8.874,-1.57,.175),l,0x98917f)
 const side=f.sub(7.243,-1.026,0,.175)
 side.pole(0,0,.546,.047,.375,honey,M.MAPLE,.37,15)
 for(let j=0;j<3;j++)side.sub(0,0,j*TAU/3).pipe([.234,.013,0],[.146,.574,0],.024,cedar,M.PLANK,.041,7)
 side.pole(0,0,.581,.305,.109,white,M.STONE,.063)
 fiddle(f.sub(4.164,-1.269,0,.163),l,.823)
 fiddle(f.sub(7.631,-2.348,0,.163),l,1.16)
 fiddle(f.sub(1.164,-4.656,0,.163),l,1.027)
 for(let j=0;j<5;j++)cane(f.sub(j%2?2.195:5.687,-2.162-j*2.654,0,2.715),l)
 for(let i=0;i<9;i++)f.box(4.248,3.262,-3.555-i*1.379,7.713,.267,.142,honey,M.PLANK)
 tracklights(f,4.723,-.481,3.291,5.047,6,l,white)
 for(let s of [-1,1]){
  const q=f.sub(4.329+s*2.27,-15.463,0,.162)
  q.box(0,1.213,0,1.376,2.305,.179,honey,M.PLANK)
  q.front(0,1.209,.095,1.304,2.227,0xe1d6c5,M.GLASS)
  fiddle(q.sub(.804,.461),l,.736)
 }
 let rear=f.sub(4.448,-12.21,0,.163)
 counter(rear,4.519,1.003,.914,0xb88d60,white,M.PLANK,0)
 tablet(rear,.349,.019,1.058,l,1)
 rear.front(0,1.983,-3.495,2.406,.285,cedar,M.SIGN,brand)
}


// A rail of folded sleeves with a block-printed fabric on the facing.
// Each panel bows sideways to indicate the flare at the hem.
const dyes=[['#7a2834','#e3a054','#f7d2ba'],['#244651','#d28a61','#92bdb5'],['#c1a86c','#992d4f','#fdedc9'],['#234b3a','#bb9967','#ebe2d5'],['#703a4b','#b88caa','#d98568']]
function ikat(j){
 return pic('garment'+j,88,174,(g,w,h)=>{
  let [a,b,c]=dyes[j]
  g.fillStyle=a;g.fillRect(0,0,w,h)
  g.fillStyle=c
  for(let i=1;i<9;i++){
   g.fillRect(i*11,0,1.3,h)
  }
  for(let y=10;y<h+12;y+=24)for(let x=y%48===10?0:12;x<w+5;x+=24){
   for(let k=0;k<3;k++){
    g.fillStyle=[b,a,c][k];g.beginPath()
    g.moveTo(x,y-14+4*k);g.lineTo(x+10-3*k,y);g.lineTo(x,y+14-4*k);g.lineTo(x-10+3*k,y);g.fill()
   }
  }
  g.fillStyle=c;g.fillRect(0,159,w,5);g.fillRect(0,168,w,2)
  g.fillStyle='#140f222f'
  for(let k=0;k<6;k++)g.fillRect(k*15,0,6,h)
 })
}
function cloth(q,i,l,hem=0,width=.31){
 let c=[0x773744,0x315d67,0xd09c5f,0x336954,0x884769][i]
 let uv=ikat(i)
 for(let s of [-1,1]){
  let v=q.sub(0,0,s<0?pi:0)
  const [a,b,d,e]=uv
  v.b.quad(v.p(-width,hem,.045),v.p(width,hem,.045),v.p(.142,.573,.067),v.p(-.142,.573,.067),0xffffff,M.SIGN,null,[a,b,d,(b+e)*.5])
  v.b.quad(v.p(-.142,.573,.067),v.p(.142,.573,.067),v.p(.187,1.04,.057),v.p(-.187,1.04,.057),0xffffff,M.SIGN,null,[a,(b+e)*.5,d,e])
  v.beam([.187,1,.01],[.259,.578,.034],.125,.118,c,M.FABRIC)
  v.beam([-width+.011,hem+.025,.001],[-.127,.583,.005],.027,.103,c,M.FABRIC)
  if(l===2)v.beam([0,1.152,0],[.205,1.009,0],.022,.018,maple,M.PLANK)
 }
 q.pole(0,0,1.134,.102,.012,brass,M.CHROME)
}
function garments(q,l,n){
 q.pipe([-1.235,1.65,0],[1.235,1.65,0],.024,silver,M.CHROME)
 for(let s of [-1,1]){
  let x=s*1.179
  q.pole(x,0,.092,1.578,.021,silver,M.CHROME)
  q.box(x,.089,0,.044,.038,.614,rail,M.METAL)
  for(let u of [-.286,.286])q.ball(x,.045,u,.048,deep,M.STONE,.044,.052,5)
 }
 if(!l)return
 let N=l===1?6:14
 for(let i=0;i<N;i++){
  const x=-1.023+2.078*i/(N-1)-.079*sin(TAU*i/7)
  const v=q.sub(x,.043*sin(i),-1.133+.224*sin(i*3.477),.425)
  cloth(v,(n+Math.floor(i*1.342))%5,l,.16+.246*sin(i*2.446+n),.225+.074*cos(i*.92))
 }
}
function textile(q,l){
 room(q,5.575,3.805,12.478,0xe1d4b7,0xb58b6d,0xffebcc)
 q.flat(0,.168,-6.405,5.55,12.05,honey,M.MAPLE)
 for(let j of [-1,1]){
  const v=q.sub(2.418*j,-6.266,pi*.5*j)
  v.box(0,1.494,0,11.423,2.758,.156,0xe3b182,M.PLANK)
  if(l){
   for(let k=0;k<18;k++){
    let a=k*.573-4.894
    if(k%4===0)v.box(a,1.391,.145,.052,2.852,.248,0x9e6842,M.PLANK)
    cloth(v.sub(a,.28,0,1.408),k%5,l)
    if(l===2)cloth(v.sub(a,.275,0,.287),(k+2)%5,l)
   }
   for(let i=0;i<2;i++)v.box(0,1.389+i*1.245,.176,11.43,.055,.394,maple,M.MAPLE)
   for(let j=0;j<3;j++)tracklights(v,-3.204+j*3.363,1.056,3.315,3.251,6,l)
  }
 }
 for(let i=0;i<3;i++)garments(q.sub(.144,-5.799-i*2.386,.126,.167),l,i)
 garments(q.sub(.911,-1.311,.064,.167),l,1)
 if(!l)return
 for(let j=0;j<3;j++){
  let v=q.sub(.086+j*.694,-2.267,0,.165)
  v.pole(0,0,0,1.88,.019,brass,M.METAL)
  v.pole(0,0,0,.054,.204,bronze,M.STONE)
  v.pole(0,0,1.633,.276,.067,honey,M.PLANK)
  v.ball(0,1.831,0,.131,creamPillow,M.STUCCO,.177,.116,9)
  cloth(v.sub(0,0,j*.28-.16,.643),j,l)
 }
 tracklights(q,.16,-.946,3.603,4.563,7,l)
}


// 380 University. Joint positions read from Carrasco & Associates' frontal
// view. Nine unequal bays, dark reveals and an asymmetrical upper ribbon.
function dolma(b,r,l){
 const f=shop(b,317),w=7.58,panel=0xb3b6ad
 envelope(f,r,w,l,panel,M.STUCCO)
 const joints=[0,.874,1.875,2.522,3.378,4.224,5.212,5.787,6.774,7.58]
 const split=[0,.981,2.36,3.953,5.497,7.12,8.457]
 const R=rng(380)
 for(let h=0;h<split.length-1;h++){
  for(let j=0;j<9;j++){
   if(h===4)continue
   let a=joints[j],d=joints[j+1],c=split[h],t=split[h+1]
   if(h<3){
    if(j===0)d=.213
    else if(j<7)continue
    if(h<2){
     if(j===7)d=6.316
     if(j===8)a=7.371
    }
   }
   f.front((a+d)*.5,(c+t)*.5,-.022,d-a+.004,t-c+.004,0x403f43,M.METAL)
   f.box((a+d)*.5,(c+t)*.5,-.044,d-a-.023,t-c-.019,.101,tint(panel,R.b(.962,1.052)),M.LIMESTONE,61)
  }
 }
 const top=reveal(f,3.79,7.554,5.497,7.12,.204,rail,M.METAL)
 pane(top,0,w,5.495,7.119,9,rail,M.WINDOW,l,0,0,.039,0x899494)
 f.box(3.79,8.459,-.085,7.593,.048,.249,rail,M.METAL)
 let office=reveal(f,6.8435,1.055,.166,2.366,.414,rail,M.METAL)
 office.front(0,1.235,.011,1.066,2.291,0x3c3837,M.METAL)
 office.box(0,1.256,.037,.852,1.998,.093,0x8f857a,M.METAL)
 if(l){
  for(let i=0;i<9;i++)office.box(0,.369+i*.22,.091,.861,.021,.021,iron,M.METAL)
  office.pole(-.32,.149,.718,.869,.019,iron,M.METAL)
  f.box(6.109,1.244,.029,.307,.723,.057,0xe0ded1,M.METAL)
  f.box(6.087,1.983,.067,.159,.294,.107,iron,M.METAL)
  f.box(6.085,1.836,.081,.141,.035,.143,0xffe2ba,M.GLOW)
  sign(f,6.851,2.451,.021,.363,.125,'380',0x4d3c38,'Sans',608,9)
  for(let j=0;j<5;j++)f.box(6.109,1.073+j*.087,.066,.234,.028,.017,0x696369,M.METAL)
 }
 let q=reveal(f,3,5.574,.172,3.956,.286,rail,M.METAL)
 textile(q,l)
 let deep=reveal(q,-1.399,1.208,.171,2.487,.634,0x68635f,M.METAL)
 entry(deep,0,0,1.205,2.488,rail,l,'',false,2.236)
 glazing(q,-2.392,.79,.165,2.5,1,rail,l,0,0,.046,.325)
 glazing(q,-1.793,1.987,2.5,3.963,1,rail,l,0,3.137,.052,.33)
 glazing(q,.996,3.59,.17,3.968,2,rail,l,0,3.144,.041,.368)
 if(l)sign(q,-1.424,2.694,.032,.51,.164,'382',paper,'Sans',669,4)
 q.box(0,3.096,.413,5.631,.083,1.164,rail,M.METAL)
 q.box(0,3.107,.981,5.673,.069,.051,0xa94641,M.METAL)
 if(l)for(let i=0;i<4;i++){
  q.box(-2.584+i*1.721,3.051,.504,.055,.035,.963,rail,M.METAL)
  q.box(-2.35+i*1.56,3.046,.706,.572,.017,.036,0xffe5b3,M.GLOW)
 }
 const logo=pic("olive oval",226,115,(g,w,h)=>{
  g.fillStyle='#486136';g.beginPath();g.ellipse(113,57,109,53,0,0,TAU);g.fill()
  g.strokeStyle='#dfbc77';g.lineWidth=4;g.stroke()
  textFit(g,'dolma',112,54,168,54,'Comic Sans MS',635,'#fff',3)
 })
 f.front(2.792,4.692,.087,2.613,1.287,0xffffff,M.SIGN,logo)
 if(!l)return
 // Shallow entry display rack seen beside 384. Match the 0.8 m reach
 // to the footway exclusion in the navigation model.
 let stand=f.sub(3.911,.51,0,.158)
 garments(stand,l,2)
 stand.box(0,1.735,0,.287,.225,.033,paper,M.STONE)
 sign(stand,0,1.75,.02,.248,.096,'Sale',0xa83434,'Fraunces',725,1)
}


const shoyu=0x512e27,soot=0x22272a,rice=0xf8ead4,indigo=0x293958
const ramenFrame=b=>new Frame(b,309.42,11.47,pi,.168)
const seal=()=>pic('vertical marufuku',110,110,g=>{
 g.fillStyle='#a53828';g.beginPath();g.ellipse(55,55,54,54,0,0,TAU);g.fill()
 g.strokeStyle='#efd2b6';g.lineWidth=4;g.beginPath();g.arc(55,55,46,.173,TAU-.372);g.stroke()
 textFit(g,'福',56,56,76,76,'Heiti TC',400,'#fff6df',0)
})
const kanji=()=>pic("hakata ramen",214,46,(g,w,h)=>{
 textFit(g,'博 多 豚 骨',107,23,201,37,'Heiti TC',400,'#fff4df',4)
})
function maruTop(f,l){
 // Profile and upper sash layout of the former 374–376 coffee shop.
 // Finish and the new tenant's channel letters are an interpretation.
 const clay=0xd1b174
 f.box(3.805,5.526,-.141,7.61,1.616,.282,clay,M.STUCCO)
 for(let s of [-1,1]){
  f.box(3.805+s*2.611,6.501,-.143,2.389,.369,.298,clay,M.STUCCO)
  f.beam([3.805+s*1.181,6.777,-.146],[3.805,6.994,-.146],.46,.309,clay,M.STUCCO)
  f.beam([3.805+s*1.181,6.951,.005],[3.805,7.169,.005],.114,.48,soot,M.METAL)
  f.box(3.805+s*1.128,6.788,-.149,.126,.294,.306,clay,M.STUCCO)
  f.box(3.805+s*2.526,6.723,-.097,2.58,.098,.395,soot,M.METAL)
  f.box(3.805+s*3.514,2.42,-.226,.582,4.876,.452,clay,M.STUCCO)
 }
 f.box(3.805,6.547,-.281,2.86,.487,.476,clay,M.STUCCO)
 f.box(3.805,6.275,-14.448,7.577,.411,28.809,0x999995,M.GRAVEL)
 const q=reveal(f,3.805,6.446,.163,4.741,.469,deep,M.PLANK)
 q.box(0,2.976,-.038,6.469,.621,.163,0x584d43,M.PLANK)
 q.box(0,2.742,.059,6.481,.699,.179,deep,M.PLANK)
 q.box(0,2.426,.033,6.525,.037,.201,0x9d754f,M.METAL)
 glazing(q,0,6.446,3.211,4.751,8,soot,l,0,4.145,.064,.435)
 q.box(.882,3.961,.016,.334,1.517,.208,0x746256,M.PLANK)
 q.box(.882,1.354,.063,.328,2.337,.372,0x694e3c,M.PLANK)
 q.box(.882,1.341,.252,.266,2.304,.027,0x7a5f49,M.PLANK)
 if(l){
  sign(q,0,2.779,.161,1.964,.368,kanji(),flax,'Sans',490,2,false)
  for(let i=0;i<6;i++){
   let x=1.021+i*1.116
   f.pipe([x,6.116,0],[x,6.136,.44],.023,rail,M.METAL)
   f.pipe([x,6.137,.442],[x,6.053,.404],.062,rail,M.METAL,.077,9)
   f.pipe([x,6.053,.406],[x,6.038,.4],.066,0xffdfad,M.GLOW,.069,8)
  }
  f.box(.288,3.996,.091,.129,.754,.173,rail,M.METAL)
  f.box(.297,3.616,.096,.098,.027,.119,white,M.GLOW)
  sign(f,.29,3.217,.021,.368,.166,'376',deep,'Sans',602,3)
  f.box(.288,4.182,.589,.079,.099,1.194,rail,M.METAL)
  let blade=f.sub(.288,.916,pi/2)
  for(let s of [-1,1]){
   let v=blade.sub(0,s*.034,s<0?pi:0)
   v.disk(0,3.963,.03,.861,.861,rail,M.METAL,23)
   v.front(0,3.963,.036,.816,.816,0xffffff,M.LIT,seal())
  }
 }
 f.front(1.583,5.441,.072,.843,.843,0xffffff,M.SIGN,seal())
 let ink=pic("Marufuku Ramen",459,62,g=>{
  textFit(g,'MARUFUKU RAMEN',229,31,449,51,'Georgia',771,'#fff',3)
 })
 if(l===2)for(let j=0;j<5;j++)f.front(4.371,5.429,.021+j*.021,4.398,.586,0x251d1e,M.SIGN,ink)
 f.front(4.371,5.438,.137,4.4,.583,0x382b2b,M.SIGN,ink)
}


export function noodleBar(b,table,seat){
 let f=ramenFrame(b)
 for(let i=0;i<6;i++){
  let v=f.sub(6.009,-5.312-i*1.262)
  table?.(v,i)
  for(let s of [-1,1])seat?.(v.sub(s*.605,0,s>0?pi*.5:-pi*.5),i,s)
 }
}
function ramenBowl(f,l,j){
 const c=j%2?indigo:paper
 f.pole(0,0,.019,.072,.065,c,M.STONE,.127,11)
 f.pole(0,0,.091,.027,.127,tint(c,.77),M.STONE,.129,11)
 f.pole(0,0,.118,.016,.117,0xd09753,M.STONE,.117,11)
 if(l<2)return
 f.ball(.04,.133,.034,.031,paper,M.STONE,.021,.046,6)
 f.pole(.043,.147,.033,.009,.024,0xef9831,M.STUCCO,.019,7)
 f.pole(-.038,.136,.056,.009,.041,0xab6247,M.STUCCO,.044,8)
 for(let i=0;i<2;i++)f.pipe([.153,.026,-.124],[.127+.027*i,.028,.112],.006,maple,M.PLANK)
}
function ramenSeating(b,l){
 const f=ramenFrame(b)
 f.box(6.713,.234,-8.696,.595,.464,8.198,0x493735,M.PLANK)
 f.box(6.713,.455,-8.696,.594,.113,8.22,indigo,M.FABRIC)
 f.box(6.951,.703,-8.696,.166,.551,8.214,indigo,M.FABRIC)
 noodleBar(b,(v,i)=>{
  v.box(0,.747,0,.806,.061,.984,honey,M.MAPLE)
  v.pole(0,0,.086,.627,.048,iron,M.METAL)
  v.pole(0,0,.011,.069,.207,iron,M.METAL)
  if(l<1)return
  v.box(.026,.85,-.376,.137,.136,.092,deep,M.STONE)
  v.box(.031,.924,-.379,.117,.026,.078,white,M.STONE)
  for(let s of [-1,1]){
   const d=v.sub(s*.185,0,s>0?pi*.5:-pi*.5,.782)
   if(i!==2)ramenBowl(d,l,i)
   d.pole(.298,-.063,0,.147,.039,0xddd3b6,M.STONE,.042,8)
  }
  v.pole(0,0,2.367,.406,.014,iron,M.METAL)
  v.pole(0,0,2.118,.242,.171,rice,M.LIMESTONE,.071,14)
  v.pole(0,0,2.096,.031,.165,0xffe5b3,M.GLOW,.165,15)
 },(v,j,d)=>{if(d<0)chair(v,l,deep,rail)})
}


// Dark backed bar. Sake barrels sit in four suspended oak frames.
// The ribbing on the fronts is part of the mesh, as are the bottle shelves.
function backBar(f,l){
 const q=f.sub(2.083,-4.801)
 q.box(0,1.63,-3.703,3.079,3.173,.238,0x82664c,M.PLANK)
 q.front(0,1.567,-3.578,2.823,1.178,0x6c5645,M.GLASS)
 counter(q,2.891,1.035,.884,0x523f36,honey,M.PLANK,0)
 if(!l)return
 for(let i=-8;i<=8;i++){
  let k=i*.162
  q.box(k,.505,.456,.037,.91,.047,0x584641,M.PLANK)
  if(l===2)q.box(k+.063,.505,.456,.039,.91,.047,0x584641,M.PLANK)
 }
 q.box(0,.994,.461,2.861,.028,.029,0xffdc97,M.GLOW)
 q.box(0,.152,.458,2.858,.035,.029,brass,M.METAL)
 tablet(q,-.787,.003,1.076,l,2)
 for(let j=0;j<4;j++){
  let v=q.sub((j-1.5)*.714,.016,0,1.907)
  let c=j%2?0x414c58:0xeee0b7
  v.box(0,0,0,.723,.042,.679,honey,M.PLANK)
  v.pole(-.341,0,.021,1.132,.022,honey,M.PLANK)
  if(j===3)v.pole(.36,0,.021,1.132,.021,honey,M.PLANK)
  v.pole(0,0,.042,.49,.265,0xe8ddc5,M.FABRIC,.267,12)
  for(let k of [.077,.456])v.pole(0,0,k,.043,.271,0xcab07e,M.FABRIC,.271,13)
  v.front(0,.289,.268,.329,.348,c,M.FABRIC)
  sign(v,0,.294,.273,.304,.293,['福','酒','米','博'][j],j%2?paper:soot,'Heiti TC',400,0)
 }
 const R=rng(374)
 for(let j=0;j<3;j++){
  let y=.836+j*.406
  q.box(0,y,-3.329,2.895,.093,.406,maple,M.MAPLE)
  q.box(0,y-.057,-3.196,2.793,.052,.032,0xffba68,M.GLOW)
  if(l<2)continue
  for(let i=0;i<19;i++){
   let v=q.sub(-1.243+i*.139,-3.227,0,y+.064)
   let c=R.pick([0x49352d,0xa67532,0x35483c,0x34484a])
   let h=R.b(.157,.222)
   v.pole(0,0,0,h,.043,c,M.STONE,.041,6)
   v.pole(0,0,h,.096,.018,c,M.STONE,.016,6)
   v.front(0,.086,.042,.071,.088,R.pick([creamPillow,0xb85e46,0xdcca97]),M.STONE)
  }
 }
}
function ramenDining(b,l){
 let f=ramenFrame(b)
 room(shop(b,309.42).sub(3.805,0),6.824,4.719,22.547,0xc0a886,0x846752,white)
 f.flat(3.809,.007,-12.496,6.676,19.77,0x82583d,M.PLANK)
 f.box(1.547,3.114,-12.176,2.011,.308,20.344,0xc5af91,M.STUCCO)
 f.box(5.899,2.904,-13.063,2.462,.287,18.557,0xc5af91,M.STUCCO)
 ramenSeating(b,l)
 backBar(f,l)
 if(!l)return
 // Luminous concealed top lighting inside the slatted ceiling.
 f.box(3.611,3.387,-12.962,2.439,.191,18.603,0xffeccb,M.LIMESTONE)
 for(let i=0;i<14;i++)f.box(3.654,3.039,-4.324-1.301*i,2.163,.167,.209,honey,M.PLANK)
 for(let s of [-1,1])f.box(3.624+s*1.08,3.235,-13.151,.061,.064,18.949,0xffd882,M.GLOW)
 for(let j=0;j<2;j++){
  let v=f.sub(2.127+j*1.967,-3.119,0,2.346)
  v.pole(0,0,.199,1.019,.014,deep,M.PLANK)
  v.ball(0,0,0,.368,0xffe1ad,M.GLOW,.244,.366,14)
  for(let k=0;k<7;k++){
   const y=.052*(k-3),r=.373*Math.sqrt(1-(y/.25)**2)
   v.pole(0,0,y,.007,r,0xf5d198,M.METAL,r,17)
  }
  v.pole(0,0,-.249,.029,.097,soot,M.METAL)
 }
 const wall=f.sub(7.114,-10.712,pi/2)
 for(let j=-3;j<=3;j++){
  let q=wall.sub(j*1.77,0)
  q.box(0,1.676,0,1.798,2.209,.063,rice,M.STUCCO)
  q.box(-.864,1.799,.061,.143,2.071,.161,honey,M.PLANK)
  q.front(0,1.786,.036,1.638,1.803,0xc0bbb2,M.GLASS)
  for(let side of [-1,1]){
   for(let j=-1;j<=1;j++)q.beam([0,1.697+j*.177,.109],[.789*side,1.082+j*.177,.109],.079,.093,j===0?deep:honey,M.PLANK)
  }
  q.box(0,.994,.159,1.788,.049,.063,0xffd088,M.GLOW)
  q.ball(-.864,1.894,.23,.086,0xffeabe,M.GLOW)
 }
 for(let j=0;j<3;j++)f.box(1.065+j*.314,.468,-3.308,.269,.831,.268,0x633f2e,M.PLANK)
}
function marufuku(b,r,l){
 let f=shop(b,309.42),w=7.61
 // Drop the roof behind the front parapet.
 const short=r.slice();short[2]=6.184
 envelope(f,short,w,l,0xc7ad89,M.STUCCO)
 maruTop(f,l)
 ramenDining(b,l)
 let a=f.sub(0,-.485)
 let vestibule=reveal(a,2.894,1.996,.172,2.592,1.845,0x674c3b,M.PLANK)
 entry(vestibule,0,0,1.988,2.579,rail,l,'374',true,2.27)
 a.box(2.894,2.58,-.963,2.082,.141,1.98,maple,M.PLANK)
 a.flat(2.894,.178,-.913,1.994,1.868,0x544b40,M.SLATE)
 glazing(a,1.239,1.314,.173,2.677,1,rail,l,0,.417,.046,.344)
 glazing(a,4.213,.649,.173,2.68,1,rail,l,0,.416,.044,.341)
 glazing(a,5.931,2.194,.172,2.532,2,rail,l,0,.588,.061,.354)
 if(!l)return
 for(let s of [-1,1]){
  let t=a.sub(2.894+s*.974,-.785,s*pi*.5)
  const placard=pic('Marufuku window menu',113,182,g=>{
   g.fillStyle='#f5edde';g.fillRect(0,0,113,182);g.fillStyle='#3d3128';g.fillRect(0,0,113,24)
   textFit(g,'M A R U F U K U',55,12,91,13,'Sans',613,'#fff')
   for(let j=0;j<4;j++){
    textFit(g,['Hakata Tonkotsu','Chicken Paitan','Chashu Rice Bowl','Yaki Gyoza'][j],55,40+j*37,101,12,'Sans',524,'#4b271d')
    g.fillStyle='#c28e66';g.fillRect(18,55+37*j,77,1.58)
   }
  })
  t.box(0,1.518,.021,.478,.699,.061,iron,M.METAL)
  t.front(0,1.518,.055,.441,.654,0xffffff,M.SIGN,placard)
 }
 for(let j=0;j<17;j++)a.box(4.947+j*.124,1.722,-.282,.034,1.358,.047,0x98623f,M.PLANK)
 a.box(5.935,.422,-.473,2.183,.551,.791,0x644931,M.PLANK)
 a.box(5.935,.734,-.484,2.163,.134,.722,indigo,M.FABRIC)
 for(let j=0;j<4;j++){
  let p=a.sub(2.149+j*.489,-.279,0,2.301)
  p.box(0,0,0,.474,.331,.021,indigo,M.FABRIC)
  sign(p,0,.011,.016,.221,.208,['丸','福','拉','麺'][j],rice,'Heiti TC',400,0)
  p.front(0,-.131,.014,.469,.018,flax,M.FABRIC)
 }
 a.pipe([1.888,2.446,-.275],[3.93,2.446,-.275],.026,maple,M.PLANK)
}
