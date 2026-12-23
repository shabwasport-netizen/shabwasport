const f=$("#f"),type=$("#type");let editing=null,rows=[];
type.innerHTML=Object.entries(TYPES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
const fields=()=>document.querySelectorAll("[data-for]").forEach(e=>e.hidden=!e.dataset.for.includes(type.value));
function reset(){editing=null;f.querySelectorAll("[name],#file").forEach(e=>e.value="");$("#save").textContent="حفظ"}
async function list(){const{data,error}=await db.from("items").select("*").eq("type",type.value).order("created_at",{ascending:false});
 if(error)return alert(error.message);rows=data;
 $("#rows").innerHTML=data.map(r=>`<div class="card">${esc(r.title)} ${esc(r.home)} ${esc(r.away)}<br><button data-e="${r.id}">تعديل</button> <button data-d="${r.id}">حذف</button></div>`).join("")}
type.onchange=()=>{reset();fields();list()};$("#cancel").onclick=reset;
async function show(s){$("#login").hidden=!!s;$("#panel").hidden=$("#out").hidden=!s;if(s){fields();list()}}
if(!db)alert("أضف بيانات Supabase في config.js أولًا");else db.auth.get

Session().then(r=>show(r.data.session));
$("#login").onsubmit=async e=>{e.preventDefault();const{data,error}=await db.auth.signInWithPassword({email:$("#email").value,password:$("#pass").value});error?alert("بيانات الدخول غير صحيحة"):show(data.session)};
$("#out").onclick=async()=>{await db.auth.signOut();location.reload()};
f.onsubmit=async e=>{e.preventDefault();$("#save").disabled=true;try{
 const v={type:type.value};f.querySelectorAll("[name]").forEach(x=>v[x.name]=x.value===""?null:x.value);
 const file=$("#file").files[0];
 if(file){const p=crypto.randomUUID()+"."+file.type.split("/")[1];const up=await db.storage.from("media").upload(p,file);if(up.error)throw up.error;v.image_url=db.storage.from("media").getPublicUrl(p).data.publicUrl}
 const{error}=await(editing?db.from("items").update(v).eq("id",editing).select().single():db.from("items").insert(v).select().single());if(error)throw error;
 reset();list();alert("تم الحفظ")}catch(err){alert("لم يتم الحفظ: "+err.message)}finally{$("#save").disabled=false

}};
$("#rows").onclick=async e=>{const{e:ed,d}=e.target.dataset;
 if(ed){reset();const r=rows.find(x=>x.id==ed);editing=r.id;f.querySelectorAll("[name]").forEach(x=>x.value=r[x.name]??"");$("#save").textContent="حفظ التعديل";scrollTo(0,0)}
 if(d&&confirm("تأكيد الحذف؟")){const{error}=await db.from("items").delete().eq("id",d);error?alert(error.message):list()}};
