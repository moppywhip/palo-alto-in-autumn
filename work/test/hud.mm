#include "../mac/Hud.hh"
static void draw(Game& g,int w,int h,NSString* name){
 @autoreleasepool{
  auto img=[[NSBitmapImageRep alloc]initWithBitmapDataPlanes:nullptr pixelsWide:w pixelsHigh:h bitsPerSample:8 samplesPerPixel:4 hasAlpha:YES isPlanar:NO colorSpaceName:NSDeviceRGBColorSpace bytesPerRow:0 bitsPerPixel:0];
  auto context=[NSGraphicsContext graphicsContextWithBitmapImageRep:img];
  [NSGraphicsContext saveGraphicsState];
  NSGraphicsContext.currentContext=[NSGraphicsContext graphicsContextWithCGContext:context.CGContext flipped:YES];
  NSRect view=ui::box(0,0,w,h);
  auto trans=[NSAffineTransform transform];[trans translateXBy:0 yBy:h];[trans scaleXBy:1 yBy:-1];[trans concat];
  ui::image([[NSImage alloc]initWithContentsOfFile:@"test/preflight.png"],view,true);
  ui::Hud(g,view,ui::pt(-100,-100)).draw();
  [NSGraphicsContext restoreGraphicsState];
  [[img representationUsingType:NSBitmapImageFileTypePNG properties:@{}] writeToFile:path(@"test",[name stringByAppendingString:@".png"]) atomically:YES];
 }
}
int main(){
 @autoreleasepool{
  [NSApplication sharedApplication];
  GPU d=MTLCreateSystemDefaultDevice();
  if(!d)return 2;
  Game g(d,@"build/ready",@"build/temporary",true);
  g.paper=[[NSImage alloc]initWithContentsOfFile:@"build/ready/paper.png"];
  draw(g,1440,900,@"hud");
  g.action(Action::map);draw(g,1440,900,@"hudMap");
  if(g.city.places.count>southIndex){
   g.action(Action::select,southIndex);draw(g,890,566,@"hudSouth");
   g.action(Action::select,southIndex+4);draw(g,1440,900,@"hudSherman");
   g.action(Action::select,southIndex+5);draw(g,890,566,@"hudOdori");
  }
  g.action(Action::select,23);draw(g,890,566,@"hudSmallMap");
  draw(g,1760,1100,@"hudTallMap");
  if(g.city.compact){
   g.city.async();
   g.action(Action::jump);
   if(g.jumping){
    draw(g,890,566,@"hudBuilding");
    g.action(Action::jump);
   }
  }
  g.action(Action::directory);draw(g,1440,900,@"hudShops");
  g.filter(@"books");draw(g,890,566,@"hudClosest");
  g.filter(@"225lincoln");draw(g,890,566,@"hudAddress");
  g.filter(@"addison");draw(g,1440,900,@"hudAddison");
  g.action(Action::scope,int(Game::Scope::sights));g.filter(@"");draw(g,890,566,@"hudSights");
  g.filter(@"stanford");draw(g,1440,900,@"hudSightsCampus");
  g.action(Action::scope,int(Game::Scope::all));
  g.filter(@"Town");draw(g,1440,900,@"hudVillage");
  g.filter(@"University");draw(g,890,566,@"hudUniversity");
  g.filter(@"abcxyz");draw(g,890,566,@"hudNone");
  g.action(Action::book);draw(g,1100,692,@"hudBook");
  g.action(Action::places);draw(g,931,600,@"hudPlaces");
  draw(g,890,566,@"hudSmallPlaces");draw(g,1880,1130,@"hudTallPlaces");
  for(int i=0;i<g.placeGroups();i++){
   g.action(Action::placeGroup,i);
   draw(g,890,566,[NSString stringWithFormat:@"hudPlaces%d",i]);
   int expected=std::min(placesPerGroup,int(g.city.places.count)-i*placesPerGroup),shown=0;
   for(const auto& b:g.controls)if(b.key==Action::viewSpot){
    if(b.tag/placesPerGroup!=i||b.rect.size.height<36||NSMaxY(b.rect)>566)return 3;
    shown++;
   }
   if(shown!=expected)return 4;
  }
  g.action(Action::options);draw(g,1120,700,@"hudGuide");
  g.action(Action::back);g.action(Action::camera);draw(g,1280,800,@"hudCamera");
 }
}
