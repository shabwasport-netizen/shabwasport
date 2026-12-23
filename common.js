const KEY = (window.CFG && (window.CFG.football || window.CFG.key)) || "";
async function loadMatches(){
  const box = document.getElementById("matches");
  if(!box) return;
  box.innerHTML = "جاري جلب المباريات...";
  try{
    const r = await fetch("/api/matches?date=" + new Date().toISOString().slice(0,10));
    const d = await r.json();
    if(!d.response || !d.response.length){ box.innerHTML = "لا توجد مباريات اليوم."; return; }
    box.innerHTML = d.response.map(m=>{
      const time = new Date(m.fixture.date).toLocaleTimeString("ar",{hour:"2-digit",minute:"2-digit"});
      return `<div style="display:flex;justify-content:space-between;padding:10px;border-bottom:1px solid #eee"><span>${m.teams.home.name}</span><b>${m.goals.home ?? "-"} - ${m.goals.away ?? "-"} | ${time}</b><span>${m.teams.away.name}</span></div>`;
    }).join("");
  }catch(e){ box.innerHTML = "تعذر جلب المباريات."; }
}
document.addEventListener("DOMContentLoaded", loadMatches);
