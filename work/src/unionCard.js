// The small printed cards at 271. This is a 33 by 33 Core Image QR
// symbol (M) containing three lines of plain text, with no URL.
// Local Union 271
// Duck Fat 271 Burger
// Berry French Toast
import {pic,textFit} from './atlas.js'

const code=[
 0x1fde6e97f,0x10540f541,0x175032b5d,0x174b0895d,0x17576a85d,0x104481b41,
 0x1fd55557f,0x0007c7700,0x13f67a497,0x078637b38,0x0a6c78743,0x06bc5e777,
 0x0d52fd249,0x0e0b1422e,0x07d117d5c,0x192e2223d,0x0dce93bc2,0x1ea07357d,
 0x1ac8e27f1,0x11b0bd68e,0x16c4e2322,0x170396cb5,0x144c7933b,0x163b5d79d,
 0x1fdaa7bfd,0x0019e4914,0x1fde37f5c,0x1053b071f,0x175d2c3fb,0x17518948b,
 0x174a5f8bb,0x1040f708f,0x1fd50f104
]
export function menuCard(){
 return pic('271 menu card',246,343,(c,w,h)=>{
  c.fillStyle='#fdfaf1';c.fillRect(0,0,w,h)
  textFit(c,'LOCAL UNION',123,29,177,22,'Serif',780,'#292a32',1)
  textFit(c,'2 7 1',123,52,63,14,'Serif',635,'#775134',1)
  c.fillStyle='#1c2330'
  for(let j=0;j<33;j++)for(let i=0;i<33;i++)
   if(Math.floor(code[j]/2**(32-i))%2)c.fillRect(24+i*6,84+j*6,6,6)
  textFit(c,'L U N C H',123,315,103,16,'Narrow',755,'#3c4752')
 })
}
