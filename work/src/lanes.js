// The side streets of downtown Palo Alto. Addresses, sources and coverage
// limits for this block of the survey live in references/lanes.md.
import {ramonaWest,westWalls} from './laneRamona.js'
import {promenade,promenadeSeats,promenadeStrolls} from './laneTerraces.js'
import {ramonaEast,eastWalls} from './laneEast.js'
import {cardinal,cardinalWalls} from './laneCardinal.js'
import {bryantWest,bryantWestWalls} from './laneBryant.js'
import {loadingWalls} from './universityLoading.js'
import {telephoneBlocks} from './laneTelephone.js'
import {bryantEast,noodleWalls} from './laneNagi.js'
import {bryantPatrons} from './laneDining.js'
import {zola,zolaWalls} from './laneZola.js'
import {hamiltonSouth,hamiltonWalls} from './laneHamilton.js'
import {ramonaSouth,ramonaSouthWalls} from './laneSouth.js'
import {artLeague} from './laneLeague.js'
import {exchange,exchangeWalls} from './laneExchange.js'
import {bank,bankWalls} from './laneBank.js'
import {postOffice,postHeight,postWalls} from './lanePost.js'
import {civic,civicWalls} from './laneCivic.js'
import {civicGrade,plazaSeats,plazaStrolls} from './laneKing.js'
import {waverley,waverleyWalls,waverleyDine,deckerGrade} from './laneWaverley.js'
import {rotundaRow,rotundaBlocks,rotundaGrade} from './laneRotunda.js'
import {forestChateau,chateauBlocks} from './laneChateau.js'
import {forestWave,forestGrade,forestBlocks} from './laneForest.js'
import {northRamona,northBlocks} from './laneNorth.js'
import {lyttonBank,macarenaWalls,macarenaDine} from './laneMacarena.js'
import {avenidas,avenidaWalls} from './laneCogswell.js'
import {garage,garageWalls,garageGrade} from './laneGarage.js'
import {rise,riseWalls} from './laneRise.js'
import {florenceWest,cornerBlocks} from './laneFlorence.js'
import {perry,perryWall} from './lanePerry.js'
import {chapel,chapelWalls} from './laneFlorenceEast.js'
import {lowenstein,lowensteinWalls} from './laneLowenstein.js'
import {waverleyCourt,courtBarriers} from './laneWaverleyCourt.js'
import {oldWaverley,oldWaverleyBarriers} from './laneWaverleyHomes.js'
import {mozart,mozartBarriers} from './laneMozart.js'
import {tinneyRow,tinneyBlocks} from './laneTinney.js'
import {lyttonFinance,financeBlocks} from './laneLytton.js'
import {northCorner,northCornerBlocks} from './lane379.js'
import {floristBlock,floristBarrier} from './laneFlorist.js'
import {matchaRow,matchaBarriers} from './laneMatcha.js'
import {amexBuilding,amexBarrier} from './laneUpham.js'
import {twinOffices,twinBarriers} from './laneTwin.js'
import {grocerRow,grocerBarrier} from './laneGrocer.js'
import {formerBar,lytton369Barriers} from './lane369.js'
import {duo,duoBlocks} from './laneDemi.js'
import {lyttonHouses,lyttonHouseBlocks} from './laneCottage.js'
import {race,raceBarriers} from './lane437.js'
import {kiplingNorth,kiplingNorthBlocks} from './laneKipling.js'
import {vinoLocale,vinoBarriers,vinoDine} from './laneVino.js'
import {kiplingSouth,kiplingSouthBlocks} from './laneUphamSouth.js'
import {coletteBlock,coletteBarriers,coletteDine} from './laneColette.js'
import {formerGuild,guildWalls} from './laneGuild.js'
import {wingLytton,wingBlocks} from './laneWing.js'
import {firstBank,firstBarriers} from './laneFirst.js'
import {lytton530,annexWalls,lytton530Grade} from './laneLytton530.js'
import {officeCourt,courtObstacles,courtGrade,courtyardSeats,courtyardLife} from './laneOfficeCourt.js'
import {tailorShop,tailorBarrier} from './laneTailor.js'
import {cowperRetail,cowperRetailBlocks} from './laneKitty.js'
import {cowperHouse,cowperHouseBarrier} from './lanePage.js'
import {loggia499,loggiaWalls} from './laneOctagon.js'
import {kiplingSouth as hamiltonAtKipling,kiplingSouthWalls} from './laneKiplingSouth.js'
import {westBankHall,bankHallWalls} from './lane400.js'
import {prado,pradoWalls} from './lanePrado.js'
import {varsityRear,varsityRearWalls} from './laneVarsity.js'
import {parishWalks} from './laneChurchyard.js'
import {allSaints,saintsWalls} from './laneAllSaints.js'
import {websterDeck,websterWalls,websterGrade} from './laneWebsterDeck.js'
import {spanishCourt,spanishWalls,spanishGrade} from './laneSpanishCourt.js'
import {cowperBank,cowperBankWalls} from './laneCowper531.js'
import {cowperStudios,studioWalls} from './laneCowper541.js'
import {altoanBuilding,altoanWalls} from './laneAltoan.js'
import {tasso435,tasso435Walls} from './laneTasso435.js'
import {grelliApts,grelliWalls} from './laneGrelli.js'
import {websterHouse,websterHouseWalls} from './laneWebsterHouse.js'
import {hamilton525,hamilton525Walls} from './laneHamilton525.js'
import {hamilton537,hamilton537Walls} from './laneHamilton537.js'
import {hamilton555,hamilton555Walls} from './laneHamilton555.js'
import {arboraHomes,arboraWalls,arboraGrade} from './laneArbora.js'
export const lanes={
 ...arboraHomes,
 ...hamilton555,
 ...hamilton537,
 ...hamilton525,
 ...websterHouse,
 ...grelliApts,
 ...tasso435,
 ...altoanBuilding,
 ...cowperStudios,
 ...cowperBank,
 ...spanishCourt,
 ...websterDeck,
 ...allSaints,
 ...varsityRear,
 ...prado,
 ...westBankHall,
 ...hamiltonAtKipling,
 ...loggia499,
 ...cowperHouse,
 ...cowperRetail,
 ...tailorShop,
 ...officeCourt,
 ...lytton530,
 ...firstBank,
 ...wingLytton,
 ...formerGuild,
 ...coletteBlock,
 ...kiplingSouth,
 ...vinoLocale,
 ...kiplingNorth,
 ...race,
 ...lyttonHouses,
 ...duo,
 ...formerBar,
 ...grocerRow,
 ...twinOffices,
 ...amexBuilding,
 ...matchaRow,
 ...floristBlock,
 ...northCorner,
 ...lyttonFinance,
 ...tinneyRow,
 64432:mozart,
 ...oldWaverley,
 57575:waverleyCourt,
 63901:lowenstein,
 ...chapel,
 66867:perry,
 ...florenceWest,
 66863:garage,
 66864:rise,
 51651:avenidas,
 59631:lyttonBank,
 ...northRamona,
 ...forestWave,
 ...forestChateau,
 ...rotundaRow,
 ...waverley,
 51663:civic,
 51754:postOffice,
 51741:bank,
 64452:exchange,
 51664:artLeague,
 ...ramonaSouth,
 ...hamiltonSouth,
 ...zola,
 ...bryantEast,
 ...telephoneBlocks,
 ...bryantWest,
 59638:cardinal,
 ...ramonaEast,
 51648(b,r,l){ramonaWest(b,r,l);promenade(b,l)},
}
export function laneWalls(g,r){
 if(r[0]===64451)loadingWalls(g)
 if(r[0]===64432)return mozartBarriers(g,r)
 if(r[0]===57575)return courtBarriers(g)
 if(r[0]===63901)return lowensteinWalls(g)
 if(r[0]===57578)return chapelWalls(g)
 if(r[0]===66867)return perryWall(g)
 if(r[0]===66863)return garageWalls(g)
 if(r[0]===66864)return riseWalls(g)
 if(r[0]===51651)return avenidaWalls(g)
 if(r[0]===51663)return civicWalls(g)
 if(r[0]===51648){promenade(null,0,g);return westWalls(g,r)}
 if(r[0]===59638)return cardinalWalls(g)
 return tinneyBlocks(g,r)||arboraWalls(g,r)||hamilton555Walls(g,r)||hamilton537Walls(g,r)||hamilton525Walls(g,r)||websterHouseWalls(g,r)||grelliWalls(g,r)||tasso435Walls(g,r)||altoanWalls(g,r)||studioWalls(g,r)||cowperBankWalls(g,r)||spanishWalls(g,r)||websterWalls(g,r)||saintsWalls(g,r)||varsityRearWalls(g,r)||pradoWalls(g,r)||bankHallWalls(g,r)||kiplingSouthWalls(g,r)||loggiaWalls(g,r)||cowperHouseBarrier(g,r)||cowperRetailBlocks(g,r)||tailorBarrier(g,r)||courtObstacles(g,r)||annexWalls(g,r)||firstBarriers(g,r)||wingBlocks(g,r)||guildWalls(g,r)||coletteBarriers(g,r)||kiplingSouthBlocks(g,r)||vinoBarriers(g,r)||kiplingNorthBlocks(g,r)||raceBarriers(g,r)||lyttonHouseBlocks(g,r)||duoBlocks(g,r)||lytton369Barriers(g,r)||grocerBarrier(g,r)||twinBarriers(g,r)||amexBarrier(g,r)||matchaBarriers(g,r)||floristBarrier(g,r)||northCornerBlocks(g,r)||financeBlocks(g,r)||oldWaverleyBarriers(g,r)||cornerBlocks(g,r)||northBlocks(g,r)||macarenaWalls(g,r)||forestBlocks(g,r)||chateauBlocks(g,r)||rotundaBlocks(g,r)||waverleyWalls(g,r)||postWalls(g,r)||bankWalls(g,r)||exchangeWalls(g,r)||ramonaSouthWalls(g,r)||hamiltonWalls(g,r)||zolaWalls(g,r)||noodleWalls(g,r)||bryantWestWalls(g,r)||eastWalls(g,r)
}
export function laneSeats(dine,stand){
 promenadeSeats(dine,stand)
 bryantPatrons(dine,stand)
 plazaSeats(dine,stand)
 waverleyDine(dine)
 macarenaDine(dine)
 vinoDine(dine)
 coletteDine(dine)
 courtyardSeats(dine)
}
export function laneStrolls(add){promenadeStrolls(add);plazaStrolls(add);courtyardLife(add);parishWalks(add)}
export function laneHeight(x,z){return arboraGrade(x,z)??spanishGrade(x,z)??websterGrade(x,z)??lytton530Grade(x,z)??courtGrade(x,z)??postHeight(x,z)??civicGrade(x,z)??deckerGrade(x,z)??rotundaGrade(x,z)??forestGrade(x,z)??garageGrade(x,z)}
