// Match the striped crossings in the model exactly. The coach coming
// from campus turns across the southeast corner of University Circle.
export const loopCrossing=[[-336.241,-9.755],[-317.128,-13.138],4.394]
const westRamp=[[-419.27,9.764],[-411.963,8.795],2.944]
const eastDeck=[[-342.111,-6.058],[-340.631,11.622],3.633]
export const deckCrossings=[
 westRamp,[[-418.882,38.12],[-409.137,35.102],3.17],
 [[-354.296,21.929],[-345.336,21.313],3.083],
 [[-410.671,12.811],[-410.099,33.271],3.708],eastDeck
]

// Travel on the north sidewalk over El Camino Real in both directions.
// The two arrivals at its east end stay on their respective sidewalks
// up to the curb cuts. The platform walk follows the outside of the loop.
const corner=[-344.204,-8.701]
export const northWalk=[
 [-134,-9.52],[-299.71,-9.52],[-306.75,-9.926],[-312.97,-10.478],[-315.93,-12.28],
 loopCrossing[1],loopCrossing[0],[-339.331,-9.284],corner
]
export const platformWalk=[
 [-276.82,45.729],[-288.611,47.021],[-301.18,47.266],[-308.8,46.61],[-315.194,45.023],
 [-319.53,43.14],[-324.58,39.89],[-328.533,36.31],[-332.468,31.152],[-334.753,25.12],
 [-337.68,16.24],[-340.32,13.499],eastDeck[1],eastDeck[0],[-342.807,-7.882],corner
]
export const bridgeWalk=[
 corner,[-346.883,-6.697],[-353.965,-2.26],[-397.72,8.22],[-405.46,9.953],
 westRamp[1],westRamp[0],[-423.137,11.155],[-433.715,16.675],[-441.708,19.997],[-455.214,27.674]
]
