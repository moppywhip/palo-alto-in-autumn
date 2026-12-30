#pragma once
// Offline access to the shipped survey for cartography, route planning
// and regression tests. Keep the mapped campus NSData alive for the walk.
#include "PlantData.hh"
#include "CampusRoute.hh"
#include "CampusParking.hh"
static NSData* mapFile(NSString* base,NSString* key){
 auto data=[NSData dataWithContentsOfFile:path(base,key) options:NSDataReadingMappedAlways error:nil];
 if(!data)fail([@"Missing " stringByAppendingString:key]);
 return data;
}
static void loadSurvey(NSData* data,CampusWalk& c){
 CampusData survey(data);
 c.surfaces.resize(survey.lines);
 memcpy(c.surfaces.data(),survey.materials,survey.lines*sizeof(CampusWalk::Surface));
 auto& src=survey.src;
 c.survey=data;
 if(uintptr_t(src.begin)%alignof(Vertex)){
  // A v1 archive could end its last image two bytes into a word.
  // Align a private copy once, only for these older offline surveys.
  c.survey=[NSData dataWithBytes:src.begin length:src.end-src.begin];
  src=SurveyCursor(c.survey);
 }
 c.runs.reserve(1100000);c.cells.reserve(160000);
 for(unsigned int i=0;i<survey.count;i++){
  auto tile=survey.tile();
  auto v=(const Vertex*)tile.vertices;
  auto index=(const uint32_t*)tile.indices;
  tile.validate(v,index,survey.lines);
  c.addFloor(v,index,tile.m);
 }
 src.finish();
}
static void loadPlants(NSData* data,CampusWalk& c){
 PlantData survey(data);
 for(size_t i=0;i<survey.count;i++){
  auto root=survey.plant(i);
  PlantData::trunk(c,root,survey.species[int(root.form.w)].shape);
 }
}
