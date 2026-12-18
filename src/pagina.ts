// Trilingual page (EN default, PT/ES selector, saved preference).
export const PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Reentry Planner · ARA 1425</title>
<style>
:root{--acc:#f87171;--acc2:#fb923c;--bg:#070b12;--card:rgba(255,255,255,.055);--line:rgba(255,255,255,.13);--txt:#f2f6fb;--mut:#9fb2c3}
*{box-sizing:border-box}body{margin:0;font-family:ui-rounded,system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,color-mix(in srgb,var(--acc) 26%,transparent),transparent 60%),radial-gradient(700px 480px at -10% 110%,color-mix(in srgb,var(--acc2) 18%,transparent),transparent 60%),var(--bg);color:var(--txt);min-height:100vh}
.wrap{max-width:1120px;margin:0 auto;padding:26px 18px 44px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.brand{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.pill{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:9px 16px;backdrop-filter:blur(10px);font-weight:700}
.pill b{color:var(--acc)}
.langs{display:flex;gap:6px;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--mut);font-weight:800;padding:7px 14px;border-radius:999px;cursor:pointer}
.langs button.on{background:var(--acc);color:#10131a}
h1{font-size:clamp(30px,5vw,52px);margin:26px 0 6px;letter-spacing:-.02em}
.sub{color:var(--mut);font-size:17px;max-width:720px;line-height:1.5}
.grid{display:grid;gap:18px;margin-top:26px}
.grid.tower{grid-template-columns:230px 1fr 1fr}.grid.board{grid-template-columns:1fr 1fr}.grid.stage{grid-template-columns:1fr 1.15fr}.grid.arc{grid-template-columns:1fr 1fr}
.heroWide{grid-column:1/-1;text-align:center}
.card{background:var(--card);border:1px solid var(--line);border-radius:26px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35)}
.card h2{margin:0 0 16px;font-size:15px;text-transform:uppercase;letter-spacing:.14em;color:var(--acc)}
.heroSvg{width:100%;height:auto;max-height:340px}
.grid.tower .heroSvg{max-height:420px}
.heroLab{text-align:center;color:var(--mut);font-weight:700;margin-top:8px}
label{display:block;color:var(--mut);font-size:13px;font-weight:700;margin:0 0 6px}
.field{margin-bottom:14px}
input{width:100%;background:rgba(0,0,0,.35);border:1px solid var(--line);border-radius:14px;color:var(--txt);padding:12px 14px;font-size:16px;font-variant-numeric:tabular-nums}
input:focus{outline:2px solid var(--acc);border-color:transparent}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
button.act{border:0;border-radius:999px;padding:13px 24px;font-weight:800;font-size:15px;cursor:pointer;background:linear-gradient(120deg,var(--acc),var(--acc2));color:#10131a}
button.ghost{background:transparent;color:var(--txt);border:1px solid var(--line)}
.big{font-size:clamp(38px,6vw,62px);font-weight:900;letter-spacing:-.03em;line-height:1}
.big small{font-size:18px;color:var(--acc);font-weight:800}
.verdict{display:inline-block;margin:14px 0 4px;padding:8px 16px;border-radius:999px;background:color-mix(in srgb,var(--acc) 20%,transparent);border:1px solid var(--acc);font-weight:800}
.row{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:11px 2px;border-bottom:1px dashed var(--line)}
.row span{color:var(--mut)} .row b{font-variant-numeric:tabular-nums;text-align:right}
.note{margin-top:18px;color:var(--mut);line-height:1.55;background:rgba(0,0,0,.25);border:1px solid var(--line);border-radius:18px;padding:16px 18px}
.err{color:#fda4af;font-weight:700;min-height:20px;margin-top:10px}
footer{margin-top:26px;color:var(--mut);font-size:13px;text-align:center}
@media(max-width:820px){.grid.tower,.grid.board,.grid.stage,.grid.arc{grid-template-columns:1fr}}
</style></head><body><div class="wrap">
<header><div class="brand"><span class="pill">ARA <b>1425</b></span><span class="pill">127.0.0.1:14250</span></div>
<nav class="langs" aria-label="Language"><button data-lang="en" class="on">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<main class="grid arc">
<section class="card heroWide"><svg viewBox="0 0 520 260" class="heroSvg" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fb923c"/><stop offset=".5" stop-color="#fff7ed"/><stop offset="1" stop-color="#f87171"/></linearGradient></defs><path d="M60 210 A220 220 0 0 1 460 210" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="26" stroke-linecap="round"/><path d="M60 210 A220 220 0 0 1 460 210" fill="none" stroke="url(#sg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="700" stroke-dashoffset="180"/><path d="M215 96h90l-16 44h-58z" fill="rgba(255,255,255,.14)" stroke="#f87171" stroke-width="2"/><path d="M232 140q28 34 56 0" fill="none" stroke="#fb923c" stroke-width="5"/><g stroke="#f87171" opacity=".7"><path d="M180 70l-34-26M340 70l34-26M260 52V14"/></g></svg><p class="heroLab" data-i18n="hero"></p></section>
<section class="card"><h2 data-i18n="inputs"></h2><div id="fields"></div>
<div class="btns"><button class="act" id="calc" data-i18n="calculate"></button><button class="act ghost" id="demo" data-i18n="demoBtn"></button></div>
<p class="err" id="err"></p></section>
<section class="card"><h2 data-i18n="results"></h2><div class="big" id="big">—</div>
<div><span class="verdict" id="verdict" hidden></span></div><div id="rows"></div>
<p class="note" data-i18n="note"></p></section>
</main><footer data-i18n="footer"></footer></div>
<script>
var I18N={"en":{"inputs":"Inputs","calculate":"Calculate","demoBtn":"Load demo","results":"Results","error":"Check the inputs: values must be positive and consistent.","footer":"Local-first · runs only on 127.0.0.1 · no telemetry · English / Português / Español","title":"Reentry Planner","subtitle":"Entry corridor, peak heating and parachute descent — with honest approximations.","hero":"Heat-shield arc","note":"Allen–Eggers / Sutton–Graves textbook approximations with an exponential atmosphere. Educational only — never for designing real reentry vehicles.","f_mass_kg":"Capsule mass (kg)","f_diameter_m":"Heat-shield diameter (m)","f_cd":"Drag coefficient Cd","f_entry_velocity_km_s":"Entry velocity (km/s)","f_flight_path_angle_deg":"Flight-path angle (°)","f_nose_radius_m":"Nose radius (m)","f_parachute_area_m2":"Parachute area (m²)","f_deploy_alt_km":"Parachute deploy altitude (km)","r_ballistic_coefficient_kg_m2":"Ballistic coefficient β","r_corridor_shallow_deg":"Corridor shallow bound","r_corridor_steep_deg":"Corridor steep bound","r_peak_decel_g":"Peak deceleration","r_peak_heating_w_cm2":"Peak heating (Sutton–Graves)","r_peak_altitude_km":"Altitude of peak deceleration","r_terminal_velocity_m_s":"Parachute terminal velocity","r_descent_time_min":"Descent time under canopy","v_in_corridor":"Inside the entry corridor","v_too_shallow":"Too shallow — skip-out risk","v_too_steep":"Too steep — brutal deceleration"},"pt":{"inputs":"Entradas","calculate":"Calcular","demoBtn":"Carregar demo","results":"Resultados","error":"Confira as entradas: valores devem ser positivos e consistentes.","footer":"Local e privado · roda só em 127.0.0.1 · sem telemetria · English / Português / Español","title":"Reentry Planner","subtitle":"Corredor de entrada, aquecimento de pico e descida de paraquedas — com aproximações honestas.","hero":"Arco do escudo térmico","note":"Aproximações de livro-texto Allen–Eggers / Sutton–Graves com atmosfera exponencial. Só educacional — nunca para projetar veículos reais de reentrada.","f_mass_kg":"Massa da cápsula (kg)","f_diameter_m":"Diâmetro do escudo (m)","f_cd":"Coeficiente de arrasto Cd","f_entry_velocity_km_s":"Velocidade de entrada (km/s)","f_flight_path_angle_deg":"Ângulo de trajetória (°)","f_nose_radius_m":"Raio de curvatura (m)","f_parachute_area_m2":"Área do paraquedas (m²)","f_deploy_alt_km":"Altitude de abertura (km)","r_ballistic_coefficient_kg_m2":"Coeficiente balístico β","r_corridor_shallow_deg":"Limite raso do corredor","r_corridor_steep_deg":"Limite íngreme do corredor","r_peak_decel_g":"Desaceleração de pico","r_peak_heating_w_cm2":"Aquecimento de pico (Sutton–Graves)","r_peak_altitude_km":"Altitude do pico de desaceleração","r_terminal_velocity_m_s":"Velocidade terminal do paraquedas","r_descent_time_min":"Tempo de descida sob o paraquedas","v_in_corridor":"Dentro do corredor de entrada","v_too_shallow":"Raso demais — risco de ricochete","v_too_steep":"Íngreme demais — desaceleração brutal"},"es":{"inputs":"Entradas","calculate":"Calcular","demoBtn":"Cargar demo","results":"Resultados","error":"Revisa las entradas: los valores deben ser positivos y consistentes.","footer":"Local y privado · solo en 127.0.0.1 · sin telemetría · English / Português / Español","title":"Reentry Planner","subtitle":"Corredor de entrada, calentamiento máximo y descenso en paracaídas — con aproximaciones honestas.","hero":"Arco del escudo térmico","note":"Aproximaciones de libro Allen–Eggers / Sutton–Graves con atmósfera exponencial. Solo educativo — nunca para diseñar vehículos reales de reentrada.","f_mass_kg":"Masa de la cápsula (kg)","f_diameter_m":"Diámetro del escudo (m)","f_cd":"Coeficiente de arrastre Cd","f_entry_velocity_km_s":"Velocidad de entrada (km/s)","f_flight_path_angle_deg":"Ángulo de trayectoria (°)","f_nose_radius_m":"Radio de curvatura (m)","f_parachute_area_m2":"Área del paracaídas (m²)","f_deploy_alt_km":"Altitud de apertura (km)","r_ballistic_coefficient_kg_m2":"Coeficiente balístico β","r_corridor_shallow_deg":"Límite somero del corredor","r_corridor_steep_deg":"Límite empinado del corredor","r_peak_decel_g":"Desaceleración máxima","r_peak_heating_w_cm2":"Calentamiento máximo (Sutton–Graves)","r_peak_altitude_km":"Altitud del pico de desaceleración","r_terminal_velocity_m_s":"Velocidad terminal del paracaídas","r_descent_time_min":"Tiempo de descenso bajo el paracaídas","v_in_corridor":"Dentro del corredor de entrada","v_too_shallow":"Demasiado somero — riesgo de rebote","v_too_steep":"Demasiado empinado — desaceleración brutal"}};
var FIELDS=[{"id": "mass_kg", "def": 8500}, {"id": "diameter_m", "def": 3.9}, {"id": "cd", "def": 1.5}, {"id": "entry_velocity_km_s", "def": 7.8}, {"id": "flight_path_angle_deg", "def": -4.0}, {"id": "nose_radius_m", "def": 3.0}, {"id": "parachute_area_m2", "def": 1000}, {"id": "deploy_alt_km", "def": 8}], RESULTS=[{"id": "ballistic_coefficient_kg_m2", "unit": "kg/m\u00b2"}, {"id": "corridor_shallow_deg", "unit": "\u00b0"}, {"id": "corridor_steep_deg", "unit": "\u00b0"}, {"id": "peak_decel_g", "unit": "g"}, {"id": "peak_heating_w_cm2", "unit": "W/cm\u00b2"}, {"id": "peak_altitude_km", "unit": "km"}, {"id": "terminal_velocity_m_s", "unit": "m/s"}, {"id": "descent_time_min", "unit": "min"}], ENDPOINT="/api/reentry";
var lang=localStorage.getItem("ara1425-lang")||"en"; if(!I18N[lang]) lang="en";
var last=null;
function t(k){return I18N[lang][k]||k;}
function fmt(v){ if(typeof v!=="number") return String(v); var a=Math.abs(v);
  if(a>=10000) return v.toLocaleString("en-US",{maximumFractionDigits:0});
  if(a>=100) return v.toFixed(1); if(a>=1) return v.toFixed(3).replace(/0+$/,"").replace(/\.$/,"");
  return v.toFixed(4).replace(/0+$/,"").replace(/\.$/,""); }
function buildFields(){ var box=document.getElementById("fields"); box.innerHTML="";
  FIELDS.forEach(function(f){ var d=document.createElement("div"); d.className="field";
    var l=document.createElement("label"); l.textContent=t("f_"+f.id); l.htmlFor="in_"+f.id;
    var i=document.createElement("input"); i.id="in_"+f.id; i.type="number"; i.step="any"; i.value=f.def;
    d.appendChild(l); d.appendChild(i); box.appendChild(d); }); }
function render(){ if(!last) return; var r=last.result||last;
  var first=RESULTS[0]; document.getElementById("big").innerHTML=fmt(r[first.id])+" <small>"+first.unit+"</small>";
  var vd=document.getElementById("verdict");
  if(r.verdict){ vd.hidden=false; vd.textContent=t("v_"+r.verdict); } else vd.hidden=true;
  var rows=document.getElementById("rows"); rows.innerHTML="";
  RESULTS.forEach(function(x){ var d=document.createElement("div"); d.className="row";
    var s=document.createElement("span"); s.textContent=t("r_"+x.id);
    var b=document.createElement("b"); b.textContent=fmt(r[x.id])+(x.unit?" "+x.unit:"");
    d.appendChild(s); d.appendChild(b); rows.appendChild(d); }); }
function applyLang(){ document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent=t(el.getAttribute("data-i18n")); });
  document.querySelectorAll(".langs button").forEach(function(b){ b.classList.toggle("on",b.getAttribute("data-lang")===lang); });
  var keep={}; FIELDS.forEach(function(f){ var i=document.getElementById("in_"+f.id); if(i) keep[f.id]=i.value; });
  buildFields(); FIELDS.forEach(function(f){ if(keep[f.id]!==undefined) document.getElementById("in_"+f.id).value=keep[f.id]; });
  render(); }
document.querySelectorAll(".langs button").forEach(function(b){ b.addEventListener("click",function(){
  lang=b.getAttribute("data-lang"); localStorage.setItem("ara1425-lang",lang); applyLang(); }); });
function collect(){ var o={}; FIELDS.forEach(function(f){ o[f.id]=parseFloat(document.getElementById("in_"+f.id).value); }); return o; }
document.getElementById("calc").addEventListener("click",function(){
  fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(collect())})
   .then(function(r){ if(!r.ok) throw new Error("bad"); return r.json(); })
   .then(function(j){ last=j; document.getElementById("err").textContent=""; render(); })
   .catch(function(){ document.getElementById("err").textContent=t("error"); }); });
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(function(j){ last=j;
    if(j.input) FIELDS.forEach(function(f){ if(j.input[f.id]!==undefined) document.getElementById("in_"+f.id).value=j.input[f.id]; });
    document.getElementById("err").textContent=""; render(); }); });
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(function(j){ last=j; render(); }).catch(function(){});
</script></body></html>
`;
