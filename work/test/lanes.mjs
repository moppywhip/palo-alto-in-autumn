import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {lanes} from '../src/lanes.js'
import {Batch} from '../src/mesh.js'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'

// Trace a pedestrian through the car-free block, both sides of Bryant,
// the opposite Hamilton sidewalks and the Ramona row as far as Forest.
// Axis-aligned rectangles let us clip the actual mesh as well as checking
// motion. A planter that lacks collision data must still fail this test.
const data=JSON.parse(readFileSync('geo/world.json')),g=new World(data,null).nav
// The two former courtyard trees now flank the canopy. The conifer
// belongs in the bed beyond the garage entrance on Tasso.
// Two others shade the labyrinth and flank the Waverley narthex at All Saints.
// The last stands north of the Webster garage driveway.
for(let [x,z]of [[546.021,-89.374],[571.175,-89.317],[586.314,-111.75],[385.641,101.372],[364.384,86.847],[635.75,50.319]]){
 assert(data.t.some(t=>t[0]===x&&t[1]===z),'Missing courtyard tree '+[x,z])
 assert(g.occupied(x,z,.08),'Unregistered courtyard tree '+[x,z])
}
const routes=[
 // Arbora. Climb both entrance stairs, return to Hamilton on the ramp and enter the private garage apron.
 [610.821,134.47,674.811,134.47],
 [674.811,88.234,674.811,135.493],
 [634.463,127.964,634.463,135.236,1.154],
 [637.833,128.076,637.833,134.881,1.132],
 [663.682,120.917,675.172,120.917,1.135],
 [661.692,123.133,674.926,123.133,1.151],
 [669.775,123.411,669.775,134.331,1.144],
 [661.614,98.316,675.013,98.316],
 [662.267,120.117,662.267,124.032,1.15],
 [632.491,128.943,639.504,128.943,1.148],
 [627.603,101.704,627.603,134.41],
 // 555 Hamilton. Under the garage soffit and up to the glazed entrance below the white tower.
 [610.821,134.47,628.848,134.47],
 [616.248,123.197,616.248,135.344],
 [623.461,129.77,623.461,135.969],
 // 525's porch, drive and back lane, and the office vestibule and covered apron at 537 Hamilton.
 [566.1,134.47,611.34,134.47],
 [571.181,132.288,571.181,135.517],
 [568.103,108.122,568.103,133.911],
 [569.09,110.645,576.339,110.645],
 [582.401,109.804,582.401,133.822],
 [583.135,101.32,583.135,132.547],
 [588.277,122.11,588.277,134.923],
 [603.54,129.281,603.54,134.933],
 [610.94,100.628,610.94,135.547],
 // Both sides of Webster House, through the covered entry and along the 630 Lytton carport.
 [690.805,-135,690.805,-85],
 [690.808,-133.56,744.896,-133.56],
 [690.807,-112.106,700.128,-112.106],
 [698.311,-116.202,698.311,-96.86],
 [691.61,-91.743,735.609,-91.743],
 [735.441,-133.383,735.441,-91.814],
 [735.418,-121.753,742.063,-121.753],
 [735.418,-102.91,742.148,-102.91],
 // The Grelli. Walk to 444, around the south rail and through to the open carport.
 [665.226,-57.389,676.101,-57.389],
 [674.812,-66.072,674.812,-43.482],
 [669.981,-51.274,674.911,-51.274],
 [651.047,-56.445,651.047,-46.065],
 [658.564,-50.219,674.131,-50.219],
 [658.177,-49.438,658.177,-46.238],
 // Walk Tasso past 435. Go under the tall entry arch, into the side recess and up to the service grille.
 [604.028,-79.934,604.028,-39.331],
 [604.111,-46.677,610.317,-46.677],
 [603.931,-49.824,608.553,-49.824],
 [604.123,-70.821,607.902,-70.821],
 [636.495,-79.134,636.495,-43.035],
 // 505 Hamilton's double-height entry and front sidewalks.
 [520.235,105.811,520.235,135.344],
 [520.235,135.344,571.714,135.344],
 [540.397,131.879,540.397,138.931],
 [539.696,132.166,539.696,137.788],
 [541.012,132.016,541.012,137.788],
 [554.119,134.521,565.291,134.521],
 // 541 Cowper. Under the blue canopy and down the garage passage.
 [520.306,92.076,522.188,92.076],
 [520.713,81.38,520.713,105.91],
 [554.502,82.44,554.502,101.423],
 // Follow Cowper under 531's covered arcade, enter at each end, and continue to the garage.
 [519.871,59.632,560.691,59.632],
 [520.316,51.716,520.316,106.535],
 [524.751,55.317,524.751,60.389],
 [529.308,53.156,529.308,60.254],
 [544.421,54.953,544.421,60.364],
 [549.361,55.031,549.361,60.308],
 [554.211,57.914,554.211,65.813],
 // The 530 Webster courtyard, entrance walks, two side drives and garage alley.
 [663.651,72.519,676.011,72.519],
 [651.796,72.519,657.75,72.519],
 [655.991,69.819,663.627,69.819],
 [655.711,75.238,663.567,75.238],
 [659.227,68.94,659.227,70.691],
 [659.249,74.384,659.249,75.989],
 [636.817,58.809,636.817,85.877],
 [636.988,58.71,670.896,58.71],
 [636.989,86.96,673.786,86.96],
 [674.711,63.677,674.711,85.423],
 // Walk the Webster and Cowper approaches, the three main aisles and around the south side of the solar deck.
 [518.489,53.021,551.274,53.021],
 [551.274,53.021,551.274,54.791],
 [551.274,54.791,557.842,54.791],
 [557.842,54.791,557.842,58.712],
 [557.842,58.712,636.744,58.712],
 [557.842,56.842,636.744,56.842],
 [559.166,60.63,627.228,60.63],
 [569.874,55.944,569.874,88.064],
 [611.617,55.949,611.617,88.186],
 [566.937,85.387,614.386,85.387],
 [611.617,55.798,611.617,56.931],
 [558.194,63.163,558.194,81.624],
 [558.812,82.042,558.812,95.973],
 [558.823,96.721,623.397,96.721],
 [623.387,59.486,623.387,96.761],
 // All Saints. Walk through to the labyrinth, then along both church sidewalks and the east passage.
 [350.013,88.968,383.231,88.968],
 [392.035,134.919,410.288,134.919],
 [371.197,86.431,371.197,94.235],
 [351.934,74.988,351.934,123.458],
 [382.376,88.791,382.376,100.265],
 [377.868,95.148,386.825,95.148],
 [385.171,129.878,385.171,133.75],
 [411.462,87.636,411.462,130.159],
 [388.842,134.31,388.842,136.055],
 // Varsity rear entrance, side access to the El Prado passage, and the end of the forecourt.
 [435.791,69.012,435.791,71.551],
 [402.75,69.113,438.812,69.113],
 [400.193,64.821,400.193,71.814],
 [440.579,45.617,440.579,72.107],
 [435.013,27.351,435.013,35.56],
 // El Prado. Stair hall, canopied entry, former dining arcade, garage and Cowper lot return.
 [499.59,54.46,506.34,54.46],
 [502.852,37.351,502.852,71.627],
 [500.931,43.691,513.12,43.691],
 [496.247,38.529,505.878,38.529],
 [498.969,71.147,505.723,71.147],
 // 400 Hamilton. Corner and lobby approaches, then both axes through the open rear terrace.
 [352.36,150.28,352.36,204.89],
 [352.369,151.179,454.774,151.179],
 [390.56,151.15,390.56,153.598],
 [361.981,151.119,361.981,160.889],
 [352.456,163.83,360.993,163.83],
 [359.412,158.287,359.412,185.61],
 [363.074,193.642,443.121,193.642],
 [363.174,191.164,443.125,191.164],
 [433.049,190.942,433.049,198.421],
 // Approach the 548 entry and pass beside the Cowper balcony piers.
 [501.928,100.844,505.231,100.844],
 [475.497,89.481,475.497,92.055],
 // The 540 Cowper arches, Hamilton at Kipling and the service alley beside 499.
 [470.974,92.035,502.317,92.035],
 [502.581,91.902,502.581,98.069],
 [502.562,95.473,505.317,95.473],
 [470.38,89.867,503.254,89.867],
 [439.748,133.853,474.015,133.853],
 [440.839,101.883,440.839,133.85],
 [465.802,132.541,465.802,133.751],
 [473.472,103.643,504.572,103.643],
 // 499 Hamilton. Walk each colonnade, cross its openings and skirt the octagonal tower.
 [474.2,130.188,496.597,130.188],
 [501.24,105.62,501.24,125.53],
 [474.01,134.25,504.217,134.25],
 [504.487,103.74,504.487,134.773],
 [476.285,130.165,476.285,134.257],
 [481.632,130.163,481.632,134.258],
 [487.953,130.161,487.953,134.26],
 [501.447,117.727,504.479,117.727],
 [501.447,113,504.479,113],
 // Hamilton showroom, atelier, noodle-house corner and approach to 610 Cowper.
 [410,132.31,427,132.31],
 [410,133.98,427,133.98],
 [456,152.938,484,152.938],
 [483.13,153.06,502.993,153.06],
 [504.316,153.366,504.316,178.15],
 [503.261,153.367,503.261,178.5],
 [501.977,172.512,504.312,172.512],
 // 525 rear plaza. Cross both sloping approaches, pass the pergola, descend the lower lawn.
 [527.725,-100.233,527.725,-95.156,1.307],
 [520.137,-94.648,590.22,-94.648,1.316],
 [542.96,-95.193,542.96,-63.451,1.316],
 [558.514,-95.192,558.514,-84.681,1.316],
 [542.994,-86.125,574.114,-86.125,1.316],
 [554.033,-86.106,554.033,-64.874,1.314],
 [542.964,-79.348,554.071,-79.348,1.316],
 [563.274,-79.553,574.788,-79.553,1.316],
 [546.783,-67.921,570.26,-67.921,0.38],
 [526.1,-63.226,586.074,-63.226,0.39],
 // 530 Lytton. Both approaches, both bank doors and the long ramp.
 [532.9,-133.315,532.9,-123.379,1.32],
 [534.938,-133.315,534.938,-123.502,1.32],
 [520.037,-123.529,535.831,-123.529,1.319],
 [527.699,-127.012,527.699,-99.847,1.305],
 [525.406,-133.315,525.406,-123.477,1.306],
 [523.872,-126.827,537.248,-126.827,1.311],
 [536.871,-131.107,555.23,-131.107,1.31],
 [536.871,-131.107,536.871,-126.47,1.33],
 [521.184,-132.973,578.833,-132.973],
 // Wing's red planters, parking aisle and the two Cowper bank arches.
 [470.926,-134.163,504.098,-134.163],
 [504.098,-134.163,504.098,-72],
 [473.406,-109.092,504.098,-109.092],
 [487.201,-134.163,487.201,-131.891],
 [501.674,-92.619,504.061,-92.619],
 [501.679,-75.957,504.089,-75.957],
 // Both sides of Cowper by the hospital, bistro seating and cottage porches.
 [473,-149.372,505,-149.372],
 [504.816,-191,504.816,-148.86],
 [479.32,-151.171,479.32,-149.317],
 [519.438,-193,519.438,-149.6],
 [518.989,-171.1,529.912,-171.1],
 [519.52,-149.6,539,-149.6],
 // Kipling between the four porches and lane of street trees.
 [433.74,-120.1,433.74,-44.5],
 [433.74,-68.88,434.628,-68.88],
 [433.74,-53.788,436.504,-53.788],
 // Kipling side alley to both Vino Locale patio gates and the carriage doors.
 [431.051,-89.142,455.822,-89.142],
 [455.822,-89.142,455.822,-81.958],
 [455.822,-81.958,459.387,-81.958],
 [459.387,-83.664,459.387,-78.721],
 [431.612,-78.693,436.735,-78.693],
 [433.645,-74.063,461.237,-74.063],
 // The three north houses on Kipling and the path through the brick gate
 [434,-131.9,434,-89.5],
 [434.129,-94.229,437,-94.229],
 // Picket fence, old bank and parking lot, low house on Kipling
 [380,-150.71,456,-150.71],
 [391.52,-178.3,391.52,-149.326],
 [434.067,-177,434.067,-149.32],
 // 369 Lytton, the Waverley corner, sandwich shop entrance and Demi windows
 [286,-150.813,304.1,-150.813],
 [350.391,-168.6,350.391,-151.23],
 [342,-150.775,383,-150.775],
 [352.62,-154.465,352.62,-150.4],
 // 401–405 Waverley covered walk and approach across the apron
 [369.016,-128.7,369.016,-117.466],
 [369.006,-115.179,369.006,-102.99],
 [361,-129.7,361,-102.8],
 // Between Lytton and University, including the two converted 1908 cottages and Stroner house
 [351.171,-104.25,351.171,-65.255],
 [418.667,-82,418.667,-62.105],
 // Waverley, through the covered walk and behind the florist to Kipling
 [351.897,-64.63,351.897,-47.812],
 [349.542,-46.673,349.542,-41.112],
 [349.542,-43.548,350.866,-43.548],
 [349,-48.748,421,-48.748],
 [419.8,-81.6,419.8,-43.8],
 // Bryant west turn, 325 lobby, cross Florence and approach the 379 ramp
 [180,-151,211,-151],
 [179.567,-179,179.567,-151],
 [230.55,-152.061,230.55,-149.6],
 [262,-151,335,-151],
 [305.574,-162.676,305.574,-151],
 [334.747,-186,334.747,-151],
 // Around the 251 loggia, to the 265 gate and along Bryant
 [91.29,-172,91.29,-151],
 [94,-151.201,161,-151.201],
 [132.33,-152.78,132.33,-151.201],
 [164.96,-182,164.96,-151],
 // City National and Morgan Stanley, the 245 lobby and Ramona arches
 [8,-151,76,-151],
 [42.396,-157.762,42.396,-150.591],
 [78.714,-170,78.714,-151.798],
 // Passage from Waverley to the Florence parking lot
 [294.84,-95.29,334.161,-95.29],
 [295.55,-108,295.55,-77.7],
 // The 390 arch and its Waverley windows
 [305.27,-136.44,305.27,-133.588],
 [330.231,-131.6,330.231,-107.248],
 // The recessed doorway of the former First Christian Church and the Florence walk
 [261.768,-129.802,267.069,-129.802],
 [263.293,-132,263.293,-73],
 // The Lytton frontages, west walks of Florence and Waverley and behind 420 Florence
 [197,-134.91,332,-134.91],
 [211,-149.81,249,-149.81],
 [249.86,-132,249.86,-50],
 [333,-133,333,-50],
 [216.16,-89.15,240.412,-89.15],
 // 445 Bryant. Cross to Florence at both ends and circulate to the rear.
 [179.912,-132.67,179.912,-44],
 [181,-133.521,226,-133.521],
 [180.43,-78.47,252,-78.47],
 [180.53,-75.731,249.49,-75.731],
 [200.302,-118.251,200.302,-77.022],
 [194.775,-77.621,194.775,-57.405],
 [238.14,-77.621,238.14,-57.405],
 [193.254,-56.443,239.142,-56.443],
 [179.985,-93.535,188.84,-93.535],
 [186.693,-100.534,186.693,-92.862],
 [249.464,-101.162,249.464,-47],
 [180.51,-44.228,248.24,-44.228],
 [92.5,43.14,92.5,132],[84.131,73.253,84.131,130],
 [78.3,49,78.3,131],[162.62,45.76,162.62,134],[178.9,46,178.9,134],
 [91.91,43.09,162.8,43.09],[42,134,157,134],[42,150,154,150],
 [181,134.42,331,134.42],[181,151.8,330,151.8],
 // Hamilton Station entrance, through the vestibule and full arcade,
 // returning by the long brick ramp on Gilman. Height-aware clipping
 // omits step nosings while checking headroom over the landing.
 [315.381,151.8,315.381,159.985,.966],
 [284.57,159.985,315.381,159.985,.966],
 [284.57,154.78,284.57,159.985,.966],
 [271.08,154.78,284.57,154.78,.966],
 [271.08,151.8,271.08,154.78],
 // Both openings into King Plaza, the uphill route past the planter,
 // the two returns toward Forest, and the three public side stairs.
 [122,150,122,175,1.50],[120.22,174,120.22,198,2.62],
 [132.998,174,132.998,198,2.62],[93,173.682,119,173.682,1.524],
 [132.994,173.682,162,173.682,1.524],[101,169,101,243,3.446],
 [152,169,152,243,3.446],[93,240.652,115,240.652,3.446],
 [139,240.652,161,240.652,3.446],[109,264,144,264,3.446],
 [129,264,129,268,3.446],[124,264,124,268,3.446],
 [129,268,129,275,3.128],[124,268,124,275,3.128],[80,275,171,275],
 // Five Ten Gifts front steps and veranda, the former Sport Shop and
 // the space between the Ethel's and Tai Pan chairs and the curb.
 [325.18,50.426,333.4,50.426,1.207],[326.47,46.81,326.47,50.426,1.207],
 [330.944,56.67,330.944,70.74],[332.887,58.573,332.887,103],
 // Sarto steps, both verandas and front door of the former church.
 [180,219.361,185.244,219.361,1.271],[184.29,214.747,184.29,223.548,1.271],
 [180,248.019,187.361,248.019,1.233],[186.092,245.691,186.092,250.444,1.233],
 // The Forest sidewalk, through the two redwoods into Staller Court,
 // around both sides of the fountain and into the diagonal entry.
 [178,275,332,275],[216,246,216,274],[236.991,263.974,236.991,275],
 [237.713,269.383,246,269.383],[237.608,260.107,245,260.107],
 [245,260.107,245,275],[235.244,262,235.244,268],[235.245,263.951,237.124,263.951],
 // Casa Real. Continue along Forest and turn down Gilman beside
 // the garage row. The entrance aisle stays clear between the shrubs.
 [260,290.091,298,290.091],[258.21,290.4,258.21,349],
 [279.771,289.496,279.771,290.736],[278.231,314.339,278.231,337],
 // Waverley, including the 640 and 650 verandas.
 [333.2,158,333.2,275],[324.543,248.302,333.2,248.302,1.271],
 [326.677,232.082,333.2,232.082,1.243],[325.077,244.22,325.077,252.661,1.271],
 [326.971,230.196,326.971,232.445,1.243],
 [304.287,239.707,308.529,239.707,1.152],
 [313.903,234.501,313.903,238.165,.991],
 [263,274.008,332,274.008],[282.126,271.605,282.126,275],
 [296.751,272.919,296.751,275],[312.316,272.822,312.316,275],
 // Ramona north, the Macarena vestibule, the bank colonnade and Lytton.
 [78.173,-137,78.173,-42.91],[44,-134.321,77,-134.321],
 [51.984,-131.453,74.867,-131.453],[74.926,-130,74.926,-111.992],
 [74.486,-93.87,79.486,-93.87],[79.19,-98.841,79.19,-91.033],
 // Avenidas porches, both sides of the Cogswell circle and park edge.
 [161.663,-130,161.663,-48],[158.133,-74.655,161.663,-74.655],
 [158.734,-75.942,158.734,-65.413],[158.732,-66.639,161.667,-66.639],
 [108.301,-121.511,125.11,-121.511],[108.311,-114.633,125.11,-114.633],
 [118.991,-134,118.991,-99.86],[145.455,-130.22,145.455,-87.031],
 [121.277,-99.38,121.277,-48.11],
 [79,152,79,273],[91.994,151,91.994,272],
 [162,151,162,275],[180,151,180,275],[333.35,47,333.35,132]
]
// The Forest clerestory fronts three radial chords. Their steps use
// the polar floor function, so verify complete traversals separately.
const radial=[]
for(let i=1;i<=3;i++){
 const a=(i+.5)*Math.PI/10
 const point=r=>[200.233-r*Math.sin(a),262.374+r*Math.cos(a)]
 radial.push([...point(11.78),...point(8.81)])
}
let samples=0,triangles=0
for(let [x,z,X,Z] of [...routes,...radial]){
 const n=Math.ceil(Math.hypot(X-x,Z-z)*16)
 for(let s of [-1,1]){
  const p=s===1?{x,z}:{x:X,z:Z}
  for(let j=0;j<=n;j++){
   let t=s===1?j/n:1-j/n,u=x+t*(X-x),v=z+t*(Z-z)
   assert(!g.occupied(u,v,.303)&&!g.inside(u,v),'Blocked at '+[u,v])
   let h=g.floor(p)
   g.move(p,u-p.x,v-p.z)
   assert(Math.abs(g.floor(p)-h)<.184,'Step too high at '+[u,v])
   assert(Math.hypot(p.x-u,p.z-v)<.0001,'Deflected at '+[u,v])
   samples++
  }
 }
}

function clipped(triangle,x,z,X,Z,lo=.349){
 const r=.19
 // From shoe height through the top of the head, omit flat pavement.
 let p=triangle
 for(let [a,s,h] of [[1,1,lo],[1,-1,-1.743-lo],[0,1,x-r],[0,-1,-X-r],[2,1,z-r],[2,-1,-Z-r]]){
  const q=[]
  for(let j=0;j<p.length;j++){
   let v=p[j],w=p[(j+1)%p.length],d=s*v[a]-h,D=s*w[a]-h
   if(d>=0)q.push(v)
   if(d*D<0)q.push(v.map((t,i)=>t+(w[i]-t)*d/(d-D)))
  }
  if(!q.length)return false
  p=q
 }
 return true
}
const ceiling=Math.max(...routes.map(p=>(p[4]||.349)+1.743))
function check(batch,id,l){
 let {v,i,vi,ii}=batch
 assert(v.subarray(0,vi*5).every(Number.isFinite),'Invalid vertex in '+id)
 assert(i.subarray(0,ii).every(k=>k<vi),'Invalid index in '+id)
 triangles+=ii/3
 for(let k=0;k<ii;k+=3){
  let a=5*i[k],b=5*i[k+1],c=5*i[k+2]
  if(Math.min(v[a+1],v[b+1],v[c+1])>ceiling||Math.max(v[a+1],v[b+1],v[c+1])<.349)continue
  let x=Math.min(v[a],v[b],v[c])-.192,X=Math.max(v[a],v[b],v[c])+.192
  let z=Math.min(v[a+2],v[b+2],v[c+2])-.192,Z=Math.max(v[a+2],v[b+2],v[c+2])+.192
  for(let p of routes){
   if(p[0]>X||p[1]>Z||p[2]<x||p[3]<z)continue
   const tri=[a,b,c].map(j=>[v[j],v[j+1],v[j+2]])
   if(clipped(tri,...p))assert.fail('Route '+p+' clips building '+id+' LOD '+l+' at '+tri[0])
  }
 }
}
setPrinter(()=>[0,0,1,1])
let batch=new Batch(8000)
for(const [id,make] of Object.entries(lanes)){
 const record=data.b.find(r=>r[0]===+id)
 assert(record,'Building id absent '+id)
 for(let l=0;l<=2;l++){
  batch.vi=batch.ii=0
  make(batch,record,l)
  check(batch,id,l)
 }
}
console.log('Checked',samples,'walking samples and',triangles,'triangles on',Object.keys(lanes).length,'downtown buildings')
