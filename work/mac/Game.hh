#pragma once
#include "Renderer.hh"
#include "Audio.hh"
#include "Piano.hh"
#include "Journal.hh"
#include <bitset>
#import <GameController/GameController.h>
enum class Page {street,map,journal,places,photo,guide,about};
enum class Action {
 none,back,map,book,options,guide,cancel,bike,zoomIn,zoomOut,camera,shutter,mute,light,fullscreen,hide,steady,photos,places,
 route,jump,select,locate,fit,mapIn,mapOut,open,share,trash,reveal,pace,graphics,performance,angle,vol,level,time,reset,credits,
 nextPage,prevPage,streetView,viewSpot,rideTo,weather,lock,framerate,wind,perspective,directory,clearFilter,scope,seat,foodMenu,orderMeal,aperture,autoFocus,resolution,pressKey,octave,placeGroup
};
// Keyboard navigation and the labels on the map must share the same order.
// Preserve the original journal indices as new places are added.
struct PlaceShortcut {int code;char label;};
static constexpr PlaceShortcut shortcuts[]={{37,'L'},{9,'V'},{4,'H'},{0,'A'},{8,'C'},{13,'W'},{3,'F'},
 {17,'T'},{14,'E'},{32,'U'},{35,'P'},{11,'B'},{15,'R'},{2,'D'},{1,'S'},{34,'I'},{45,'N'},{40,'K'},{16,'Y'},{12,'Q'},{6,'Z'},{7,'X'}};
static constexpr PlaceShortcut campusKeys[]={{18,'1'},{19,'2'},{20,'3'},{21,'4'},{23,'5'},{22,'6'},
 {26,'7'},{28,'8'},{25,'9'},{29,'0'},{35,'P'},{31,'O'},{3,'F'},{5,'G'},{46,'M'},{15,'R'},
 {8,'C'},{17,'T'},{11,'B'},{0,'A'},{1,'S'},{2,'D'},{38,'J'}};
static constexpr int campusIndex=10+int(std::size(shortcuts));
static constexpr int placesPerGroup=16;
static constexpr int southIndex=campusIndex+placesPerGroup;
// Journal IDs and shortcuts stay in publication order. Keep additions
// with their own district on the map even when those IDs interleave.
static constexpr int cohoIndex=southIndex+6;
static bool campusStop(int i){return (i>=campusIndex&&i<southIndex)||i==cohoIndex;}
static int landmarkGroup(int i){return campusStop(i)?2:i/placesPerGroup;}
static NSString* mapKey(int i){
 if(i>=campusIndex&&i<campusIndex+int(std::size(campusKeys)))
  return [NSString stringWithFormat:@"⇧%c",campusKeys[i-campusIndex].label];
 if(i<10)return [NSString stringWithFormat:@"%d",(i+1)%10];
 if(i-10<(int)std::size(shortcuts))return [NSString stringWithFormat:@"%c",shortcuts[i-10].label];
 return @"·";
}
struct Button {
 NSRect rect;Action key;int tag=0;NSString* tip=nil;
};
struct Game {
 NSString* base,*root;
 City city;Renderer renderer;Audio audio;Piano piano;Journal journal;
 NSImage* paper=nil;
 NSArray *labels,*walkLine;
 NSRect mapSheet={},seneca={},bryant={},lowell={},evergreen={},oxford={},california={},platforms={};
 std::vector<NSRect> southernEnds;
 bool extended()const{return city.places.count>campusIndex;}
 float west()const{return std::min(extended()?-3184.f:-584.f,float(NSMinX(california)));}
 float east()const{return std::max(884.f,float(NSMaxX(seneca)));}
 bool inSeneca(float x,float z)const{
  return seneca.size.width>0&&x>=NSMinX(seneca)&&x<=NSMaxX(seneca)&&z>=NSMinY(seneca)&&z<=NSMaxY(seneca);
 }
 float south()const{
  float edge=extended()?2406.f:1453.f;
  for(auto r:southernEnds)edge=std::max(edge,float(NSMaxY(r)));
  return edge;
 }
 bool inSouth(float x,float z)const{
  auto inside=[&](NSRect r){
   return x>=NSMinX(r)&&x<=NSMaxX(r)&&z>=NSMinY(r)&&z<=NSMaxY(r);
  };
  if(bryant.size.height<=0)return false;
  if(inside(bryant)||(evergreen.size.height&&inside(evergreen))||(lowell.size.height&&inside(lowell))||inside(california)||(oxford.size.height&&inside(oxford)))return true;
  return std::any_of(southernEnds.begin(),southernEnds.end(),inside);
 }
 bool onSouthStreets()const{return inSouth(city.p.x,city.p.z);}
 int nearbySight()const{
  int found=-1;float best=std::numeric_limits<float>::max();
  for(int i=std::min(southIndex,int(city.places.count));i<int(city.targets.count);i++){
   NSDictionary* spot=city.targets[i];
   if(spot[@"room"])continue;
   float x=[spot[@"x"] floatValue],z=[spot[@"z"] floatValue];
   if(!inSouth(x,z)&&!inSeneca(x,z))continue;
   float d=hypotf(city.p.x-x,city.p.z-z);
   if(d<best){best=d;found=i;}
  }
  return found;
 }
 NSWindow* window=nil;
 Page page=Page::street;
 std::bitset<128> keyboard;
 bool third=true,bike=false,steady=false,hide=false,camera=false,shift=false,locked=false,shutter=false;
 bool diagnostics=false,mark=false,active=true,test=false,refresh=true,lockRequested=false,resetInput=false;
 int pace=1,destination=8,photoPage=0,prevCount=0,cap=60,resolution=0;
 int zoomLevel=1;
 double focusMarkUntil=0;
 bool directory=false,foodMenu=false;
 NSString* search=@"";
 int landmark=8,pageSize=9,placeGroup=0;
 int placeGroups()const{return (int(city.places.count)+placesPerGroup-1)/placesPerGroup;}
 std::vector<int> groupRows(int group)const{
  std::vector<int> rows;
  rows.reserve(placesPerGroup+1);
  for(int i=0;i<int(city.places.count);i++)
   if(group<0||landmarkGroup(i)==group)rows.push_back(i);
  return rows;
 }
 float wheelTravel=0;
 vector<int> matches;
 float fov=60,lookX=0,lookY=0;
 float3 marker={};
 float centerX=0,centerZ=0,mapZoom=1;
 float clock=5.f,elapsed=0.f,guideIntro=0;
 double graphicTime=0,gpuMs=0,fps=0,flashUntil=0,toastUntil=0,lessonUntil=0,changed=0;
 NSString *toastText=nil,*testViewLink=nil;
 int skipped=0;
 float movePadX=0,movePadZ=0,lookPadX=0,lookPadY=0;
 bool padRun=false,usingPad=false;
 uint32_t padKeys=0;
 NSRect mapFrame={};
 vector<Button> controls;
 enum class Scope {all,doors,sights};
 Scope scope=Scope::all;
 struct SearchEntry {int index;NSString *name,*terms;bool door,duplicate;};
 vector<SearchEntry> entries;
 static constexpr float lens[6]={.74f,1.f,1.5f,2.f,3.f,5.f};
 Game(GPU device,NSString* folder,NSString* saves,bool testing=false):
  base(folder),root(saves),city(device,folder),renderer(device,city),journal(saves),test(testing){
  audio.silent=testing;
  NSDictionary* guide=parseJSON(readFile(folder,@"guide.json"));
  labels=guide[@"lines"];walkLine=guide[@"walk"];
  NSArray* paperSize=guide[@"mapSheet"];
  mapSheet=NSMakeRect([paperSize[0] doubleValue],[paperSize[1] doubleValue],
                     [paperSize[2] doubleValue],[paperSize[3] doubleValue]);
  auto area=[](NSArray* bounds){
   if(bounds.count!=4)return NSZeroRect;
   double x=[bounds[0] doubleValue],z=[bounds[1] doubleValue];
   return NSMakeRect(x,z,[bounds[2] doubleValue]-x,[bounds[3] doubleValue]-z);
  };
  seneca=area(guide[@"seneca"]);bryant=area(guide[@"bryant"]);oxford=area(guide[@"oxford"]);california=area(guide[@"california"]);
  evergreen=area(guide[@"evergreen"]);lowell=area(guide[@"lowell"]);platforms=area(guide[@"platforms"]);
  southernEnds.clear();
  for(NSArray* bounds in guide[@"southernEnds"])southernEnds.push_back(area(bounds));
  if(southernEnds.empty()&&platforms.size.height>0)southernEnds={platforms,area(guide[@"grant"])};
  if([device.name containsString:@"M5 Pro"]||[device.name containsString:@"M5 Max"])renderer.setQuality(3);
  if(!testing)readSettings();
  city.p.fov=fov;
  city.go(0);
  clock=5.f;
  prevCount=(int)journal.seen.count;
  lessonUntil=seconds()+13;
  resetMap();
  changed=seconds();
 }
 void readSettings(){
  NSDictionary* p=[NSDictionary dictionaryWithContentsOfFile:path(root,@"Preferences.plist")];if(!p)return;
  renderer.light([p[@"light"] intValue]&3);
  int saved=std::clamp([p[@"quality"] intValue],0,3);
  // Existing users on the target Mac who played on the old top setting
  // get Cinema once. From then on every manual choice is retained.
  if(p[@"quality"]&&(p[@"graphicsVersion"]||saved!=2||renderer.quality!=3))renderer.setQuality(saved);
  if(p[@"fov"])fov=std::clamp([p[@"fov"] floatValue],46.f,86.f);
  if(p[@"third"])third=[p[@"third"] boolValue];
  steady=[p[@"steady"] boolValue];
  audio.muted=[p[@"muted"] boolValue];
  if(p[@"vol"])audio.volume=sat([p[@"vol"] floatValue]);
  if(p[@"pace"])pace=std::clamp([p[@"pace"] intValue],0,2);
  if(p[@"resolution"])resolution=std::clamp([p[@"resolution"] intValue],0,2);
  if(p[@"hz"])cap=[p[@"hz"] intValue]==120?120:60;
 }
 void save(){
  if(test)return;
  [@{@"light":@(renderer.mode),@"quality":@(renderer.quality),@"graphicsVersion":@2,@"fov":@(fov),@"steady":@(steady),@"third":@(third),@"muted":@(audio.muted),
     @"vol":@(audio.volume),@"pace":@(pace),@"hz":@(cap),@"resolution":@(resolution)} writeToFile:path(root,@"Preferences.plist") atomically:YES];
 }
 // Keep the display, HUD and photo journal at full backing resolution.
 // Use a pixel budget so changing the aspect ratio has a predictable cost.
 std::pair<int,int> renderSize(int w,int h)const{
  if(camera||shutter||resolution==2||w<640||h<480)return {w,h};
  const int q=renderer.quality;
  const double pixels=resolution==1?2140000.:q>=3?1470000.:q==2?2070000.:q==1?1780000.:1140000.;
  double scale=std::clamp(sqrt(pixels/(w*double(h))),.5,1.);
  if(scale>=.96)return {w,h};
  return {int(ceil(w*scale)),int(ceil(h*scale))};
 }
 void resetMap(bool all=false){
  if(all&&bryant.size.height>0){
   mapZoom=1;centerX=(west()+east())*.5f;centerZ=(south()-863.f)*.5f;return;
  }
  if(onSouthStreets()||inSeneca(city.p.x,city.p.z)){
   mapZoom=2.15f;centerX=city.p.x;centerZ=city.p.z;return;
  }
  if(!extended()){mapZoom=1;centerX=150;centerZ=295;return;}
  if(all){mapZoom=1;centerX=-1150;centerZ=771;return;}
  bool school=city.p.x< -440.f||(campusStop(city.goal)&&city.goal<city.places.count);
  mapZoom=school?1.31f:1.54f;
  centerX=school?-944:-442;
  centerZ=school?577:291;
 }
 void notice(NSString* s,double duration=2.67){
  toastText=s;toastUntil=seconds()+duration;refresh=true;
 }
 bool playing()const{return city.recital==2&&!camera&&!menu();}
 void releaseKeys(){piano.stop();renderer.pianoAction.fill(0);keyboard.reset();shift=false;lookX=lookY=0;movePadX=movePadZ=lookPadX=lookPadY=0;}
 // The map stays interactive while a compact installation draws streets
 // away from the opening view. Delay speculative work while typing.
 bool jumping=false;
 double prepareAt=0,nextProgress=0;
 void cancelJump(){
  jumping=false;
  prepareAt=0;
  city.discardDestination();
 }
 void jump(){
  if(jumping){cancelJump();return;}
  if(directory&&matches.empty())return;
  city.stageDestination(destination,renderer.quality);
  if(city.destinationReady()){go(destination);return;}
  jumping=true;prepareAt=0;nextProgress=0;
 }
 void mapStep(){
  double now=seconds();
  if(jumping){
   if(city.destinationReady()){go(destination);return;}
   if(now>nextProgress){nextProgress=now+.082;refresh=true;}
  }else if(prepareAt&&now>prepareAt){
   prepareAt=0;
   city.stageDestination(destination,renderer.quality);
  }
 }
 void panel(Page next){
  cancelJump();
  page=next;controls.clear();refresh=true;resetInput=true;releaseKeys();
  if(page!=Page::street){lockRequested=false;lessonUntil=0;toastUntil=0;}
  if(page==Page::map){
   bool resume=directory&&destination==city.goal&&resultIndex()<matches.size();
   bool south=onSouthStreets()||inSeneca(city.p.x,city.p.z);
   int nearby=city.goal<0&&south?nearbySight():-1;
   if(city.goal>=0)destination=city.goal;
   else if(nearby>=0)destination=nearby;
   else destination=extended()&&!south&&city.p.x< -440.f?campusIndex:8;
   resetMap();
   directory=resume||destination>=city.places.count;
   if(!resume)scope=Scope::all;
   if(directory){
    filter(resume?search:@"",destination);
    // Explore has a tighter zoom for a search result. When opening on
    // the street keep the walker in frame and Return on the local stop.
    if(nearby>=0)resetMap();
   }else landmark=destination;
  }
  if(page==Page::journal){photoPage=0;mark=false;}
 }
 bool menu()const{return page!=Page::street;}
 float desiredFov()const{
  if(!camera)return fov;
  return atan(tanf(radians(60)*.5f)/lens[zoomLevel])*114.59156f;
 }
 void cameraMode(bool value){
  if(city.recital==2)releaseKeys();
  camera=value;lessonUntil=0;lockRequested=false;renderer.history=false;
  focusMarkUntil=toastUntil=0;
  if(value){
   const bool portrait=city.atTable()&&city.third;
   zoomLevel=city.atTable()&&city.served&&!portrait?2:1;
   if(portrait)city.p.fov=60.f;
   if(city.atTable()){foodMenu=false;if(!portrait)city.plate();}
   renderer.lens.automatic();
   renderer.lens.select(city.atTable()&&city.served?1:0);
  }else{
   if(city.atTable())city.p.fov=fov;
   renderer.lens.stop();
  }
  refresh=true;
 }
 void focusAt(float x,float y){
  if(!camera||menu()||locked)return;
  renderer.lens.lock({std::clamp(x,0.f,1.f),std::clamp(y,0.f,1.f)});
  focusMarkUntil=seconds()+1.35;refresh=true;
 }
 // Landmarks appear in both layers. Selecting one from the results must
 // keep the current search and the tab's keyboard bindings intact.
 void select(int i){
  if(i<0||i>=city.targets.count)return;
  if(!directory&&i>=city.places.count){scope=Scope::all;filter(@"",i);return;}
  if(directory&&std::find(matches.begin(),matches.end(),i)==matches.end())return;
  if(i!=destination)cancelJump();
  if(!jumping&&page==Page::map&&city.compact)prepareAt=seconds()+.212;
  destination=i;refresh=true;
  if(!directory){
   if(landmarkGroup(i)==3&&landmarkGroup(landmark)!=3){
    centerX=-293;centerZ=2472;mapZoom=2.15f;
   }else if(campusStop(i)&&!campusStop(landmark)&&(mapZoom<=1.65f||landmarkGroup(landmark)==3)){
    centerX=-1175;centerZ=520;mapZoom=1.55f;
   }
   landmark=i;
  }
  NSDictionary* t=city.targets[i];
  float px=[t[@"x"] floatValue],pz=[t[@"z"] floatValue];
  if(directory&&scale()<.86f){mapZoom=1.41f/std::max(fitScale(),.043f);centerX=px;centerZ=pz;}
  else if(fabsf(px-centerX)*scale()>mapFrame.size.width*.41f||fabsf(pz-centerZ)*scale()>mapFrame.size.height*.39f){
   centerX=px;centerZ=pz;
  }
 }
 static NSString* simplified(NSString* s){
  auto plain=[s stringByFoldingWithOptions:NSDiacriticInsensitiveSearch|NSCaseInsensitiveSearch locale:[NSLocale localeWithLocaleIdentifier:@"en_US"]];
  return [[plain componentsSeparatedByCharactersInSet:NSCharacterSet.alphanumericCharacterSet.invertedSet] componentsJoinedByString:@""];
 }
 // Fold accents and punctuation once. Each journal stop keeps its
 // own ID in Sights. When the same shop also has an entry, All takes
 // the visitor to its door and accepts both address descriptions.
 void indexDirectory(){
  if(!entries.empty())return;
  auto doors=[NSMutableDictionary<NSString*,NSNumber*> dictionary];
  for(int i=0;i<int(city.targets.count);i++){
   NSDictionary* p=city.targets[i];
   NSString* name=simplified(p[@"name"]);
   NSString* terms=[@[simplified(p[@"street"]),simplified(p[@"short"]),simplified(p[@"aliases"]?:@"")] componentsJoinedByString:@" "];
   bool door=p[@"room"]!=nil;
   entries.push_back({i,name,terms,door,false});
   if(door)doors[name]=@(i);
  }
  for(auto& r:entries)if(!r.door&&doors[r.name]){
   r.duplicate=true;
   auto& entry=entries[[doors[r.name] intValue]];
   entry.terms=[NSString stringWithFormat:@"%@ %@",entry.terms,r.terms];
  }
  std::sort(entries.begin(),entries.end(),[&](auto& a,auto& b){
   return [city.targets[a.index][@"name"] localizedStandardCompare:city.targets[b.index][@"name"]]==NSOrderedAscending;
  });
 }
 void filter(NSString* query,int preferred=-1){
  cancelJump();indexDirectory();
  directory=true;search=query;matches.clear();wheelTravel=0;refresh=true;
  NSString* needle=simplified(query);
  vector<int> byAddress;
  bool found=false;
  for(const auto& r:entries){
   if(scope==Scope::doors&&!r.door)continue;
   if(scope==Scope::sights&&r.door)continue;
   if(scope==Scope::all&&r.duplicate)continue;
   if(!needle.length||[r.name containsString:needle])matches.push_back(r.index);
   else if([r.terms containsString:needle])byAddress.push_back(r.index);
   else continue;
   if(r.index==preferred)found=true;
  }
  matches.insert(matches.end(),byAddress.begin(),byAddress.end());
  if(!matches.empty())select(found?preferred:matches.front());
 }
 int resultIndex()const{
  return int(std::find(matches.begin(),matches.end(),destination)-matches.begin());
 }
 int offset(int steps)const{
  int count=directory?int(matches.size()):int(city.places.count);
  if(!count)return -1;
  int i=((directory?resultIndex():destination)+steps%count+count)%count;
  return directory?matches[i]:i;
 }
 void go(int i){
  if(i<0||i>=city.targets.count)return;
  if(camera)cameraMode(false);
  city.discardDestination(true);
  city.go(i);renderer.invalidate();
  city.p.fov=fov;
  destination=i;panel(Page::street);hide=false;
  notice(city.targets[i][@"name"]);
 }
 void walk(int i){
  if(camera)cameraMode(false);
  destination=i;panel(Page::street);hide=false;
  int result=city.guide(i);
  if(result==0)notice(@"Move onto the sidewalk to start the walk");
  else if(result==2)notice(@"Paused  ·  G resumes the walk");
  else{notice([NSString stringWithFormat:@"To %@  ·  Drag to look around",city.targets[i][@"short"]],3.04);guideIntro=elapsed;}
 }
 void zoom(float factor,float dx=0,float dz=0){
  float fit=fitScale();
  if(fit<.001f)return;
  float s=1/(fit*mapZoom);
  mapZoom=std::clamp(mapZoom*factor,.962f,extended()?64.f:26.f);
  float next=1/(fit*mapZoom);
  centerX=std::clamp(centerX+dx*(s-next),west(),east());centerZ=std::clamp(centerZ+dz*(s-next),-863.f,south());
  refresh=true;
 }
 float fitScale()const{
  return std::min(((float)mapFrame.size.width-42)/(east()-west()),((float)mapFrame.size.height-40)/(south()+863.f));
 }
 float scale()const{return mapZoom*fitScale();}
 void action(Action key,int tag=0){
  using A=Action;using P=Page;
  refresh=true;lessonUntil=0;
  switch(key){
   case A::back:
    if(page==P::photo)panel(P::journal);
    else if(page==P::about)panel(P::guide);
    else if(menu())panel(P::street);
    else if(locked||lockRequested)lockRequested=false;
    else if(camera)cameraMode(false);
    else if(city.atTable()&&foodMenu)foodMenu=false;
    else if(city.seated){releaseKeys();city.sit();foodMenu=false;renderer.history=false;}
    else if(hide)hide=false;
    else panel(P::guide);
    break;
   case A::map:panel(page==P::map?P::street:P::map);break;
   case A::book:panel(page==P::journal||page==P::places||page==P::photo?P::street:P::journal);break;
   case A::options:panel(page==P::guide||page==P::about?P::street:P::guide);break;
   case A::credits:panel(P::about);break;
   case A::guide:walk(city.goal>=0?city.goal:8);break;
   case A::foodMenu:
    if(!menu()&&city.atTable()&&(!city.dish||city.served)){
     if(camera)cameraMode(false);
     foodMenu=!foodMenu;lockRequested=false;toastUntil=0;hide=false;
    }
    break;
   case A::orderMeal:
    if(!menu()&&city.atTable()&&foodMenu&&city.order(tag)){
     foodMenu=false;toastUntil=0;releaseKeys();renderer.history=false;
    }
    break;
   case A::octave:
    if(playing())piano.transpose(tag);
    break;
   case A::seat:
    if(!menu()&&(city.seated||city.auditorium||city.bench||city.restaurant||city.platform)){
     bike=false;
     if(camera)cameraMode(false);
     releaseKeys();renderer.history=false;
     foodMenu=false;toastUntil=0;
     if(city.platform>=3&&!city.boarding&&!city.seated){
      city.waitForCaltrain(clock);
      notice(@"Caltrain approaching     ·     Walk through an open door",4.35);
      break;
     }
     if(city.sit()){
      if(city.recital==2){
       lockRequested=false;hide=false;piano.octave=4;
      }else if(city.trainCar){
       lockRequested=false;hide=false;
      }else if(city.shuttle){
       lockRequested=false;hide=false;
       notice(@"Drag to look around     ·     E for the outside view",3.63);
      }else if(city.atTable()){
       lockRequested=false;hide=false;foodMenu=!city.dish;
      }else notice(city.bench?@"E to change view     ·     Q or walk to stand up":@"Q or walk to stand up",2.91);
     }
    }
    break;
   case A::cancel:city.stop();notice(@"Free walk");break;
   case A::bike:
    if(city.shuttle>=3){notice(@"Step onto the platform before cycling");break;}
    if(city.church){notice(@"On foot  ·  Memorial Church");break;}
    if(city.tower!=City::outside){notice(@"On foot  ·  Hoover Tower");break;}
    if(city.recital==2)releaseKeys();
    if(camera&&city.atTable())cameraMode(false);
    if(city.seated){city.sit();foodMenu=false;}
    bike=!bike;notice(bike?@"Bicycle  ·  Shift to pedal faster":@"On foot");break;
   case A::zoomIn:case A::zoomOut:
    if(page==P::map){zoom(key==A::zoomIn?1.42f:1/1.42f);break;}
    if(menu())break;
    if(!camera)cameraMode(true);
    zoomLevel=std::clamp(zoomLevel+(key==A::zoomIn?1:-1),0,5);break;
   case A::perspective:
    if(!menu()){
     if(city.shuttle){
      if(camera)cameraMode(false);
      city.coachView();renderer.history=false;
      break;
     }
     if(city.recital==2){
      city.pianoView();renderer.history=false;lockRequested=false;
      break;
     }
     if(city.atTable()){
      city.tableView();foodMenu=false;renderer.history=false;
      if(camera){
       renderer.lens.automatic();focusMarkUntil=0;
       zoomLevel=city.third||!city.served?1:2;
       city.p.fov=desiredFov();
      }
      break;
     }
     if(city.seated&&!city.bench)city.sit();else if(camera)cameraMode(false);else third=!third;
     renderer.history=false;
     notice(third?@"Third person":@"First person",1.376);
     save();
    }
    break;
   case A::camera:if(!menu())cameraMode(!camera);break;
   case A::aperture:
    if(camera&&!menu())renderer.lens.select(tag);
    break;
   case A::autoFocus:
    if(camera&&!menu()){
     renderer.lens.automatic();focusMarkUntil=seconds()+1.03;
    }
    break;
   case A::streetView:{
    if(menu())break;
    lockRequested=false;releaseKeys();resetInput=true;
    const auto& p=city.p;
    float aspect=renderer.height>0?float(renderer.width)/renderer.height:1.55f;
    auto url=[[city.game invokeMethod:@"panorama" withArguments:@[@(p.x),@(p.z),@(p.a),@(p.b),@(p.fov),@(aspect)]] toString];
    if(test){testViewLink=url;break;}
    if(![url hasPrefix:@"https://www.google.com/maps/@?api=1&map_action=pano&viewpoint="]||
       ![NSWorkspace.sharedWorkspace openURL:[NSURL URLWithString:url]])notice(@"Couldn’t open Google Street View");
    break;
   }
   case A::shutter:
    if(menu())break;
    shutter=true;audio.click();flashUntil=seconds()+.214;break;
   case A::mute:audio.muted=!audio.muted;if(!audio.muted&&audio.volume<=.01f)audio.volume=.66f;audio.reset();save();break;
   case A::light:case A::time:
    renderer.light(key==A::light?(renderer.mode+1)%4:tag&3);
    if(!menu())notice(timesOfDay[renderer.mode].name,1.46);
    save();break;
   case A::fullscreen:lockRequested=false;[window toggleFullScreen:nil];break;
   case A::hide:hide=!hide;toastUntil=0;break;
   case A::steady:steady=tag;save();break;
   case A::photos:panel(P::journal);break;
   case A::places:
    if(page!=P::places){
     int subject=city.subject;
     if(subject<0||subject>=city.places.count)subject=landmark;
     placeGroup=std::clamp(landmarkGroup(subject),0,placeGroups()-1);
    }
    panel(P::places);break;
   case A::placeGroup:
    if(page==P::places)placeGroup=(tag+placeGroups())%placeGroups();
    break;
   case A::directory:
    if(directory){directory=false;resetMap();select(landmark);}
    else{scope=Scope::all;filter(@"",city.goal);}
    break;
   case A::scope:
    scope=Scope(tag);filter(search,destination);break;
   case A::clearFilter:filter(@"",destination);break;
   case A::route:if(!directory||!matches.empty())walk(destination);break;
   case A::jump:jump();break;
   case A::select:select(tag);break;
   case A::viewSpot:panel(P::map);directory=false;select(tag);
    centerX=[city.places[tag][@"x"] floatValue];centerZ=[city.places[tag][@"z"] floatValue];mapZoom=4.f;break;
   case A::locate:centerX=city.p.x;centerZ=city.p.z;mapZoom=1.6f/std::max(fitScale(),.043f);break;
   case A::fit:resetMap(true);break;
   case A::mapIn:zoom(1.442f);break;
   case A::mapOut:zoom(1/1.442f);break;
   case A::open:
    if(tag>=0&&tag<journal.entries.count){journal.selected=journal.entries[tag][@"name"];panel(P::photo);}
    break;
   case A::share:if(!test)journal.saveAs();break;
   case A::trash:if(!test&&journal.remove())panel(P::journal);break;
   case A::reveal:
    if(!test)[NSWorkspace.sharedWorkspace openURL:[NSURL fileURLWithPath:journal.folder]];break;
   case A::prevPage:photoPage=std::max(0,photoPage-1);break;
   case A::nextPage:if((photoPage+1)*6<journal.entries.count)photoPage++;break;
   case A::pace:pace=tag;save();break;
   case A::graphics:renderer.setQuality(tag);save();break;
   case A::framerate:cap=tag;save();break;
   case A::resolution:resolution=std::clamp(tag,0,2);save();break;
   case A::performance:diagnostics=tag;break;
   case A::angle:fov=std::clamp(fov+tag,46.f,86.f);save();break;
   case A::vol:audio.volume=sat(audio.volume+.1f*tag);audio.muted=audio.volume<.02f;audio.reset();save();break;
   case A::reset:bike=false;go(0);lessonUntil=seconds()+9;break;
   case A::lock:if(!menu()){lockRequested=!lockRequested;if(lockRequested)notice(@"Mouse look  ·  Esc to release",1.96);}break;
   default:break;
  }
 }
 void pad(float dt){
  movePadX=movePadZ=lookPadX=lookPadY=0;padRun=false;
  auto controller=GCController.current.extendedGamepad;
  if(!controller)return;
  auto stick=[](float x){return std::copysign(sat((fabsf(x)-.135f)/.865f),x);};
  movePadX=stick(controller.leftThumbstick.xAxis.value);
  movePadZ=stick(controller.leftThumbstick.yAxis.value);
  lookPadX=stick(controller.rightThumbstick.xAxis.value);
  lookPadY=stick(controller.rightThumbstick.yAxis.value);
  padRun=controller.leftTrigger.isPressed||controller.leftThumbstickButton.isPressed;
  usingPad=usingPad||movePadX||movePadZ||lookPadX||lookPadY;
  uint32_t bits=0;int i=0;
  auto one=[&](bool held,Action a,int tag=0){
   uint32_t mask=1<<i++;if(!held)return;
   bits|=mask;
   if(!(mask&padKeys))action(a,tag);
  };
  one(controller.buttonMenu.isPressed,Action::map);
  one(controller.buttonB.isPressed,Action::back);
  bool dining=!menu()&&city.atTable();
  bool pick=dining&&foodMenu;
  one(controller.buttonA.isPressed,page==Page::map?Action::jump:menu()?Action::back:pick?Action::orderMeal:(city.seated||city.auditorium||city.bench||city.restaurant||city.platform)?Action::seat:Action::guide,1);
  one(controller.buttonX.isPressed,page==Page::map?Action::route:pick?Action::orderMeal:dining?Action::foodMenu:Action::bike,2);
  one(controller.buttonY.isPressed,Action::camera);
  one(controller.rightThumbstickButton.isPressed,Action::perspective);
  one(controller.rightTrigger.isPressed,Action::shutter);
  one(controller.rightShoulder.isPressed,Action::light);
  one(controller.leftShoulder.isPressed,Action::book);
  one(controller.dpad.left.isPressed,Action::placeGroup,placeGroup-1);
  one(controller.dpad.right.isPressed,Action::placeGroup,placeGroup+1);
  one(controller.dpad.up.isPressed,page==Page::map?Action::select:Action::zoomIn,offset(-1));
  one(controller.dpad.down.isPressed,page==Page::map?Action::select:Action::zoomOut,offset(1));
  padKeys=bits;
 }
 void step(float dt){
  if(!active&&!test)return;
  pad(dt);
  if(page==Page::map)mapStep();
  if(menu()){audio.update(city,bike,true,clock);return;}
  auto key=[&](int v){return float(keyboard[v]);};
  float x=key(2)-key(0)+movePadX,z=key(13)+key(126)-key(1)-key(125)+movePadZ;
  float len=std::max(1.f,hypotf(x,z));
  float da=lookX+((key(124)-key(123))*1.756f+lookPadX*2.2f)*dt;
  float db=lookY+((key(15)-key(9))*1.214f+lookPadY*1.77f)*dt;
  lookX=lookY=0;
  // Dismount a dining seat before stepping back into the aisle. A
  // close focus lock on a plate would blur the entire street.
  if((x||z)&&camera&&city.atTable())cameraMode(false);
  float rate=camera?sat(1.17f/lens[zoomLevel]):1.f;
  city.p.fov+=(desiredFov()-city.p.fov)*(1-expf(-dt*18));
  int flags=bike+2*steady+4*(shift||padRun)+8*camera+16*third;
  auto& p=city.p;
  int oldsubject=city.subject,oldgoal=city.goal;
  NSString* where=city.where;
  bool sitting=city.seated,bench=city.bench;
  int platform=city.platform,ride=city.shuttle,stop=city.atPlatform;
  int car=city.trainCar,seat=city.windowSeat;
  bool door=city.atTrainDoor;
  NSString* floor=city.trainLevel;
  bool open=city.boarding;
  int room=city.auditorium,venue=city.restaurant,recital=city.recital;
  bool served=city.served;
  if(recital==2||city.fingering)city.pianoKeys(playing()?piano.gesture():0);
  city.tick(dt,x/len,z/len,da*rate,db*rate,flags,pace);
  if(bike&&(city.tower!=City::outside||city.church||city.shuttle)){bike=false;refresh=true;}
  if(platform!=city.platform||ride!=city.shuttle||stop!=city.atPlatform||open!=city.boarding)refresh=true;
  if(car!=city.trainCar||seat!=city.windowSeat||door!=city.atTrainDoor||![floor isEqualToString:city.trainLevel])refresh=true;
  if(recital==2||city.recital==2||piano.engine||piano.failed){
   if(playing()&&active&&!test&&!audio.muted&&!audio.paused&&!audio.silent)piano.start(audio.volume);
   else if(piano.engine||piano.failed)piano.stop();
  }
  if(city.recital==2)piano.move(dt,renderer.pianoAction);
  if(recital!=city.recital&&city.recital!=2)renderer.pianoAction.fill(0);
  if(recital!=city.recital||room!=city.auditorium||bench!=city.bench||venue!=city.restaurant||served!=city.served)refresh=true;
  if(city.served&&!served)audio.serve();
  if(!city.atTable())foodMenu=false;
  if(sitting!=city.seated){refresh=true;renderer.history=false;toastUntil=0;}
  if(city.arrival>=0)notice([@"Arrived at " stringByAppendingString:city.targets[city.arrival][@"name"]],4.4);
  if(city.notice.length)notice(city.notice);
  if(oldsubject!=city.subject||oldgoal!=city.goal||![where isEqualToString:city.where])refresh=true;
  if(x||z||da||db)changed=seconds();
  if((x||z)&&lessonUntil>0)lessonUntil=std::min(lessonUntil,seconds()+2.9);
  audio.update(city,bike,false,clock);
  elapsed+=dt;clock+=dt;renderer.wind=!steady;
 }
};
