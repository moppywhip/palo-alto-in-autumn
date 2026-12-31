// Bryant between Lowell and Coleridge. Each curb has a small
// change of bearing. Keep the public walk parallel to the curb
// and let the front paths overlap its inner edge by a few cm.
import {M} from './palette.js'
import {E,W} from './bryantNeighborsRoof.js'
import {strip,slab,loam,stone} from './bryantNeighborsYard.js'

export function curb(east,z){
 if(east)return z<1643.952?175.991+.43*(z-1553.811)/90.141:176.421+.027*(z-1643.952)/31.832
 return z<1621.158?165.053+.068*(z-1553.792)/67.366:165.121+.189*(z-1621.158)/54.225
}
export const walk=(east,z)=>curb(east,z)+(east?2.696:-2.696)
export function drive(east,x,z,w,c=stone,m=M.AGGREGATE){
 const X=walk(east,z)+(east?-.047:.047)
 return {...strip(east?X:x,z-w/2,east?x:X,z+w/2,c,m),crossing:[curb(east,z),z,east?W:E,w]}
}
export function verge(east,z,Z,c=loam,m=M.SOIL,y=.121){
 const s=east?1:-1,x=curb(east,z),X=curb(east,Z)
 return slab([x+s*.088,z,X+s*.088,Z,X+s*1.209,Z,x+s*1.209,z],c,m,y)
}
