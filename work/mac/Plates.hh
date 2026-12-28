#pragma once
// Stable labels for the illustrated menus, served dishes and photo journal.
struct PlateName {
 NSString *name,*first,*second;
};
static NSString *diningRoom(int venue){
 return venue==1?@"Local Union 271":@"Wildseed";
}
static PlateName mealName(int venue,int item){
 if(venue==1){
  if(item==1)return {@"The Local Duck Fat 271",@"Grass-fed beef, Gruyère, arugula and",@"garlic aioli on brioche. Pickles and potatoes."};
  return {@"Brioche French Toast",@"Griddled brioche with strawberries, blueberries,",@"powdered sugar and maple syrup."};
 }
 if(item==1)return {@"Crispy Mushroom Bao",@"Maitake in tempura with cucumber, carrot pickles,",@"cabbage, sesame, cilantro and sriracha."};
 return {@"Green Forest Pizza",@"Broccolini, mushrooms, arugula, chimichurri,",@"smoked cream and coconut mozzarella."};
}
