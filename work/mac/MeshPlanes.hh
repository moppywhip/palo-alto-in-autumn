#pragma once
#include <cstdint>
#include <cstddef>
#include <cstring>

// Byte planes put similar exponents, colour components and high index
// bytes together. Predict on the original 32-bit words, never floats.
// Modulo arithmetic keeps every bit, including negative zero and NaNs.
namespace MeshPlanes {
enum class Mode { Bytes, Delta, Zigzag };

template<unsigned stride=1,Mode mode=Mode::Zigzag>
inline void encode(uint8_t* dst,const void* input,size_t n){
 auto src=static_cast<const uint8_t*>(input);
 uint32_t prev=0;
 for(size_t j=0;j<n;j++){
  uint32_t word;
  memcpy(&word,src+j*stride*4,4);
  uint32_t code=word;
  if constexpr(mode!=Mode::Bytes){
   code-=prev;
   prev=word;
   if constexpr(mode==Mode::Zigzag)code=(code<<1)^(0u-(code>>31));
  }
  dst[j]=code;
  dst[j+n]=code>>8;
  dst[j+2*n]=code>>16;
  dst[j+3*n]=code>>24;
 }
}

template<unsigned stride=1,Mode mode=Mode::Zigzag>
inline void decode(void* output,const uint8_t* src,size_t n){
 auto dst=static_cast<uint8_t*>(output);
 uint32_t prev=0;
 for(size_t j=0;j<n;j++){
  uint32_t code=uint32_t(src[j])|uint32_t(src[n+j])<<8|
                uint32_t(src[2*n+j])<<16|uint32_t(src[3*n+j])<<24;
  if constexpr(mode!=Mode::Bytes){
   if constexpr(mode==Mode::Zigzag)code=(code>>1)^(0u-(code&1u));
   code=prev+=code;
  }
  memcpy(dst+j*stride*4,&code,4);
 }
}

// Interleaved survey vertices and street light records are restored
// directly to their original row order without a second transpose.
template<unsigned width,Mode mode=Mode::Zigzag>
inline void encodeRows(uint8_t* dst,const uint8_t* rows,size_t n){
 for(unsigned k=0;k<width;k++)encode<width,mode>(dst+k*4*n,rows+k*4,n);
}
template<unsigned width,Mode mode=Mode::Zigzag>
inline void decodeRows(void* rows,const uint8_t* src,size_t n){
 for(unsigned k=0;k<width;k++)decode<width,mode>(static_cast<uint8_t*>(rows)+k*4,src+k*4*n,n);
}
}
