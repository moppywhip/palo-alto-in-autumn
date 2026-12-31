import {pi,M,tint} from './palette.js'
import {panel,edge} from './calBirchJoinery.js'
import {sign} from './atlas.js'
import {facade,ivory,mauve,windowTrim,cedar,bronze,plaza,ledge,pitch,top} from './calBirchAcaciaPlan.js'

const pane=[0x334954,0x4d5e66,0x475860,0x5f6363,0x384f59,0x596969]
const metal=0x777370,smoke=0x505154
function glazing(q,l,x,y,w,h,k,door=false){
 const frame=door?0x302b2a:windowTrim
 const c=pane[k%pane.length],u=y+h*.5
 q.front(x,u,.017,w+.165,h+.138,0x81786a,M.METAL)
 q.front(x,u,.024,w+.117,h+.104,frame,M.METAL)
 q.front(x,u,.03,w,h,c,M.WINDOW)
 if(w>1.416)q.front(x,u,.036,.061,h,frame,M.METAL)
 if(!door&&w>1.146)q.front(x,y+h*.78,.043,w,.053,frame,M.METAL)
 if(l&&!door){
  if(k%4===1||k%5===4){
   const d=k%2?h*.417:h*.681
   q.front(x,y+h-d*.5,.034,w-.053,d-.044,k%3?0x8b8c82:0x7d7e78,M.BLINDS)
  }
  q.box(x,y-.046,.042,w+.139,.051,.173,metal,M.METAL,61)
  if(l===2)for(let s of [-1,1])q.box(x+s*(w*.5+.033),u,.045,.069,h+.091,.129,frame,M.METAL,13)
 }
 if(door){
  q.front(x,y+.898,.038,w,.089,metal,M.CHROME)
  for(let a of w>1.6?[-.154,.154]:[w*.36]){
   q.pole(x+a,.138,y+.68,.762,.022,0xa49987,M.CHROME,.022,6)
   if(l)for(let t of [.711,1.401])q.pipe([x+a,y+t,.032],[x+a,y+t,.135],.016,metal,M.CHROME,.016,5,false)
  }
 }
}
export function plainFloors(q,l,w,first=0,k=0,last=3){
 if(w<1.125)return
 const n=Math.max(1,Math.round(w/3.164)),step=w/n
 for(let a=first;a<=last;a++){
  const y=a?ledge+pitch*(a-1):plaza
  for(let i=0;i<n;i++){
   const x=step*(i+.5)-w/2,seed=i+k+a*5
   const width=Math.min(step-.568,seed%7===3?1.277:1.896)
   glazing(q,l,x,y+(a?.813:.728),width,a?1.645:2.043,seed)
   if(a&&i%3===1)juliet(q.sub(x,.078),l,y+.61,width+.083,false)
  }
 }
}
function juliet(p,l,y,w,pink){
 const c=pink?mauve:0x827b71,n=l===2?Math.ceil(w/.168):3
 if(pink){
  p.front(0,y+.446,.005,w,.904,mauve,M.FLUTED_METAL)
  p.front(0,y+.544,.012,w-.114,.539,0x77485a,M.METAL)
  if(l)for(let j=0;j<5;j++)p.front(0,y+.346+.101*j,.017,w-.079,.043,0xae7489,M.METAL)
 }
 for(let i=0;i<=n;i++)p.front((i/n-.5)*(w-.046),y+.455,.022,pink?.025:.034,.892,c,M.METAL)
 for(let h of [.038,.892])p.box(0,y+h,.012,w,.057,.071,tint(c,1.062),M.METAL,49)
}
function boxPane(p,l,w,k){
 const y=ledge+.104,Y=y+3*pitch-.237
 p.front(0,(y+Y)/2,.021,w+.122,Y-y,windowTrim,M.METAL)
 for(let j=0;j<3;j++){
  const h=y+.123+j*pitch
  glazing(p.sub(0,.029),l,0,h,w-.091,2.347,k+j*5)
  if(j<2)juliet(p.sub(0,.141),l,h+2.209,w+.016,true)
 }
 for(let a of [-1,1])p.box(a*(w/2+.049),(y+Y)*.5,.094,.099,Y-y+.067,.246,windowTrim,M.METAL,13)
 p.box(0,Y+.078,.162,w+.293,.073,.439,smoke,M.METAL,61)
 if(l){
  for(let a of [-1,1])p.beam([a*w*.427,Y-.429,.053],[a*w*.427,Y+.038,.325],.022,.02,windowTrim,M.METAL)
  for(let j=0;j<3;j++)p.box(0,Y+.133,.083+j*.111,w+.112,.052,.032,metal,M.METAL,49)
 }
}
export function projectingBay(p,l,k,corner=0){
 const w=3.03,h=10.521
 p.box(0,ledge+h*.5,.305,w,h,.658,ivory,M.STUCCO,61)
 const shift=corner?.327*corner:0
 boxPane(p.sub(shift,.637),l,2.167,k)
 if(corner)boxPane(p.sub(corner*1.516,-.159,-corner*pi/2,.043),l,1.432,k+4)
 if(l)for(let y of [ledge+pitch,ledge+2*pitch])for(let a of [-1,1])if(a!==corner){
  const w=.315+a*(-shift)
  p.front(a*(1.51-w/2),y,.64,w,.016,0xb0a99a,M.METAL)
 }
}
export function insetWindow(p,l,x,y,w,s){
 glazing(p,l,x,y+.633,w,1.836,s)
 juliet(p.sub(x,.133),l,y+.412,w+.083,false)
}
export function verticalWood(q,l,w,h,c=cedar,base=plaza){
 q.front(0,(h+base)*.5,.014,w,h-base,c,M.PLANK)
 if(!l)return
 const n=Math.ceil(w/(l===2?.287:.574))
 for(let i=1;i<n;i++)q.front((i/n-.5)*w,(h+base)*.5,.017,.014,h-base,tint(c,.701),M.METAL)
}
export function lobby(q,l,w,n,k,doors=[]){
 const stride=w/n
 q.front(0,1.849,.027,w+.145,3.423,bronze,M.METAL)
 for(let j=0;j<n;j++){
  const x=stride*(j+.5)-w/2,d=doors.includes(j),base=d?plaza+.023:.489
  glazing(q.sub(0,.057),l,x,base,stride-.186,2.577-base,k+j,d)
  q.front(x,3.054,.081,stride-.132,.831,pane[(j+k+2)%pane.length],M.WINDOW)
  if(!d)q.box(x,.264,.053,stride-.037,.322,.131,0x605349,M.METAL,17)
 }
 for(let j=0;j<=n;j++)q.box(j*stride-w/2,1.904,.058,.089,3.494,.142,windowTrim,M.METAL,13)
 q.box(0,3.556,.083,w+.146,.113,.199,bronze,M.METAL,61)
}
export function bridge(q,l){
 const w=10.04
 verticalWood(q,l,w,15.371,0x935f4d)
 for(let a=0;a<3;a++){
  const y=ledge+a*pitch+.811
  for(let x of [-3.911,-3.269,3.269,3.911])glazing(q.sub(x,.024),l,0,y,.342,1.81,a+2)
  for(let t=0;t<4;t++)glazing(q.sub((t-1.5)*1.153,.025),l,0,y,.968,1.819,a+t+1)
  q.box(0,y+1.97,.23,4.788,.129,.555,bronze,M.METAL,61)
 }
 for(let a of [-1,1])lobby(q.sub(a*3.576,.037),l,2.491,2,a+3)
 lobby(q.sub(0,.031),l,2.74,1,4,[0])
 q.box(0,3.777,.751,3.667,.153,1.732,windowTrim,M.METAL,61)
 q.front(0,3.111,.153,2.705,.736,0x514238,M.METAL)
 sign(q,0,3.096,.161,.981,.375,'231',0xe2c287,'Sans',560,2)
 sign(q,0,3.784,1.627,1.672,.101,'THE ACACIA',0xf6deb4,'Sans',605,3)
 if(l){
  q.box(-1.991,1.521,.094,.53,.654,.206,0xa54230,M.METAL,61)
  for(let j=0;j<4;j++)q.front(-1.991,1.699-.126*j,.213,.362,.021,0xefe0bb,M.MATTE)
  for(let x of [-1.414,1.414])q.box(x,3.689,1.223,.159,.029,.11,0xffdfad,M.GLOW,47)
 }
}
export function stairWindows(q,l,w){
 q.front(0,8.121,.018,w,15.997,windowTrim,M.METAL)
 for(let a=0;a<4;a++){
  const y=a?ledge+.092+(a-1)*pitch:.263,h=a?3.061:3.924
  q.front(0,y+h*.5,.026,w-.162,h,0x4e6168,M.WINDOW)
  q.front(0,y+h*.5,.033,.058,h,windowTrim,M.METAL)
  q.box(0,y+h+.165,.054,w,.26,.155,windowTrim,M.METAL,61)
  if(l){
   q.front(0,y+h*.398,.029,w-.214,.074,0x9b9274,M.METAL)
   q.front(0,y+h-.186,.037,w-.239,.038,0xb0a686,M.METAL)
  }
 }
}
