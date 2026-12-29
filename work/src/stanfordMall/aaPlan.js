import {pi} from '../palette.js'
import {site,range,local,point} from './axis.js'
import {suite} from './lease.js'

export const A=-.009132
export const aa=(b,y=.162)=>site(b,y).sub(-98.212,8.938,A)
export const line=(x,z)=>local(...point(aa(null),x,z))
export const ridge=7.815,back=59.141,fore=.481,rise=59.539
export const wCrew=15.984,wVar=27.313,wSkim=36.591,corner=45.911
export const edge=46.656,shoulder=9.179,wing=2.663,fold=42.517
export const wBay=15.05,wDenim=27.019,wLeaf=35.998
export const extent=[[0,0],[wCrew,0],[wCrew,fore],[corner,fore],[corner,shoulder],[edge,shoulder],[edge,back],[wDenim,back],[wDenim,rise],[wing,rise],[wing,fold],[0,fold]]
export const aritzia=suite('Aritzia',1001,aa,wCrew,0,pi,wCrew,22.436,6.326,1.927,2.675)
export const varley=suite('Varley',1030,aa,wSkim,fore,pi,wSkim-wVar,22.331,4.676,2.114)
export const skims=suite('SKIMS',1040,aa,corner,fore,pi,corner-wSkim,21.714,4.545,2.339)
export const tommy=suite('Tommy Bahama',1090,aa,wing,rise,0,wBay-wing,19.319,5.675,2.122,1.984)
export const levis=suite("Levi’s",1060,aa,wDenim,rise,0,wLeaf-wDenim,24.147,4.469,3.791,2.079)
export const greens=suite('Tender Greens',1050,aa,wLeaf,back,0,edge-wLeaf,21.759,5.468,1.914,1.813)
export const aaRooms=[aritzia,varley,skims,tommy,levis,greens].map(u=>u.r)
