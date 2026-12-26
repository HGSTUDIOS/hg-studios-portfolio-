const OWNER="HGSTUDIOS";
const REPO="hg-studios-portfolio-";
const BRANCH="main";
const GROUPS={
  birthday:{title:"Birthday Flyers",label:"Graphic Design / Birthday"},
  "new-month":{title:"Happy New Month",label:"Graphic Design / New Month"},
  "season-greetings":{title:"Season's Greetings",label:"Graphic Design / Seasonal"},
  promotional:{title:"Promotional Flyers",label:"Graphic Design / Promotional"}
};
const cors=(env)=>({"Access-Control-Allow-Origin":env.PUBLIC_ORIGIN,"Access-Control-Allow-Credentials":"true","Access-Control-Allow-Headers":"Content-Type","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Vary":"Origin"});
function response(data,status,env){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...cors(env)}});}
function cookie(name,value,extra=""){return name+"="+value+"; Path=/; HttpOnly; Secure; SameSite=None"+extra;}
function randomId(){const bytes=crypto.getRandomValues(new Uint8Array(32));return Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");}
async function gh(env,token,path,options={}){const r=await fetch("https://api.github.com"+path,{...options,headers:{"Accept":"application/vnd.github+json","Authorization":"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28","User-Agent":"HG-Studios-Portfolio-Admin",...(options.headers||{})}});const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.message||"GitHub API request failed ("+r.status+").");return data;}
async function getSession(request,env){const raw=request.headers.get("Cookie")||"";const match=raw.match(/(?:^|; )hg_admin=([a-f0-9]{64})/);if(!match)return null;const key="session:"+match[1];const value=await env.SESSIONS.get(key);if(!value)return null;const session=JSON.parse(value);if(session.expires<Date.now()){await env.SESSIONS.delete(key);return null;}return {...session,key};}
async function requireOrigin(request,env){return request.headers.get("Origin")===env.PUBLIC_ORIGIN;}
const CATEGORIES={
  still:{title:"Still / Design",label:"Graphic Design"},
  motion:{title:"Motion Graphics",label:"Motion Graphics"},
  "video-editing":{title:"Video Editing",label:"Video Editing"},
  "3d":{title:"3D / Blender",label:"3D / Blender"},
  uiux:{title:"UI / UX",label:"UI / UX"},
  "front-end":{title:"Front-End",label:"Front-End"}
};
async function publishProject(env,token,body){
  const title=String(body.title||"").trim().slice(0,100);
  const description=String(body.description||"").trim().slice(0,500);
  const category=String(body.category||"");
  const group=String(body.group||"");
  const url=String(body.url||"").trim().slice(0,500);
  const tools=String(body.tools||"").trim().slice(0,120);
  const label=String(body.label||"").trim().slice(0,100)||CATEGORIES[category]?.label||"Creative Project";
  if(!title)throw new Error("A project title is required.");
  if(!CATEGORIES[category])throw new Error("Select a valid project category.");
  if(category==="still"&&!GROUPS[group])throw new Error("Select a valid Still / Design collection.");
  const mime=String(body.mimeType||"");
  const ext={"image/jpeg":"jpg","image/png":"png","image/webp":"webp"}[mime];
  if(!ext)throw new Error("Only JPG, PNG and WebP project images are accepted.");
  const base64=String(body.base64||"").split(String.fromCharCode(92)+"s").join("");
  if(!base64||base64.length>11_200_000||!/^[A-Za-z0-9+/]+={0,2}$/.test(base64))throw new Error("The image is empty, invalid or exceeds the 8 MB limit.");
  let youtubeId="";
  if(url){
    const match=url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([A-Za-z0-9_-]{11})/i);
    if(match)youtubeId=match[1];
  }
  const slug=title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,55)||"project";
  const stamp=Date.now();
  const id="admin-"+slug+"-"+stamp;
  const assetPath="assets/projects/"+id+"."+ext;
  const ref=await gh(env,token,`/repos/${OWNER}/${REPO}/git/ref/heads/${BRANCH}`);
  const parent=await gh(env,token,`/repos/${OWNER}/${REPO}/git/commits/${ref.object.sha}`);
  const existing=await gh(env,token,`/repos/${OWNER}/${REPO}/contents/projects.js?ref=${BRANCH}`);
  const binary=atob(existing.content.split(String.fromCharCode(10)).join(""));
  const source=new TextDecoder().decode(Uint8Array.from(binary,char=>char.charCodeAt(0)));
  const projectsStart=source.indexOf("const PROJECTS = [");
  const marker="\n];";
  const at=projectsStart<0?-1:source.indexOf(marker,projectsStart);
  if(at<0)throw new Error("Could not safely locate the PROJECTS array in projects.js.");
  const project={id,title,category,label,type:youtubeId?"youtube":"image",src:youtubeId||assetPath,description,tools:tools||"—"};
  if(category==="still")project.group=group;
  if(youtubeId){project.thumbnail=assetPath;project.url=url;}
  else if(url)project.url=url;
  const entry="  "+JSON.stringify(project)+String.fromCharCode(44,10);
  const updated=source.slice(0,at)+String.fromCharCode(10)+entry+source.slice(at);
  const [imageBlob,projectBlob]=await Promise.all([
    gh(env,token,`/repos/${OWNER}/${REPO}/git/blobs`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:base64,encoding:"base64"})}),
    gh(env,token,`/repos/${OWNER}/${REPO}/git/blobs`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:updated,encoding:"utf-8"})})
  ]);
  const tree=await gh(env,token,`/repos/${OWNER}/${REPO}/git/trees`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({base_tree:parent.tree.sha,tree:[{path:assetPath,mode:"100644",type:"blob",sha:imageBlob.sha},{path:"projects.js",mode:"100644",type:"blob",sha:projectBlob.sha}]})});
  const commit=await gh(env,token,`/repos/${OWNER}/${REPO}/git/commits`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:"Add "+title+" to "+CATEGORIES[category].title,tree:tree.sha,parents:[ref.object.sha]})});
  await gh(env,token,`/repos/${OWNER}/${REPO}/git/refs/heads/${BRANCH}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({sha:commit.sha,force:false})});
  return {id,categoryLabel:CATEGORIES[category].title,commit:commit.sha};
}
export default {
 async fetch(request,env){
  const url=new URL(request.url),path=url.pathname;
  if(request.method==="OPTIONS"){if(request.headers.get("Origin")!==env.PUBLIC_ORIGIN)return new Response(null,{status:403});return new Response(null,{headers:cors(env)});}
  if(path==="/auth/login"&&request.method==="GET"){
    const state=randomId();await env.SESSIONS.put("oauth:"+state,"1",{expirationTtl:600});
    const redirect=encodeURIComponent(env.WORKER_ORIGIN+"/auth/callback");
    const target="https://github.com/login/oauth/authorize?client_id="+encodeURIComponent(env.GITHUB_CLIENT_ID)+"&redirect_uri="+redirect+"&scope=public_repo&state="+state;
    return Response.redirect(target,302);
  }
  if(path==="/auth/callback"&&request.method==="GET"){
    const state=url.searchParams.get("state"),code=url.searchParams.get("code");
    if(!state||!code||!await env.SESSIONS.get("oauth:"+state))return new Response("Invalid or expired sign-in request.",{status:400});
    await env.SESSIONS.delete("oauth:"+state);
    const tokenResponse=await fetch("https://github.com/login/oauth/access_token",{method:"POST",headers:{"Accept":"application/json","Content-Type":"application/json"},body:JSON.stringify({client_id:env.GITHUB_CLIENT_ID,client_secret:env.GITHUB_CLIENT_SECRET,code,redirect_uri:env.WORKER_ORIGIN+"/auth/callback"})});
    const tokenData=await tokenResponse.json();
    if(!tokenResponse.ok||!tokenData.access_token)return new Response("GitHub sign-in could not be completed.",{status:401});
    const user=await gh(env,tokenData.access_token,"/user");
    if(user.login.toLowerCase()!==env.ADMIN_GITHUB_LOGIN.toLowerCase())return new Response("This GitHub account is not authorised for the HG Studios admin dashboard.",{status:403});
    const sid=randomId(),expires=Date.now()+86400000;
    await env.SESSIONS.put("session:"+sid,JSON.stringify({token:tokenData.access_token,login:user.login,expires}),{expirationTtl:86400});
    return new Response(null,{status:302,headers:{"Location":env.PUBLIC_ORIGIN+"/hg-studios-portfolio-/admin/","Set-Cookie":cookie("hg_admin",sid,"; Max-Age=86400")}});
  }
  if(path==="/api/me"&&request.method==="GET"){
    const session=await getSession(request,env);return session?response({login:session.login},200,env):response({error:"Not signed in."},401,env);
  }
  if(path==="/auth/logout"&&request.method==="POST"){
    if(!await requireOrigin(request,env))return response({error:"Invalid request origin."},403,env);
    const session=await getSession(request,env);if(session)await env.SESSIONS.delete(session.key);
    return new Response(JSON.stringify({ok:true}),{status:200,headers:{"Content-Type":"application/json","Cache-Control":"no-store",...cors(env),"Set-Cookie":cookie("hg_admin","","; Max-Age=0")}});
  }
  if(path==="/api/upload"&&request.method==="POST"){
    if(!await requireOrigin(request,env))return response({error:"Invalid request origin."},403,env);
    const session=await getSession(request,env);if(!session)return response({error:"Your session has expired. Sign in again."},401,env);
    try{const body=await request.json();const result=await publishProject(env,session.token,body);return response({ok:true,...result},200,env);}
    catch(error){return response({error:error.message||"Could not publish the design."},400,env);}
  }
  return response({error:"Not found."},404,env);
 }
};