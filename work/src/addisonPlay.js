// The small pair of basketball courts at Middlefield, four-square
// patches, handball walls and the portable goals on the grass.
import {Frame,segment,inside} from './mesh.js'
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {arc,basket,fenceRun} from './sport.js'
import {bench} from './props.js'
import {seatRow} from './benches.js'
import {bush,tuft} from './garden.js'
import {curve,curb} from './macArthurPaving.js'
import {play} from './addisonCourt.js'

const stripe=0xfff3d1,metal=0x887f73,white=0xdcdcd0
const y=play+.007
const courtZ=[760.398,770.857],courtX=825.277
export const pitches=[[768.425,780.549,pi+.052],[769.173,821.986,-.016],
 [795.413,778.466,pi+.034],[795.076,811.781,-.065]]
const edge=[
 [747.621,783.027],[752.608,777.783],[810.467,777.772],
 ...curve([812.316,777.774],[818.229,777.861],[822.396,781.879],[822.74,787.624],11),
 [823.602,815.412],[815.331,825.792],[752.15,825.792],[747.621,819.716]
]
const pitch=edge.flat(),soil=.143
const path=[
 [747.619,783.001],[752.603,777.783],
 ...curve([812.316,777.774],[818.229,777.861],[822.396,781.879],[822.74,787.624],11),
 ...curve([822.74,787.624],[822.964,792.826],[824.114,792.338],[827.65,792.514],8).slice(1),
 [831.43,792.491],[836.093,777.184],[836.093,753.623],[808.858,753.623],
 [808.858,766.483],[765.742,766.483],[765.742,753.211],[738.892,753.211],
 [738.892,776.735],[732.861,776.735],[732.861,804.464],[705.231,804.464],
 [705.231,831.301],[748.268,831.301],[748.268,826.006],[744.387,818.359],
 [744.397,785.046]
].flat()
export function fieldGrade(x,z){
 if(inside(x,z,path))return play
 if(inside(x,z,pitch))return soil
 return null
}
function four(q,n=1,offset=0){
 const paints=[0x65807a,0xa79a56,0xa17060,0x575762]
 const side=2.318*n
 for(let i=0;i<4;i++){
  const a=i>1,b=i%2
  q.flat((b-.5)*side,y-.003,(a-.5)*side,side-.014,side-.014,paints[(i+offset)%4],M.ROAD)
 }
 for(let t=-1;t<=1;t++){
  q.flat(t*side,y,0,.069,side*2,stripe,M.WHITELINE)
  q.flat(0,y+.0009,t*side,side*2,.067,stripe,M.WHITELINE)
 }
}
function line(f,x,z,w,d){f.flat(x,y,z,w,d,stripe,M.WHITELINE)}
function basketball(f,l,g){
 const len=21.383,w=10.459
 for(let i=0;i<courtZ.length;i++){
  const q=f.sub(courtX,courtZ[i])
  for(const s of [-1,1]){
   const t=q.sub(s*len/2,0,-pi*s*.5)
   basket(t,l,g,i?.602:.316)
   if(g)continue
   line(t,0,0,w,.074)
   line(t,0,-4.174,2.963,.069)
   for(const u of [-1,1])line(t,u*1.427,-2.101,.074,4.194)
   arc(t,0,-4.172,1.427,pi,2*pi,.071,stripe,y,23)
   arc(t,0,-.567,4.597,pi,2*pi,.069,stripe,y,38)
   if(l)for(let u=-1;u<=1;u+=2){
    for(let j=0;j<=3;j++)line(t,u*1.523,-1.834-.687*j,.201,.057)
   }
  }
  if(g)continue
  line(q,0,-w/2,len,.076)
  if(i===1)line(q,0,w/2,len,.076)
  line(q,0,0,.064,w)
  arc(q,0,0,1.146,0,2*pi,.071,stripe,y,32)
 }
}

function goal(q,l,g){
 // Six-metre portable white frames. The top rail is horizontal over
 // the mouth, with a shorter return to the braces at the back.
 const w=2.854,h=2.083
 for(const s of [-1,1]){
  if(g){g.rect(q,s*w,.831,.064,1.691,.033);continue}
  q.pole(s*w,0,.125,h-.125,.047,white,M.METAL,.049,7)
  q.pipe([s*w,h,0],[s*w,h-.035,.639],.036,white,M.METAL)
  q.pipe([s*w,h-.035,.639],[s*w,.213,1.628],.032,white,M.METAL)
  q.pipe([s*w,.209,0],[s*w,.213,1.623],.043,white,M.METAL)
 }
 if(g){g.rect(q,0,1.622,w*2,.057,.037);return}
 q.pipe([-w-.031,h,0],[w+.031,h,0],.054,white,M.METAL,.054,9)
 q.pipe([-w,.206,1.63],[w,.206,1.63],.04,white,M.METAL)
 if(!l)return
 const thread=0xd3cbb3
 function pt(x,u){
  const bend=1-(x/w)**2
  return [x,h-.041-u*(h-.243)-.153*bend*sin(pi*u),.637+u*.994+.214*bend*sin(pi*u)]
 }
 for(let j=0;j<=32;j++){
  const x=(j/16-1)*w
  q.pipe([x,h-.018,0],pt(x,0),.0053,thread,M.FABRIC,.005,3,false)
  for(let i=0;i<3;i++)q.pipe(pt(x,i/3),pt(x,(i+1)/3),.0052,thread,M.FABRIC,.0053,3,false)
 }
 for(let j=0;j<=11;j++){
  const u=j/11
  for(let i=-2;i<2;i++)q.pipe(pt(i*w/2,u),pt((i+1)*w/2,u),.005,thread,M.FABRIC,.005,3,false)
  for(const s of [-1,1]){
   const p=pt(s*w,u)
   q.pipe(p,[p[0],p[1],.026],.006,thread,M.FABRIC,.005,3,false)
  }
 }
}
function handball(f,l,g){
 for(const [x,z,a,L]of [[739.371,803.441,0,7.583],[796.048,771.988,pi/2,6.283]]){
  const q=f.sub(x,z,a)
  if(g){g.rect(q,0,0,4.892,.197,.073);continue}
  q.box(0,1.819,0,4.834,3.39,.157,0xbdb086,M.CONCRETE,31)
  for(const s of [-1,1]){
   q.box(s*2.392,1.819,0,.135,3.441,.241,metal,M.METAL,31)
   line(q,s*2.307,0,.079,2*L)
   line(q,0,s*L,4.612,.079)
   line(q,0,s*L*.561,4.612,.079)
   line(q,0,s*L*.771,.061,.436*L)
   if(l){
    q.box(0,1.356,s*.079,4.615,.079,.018,0xeeecdd,M.METAL,1|2)
    q.box(0,2.982,s*.079,4.615,.123,.021,0x76624a,M.METAL,1|2)
   }
  }
 }
}
function sideline(f,l,g){
 const r=rng(1002)
 for(const z of [784.51,795.06]){
  const q=f.sub(743.056,z,-pi/2,play)
  if(g){
   g.rect(q,0,0,5.539,.595,.038)
   seatRow(g,q,'Addison Elementary School',5,.991)
  }else{
   for(const x of [-1.391,1.391])bench(q.sub(x,0),2.741,l,0xaa6741,0x41413c)
   if(!l)q.box(0,.43,0,5.532,.069,.495,0x995437,M.PLANK,31)
  }
 }
 if(g)return
 const b=f.b
 b.poly([pitch],soil,0x859d51,M.GRASS)
 b.poly([path],play,0x726e68,M.ROAD)
 curb(b,edge.slice(0,15),0xaeab93,.142,.161,.114)
 f.flat(745.925,.158,798.083,2.733,29.341,0x9c8266,M.SOIL)
 for(let i=0;i<26;i++){
  const z=784.584+i*1.098
  if(i%3===1)bush(f,745.636,.15,z,.674,.773,r.pick([0x628037,0x616731,0x858338]),r,l)
  else tuft(f,745.621,.15,z,.764,r.b(.386,.674),0x878338,r)
 }
 for(const [j,x]of [753.405,762.512,774.519].entries())four(f.sub(x,772.542),1,j)
 four(f.sub(744.816,763.573),1,2)
}
export function tarmac(b,r,l,g=null){
 const f=new Frame(b)
 sideline(f,l,g)
 basketball(f,l,g)
 handball(f,l,g)
 for(const [x,z,a] of pitches)goal(f.sub(x,z,a),l,g)
}
export function playWalls(g){tarmac(null,null,0,g)}
