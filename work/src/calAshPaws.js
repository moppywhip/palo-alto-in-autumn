// Rump to breast sections, neck centre, head centre and tail paths.
// A resting kitten folds its hind legs under the body and turns its head
// in towards its flank. Each sitting tail runs around the haunch.
import {M,cos,sin,tint,blend} from './palette.js'
import {Frame} from './mesh.js'
import {section,curve,oval,fur,coats,striped,black,white} from './calAshFur.js'
const tall=[
 [-.161,.183,.024,.036],[-.134,.183,.053,.061],[-.095,.179,.071,.073],
 [-.039,.174,.069,.072],[.016,.175,.063,.067],[.062,.178,.062,.073],
 [.098,.183,.067,.071],[.132,.191,.049,.053],[.151,.203,.026,.031]
]
const sitting=[
 [-.142,.087,.019,.029],[-.116,.083,.052,.06],[-.086,.098,.07,.086],[-.038,.123,.078,.097],
 [-.005,.152,.073,.099],[.026,.164,.066,.098],[.066,.169,.065,.091],[.096,.184,.044,.072],[.111,.199,.021,.037]
]
const horizontal=[
 [-.153,.073,.026,.033],[-.123,.077,.066,.068],[-.076,.077,.081,.075],[-.031,.076,.078,.073],
 [.013,.074,.074,.066],[.074,.078,.072,.069],[.113,.086,.061,.057],[.147,.091,.032,.043]
]
const curled=[
 [-.158,.067,.025,.034,.022],[-.128,.072,.059,.065,.017],[-.09,.066,.089,.064,.002],
 [-.021,.074,.097,.073,-.018],[.028,.079,.083,.078,-.035],[.072,.094,.058,.067,-.046],
 [.103,.089,.048,.051,-.039],[.127,.088,.027,.033,-.021]
]
const spring=[
 [-.163,.208,.026,.033],[-.128,.204,.059,.059],[-.097,.195,.066,.067],
 [-.055,.164,.066,.066],[-.008,.137,.059,.061],[.045,.119,.058,.06],
 [.096,.101,.062,.062],[.133,.092,.048,.053],[.159,.083,.024,.026]
]
const up=[[0,.209,-.117],[0,.236,-.158],[-.006,.279,-.174],[-.017,.331,-.181],
 [-.023,.372,-.173],[-.033,.428,-.182],[-.045,.449,-.183],[-.071,.461,-.177],[-.091,.449,-.155]]
const flag=[[0,.187,-.123],[.013,.196,-.183],[.02,.227,-.239],[.027,.261,-.274],
 [.019,.291,-.31],[.013,.339,-.332],[-.017,.376,-.349],[-.048,.402,-.342],[-.077,.419,-.308]]
const wrap=[[0,.078,-.097],[.026,.067,-.141],[.07,.045,-.159],[.119,.027,-.133],
 [.134,.023,-.091],[.131,.021,-.043],[.127,.021,.011],[.111,.021,.061],[.077,.023,.1],[.042,.027,.118]]
const curveIn=[[0,.077,-.118],[.053,.071,-.146],[.107,.058,-.125],[.124,.046,-.078],
 [.129,.044,-.027],[.135,.042,.031],[.127,.036,.091],[.096,.03,.145],[.069,.028,.168],[.039,.032,.177]]
export const forms={
 stand:[tall,[0,.201,.098],[0,.263,.157],up],
 walk:[tall,[0,.198,.096],[0,.245,.159],flag],
 reach:[tall,[0,.208,.092],[0,.278,.141],up],
 stretch:[spring,[0,.103,.116],[0,.158,.166],up],
 sit:[sitting,[0,.208,.039],[0,.307,.073],wrap],
 loaf:[horizontal,[0,.104,.087],[0,.177,.126],wrap],
 sleep:[curled,[-.042,.092,.069],[.034,.101,.112],curveIn]
}
function coatPattern(coat,rows){
 const [back,bib,,,dark]=coats[coat]
 return (j,c,s,z)=>{
  let col=back
  if(coat==='domino'&&(j<=2&&c>-.197||j===5&&s>.2))col=dark
  if(coat==='tortie')col=(s+.153)*cos(77*z+2.91*c)>.104?dark:back
  if(coat==='calico'&&s>-.086)col=j<3||c<-.52?black:j>4?dark:back
  if(striped(coat)&&s>-.326){
   const k=cos(j*3.11+.715*c+.917*s)
   col=blend(back,dark,k>.112?.021:.732)
  }
  if(s<-.51||j>=rows.length-2&&s<.349)col=bib
  return tint(col,.97+s*.056)
 }
}
function feet(b,l,coat,pose){
 const [back,bib,paw,,dark]=coats[coat]
 const stand=['stand','reach','walk','stretch'].includes(pose),stretch=pose==='stretch'
 const folded=pose==='sleep'||pose==='loaf'
 for(let s of [-1,1]){
  if(!folded){
   const low=stand?.178:.098
   oval(b,.045*s,low-.042,-.082,.032,.061,.054,back,l===2?7:5,l===2?4:3)
   if(stand){
    const t=pose==='walk'?s*.024:0
    const rear=[[.041*s,low,-.098,.033],[.043*s,.13,-.066,.031],[.045*s,.081,-.126+t,.021],
     [.043*s,.033,-.114+t,.015],[.045*s,.019,-.093+t,.016]]
    curve(b,rear,l===2?6:4,j=>j<3?back:paw)
    oval(b,s*.045,.017,-.086+t,.021,.017,.031,paw,6,3)
   }else oval(b,.063*s,.022,-.012,.025,.019,.049,paw,6,3)
  }
  if(pose==='sleep'){
   oval(b,-.019+s*.027,.022,.128,.022,.022,.051,paw,6,4)
   continue
  }
  const t=pose==='walk'?s*.037:0,raised=pose==='reach'&&s<0
  const x=(raised?.068:folded?.037:.033)*s
  const y=raised?.122:.017,z=raised?.227:pose==='sit'?.113:stretch?.272:folded?.149:.114+t
  const shoulder=pose==='sit'?.055:.087,H=stretch?.104:stand?.187:.165
  if(folded){
   oval(b,x,.034,.109,.021,.03,.042,bib,l===2?7:5,4)
  }else{
   const fore=[[.043*s,H,shoulder,.027],[.041*s,H-.044,shoulder-.006,.022],
    [x,(H+y)*.468,shoulder*.622+z*.378,.0185],[x,y+.013,z-.022,.015],[x,y,z-.005,.014]]
   curve(b,fore,l===2?6:4,j=>j<2?back:j===2?blend(paw,back,.547):paw)
  }
  oval(b,x,y,z,.021,.017,.027,paw,l===2?7:5,3)
  if(l===2)for(let i=-1;i<=1;i++)
   oval(b,x+.011*i,y-.004,z+.017-.003*i*i,.008,.011,.013,tint(paw,.979-i*.029),4,3)
 }
}
export function body(b,l,coat,pose){
 const [rows,neck,head]=forms[pose]
 const [back,bib,,,,,band]=coats[coat]
 const levels=l===2?rows:rows.filter((_,j)=>j%2===0||j===rows.length-1)
 section(b,levels,l===2?12:7,coatPattern(coat,levels))
 feet(b,l,coat,pose)
 const f=new Frame(b)
 f.pipe(neck,head,.056,bib,fur,.043,l===2?11:6,false)
 if(pose==='sleep')return
 const A=neck.map((v,i)=>v*.613+head[i]*.387),B=neck.map((v,i)=>v*.443+head[i]*.557)
 f.pipe(A,B,.055,band,fur,.054,l===2?11:6,false)
 if(l===2)oval(b,A[0],A[1]-.013,A[2]+.049,.011,.013,.005,0xe8be7b,6,3)
}
export function tail(b,l,coat,pose,turn,mark){
 const [back,bib,,,dark]=coats[coat],start=b.vi,n=l===2?7:4
 const points=forms[pose][3].map(([x,y,z],i,a)=>{
  if(pose==='stretch')y+=.023
  const t=i/(a.length-1),r=.0177+.0031*sin(t*3.4)
  return [(turn?-1:1)*x,y,z,i===a.length-1?.003:r]
 })
 curve(b,points,n,j=>{
  if(striped(coat))return j%2===0?dark:back
  return coat==='domino'||coat==='snow'?dark:coat==='calico'?j<5?black:dark:back
 })
 for(let i=0;i<points.length;i++)
  mark(4,start+n*i,points[0].slice(0,3),i/(points.length-1),start+n*(i+1))
}
