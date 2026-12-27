// A link out to the user's browser. Never request a tile, a panorama or a
// user's location inside the game. Coordinates are those of the game camera.
// Inverse of the EPSG:2227 transform in geo/base.py expanded about University
// and Emerson. Coefficients fitted over the city rectangle, not geographic
// coordinates obtained from the panorama service.
export function cameraCoordinates(x,z){
 const lng=-122.162802228284+7.00600267491092e-6*x+8.86762007726868e-6*z
    +6.63829460314383e-13*x*x-6.63829367274346e-13*z*z+3.15589765066447e-13*x*z
 const lat=37.4446947827611+7.0702721978724e-6*x-5.58597973081056e-6*z
    -2.11018388585439e-13*x*x-3.36118867078627e-13*z*z-5.26286890108846e-13*x*z
 const bearing=38.3110541150409+4.28928631469255e-6*x+5.42904393978469e-6*z
 return {lat,lng,bearing}
}
export function panorama(x,z,yaw,pitch,vfov,aspect){
 if(![x,z,yaw,pitch,vfov,aspect].every(Number.isFinite)||aspect<=0||vfov<=0||vfov>=180)return ''
 const {lat,lng,bearing}=cameraCoordinates(x,z)
 const deg=180/Math.PI
 const angle=((yaw*deg+bearing)%360+360)%360
 const up=Math.min(90,Math.max(-90,pitch*deg))
 const fov=Math.max(10,Math.min(100,2*deg*Math.atan(Math.tan(vfov/(2*deg))*aspect)))
 return 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+lat.toFixed(7)+'%2C'+lng.toFixed(7)
   +'&heading='+angle.toFixed(2)+'&pitch='+up.toFixed(2)+'&fov='+fov.toFixed(2)
}
