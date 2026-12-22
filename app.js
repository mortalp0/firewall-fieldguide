const labels = {
  ipsecVpn:"IPsec VPN Throughput", ips:"IPS Throughput", ngfw:"NGFW Throughput",
  threatProtection:"Threat Protection Throughput", firewallLatency:"Firewall Latency",
  sslVpn:"SSL VPN Throughput", concurrentSessions:"Sesiones concurrentes",
};
const formatFilter=document.getElementById('form-filter');
for(const format of new Set(devices.map(d=>d.formFactor))) formatFilter.add(new Option(format,format));
document.getElementById('reset').onclick=()=>{
  document.getElementById('search').value='';
  formatFilter.value='';byId('min-ng').value=byId('min-tp').value='';
  document.getElementById('sort').value='asc';
  renderCatalog();
};
let selected = ["","",""];
function showView(name){
  document.querySelectorAll('main section[id^="view-"]').forEach(s=>s.classList.add('hidden'));
  document.getElementById('view-'+name).classList.remove('hidden');
  document.querySelectorAll('.nav button').forEach(b=>{
    const active=b.dataset.view===name;
    b.classList.toggle('active',active);
    if(active)b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  });
  document.getElementById('crumb').textContent=({catalog:"CATÁLOGO",compare:"COMPARADOR",docs:"DOCUMENTACIÓN",credits:"CRÉDITOS",sizing:"DIMENSIONAMIENTO"})[name];
  const title=byId('view-'+name).querySelector('h1');
  title.tabIndex=-1;
  title.focus({preventScroll:true});
  window.scrollTo(0,0); if(name==="catalog") renderCatalog(); if(name==="compare") renderCompare();
}
document.querySelectorAll('.nav button').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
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
    <div class="card-actions"><button class="btn" aria-haspopup="dialog" aria-label="Ver hardware de ${esc(d.series)}" onclick="openHardware(devices.find(item=>item.id==='${d.id}'))">Ver hardware</button><button class="btn primary" onclick="addCompare('${d.id}')">${selected.includes(d.id)?'Ver en comparador':selected.every(Boolean)?'Cambiar selección':'Añadir al comparador'}</button></div>
  </article>`).join('');
}
function addCompare(id){
  if(selected.includes(id)){showView('compare');return;}
  const empty=selected.indexOf(""); if(empty>=0)selected[empty]=id; else {
    if(!confirm('Ya seleccionaste tres equipos. ¿Reemplazar '+devices.find(d=>d.id===selected[2]).model+' por '+devices.find(d=>d.id===id).model+'?'))return;
    selected[2]=id;
  }
  showView('compare');
}
function renderCompare(){
  const selects=document.getElementById('compare-selects');
  selects.innerHTML=selected.map((id,i)=>`<select class="field" aria-label="Equipo ${i+1}" data-slot="${i}"><option value="">Seleccionar equipo ${i+1}</option>${devices.map(d=>`<option value="${d.id}" ${d.id===id?'selected':selected.includes(d.id)?'disabled':''}>${esc(d.model)}</option>`).join('')}</select>`).join('');
  selects.querySelectorAll('select').forEach(s=>s.addEventListener('change',()=>{const v=s.value;const slot=Number(s.dataset.slot);if(v&&selected.some((x,i)=>x===v&&i!==slot)){s.value=selected[slot];return;}selected[slot]=v;renderCompare();selects.querySelectorAll("select")[slot].focus();}));
  const chosen=selected.map(id=>devices.find(d=>d.id===id)).filter(Boolean);
  byId('compare-table').scrollLeft=0;byId('pan').hidden=true; if(!chosen.length){byId('diff-only').checked=false;byId('diff-only').disabled=true;byId('diff-count').textContent='';document.getElementById('compare-table').innerHTML='<div class="empty">Selecciona uno o más equipos para generar la comparación.</div>';return;}
  const rows=[];
  rows.push({section:'Identificación'});
  rows.push({label:'Formato físico',get:d=>d.formFactor});
  rows.push({section:'Rendimiento'});
  rows.push({label:'Firewall Throughput (UDP 1518/512/64 B)',get:d=>d.performance.firewall.raw});

  for(const k of ['ngfw','threatProtection','ips']) rows.push({label:labels[k],get:d=>display(d.performance[k])});
  rows.push({label:labels.concurrentSessions,get:d=>display(d.capacity.concurrentSessions)});
  rows.push({section:'Hardware'});
  rows.push({label:'Interfaces',get:d=>d.hardware.interfaces.display});
  const head=`<thead><tr><th>Especificación</th>${chosen.map(d=>`<th>${esc(d.model)}</th>`).join('')}</tr></thead>`;
  const body=comparisonRows(rows,chosen);
  document.getElementById('compare-table').innerHTML=`<table class="compare-table" style="--cols:${chosen.length}">${head}<tbody>${body}</tbody></table>`;syncPan();
}
document.getElementById('clear-compare').addEventListener('click',()=>{selected=["","",""];renderCompare();});
['search','form-filter','sort'].forEach(id=>document.getElementById(id).addEventListener(id==='search'?'input':'change',renderCatalog));
document.getElementById('docs-list').innerHTML=[
  {name:'Fortinet Product Matrix',desc:'Matriz oficial de productos FortiGate',url:'https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf'},
  {name:'Fortinet Product Compare',desc:'Comparador del fabricante',url:'https://www.fortinet.com/products/product-compare'}
].map(x=>`<div class="doc"><div><strong>${x.name}</strong><small>${x.desc}</small></div><a class="btn" href="${x.url}" target="_blank" rel="noopener noreferrer">Abrir ↗</a></div>`).join('')+
devices.map(d=>`<div class="doc"><div><strong>${esc(d.model)}</strong><small>Ficha · Guía de hardware · Matriz</small></div><div class="hw-docs">${resources(d)}</div></div>`).join('');
const byId=id=>document.getElementById(id);
function mbps(device,key){
 const metric=device.performance[key];
 return metric?.value==null ? NaN : metric.value*({Mbps:1,Gbps:1000,Tbps:1000000}[metric.unit]);
}
function meets(d,ng,tp){
 return mbps(d,'ngfw')>=ng && mbps(d,'threatProtection')>=tp;
}

const form=byId('scenario'), output=byId('estimate');
form.oninput=()=>output.replaceChildren();
form.onsubmit=e=>{
  e.preventDefault();
  const links=byId('wan').value.split('+').map(x=>x.trim());
  const wan=links.reduce((sum,x)=>sum+Number(x),0);
  const users=Number(byId('users').value), rate=Number(byId('rate').value);
  const margin=Number(byId('margin').value);
  const target=users*rate*(100+margin)/100;
  if(!links.every(x=>/^\d+(\.\d+)?$/.test(x)&&Number(x)>0)||!Number.isFinite(wan+target)){
    output.textContent='Revisa los valores. Ejemplo WAN válido: 500+250';return;
  }
  const matches=devices.filter(d=>meets(d,target,target)).sort((a,b)=>mbps(a,'ngfw')-mbps(b,'ngfw'));
  output.innerHTML='<strong>'+esc(byId('site').value)+' · '+users+' × '+rate+' × (1 + '+margin+'/100) = '+target+' Mbps</strong><br>WAN agregada: '+wan+' Mbps. '+(wan<target?'Capacidad WAN insuficiente. ':'')+'La suma supone reparto de carga.<br>'+
    (matches.length?'Primeros candidatos por NGFW ('+matches.length+' cumplen ambos umbrales)<br>'+matches.slice(0,3).map(d=>'<button class="btn" onclick="addCompare(\''+d.id+'\')">'+esc(d.model)+' · Comparar</button>').join(' '):'Ningún modelo cumple ambos umbrales.');
};
byId('diff-only').onchange=renderCompare;
for(const id of ['min-ng','min-tp'])byId(id).oninput=renderCatalog;
function comparisonRows(rows,chosen){
 const control=byId('diff-only');
 control.disabled=chosen.length<2;
 let header='',html='',count=0;
 for(const row of rows){
  if(row.section){header=row.section;continue;}
  const values=chosen.map(d=>String(row.get(d)));
  const different=new Set(values.map(v=>v.replace(/\s+/g,' ').trim())).size>1;
  if(different)count++;
  if(!control.disabled&&control.checked&&!different)continue;
  if(header){html+='<tr class="section-row"><td colspan="'+(chosen.length+1)+'">'+esc(header)+'</td></tr>';header='';}
  html+='<tr class="'+(different?'different':'')+'"><td>'+(different?'<span aria-label="Diferencia">≠ </span>':'')+esc(row.label)+'</td>'+values.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>';
 }
 byId('diff-count').textContent=control.disabled?'Selecciona al menos dos equipos':count+' filas con diferencias';
 return html||'<tr><td colspan="'+(chosen.length+1)+'">Sin diferencias visibles</td></tr>';
}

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
function syncPan(){
  const box=byId('compare-table');
  byId('pan').hidden=box.scrollWidth<=box.clientWidth+1;
}
new ResizeObserver(syncPan).observe(byId('compare-table'));

const docs=[...byId('docs-list').querySelectorAll('.doc')];
const normalizeDoc=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
for(const doc of docs){
  const action=doc.querySelector('a,button');
  const title=doc.querySelector('strong').textContent;
  if(!action.hasAttribute('aria-label'))action.setAttribute('aria-label','Abrir '+title);
  doc.dataset.search=normalizeDoc(title+' '+doc.querySelector('small').textContent);
  if(action.hasAttribute('data-pdf'))action.textContent='Abrir PDF';
}
function filterDocs(){
  const term=normalizeDoc(byId('doc-query').value);
  let total=0;
  for(const doc of docs){
    doc.hidden=!doc.dataset.search.includes(term);
    if(!doc.hidden)total++;
  }
  byId('doc-total').textContent=total?total+' de '+docs.length+' documentos':'Sin resultados. Prueba con otro modelo.';
}
byId('doc-query').addEventListener('input',filterDocs);
filterDocs();

showView('catalog');
