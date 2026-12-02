document.getElementById("year").textContent = new Date().getFullYear();
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function loadProjects(){
 const grid=document.getElementById("project-grid");
 try{
  const db=getPortfolioClient();
  const {data,error}=await db.from("projects").select("id,title,category,description,cover_url,created_at").eq("published",true).order("created_at",{ascending:false});
  if(error) throw error;
  if(!data.length){grid.innerHTML='<div class="empty-state">No projects published yet. Check back soon.</div>';return;}
  grid.innerHTML=data.map(p=>`<article class="project-card"><a href="project.html?id=${encodeURIComponent(p.id)}" class="project-image-link"><div class="project-thumb">${p.cover_url?`<img src="${esc(p.cover_url)}" alt="${esc(p.title)}">`:'<span class="project-placeholder">ENGINEERING PROJECT</span>'}</div></a><div class="project-card-body"><span class="category">${esc(p.category||"Engineering project")}</span><h3>${esc(p.title)}</h3><p>${esc(p.description).slice(0,145)}${p.description.length>145?"…":""}</p><a class="card-link" href="project.html?id=${encodeURIComponent(p.id)}">VIEW PROJECT ↗</a></div></article>`).join("");
 }catch(e){grid.innerHTML=`<div class="empty-state">${esc(e.message)}<br><small>Website owner: complete the setup in README.txt.</small></div>`;}
}
loadProjects();