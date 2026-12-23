export default async function handler(req, res){
  const key = "22cdd2bdb51db2353bebea41173a3d17";
  const date = req.query.date || new Date().toISOString().slice(0,10);
  const r = await fetch("https://v3.football.api-sports.io/fixtures?date=" + date, { headers: { "x-apisports-key": key } });
  const data = await r.json();
  res.status(200).json(data);
}
