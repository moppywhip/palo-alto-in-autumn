// Four city records at 650 Addison. The Webster buildings used to be
// classified as houses. Keep the addresses linked to the district site
// and give the open galleries their own walls and walking surfaces.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {clearUnderstory} from './sitePlants.js'
import {bush,tuft} from './garden.js'
import {fenceRun} from './sport.js'
import {addisonLibrary,libraryWalls,addisonHall,hallWalls,hallSteps,landing} from './addisonHall.js'
import {ranges,rangesWalls,eastWing,eastWalls} from './addisonWings.js'
import {gardenWalks,gardenWalls,terraceGrade,patio} from './addisonCourt.js'
import {arrivalDraw,arrivalWalls,arrivals,arrivalGrade} from './addisonArrival.js'
import {fieldGrade,tarmac,playWalls} from './addisonPlay.js'
import {bridgeYard,bridgeWalls,accessibleYard} from './addisonBridge.js'
import {hillGrade,yardDraw,yardWalls} from './addisonYard.js'

const roof={56094:7.28,67072:12.27,67073:12.74,59073:6.33}
const bound=[691.41,712.148,843.176,834.918]
const metal=0x909392
// Relocate the low crown fits which predate the present turf, and
// two in the old hard courts, to stems on the new margins. Preserve
// the measured trees along the sidewalk and the oaks behind the annex.
const fit=[
 [693.75,802.75,698.846,801.311,2],[694.25,766.25,698.648,762.838,2],
 [695,777,697.426,769.365,2],[694,751.5,695.444,751.005],
 [705,742.5,704.373,741.266,3],[715,741,713.972,739.971,3],
 [710.5,830.5,710.434,831.707,7],[742.5,725.48,740.114,715.177],
 [704.3,731.6,703.716,736.918],[801,797,779.014,742.188],
 [784.5,779.5,771.018,739.574],[767.5,778.5,728.163,750.612],
 [777.75,778.25,747.992,749.273],[800.5,791.5,785.451,746.582],
 [835.25,774.75,839.975,777.324],[835.25,762.75,839.552,761.411],
 [814.25,796.75,823.167,799.184],[831.25,803.25,834.768,829.295],
 [838.5,801,839.712,800.542],[837.75,807.25,839.168,810.225],
 [836.3,790.4,839.71,789.972],[805,727.7,806.622,727.716,4],
 [833,730,833.427,730.34,4],[811,735,814.286,730.884,4]
]
function prepare(d,p){
 const id=p[0]
 p[1]=3;p[2]=roof[id];p[3]=0
 p[9]=p[10]=p[11]=null
 if(id!==56094)return
 clearUnderstory(d,(x,z)=>x>691.38&&x<842.979&&z>712.21&&z<834.872)
 for(const t of d.t){
  const [x,z]=t
  if(x<691||x>841||z<714||z>835)continue
  const match=fit.find(([a,b])=>a===x&&b===z)
  if(!match)continue
  t[0]=match[2];t[1]=match[3]
  if(match[4]!=null){
   t[2]=match[4]
   if(t[8])t[8][0]=match[4]
   if(match[4]===7){
    t[4]=3.61;t[5]=.681
    t[8]=[7,0,0,0,0,0,0];t[9]='Phoenix canariensis'
   }
  }
 }
}

const fences=[
 [692.699,715.611,692.699,750.397,1.648],
 [692.699,715.611,723.777,715.611,1.531],
 [723.777,715.611,723.777,718.051,1.531],
 [719.171,736.117,727.792,736.117,1.506],
 [704.117,717.016,704.117,731.468,1.451],
 [692.699,750.397,703.84,750.397,1.722],
 [706.159,750.397,707.797,750.397,1.722],
 [707.797,750.397,710.67,755.188,1.722],
 [710.67,755.188,710.67,757.63,1.779],
 [749.512,715.086,788.387,715.086,1.176],
 [788.387,715.086,791.288,726.937,1.638],
 [799.08,727.171,812.611,727.171,1.704],
 [812.611,727.171,812.611,739.726,1.71],
 [836.866,733.832,836.866,739.826,1.72],
 [836.866,733.832,822.883,733.832,1.72],
 [840.838,748.482,840.838,792.651,2.744],
 [840.838,795.11,840.838,828.416,1.787],
 [840.838,828.416,837.128,832.273,1.787],
 [837.128,832.273,755.93,832.273,1.787],
 [752.995,832.273,694.82,832.273,1.787],
 [694.82,832.273,694.82,814.58,1.787],
 [694.82,814.58,707.229,814.58,1.787],
 [707.229,814.58,707.229,801.213,1.787],
 [707.229,801.213,710.576,800.322,1.787]
]
const courts=[
 // Corners share the plan used by the walking queries. Entries must
 // always sit above the tarmac and below the classroom landing.
 [728.659,719.131,805.984,766.009],[740.392,712.185,748.929,719.132],
 [807.533,732.061,840.528,753.629],[805.984,746.96,807.533,754.201],
 [738.158,759.593,748.823,776.559],[710.699,753.761,732.719,757.848],
 [710.699,803.183,737.523,812.047],[710.699,800.001,735.414,803.183],
 [719.438,719.568,728.659,736.671],[752.982,825.907,755.963,834.916],
 [835.107,792.395,843.095,795.418]
]
const campusGround=0xbfb5a2
function grounds(b,_,l){
 const f=new Frame(b),R=rng(6617)
 for(const [x,z,X,Z] of courts)
  f.flat((x+X)/2,patio,(z+Z)/2,X-x,Z-z,campusGround,M.AGGREGATE)
 f.flat(708.846,landing,778.117,3.154,44.423,0xc6bdad,M.CONCRETE)
 for(const [x,z,X,Z,H]of fences)fenceRun(f,null,x,z,X,Z,H,l,false,metal,.161)
 for(const [x,z,w,d,court]of [
  [767.978,717.376,34.64,4.109],[732.907,715.736,13.337,2.593],
  [779.212,742.872,14.101,10.336,true],[746.923,744.639,3.434,14.011],
  [808.03,738.787,5.665,9.738],[837.922,804.234,3.922,18.214]]){
  const yr=court?.174:.169
  if(!court)f.flat(x,yr,z,w,d,0x765941,M.SOIL)
  const n=court?18:Math.floor((w+d)*1.45)
  for(let j=0;j<n;j++){
   const X=x+(court?(j%2?1:-1)*R.b(w*.317,w*.44):w*R.b(-.445,.445))
   const Z=z+(court?(j%3?1:-1)*R.b(d*.242,d*.459):d*R.b(-.441,.441))
   if(j%4)bush(f,X,yr,Z,R.b(.485,.907),R.b(.494,.898),
                 R.pick([0x475529,0x7c8a2b,0x62622e,0x67833e]),R,l,j%13?0:0xbd5e47)
   else tuft(f,X,yr,Z,.777,.721,0x917631,R)
  }
 }
 if(l){
  for(let i=0;i<9;i++){
   const z=717.047+i*1.76
   f.flat(745.587,patio+.004,z,5.668,.019,0x756254,M.MATTE)
  }
  if(l===2)for(const z of [715.72,729.088,737.437,769.221,781.247]){
   const x=z>760?709.307:745.807,y=z>760?landing:patio
   f.flat(x,y+.005,z,.444,.612,0x584f3f,M.IRON)
   for(let i=-4;i<=4;i++)f.flat(x,y+.009,z+.064*i,.423,.031,0x878070,M.METAL)
  }
 }
}
function grade(x,z){
 const split=accessibleYard(x,z)??terraceGrade(x,z)??hallSteps.grade(x,z)??hillGrade(x,z)
 if(split!=null)return split
 if(x>=707.269&&x<710.7&&z>=755.906&&z<=800.328||
    x>=710.356&&x<=712.47&&z>=778.524&&z<800.332)return landing
 for(const [a,b,c,d]of courts)if(x>=a&&x<=c&&z>=b&&z<=d)return patio
 if(x<710.701&&z>=753.28&&z<812.649){
  const h=arrivalGrade(x,z)
  if(h!=null)return h
 }
 if(x>698.821&&x<715.991&&z>=815.156&&z<829.207)return .163
 if(x<729&&z<753.482){
  if(z>738.054)return .145
  if(x<703.76&&x>694.803&&z>716.801&&z<736.151)return .143
  if(z>=734.168&&x>704.874&&z<=737.677)return .142
 }
 return fieldGrade(x,z)
}
function walls(g){
 rangesWalls(g)
 gardenWalls(g)
 arrivalWalls(g)
 yardWalls(g)
 playWalls(g)
 bridgeWalls(g)
 const f=new Frame(null)
 for(const [x,z,X,Z,H] of fences)fenceRun(f,g,x,z,X,Z,H,0)
}
function extra(w,add){
 w.lotCars.push(...arrivals)
 add(725.734,763.13,arrivalDraw,null,62.633)
 add(769.04,775.935,grounds,null,101.287)
 add(771.851,746.673,gardenWalks,null,50.599)
 add(724.61,771.875,yardDraw,null,68.151)
 add(770.423,792.11,tarmac,null,78.351)
 add(823.765,804.966,bridgeYard,null,34.003)
}
export const addison=[
 {id:56094,prepare,draw:ranges,walls,extra,grade,extent:bound},
 {id:67072,prepare,draw:addisonLibrary,walls:libraryWalls},
 {id:67073,prepare,draw:addisonHall,walls:hallWalls},
 {id:59073,prepare,draw:eastWing,walls:eastWalls}
]
