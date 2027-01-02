// One private JavaScriptCore VM per lane. Only numbers cross the boundary.
import {Stride,Capacity} from '../src/pose.js'
import {walkFields,solveWalks} from '../src/walkBatch.js'
const inputs=new Float64Array(Capacity*walkFields)
const output=new Float32Array(Capacity*Stride)
globalThis.walks={inputs,output,solve(count){solveWalks(inputs,output,count);return count}}
