import assert from 'node:assert/strict'
import {cameraCoordinates,panorama} from '../src/panorama.js'
const samples=[[0,0,-122.162802228288,37.44469478277019],[-491.5,954.31,-122.15778381232887,37.43588887740979],
 [0,56,-122.16230564364527,37.44438196685072],[342.27,681.302,-122.15436291321669,37.44330868220422]]
for(const [x,z,lng,lat] of samples){
 const c=cameraCoordinates(x,z)
 assert(Math.abs(c.lat-lat)<1e-8&&Math.abs(c.lng-lng)<1e-8)
 for(const a of [-13,-Math.PI*.5,0,Math.PI,Math.PI*2,102]){
  const url=new URL(panorama(x,z,a,.15,60,1.5)),p=url.searchParams
  assert.equal(url.origin,'https://www.google.com')
  assert.equal(p.get('map_action'),'pano')
  assert.equal(p.get('viewpoint'),lat.toFixed(7)+','+lng.toFixed(7))
  assert(Math.abs(+p.get('heading')-((a*180/Math.PI+c.bearing)%360+360)%360)<.006)
  assert.equal(p.get('pitch'),'8.59')
  assert.equal(p.get('fov'),'81.79')
 }
}
assert.equal(panorama(0,0,0,0,0,0),'')
console.log('Verified coordinates at four locations, field of view and 24 camera orientations. No HTTP requests.')
