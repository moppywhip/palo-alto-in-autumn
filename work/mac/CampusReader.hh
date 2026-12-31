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
 c.runs.reserve(1100000);c.cells.reserve(160000);
 for(unsigned int i=0;i<survey.count;i++){
  auto tile=survey.tile(&c);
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
