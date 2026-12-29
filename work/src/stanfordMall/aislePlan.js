// F, drawn along Garden Walk. The angle and corner returns follow the
// lidar. The bay divisions follow the F170–199A lease lines on G008.
import {pi} from '../palette.js'
import {site,local,point} from './axis.js'
import {suite} from './lease.js'
export const A=-.010411
export const aisle=(b,y=.162)=>site(b,y).sub(-176.572,10.128,A)
export const fp=(x,z)=>local(...point(aisle(null),x,z))
export const W=69.161,D=61.356,F=42.686,E=61.591,G=23.369,V=30.676,N=36.323
export const H=7.926,T=6.361
export const bays=[0,8.119,G,34.051,40.144,46.223,51.911,W]
export const bistroBack=9.178,lip=-1.651,nose=1.424
export const shell=[[0,0],[W,0],[W,F],[E,F],[E,D],[V,D],[V,F],[G,F],[G,D],[0,D]]
export const projection=[[lip,nose],[0,0],[0,bistroBack],[lip,bistroBack]]
function upper(i,name,no,d,e,width=2.175,reach=2.412){
 return suite(name,no,aisle,bays[i+1],0,pi,bays[i+1]-bays[i],d,e,width,reach)
}
export const banana=upper(1,'Banana Republic','172A',27.833,7.513,2.348,2.848)
export const madewell=upper(2,'Madewell','180A',24.571,5.148,2.256,2.563)
export const tory=upper(3,'Tory Burch',181,24.923,3.177,1.832)
export const weekend=upper(4,'Weekend Max Mara',183,21.641,3.036,1.996)
export const coach=upper(5,'Coach',185,20.528,2.901,1.843)
export const lulu=upper(6,'lululemon','186A',32.924,8.788,2.673,2.778)
export const fNorth=[banana,madewell,tory,weekend,coach,lulu]
export const lukfook=suite('Lukfook Jewellery','192A',aisle,W,F,-pi/2,7.979,20.836,4.018,2.032,1.991)
export const freePeople=suite('Free People',196,aisle,N,D,0,E-N,18.469,11.684,2.714,2.197)
export const gap=suite('Gap',165,aisle,0,D,0,G,24.323,11.376,3.047,2.286)
export const patisDepth=bays[1]-lip,patisWidth=bistroBack-nose
export const bakery=suite('La Baguette',170,aisle,lip,nose,pi/2,patisWidth,patisDepth,3.414,1.956,1.316,-1.441,
 [[0,0],[-nose,lip],[-nose,-patisDepth],[patisWidth,-patisDepth],[patisWidth,0]])
export const cake=suite('Anton','199A',aisle,25.768,D,0,V-25.768,5.931,1.498,1.546,1.977)
export const fAll=[bakery,...fNorth,lukfook,freePeople,cake,gap]
