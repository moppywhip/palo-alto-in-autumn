import {ralphsCoffee} from './ralphsCoffee.js'
import {viaLoro,viaCucinelli} from './via.js'
import {viaLouis,viaSephora} from './clarion.js'
import {sandCourt} from './sandCourt.js'
import {londonPlane} from './londonPlane.js'
import {balanceStore} from './balance.js'
import {arhaus} from './arhaus.js'
import {potteryBarn} from './pottery.js'
import {travelStores} from './travel.js'
import {innerWindows} from './innerWindows.js'
import {jillFit} from './jill.js'
import {paseo} from './paseo.js'
import {northSales} from './northSales.js'
import {takeaway} from './ebar.js'
import {bazille} from './bazille.js'
import {northHouse} from './northHouse.js'
import {northGround} from './northGround.js'
import {vineyard} from './vineyard.js'
import {wineBar} from './flemingBar.js'
import {steakhouse} from './steakhouse.js'
import {flemings} from './flemings.js'
import {wilkesWalk} from './wilkesWalk.js'
import {wilkesWings} from './wilkes.js'
import {privateSalon} from './wilkesSalon.js'
import {wilkesHall} from './wilkesHall.js'
import {wilkesEnvelope} from './wilkesFacade.js'
import {restoration} from './restoration.js'
import {zaytinya} from './zaytinya.js'
import {dumplingTime} from './dumpling.js'
import {chefsTable} from './kappo.js'
import {innerCircle} from './innerCircle.js'
import {backcountry} from './backcountry.js'
import {blueBottle} from './coffeePortal.js'
import {polo} from './ralph.js'
import {quarryGarage} from './quarryDeck.js'
import {orchardGarage} from './orchardDeck.js'
import {chanelShop} from './chanel.js'
import {hermesShop} from './hermes.js'
import {shreveShop} from './shreve.js'
import {buildingN} from './nShell.js'
import {cartierShop} from './cartier.js'
import {marcus} from './marcus.js'
import {gourmetAlley} from './gourmet.js'
import {arboretum} from './arboretum.js'
import {farmersMarket} from './sigona.js'
import {butcher} from './schaub.js'
import {cupcakes} from './sprinkles.js'
import {salon} from './drybar.js'
import {showroomCars} from './motors.js'
import {soundShop} from './sound.js'
import {showroom} from './showroom.js'
import {teaShop} from './wanpo.js'
import {noodleShop} from './udon.js'
import {hummusKitchen} from './hummus.js'
import {pacificCatch} from './catch.js'
import {theMelt} from './melt.js'
import {sushiRoku} from './roku.js'
import {grandeCuisine} from './sonoma.js'
import {mensTailoring,knitwear} from './tailors.js'
import {crystal} from './diamonds.js'
import {modular,bedding} from './linens.js'
import {paneraiShop} from './nautical.js'
import {blueBox} from './blueBox.js'
import {gardenWest} from './gardenWest.js'
import {plaza} from './plaza.js'
import {haberdashery} from './brooks.js'
import {space} from './rivian.js'
import {orchardWalk} from './orchardWalk.js'
import {westLot} from './westLot.js'
import {appleStanford} from './apple.js'
import {womensExterior} from './macys.js'
import {macysHall} from './kHall.js'
import {wood} from './canopy.js'
import {publicGround} from './public.js'

export function fitCenter(plan){
 plan.deckCars=[]
 plan.floors=[]
 publicGround(plan)
 quarryGarage(plan)
 orchardGarage(plan)
 womensExterior(plan)
 macysHall(plan)
 appleStanford(plan)
 plaza(plan)
 marcus(plan)
 westLot(plan)
 orchardWalk(plan)
 space(plan)
 haberdashery(plan)
 sandCourt(plan)
 potteryBarn(plan)
 arhaus(plan)
 balanceStore(plan)
 londonPlane(plan)
 paseo(plan)
 chefsTable(plan)
 dumplingTime(plan)
 zaytinya(plan)
 restoration(plan)
 wilkesEnvelope(plan)
 wilkesHall(plan)
 privateSalon(plan)
 wilkesWings(plan)
 wilkesWalk(plan)
 flemings(plan)
 steakhouse(plan)
 wineBar(plan)
 vineyard(plan)
 northGround(plan)
 const department=northHouse(plan)
 northSales(department)
 bazille(department[2])
 takeaway(plan)
 innerCircle(plan)
 jillFit(plan)
 innerWindows(plan)
 travelStores(plan)
 blueBottle(plan)
 backcountry(plan)
 gardenWest(plan)
 blueBox(plan)
 paneraiShop(plan)
 modular(plan)
 bedding(plan)
 crystal(plan)
 mensTailoring(plan)
 knitwear(plan)
 grandeCuisine(plan)
 sushiRoku(plan)
 theMelt(plan)
 pacificCatch(plan)
 hummusKitchen(plan)
 noodleShop(plan)
 teaShop(plan)
 showroom(plan)
 soundShop(plan)
 showroomCars(plan)
 salon(plan)
 cupcakes(plan)
 butcher(plan)
 farmersMarket(plan)
 arboretum(plan)
 gourmetAlley(plan)
 buildingN(plan)
 cartierShop(plan)
 chanelShop(plan)
 hermesShop(plan)
 shreveShop(plan)
 polo(plan)
 ralphsCoffee(plan)
 viaLoro(plan)
 viaCucinelli(plan)
 viaSephora(plan)
 viaLouis(plan)
 for(const [x,z,k,h,r,d,sp,shape] of wood){
  plan.tree(x,z,k,h,r,d,sp)
  plan.trees.at(-1)[8]=[k,...shape]
 }
}
