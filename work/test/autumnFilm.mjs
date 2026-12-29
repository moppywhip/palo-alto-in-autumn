// The 21 in-game shots in the Preview 51 trailer, including the two
// overlapping seconds between sunset and the theatre lights coming on.
// In a build of the game, run
//   sh mac/compile test/film.mm -o build/film
//   node test/autumnFilm.mjs --print > build/takes.json
//   build/film 3840 1920 60 build/takes.json $(node test/autumnFilm.mjs --samples) > build/takes.bgra
// This last command writes about 110 GB of uncompressed video. Pipe
// stdout to an encoder for normal use. Screen titles, credits, the
// original score, ambience and the dissolve are part of the edit.
import assert from 'node:assert/strict'

const shots=[
 // University canopy
 [2.5,1,47,[17.21,-5.179,0.596,1.051,2.1,38],[17.22,-5.2,0.394,0.953,2.818,40]],
 // Brick plaza
 [2.5,1,31.8,[26.81,11.21,-2.99,-0.099,0.317,40],[24.91,11.184,-2.93,-0.067,0.515,44]],
 // University Avenue
 [5,1,78,[15.429,-1.63,-0.031,0.053,5.54,53],[21.227,-2.57,-0.097,0.086,4.04,50],[27.823,-3.38,-0.173,0.106,3.28,48]],
 // Approach on foot. Leave room between the conversation and the green lamp.
 [5,1,77.54,{"position":[37.19,-9.474,-0.003,0.197],"flags":16,"fov":59},[5,0,1,0.046,0.088]],
 // Outside Steam
 [2.5,1,34.13,[28.331,-10.907,0.224,-0.128,1.529,54],[25.835,-11.024,0.311,-0.104,1.214,52],[23.49,-10.99,0.36,-0.071,1.052,49]],
 // Emerson Street
 [2.5,1,68,[-10,-4,0.212,0.229,1.749,50],[-7.458,-5,0.139,0.231,1.713,47]],
 // Mr. Sun Tea
 [2.5,1,69,[408.61,13.073,1.674,0.015,1.92,52],[408.476,14.092,1.559,-0.012,1.786,52],[408.174,14.722,1.456,-0.061,1.714,51]],
 // Taiyaki
 [1.2333333,1,51,[413.19,19.61,-0.718,-0.163,1.502,27],[413.06,19.504,-0.509,-0.156,1.499,26]],
 // Soft serve
 [1.2666667,1,52.23,[413.102,19.53,0.733,-0.157,1.461,26],[412.975,19.749,0.552,-0.165,1.45,24]],
 // Aquarius
 [2.5,0,1.82,[-33.62,-83.507,3.13,0.081,1.82,64],[-35.252,-83.71,3.127,0.102,1.821,55],[-36.552,-83.862,3.115,0.133,1.936,44]],
 // Path beside the tracks
 [2.5,1,24.65,{"position":[-230.652,78.78,1.552,0.071],"flags":17,"fov":60},[2.5,0,1,-0.086,0.029]],
 // San Francisquito Creek
 [2.5,1,58,{"go":14,"flags":16,"fov":59},[2.5,0,1,0.098,0.084]],
 // Willow Place
 [2.5,1,33.55,[325.011,-727.64,0.082,-0.131,1.457,46],[323.44,-727.57,0.079,-0.073,1.421,47],[321.734,-727.12,0.075,-0.024,1.365,53]],
 // Lincoln walk
 [2.5,0,26,[21.699,836.711,-1.467,0.154,1.809,55],[22.833,835.795,-1.574,0.156,1.78,51]],
 // Lincoln porch
 [2.5,1,62,[149.948,833.041,-1.478,0.089,1.779,59],[151.555,832.504,-1.76,0.116,1.774,56],[154.347,831.964,-1.989,0.132,1.766,53]],
 // Webster Street
 [2.5,1,32,{"position":[685.023,179.633,1.543,0.081],"flags":17,"fov":57},[2.5,0,1,0.035,-0.067]],
 // The Village
 [2.5,1,36,[-479.029,699.401,-0.691,0.234,1.911,49],[-476.921,698.684,-0.73,0.237,2.37,46]],
 // Hansen Stadium
 [2.5,1,87,{"position":[-329.797,1229.956,-0.146,0.232],"flags":20,"fov":59},[2.5,0,1,0.121,-0.139]],
 // Paly
 [2.5,2,81,[-482.661,949.623,0.12,0.237,4.116,51],[-475.772,952.044,-0.01,0.266,3.871,49]],
 // Sunset
 [3.5,2,71,[29.71,-4.328,0.095,0.135,2.807,49],[30.900000000000002,-4.58175,0.073475,0.14179,2.79825,48.2825],[32.09,-4.835500000000001,0.05195,0.14858000000000002,2.7895,47.565]],
 // Dusk
 [8.5,3,72.5,[30.73,-4.5455000000000005,0.07655,0.14082,2.7995,48.385],[33.620000000000005,-5.1617500000000005,0.024275000000000005,0.15731,2.77825,46.6425],[36.510000000000005,-5.7780000000000005,-0.027999999999999997,0.1738,2.757,44.9]]
]
// Integrate a complete cycle of the renderer's 16 subpixel offsets on
// every video frame. Partial cycles alternate the coverage of fine twigs
// and wires, particularly when they are silhouetted against the sky.
const samples=shots.map(()=>16)
const fps=60
assert(samples.every(n=>Number.isInteger(n)&&n>=1&&n<=16))
const lengths=shots.map(([length,,,stage,...commands])=>{
 const frames=Math.round(length*fps)
 if(!Array.isArray(stage))assert.equal(commands.reduce((s,p)=>s+Math.round(p[0]*fps),0),frames)
 return frames
})
assert.equal(lengths.reduce((a,b)=>a+b)-2*fps,60*fps)
// Verify that both captures pass through the same point at each
// instant of the transition. Each camera has a constant velocity.
function dolly(shot,time){
 const [length,,,a,,b]=shot
 return a.map((x,i)=>x+(b[i]-x)*time/length)
}
for(let frame=0;frame<=2*fps;frame++){
 const a=dolly(shots.at(-2),1.5+frame/fps),b=dolly(shots.at(-1),frame/fps)
 assert(a.every((v,i)=>Math.abs(v-b[i])<1e-10),'Dissolve cameras disagree at frame '+frame)
}
if(process.argv.includes('--samples'))console.log(samples.join(','))
if(process.argv.includes('--print'))process.stdout.write(JSON.stringify(shots)+'\n')
