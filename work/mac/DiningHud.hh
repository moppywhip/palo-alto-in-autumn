// Included inside ui::Hud to share its native font metrics and hit boxes.
 void restaurantMark(double x,double y,C color,C paper,bool seed){
  if(!seed){
   circle(x,y,27.5,paper,color,1.2);circle(x,y,24.7,paper,color,.7);
   label(@"LOCAL",box(x-22,y-19.4,44,10.8),bold(7.35),color,0,1.21);
   label(@"271",box(x-23,y-12,46,24.5),sans(19,NSFontWeightHeavy),color,0,-.76);
   label(@"UNION",box(x-22,y+8.89,44,10.8),bold(7.35),color,0,1.12);
   for(int d:{-1,1})circle(x+19*d,y,1.22,color);
   return;
  }
  // A fan of leaves cut from a single curved stem.
  auto sprig=[&](double a,double b,double reach,int d){
   auto p=[NSBezierPath bezierPath];
   [p moveToPoint:pt(a,b)];
   [p curveToPoint:pt(a+reach*.566*d,b-reach) controlPoint1:pt(a+.44*reach*d,b-.105*reach) controlPoint2:pt(a+.67*reach*d,b-.477*reach)];
   [p curveToPoint:pt(a,b) controlPoint1:pt(a+.111*reach*d,b-.874*reach) controlPoint2:pt(a-.082*reach*d,b-.494*reach)];
   [color setFill];[p fill];
   line(pt(a+.053*reach*d,b-.075*reach),pt(a+.418*reach*d,b-.708*reach),paper,.63);
  };
  line(pt(x,y+22),pt(x,y-11),color,1.36);
  for(int d:{-1,1}){
   sprig(x+d*1.45,y+17.9,24.51,d);
   sprig(x+d*1.45,y+1.23,16.2,d);
   circle(x+17*d,y+8.26,1.75,color);
   circle(x+19*d,y+4,1.08,color);
  }
  sprig(x-.5,y-9,17,1);
 }
 // Echo the sun and indigo waves on the wall above the booths.
 void odoriMark(double x,double y,C sea,C paper,C sun){
  circle(x,y-5,21,sun);
  auto waves=[&](double top,C c,double width){
   auto p=[NSBezierPath bezierPath];
   [p moveToPoint:pt(x-49,top)];
   for(int j=0;j<4;j++){
    const double u=x-49+24.5*j;
    [p curveToPoint:pt(u+24.5,top) controlPoint1:pt(u+10,top-11) controlPoint2:pt(u+14,top+11)];
   }
   [c setStroke];[p setLineWidth:width];[p stroke];
  };
  for(int j=0;j<3;j++){
   waves(y+6+j*6,paper,5.8);
   waves(y+6+j*6,sea,2.35);
  }
  circle(x-22,y-5,1.94,sea);circle(x-27,y-2,1.26,sea);
 }
 void diningCard(){
  const bool seed=city.restaurant==2,zola=city.restaurant==3,star=city.restaurant==4,sushi=city.restaurant==5,coho=city.restaurant==6;
  C stock=ink(seed?0xf7f2dc:0xfff9ed),dye=ink(seed?0x265b49:0x253f40);
  C accent=ink(seed?0x9a4f25:0x874525),hair=ink(seed?0x878d64:0xb59d78,.58);
  if(zola){stock=ink(0xf3ebd9);dye=ink(0x24433c);accent=ink(0x76522d);hair=ink(0xae8452,.7);}
  if(coho){stock=ink(0xf9efda);dye=ink(0x832726);accent=ink(0x5c3224);hair=ink(0xad7642,.62);}
  if(sushi){stock=ink(0xfff7e7);dye=ink(0x1b3658);accent=ink(0xa83f2d);hair=ink(0x345b76,.51);}
  if(star){stock=ink(0xfffdf4);dye=ink(0x25221e);accent=ink(0x834606);hair=ink(0xe8a916,.78);}
  const double W=369,H=410,x=w<980?20:34,y=std::max(16.,(h-H)*.409);
  Rect card=box(x,y,W,H);
  save();soften(28,9,.388);fill(card,seed?19:6,stock);restore();
  hit(card,A::none);
  fill(inset(card,7,7),seed?14:3,NSColor.clearColor,hair,.828);
  if(!seed&&!star)fill(inset(card,10,10),2,NSColor.clearColor,hair,.471);
  if(star){
   // Carry the diagonal stripes of the tray liner onto the menu.
   const auto gold=ink(0xffc430);
   for(double top:{y+8,y+389}){
    save();NSRectClip(box(x+8,top,W-16,13));
    for(double k=x-8;k<x+W;k+=21)line(pt(k,top+19),pt(k+24,top-5),gold,9);
    restore();
   }
   fill(box(mx(card)-92,y+42,184,55),3,gold);
   auto type=[NSFont fontWithName:@"AvenirNext-Heavy" size:39]?:sans(38,NSFontWeightBlack);
   label(@"Starbird",box(x+25,y+39,W-50,58),type,dye,0,-1.64);
   label(@"2515 EL CAMINO REAL",box(x+10,y+106,W-20,21),bold(10.32),dye,0,1.882);
  }
  auto corner=box(nx(card)-52,y+16,37,37);
  if(hit(corner,A::foodMenu,0,@"Put down the menu   Return"))circle(mx(corner),my(corner),14.3,pale);
  icon(@"xmark",mx(corner),my(corner),11.75,dye);
  if(coho){
   // Little red espresso cup above the café name. Keep the upper right
   // clear of the dismiss button at both HUD scales.
   const double X=mx(card),Y=y+54;
   circle(X+16,Y-2,9.82,dye);
   circle(X+16,Y-2,6.14,stock);
   fill(box(X-17,Y-13,33,24),9,dye);
   fill(box(X-17,Y-13,33,11),1,dye);
   fill(box(X-25,Y+13,50,3),1.5,dye);
   for(int d:{-1,0,1}){
    auto p=NSBezierPath.bezierPath;
    const double a=X+d*8;
    [p moveToPoint:pt(a,Y-18)];
    [p curveToPoint:pt(a+1,Y-31) controlPoint1:pt(a+6,Y-23) controlPoint2:pt(a-5,Y-25)];
    [p setLineWidth:1.45];[accent setStroke];[p stroke];
   }
  }else if(sushi)odoriMark(mx(card),y+51,dye,stock,ink(0xc85439));
  else if(zola){
   // Restrained house lettering between two fine brass rules.
   auto hand=[NSFont fontWithName:@"SnellRoundhand-Bold" size:49]?:title(43,true);
   label(@"Zola",box(x+32,y+17,W-64,60),hand,dye);
   for(int s:{-1,1}){
    line(pt(mx(card)+s*77,y+54),pt(mx(card)+s*132,y+54),hair,.85);
    circle(mx(card)+s*69,y+54,1.804,accent);
   }
  }else if(!star)restaurantMark(mx(card),y+48,dye,stock,seed);
  auto face=seed?title(30):[NSFont fontWithName:@"AvenirNextCondensed-DemiBold" size:25]?:bold(23);
  if(zola)face=title(23,true);
  if(sushi)face=title(26);
  if(coho)face=title(32,true);
  if(!star)label(coho?@"CoHo":sushi?@"Odori Sushi":zola?@"Dîner":seed?@"Wildseed":@"LOCAL UNION",box(x+15,y+75,W-30,39),face,dye,0,seed?.19:2.56);
  if(!star)label(coho?@"TRESIDDER   ·   STANFORD":sushi?@"2111 EL CAMINO REAL":zola?@"585 BRYANT STREET":seed?@"TOWN & COUNTRY VILLAGE":@"271 UNIVERSITY AVENUE",box(x+10,y+112,W-20,18),bold(9.39),accent,0,1.714);
  auto divider=[&](double Y){
   line(pt(x+24,Y),pt(mx(card)-9,Y),hair,.76);line(pt(mx(card)+9,Y),pt(nx(card)-24,Y),hair,.76);
   circle(mx(card),Y,1.898,accent);
  };
  divider(y+142);
  for(int k:{1,2}){
   const auto dish=mealName(city.restaurant,k);
   auto choice=box(x+16,y+151+(k-1)*97,W-32,92);
   bool hovering=hit(choice,A::orderMeal,k);
   if(hovering)fill(choice,9,ink(star?0xffedb6:sushi?0xf2e3cc:seed?0xe3e8ce:0xf2e7d5));
   double X=choice.origin.x+12,L=choice.origin.y;
   circle(X+11,L+20,11.64,star?ink(0xffc430):hovering?accent:dye);
   NSString *mark=game.usingPad?(k==1?@"A":@"X"):(k==1?@"1":@"2");
   label(mark,box(X,L+9,22,22),bold(12),star?dye:stock);
   label(dish.name,box(X+34,L+4,W-121,31),star?sans(16,NSFontWeightBold):title(19.383),dye,-1,-.231);
   if(coho)label(k==1?@"12.75":@"8.00",box(nx(choice)-79,L+5,62,29),title(16),accent,1);
   else if(sushi)label(k==1?@"17.25":@"25.95",box(nx(choice)-82,L+5,65,29),title(16.3),accent,1);
   else if(zola)label(k==1?@"16":@"44",box(nx(choice)-55,L+5,39,29),title(17.55),accent,1);
   else icon(@"arrow.up.right",nx(choice)-22,L+20,12,hovering?accent:dye);
   label(dish.first,box(X,L+37,W-52,20),sans(13.365),ink(0x494536),-1);
   label(dish.second,box(X,L+56,W-52,20),sans(13.365),ink(0x494536),-1);
  }
  divider(y+350);
  label(game.usingPad?@"Choose a plate with A or X":@"Click a dish or press 1 or 2 to order",box(x+10,y+356,W-20,star?30:35),star?bold(13.13):title(14.2,true),accent);
 }
 void dinner(){
  if(game.hide)return;
  const bool picking=game.foodMenu,kitchen=city.dish&&!city.served;
  const double X=w<980?21:32,Y=h-X-20.5;
  gradient(box(0,h-104,w,104),ink(0x170f05,0),ink(0x170f05,.34));
  if(picking)diningCard();
  else{
   gradient(box(0,0,w,111),ink(0x1e190d,.593),ink(0x160e06,0));
   save();soften(5,2,.86);
   NSString *place=diningRoom(city.restaurant);
   NSString *titleText=city.dish?mealName(city.restaurant,city.dish).name:place;
   NSString *tag=kitchen?@"On the way":city.served?place:city.tableLocation;
   eyebrow(tag,box(X+2,X-4,w-235,18),gold);
   label(titleText,box(X,X+12,w-222,33),title(25),white,-1,-.27);
   restore();
  }
  roundButton(w-X-19,X+19,@"photo.on.rectangle.angled",A::book,@"Photo journal   J");
  roundButton(w-X-67,X+19,@"person.crop.square",A::perspective,@"Change view   E");
  roundButton(w-X-115,X+19,@"sun.max",A::light,@"Change the light   T");
  auto chip=[&](double x,double width,NSString* s,NSString* shortcut,A a,bool ivory=false){
   auto b=box(x,Y-20.5,width,41);
   bool hot=hit(b,a);
   glass(b,21,ivory,hot);
   double k=shortcut.length>1?48:21;
   key(shortcut,x+11+k*.5,Y,ivory,k);
   label(s,box(x+19+k,Y-14,width-k-25,28),bold(12.9),ivory?dark:cream,-1);
  };
  chip(X,115,@"Stand up",@"Q",A::seat);
  if(!kitchen)chip(X+123,picking?163:128,picking?@"Put away":@"Menu",@"Return",A::foodMenu,!picking&&!city.dish);
  chip(w-X-286,112,@"Camera",@"C",A::camera);
  chip(w-X-166,166,@"Save photo",@"Space",A::shutter,true);
 }
