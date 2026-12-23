const db=CFG.url&&CFG.key?supabase.createClient(CFG.url,CFG.key):null;
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const img=(u,c="")=>/^https:\/\//.test(u||"")?`<img class="${c}" src="${esc(u)}" alt="" loading="lazy">`:"";
const TYPES={news:"الأخبار",match:"النتائج",logo:"الشعارات",photo:"الصور"};
