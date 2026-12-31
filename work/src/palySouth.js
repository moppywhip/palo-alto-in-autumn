// South side of Churchill, between El Camino Real and the railway.
import {churchillWest} from './palySouthWest.js'
import {churchillMiddle} from './palySouthMiddle.js'
import {churchillEast} from './palySouthEast.js'
import {churchillRear} from './palySouthRear.js'
import {withChurchillLot} from './palySouthLots.js'
import {streetscape} from './palySouthYards.js'

export const churchillSouth=[...churchillWest,...churchillMiddle,...churchillEast,...churchillRear].map(s=>withChurchillLot(s,streetscape))
