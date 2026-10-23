export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.hostname==='www.rajghatdelhi.com'||url.hostname==='rajghatdelhi.com'&&url.protocol==='http:'){url.protocol='https:';url.hostname='rajghatdelhi.com';return Response.redirect(url.href,308);}
 if(['/en','/privacy','/terms','/cookies'].includes(url.pathname)){url.pathname+='/';return Response.redirect(url.href,308);}
 let response;
 if(['/404','/404/','/404.html'].includes(url.pathname)){url.pathname='/__guide_not_found__';response=await env.ASSETS.fetch(new Request(url,request));}
 else response=await env.ASSETS.fetch(request);
 if(response.status===404||['/404','/404/','/404.html'].includes(new URL(request.url).pathname)){const headers=new Headers(response.headers);headers.delete('location');headers.set('x-robots-tag','noindex');headers.set('cache-control','no-store');return new Response(request.method==='HEAD'?null:response.body,{status:404,headers});}
 return response;
}};
