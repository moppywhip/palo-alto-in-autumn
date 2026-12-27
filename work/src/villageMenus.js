// Graphic treatments for the counters visible through the shop windows.
// Dish and drink names are representative illustrations, not a live menu.
import {pic,textFit} from './atlas.js'
const chalk='#fff1d5',warm='#ffb345',white='#fcf7eb',dark='#262725'
const boards={
 gotts:['#a32119',white,'#ffe4b1','ROADSIDE','Cheeseburger|California burger|Grilled chicken|Fish tacos','ON THE SIDE','French fries|Onion rings|Sweet potato fries|Salad','SHAKES','Chocolate|Vanilla|Strawberry|Black & white'],
 peet:['#27201b',white,'#edb35b','ESPRESSO','Espresso|Americano|Latte|Cappuccino','COFFEE','House blend|Dark roast|Cold brew|Iced coffee','TEA','Matcha|Chai|Jasmine|Earl Grey'],
 boba:['#fff6de',dark,'#277061','MILK TEA','Classic|Hong Kong|Jasmine|Thai','MATCHA','Strawberry|Matcha latte|Horchata|Iced matcha','EXTRAS','Boba|Almond jelly|Grass jelly|Aloe'],
 howie:['#4d2b22',chalk,warm,'PIZZA','Margherita|Pepperoni|Wild mushroom|Sausage','SMALL PLATES','Green salad|Caesar salad|Meatballs|Garlic bread','DRINKS','Lemonade|Iced tea|Root beer|Sparkling water'],
 douce:['#294438',chalk,'#f4bf74','VIENNOISERIES','Croissant|Pain au chocolat|Brioche|Pain aux raisins','PÂTISSERIES','Éclair|Tarte au citron|Mille-feuille|Macaron','CAFÉ','Café au lait|Espresso|Chocolat chaud|Cappuccino'],
 bagel:['#1f4552',white,'#eed592','BAGELS','Plain|Everything|Sesame|Poppy seed','SPREADS','Plain|Scallion|Herb|Lox','SANDWICHES','Egg & cheese|Smoked salmon|Whitefish|Tuna salad'],
 huhu:['#205340',chalk,warm,'CLASSICS','Orange chicken|Beef & broccoli|Mapo tofu|Eggplant','RICE & NOODLES','Fried rice|Chow mein|Steamed rice|Brown rice','SMALL BITES','Cucumbers|Egg rolls|Wontons|Broccoli'],
 taco:['#97281b',chalk,warm,'TACOS','Carnitas|Asada|Pollo|Vegetariano','BURRITOS','Bean & cheese|California|Pollo asado|Guacamole','SIDES','Chips & salsa|Rice|Beans|Quesadilla'],
 wild:['#3f4635',white,'#eaba81','AT THE TABLE','Hummus|Flatbread|Seasonal soup|Chopped salad','BOWLS','Roasted greens|Harvest|Curry|Quinoa','BOTTLED','Sparkling water|Kombucha|Juice|Cold brew'],
 bread:['#363734',white,'#d6b488','BREAD','Levain|Baguette|Country loaf|Whole wheat','PASTRY','Croissant|Kouign amann|Morning bun|Pain au chocolat','COFFEE','Drip|Espresso|Iced coffee|Latte'],
 penny:['#eee1c4',dark,'#a23427','SCOOPS','Single|Double|Triple|Flight','FAVORITES','Vanilla|Chocolate|Strawberry|Coffee','TOPPINGS','Hot fudge|Marshmallow|Caramel|Nuts'],
 juice:['#635780',white,'#d9f051','SMOOTHIES','Strawberry|Banana|Mango|Peach','JUICE','Orange|Carrot|Apple|Greens','EXTRAS','Chia|Peanut butter|Protein|Granola'],
 cake:['#f7cfce','#4f2c21','#a31f41','CUPCAKES','Vanilla|Chocolate|Red velvet|Lemon','SEASONAL','Pumpkin|Carrot|Coconut|Salted caramel','SIZES','Mini|Regular|Box of four|Dozen'],
 poke:['#133f53',white,'#f2be79','POKÉ','Ahi tuna|Salmon|Shrimp|Tofu','BASE','White rice|Brown rice|Greens|Mixed','TOPPINGS','Avocado|Masago|Edamame|Wakame'],
 tapas:['#471f22',white,warm,'TAPAS','Patatas bravas|Croquetas|Gambas|Jamón','PAELLAS','Marisco|Arroz negro|Verduras|Mixta','POSTRES','Churros|Flan|Chocolate|Helado'],
 sushi:['#363530',chalk,'#f98a60','SASHIMI','Tuna|Yellowtail|Salmon|Albacore','ROLLS','California|Avocado|Dragon|Rainbow','BENTO','Salmon|Chicken|Tofu|Teriyaki'],
 chicken:['#f0b436',dark,'#792a1a','SANDWICHES','Original|Hot chicken|Honey|Grilled','SIDES','Fries|Coleslaw|Mac & cheese|Salad','DRINKS','Iced tea|Soda|Coffee|Lemonade'],
 box:['#343d2b',white,'#e9c678','BUILD A BOX','Chicken|Beef|Tofu|Shrimp','BASE','Rice|Brown rice|Noodles|Salad','EXTRAS','Herbs|Pickles|Egg|Chili'],
 cookie:['#96442d',white,'#ffdd97','COOKIES','Chocolate chip|Oatmeal|Toffee|Peanut butter','WITH CHOCOLATE','Dark chocolate|White chocolate|Walnut|Double chocolate','BOXES','Half dozen|Dozen|Party tray|Gift box'],
 swiss:['#30261d',white,'#e4b467','CHOCOLATE','Dark|Milk|White|Single origin','CONFECTIONS','Praline|Truffle|Caramel|Hazelnut','SELECTIONS','Collection|Assortment|Bark|Gift box'],
 horse:['#293c38',chalk,'#e3bb73','STARTERS','Salad|Soup|Wings|Fries','LUNCH','Sandwich|Burger|Chicken|Fish','BRUNCH','Eggs|French toast|Potatoes|Coffee'],
 roast:['#842d1d',white,'#ffdb7b','ROTISSERIE','Quarter|Half|Whole|Family','SIDES','Rice|Vegetables|Potatoes|Slaw','DRINKS','Tea|Soda|Water|Lemonade'],
 bowl:['#263828',white,'#e9a4ca','BASE','Açaí|Pitaya|Chia|Coconut','FRUIT','Banana|Blueberry|Strawberry|Mango','TOPPINGS','Granola|Honey|Cacao|Almond'],
 oren:['#5e3123',chalk,'#f4c265','HUMMUS','Classic|Mushroom|Chicken|Lamb','SIDES','Falafel|Pita|Pickles|Salad','GRILL','Chicken|Beef|Kebab|Vegetables']
}
export function menu(v,i){
 const {scene:s,text}=v,a=boards[s]
 if(!a)throw Error('Missing menu for '+s)
 const [ground,fg,accent]=a
 return pic('tc menu '+s+' '+(i%3),345,98,(c,W,H)=>{
  c.fillStyle=ground;c.fillRect(0,0,W,H)
  const fit=(name,x,y,w,h,font='Narrow',weight=600,color=fg,track=1)=>textFit(c,name,x,y,w,h,font,weight,color,track)
  let variant=i%3
  if(variant===2){
   c.strokeStyle=accent;c.lineWidth=1.6;c.strokeRect(6,6,W-12,H-12)
   fit(text,170,38,W-54,36,s==='gotts'?'Sans':'Fraunces',770,fg,5)
   fit('TOWN   &   COUNTRY     •     PALO   ALTO',170,72,W-39,11,'Narrow',700,accent,12)
   return
  }
  for(let j=0;j<3;j++){
   let index=3+((j+variant)%3)*2,x=W/3*(j+.5)
   c.fillStyle=accent
   c.fillRect(x-45,23,90,1.35)
   fit(a[index],x,13,101,12,'Narrow',740,accent,4)
   for(let [m,word]of a[index+1].split('|').entries())fit(word,x,36+15.7*m,99,10.75,'Narrow',540)
   if(j!==2)c.fillRect(x+W/6,11,1,77)
  }
 })
}

