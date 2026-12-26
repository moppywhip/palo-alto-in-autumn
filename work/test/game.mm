#include "../mac/Game.hh"
int main(){@autoreleasepool {
 GPU d=MTLCreateSystemDefaultDevice();if(!d)return 2;
 Game g(d,@"build/ready",@"build/temporary",true);
 g.action(Action::map);g.action(Action::route);g.action(Action::bike);
 for(int i=0;i<15000&&g.city.guiding;i++){@autoreleasepool{g.step(.03);}}
 printf("Arrived %s %.1fm\n",g.city.where.UTF8String,g.city.p.walked);
 return g.city.p.x< -480?0:3;
}}
