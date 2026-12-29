// Both facial meshes use the same optical surface. The fourth colour
// byte on the cornea stores half the distance between pupils, quantised
// to .04 mm. Zero selects the player, whose head and lid pivot sit lower.
// The renderer computes the shadow of the upper lid from the eye height.
export const cornea=146-256
export const eyeSpace=mm=>(mm-26)*25/222
