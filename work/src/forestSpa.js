// Public boutique at 530 Ramona, facing the jeweller across the arch.
// Product lines and treatments are from the shop, the arrangement
// beyond its street display is an interpretation. The cabin stays shut.
import {M,TAU,pi} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {tablet} from './display.js'
import {cushion} from './upholstery.js'
import {lathe} from './tableware.js'
import {orchid} from './venetiaCounter.js'
import {prints} from './spaPrint.js'
import {shopShell} from './ramona530.js'
import {forestSpa as spa,chairs530} from './ramona530Plan.js'
const plaster=0xe6e0d3,ivory=0xf7f2e6,black=0x1c1b1b,bronze=0xb79059
const walnut=0x613c29,maple=0xab815e,sage=0x788b73,teal=0x3e6358
const goods=[
 ['SkinCeuticals','H.A. INTENSIFIER',0x3c124a,0x5ad5df,'#ebf7f0',.127],
 ['SkinCeuticals','C E FERULIC',0x5b3115,0xe1a535,'#fff6dc',.129],
 ['Skin Script','SKIN CARE',0xf1eadd,0xc48f56,'#394f32',.122],
 ['Colamer','',0xeceeef,0x75a9b3,'#42646d',.097],
 ['Babe Lash','',0x9d7041,0xffdfbb,'#fff9db',.145]
]
function label(j){
 return pic('spa-boutique-'+j,124,176,(p,w,h)=>{
  const [name,item,,col,ink]=goods[j]
  const a='#'+col.toString(16).padStart(6,'0')
  p.fillStyle=a;p.fillRect(49,11,26,26)
  p.fillRect(20,136,84,11)
  textFit(p,name,w*.5,65,w-6,16,'Fraunces',610,ink,2)
  if(item)textFit(p,item,w*.5,98,w-8,13,'Sans',640,ink,1)
 })
}
function product(v,l,j){
 const [,,c,edge,,H]=goods[j],n=l===2?10:6
 const r=j===3?.044:j===4?.011:.026
 if(j<2){
  lathe(v,[[r*.9,0],[r,.005],[r,.069],[.023,.081],[.012,.088],[.012,.095]],c,M.GLAZE,n)
  v.pole(0,0,.091,.021,.016,black,M.VINYL,.016,n)
  v.pole(0,0,.11,.024,.009,black,M.VINYL,.008,n)
  v.ball(0,.133,0,.008,black,M.VINYL,.008,.008,5)
 }else{
  v.pole(0,0,0,H*.754,r,c,M.GLAZE,r,n)
  v.pole(0,0,H*.748,H*.254,r*1.017,j===4?walnut:ivory,M.METAL,r,n)
  v.pole(0,0,H*.741,.003,r*1.033,edge,M.METAL,r*1.033,n)
 }
 if(l===2&&j!==4)v.front(0,H*.346,r+.001,r*1.498,.058,0xffffff,M.SIGN,label(j))
}
function carton(q,l,j){
 const [,,c,trim,,h]=goods[j]
 const w=j===3?.099:j===4?.041:.069,d=w*.465
 q.box(0,h*.628,0,w,h*1.256,d*2,c,M.MATTE)
 q.box(0,h*.231,0,w+.001,.008,d*2+.002,trim,M.MATTE)
 if(l===2)q.front(0,h*.664,d+.002,w*.886,h*.634,0xfffcf4,M.SIGN,label(j))
}
function regimen(q,l,j,k){
 for(let i=0;i<3;i++)carton(q.sub((i-1)*.115,-.077),l,i===2?k:j)
 for(let i=0;i<3;i++)product(q.sub((i-1)*.119,.072,.168*(1-i)),l,i===0?j:k)
}
function boutiqueWall(f,l){
 // Backlit risers with separate sale stock and tester bottles.
 const q=f.sub(-1.056,-4.385)
 q.box(0,1.512,-.16,2.719,2.904,.116,teal,M.PLANK)
 q.box(0,.403,.026,2.741,.762,.542,0x957050,M.MAPLE)
 q.box(0,2.861,.043,2.782,.177,.464,maple,M.MAPLE)
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.667
  q.box(x,.432,.317,.638,.637,.05,maple,M.MAPLE)
  q.box(x,.631,.367,.114,.018,.061,bronze,M.METAL)
 }
 for(let i=-1;i<=1;i++){
  q.box(i*1.341,1.768,.061,.051,2.078,.443,maple,M.MAPLE)
  q.box(i*.661,1.774,-.089,1.263,1.913,.073,0x506b60,M.PLANK)
 }
 for(let [k,y]of [.791,1.173,1.561,1.966,2.355].entries()){
  q.box(0,y,.114,2.768,.043,.387,ivory,M.GLAZE)
  q.box(0,y-.021,.281,2.673,.011,.011,0xffe5bd,M.GLOW)
  if(!l)continue
  for(let i=0;i<6;i++){
   const x=(i-2.5)*.427
   const v=q.sub(x,.121,0,y+.023)
   if(i%3===1||k===4)regimen(v,l,(i+k*3)%5,(i+k*2+1)%5)
   else for(let a of [-1,0,1])carton(v.sub(a*.11,.067),l,(k+i)%4)
  }
 }
 sign(q,0,2.607,.021,1.76,.132,'SkinCeuticals',ivory,'Fraunces',532,6)
}
function exterior(f,l){
 const q=f.sub(-3.114,-2.534,pi/2)
 const w=3.281
 q.box(0,.276,0,w,.523,.479,0xc3aa82,M.MAPLE)
 q.box(0,.551,0,w+.127,.052,.532,ivory,M.LIMESTONE)
 for(let j=-2;j<=2;j++){
  const height=.236-.063*Math.abs(j),p=q.sub(j*.647,0,0,.581)
  p.box(0,height*.5,.017,.551,height,.412,j%2===0?ivory:teal,M.MATTE)
  if(!l)continue
  const v=p.sub(0,.066,0,height)
  if(j===0)orchid(v,l,0xfff6fb)
  else{
   regimen(v,l,j+2,(j+3)%5)
   for(let s of [-1,1])product(p.sub(s*.134,.205,.118*j),l,j+2)
  }
 }
}
function lounge(f,l){
 for(let [k,x]of chairs530.entries()){
  const q=f.sub(x,-.462,pi),c=k?0xa7a78e:sage
  for(let s of [-1,1])for(let h of [-1,1])q.pipe([.321*s,.019,h*.329],[.266*s,.357,h*.241],.032,walnut,M.MAPLE,.034,7)
  cushion(q,l,0,.389,0,.772,.165,.711,c,-1,0,0,.063)
  cushion(q,l,0,.711,-.318,.76,.694,.131,c,-1,-.084,0,.057)
  for(let s of [-1,1]){
   q.pipe([.312*s,.387,.196],[.328*s,.637,.237],.03,walnut,M.MAPLE)
   q.beam([.33*s,.638,.281],[.33*s,.648,-.289],.067,.069,walnut,M.MAPLE)
  }
 }
 const table=f.sub(.415,-.394)
 table.pole(0,0,0,.037,.28,walnut,M.MAPLE,.253,20)
 table.pole(0,0,.037,.549,.053,bronze,M.METAL,.033,9)
 table.pole(0,0,.568,.04,.296,maple,M.MAPLE,.308,19)
 if(l){
  for(let i of [0,1,2]){
   const q=table.sub(-.035,.047,.25-i*.169,0)
   q.box(0,.618+i*.017,0,.211,.018,.278,i===2?teal:ivory,M.MATTE)
   if(i===2)q.flat(0,.664,0,.183,.236,0xe4dfc8,M.MATTE)
  }
  const wood=f.sub(-.898,-.098,pi)
  wood.box(0,1.683,0,1.613,.971,.056,maple,M.MAPLE)
  wood.front(0,1.683,.034,1.521,.881,0xa6b7b0,M.MIRROR)
 }
 if(l)prints(f.sub(1.946,-.094,pi,1.751))
 const v=f.sub(1.946,-.279,pi)
 v.box(0,.625,0,1.513,.063,.327,maple,M.MAPLE)
 for(let k of [-1,1])v.box(k*.687,.306,.017,.067,.594,.301,walnut,M.MAPLE)
 if(l){
  v.pole(-.529,0,.655,.153,.089,ivory,M.GLAZE,.112,10)
  v.pole(-.529,0,.811,.052,.011,0xffdb89,M.GLOW,.004,6)
  v.pole(-.515,0,.792,.014,.094,0x8d8669,M.GLAZE,.094,13)
  lathe(v.sub(-.236,0,0,.651),[[.052,0],[.091,.052],[.077,.166],[.028,.21],[.038,.31],[.049,.326]],teal,M.GLAZE,14)
  for(let i of [-1,0,1]){
   let t=v.sub(.224+.21*i,0,.174*i,.661)
   t.box(0,.083,0,.127,.174,.054,i===0?sage:plaster,M.MATTE)
   t.front(0,.077,.032,.083,.073,0xffe9cb,M.SIGN,label(i+1))
  }
 }
}
function welcome(f,l){
 const v=f.sub(2.097,-2.673),w=2.516
 v.box(0,.527,0,w,1.034,.614,teal,M.PLANK)
 v.box(0,1.072,0,w+.116,.074,.689,ivory,M.LIMESTONE)
 v.box(0,.168,.313,w+.008,.048,.043,bronze,M.METAL)
 v.box(0,.979,.311,w+.017,.038,.034,bronze,M.METAL)
 v.box(-1.124,.498,-.701,.216,.961,.944,maple,M.PLANK)
 if(l){
  for(let k=-10;k<=10;k++)v.box(.113*k,.563,.316,.023,.762,.032,0x48695c,M.MAPLE)
  sign(v,0,.616,.357,1.953,.139,'FOREST SPA BOUTIQUE',0xf8e4bc,'Sans',537,6)
  tablet(v.sub(0,0,pi),0,.138,1.111,l)
  tablet(v,.371,.126,1.111,l,1)
  const q=v.sub(-.718,.02,0,1.111)
  q.pole(0,0,0,.037,.189,maple,M.MAPLE,.204,18)
  for(let k=0;k<3;k++)product(q.sub((k-1)*.089,.013,0,.039),l,k)
  orchid(v.sub(1.047,0,.48,1.111),l,0xffc997)
 }
 const wall=f.sub(2.079,-4.567)
 wall.box(0,.467,.142,2.41,.926,.397,maple,M.MAPLE)
 wall.box(0,.935,.151,2.449,.041,.421,ivory,M.LIMESTONE)
 wall.box(0,1.847,.012,1.974,.426,.069,black,M.MATTE)
 sign(wall,0,1.847,.048,1.744,.127,'FOREST SPA BOUTIQUE',ivory,'Sans',489,5)
 if(l)for(let j=0;j<5;j++){
  const v=wall.sub(.668,.143,.041*j,.956+j*.064)
  cushion(v,1,0,.032,0,.371,.061,.241,ivory,-1,0,0,.026)
 }
 // Flush panel door to the private treatment area.
 const door=f.sub(spa.half-.046,-1.382,pi/2)
 door.box(0,1.176,0,1.143,2.335,.089,walnut,M.PLANK)
 door.front(0,1.194,.054,.992,2.123,maple,M.MAPLE)
 for(let j=0;j<3;j++)door.box(0,.501+j*.669,.067,.789,.539,.04,0x957059,M.MAPLE)
 door.box(.413,1.152,.134,.116,.048,.096,bronze,M.METAL)
}
function lantern(f,l,x,z){
 const v=f.sub(x,z)
 v.pole(0,0,3.62,.031,.138,bronze,M.METAL)
 v.pole(0,0,3.144,.479,.007,black,M.METAL)
 lathe(v,[[.111,2.712],[.218,2.756],[.29,2.868],[.289,2.985],[.224,3.105],[.061,3.172]],0xf4cf97,M.GLOW,18)
 v.pole(0,0,2.707,.029,.111,bronze,M.METAL,.12,11)
 if(l)for(let i=0;i<18;i++){
  const q=v.sub(0,0,i*TAU/18)
  q.pipe([0,2.737,.169],[0,2.879,.299],.006,walnut,M.PLANK,.005,4)
  q.pipe([0,2.879,.299],[0,2.98,.299],.005,walnut,M.PLANK,.005,4)
  q.pipe([0,2.98,.299],[0,3.15,.134],.005,walnut,M.PLANK,.005,4)
 }
}
export function boutiqueRoom(b,l){
 const q=shopShell(spa,b,l)
 exterior(q,l)
 boutiqueWall(q,l)
 welcome(q,l)
 lounge(q,l)
 for(let x of [-2.324,.053,2.321])for(let v of [1.094,3.368])lantern(q,l,x,-v)
}
