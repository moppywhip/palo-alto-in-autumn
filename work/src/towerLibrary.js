// The ridgeline and three walls register to the old library's own roof
// returns. Its floor, soffit, hammer beams and openings are full depth.
import {M,pi,TAU,sin,cos,sqrt,abs,min,round,rng,tint} from './palette.js'
import {plaster,cream,pitched} from './clay.js'
import {vault} from './mission.js'
import {doorsill} from './schoolFrame.js'
import {studyX,studyHalf as R,windowEnd,aisleR as A,studyStart,studyEnd,span,fixtureZ,wallLights,hallFront} from './towerStudyPlan.js'
import {studyRoom} from './towerStudy.js'

const oak=0x683a26,pine=0x996044,trim=0x84482e,dark=0x472521,bronze=0x463727,gold=0xcda165,light=0xffe5c1
const eave=5.858,ridge=12.513,gableH=x=>ridge-abs(x)*(ridge-eave)/R
const sideW=2.319,sideY=1.669,head=5.213
const endW=3.245,spring=7.25
const rail=(q,x,y,z,w,h,d,c=oak)=>q.box(x,y,z,w,h,d,c,M.MAPLE)
const block=(q,x,y,X,Y,d)=>q.box((x+X)/2,(y+Y)/2,-d/2,X-x,Y-y,d,plaster,M.STUCCO)
// A wood sash with narrow true divided lights inside larger moving sections.
// The center window has a 3 / 5 / 3 pattern and a curved leaded fan above.
function window(q,l,w,b,t,tall=false){
 const radius=w/2,split=tall?11:8,lines=tall?16:10,z=-.111
 if(tall){
  q.arch(0,b,z,w,t+radius-b,0x38ff00,78,l?36:17)
  let p=(i,h)=>[h*cos(i),t+h*sin(i),z]
  for(let j=0;j<(l?36:17);j++){
   let a=pi*j/(l?36:17),A=pi*(j+1)/(l?36:17)
   q.beam(p(a,radius),p(A,radius),.089,.133,dark,M.MAPLE)
   if(l)q.beam(p(a,radius*.593),p(A,radius*.593),.046,.067,oak,M.MAPLE)
  }
  for(let i=1;i<12;i++){
   let a=i*pi/12
   q.beam(p(a,i%2===1?.594*radius:0),p(a,radius),i%2?.027:.055,.076,oak,M.MAPLE)
  }
 }else q.front(0,(b+t)/2,z,w,t-b,0x2aff00,78,[0,0,1,1])
 for(let k=0;k<=split;k++){
  const edge=k===0||k===split,stile=edge||(tall?k===3||k===8:k===4)
  if(!l&&!stile)continue
  let x=w*(k/split-.5)
  rail(q,x,(b+t)/2,z,edge?.091:stile?.076:.024,t-b,edge?.156:stile?.114:.061,edge?dark:oak)
  if(l>1&&stile)rail(q,x,(b+t)/2,z-.081,.048,t-b,.024,trim)
 }
 for(let i=0;i<=lines;i++){
  const cross=i%(tall?4:5)===0,h=b+(t-b)*i/lines
  if(!l&&!cross)continue
  rail(q,0,h,z,w,cross?.082:.027,cross?.126:.056,cross?dark:oak)
  if(cross&&l)rail(q,0,h+.024,z-.072,w,.027,.023,trim)
 }
 const d=tall?windowEnd-studyEnd:R-A
 q.box(0,b-.051,-.121,w+.278,.139,d+.169,0xcdab82,M.STONE)
 rail(q,0,b-.004,-d-.075,w+.207,.061,.182,trim)
 rail(q,0,b-.079,-d-.059,w+.114,.088,.075)
 for(let k of [-1,1]){
  let v=k*(radius+.039)
  rail(q,v,(b+t)/2,-d-.023,.115,t-b+.172,.084)
  if(l>1)rail(q,v+.061*k,(b+t)/2,-d-.036,.03,t-b+.172,.095,pine)
  if(l)rail(q,v,(b+t)/2,.016,.097,t-b+.098,.079,dark)
 }
 if(tall){
  q.ring(0,t,.031,radius,radius,.094,dark,M.MAPLE,29)
  q.sub(0,-d-.064,pi).ring(0,t,.002,radius,radius,.098,oak,M.MAPLE,29)
 }else{
  rail(q,0,t+.04,-d-.019,w+.182,.092,.103)
  rail(q,0,t+.107,-d-.027,w+.23,.05,.159,dark)
 }
}
function endWall(q,l){
 const r=endW/2,top=9.41,band=windowEnd-studyEnd,k=4.711
 const g=q.sub(0,windowEnd)
 // Flat impost above the curvature and a continuous triangle behind
 // the half round, so that the gable casts the right interior shadow.
 block(g,-r,0,r,sideY,band)
 vault(g,0,spring,0,endW,top-spring,band,plaster,l?36:17)
 for(let p of [-1,1]){
  block(g,p<0?-R:r,0,p<0?-r:R,eave,band)
  for(let s of [-1,1]){
   const t=g.sub(0,s<0?-band:0,s<0?pi:0)
   let a=t.p(p*r,eave,0),b=t.p(p*R,eave,0),c=t.p(p*r,gableH(r),0)
   if(p<0)t.b.tri(b,a,c,plaster,M.STUCCO)
   else t.b.tri(a,b,c,plaster,M.STUCCO)
   a=t.p(0,top,0);b=t.p(p*r,top,0)
   if(p<0)t.b.quad(b,a,t.p(0,ridge,0),c,plaster,M.STUCCO)
   else t.b.quad(a,b,c,t.p(0,ridge,0),plaster,M.STUCCO)
  }
  g.beam([p*(R+.06),eave-.209,.054],[0,ridge-.13,.054],.184,.149,0xc3a682,M.STUCCO)
  rail(g,p*k,3.1,.031,.149,4.82,.095,0xd9bc98)
  if(l){
   g.pipe([p*k,.357,.132],[p*k,5.591,.132],.048,0xba926b,M.METAL)
   g.pipe([p*k,.357,.132],[p*k,.286,.384],.048,0xb58158,M.METAL)
   for(let y of [.751,2.812,5.122])g.pole(p*k,.132,y,.048,.057,bronze,M.METAL)
  }
 }
 window(g,l,endW,sideY,spring,true)
 // The dark central beam returns over the arched window.
 for(let d of [-1,1]){
  const t=g.sub(d*3.078,-band,pi)
  rail(t,0,5.571,.025,.192,.202,.117,dark)
  t.disk(0,5.565,.092,.049,.049,gold,M.METAL,12)
 }
 const z=studyEnd-.132
 rail(q,0,10.628,z,.272,2.662,.261,dark)
 for(let d of [-1,1])q.beam([0,9.383,z],[d*1.344,10.38,z],.176,.219,oak,M.MAPLE)
}
function sides(q,l){
 for(let d of [-1,1]){
  const s=q.sub(R*d,0,-d*pi/2)
  let left=hallFront,thick=R-A
  const pier=(z,Z,b,t)=>s.box(-(z+Z)*d/2,(b+t)/2,-thick/2,Z-z,t-b,thick,plaster,M.STUCCO)
  for(let k=2;k<5;k++){
   const v=studyStart+(k+.5)*span,a=v-sideW/2,b=v+sideW/2
   pier(left,a,0,eave)
   pier(a,b,0,sideY)
   pier(a,b,head,eave)
   window(s.sub(-d*v,0),l,sideW,sideY,head)
   left=b
  }
  pier(left,studyEnd,0,eave)
  let length=studyEnd-hallFront,z=(studyEnd+hallFront)/2
  q.box(R*d,5.638,z,.139,.189,length,cream,M.STUCCO)
  rail(q,(A-.073)*d,5.563,z,.137,.343,length)
  rail(q,(A-.103)*d,5.704,z,.154,.084,length,pine)
  rail(q,(A-.042)*d,1.206,z,.095,.513,length)
  rail(q,(A-.081)*d,1.459,z,.119,.058,length,trim)
  rail(q,(A-.078)*d,1.057,z,.092,.146,length,dark)
  if(l)for(let y of [1.387,1.424,5.403,5.453,5.496])rail(q,(A-.129)*d,y,z,.073,.028,length,y<1.43?oak:trim)
 }
}
function ceiling(q,l){
 // Narrow scribed planks between larger lengths of purlin follow
 // the survey pitch. Their normals point down toward the reader.
 const rand=rng(127915),z0=-.65,z1=studyEnd+.032
 for(let d of [-1,1]){
  const n=l>1?53:16
  for(let j=0;j<n;j++){
   let x=d*j*A/n,X=d*(j+1)*A/n
   let a=q.p(x,gableH(x)-.337,z0),b=q.p(X,gableH(X)-.337,z0)
   let c=q.p(X,gableH(X)-.337,z1),e=q.p(x,gableH(x)-.337,z1)
   const col=tint(0xa26c45,rand.b(.794,1.061))
   if(d>0)q.b.quad(a,b,c,e,col,M.MAPLE)
   else q.b.quad(b,a,e,c,col,M.MAPLE)
   if(l>1)rail(q,X,gableH(X)-.345,(z1+z0)/2,.009,.027,z1-z0,0x5e341f)
  }
  for(let x of [1.898,3.73])rail(q,d*x,gableH(x)-.387,(z1+z0)/2,.192,.243,z1-z0,trim)
 }
 rail(q,0,ridge-.42,(z1+z0)/2,.355,.451,z1-z0,dark)
}
function archBrace(f,l,large,d,shade){
 const segments=l===2?16:l?9:6
 // Two sweeps rise to the projecting moulded block, then turn
 // inwards over the center of the room on a second, larger arc.
 const p=(i,z=0,offset=0)=>{
  let a=i*pi*.5/segments,r=(large?3.081:1.388)+offset
  return [d*((large?0:3.147)+r*cos(a)),(large?6.957:4.141)+r*sin(a),z]
 }
 for(let j=0;j<segments;j++){
  let a=p(j),b=p(j+1),r=large?.308:.214
  f.beam(a,b,r,.282,shade,M.MAPLE)
  if(l===2)for(let k of [1,-1]){
   let z=k*.147
   f.beam(p(j,z,-.093),p(j+1,z,-.093),.032,.044,trim,M.MAPLE)
   f.beam(p(j,z,.037),p(j+1,z,.037),.026,.045,pine,M.MAPLE)
  }
 }
}
function truss(q,l,z){
 const f=q.sub(0,z)
 for(let d of [-1,1]){
  f.beam([d*A,5.677,0],[0,ridge-.451,0],.378,.393,oak,M.MAPLE)
  f.beam([d*A,5.514,0],[0,ridge-.637,0],.122,.416,trim,M.MAPLE)
  f.beam([d*4.536,5.881,0],[d*3.073,6.885,0],.174,.22,dark,M.MAPLE)
  rail(f,d*4.529,4.745,0,.322,1.597,.39)
  f.box(d*4.529,3.889,0,.421,.17,.508,cream,M.STUCCO)
  f.box(d*4.551,3.758,0,.321,.121,.406,plaster,M.STUCCO)
  archBrace(f,l,false,d,oak)
  archBrace(f,l,true,d,oak)
  rail(f,d*3.084,6.315,0,.351,2.648,.361)
  rail(f,d*3.897,5.621,0,1.817,.318,.411)
  rail(f,d*.708,10.139,0,1.416,.342,.373)
  // The layered block, fillet and pendant at the free end of the
  // short hammer beam are visible against both adjacent bays.
  if(l){
   for(let [h,w,t]of [[5.061,.254,.148],[5.191,.376,.101],[5.277,.47,.082],[5.346,.52,.053],[5.416,.578,.072],[5.84,.603,.101]])rail(f,d*3.084,h,0,w,t,w,h<5.36?oak:trim)
   f.ball(d*3.084,4.958,0,.092,dark,M.MAPLE,.105,.092)
   f.pipe([d*3.078,5.565,0],[0,5.565,0],.023,bronze,M.METAL)
   f.pipe([d*3.078,5.565,0],[d*3.078,5.565,min(span,studyEnd-z)],.017,bronze,M.METAL,.017,6)
  }
 }
 rail(f,0,11.046,0,.231,1.544,.342)
 if(l){
  f.pole(0,0,5.525,4.481,.024,bronze,M.METAL)
  f.ball(0,5.564,0,.154,0x7a614c,M.METAL,.182,.154,10)
 }
}
function pendant(t,l){
 const s=l>1?32:16,R=.714
 const p=(j,h,r=R)=>[r*cos(TAU*j/s),h,r*sin(TAU*j/s)]
 for(let i=0;i<s;i++)for(let y of [-.083,.078])t.beam(p(i,y),p(i+1,y),.056,.049,bronze,M.METAL)
 for(let i=0;i<8;i++){
  const a=TAU*i/8,v=t.sub(0,0,a),x=R+.141
  v.box(R,.007,0,.063,.199,.065,bronze,M.METAL)
  v.pipe([R,-.078,0],[x,-.182,0],.021,bronze,M.METAL)
  v.pole(x,0,-.194,.146,.026,bronze,M.METAL,.038)
  v.pole(x,0,-.056,.049,.091,bronze,M.METAL,.055)
  v.pole(x,0,-.007,.251,.034,0xfbe3ba,M.VINYL,.029,7)
  v.ball(x,.282,0,.037,0xfff5e0,M.GLOW,.086,.039,7)
  if(l>1){
   for(let a of [-.177,.079,.199])v.ball(R,a,0,.04,gold,M.METAL,.037,.048,6)
   v.pole(R,0,.081,.105,.018,bronze,M.METAL)
   v.pipe([R,.108,0],[x,.023,0],.012,bronze,M.METAL)
  }
  if(i%2)continue
  v.pipe([R,.129,0],[.108,1.114,0],.014,bronze,M.METAL)
  v.pipe([R,.039,0],[.095,.326,0],.017,bronze,M.METAL)
  if(l>1)for(let j=0;j<16;j++){
   const a=j/16,b=(j+.68)/16
   v.pipe([R-.606*a,.129+.985*a,0],[R-.606*b,.129+.985*b,0],.022,gold,M.METAL,.018,5)
  }
 }
 t.pole(0,0,-.169,1.33,.027,bronze,M.METAL)
 t.pole(0,0,1.11,.124,.141,bronze,M.METAL,.082,10)
 t.pole(0,0,1.185,5.599,.019,bronze,M.METAL,.018,7)
 t.ball(0,.022,0,.207,light,M.GLOW,.265,.207,14)
 t.pole(0,0,.175,.126,.204,bronze,M.METAL,.082,13)
 t.pole(0,0,-.25,.067,.067,bronze,M.METAL,.082)
}
export function sconce(t,l){
 t.box(0,0,.052,.157,.198,.103,bronze,M.METAL)
 t.pipe([0,0,.091],[0,.029,.281],.025,bronze,M.METAL)
 t.pipe([-.182,.028,.281],[.182,.028,.281],.022,bronze,M.METAL)
 for(let x of [-.178,.178]){
  t.pole(x,.281,.025,.068,.048,bronze,M.METAL,.055)
  t.pole(x,.281,.093,.174,.028,light,M.VINYL,.028)
  t.ball(x,.299,.281,.035,0xfff5de,M.GLOW,.064,.036,7)
  if(l>1)t.pole(x,.281,.074,.029,.065,gold,M.METAL)
 }
}
function loft(f,l){
 const q=f.sub(0,-.194)
 // Face of the mezzanine above the entrance, a pair of recessed
 // doors, exposed joists and the little dark wood balcony.
 q.box(0,6.441,-.173,A*2,4.148,.591,plaster,M.STUCCO)
 q.b.tri(q.p(-2.869,8.476,.123),q.p(2.869,8.476,.123),q.p(0,ridge-.19,.123),plaster,M.STUCCO)
 for(let d of [-1,1]){
  rail(q,d*.521,5.678,.151,1.017,2.479,.207,oak)
  q.front(d*.521,5.704,.263,.907,2.169,0x554b3b,M.GLASS,[-65,0,-64,1])
  rail(q,d*1.046,5.704,.229,.104,2.602,.171,dark)
  rail(q,d*1.212,5.076,.617,.112,1.183,1.146,dark)
  rail(q,d*1.219,5.593,.622,.132,.141,1.246,oak)
  if(l)for(let j=1;j<9;j++)rail(q,d*1.219,5.037,.12+j*.116,.031,1.048,.034)
  q.pipe([d*1.026,4.465,.986],[d*1.026,8.823,.167],.018,bronze,M.METAL)
 }
 rail(q,0,7.021,.228,2.222,.127,.153,dark)
 rail(q,0,5.665,.228,.071,2.481,.151,dark)
 rail(q,0,4.471,.644,2.659,.214,1.239,dark)
 rail(q,0,4.586,1.211,2.68,.104,.149,trim)
 for(let i=-4;i<=4;i++){
  rail(q,.301*i,4.181,.637,.137,.397,1.104,oak)
  q.beam([.301*i,3.844,.189],[.301*i,4.213,1.019],.115,.131,dark,M.MAPLE)
 }
 rail(q,0,5.601,1.204,2.608,.134,.132)
 if(l)for(let i=-13;i<=13;i++)rail(q,i*.087,5.052,1.203,.031,.962,.046,dark)
}
export function readingWing(f,l){
 const q=f.sub(studyX,0),z0=-6.263
 pitched(q.sub(0,(z0+windowEnd)*.5),2*R,windowEnd-z0,eave,ridge,l,0xb05e42,plaster,.168,.237,false)
 endWall(q,l)
 sides(q,l)
 q.box(0,.441,(studyStart+studyEnd)/2,2*A,.846,studyEnd-studyStart,0xb59972,M.STONE,15)
 q.flat(0,doorsill,(studyStart+studyEnd)/2,2*A,studyEnd-studyStart,0xa26547,M.MAPLE,[0,100,2*A,100+studyEnd-studyStart])
 q.box(0,4.415,-.355,A*2,.098,.57,plaster,M.STUCCO,32)
 loft(q,l)
 if(l){
  ceiling(q,l)
  for(let z of fixtureZ)truss(q,l,z)
  for(let z of fixtureZ)pendant(q.sub(0,z+span*.496,0,5.165),l)
  for(let [d,z]of wallLights)sconce(q.sub(d*(A-.006),z,d*pi/2,3.427),l)
  studyRoom(f.b,l)
 }
}
