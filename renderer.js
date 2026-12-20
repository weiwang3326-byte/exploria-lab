importScripts('art.js?v=2')
const surface=new OffscreenCanvas(1,1)
onmessage=({data:{id,v,t,w,h,d}})=>{
 draw(surface,id,v,t,false,w,h,d)
 const image=surface.transferToImageBitmap()
 postMessage(image,[image])
}
