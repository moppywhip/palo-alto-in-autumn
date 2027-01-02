#pragma once
#import <JavaScriptCore/JavaScriptCore.h>
#include <algorithm>
#include <array>
#include <cstring>
#include <vector>
#include <stdexcept>
#include <dispatch/dispatch.h>

// Validate length and type before copying a frame. Never keep the
// returned pointer across another JavaScriptCore call.
template<class T>static T* typedElements(JSValue* value,size_t count,JSTypedArrayType type){
 JSValueRef error=nullptr;
 auto c=value.context.JSGlobalContextRef;
 auto v=value.JSValueRef;
 if(!c||!v||JSValueGetTypedArrayType(c,v,&error)!=type||error)return nullptr;
 auto a=JSValueToObject(c,v,&error);
 if(!a||error||JSObjectGetTypedArrayLength(c,a,&error)<count||error)return nullptr;
 auto p=JSObjectGetTypedArrayBytesPtr(c,a,&error);
 return error?nullptr:static_cast<T*>(p);
}

// Each lane owns a VM, a dense input list and a private pose palette.
// Only the main scene owns actors, their order and their motion history.
// dispatch_apply joins all lanes before that scene is touched again.
class WalkingTeam {
 static constexpr int fields=11,stride=20*12,workers=3;
 struct Lane {
  JSValue *inputs=nil,*output=nil,*solve=nil;
  std::vector<float> result;
  bool ok=false;
  void load(NSString* source){
   auto vm=[JSContext new];
   [vm evaluateScript:source];
   auto api=vm[@"walks"];
   inputs=api[@"inputs"];output=api[@"output"];solve=api[@"solve"];
   ok=inputs.isObject&&output.isObject&&solve.isObject;
  }
  void run(const double* data,int n){
   ok=false;
   auto in=typedElements<double>(inputs,fields*n,kJSTypedArrayTypeFloat64Array);
   if(!in)return;
   memcpy(in,data,fields*n*sizeof(double));
   if([[solve callWithArguments:@[@(n)]] toInt32]!=n)return;
   auto out=typedElements<float>(output,stride*n,kJSTypedArrayTypeFloat32Array);
   if(!out)return;
   result.assign(out,out+stride*n);
   ok=true;
  }
 };
 std::array<Lane,workers> pool;
 std::vector<double> jobs;
 int groups=0;
 void check()const{
  for(int i=0;i<groups;i++)if(!pool[i].ok)throw std::runtime_error("Walking animation failed.");
 }
public:
 size_t count()const{return groups?jobs.size()/fields:0;}
 bool enabled()const{return pool[0].solve!=nil;}
 void load(NSString* source){
  // Compile during loading, before the first dense street comes into view.
  groups=workers;
  dispatch_apply(workers,dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0),^(size_t i){
   @autoreleasepool{pool[i].load(source);}
  });
  check();groups=0;
 }
 void solve(JSValue* rows,int count,int limit){
  groups=0;
  if(!count)return;
  if(count<0||count>limit/stride)throw std::runtime_error("Invalid pedestrian count.");
  // Never retain a JS pointer across calls into JavaScriptCore.
  auto data=typedElements<double>(rows,count*fields,kJSTypedArrayTypeFloat64Array);
  if(!data)throw std::runtime_error("Missing pedestrian motion.");
  jobs.assign(data,data+count*fields);
  int next=0;
  for(int i=0;i<count;i++){
   double key=jobs[i*fields],row=key<0?-key-1:key;
   if(!(row>=next&&row<=limit-stride*(key<0?2:1))||int(row)!=row||int(row)%12)
    throw std::runtime_error("Invalid pedestrian joint row.");
   next=int(row)+stride*(key<0?2:1);
  }
  groups=std::min(workers,1+count/24);
  if(groups==1)pool[0].run(jobs.data(),count);
  else dispatch_apply(groups,dispatch_get_global_queue(QOS_CLASS_USER_INTERACTIVE,0),^(size_t i){
   @autoreleasepool{
    int start=i*count/groups,end=(i+1)*count/groups;
    pool[i].run(jobs.data()+start*fields,end-start);
   }
  });
  check();
 }
 void write(float* dest)const{
  int i=0;
  for(int k=0;k<groups;k++){
   const auto& result=pool[k].result;
   for(size_t j=0;j<result.size();j+=stride,i++){
    int key=int(jobs[i*fields]);
    float* row=dest+(key<0?-key-1:key);
    // Walking uses the torso, limbs and face. Slot 15 belongs to a
    // held object or bike. Leave it as the serial walk solver found it.
    memcpy(row,result.data()+j,15*12*sizeof(float));
    memcpy(row+16*12,result.data()+j+16*12,4*12*sizeof(float));
    if(key<0)memcpy(row+stride,row,stride*sizeof(float));
   }
  }
 }
};
