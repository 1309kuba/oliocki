const C="budynki-v5",V="budynki-video";
const FILES=["./","./index.html","./manifest.json","./pomoc.js","./icon-192.png","./icon-512.png","./leaflet.js","./leaflet.css"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
async function video(req){
 const c=await caches.open(V),hit=await c.match(req.url);
 if(!hit)return fetch(req);
 const blob=await hit.blob(),size=blob.size,type=hit.headers.get("Content-Type")||"video/mp4",rg=req.headers.get("range");
 if(!rg)return new Response(blob,{status:200,headers:{"Content-Type":type,"Content-Length":String(size),"Accept-Ranges":"bytes"}});
 const m=/bytes=(\d*)-(\d*)/.exec(rg);let s,en;
 if(m[1]===""){s=Math.max(0,size-Number(m[2]));en=size-1}else{s=Number(m[1]);en=m[2]===""?size-1:Math.min(Number(m[2]),size-1)}
 if(s>=size)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+size}});
 return new Response(blob.slice(s,en+1),{status:206,headers:{"Content-Type":type,"Content-Range":"bytes "+s+"-"+en+"/"+size,"Content-Length":String(en-s+1),"Accept-Ranges":"bytes"}})}
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==location.origin)return;
 if(u.pathname.includes("/videos/")){e.respondWith(video(e.request));return}
 e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{
  const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
  return hit||net})))});
