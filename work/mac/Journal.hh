#pragma once
#include "Support.hh"
#include "Plates.hh"
#import <UniformTypeIdentifiers/UniformTypeIdentifiers.h>
// Each print and metadata file are independent. Clearing a journal item moves
// just that print to the Trash. The journal never contacts an online service.
struct Journal {
 NSString *folder;
 NSMutableArray<NSDictionary*> *entries=[NSMutableArray array];
 NSMutableIndexSet *seen=[NSMutableIndexSet indexSet];
 NSCache *images=[NSCache new];
 NSString *selected=nil;
 Journal(NSString* root){
  auto file=NSFileManager.defaultManager;
  folder=path(root,@"Photos");
  NSError* e=nil;
  [file createDirectoryAtPath:folder withIntermediateDirectories:YES attributes:nil error:&e];
  if(e)NSLog(@"Photo storage unavailable %@",e);
  NSArray* names=[[file contentsOfDirectoryAtPath:folder error:nil] sortedArrayUsingSelector:@selector(compare:)];
  for(NSString* name in names.reverseObjectEnumerator){
   if(![name.pathExtension isEqualToString:@"plist"])continue;
   auto item=[NSDictionary dictionaryWithContentsOfFile:path(folder,name)];
   if(item&&item[@"name"]&&[file fileExistsAtPath:path(folder,item[@"name"])])[entries addObject:item];
  }
  images.countLimit=24;count();
 }
 void count(){
  [seen removeAllIndexes];
  for(NSDictionary* entry in entries)if([entry[@"id"] intValue]>=0)[seen addIndex:[entry[@"id"] intValue]];
 }
 NSString* file(NSString* name){return path(folder,name);}
 NSString* sidecar(NSString* name){return file([name.stringByDeletingPathExtension stringByAppendingPathExtension:@"plist"]);}
 NSDictionary* selection(){
  for(NSDictionary* e in entries)if([selected isEqualToString:e[@"name"]])return e;
  return nil;
 }
 NSImage* photo(NSString* name,bool full=false){
  if(!name)return nil;
  NSString* key=full?name:[name stringByAppendingString:@"-mini"];
  NSImage* img=[images objectForKey:key];
  if(img)return img;
  auto url=[NSURL fileURLWithPath:file(name)];
  auto src=CGImageSourceCreateWithURL((__bridge CFURLRef)url,nullptr);
  if(!src)return nil;
  auto opt=@{(__bridge NSString*)kCGImageSourceCreateThumbnailFromImageAlways:@YES,
              (__bridge NSString*)kCGImageSourceThumbnailMaxPixelSize:full?@2560:@608,
              (__bridge NSString*)kCGImageSourceCreateThumbnailWithTransform:@YES};
  auto decoded=CGImageSourceCreateThumbnailAtIndex(src,0,(__bridge CFDictionaryRef)opt);
  CFRelease(src);if(!decoded)return nil;
  img=[[NSImage alloc]initWithCGImage:decoded size:NSZeroSize];CGImageRelease(decoded);
  if(img)[images setObject:img forKey:key];return img;
 }
 // Keep the walker location for the map and the actual camera for returning
 // to the same view. They diverge on a bike, a train and at outdoor tables.
 NSDictionary* metadata(const Renderer& r,float clock,int width,int height){
  City& c=r.city;
  const auto& eye=c.lens();
  NSString* time=timesOfDay[r.mode].name;
  NSString* where=c.subject>=0?c.places[c.subject][@"name"]:c.where;
  if(c.dishInFrame)where=[NSString stringWithFormat:@"%@ · %@",mealName(c.restaurant,c.dish).name,diningRoom(c.restaurant)];
  NSString* name=[NSString stringWithFormat:@"Palo Alto %.0f.jpg",NSDate.date.timeIntervalSince1970*1000];
  NSMutableDictionary *item=[@{@"name":name,@"id":@(c.subject),@"title":where,@"time":time,@"date":NSDate.date,
    @"x":@(c.p.x),@"z":@(c.p.z),@"a":@(eye.a),@"b":@(eye.b),@"fov":@(eye.fov),
    @"view":@{@"eye":@[@(eye.x),@(eye.y),@(eye.z)],@"clock":@(clock),
              @"width":@(width),@"height":@(height),@"light":@(r.mode),@"quality":@(r.quality),
              @"wind":@(r.wind),@"exposure":@(r.exposure),@"aperture":@(r.lens.aperture)}} mutableCopy];
  if(r.lens.held)item[@"focus"]=@[@(r.lens.point.x),@(r.lens.point.y)];
  // A nearby chair can offer a seat from the sidewalk. Only mark
  // prints made at the table. Leave the saved JPEG free of captions.
  if(c.atTable()&&c.tableLocation.length)item[@"seat"]=c.tableLocation;
  return item;
 }
 static NSString* caption(NSDictionary* item){
  NSString *seat=item[@"seat"];
  if(!seat.length)return item[@"time"];
  NSString *heading=[[[seat substringToIndex:1] uppercaseString] stringByAppendingString:[seat substringFromIndex:1]];
  return [NSString stringWithFormat:@"%@   ·   %@",heading,item[@"time"]];
 }
 bool add(NSDictionary* entry){
  NSString* name=entry[@"name"];
  if(![entry writeToFile:sidecar(name) atomically:YES])return false;
  [entries insertObject:entry atIndex:0];count();return true;
 }
 void saveAs(){
  if(!selected)return;
  auto dialog=[NSSavePanel savePanel];dialog.allowedContentTypes=@[UTTypeJPEG];
  dialog.nameFieldStringValue=[NSString stringWithFormat:@"%@ · %@.jpg",selection()[@"title"],caption(selection())];
  if([dialog runModal]==NSModalResponseOK){
   auto data=[NSData dataWithContentsOfFile:file(selected)];NSError* err=nil;
   if(![data writeToURL:dialog.URL options:NSDataWritingAtomic error:&err])[NSApp presentError:err];
  }
 }
 bool remove(){
  if(!selected)return false;
  auto alert=[NSAlert new];alert.messageText=@"Move this photo to the Trash?";
  alert.informativeText=@"You can restore the image from the Trash in Finder.";
  [alert addButtonWithTitle:@"Cancel"];[alert addButtonWithTitle:@"Move to Trash"];
  if([alert runModal]!=NSAlertSecondButtonReturn)return false;
  NSError* e=nil;auto mgr=NSFileManager.defaultManager;
  if(![mgr trashItemAtURL:[NSURL fileURLWithPath:file(selected)] resultingItemURL:nil error:&e]){[NSApp presentError:e];return false;}
  [mgr trashItemAtURL:[NSURL fileURLWithPath:sidecar(selected)] resultingItemURL:nil error:nil];
  [entries removeObject:selection()];[images removeAllObjects];selected=nil;count();return true;
 }
};
