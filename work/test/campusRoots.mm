// Offline checks for stacked walks and the plant survey. Use the game
// contact radius and keep the last step, including on switchbacks.
#include "../mac/CampusReader.hh"

struct Visits {
 CampusWalk& w;
 int steps=0,trips=0;
 static float2 local(float x,float z,float a,float2 p){
  return float2{x,z}+p.x*float2{cosf(a),sinf(a)}+p.y*float2{-sinf(a),cosf(a)};
 }
 static void check(bool ok,const char* msg,float2 at,float y){
  if(ok)return;
  fprintf(stderr,"%s at %.4f %.4f, height %.4f\n",msg,at.x,at.y,y);
  throw std::runtime_error("Campus floor regression");
 }
 struct Waypoint {float x,z;};
 void both(std::initializer_list<Waypoint> path,float2 base,float yaw,float low,float high,float drop=.288f,float start=CampusWalk::missing){
  vector<float2> points;
  for(auto q:path)points.push_back(local(base.x,base.y,yaw,float2{q.x,q.z}));
  for(int direction=0;direction<2;direction++){
   // Alternate a 60 Hz walking pace and longer steps under load.
   for(float pace:{.03f,.112f}){
    float y=start;
    for(size_t i=1;i<points.size();i++){
     float2 a=points[i-1],b=points[i];
     int n=std::max(1,int(ceilf(length(b-a)/pace)));
     for(int k=0;k<=n;k++){
      auto p=a+(b-a)*(float(k)/n);
      float next=w.grade(p.x,p.y,y);
      check(next>=low&&next<=high,"Wrong floor",p,next);
      check(y==CampusWalk::missing||(next<y+.288f&&y-next<drop),"Jump between levels",p,next);
      check(!w.solid(p.x,p.y,next,.286f),"Walk obstructed",p,next);
      y=next;
      steps++;
     }
    }
    trips++;
   }
   std::reverse(points.begin(),points.end());
  }
 }
 void palmCrossings(){
  // Both sidewalks up Palm and the shared middle. Sweep the whole
  // opening on foot, including where the two street meshes meet.
  const float2 origin={-1968.68675f,693.45f};
  const float yaw=-.408504f;
  for(int i:{0,1})for(int band=-7;band<=7;band++){
   float x=(i?644.636f:529.83f)+band*.196f;
   float slope=i?.042f:-.021f;
   float prior=CampusWalk::missing;
   for(int k=0;k<=1310;k++){
    float z=-14.f+k*.02f;
    auto p=local(origin.x,origin.y,yaw,{x+z*slope,z});
    int code;
    float y=w.grade(p.x,p.y,prior,&code);
    check(y>1.35f&&y<2.50f&&code!=4,"Gap in Palm crossing",p,y);
    check(!k||fabsf(y-prior)<.026f,"Raised curb in Palm crossing",p,y);
    check(!w.solid(p.x,p.y,y,.286f),"Blocked Palm crossing",p,y);
    prior=y;
    steps++;
   }
   trips++;
  }
  for(float z:{-13.456f,11.21f})
   both({{635.f,z},{663.f,z}},origin,yaw,1.21f,1.94f,.072f);
 }
 void bing(){
  // The door line and the acoustic chamber have different bearings.
  // Test the separate leaves, then the actual floor mesh in both
  // directions. A hairline cap across the lift once blocked the stage.
  // There used to be a drop onto turf between the upper step and the
  // ticket windows. Check the whole approach, the automatic side door
  // and the service corridor underneath the north overhang.
  const float2 plaza={-1281.7f,640.75f};
  const float entry=1.161635f;
  both({{-42.295f,-6.688f},{-42.4f,-14.902f},{-41.768f,-16.216f},{-40.692f,-18.949f},
        {-38.742f,-20.334f},{-37.298f,-20.795f}},
       plaza,entry,1.811f,1.905f,.053f);
  both({{-39.05f,-22.832f},{-38.198f,-20.05f},{-37.782f,-18.903f},{-37.559f,-18.133f},
        {-37.183f,-17.129f},{-35.26f,-15.527f},{-31.24f,-15.866f},{-30.72f,-20.311f}},
       plaza,entry,1.811f,1.905f,.053f);
  both({{-31.928f,-19.2f},{-29.316f,-18.573f},{-24.211f,-19.688f},{-18.398f,-20.219f},
        {-16.55f,-22.57f},{-3.14f,-22.664f},{15.03f,-22.449f},{24.121f,-21.773f},
        {28.79f,-19.51f},{29.511f,-16.137f},{29.714f,-12.301f},{31.527f,-9.429f},
        {32.241f,-5.131f},{33.648f,3.528f},{34.207f,8.991f}},
       plaza,entry,1.88f,1.905f,.031f);
  both({{-60.f,2.08f},{-44.595f,2.08f},{-36.68f,2.08f},{-34.82f,3.371f},
        {-32.584f,5.78f},{-28.76f,6.911f},{-24.923f,5.391f}},
       plaza,entry,1.421f,1.905f,.135f);
  both({{-43.882f,1.81f},{-43.595f,9.191f},{-43.373f,13.992f},{-41.621f,15.435f},
        {-41.889f,19.892f},{-43.651f,21.83f},{-43.132f,28.33f},{-39.483f,32.812f},
        {-34.317f,33.953f},{-28.171f,34.272f}},
       plaza,entry,1.811f,1.905f,.053f);
  both({{-33.131f,11.703f},{-33.45f,23.693f},{-32.322f,27.614f},{-22.983f,27.818f},
        {-18.821f,26.963f},{-5.83f,25.835f},{7.46f,24.732f}},
       plaza,entry,1.88f,1.905f,.031f);
  for(int i=-3;i<=3;i++){
   float z=2.0746f+i*1.78785f;
   both({{-44.f,z},{-37.42f,z}},plaza,entry,1.81f,1.90f);
  }
  const float2 center={-1281.64338f,640.88152f};
  const float yaw=.951573f;
  both({{-37.17f,-5.804f},{-36.01f,-5.39f},{-35.87f,-.1f},{-36.05f,5.79f}},center,yaw,1.88f,1.91f);
  both({{-37.17f,-5.804f},{-36.05f,-5.79f}},center,yaw,1.88f,1.91f);
  for(float s:{-1.f,1.f}){
   both({{-36.05f,s*5.79f},{-33.89f,s*10.773f},{-29.25f,s*14.305f},{-23.64f,s*17.121f},
         {-19.845f,s*18.184f},{-16.85f,s*18.914f},{-15.5f,s*15.49f},{-15.774f,s*11.891f},{-15.616f,s*9.019f},{-14.88f,s*9.114f}},
         center,yaw,1.88f,2.01f);
   both({{-15.04f,s*9.121f},{-13.76f,s*9.121f},{-10.22f,s*9.064f},{-6.41f,s*9.498f},
         {-3.93f,s*10.77f},{-2.83f,s*11.24f},{-.537f,s*11.182f},{.631f,s*10.718f},
         {.567f,s*8.29f},{.52f,s*4.707f},{.24f,0.f}},center,yaw,-2.25f,1.91f,.17f);
   both({{-15.59f,s*7.21f},{-19.749f,s*6.582f}},center,yaw,1.88f,4.08f,.18f);
   both({{-.748f,s*5.115f},{-7.53f,s*5.115f}},center,yaw,-2.25f,-1.39f,.18f);
   both({{21.59f,s*16.697f},{20.3f,s*15.12f},{19.982f,s*13.75f},{18.969f,s*12.54f},
         {17.008f,s*11.f}},center,yaw,1.88f,1.91f);
   // Climb into each side terrace, then follow the cross-aisle
   // to the stairs at the far end, behind the orchestra.
   both({{-14.526f,s*14.64f},{-12.333f,s*15.36f},{-11.f,s*16.063f},{-7.91f,s*16.59f},
         {-5.173f,s*17.447f},{-4.493f,s*17.519f},{.481f,s*16.815f},
         {5.89f,s*16.287f},{12.811f,s*15.04f},{16.753f,s*13.318f}},center,yaw,1.88f,4.4f);
   both({{-2.26f,s*12.933f},{-3.26f,s*14.493f},{-3.864f,s*16.107f}},center,yaw,1.88f,4.4f);
   both({{2.427f,s*10.77f},{2.818f,s*15.002f}},center,yaw,1.88f,4.4f);
   both({{10.5f,s*9.849f},{10.759f,s*10.423f},{11.406f,s*12.064f},{12.01f,s*13.716f}},
         center,yaw,1.88f,4.4f);
   both({{-.15f,s*4.71f},{2.f,s*1.89f},{3.6f,s*2.67f},{5.699f,s*2.236f},
         {9.039f,s*1.764f},{12.634f,s*.731f}},center,yaw,-2.13f,-1.38f,.19f);
  }
  both({{2.868f,-2.5f},{1.773f,-2.4f},{1.647f,.941f},{2.087f,1.83f},{3.677f,2.193f},
        {4.251f,1.288f},{4.349f,-1.464f},{3.653f,-2.261f},{2.868f,-2.5f}},
        center,yaw,-2.13f,-2.11f);
 }
 void run(){
  bing();
  palmCrossings();
  const float2 garden={-2146.345,442.22};
  float a=-.406213;
  both({{-21,0},{21,0}},garden,a,11.02,11.99);
  int crowns=0;
  for(auto& t:w.trunks){
   float2 q=local(0,0,-a,t.origin.xz-garden);
   if(fabsf(q.x)>11.5f||fabsf(q.y)>8.6f||t.crown<1.99f||!t.family)continue;
   check(fabsf(q.y)-t.crown>1.94f,"Tree reaches the bridge",t.origin.xz,t.origin.y);
   crowns++;
  }
  check(crowns==5,"Missing garden trees",garden,crowns);
  for(float x:{-12.33f,0.f,10.27f}){
   both({{x,-8.4},{x,7.05}},garden,a,6.89,6.929);
  }
  both({{20,-9.92},{.1,-9.92},{.1,-7.12}},garden,a,6.86,12.);
  both({{20,8.48},{-14.03,8.48},{-14.03,10.17},{15.44,10.17}},garden,a,6.86,12.);
  // Follow the splayed end of the south tunnel out onto the field.
  both({{43,94},{43,81},{38,70},{33,64},{26,55}},
       float2{-792.72012,819.41048},atan2f(19.411539f,114.904349f),-10.32,-9.44);
  // From the public path through both doorways to the terrace.
  both({{32.18,34.89},{23.48,34.73},{16.89,22.93},{16.12,21.58},
        {9.12,17.39},{8.436,16.108},{7.22,14.03},{7.29,12.45},
        {8.04,10.4},{9.41,7.81},{9.27,5.75},{7.699,5.384},
        {7.029,5.289},{6.352,5.305},{5.686,5.43},{5.05,5.661},
        {4.459,5.992},{3.93,6.415},{3.477,6.918},{3.111,7.488},
        {2.843,8.11},{2.679,8.767},{2.624,9.442},{2.55,9.835},
        {0.78,9.617},{-0.79,9.4},{-2.62,9.32},{-4.15,8.23},
        {-3,4.12},{-11.65,4.75},{-18.6,4.81},{-18.45,-8.56},
        {-8.66,-8.44}},
       float2{-2453,925},-.552,16.4,21.9);
  const float2 hoover={-1696.246852f,874.962832f};
  constexpr float towerYaw=-1.98602152f;
  // Keep the upper deck on its own level. Do a full circuit, with
  // excursions to all eight sills and contact with their iron grilles.
  const float2 gallery=local(hoover.x,hoover.y,towerYaw,{-1.283f,-22.677f});
  constexpr float deck=65.5393f;
  both({{0,4.41},{3.24,3.19},{4.33,0},{3.25,-3.23},{0,-4.44},
        {-3.286,-3.216},{-4.313,0},{-3.181,3.207},{0,4.41}},
       gallery,towerYaw,deck-.012f,deck+.012f,.04f,deck);
  for(int side=0;side<8;side++){
   float yaw=towerYaw+side*M_PI_4;
   both({{0,4.465},{0,6.394}},gallery,yaw,deck-.012f,deck+.012f,.04f,deck);
   for(float x:{-.625f,0.f,.625f}){
    bool bar=false;
    for(float d=6.45f;d<=7.31f;d+=.079f){
     auto q=local(gallery.x,gallery.y,yaw,{x,d});
     bar|=w.solid(q.x,q.y,deck,.286f);
    }
    check(bar,"Open edge at bell grille",gallery,deck);
   }
  }
  // At the tower, the first riser must be climbable off centre. The
  // camera and a fresh spawn also need the correct tread without a
  // prior height from the preceding step.
  for(float x:{-.98f,-.51f,-.361f,.355f,.56f,1.f}){
   both({{x,35.f},{x,.478f}},hoover,towerYaw,3.94,6.06,.159);
   for(float z=-.29f;z<29.444f;z+=.043f){
    auto p=local(hoover.x,hoover.y,towerYaw,{x,z});
    int finish=0;
    float h=w.grade(p.x,p.y,CampusWalk::missing,&finish);
    check(finish!=4,"Grass on the Hoover walk",p,h);
    if(z<1.391f)check(fabsf(h-6.045f)<.012f,"Hoover landing",p,h);
    if(z>4.068f&&z<5.53f)check(fabsf(h-5.005f)<.012f,"Hoover intermediate landing",p,h);
   }
  }
  for(float x:{-.356f,.356f}){
   both({{x,33.f},{x,-2.f},{0,-10.75f},{0,-16.8f}},hoover,towerYaw,3.94,6.06,.159);
  }
  // The main entrance, the turn beyond the rotunda and the car
  // floor line up with the doorway under the bells 59.49 m above.
  both({{-.458,-.027},{-.458,-3.96},{0,-8.45},{0,-15.445},{-3.358,-18.689},
        {-3.358,-22.677}},hoover,towerYaw,6.032f,6.078f,.02f,6.045f);
  both({{-2.075,0},{-2.075,2.893},{0,4.478}},
       gallery,towerYaw,deck-.013f,deck+.038f,.02f,deck);
  for(float z:{1.3f,2.32f,3.82f,4.95f,5.99f,6.68f}){
   auto p=local(hoover.x,hoover.y,towerYaw,{0.f,z});
   float h=w.grade(p.x,p.y);
   check(w.solid(p.x,p.y,h,.286f),"Missing centre railing",p,h);
  }
  for(float d:{-1.f,1.f}){
   both({{d*2.55f,7.99f},{d*2.55f,4.837f}},hoover,towerYaw,4.30,5.04,.159);
   both({{d*5.83f,7.99f},{d*5.83f,1.6f}},hoover,towerYaw,4.30,5.04,.159);
  }
  both({{-5.83f,7.65f},{5.83f,7.65f}},hoover,towerYaw,4.33,4.37,.05);
  both({{-10.4f,19.27f},{9.72f,19.27f}},hoover,towerYaw,4.05,4.35,.082);

  // The survey includes a second forecourt above part of the stone
  // stair. Approach the doors from each side and from the sculpture.
  const float2 cantor={-1443.273,273.151};
  const float facing=-.408504f;
  both({{-7.37,18.9},{-4.12,15.5},{-4.09,10.35},{3.12,10.35},
        {3.12,15.47},{-4.12,15.5}},cantor,facing,2.48,2.57);
  for(float u:{-5.69f,-3.65f,-1.f,1.f,3.65f,5.6f}){
   both({{u,11.35},{u,-5.44}},cantor,facing,2.48,4.91,.188);
   auto q=local(cantor.x,cantor.y,facing,{u,-5.44});
   float h=w.grade(q.x,q.y);
   check(fabsf(h-4.88f)<.03,"Wrong landing height",q,h);
  }
  for(float2 p:{float2{-1.694,12.71},float2{.87,12.71},float2{8.24,15.185}}){
   auto q=local(cantor.x,cantor.y,facing,p);
   float h=w.grade(q.x,q.y);
   check(w.solid(q.x,q.y,h,.286f),"Missing museum fixture",q,h);
  }
  // Both continuous Museum Way sidewalks, including the eight ramp
  // lips, and both travel lanes from the Palm path through Lomita.
  both({{-5.68,163.7},{-5.31,160.2},{-6.05,153},{-5.61,144.8},
        {-5.76,134},{-5.54,53.38},{-5.55,45.88},{-6.32,41.5},
        {-6.36,34.4},{-5.69,33.21},{-5.22,31.65},{-5.61,30.1},
        {-6.95,28.87},{-8.97,28.22}},
       cantor,facing,1.24,2.74,.067);
  both({{5.67,163.56},{5.84,159.4},{6.09,153},{6.23,144.2},
        {6.3,107},{6.26,52.6},{6.33,46.22},{6.46,40.24},
        {6.59,34.17},{5.921,33},{5.48,31.688},{5.99,30.22},
        {7.04,29.01},{8.96,28.27}},
       cantor,facing,1.24,2.74,.067);
  both({{2.21,168.1},{2.1,159.01},{2.46,112.1},{1.69,36.27},
        {1.74,24.44},{4.43,22.17},{29.89,22.07}},
       cantor,facing,1.24,2.74,.087);
  both({{-35.64,24.24},{-6.41,24.23},{-2.64,25.5},{-1.7,27.96},
        {-1.39,42},{-1,144.25},{-1.1,166.93}},
       cantor,facing,1.24,2.74,.087);
  // Follow the gravel path to the four concentric steps, pass between
  // the round seats and cross the short bridge between the cypresses.
  both({{-82.41,-12.84},{-64,-12.84},{-61.635,-13.18},{-61.49,-21.478},
        {-60.14,-23.41},{-60.25,-26.876},{-61.49,-27.92}},
       cantor,facing,2.52,3.27,.17);
  both({{-62.13,-9.527},{-60.226,-9.527},{-59.482,-10.33},
        {-59.514,-12.527},{-60.37,-12.733},{-61.28,-12.563}},
       cantor,facing,3.238,3.255,.02);
  both({{-61.49,-27.92},{-62.93,-31.89},{-51.2,-31.89}},
       cantor,facing,3.165,4.72,.18);
  // The path turns around the narrow planted strip before heading east.
  both({{-114.27,-35.829},{-110.53,-35.797},{-110.31,-31.64},{-97.45,-31.875}},
       cantor,facing,2.79,3.18,.046);
  // Through the cypress court, looping around both portrait heads and
  // The Walking Man, then between the west lawn and tall columns.
  both({{-107.5,-30.79},{-99,-30.79},{-91,-30.59},{-86.43,-30.42},
        {-80.225,-30.62},{-76.562,-31.367},{-72.91,-31.656},{-69.154,-30.62},
        {-64,-30.66}},
       cantor,facing,2.7,3.25,0.15);
  both({{-96,-30.11},{-92.5,-30.11},{-89.546,-30.125},{-91.1,-28.09},
        {-91.04,-26.511},{-92,-25.714},{-93.356,-26.322},{-93.524,-27.3},
        {-93.14,-29.39},{-92.51,-30.551},{-93.75,-31.659},{-93.623,-33.747},
        {-90.98,-33.646},{-90.772,-31.77},{-91.756,-30.049}},
       cantor,facing,2.85,3.25,0.04);
  both({{-77.996,-30.08},{-75.511,-31.023},{-74.447,-31.647},{-72.28,-31.621},
        {-71.308,-30.472},{-71.707,-28.566},{-73.674,-27.688},{-75.347,-28.78},
        {-76.18,-30.921}},
       cantor,facing,3.17,3.2,0.04);
  both({{-93.78,-7.56},{-96.32,-8.78},{-99.433,-9.22},{-101.419,-10.56},
        {-104.5,-15.702},{-107.34,-19.92}},
       cantor,facing,2.55,3.02,0.09);
  both({{-81.81,-14.773},{-83.55,-14.95},{-84.86,-15.55},{-85.021,-17.068},
        {-84.222,-17.55},{-82.564,-17.487},{-81.548,-16.75},{-81.734,-15.648}},
       cantor,facing,2.5,2.75,0.05);
  // Walk in from Lomita between the two versions of Meditation
  // and The Three Shades, then circle the group on the low slab.
  both({{-68.751,16.322},{-68.712,5.837},{-69.131,1.42},{-68.929,-3.323},
        {-70.52,-7.526},{-72.52,-10.823},{-101.48,-11.02}},
       cantor,facing,2.28,2.77,.09);
  both({{-70.08,14.04},{-71.34,10.36},{-74.86,10.35},{-75.17,8.929},
        {-74.86,7.49},{-71.34,7.51},{-70.32,10.08},{-70.08,14.04}},
       cantor,facing,2.39,2.59,.041);
  both({{-75.11,-3.09},{-71.656,-3.09},{-71.61,-.082},{-75.18,-.082},{-75.11,-3.09}},
       cantor,facing,2.49,2.67,.04);
  both({{-61.49,-19.706},{-61.42,-23.039},{-62.62,-24.402},{-62.62,-26.653},
        {-61.49,-27.92},{-64.394,-33.174},{-66.18,-30.79},{-70.06,-30.79}},
       cantor,facing,3.15,3.27,.08);
  // The gravel behind the Gates reaches the west window wall.
  both({{-51.5,-18},{-51.5,-6}},cantor,facing,2.34,2.79,.088);
  for(float2 p:{float2{-58.1,-11.29},float2{-59.93,-13.817},
                float2{-59.93,-8.451},float2{-65.1,-11.13}}){
   auto q=local(cantor.x,cantor.y,facing,p);
   check(w.solid(q.x,q.y,3.246f,.286f),"Missing bronze or seat",q,3.246);
  }
  for(float2 p:{float2{-73.27,8.82},float2{-67.36,1.63},float2{-66.09,9.52},
                float2{-73.36,-1.53},float2{-61.47,-25.62},float2{-66.52,-32.88},
                float2{-85.66,-2.52},float2{-79.33,1.79},float2{-88.28,-9.1},
                float2{-83.31,-16.72},float2{-97.86,-7.18},float2{-109.08,-19.86},
                float2{-73.23,-29.88},float2{-79.86,-32.92},float2{-81.79,-25.41},
                float2{-92.09,-32.45},float2{-92.25,-27.55}}){
   auto q=local(cantor.x,cantor.y,facing,p);
   float level=p.y< -21.f?3.185f:2.615f-.008f*fmaxf(p.y+7.f,0.f);
   if(p.x< -107.f)level=2.803f;
   else if(p.y< -21.f&&p.x< -90.f)level=3.03f;
   check(w.solid(q.x,q.y,level,.286f),"Missing plinth",q,level);
  }
  // The close camera must meet the narrow bronze figures above
  // their bases. It should still swing freely in the middle opening.
  auto sweep=[&](float v,float h){
   auto p=local(cantor.x,cantor.y,facing,{-61.5f,v});
   auto d=local(0,0,facing,{2.63f,0});
   return w.camera({p.x,h,p.y},{d.x,0,d.y});
  };
  for(float v:{-13.817f,-8.451f}){
   for(float y:{4.32f,4.573f,4.823f}){
    float f=sweep(v,y);
    check(f>.395f&&f<.883f,"Lens missed a cast",{-61.5f,v},f);
   }
  }
  check(sweep(-11.4f,4.46f)>.969f,"Lens cut short in the open aisle",cantor,4.46f);
  // Over the terraced lawn and the central aisle. The audience side
  // of each low retaining wall is a step. Check both stage stairways.
  const float2 frost={-1422.5845,771.0315};
  float yaw=-2.32491449f;
  for(float u:{-9.32f,0.f,9.f}){
   both({{u,96.3},{u,24.}},frost,yaw,-5.13,5.7,.400f);
  }
  both({{-13.83,29.},{-13.83,15.99},{-10,15.64},{10.23,15.64},
        {13.83,15.64},{13.83,29.}},frost,yaw,-5.13,-3.60);
  for(float2 q:{float2{-574,718},float2{-564,735}}){
   int code=0;float h=w.grade(q.x,q.y,CampusWalk::missing,&code);
   check(code==44,"Wrong surface in the event lot",q,h);
  }
  printf("%d walks, %d footsteps, ramps, bridge, ground level and parking checks passed\n",trips,steps);
 }
};
int main(int argc,char** argv){
 @autoreleasepool{try{
  NSString* base=argc>1?[NSString stringWithUTF8String:argv[1]]:@"build/ready";
  __attribute__((objc_precise_lifetime)) NSData* map=mapFile(base,@"campus.bin");
  CampusWalk world;loadSurvey(map,world);
  loadPlants(mapFile(base,@"grove.bin"),world);
  Visits check{world};
  check.run();
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
