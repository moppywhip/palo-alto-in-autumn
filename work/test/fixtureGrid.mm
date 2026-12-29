// sh mac/compile test/fixtureGrid.mm -o build/fixture-test
#include "../mac/FixtureGrid.hh"
int main(int argc,char** argv){
 @autoreleasepool{
  NSString* file=argc>1?[NSString stringWithUTF8String:argv[1]]:@"build/ready/fixtures.bin";
  NSMutableData* raw=[NSMutableData dataWithContentsOfFile:file];
  auto data=static_cast<uint32_t*>(raw.mutableBytes);
  auto n=raw.length/4;
  if(!validFixtureGrid(data,n)||validFixtureGrid(data,n-1)||validFixtureGrid(nullptr,n))return 1;
  auto bad=[&](size_t i){
   auto valid=data[i];data[i]=UINT32_MAX;
   bool rejected=!validFixtureGrid(data,n);
   data[i]=valid;
   return rejected;
  };
  for(size_t i=0;i<16;i++)if(i!=2&&i!=3&&!bad(i))return 2;
  for(size_t i:{size_t(16),size_t(17),size_t(data[6]),size_t(data[7])+9,size_t(data[7])+11,
               size_t(data[8]),size_t(data[8])+1,size_t(data[9])})if(!bad(i))return 3;
  const size_t masks=data[10]+size_t(8)*data[12];
  if(masks<n){
   size_t ring=masks+data[13];
   if(!bad(masks)||!bad(ring)||!bad(ring+1)||!bad(n-1))return 7;
  }
  NSString* front=[file.stringByDeletingLastPathComponent stringByAppendingPathComponent:@"windows.bin"];
  NSMutableData* glass=[NSMutableData dataWithContentsOfFile:front];
  auto grid=static_cast<uint32_t*>(glass.mutableBytes);
  size_t count=glass.length/4;
  if(!validFrontGrid(grid,count)||validFrontGrid(grid,count-1)||validFrontGrid(nullptr,count))return 4;
  auto invalid=[&](size_t i){
   auto value=grid[i];grid[i]=UINT32_MAX;
   bool rejected=!validFrontGrid(grid,count);
   grid[i]=value;
   return rejected;
  };
  for(size_t i=0;i<12;i++)if(i!=2&&i!=3&&!invalid(i))return 5;
  for(size_t i:{size_t(12),size_t(13),size_t(grid[6]),size_t(grid[7])+3,size_t(grid[7])+5})
   if(!invalid(i))return 6;
  printf("%u openings, %u window light references, %u peak\n",grid[9],grid[8],grid[10]);
  printf("%u venues, %u lamps, %u samples, %u light references\n",data[11],data[12],data[13],data[14]);
 }
 return 0;
}
