// The scene printer takes the liquid surface directly from the cup's
// coordinate system. No per-tile history is needed at runtime.
let record
export function onHotSurface(sink){record=sink}
export function steaming(f,x,y,z,strength=1){if(record)record(...f.p(x,y,z),strength)}
