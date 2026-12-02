document.getElementById("year").textContent=new Date().getFullYear();
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function youtubeEmbed(url){try{const u=new URL(url);let id=u.hostname.includes("youtu.be")?u.pathname.slice(1):u.searchParams.get("v");if(u.pathname.includes("/embed/"))id=u.pathname.split("/embed/")[1];return id?`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`:null;}catch{return null;}}
async function load(){
 const root=document.getElementById("project-content"),id=new URLSearchParams(location.search).get("id");
 if(!id){root.innerHTML="<p>Project not found. Return to the projects page.</p>";return;}
 try{const db=getPortfolioClient();const {data:p,error}=await db.from("projects").select("*").eq("id",id).eq("published",true).single();if(error)throw error;
 document.title=p.title+" | Britto S";
 const gallery=(p.gallery_urls||[]).map(u=>`<img src="${esc(u)}" alt="${esc(p.title)} project image" loading="lazy">`).join("");
 const video=p.video_url?youtubeEmbed(p.video_url):null;
 const videoBlock=video?`<section class="media-section"><h2>Project video</h2><iframe class="video-frame" src="${video}" title="Project video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></section>`:(p.video_file_url?`<section class="media-section"><h2>Project video</h2><video class="video-frame" controls src="${esc(p.video_file_url)}"></video></section>`:"");
 const model=p.model_url?`<section class="media-section"><h2>Interactive 3D model</h2><div id="model-viewer" class="viewer-shell"><div class="viewer-fallback">Loading model viewer…</div></div><p class="muted small">Drag to rotate · Scroll to zoom · Right-drag to pan. STEP/STP files can be downloaded; convert to GLB for interactive viewing.</p><a class="download-link" href="${esc(p.model_url)}" target="_blank" rel="noopener">Download / open 3D model ↗</a></section>`:"";
 root.innerHTML=`<div class="detail-header"><p class="eyebrow">${esc(p.category||"ENGINEERING PROJECT")}</p><h1>${esc(p.title)}</h1><p class="detail-meta">${esc(p.project_date||"")} ${p.tools?" · "+esc(p.tools):""}</p></div>${p.cover_url?`<img class="detail-cover" src="${esc(p.cover_url)}" alt="${esc(p.title)}">`:""}<div class="detail-layout"><div><h2>Project overview</h2><p class="detail-description">${esc(p.description)}</p>${gallery?`<section class="media-section"><h2>Project gallery</h2><div class="gallery">${gallery}</div></section>`:""}${videoBlock}${model}</div><aside class="detail-side"><h3>Project information</h3><p><b>Category</b><br>${esc(p.category||"Not specified")}</p><p><b>Software / tools</b><br>${esc(p.tools||"Not specified")}</p>${p.project_date?`<p><b>Year</b><br>${esc(p.project_date)}</p>`:""}</aside></div>`;
 if(p.model_url) loadViewer(p.model_url,p.model_type);
 }catch(e){root.innerHTML=`<p class="muted">${esc(e.message)}</p>`;}
}
async function loadViewer(url,type){
 const el=document.getElementById("model-viewer");if(!el)return;
 const ext=(type||url.split("?")[0].split(".").pop()).toLowerCase();
 if(ext==="step"||ext==="stp"){el.innerHTML='<div class="viewer-fallback"><b>STEP / STP model</b><p>STEP is available for download. For in-browser interactive viewing, export this model as GLB from your CAD software or use the STEP viewer service described in README.txt.</p></div>';return;}
 try{
  const THREE=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
  const [{OrbitControls},{GLTFLoader},{STLLoader}]=await Promise.all([
   import("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js"),
   import("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js"),
   import("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/STLLoader.js")
  ]);
  el.innerHTML="";const w=el.clientWidth||800,h=460;
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x101d2b);
  const camera=new THREE.PerspectiveCamera(45,w/h,.01,10000);camera.position.set(3,2.5,4);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h);renderer.outputColorSpace=THREE.SRGBColorSpace;el.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff,0x526477,2));const light=new THREE.DirectionalLight(0xffffff,2);light.position.set(4,8,5);scene.add(light);
  const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;
  const fit=obj=>{const box=new THREE.Box3().setFromObject(obj);const size=box.getSize(new THREE.Vector3());const center=box.getCenter(new THREE.Vector3());obj.position.sub(center);const max=Math.max(size.x,size.y,size.z)||1;camera.position.set(max*1.8,max*1.35,max*1.8);camera.near=max/1000;camera.far=max*100;camera.updateProjectionMatrix();controls.target.set(0,0,0);controls.update();};
  if(ext==="stl"){const g=await new STLLoader().loadAsync(url);g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x8dbbd7,metalness:.35,roughness:.42}));scene.add(m);fit(m);}
  else {const gltf=await new GLTFLoader().loadAsync(url);scene.add(gltf.scene);fit(gltf.scene);}
  const animate=()=>{if(!document.body.contains(renderer.domElement)){renderer.dispose();return;}requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);};animate();
  window.addEventListener("resize",()=>{if(!document.body.contains(renderer.domElement))return;const nw=el.clientWidth;camera.aspect=nw/h;camera.updateProjectionMatrix();renderer.setSize(nw,h);});
 }catch(e){el.innerHTML=`<div class="viewer-fallback">Unable to display this model in the browser. <a href="${esc(url)}" target="_blank" rel="noopener">Download the model</a>. ${esc(e.message)}</div>`;}
}
load();