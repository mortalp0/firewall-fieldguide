const formatFilter=document.getElementById('form-filter');
for(const format of new Set(devices.map(d=>d.formFactor))) formatFilter.add(new Option(format,format));
document.getElementById('reset').onclick=()=>{
  document.getElementById('search').value='';
  formatFilter.value='';byId('min-ng').value=byId('min-tp').value='';
  document.getElementById('sort').value='asc';
  renderCatalog();
};
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function display(obj){return obj?.display ?? "Sin dato";}
function searchable(d){return [d.model,"FG-"+d.series,d.series,d.formFactor,d.performance?.ngfw?.display,d.performance?.firewall?.raw,d.hardware?.interfaces?.display].filter(Boolean).join(" ").toLowerCase();}
function renderCatalog(){
  const term=document.getElementById('search').value.trim().toLowerCase();
  const ff=document.getElementById('form-filter').value;
  const mode=document.getElementById('sort').value;
  const limits=['min-ng','min-tp'].map(id=>byId(id).validity.valid?Number(byId(id).value):Infinity);
  let list=devices.filter(d=>meets(d,...limits)&&(!term||searchable(d).includes(term))&&(!ff||d.formFactor===ff));
  const score=d=>mode==='fwAsc'||mode==='fwDesc'?d.performance.firewall.sortValue:mbps(d,'ngfw');
  const direction=mode==='desc'||mode==='fwDesc'?-1:1;
  list.sort((a,b)=>mode==='alpha'?a.model.localeCompare(b.model,'es',{numeric:true}):direction*(score(a)-score(b)));
  const root=document.getElementById('catalog');
  document.getElementById('count').textContent=list.length+' de '+devices.length+' equipos';
  if(!list.length){root.innerHTML='<div class="empty">No se encontraron equipos con esos criterios.</div>';return;}
  root.innerHTML=list.map(d=>`<article class="device-card">
    <div class="device-top"><div><div class="device-name">${esc(d.model)}</div><div class="device-sub">${esc(d.formFactor)} · Serie ${esc(d.series)}</div></div></div>
    <div class="metric-highlight"><small>NGFW Throughput</small><strong>${esc(display(d.performance.ngfw))}</strong><a class="btn" href="${esc(d.documentation.datasheetUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Ficha PDF de ${esc(d.model)}">Ficha PDF ↗</a></div>
    <div class="metric-list">
      ${[['IPS',d.performance.ips],['Firewall Throughput',{display:d.performance.firewall.raw}],['Threat Protection',d.performance.threatProtection],['Sesiones concurrentes',d.capacity.concurrentSessions],['Interfaces',d.hardware.interfaces]].map(([k,v])=>`<div class="metric-row"><span>${k}</span><b>${esc(v?.display??"Sin dato")}</b></div>`).join('')}
    </div>
    <div class="card-actions"><button class="btn primary" aria-haspopup="dialog" aria-label="Ver hardware de ${esc(d.series)}" onclick="openHardware(devices.find(item=>item.id==='${d.id}'))">Ver hardware</button></div>
  </article>`).join('');
}
['search','form-filter','sort'].forEach(id=>document.getElementById(id).addEventListener(id==='search'?'input':'change',renderCatalog));
const byId=id=>document.getElementById(id);
function mbps(device,key){
 const metric=device.performance[key];
 return metric?.value==null ? NaN : metric.value*({Mbps:1,Gbps:1000,Tbps:1000000}[metric.unit]);
}
function meets(d,ng,tp){
 return mbps(d,'ngfw')>=ng && mbps(d,'threatProtection')>=tp;
}

for(const id of ['min-ng','min-tp'])byId(id).oninput=renderCatalog;
for(const key of ['dark','compact']){
  const control=document.getElementById(key);
  const apply=value=>{
    document.documentElement.classList.toggle(key,value);
    control.setAttribute('aria-pressed',String(value));
  };
  try{apply(localStorage.getItem('fieldguide.'+key)==='true')}catch{}
  control.onclick=()=>{
    const value=control.getAttribute('aria-pressed')!=='true';
    apply(value);
    try{localStorage.setItem('fieldguide.'+key,String(value))}catch{}
  };
}
renderCatalog();
