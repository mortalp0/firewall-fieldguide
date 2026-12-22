// Coordinates are fractions of the panel width. A double bank reads down each column.
const range=(a,b,p='')=>Array.from({length:b-a+1},(_,i)=>p+(a+i));
const models={
 '120G':'35:r1-8 52:r9-16 67:x1-4 75:s17-24',
 '200G':'31:r1-8 46:m9-16 66:x1-8 81:s17-20',
 '400G':'21:mWAN1,WAN2,LAN1,LAN2,LAN3,LAN4,LAN5,LAN6 37:s7-14 52:s15-22 68:x1-4 78:f5-8',
 '900G':'21:r1-8 36:r9-16 54:s17-24 69:x1-4 77:f5-8',
 '1800F':'19:xHA1,HA2 24:r1-8 39:r9-16 54:s17-24 69:f25-36 89:q37-40',
 '2600F':'19:xHA1,HA2 25:t1-8 40:t9-16 56:f17-24 71:f25-32 87:q33-36',
 '3000F':'22:t1-8 36:t9-16 51:f17-24 65:f25-30 75:fHA1,HA2 81:q31-36',
 '3000G':'22:tWAN1,WAN2 25:t1-6 36:t7-14 51:f15-22 65:f23-28 75:fHA1,HA2 81:q29-34',
 '3200F':'31:hHA1,HA2 35:f1-4 43:h5-6 48:h7-14 78:d15-18!',
 '3500F':'22:fHA1,HA2 25:f1-6 36:f7-14 51:f15-22 65:f23-30 81:q31-36',
 '3500G':'22:fHA1,HA2 26:fWAN1,WAN2 29:f1-2 33:f3-10 48:f11-18 63:f19-26 78:q27-30 88:d31-32!',
 '3700F':'31:hHA1,HA2 35:f1-4 43:h5-6 48:h7-14 63:h15-22 78:d23-26!',
 '3800G':'21:hHA1,HA2 26:bHA3,HA4 32:hWAN1,WAN2 35:h1-6 46:h7-14 60:b15-18 70:d19-22!',
 '4200F':'22:fHA1,HA2 26:fAUX1,AUX2 32:f1-8 47:f9-16 62:q17-20 74:q21-24',
 '4400F':'22:fHA1,HA2 26:fAUX1,AUX2 32:f1-8 47:f9-16 62:q17-20 74:q21-24 86:q25-28',
 '4800F':'20:hHA1,HA2 24:hAUX1,AUX2 29:h1-8 44:b9-12 54:b13-16 64:b17-20 74:d21-28'
};
models['700G']=models['400G'];
const media={r:'RJ45 · 1 GE',m:'RJ45 · 5 GE',t:'RJ45 · 10 GE',a:'RJ45 · 2.5 GE',s:'SFP · 1 GE',x:'SFP+ · 10 GE',f:'SFP28 · 25 GE',h:'SFP56 · 50 GE',q:'QSFP28 · 100 GE',b:'QSFP56 · 200 GE',d:'QSFP-DD · 400 GE',u:'USB',c:'Consola local',p:'Alimentación',v:'Ventilación',l:'Indicadores de estado'};
const viewer=document.getElementById('viewer'),diagram=document.getElementById('diagram');
let current,zoom=1;
const rect=(x,y,w,h,c,r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function socket(type){
 const metal=rect(0,0,44,32,'#41505b')+rect(1,1,42,30,'url(#steel)');
 const pins=repeat(8,i=>rect(11+i*3,8,1.6,7,'#edbe67',0));
 if(type==='u')return rect(3,6,38,20,'#435260')+rect(5,8,34,16,'#081827')+rect(7,10,30,5,'#258cca');
 if(type==='dc')return rect(11,0,22,32,'#2d3c46')+rect(17,4,10,9,'#0c1720')+rect(17,19,10,9,'#0c1720');
 if(type==='p')return rect(0,0,44,32,'#283640')+rect(4,3,36,26,'#0d1721')+repeat(3,i=>rect(10+i*10,i===1?6:14,4,10,'#c0c9c9'));
 if('rmtac'.includes(type))return metal+'<path fill="#101e27" d="M5 6H39V23H30V28H14V23H5Z"/>'+pins+rect(3,1,8,3,'#37ab79')+rect(33,1,8,3,'#89999c');
 return metal+rect(2,4,40,24,'#172734')+rect(5,7,34,16,'#08141e')+pins+rect(6,23,32,3,'#84949c')+rect(18,28,8,3,'#43be94');
}
function renderFace(rear){
 const s=current.series, modular=/^(7081|7121)/.test(s), desktop=current.formFactor==='Desktop';
 const W=desktop?880:1500, H=modular?(s==='7081F'?1770:2350):desktop?176:Math.max(166,parseInt(current.formFactor)*148);
 const y=H-84, items=[];
 let art=rect(1,1,W-2,H-2,'#6e808a',9)+rect(4,4,W-8,H-8,'url(#steel)',8)+rect(11,11,W-22,H-22,'#edf1f2',5);
 const textAt=(x,y,t,size=16)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#182f3c" font-size="${size}" font-weight="700">${t}</text>`;
 const vent=(x,y,w,h)=>{art+=rect(x,y,w,h,'url(#holes)')};
 function target(x,y,w,h,name,detail,shape){
  const id=items.length;
  items.push(name+' · '+detail);
  art+=`<g transform="translate(${x} ${y})" role="button" tabindex="0" aria-label="${name} · ${detail}" data-pin="${id}" aria-pressed="false"><title>${name} · ${detail}</title><rect class="hit" width="${w}" height="${h}" rx="4"/>${shape}</g>`;
 }
 function pin(x,cy,type,label,side=1,w=46,note='',prefix=''){
  const top=side===0;
  const j=top?22:2;
  const svg=`<g transform="translate(2 ${j}) scale(${(w-4)/44} 1)">${socket(type==='p'&&label.startsWith('DC')?'dc':type)}</g>`+textAt(w/2,top?17:50,label,label.length>4?11:label.length>2?13:16);
  if(type==='p'&&label.startsWith('DC'))note+=' · Adaptador externo';
  target(x,cy-(top?56:0),w,56,prefix+label,media[type]+note,svg);
 }
 function bank(x,cy,type,labels,one=false,w=46,note='',prefix=''){
  labels.forEach((label,i)=>pin(x+Math.floor(i/(one?1:2))*w,cy,type,label,one?1:i%2,w,note,prefix));
 }
 function service(x,cy,stack=true){
  if(stack){pin(x,cy,'c','CON',0);pin(x,cy,'u','USB')}
  else{pin(x,cy,'u','USB');pin(x+48,cy,'c','CON')}
 }
 function lights(x,cy,n){
  target(x,cy,20*n,44,'LED',media.l,repeat(n,i=>rect(i*20+4,7,10,9,i%3?'#64817a':'#36b57b'))+textAt(10*n,35,'STATUS',11));
 }
 function fan(x,fy,w,h,label){
  const r=Math.min(w,h)*.42;
  target(x,fy,w,h,label,media.v,`<g transform="translate(${w/2} ${h/2})"><circle r="${r}" fill="#20323e"/>${repeat(7,i=>`<ellipse rx="${r*.19}" ry="${r*.47}" cy="${-r*.48}" fill="#53636c" transform="rotate(${i*360/7})"/>`)}<circle r="${r*.2}" fill="#25333d"/><circle r="${r}" fill="url(#mesh)"/></g>`);
 }
 for(const x of [20,W-20])for(const z of [21,H-21])art+=`<circle cx="${x}" cy="${z}" r="6" fill="#83929b"/>`+rect(x-4,z-1,8,2,'#304651');
 if(!rear)art+=textAt(desktop?93:105,38,'FG-'+s,19);

 if(modular){
  const count=s==='7081F'?8:12;
  if(rear){
   const rows=count===8?3:4;
   for(let i=0;i<rows*3;i++)fan(48+i%3*470,75+Math.floor(i/3)*540,460,530,'Ventilador · posición '+(i+1));
  }else{
   for(let i=0;i<2;i++){
    const x=600+i*325;
    lights(x,36,3);
    pin(x+72,65,'r','MGMT',1,54,'','SMM '+(i+1)+' · ');
    pin(x+199,65,'c','CON2',1,54,'','SMM '+(i+1)+' · ');
    pin(x+135,65,'c','CON1',1,54,'','SMM '+(i+1)+' · ');
   }
   const slots=[...range(1,count/2).reverse().map(n=>2*n-1),...range(1,count/2).map(n=>2*n)];
   slots.forEach((slot,i)=>{
    const cy=205+i*145, fim=slot<3, prefix='Slot '+slot+' · ';
    art+=rect(30,cy-70,1440,139,'#84939a')+rect(33,cy-67,1434,133,'#dae0e2')+textAt(72,cy+7,slot,26)+textAt(164,cy-36,fim?(count===8?'FIM-7941F':'FIM-7921F'):'FPM-7620F',15);
    if(fim){
     pin(210,cy,'c','CON',0,46,'',prefix);pin(210,cy,'u','USB',1,46,'',prefix);
     bank(268,cy,'r',['MGMT1','MGMT2'],false,58,'',prefix);
     vent(340,cy-48,175,96);
     bank(530,cy,'q',range(1,18),false,64,'',prefix);
     for(let k=0;k<2;k++){
      pin(1110+k*68,cy,'d',19+k,0,66,'',prefix);
      pin(1110+k*68,cy,'q','M'+(k+1),1,66,'',prefix);
     }
     bank(1250,cy,'f',['M3','M4'],false,50,'',prefix);
     art+=rect(1350,cy-53,28,106,'#667782')+rect(1390,cy-53,28,106,'#667782');
    }else{
     pin(225,cy,'c','CON',1,48,'',prefix);vent(300,cy-55,642,110);
     bank(960,cy,'d',['1','2'],true,80,'',prefix);
     bank(1190,cy,'f',range(3,10),false,54,'',prefix);
    }
   });
   bank(750-(count===8?300:400),H-151,'p',range(1,count===8?6:8,'PSU'),true,100);
  }
 }else if(desktop){
  if(['30G','90G'].includes(s)&&rear){
   vent(55,31,600,110);bank(690,82,'p',s==='30G'?['DC']:['DC1','DC2'],true,60);
  }else if(!rear&&!['30G','90G'].includes(s)){
   lights(295,83,3);lights(465,83,['40F','50G'].includes(s)?5:10);
  }else if(s==='30G'){
   pin(151,81,'c','CON');lights(268,70,3);bank(451,81,'r',['WAN','1','2','A'],true,82);
  }else if(['80F','90G'].includes(s)){
   const is80=s==='80F', offset=is80?94:169;
   service(offset,86);
   const note=' · Par compartido WAN/SFP del mismo número. Solo un medio activo.';
   bank(offset+84,86,is80?'s':'x',range(1,2,is80?'SFP':'SFP+'),false,67,note);
   bank(offset+186,86,is80?'r':'t',['WAN1','WAN2'],false,70,note);
   bank(offset+315,86,'r',[...range(1,6),'A','B'],false,58);
   if(is80)bank(750,88,'p',['DC1','DC2'],true,48);
  }else{
   const small=['40F','50G'].includes(s);
   pin(55,80,'p','DC');
   if(s==='70G')service(141,85);
   else{pin(108,80,'u','USB');pin(162,80,'c','CON')}
   if(small){vent(248,48,227,68);bank(540,80,'r',['WAN','A','3','2','1'],true,58)}
   else{
    bank(244,80,'r',s==='70G'?['WAN2','WAN1','B','A','6']:['WAN2','WAN1','DMZ','B','A'],true,58);
    bank(548,80,'r',['5','4','3','2','1'],true,58);
   }
  }
 }else if(rear){
  const high=['4200F','4400F','4800F'].includes(s);
  const split=['3200F','3500F','3700F','3800G'].includes(s);
  if(high){
   const n=s==='4200F'?2:4;
   for(let i=0;i<n;i++)pin(55,H-98-(n-i-1)*109,'p','PSU',1,125,' · Posición '+(i+1));
   vent(220,H/3,132,H/2);
  }else if(split){
   for(const x of [50,1320]){
    pin(x,70,'p','PSU',1,122);
    if(s==='3800G')pin(x,209,'p','PSU',1,122);
   }
  }else if(H===166){
   const right=s==='900G';
   bank(right?1120:97,72,'p',right?['PSU','PSU']:['AC'],true,150);
   if(!right)pin(1260,72,'p','AC',1,150);
   target(right?253:410,30,right?812:680,106,'Rejilla',media.v,rect(0,0,right?812:680,106,'url(#holes)'));
  }else bank(1100,H-102,'p',['PSU','PSU'],true,145);
  if(H>166){
   const n=split&&s!=='3800G'?4:3;
   for(let i=0;i<n;i++)fan((high?380:split?196:50)+i*(split?1100:1000)/n,33,(split?1100:1000)/n,H-66,'Ventilador · posición '+(i+1));
  }
 }else{
  if(H>166)for(let i=0;i<4;i++)vent(202+i*312,28,295,H-191);
  const small=['120G','200G'].includes(s), dual=['400G','700G','900G'].includes(s);
  const mg=small?(s==='120G'?444:290):dual?224:['1800F','2600F','3800G'].includes(s)?222:244;
  if(dual){pin(60,y,'u','USB');pin(106,y,'u','USB');pin(160,y,'c','CON')}
  else service(mg-(['120G','3000F','3000G','3200F','3500F','3500G','3700F'].includes(s)?110:66),y,!['120G','3000F','3000G','3200F','3500F','3500G','3700F'].includes(s));
  if(small||dual){
   pin(mg,y,dual?'a':'r','HA',0,52);pin(mg,y,'r','MGMT',1,52);
  }else bank(mg,y,['1800F','2600F','4200F','4400F'].includes(s)?'r':'t',['MGMT1','MGMT2'],false,55);
  if(s==='200G'){vent(361,43,88,86);vent(909,43,62,86)}
  if(s==='120G')vent(727,44,39,84);
  if(['400G','700G'].includes(s))vent(1300,44,130,84);
  if(s==='900G'){vent(749,42,54,90);vent(1360,42,77,90)}
  if(['3200F','3700F'].includes(s))vent(326,y-43,116,85);
  if(s==='4200F')vent(1270,y-46,170,92);
  const banks=models[s].split(' ');
  banks.forEach((token,i)=>{
   const [pos,body]=token.split(':'),type=body[0],one=body.endsWith('!');
   const list=body.slice(1).replace('!','');
   const labels=list.includes('-')?range(...list.split('-').map(Number),type==='x'||(dual&&type==='f')?'X':dual&&type==='s'&&s!=='900G'?'LAN':''):list.split(',');
   const x=Number(pos)*15, next=i+1<banks.length?parseInt(banks[i+1])*15:1450;
   const width=Math.min('qbd'.includes(type)?71:49,(next-x-2)*(one?1:2)/labels.length);
   bank(x,y,type,labels,one,width,s==='1800F'&&type==='q'?' · 100 GE requiere FortiOS 7.4+':'');
  });
 }
 diagram.innerHTML=`<svg role="group" aria-label="FG-${s} · ${rear?'Posterior':'Frontal'}" viewBox="0 0 ${W} ${H}" style="min-width:${(desktop?545:1030)*zoom}px;width:${zoom*100}%">
 <defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#fcffff"/><stop offset=".5" stop-color="#bbc7cd"/><stop offset="1" stop-color="#8c9da7"/></linearGradient>
 <pattern id="holes" width="15" height="14" patternUnits="userSpaceOnUse"><rect width="11" height="9" rx="2" fill="#35424a"/></pattern>
 <pattern id="mesh" width="17" height="17" patternUnits="userSpaceOnUse"><path d="M0 17V0H17" stroke="#cdd7db" stroke-width="4" fill="none"/></pattern></defs>${art}</svg>`;
 diagram.scrollTo(0,0);
 const pins=diagram.querySelectorAll('[data-pin]');
 function select(el){
  diagram.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
  el.setAttribute('aria-pressed','true');
  byId('part').textContent=items[el.dataset.pin];
 }
 for(const el of pins){
  el.onclick=el.onfocus=()=>select(el);
  el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();select(el)}};
 }
 select(pins[0]);
 for(const b of viewer.querySelectorAll('[data-face]'))b.setAttribute('aria-pressed',String((b.dataset.face==='rear')===rear));
}
viewer.onclick=e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.face)renderFace(b.dataset.face==='rear');
 if(b.dataset.zoom){
  zoom=Math.max(1,Math.min(4,zoom+Number(b.dataset.zoom)));
  diagram.firstElementChild.style.width=zoom*100+'%';
  diagram.firstElementChild.style.minWidth=(current.formFactor==='Desktop'?545:1030)*zoom+'px';
 }
};

function resources(d){
 const {guideUrl,datasheetUrl,matrixUrl}=d.documentation;
 const name=d.series==='40F'?'Arquitectura':guideUrl.includes('supplement')?'Suplemento':'Guía';
 return [[datasheetUrl,'Ficha PDF'],[guideUrl,name],[matrixUrl,'Matriz']].map(([url,text])=>
 `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${text} · ${esc(d.series)}">${text} ↗</a>`).join(' ');
}
function openHardware(d){
 current=d;zoom=1;
 byId('hw-title').textContent='FG-'+d.series+' · '+d.formFactor;
 byId('hw-links').innerHTML=resources(d);
 renderFace(false);
 viewer.showModal();
}



