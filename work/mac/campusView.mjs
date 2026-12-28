// Long views from downtown and the school. These lie beyond the walker's
// boundary, so the balcony openings and mullions are geometry in silhouette
// and the unseen interiors of the two structures are omitted.
import {Batch,Frame} from '../src/mesh.js'
import {M,pi} from '../src/palette.js'
export function hoover(){
 const b=new Batch(),t=new Frame(b,-1716.47,886.31,-.409)
 const wall=0xecd4a5,sand=0xe2c797,column=0xffe8c2,shadow=0x42332c
 t.box(0,12.64,0,36.75,22.27,36.86,sand,M.STONE)
 t.box(0,23.78,0,37.22,1.545,37.33,wall,M.STONE)
 t.box(0,51.72,0,16.28,55.54,16.28,wall,M.STONE)
 for(let k=0;k<4;k++){
  let f=t.sub(0,0,k*pi/2)
  for(let side of [-1,1]){
   f.box(side*5.832,50.4,8.206,1.1,51.644,.63,sand)
   for(let i=0;i<9;i++)f.front(side*6.873,29.77+4.902*i,8.193,.81,1.86,shadow)
  }
  for(let j=-2;j<=2;j++)f.arch(j*2.09,70.5,8.164,.87,2.94,shadow,0,5)
  for(let j=-4;j<=4;j++)f.arch(j*3.574,12.14,18.489,1.974,6.75,shadow,0,5)
 }
 t.box(0,77.362,0,17.072,.878,17.072,column)
 t.box(0,78.244,0,15.88,1.12,15.88,sand)
 t.box(0,82.1,0,10.1,8.197,10.1,shadow)
 // The observation gallery is set back from the ribbed shaft.
 for(let k=0;k<4;k++){
  let f=t.sub(0,0,k*pi/2)
  for(let j=-2;j<=2;j++){
   let x=j*3.409
   f.box(x,81.78,6.9,j%2?1.096:1.312,7.463,1.596,wall)
   f.box(x,84.87,6.9,1.417,.666,1.948,column)
  }
  for(let j=-1.5;j<=1.5;j++)f.ring(j*3.409,83.524,7.613,1.081,1.074,.397,column,0,6)
 }
 t.box(0,85.364,0,15.42,1.25,15.42,sand)
 t.box(0,86.31,0,15.98,.726,15.98,column)
 const ring=(y,r,Y,R,col)=>b.tube(t.p(0,y,0),t.p(0,Y,0),r,R,col,M.STONE,22,false)
 ring(86.6,6.94,88,6.68,sand)
 for(let i=0;i<7;i++){
  const y=j=>87.998+5.976*Math.sin(j*pi/15),r=j=>6.812*Math.cos(j*pi/15)
  ring(y(i),r(i),y(i+1),r(i+1),0xa44828)
 }
 ring(93,1.742,94.776,1.176,wall)
 ring(94.776,1.26,96.241,.145,0x9d6337)
 return b
}


export function stanfordStadium(){
 const b=new Batch(8192),t=new Frame(b,-790.283,822.833,.171)
 const buff=0xe3c9a2,smoke=0x525051,red=0x8d2d27,pale=0xcec1ae,edge=0xebe0ca
 // An octagonal bowl. The upper tier on the east sideline projects
 // over a steel truss line. The end zones are nearly 12 m lower.
 const outside=[[-82,-69],[-52,-102],[43,-102],[78,-68],[78,67],[43,102],[-52,102],[-82,69]]
 const inner=[[-51,-63],[-43,-74],[37,-74],[47,-64],[47,64],[37,74],[-43,74],[-51,64]]
 function side(i,n,s){
  const j=(i+1)%8,side=i===3||i===7
  let u0=inner[i][0]*(1-s)+outside[i][0]*s,u1=inner[j][0]*(1-s)+outside[j][0]*s
  let v0=inner[i][1]*(1-s)+outside[i][1]*s,v1=inner[j][1]*(1-s)+outside[j][1]*s
  let x=u0*(1-n)+u1*n,z=v0*(1-n)+v1*n
  let y=-1+(side?21.32:10.214)*s
  if(i%2==0)y+=10.22*s*((i===0||i===4)?1-n:n)
  return [x,y+.15,z]
 }
 for(let i=0;i<8;i++){
  const steps=i===3||i===7?12:8
  const at=(n,s,h=0)=>{let [x,y,z]=side(i,n,s);return t.p(x,y+h,z)}
  for(let j=0;j<steps;j++){
   let n=j/steps,N=(j+1)/steps
   for(let r=0;r<6;r++){
    let a=r/6,d=(r+1)/6
    b.quad(at(n,a),at(N,a),at(N,d),at(n,d),r===0?red:r%2?pale:0xb7a897)
   }
   b.quad(at(n,1,-.66),at(N,1,-.66),at(N,1,.33),at(n,1,.33),edge)
   let [x,y,z]=side(i,n,1),[X,Y,Z]=side(i,N,1)
   t.beam([x,-1.5,z],[x,y,z],.67,.685,smoke)
   t.beam([x,2.8,z],[X,Y-.6,Z],.398,.387,smoke)
   t.beam([X,2.8,Z],[x,y-.6,z],.282,.264,smoke)
   b.quad(t.p(x,-.8,z),t.p(X,-.8,Z),t.p(X,5.729,Z),t.p(x,5.729,z),buff)
   b.quad(at(n,1,-.874),at(N,1,-.874),at(N,.46,-.945),at(n,.46,-.945),0x786860)
  }
 }
 // The press box stands on the west sideline with a narrow radio
 // enclosure above. Long horizontal glazing interrupts the tan wall.
 t.box(-86.24,14.015,0,15.66,34.07,62.2,buff)
 for(let j=0;j<3;j++){
  t.box(-78.22,21.281+3.45*j,0,.474,2.12,60.713,0x414449)
  for(let k=-6;k<=6;k++)t.box(-77.88,21.388+3.45*j,4.731*k,.35,3.32,.256,edge)
 }
 t.box(-85.931,31.211,0,16.631,.791,63.021,edge)
 t.box(-90.719,35.937,19.727,6.38,9.104,9.884,pale)
 t.box(-87.213,34.619,19.727,.646,4.014,9.884,smoke)
 t.box(-90.719,40.575,19.727,6.937,.714,10.144,edge)
 for(let j of [-1,1]){
  for(let s of [-1,1])t.box(-2.14+s*5.17,14.413,118.612*j,.995,26.373,.991,smoke)
  t.box(-2.14,23.613,118.613*j,20.184,9.484,1.382,smoke)
  t.box(-2.14,29.478,118.613*j,21.81,2.307,2.026,red)
  for(let s=-3;s<4;s++)t.box(-2.14+s*2.76,30.936,118.613*j,2.567,1.423,1.912,pale)
 }
 return b
}
