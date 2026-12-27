import {Frame} from './mesh.js'
import {pi,cos,sin,atan2,hypot,round,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,paper,pane,door,archBand} from './millwork.js'
import {hoop} from './props.js'
import {pots} from './garden.js'
import {lantern} from './laneDetails.js'

import {display} from './laneGlass.js'

// 531–535 Cowper. DES's arcade is on the route between Cowper and the
// garage, with the shorter corner pavilion sheltering a recessed entry.
const first=526.961,last=552.376,pitch=(last-first)/5,
 front=522.304,cross=58.189,back=78.982,
 east=-pi/2,west=pi/2,north=pi,
 brick=0xa9614b,red=0x914c3d,sand=0xd3b998,light=0xead6b7,clay=0xb08360,
 cap=0x795742,cornice=0xb6997e,pale=0xe0c5a3,wood=0x483a34,ink=0x29363a,
 slate=0x626263,gray=0x737773,blue=0x125081
const wall=[front,63.287,front,back,last+.43,back,last+.43,60.918,526.946,60.918]
function bank(q,l){
 q.box(0,0,0,2.968,.613,.089,0xefe9dc,M.METAL)
 sign(q,-.995,.002,.057,.803,.306,'BMO',blue,'Fraunces',744,1)
 q.disk(-.367,.004,.061,.191,.191,0xbe2935,M.METAL,19)
 let v=q.sub(-.367,.082)
 for(let s of [-1,1]){
  v.beam([s*.149,-.019,0],[s*.085,.033,0],.041,.018,paper,M.METAL)
  v.beam([s*.085,.033,0],[0,-.054,0],.044,.019,paper,M.METAL)
 }
 sign(q,.634,.005,.059,1.578,.188,'Wealth Management',blue,'Sans',537,0)
}
function atm(q,l){
 q.box(0,1.336,.066,1.416,2.413,.189,blue,M.METAL)
 q.box(0,1.212,.174,1.042,1.727,.162,0x394348,M.METAL)
 q.box(0,1.486,.229,.859,.883,.242,0x676e73,M.METAL)
 if(!l)return
 q.front(0,1.546,.362,.599,.446,0x2c5785,M.GLOW)
 q.front(0,1.613,.374,.253,.041,0x96ccdd,M.GLOW)
 q.front(0,1.516,.376,.451,.021,0xbbe3df,M.GLOW)
 q.box(.011,.942,.361,.731,.148,.321,0xaab0a8,M.METAL)
 q.box(0,.732,.246,.406,.139,.147,iron,M.METAL)
 q.box(.032,.751,.326,.343,.045,.019,0x181918,M.METAL)
 q.box(.317,1.112,.351,.155,.044,.051,0x43494c,M.METAL)
 sign(q,0,2.304,.174,.541,.202,'ATM',paper,'Sans',645,11)
 if(l===2)for(let k=0;k<4;k++)for(let j=0;j<3;j++)q.box(-.137+j*.063,1.027,.341+k*.046,.05,.035,.037,blackKey(k,j),M.METAL)
}
function blackKey(k,j){return k===3&&j===2?0x559b67:0x252423}
function lobby(f,l,w){
 // Splayed entry, wood ceiling and the ATM at the right jamb.
 let v=display(f,l,0,w,3.688,0,1.979,'',{depth:.102,trim:ink,sill:.279,d:3.273,wall:0xd7d3c8,paving:0xcabda7,frame:light,cross:2.536,beam:.073})
 v.box(0,.511,-2.233,2.371,.702,.679,0x825943,M.PLANK)
 v.box(0,.974,-2.241,2.444,.257,.741,0xe4d8c5,M.STONE)
 v.box(-.433,1.332,-2.197,.421,.317,.053,0x343535,M.METAL)
 for(let x of [-1.062,1.05])v.pole(x,-1.278,3.613,.052,.144,0xffdd9d,M.GLOW,.116,9)
 for(let s of [-1,1])f.box(s*1.045,3.276,.011,.059,.626,.239,ink,M.METAL)
 bank(f.sub(0,.121,0,3.228),l)
 if(l)sign(f,0,2.261,.017,.423,.174,'531',paper,'Sans',569,8)
 if(l){
  let R=rng(531)
  for(let x of [-1.587,1.584])pots(v,x,-.791,R,l,1.168)
 }
}
function column(q,l,b,t){
 q.box(0,b+.531,0,.693,1.056,.668,brick,M.BRICK)
 q.box(0,b+.151,0,.772,.253,.778,sand,M.STONE)
 q.box(0,b+1.076,0,.768,.184,.758,pale,M.STONE)
 q.pole(0,0,b+1.131,t-b-1.23,.291,sand,M.STONE,.236,l===2?15:9)
 q.box(0,t-.164,0,.609,.171,.618,pale,M.STONE)
 q.box(0,t-.042,0,.797,.119,.823,light,M.STONE)
 if(l){
  for(let y of [b+1.196,b+1.28,t-.382,t-.263])q.pole(0,0,y,.048,.316,cornice,M.STONE,.321,13)
  for(let s of [-1,1]){
   q.box(s*.358,b+.514,0,.066,.241,.651,red,M.BRICK)
   q.box(0,b+.742,s*.332,.639,.058,.041,light,M.STONE)
  }
 }
}
function crown(q,l,w,y,rise=.714){
 // Radial soffit and the two masonry faces around the void.
 let u=w/2,c=(u*u+rise*rise)/(2*rise),A=Math.asin(u/c),Y=y+rise-c,top=y+rise+.335
 let n=l?16:8
 let p=(j,d,t=false)=>{
  let a=A*(2*j/n-1)
  return q.p(c*sin(a),t?top:Y+c*cos(a),d)
 }
 for(let j=0;j<n;j++){
  q.b.quad(p(j,.261),p(j,-.267),p(j+1,-.267),p(j+1,.261),cornice,M.STONE)
  for(let z of [.261,-.267])q.b.quad(p(j,z),p(j+1,z),p(j+1,z,true),p(j,z,true),brick,M.BRICK)
 }
 archBand(q,0,y,.278,w,rise,.183,pale,M.STONE,l,21,sand)
 q.box(0,y+rise+.082,.359,.258,.342,.239,light,M.STONE)
}
function archWindow(f,l,w,b,t,depth,n,arch=true){
 let y=t-w*.228
 f.front(0,(b+y)/2,depth,w,y-b,ink,M.METAL)
 pane(f,0,w-.136,b+.093,y-.028,n,ink,23,l,depth+.038,b+(y-b)*.673,.058,0xaaa396)
 if(arch){
  let r=w*.5,rise=t-y
  let R=(r*r+rise*rise)/(2*rise),a=Math.asin(r/R)
  let p=(j,d)=>f.p(sin((j/16-1/2)*2*a)*R,y+rise-R+cos((j/16-1/2)*2*a)*R,d)
  for(let j=0;j<16;j++){
   let A=p(j,depth+.023),B=p(j+1,depth+.023)
   f.b.tri(f.p(0,y,depth+.023),A,B,0x6b706a,M.GLASS)
  }
  if(l)for(let j=1;j<4;j++){
   let theta=(j*.5-1)*a
   f.beam([0,y,depth+.088],[R*sin(theta),t-R+R*cos(theta),depth+.088],.048,.056,ink,M.METAL)
  }
  archBand(f,0,y,depth+.076,w,rise,.089,ink,M.METAL,l,21)
  archBand(f,0,y+.053,depth+.139,w+.138,rise,.162,pale,M.STONE,l,24,sand)
  f.box(0,t+.183,depth+.168,.235,.347,.264,light,M.STONE)
 }else{
  pane(f,0,w,y,t,n,ink,23,l,depth+.041,0,.057,0xaba58d)
  f.box(0,t+.062,depth+.044,w+.204,.133,.211,sand,M.STONE)
 }
 f.box(0,y,depth+.049,w+.077,.092,.115,ink,M.METAL)
 f.box(0,b-.077,depth+.067,w+.283,.187,.244,pale,M.STONE)
 for(let s of [-1,1])f.box(s*(w/2+.076),(b+y)/2,depth+.047,.136,y-b,.212,sand,M.STONE)
}

function edges(q,l,w,high){
 for(let [y,h,d,c]of [[4.164,.154,.211,pale],[4.399,.299,.27,sand],[4.627,.154,.339,light],
 [4.781,.152,.448,cornice],[4.935,.153,.37,sand],[8.629,.137,.139,light],[8.827,.243,.331,cornice],
 [8.996,.135,.385,light]]){
  q.box(0,y,d/2-.066,w+.026,h,d,c,M.STONE,61)
 }
 if(high){
  q.box(0,12.913,.051,w+.045,.329,.294,sand,M.STONE)
  q.box(0,13.169,.116,w+.414,.206,.517,pale,M.STONE)
  q.box(0,13.351,.202,w+.713,.173,.706,light,M.STONE)
  if(l)for(let x=-w/2+.133;x<w/2-.101;x+=.373)q.box(x,12.884,.212,.147,.227,.218,cornice,M.STONE)
 }
}
function columns(q,l,n,w,high=true){
 let pitch=w/n
 for(let k=0;k<n;k++){
  let v=q.sub((k+.5)*pitch-w/2,.024)
  archWindow(v,l,pitch*.691,5.312,8.188,.031,3,true)
  if(high){
   for(let s of [-1,1])archWindow(v.sub(s*pitch*.174,.022),l,pitch*.271,9.652,12.142,.008,2,false)
  }
 }
 for(let i=0;i<=n;i++){
  let v=q.sub(i*pitch-w/2,.061)
  v.box(0,6.711,.02,.591,3.912,.297,red,M.BRICK)
  v.box(0,5.195,.116,.669,.248,.219,pale,M.STONE)
  v.box(0,8.426,.114,.772,.253,.344,pale,M.STONE)
  if(high){
   v.box(0,10.868,.014,.558,3.829,.268,red,M.BRICK)
   v.box(0,12.614,.095,.694,.296,.316,sand,M.STONE)
   if(l)v.box(0,11.702,.162,.311,.318,.071,cornice,M.STONE)
  }
 }
 edges(q,l,w,high)
}
function podium(q,l){
 let W=back-63.287,westFace=q.sub(front,63.287,west)
 for(let k=0;k<3;k++){
  let v=westFace.sub((k+.5)*W/3,-.054)
  v.box(0,2.179,-.189,W/3,4.406,.344,brick,M.BRICK)
  archWindow(v,l,3.938,.578,3.843,.033,4,true)
  if(k===2){
   v.box(0,1.593,.216,1.628,3.031,.211,ink,M.METAL)
   door(v,0,.328,1.429,3.033,ink,l,'535',false,23,true,.347)
  }
 }
 for(let j=0;j<4;j++)column(westFace.sub(j*W/3,.101),l,.081,4.013)
 // The column line leaves a continuous pedestrian easement along the
 // alley side. Three distinct spans continue across the Cowper side.
 for(let i=0;i<=5;i++){
  let x=first+i*pitch
  column(q.sub(x,cross,north),l,.063,3.291)
  if(i===5)break
  let a=q.sub(x+pitch*.5,cross,north)
  crown(a,l,pitch,3.254,.731)
  let v=q.sub(x+pitch*.5,60.918,north)
  v.box(0,2.242,-.121,pitch,4.465,.207,brick,M.BRICK)
  if(i===4)door(v,0,.091,1.461,2.827,wood,l,'',false,23,false,.932)
  else archWindow(v,l,3.595,.451,3.698,.043,3)
  if(l){
   // Glazed pendant cylinders and fine suspension rods.
   let u=a.sub(0,-1.255)
   u.pole(0,0,3.106,.35,.122,0xffe4b2,M.GLOW,.126,9)
   u.pole(0,0,3.441,.081,.16,wood,M.METAL,.146,8)
   u.pole(0,0,3.522,.685,.025,wood,M.METAL,.026,6)
  }
 }
 let A=[526.946,60.918],B=[front,63.287]
 let d=hypot(B[1]-A[1],B[0]-A[0]),f=q.sub((A[0]+B[0])/2,(A[1]+B[1])/2,atan2(B[1]-A[1],B[0]-A[0]))
 lobby(f,l,d)
 f.box(0,3.981,-.063,d+.185,.633,.162,red,M.BRICK)
 for(let s of [-1,1])f.box(s*d/2,2.134,-.098,.253,4.216,.314,sand,M.STONE)
 atm(f.sub(-1.841,.166),l)
 q.box(552.521,2.163,69.883,.562,4.27,18.181,brick,M.BRICK)
 q.box(537.712,2.146,78.728,30.187,4.293,.431,brick,M.BRICK)
 q.box(539.692,4.269,59.766,25.871,.274,3.146,pale,M.CONCRETE)
 q.box(524.57,4.227,60.664,4.836,.288,5.363,pale,M.CONCRETE)
}
function upper(q,l){
 const a=526.598,b=front,z=62.443,k=58.042,r=552.677,U=78.944
 // The lower pavilion stops at the second cornice.
 q.box((a+b)/2,6.649,(z+k)/2,a-b,4.761,z-k,brick,M.BRICK)
 q.box((a+r)/2,8.681,(U+k)/2,r-a,8.849,U-k,brick,M.BRICK)
 q.box((a+b)/2,8.664,(U+z)/2,a-b,8.857,U-z,brick,M.BRICK)
 let P=q.sub(front,(k+z)/2,west)
 let T=q.sub((a+b)/2,k,north)
 columns(P,l,1,z-k,false)
 columns(T,l,1,a-b,false)
 columns(q.sub(front,(z+U)/2,west),l,3,U-z)
 columns(q.sub((r+a)/2,k,north),l,5,r-a)
 columns(q.sub(a,(z+k)/2,west),l,1,z-k)
 // A short clerestory over the low corner. Keep its exposed upper
 // side distinct from the first arch, which is hidden in the return.
 let F=q.sub((a+b)/2,z,north)
 edges(F,l,a-b,true)
 for(let s of [-1,1])archWindow(F.sub(s*.787,.043),l,1.163,9.636,12.149,.026,2,false)
 let e=q.sub(r,(k+U)/2,east)
 for(let i=-2;i<=2;i++){
  let v=e.sub(i*4.022,.017)
  archWindow(v,l,2.793,5.547,8.119,.04,3)
  archWindow(v,l,2.768,9.755,12.031,.054,3,false)
 }
 edges(e,l,U-k,true)
 let S=q.sub((r+b)/2,U,0)
 edges(S,l,r-b,true)
 for(let i=-2;i<=2;i++)for(let y of [5.626,9.663]){
  archWindow(S.sub(i*5.021,.007),l,2.97,y,y+2.393,.046,3,false)
 }
 q.box(553.029,6.496,70.775,1.304,12.994,5.423,red,M.BRICK)
 q.box(553.041,13.043,70.762,1.579,.29,5.611,cornice,M.STONE)
 for(let n of [-1,1]){
  let f=q.sub(552.84,70.622+n*5.463,east)
  door(f,0,.019,1.419,2.657,wood,l,'',false,23,false,1.433)
  lantern(f,1.121,2.171,.175,l)
 }
}
function towerRoof(q,l){
 // Short hipped roof slopes above the three fronts, flatter behind.
 let R=rng(535)
 let y=13.438,Y=14.697
 let runs=[
  [[521.761,79.032],[521.761,62.115],[524.853,78.311],[524.853,65.197]],
  [[521.761,62.115],[526.146,62.115],[524.853,65.197],[529.224,65.197]],
  [[526.146,62.115],[526.146,57.551],[529.224,65.197],[529.224,60.707]],
  [[526.146,57.551],[552.964,57.551],[529.224,60.707],[549.866,60.707]],
  [[552.964,57.551],[552.964,79.014],[549.866,60.707],[549.866,78.381]]
 ]
 for(let [a,b,c,d] of runs){
  q.b.quad(q.p(a[0],y,a[1]),q.p(c[0],Y,c[1]),q.p(d[0],Y,d[1]),q.p(b[0],y,b[1]),cap,M.TILE)
  q.pipe([c[0],Y,c[1]],[d[0],Y,d[1]],.124,clay,M.TILE,.117,8)
  if(!l)continue
  let n=round(hypot(a[0]-b[0],a[1]-b[1])/.274)
  for(let k=0;k<n;k++){
   let t=(k+.5)/n
   q.pipe([a[0]*(1-t)+b[0]*t,y,a[1]*(1-t)+b[1]*t],[c[0]*(1-t)+d[0]*t,Y,c[1]*(1-t)+d[1]*t],.059,tint(cap,R.b(.93,1.26)),M.STUCCO,.051,6)
  }
 }
 q.box(524.316,9.039,60.306,4.493,.17,4.604,gray,M.ROOF)
 q.box(538.433,13.105,70.491,27.833,.174,16.793,gray,M.ROOF)
 q.box(539.017,13.113,61.351,19.588,.201,2.209,gray,M.ROOF)
 for(let [x,z,w,d] of [[530.81,75.102,3.516,3.084],[537.611,72.645,3.841,2.391],[546.136,75.654,3.53,2.847]]){
  q.box(x,14.141,z,w,2.107,d,gray,M.METAL)
  q.box(x,15.237,z,w+.217,.193,d+.188,slate,M.METAL)
 }
}
const racks=[65.814,67.141,68.461,69.786]
function money(b,r,l){
 let q=new Frame(b)
 for(let [i,z] of racks.entries())hoop(q.sub(518.706,z,0,.134),l,i===2?0x974930:0)
 podium(q,l)
 upper(q,l)
 towerRoof(q,l)
 q.box(537.911,.078,59.137,30.065,.174,3.799,0xb87d63,M.BRICKWALK)
 q.box(523.461,.083,60.501,4.735,.192,6.685,0xaf735e,M.BRICKWALK)
 q.box(521.429,.087,70.751,2.033,.174,16.818,0xb57863,M.BRICKWALK)
}
export const cowperBank={59124:money}
export function cowperBankWalls(g,r){
 if(r[0]!==59124)return false
 g.poly(wall,.212)
 let q=new Frame(null)
 for(let i=0;i<=5;i++)g.rect(q,first+i*pitch,cross,.743,.792)
 for(let k=0;k<4;k++)g.rect(q,front-.101,63.287+(back-63.287)*k/3,.752,.788)
 for(let [i,z] of racks.entries())g.rect(q,518.706,z,i===2?1.744:.791,i===2?.499:.167)
 let v=q.sub(524.625,62.1025,Math.atan2(2.369,-4.642))
 g.rect(v,-1.841,.429,1.426,.487)
 g.rect(q,553.058,70.775,1.461,5.657)
 return true
}

