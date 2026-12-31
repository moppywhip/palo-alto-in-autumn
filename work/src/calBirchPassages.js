// Keep the two single-file northern walks and the wider paving-stone
// passage south open end to end. These are shallow wall fittings only.
import {M,pi,tint} from './palette.js'
import {summitEast,balletWest,rowEast,cafeWest,italianWest} from './calBirchPlan.js'

const steel=0x7b7771,bronze=0x574c41
function sconce(p,l,x,y,c=bronze){
 p.box(x,y,.039,.172,.251,.097,c,M.METAL,61)
 p.box(x,y+.061,.134,.331,.107,.214,tint(c,1.13),M.METAL,61)
 p.box(x,y-.018,.162,.267,.089,.15,0xffd797,M.GLOW,45)
 if(l<2)return
 p.box(x,y-.066,.151,.297,.021,.168,c,M.METAL,45)
 for(let s of [-1,1])p.box(x+.137*s,y-.026,.159,.017,.092,.163,c,M.METAL,13)
}
function leader(p,l,x,y,c){
 p.pole(x,.077,.128,y-.117,.052,c,M.METAL,.056,8,false)
 if(!l)return
 p.box(x,y-.038,.052,.215,.194,.169,tint(c,1.087),M.METAL,61)
 for(let h of [.71,2.864,y-.946]){
  p.pole(x,.077,h,.049,.063,steel,M.METAL,.063,8,false)
  p.box(x,h+.023,.033,.198,.037,.084,steel,M.METAL,61)
 }
}
function grille(p,l,x,y,w,h,c){
 p.front(x,y,.015,w+.088,h+.089,c,M.METAL)
 p.front(x,y,.023,w,h,0x403b34,M.FLUTED_METAL)
 if(l===2){
  for(let j=0;j<6;j++)p.box(x,y+h*(j/6-.428),.047,w,.027,.063,tint(c,1.036),M.METAL,61)
  p.box(x,y+h/2+.038,.063,w+.125,.037,.158,c,M.METAL,61)
 }
}
function drain(f,l,x,z,h){
 if(!l)return
 f.flat(x,h,z,.249,.456,steel,M.IRON)
 f.flat(x,h+.003,z,.198,.397,0x403c34,M.METAL)
 if(l===2)for(let j=-4;j<=4;j++)f.flat(x,h+.005,z+j*.044,.204,.019,0x696059,M.IRON)
}
export function passages(id,f,l){
 if(id===59425){
  const q=f.sub(summitEast,0,-pi/2)
  for(let x of [18.791,29.136,40.239])sconce(q,l,x,2.864)
  for(let x of [14.649,36.533,45.132])leader(q,l,x,6.119,0x8b553e)
  grille(q,l,33.742,3.325,1.072,.453,0xc09078)
  if(l)q.front(29.681,.317,.009,31.442,.399,0x9d704d,M.STUCCO)
 }
 if(id===59421){
  const q=f.sub(balletWest,0,pi/2)
  for(let x of [-47.914,-25.678])leader(q,l,x,6.565,0xbdb29f)
  if(l){
   for(let x of [-43.592,-34.412,-24.761,-17.543]){
    q.front(x,3.659,.013,.031,7.239,0xc0b497,M.STONE)
    q.front(x+.023,3.653,.014,.016,7.236,0xeee4d3,M.STONE)
   }
   for(let z of [-37.785,-24.499])drain(f,l,15.243,z,.149)
  }
 }
 if(id===59423){
  const q=f.sub(rowEast,0,-pi/2)
  for(let x of [16.794,28.383,37.194])sconce(q,l,x,2.914,0x615d53)
  for(let x of [15.564,37.999])leader(q,l,x,6.244,0x989283)
  for(let x of [22.128,23.188])grille(q,l,x,3.782,.868,.554,0xa2947e)
  if(l){
   q.front(26.054,.293,.01,24.875,.376,0xb69e84,M.STUCCO)
   q.box(26.314,4.533,.037,21.806,.041,.064,steel,M.METAL,61)
   q.box(36.991,3.774,.045,.033,1.532,.054,steel,M.METAL,29)
  }
 }
 if(id===59422){
  const p=f.sub(cafeWest,0,pi/2)
  for(let x of [-48.417,-29.438,-16.737])leader(p,l,x,6.895,0xb2aa9a)
  grille(p,l,-45.262,3.874,1.783,.498,0xb9aa93)
  if(l){
   for(let x of [-44.655,-35.846,-27.519,-18.287])p.front(x,3.232,.007,.024,6.243,0xc3b08d,M.STUCCO)
   for(let z of [-35.613,-19.827])drain(f,l,75.434,z,.149)
  }
 }
 if(id===59732){
  const p=f.sub(italianWest,0,pi/2)
  for(let x of [16.471,22.015,29.865,34.156,39.341,43.61])sconce(p,l,x,2.941)
  if(!l)return
  for(let z of [20.7,31.898,39.922])drain(f,l,61.393,z,.157)
  for(let x of [59.59,61.679])f.flat(x,.153,28.299,.153,29.164,0x877665,M.CUT_STONE)
 }
}
