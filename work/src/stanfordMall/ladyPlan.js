// The two ranks in L have different lease lines and two covered walks.
// Azmoor Place is on the west, Electioneer Court on the east.
import {pi} from '../palette.js'
import {site,local,point,range} from './axis.js'
import {suite} from './lease.js'
const angle=-.01037
export const lady=(b,y=.162)=>site(b,y).sub(-175.519,78.943,angle)
export const lp=(x,z)=>local(...point(lady(null),x,z))
export const W=67.393,D=35.063,H=8.026,H0=6.033
export const north=[0,15.281,19.55,29.01,38.16,44.857,51.726,57.861,W]
export const south=[0,8.729,19.879,33.603,42.936,47.815,48.583,53.287,W]
export const deep=32.393,face=2.629,entry=1.942
function n(i,name,no,z,d,e,a=1.886,r=2.331){
 return suite(name,no,lady,north[i+1],z,pi,north[i+1]-north[i],d,e,a,r)
}
function s(i,name,no,d,e,a=1.893,r=2.174){
 return suite(name,no,lady,south[i],deep,0,south[i+1]-south[i],d,e,a,r)
}
export const barry=n(0,'Barry’s','228B',face,20.231,7.343,2.212,2.789)
export const wetzels=n(1,'Wetzel’s Pretzels','228A',face,11.776,2.173,1.586)
export const untuck=n(2,'UNTUCKit','228C',face,13.842,4.659,2.056)
export const sun=n(3,'Sunglass Hut','210',entry,14.736,4.442,2.124)
export const pandora=n(4,'Pandora','206B',face,13.792,3.341)
export const laderach=n(5,'Läderach','206A',face,13.818,3.512)
export const janie=n(6,'Janie and Jack','204',entry,14.621,3.033)
export const joe=n(7,'Joe & The Juice','200A',entry,14.685,4.818,2.024,2.526)
export const pressed=s(0,'Pressed','230',9.301,4.164)
export const hair=s(2,'Hair International','232A',12.051,6.335,2.063)
export const yoga=s(3,'YogaSix','240A',14.116,4.486)
export const wrapps=s(4,'World Wrapps','240C',13.842,2.444,1.642)
export const mcd=suite('McDonald’s','244A',lady,south[6],deep,0,W-south[6],7.36,10.739,2.072,1.793)
export const poke=suite('Go Fish Poke Bar','244C',lady,W,24.961,-pi*.5,7.967,W-south[7],4.129,1.927,2.162)
export const northR=[barry,wetzels,untuck,sun,pandora,laderach,janie,joe]
export const southR=[pressed,hair,yoga,wrapps,mcd,poke]
