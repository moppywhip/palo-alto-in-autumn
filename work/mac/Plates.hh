#pragma once
// Stable labels for the illustrated menus, served dishes and photo journal.
struct PlateName {
 NSString *name,*first,*second;
};
static NSString *diningRoom(int venue){
 if(venue==6)return @"CoHo";
 if(venue==5)return @"Odori Sushi";
 if(venue==4)return @"Starbird";
 if(venue==3)return @"Zola + BarZola";
 return venue==1?@"Local Union 271":@"Wildseed";
}
static PlateName mealName(int venue,int item){
 if(venue==6){
  if(item==1)return {@"Caprese Panini",@"Basil, mozzarella, roasted tomato and aioli",@"on pierini, with a balsamic spring salad."};
  return {@"Latte & Chocolate Croissant",@"Espresso with steamed milk and a rosetta of",@"foam. A chocolate croissant alongside."};
 }
 if(venue==5){
  if(item==1)return {@"Stanford Roll",@"Crab and avocado under slices of salmon,",@"tuna and white tuna."};
  return {@"Chef’s Choice",@"Five pieces of nigiri alongside a California roll",@"with imitation crab, avocado and cucumber."};
 }
 if(venue==4){
  if(item==1)return {@"Cali Gold BBQ Bacon Sandwich",@"Crispy chicken, bacon, slaw and dill pickles,",@"with mayo and Cali Gold BBQ sauce."};
  return {@"10-Piece Chicken Nuggets",@"Ten crispy chicken nuggets with two dips,",@"served on a paper-lined tray."};
 }
 if(venue==3){
  if(item==1)return {@"French Onion Soup",@"Mushroom broth, slow-cooked onions,",@"croutons and gratinéed Gruyère."};
  return {@"Hanger Steak Frites",@"Creekstone hanger steak with chimichurri",@"and house-cut French fries."};
 }
 if(venue==1){
  if(item==1)return {@"Duck Fat 271 Burger",@"Beef, Gruyère, caramelized onions, arugula",@"and garlic aioli on brioche, with LU potatoes."};
  return {@"Berry French Toast",@"Griddled brioche with strawberries, blueberries,",@"powdered sugar and maple syrup."};
 }
 if(item==1)return {@"Crispy Mushroom Bao",@"Maitake in tempura with cucumber, carrot pickles,",@"cabbage, sesame, cilantro and sriracha."};
 return {@"Green Forest Pizza",@"Broccolini, mushrooms, arugula, chimichurri,",@"smoked cream and coconut mozzarella."};
}
