// The little detached building opposite Fellowship Hall. The step
// in the south face and the low parapet are visible from the parking lot.
import {Frame,edge,unit} from './mesh.js'
import {M,pi,tint} from './palette.js'
import {sash} from './carpentry.js'
const brick=0x924e3e,rim=0xc1ac89,frame=0xe0d6be,glass=0x50616c
const foot=[429.079,916.059,429.079,924.563,433.957,924.563,433.957,924.023,
 441.572,924.023,441.572,916.439,434.031,916.439,434.031,916.059]
const bins=[
 [435.066,929.612,.017,1.623,0x2a607c],
 [437.615,929.347,.022,1.391,0x929075],
 [440.621,929.369,-.031,1.688,0x3b694c]
]
export function youthSite(data){
 const r=data.b.find(row=>row[0]===50998)
 if(!r)return
 r[4]=foot.slice()
 r[2]=4.312;r[3]=.124
 r[9]=r[10]=r[11]=null
 data.s.push([3,[428.912,915.486,442.216,915.497,442.343,924.352,441.119,925.212,428.932,925.087]])
}
function metalBin(q,h,c,l){
 const dark=0x403f36,rod=0x514d46
 q.box(0,(h+.142)/2,0,1.898,h-.384,1.09,c,M.METAL,31)
 q.box(0,h-.144,0,2.004,.124,1.194,tint(c,1.169),M.METAL)
 for(let s of [-1,1]){
  q.box(.487*s,h-.049,0,.945,.079,1.105,dark,M.MATTE)
  q.box(s*.949,h-.532,0,.183,.197,.908,tint(c,.903),M.METAL)
  q.front(s*.957,h-.526,.461,.096,.091,0x2f332a)
  if(l){
   for(let j=0;j<4;j++)q.box(s*(.131+j*.212),h+.005,.02,.042,.033,.867,rod,M.MATTE)
   for(let t of [-1,1]){
    q.box(s*.751,.314,.372*t,.136,.159,.138,rod,M.METAL)
    q.pipe([s*.689,.226,.378*t],[s*.773,.226,.378*t],.098,0x25282a,M.MATTE,.098,12)
    q.pipe([s*.784,.226,.378*t],[s*.818,.226,.378*t],.034,rim,M.METAL,.034,9)
    q.box(t*.592,h*.526+.043,s*.547,.059,h-.574,.041,tint(c,.881),M.METAL)
   }
  }
 }
 if(l){
  q.front(0,h-.547,.551,.487,.327,0xe1ddd0)
  q.front(0,h-.465,.558,.436,.068,c)
  for(let j=0;j<3;j++)q.front(-.02,h-.531-j*.046,.56,.317-.073*j,.015,0x4b4b48)
  q.box(.093,h-.028,-.576,1.809,.068,.082,0x40372e,M.METAL)
 }
}
function door(q,l){
 q.box(0,1.219,.036,1.142,2.231,.088,0x564133,M.PLANK)
 q.box(0,1.211,.077,1.031,2.163,.079,0x59504a,M.PLANK)
 q.front(0,1.601,.121,.772,.976,0x3a4b55,M.GLASS)
 q.box(0,.193,.25,1.465,.123,.596,0xada390,M.CONCRETE)
 for(let s of [-1,1]){
  q.box(.558*s,1.261,.134,.106,2.22,.112,frame,M.PLANK)
  q.box(0,1.6+s*.515,.129,.861,.064,.062,frame,M.PLANK)
 }
 q.box(0,2.41,.129,1.276,.11,.158,frame,M.PLANK)
 if(!l)return
 q.box(0,1.633,.13,.044,.956,.063,frame,M.PLANK)
 q.box(0,.379,.121,.973,.221,.039,0xa59782,M.METAL)
 q.box(-.41,1.044,.146,.064,.211,.047,0x6f6254,M.METAL)
 q.pipe([-.437,1.051,.207],[-.298,1.051,.207],.019,0x9c8667,M.METAL)
 q.pipe([-.412,1.051,.205],[-.412,1.051,.121],.02,0x776d63,M.METAL)
 q.box(0,2.751,.115,.318,.236,.246,0x50463c,M.METAL)
 q.box(0,2.701,.225,.256,.118,.099,0xfbd5a1,M.GLOW)
}


export function youthHouse(b,row,l,nav){
 const f=new Frame(b)
 if(nav){
  for(let [x,z,a]of bins)nav.rect(f.sub(x,z,a),0,0,2.032,1.194,.065)
  return
 }
 // The flat roof drains toward a wide low valley, behind the coping.
 const h=4.287
 for(let j=0;j<foot.length/2;j++){
  const {cx,cz,a,w}=edge(foot,j),q=f.sub(cx,cz,a)
  q.front(0,h*.5,0,w,h,brick,M.BRICK)
  q.box(0,.221,.016,w+.011,.232,.073,0x927d67,M.CONCRETE,31)
  q.box(0,h-.383,-.081,w,.811,.162,brick,M.BRICK,14)
  q.box(0,h+.051,-.058,w+.084,.119,.196,rim,M.METAL,31)
  if(!l)continue
  q.box(0,h-.011,.064,w+.064,.029,.043,0x766957,M.METAL,31)
  if(j===3||j===5){
   const x=w*.5-.409
   q.box(x,2.111,.091,.109,3.934,.114,0x664e40,M.METAL)
   q.box(x,3.966,.095,.306,.261,.245,0x766755,M.METAL)
   for(let y of [.478,1.916,3.71])q.box(x,y,.1,.169,.054,.137,0x433629,M.METAL)
  }
 }
 const p=(x,y,z)=>f.p(x,y,z)
 for(let [x,Y] of [[429.189,3.971],[441.453,4.036]])
  b.quad(p(x,Y,916.512),p(x,Y-.136,923.942),p(434.876,3.541,923.942),p(434.876,3.677,916.512),
   0x928d83,M.GRAVEL,unit(x<434?.055:-.059,1,.018))
 f.flat(431.521,3.719,916.306,4.74,.596,0x9c948e,M.GRAVEL)
 f.flat(431.521,3.64,924.165,4.74,.62,0x9c948e,M.GRAVEL)
 // The row of white casements faces the gate on Kingsley.
 for(let [x,z,w,y] of [[431.594,924.563,1.977,1.812],[435.231,924.023,1.574,1.787],
  [437.708,924.023,1.623,1.766],[440.049,924.023,1.481,1.792]]){
  const q=f.sub(x,z)
  sash(q,0,y,.032,w,1.276,2,frame,l,0,glass)
  if(l)q.box(0,y+.641,.18,w+.211,.056,.139,rim,M.METAL,31)
 }
 door(f.sub(441.572,918.643,-pi/2),l)
 for(let z of [921.004,922.844])sash(f.sub(441.572,z,-pi/2),0,1.789,.041,1.536,1.29,2,frame,l,0,glass)
 for(let x of [430.635,432.556,435.761,438.407,440.49])
  sash(f.sub(x,x<434?916.059:916.439,pi),0,2.304,.031,1.468,.834,2,frame,l,0,glass)
 for(let [x,z,a,H,c] of bins)metalBin(f.sub(x,z,a),H,c,l)
}
