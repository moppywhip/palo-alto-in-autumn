// Lacquered panels, black Otis call buttons and a recessed luminous
// ceiling. The moving floor is a few mm above the stone at either stop.
import {Batch,Frame} from './mesh.js'
import {sign} from './atlas.js'
import {M,pi} from './palette.js'
const bronze=0x705239,brass=0xc59c67,nickel=0xa99580,black=0x252422,
 maple=0x9c6744,light=0xffdea6,cream=0xffedce,leather=0x562e1f
const pair=[-1,1]

function panel(f,l){
 f.box(0,1.176,-.034,1.821,2.352,.064,bronze,M.METAL)
 for(let i=-1;i<=1;i++){
  const x=i*.589
  f.box(x,1.247,0,.582,2.111,.033,maple,M.MAPLE)
  if(l){
   f.front(x,1.263,.018,.539,1.868,0xb17b57,M.MAPLE)
   f.front(x,1.272,.019,.526,1.856,0xad704a,M.MAPLE)
  }
 }
 for(let y of [.161,2.165,2.257])f.box(0,y,.024,1.803,.039,.058,nickel,M.METAL)
 f.box(0,.074,.019,1.78,.137,.049,bronze,M.METAL)
 f.pipe([-.743,.873,.114],[.743,.873,.114],.021,brass,M.METAL,.021,l?16:9)
 for(const d of pair){
  f.box(.886*d,1.209,.017,.038,2.364,.047,bronze,M.METAL)
  f.pipe([.624*d,.873,.018],[.624*d,.873,.114],.017,bronze,M.METAL,.017,8)
 }
}
function controls(f,l){
 f.box(0,1.342,0,.269,.983,.036,bronze,M.METAL)
 f.front(0,1.34,.02,.254,.973,nickel,M.METAL)
 if(l){
  for(let d of pair)for(let s of pair)
   f.disk(.106*d,1.342+s*.456,.023,.006,.006,bronze,M.METAL,6)
  sign(f,0,1.714,.023,.118,.042,'OTIS',black,'Sans',781,2)
  for(let i=-6;i<=6;i++)f.front(i*.011,1.763,.023,.003,.027,black,M.METAL)
  for(let i=0;i<14;i++){
   const x=(i%2-.5)*.117,y=1.069+Math.floor(i/2)*.091
   f.disk(x+.019,y,.025,.029,.029,bronze,M.METAL,16)
   const lit=i===0||i===13
   f.disk(x+.019,y,.027,.022,.022,lit?light:black,lit?M.GLOW:M.METAL,16)
   f.disk(x+.019,y,.032,.018,.018,black,M.METAL,16)
   sign(f,x-.037,y,.023,.036,.024,i===0?'★ 1':String(i+1),black,'Sans',726,1)
   if(l===2)for(let j=0;j<4;j++)if((i+1)&(1<<j))
    f.disk(x-.04+(j%2)*.008,y-.029+.008*(j>>1),.023,.002,.002,bronze,M.METAL,6)
  }
  for(let s of pair){
   f.disk(s*.055,.941,.023,.03,.03,bronze,M.METAL,13)
   f.disk(s*.055,.941,.028,.023,.023,black,M.METAL,13)
   sign(f,s*.055,.942,.03,.032,.016,s<0?'◀ ▶':'▶ ◀',cream,'Sans',634,1)
  }
 }
}

function interior(f,l){
 f.box(0,-.042,-.012,1.86,.107,1.879,bronze,M.METAL)
 f.flat(0,.013,0,1.786,1.774,0x51453f,M.FABRIC)
 for(let d of pair)for(let i=0;i<2;i++){
  const t=d*(.797-.019*i)
  f.flat(0,.016,t,1.606,.008,brass,M.METAL)
  f.flat(t,.016,0,.008,1.594-.044*i,brass,M.METAL)
 }
 panel(f.sub(0,-.897),l)
 for(let d of pair)panel(f.sub(d*.885,-.014,d*pi*.5),l)
 f.box(0,2.375,-.008,1.839,.097,1.871,leather,M.MAPLE)
 for(let d of pair)for(let s of pair){
  f.box(d*.39,2.321,s*.38,.763,.027,.734,brass,M.METAL)
  f.box(d*.39,2.306,s*.38,.727,.013,.705,cream,M.GLOW)
 }
 for(let d of pair){
  f.box(d*.836,2.303,-.016,.116,.11,1.799,bronze,M.METAL)
  if(l)for(let i=-9;i<=9;i++)
   f.box(d*.828,2.237,i*.077,.067,.031,.013,black,M.METAL)
 }
 // The inside face of the transom reads from left to right looking out.
 const out=f.sub(0,.803,pi)
 for(let d of pair){
  out.box(d*.714,1.17,0,.344,2.306,.069,bronze,M.METAL)
  out.box(d*.538,1.111,.018,.027,2.19,.076,brass,M.METAL)
 }
 controls(out.sub(.708,.038),l)
 out.box(0,2.23,.004,1.326,.188,.097,bronze,M.METAL)
 out.front(0,2.236,.055,1.073,.148,black,M.METAL)
 for(let i=0;i<14;i++){
  const u=(i-6.5)*.071
  sign(out,u,2.252,.058,.059,.042,String(i+1),cream,'Sans',610,1)
  out.front(u,2.196,.059,.038,.012,bronze,M.METAL)
 }
}
function door(f,key,l){
 const seam=key===161?1:-1
 f.box(0,1.106,0,.569,2.205,.047,nickel,M.METAL)
 for(let s of pair){
  const v=f.sub(0,0,s<0?pi:0)
  v.front(0,1.116,.025,.539,2.16,0xaa8861,M.METAL)
  if(l)for(let i of pair){
   v.front(i*.223,1.154,.026,.006,1.914,bronze,M.METAL)
   v.front(i*.215,1.154,.026,.005,1.914,brass,M.METAL)
  }
 }
 f.box(seam*.279,1.103,0,.011,2.202,.054,black,M.METAL)
}
export function towerMesh(key,l){
 const b=new Batch(),f=new Frame(b)
 if(key===160)interior(f,l)
 else if(key===163)f.box(0,2.196,0,.051,.017,.009,0xff9733,M.GLOW)
 else door(f,key,l)
 return b
}
