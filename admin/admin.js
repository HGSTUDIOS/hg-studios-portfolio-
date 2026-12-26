// Set this to the deployed Cloudflare Worker URL after deployment.
const API_BASE = "https://hg-studios-portfolio-admin.hgstudios.workers.dev";
const loginPanel=document.getElementById("loginPanel");
const appPanel=document.getElementById("appPanel");
const statusEl=document.getElementById("status");
const form=document.getElementById("uploadForm");
const fileInput=document.getElementById("imageFile");
const preview=document.getElementById("imagePreview");
const publishButton=document.getElementById("publishButton");
let selectedFile=null;
function setStatus(message,type=""){statusEl.textContent=message;statusEl.className=type;}
async function api(path,options={}){
  const response=await fetch(API_BASE+path,{...options,credentials:"include",headers:{"Content-Type":"application/json",...(options.headers||{})}});
  const data=await response.json().catch(()=>({error:"Unexpected server response."}));
  if(!response.ok)throw new Error(data.error||"Request failed.");
  return data;
}
async function initialise(){
  if(API_BASE.includes("REPLACE-WITH-YOUR-WORKER")){loginPanel.hidden=false;document.getElementById("loginButton").disabled=true;loginPanel.querySelector("p").textContent="The admin backend has not been connected yet. Complete the one-time Cloudflare setup in the deployment guide.";return;}
  try{const me=await api("/api/me");document.getElementById("accountName").textContent="@"+me.login;appPanel.hidden=false;loginPanel.hidden=true;}
  catch{loginPanel.hidden=false;appPanel.hidden=true;}
}
document.getElementById("loginButton").addEventListener("click",()=>{location.href=API_BASE+"/auth/login";});
document.getElementById("logoutButton").addEventListener("click",async()=>{try{await api("/auth/logout",{method:"POST",body:"{}"});}finally{location.reload();}});
fileInput.addEventListener("change",()=>{
  selectedFile=fileInput.files[0]||null;
  preview.hidden=!selectedFile;
  if(!selectedFile){document.getElementById("filePrompt").textContent="Choose a flyer image";return;}
  document.getElementById("filePrompt").textContent=selectedFile.name;
  if(!["image/jpeg","image/png","image/webp"].includes(selectedFile.type)||selectedFile.size>8*1024*1024){setStatus("Choose a JPG, PNG or WebP image no larger than 8 MB.","error");publishButton.disabled=true;return;}
  publishButton.disabled=false;
  preview.src=URL.createObjectURL(selectedFile);
  setStatus("Image selected. Complete the details and publish.");
});
form.addEventListener("submit",async event=>{
  event.preventDefault();
  if(!selectedFile)return setStatus("Please choose an image first.","error");
  publishButton.disabled=true;publishButton.textContent="Publishing…";setStatus("Uploading the image and updating the portfolio repository.");
  try{
    const base64=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(",")[1]);reader.onerror=()=>reject(new Error("Could not read the selected image."));reader.readAsDataURL(selectedFile);});
    const result=await api("/api/upload",{method:"POST",body:JSON.stringify({title:document.getElementById("title").value.trim(),description:document.getElementById("description").value.trim(),group:document.getElementById("group").value,fileName:selectedFile.name,mimeType:selectedFile.type,base64})});
    setStatus("Published successfully. The new design has been added to "+result.collection+".","success");
    form.reset();selectedFile=null;preview.hidden=true;preview.removeAttribute("src");document.getElementById("filePrompt").textContent="Choose a flyer image";
  }catch(error){setStatus(error.message,"error");}
  finally{publishButton.disabled=false;publishButton.textContent="Publish design ↗";}
});
initialise();