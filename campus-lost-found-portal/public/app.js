const API = "/api";
let currentUser = null, authMode = "login", claimItemId = "";
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function api(path, options={}) {
  const headers = { ...(options.headers || {}) };
  if (options.body && !(options.body instanceof FormData)) headers["Content-Type"] = "application/json";
  const res = await fetch(API + path, { ...options, headers, credentials: "same-origin" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}
function toast(msg){ const el=$("#toast");el.textContent=msg;el.classList.remove("hidden");setTimeout(()=>el.classList.add("hidden"),2800); }
function setAuth(data){currentUser=data.user;updateAuthUI();}
function updateAuthUI(){
  $("#loginNav").classList.toggle("hidden",!!currentUser);$("#logoutBtn").classList.toggle("hidden",!currentUser);
  $("#dashboard").classList.toggle("hidden",!currentUser);$("#admin").classList.toggle("hidden",currentUser?.role!=="admin");
  if(currentUser){$("#dashboard").scrollIntoView({behavior:"smooth",block:"start"});loadDashboard();if(currentUser.role==="admin")loadAdmin();}
}
function openAuth(mode="login"){authMode=mode;$("#authModal").classList.remove("hidden");setAuthMode(mode);}
function setAuthMode(mode){authMode=mode;$("#authTitle").textContent=mode==="login"?"Welcome back.":"Join the community.";$("#nameWrap").classList.toggle("hidden",mode==="login");$("#nameWrap input").required=mode==="register";$("#showLogin").classList.toggle("active",mode==="login");$("#showRegister").classList.toggle("active",mode==="register");$("#authSubmit").textContent=mode==="login"?"Login":"Create account";$("#authMessage").textContent="";}
function card(item){
 const emoji={Electronics:"🎧",Accessories:"🎒","ID Cards":"🪪","Books & Stationery":"📓",Clothing:"🧥",Keys:"🔑","Personal Items":"🧴"}[item.category]||"📦";
 return `<article class="item-card"><div class="item-photo">${item.image?`<img src="${esc(item.image)}" alt="${esc(item.title)}">`:emoji}</div><div class="item-content"><div class="item-top"><span class="pill ${item.type}">${item.type.toUpperCase()}</span><span class="muted">${esc(item.category)}</span></div><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><div class="item-meta"><span>⌖ ${esc(item.location)}</span><span>◷ ${new Date(item.date).toLocaleDateString()}</span></div><div class="item-actions"><button class="btn btn-outline" data-detail="${item._id}">Details</button>${currentUser&&currentUser._id!==item.owner?._id?`<button class="btn btn-primary" data-claim="${item._id}">Claim item</button>`:!currentUser?`<button class="btn btn-primary" data-loginclaim>Login to claim</button>`:""}</div></div></article>`;
}
async function loadItems(){
 const p=new URLSearchParams();if($("#searchInput").value.trim())p.set("q",$("#searchInput").value.trim());if($("#typeFilter").value)p.set("type",$("#typeFilter").value);if($("#categoryFilter").value)p.set("category",$("#categoryFilter").value);p.set("sort",$("#sortFilter").value);
 try{const d=await api("/items?"+p);$("#itemsGrid").innerHTML=d.items.map(card).join("")||"";$("#emptyState").classList.toggle("hidden",d.items.length>0);$("#statItems").textContent=d.count;$("#statLost").textContent=d.items.filter(x=>x.type==="lost").length;$("#statFound").textContent=d.items.filter(x=>x.type==="found").length;}
 catch(e){$("#itemsGrid").innerHTML=`<p class="empty">${esc(e.message)}</p>`;}
}
async function loadDashboard(){
 try{
  const [mine,claims,received]=await Promise.all([api("/items/mine"),api("/claims/mine"),api("/claims/received")]);
  $("#myListings").innerHTML=mine.items.map(x=>`<div class="mini-row"><div><b>${esc(x.title)}</b><small>${esc(x.type)} · ${esc(x.location)} · ${esc(x.status)}</small></div><button data-resolve="${x._id}">Mark resolved</button></div>`).join("")||'<p class="muted">No listings yet.</p>';
  $("#myClaims").innerHTML=claims.claims.map(x=>`<div class="mini-row"><div><b>${esc(x.item?.title||"Deleted item")}</b><small>Claim: ${esc(x.status)}</small></div></div>`).join("")||'<p class="muted">No claims submitted.</p>';
  $("#receivedClaims").innerHTML=received.claims.map(x=>`<div class="mini-row"><div><b>${esc(x.item?.title||"Item")} · ${esc(x.claimant?.name||"Student")}</b><small>${esc(x.message)} · ${esc(x.status)}</small></div>${x.status==="pending"?`<span><button data-review="${x._id}" data-status="approved">Approve</button> <button data-review="${x._id}" data-status="rejected">Reject</button></span>`:""}</div>`).join("")||'<p class="muted">No claims on your listings.</p>';
 }catch(e){toast(e.message);}
}
async function loadAdmin(){
 try{const [s,c]=await Promise.all([api("/admin/stats"),api("/admin/claims")]);$("#adminStats").innerHTML=Object.entries(s).map(([k,v])=>`<div class="admin-stat"><b>${v}</b><span>${esc(k.replace(/[A-Z]/g," $&"))}</span></div>`).join("");$("#adminClaims").innerHTML=c.claims.map(x=>`<div class="mini-row"><div><b>${esc(x.item?.title||"Item")} · ${esc(x.claimant?.name||"Student")}</b><small>${esc(x.status)} · ${esc(x.message)}</small></div></div>`).join("")||'<p class="muted">No claims yet.</p>';}catch(e){toast(e.message);}
}
$("#loginNav").onclick=()=>openAuth();$("#logoutBtn").onclick=async()=>{try{await api("/auth/logout",{method:"POST"});currentUser=null;updateAuthUI();toast("You have logged out.");}catch(e){toast(e.message);}};
$("#closeModal").onclick=()=>$("#authModal").classList.add("hidden");$("#showLogin").onclick=()=>setAuthMode("login");$("#showRegister").onclick=()=>setAuthMode("register");
$("#authForm").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),body=Object.fromEntries(f);try{const d=await api("/auth/"+authMode,{method:"POST",body:JSON.stringify(body)});setAuth(d);$("#authModal").classList.add("hidden");toast("Welcome, "+d.user.name+"!");loadItems();}catch(err){$("#authMessage").textContent=err.message;}};
$("#itemForm").onsubmit=async e=>{e.preventDefault();if(!currentUser){openAuth();return;}const msg=$("#formMessage");msg.textContent="Submitting…";try{const fd=new FormData(e.target);await api("/items",{method:"POST",body:fd});e.target.reset();msg.textContent="Your report has been submitted.";toast("Report published.");loadItems();loadDashboard();}catch(err){msg.textContent=err.message;}};
$("#claimForm").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);try{await api("/claims",{method:"POST",body:JSON.stringify({itemId:claimItemId,message:f.get("message")})});$("#claimModal").classList.add("hidden");e.target.reset();toast("Claim submitted for review.");loadDashboard();}catch(err){$("#claimMessage").textContent=err.message;}};
$("#closeClaim").onclick=()=>$("#claimModal").classList.add("hidden");
document.addEventListener("click",async e=>{
 const claim=e.target.closest("[data-claim]");if(claim){claimItemId=claim.dataset.claim;$("#claimForm [name=itemId]").value=claimItemId;$("#claimModal").classList.remove("hidden");}
 if(e.target.closest("[data-loginclaim]"))openAuth();
 const detail=e.target.closest("[data-detail]");if(detail){try{const d=await api("/items/"+detail.dataset.detail);alert(`${d.item.title}\n${d.item.type.toUpperCase()} · ${d.item.category}\n${d.item.location}\n\n${d.item.description}\n\nReported by ${d.item.owner?.name||"Campus member"}`);}catch(err){toast(err.message);}}
 const review=e.target.closest("[data-review]");if(review){try{await api(`/claims/${review.dataset.review}/review`,{method:"PATCH",body:JSON.stringify({status:review.dataset.status})});toast("Claim "+review.dataset.status+".");loadDashboard();loadAdmin();}catch(err){toast(err.message);}}
 const resolve=e.target.closest("[data-resolve]");if(resolve){try{await api(`/items/${resolve.dataset.resolve}`,{method:"PATCH",body:JSON.stringify({status:"resolved"})});toast("Listing marked resolved.");loadDashboard();loadItems();}catch(err){toast(err.message);}}
});
["searchInput","typeFilter","categoryFilter","sortFilter"].forEach(id=>$("#"+id).addEventListener(id==="searchInput"?"input":"change",()=>loadItems()));
$("#refreshBtn").onclick=loadItems;
(async()=>{const date=new Date();$("#itemForm [name=date]").value=date.toISOString().slice(0,10);try{const d=await api("/auth/me");currentUser=d.user;updateAuthUI();}catch{currentUser=null;updateAuthUI();}await loadItems();})();
