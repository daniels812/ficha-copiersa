{
const F=window.ficha;if(F){
const {$,calc,esc,f0,f2,pd}=F;
const NL=String.fromCharCode(10);
const sec=document.createElement('section');sec.id='pf';sec.setAttribute('aria-label','Proforma');
sec.innerHTML=`<div>
 <div class="card"><h2>Proforma</h2>
  <div class="row">
   <div><label for="fNum">N.º de proforma</label><input id="fNum"></div>
   <div><label for="fFec">Fecha</label><input id="fFec" type="date"></div>
   <div><label for="fTipo">Tipo</label><select id="fTipo"><option value="1">Reparación (OP1)</option><option value="2">Venta / actualización (OP2)</option><option value="3">Renta / outsourcing (OP3)</option></select></div>
   <div id="fRepW"><label for="fRep">Tipo de reparación</label><select id="fRep"><option value="p">Reparación parcial</option><option value="t">Reparación total</option><option value="m">Mantenimiento y suministros</option></select></div>
   <div><label for="fVal">Validez (días)</label><input id="fVal" type="number" inputmode="numeric" value="15"></div>
  </div>
 </div>
 <div class="card"><h2>Cliente</h2>
  <label for="fCli">Razón social</label><input id="fCli">
  <div class="row">
   <div><label for="fRuc">RUC</label><input id="fRuc" inputmode="numeric"></div>
   <div><label for="fCon">Contacto</label><input id="fCon"></div>
   <div><label for="fMail">Correo</label><input id="fMail" type="email"></div>
   <div><label for="fTel">Teléfono</label><input id="fTel" type="tel"></div>
  </div>
  <label for="fDir">Dirección</label><input id="fDir">
 </div>
 <div class="card" id="fItC"><h2>Detalle</h2>
  <div class="it"><span class="note">Descripción</span><span class="note">Cant.</span><span class="note">P. unit. USD</span><span></span></div>
  <div class="its" id="fIts"></div>
  <div class="qa" id="fQa"></div>
  <p class="note" id="fQn"></p>
 </div>
 <div class="card" id="fPP"><h2>Equipo del cliente como parte de pago</h2>
  <div class="row">
   <div><label for="ppTip">Tipo de equipo</label><select id="ppTip"><option value="rg">Ricoh grande</option><option value="rp">Ricoh pequeño</option><option value="ot">Otra marca</option></select></div>
   <div><label for="ppVal">Valor reconocido (USD)</label><input id="ppVal" type="number" step="any" inputmode="decimal" placeholder="0 = sin parte de pago"></div>
   <div><label for="ppMod">Marca y modelo</label><input id="ppMod"></div>
   <div><label for="ppSer">Serie</label><input id="ppSer"></div>
   <div><label for="ppCon">Contador</label><input id="ppCon" type="number" inputmode="numeric"></div>
   <div><label for="ppEst">Estado</label><input id="ppEst" placeholder="Completo, funcionando…"></div>
  </div>
  <p class="note" id="ppRef"></p>
  <button type="button" class="pick" id="ppFicha">Traer el equipo de la ficha</button>
 </div>
 <div class="card" id="fRen"><h2>Tarifa de renta</h2>
  <div class="row">
   <div><label for="rMin">Pago mínimo mensual (USD)</label><input id="rMin" type="number" step="any" inputmode="decimal"></div>
   <div><label for="rBn">Clic B/N (USD)</label><input id="rBn" type="number" step="any" inputmode="decimal"></div>
   <div><label for="rCo">Clic color (USD)</label><input id="rCo" type="number" step="any" inputmode="decimal"></div>
   <div><label for="rPa">Papel incluido, por clic (USD)</label><input id="rPa" type="number" step="any" inputmode="decimal"></div>
   <div><label for="rVol">Volumen estimado (págs. B/N al mes)</label><input id="rVol" type="number" inputmode="numeric"></div>
   <div><label for="rPlazo">Plazo del contrato (meses)</label><input id="rPlazo" type="number" inputmode="numeric"></div>
   <div><label for="rEsc">Escaneo excedente, por escaneo (USD)</label><input id="rEsc" type="number" step="any" inputmode="decimal" value="0.01"></div>
  </div>
  <label for="rInc">Incluye</label><input id="rInc">
  <p class="note">Rangos: mínimo USD 100 + IVA (equipos pequeños 80–70), B/N 0,020 (piso 0,015), color 0,10 (piso 0,08–0,06), papel +0,01 por clic. Se borran de la proforma los campos vacíos.</p>
 </div>
 <div class="card"><h2>Pago y condiciones</h2>
  <div class="row">
   <div id="fPagoW"><label for="fPago">Forma de pago</label><select id="fPago"><option value="c">Contado</option><option value="t3">Tarjeta, 3 meses sin intereses</option><option value="t6">Banco Pichincha, 6 meses sin intereses</option><option value="ct6">Contado o Banco Pichincha 6 meses</option><option value="cd">Crédito directo 50 / 25 / 25</option><option value="o">Otra (en observaciones)</option></select></div>
   <div id="fDescW"><label for="fDesc">Descuento por contado (%)</label><input id="fDesc" type="number" step="any" inputmode="decimal" value="0"></div>
   <div><label for="fIva">IVA (%)</label><input id="fIva" type="number" step="any" inputmode="decimal" value="15"></div>
   <div><label for="fEnt">Entrega / instalación</label><input id="fEnt"></div>
  </div>
  <label for="fGar">Garantía</label><input id="fGar">
  <label for="fObs">Observaciones</label><textarea id="fObs" rows="2"></textarea>
 </div>
 <div class="card"><h2>Asesor</h2>
  <div class="row">
   <div><label for="aNom">Nombre</label><input id="aNom" value="Daniel Salas"></div>
   <div><label for="aCar">Cargo</label><input id="aCar" value="Gerente Comercial"></div>
   <div><label for="aTel">Teléfono</label><input id="aTel" type="tel" value="096 209 2356"></div>
   <div><label for="aMail">Correo</label><input id="aMail" type="email" value="comercial_1@copiersa.com"></div>
  </div>
  <label for="aEmp">Línea adicional en el encabezado (opcional)</label><input id="aEmp" placeholder="Razón social, RUC, matriz y teléfonos ya salen en el encabezado">
 </div>
</div>
<div>
 <div class="card pfbar">
  <div class="acts">
   <button class="p" id="fPdf">Descargar PDF</button>
   <button id="fCopy">Copiar texto</button>
   <button id="fSave">Guardar proforma</button>
   <button id="fNew">Nueva proforma</button>
  </div>
  <p class="note" style="margin-top:10px"><a id="fWa" href="https://wa.me/" target="_blank" rel="noopener">Enviar por WhatsApp</a></p>
  <div class="note" id="fMsg" role="status"></div>
  <details><summary class="note">Proformas guardadas</summary><ul id="fList"></ul></details>
 </div>
 <div class="paper" id="paper"></div>
</div>`;
$('resu').after(sec);

const PF_F=['fNum','fFec','fTipo','fRep','fVal','fCli','fRuc','fCon','fMail','fTel','fDir','rMin','rBn','rCo','rPa','rVol','rPlazo','rEsc','rInc','ppTip','ppVal','ppMod','ppSer','ppCon','ppEst','fPago','fDesc','fIva','fEnt','fGar','fObs','aNom','aCar','aTel','aMail','aEmp'];
const KEEP=['aNom','aCar','aTel','aMail','aEmp','fIva','fVal'];
let pfIt=[],DL=null;
const gv=id=>$(id).value.trim();
const two=n=>String(n).padStart(2,'0');
const hoyS=()=>{const d=new Date();return `${d.getFullYear()}-${two(d.getMonth()+1)}-${two(d.getDate())}`};
const pfNum=()=>{const y=new Date().getFullYear(),re=new RegExp('^PFI-'+y+'-(\\d+)$');let n=0;try{n=+localStorage.getItem('pf_seq_'+y)||0}catch(e){}
  (window.PF_PRESET||[]).concat(pfStore()).forEach(v=>{const m=re.exec(v.fNum||'');if(m)n=Math.max(n,+m[1])});n++;try{localStorage.setItem('pf_seq_'+y,n)}catch(e){}return `PFI-${y}-${String(n).padStart(4,'0')}`};
// Números antiguos de las proformas preparadas: se pasan al consecutivo nuevo en lo guardado.
(function(){const R={'P261217-MAT1':'PF-2026-0001','P261217-MAT2':'PF-2026-0002','P261217-MAT3':'PF-2026-0003','P261217-MAT4':'PF-2026-0004','P261217-SAL1':'PF-2026-0005'};
  try{const h=JSON.parse(localStorage.getItem('pf_hist')||'[]');let ch=0;h.forEach(v=>{const nn=R[v.fNum];if(!nn)return;ch=1;
    if(/MAT[123]$/.test(v.fNum)&&v.fPago==='c')v.fPago='ct6';v.fObs=String(v.fObs||'').replace(/\s*Forma de pago:[^]*$/,'').trim();v.fNum=nn});
   h.forEach(v=>{if(v.fNum==='PF-2026-0002'&&/no entran en esta reparación/.test(v.fObs||'')){v.fObs='Reparación total con overhaul: cubre las tarjetas electrónicas, la unidad de fusión, la unidad de imagen y el mantenimiento completo del equipo.';ch=1}});if(ch)localStorage.setItem('pf_hist',JSON.stringify(h))}catch(e){}})();
let pfEq='';
const eqTxt=()=>pfEq||[gv('modelo'),gv('serie')&&'serie '+gv('serie')].filter(Boolean).join(', ');
const fc=n=>n.toLocaleString('es-EC',{minimumFractionDigits:2,maximumFractionDigits:3});
const fq=q=>Number.isInteger(q)?String(q):q.toLocaleString('es-EC');
const TIPO={1:'Reparación y mantenimiento',2:'Venta de equipo',3:'Renta / outsourcing'};
const QA={1:['Mantenimiento preventivo','Mantenimiento correctivo','Overhaul','Kit de mantenimiento','Repuesto: ','Tóner','Papel (resma)','Configuración','Asistencia remota'],2:['Equipo nuevo','Instalación y configuración','Logística / transporte','Tóner adicional']};
const msg=t=>{$('fMsg').textContent=t};
const CPS={raz:'COPIERSA S.A.',ruc:'1792413109001',mat:'Matriz: Av. 6 de Diciembre N57-103 y Fray Leonardo Murialdo, Quito',bod:'Bodegas: Calle E10-467 y Av. Jaime Roldós Aguilera, Urb. Mastodontes',tel:'Tel. (02) 2275811 · 3280434 · 3441628',mail:'administracion@copiersa.com'};
const NAVY=[43,35,88],RED=[204,16,24],IMG={};
const toData=(k,u)=>fetch(u).then(r=>r.ok?r.blob():Promise.reject()).then(b=>new Promise(ok=>{const fr=new FileReader();fr.onload=()=>{IMG[k]=fr.result;ok()};fr.readAsDataURL(b)})).catch(()=>{});
toData('cop','logo-copiersa.jpg');toData('ricoh','logo-ricoh.jpg');

function pfData(){
  const t=$('fTipo').value,iva=parseFloat(gv('fIva'))||0,fe=pd(gv('fFec')),vd=parseInt(gv('fVal'))||0;
  const its=pfIt.filter(x=>String(x.d).trim()||parseFloat(x.p)).map(x=>{const q=parseFloat(x.q)||0,p=(parseFloat(x.p)||0)*(x.n?-1:1);return{d:String(x.d).trim(),q,p,t:q*p}});
  const sub=its.reduce((s,x)=>s+x.t,0),ps=$('fPago').value,dp=t!=='3'&&ps==='c'?(parseFloat(gv('fDesc'))||0):0;
  const ppv=t==='2'?(parseFloat(gv('ppVal'))||0):0,desc=sub>0?sub*dp/100:0,base=sub-desc-ppv,iv=base*iva/100,tot=base+iv;
  const g=id=>parseFloat(gv(id)),mn=g('rMin'),bn=g('rBn'),co=g('rCo'),pa=g('rPa'),vol=g('rVol'),es=g('rEsc');
  const ren=[['Pago mínimo mensual',isNaN(mn)?'':`USD ${f2(mn)} + IVA`],['Clic blanco y negro',isNaN(bn)?'':`USD ${fc(bn)}`],['Clic color',isNaN(co)?'':`USD ${fc(co)}`],['Papel incluido, por clic',isNaN(pa)||!pa?'':`+USD ${fc(pa)}`],['Escaneo',isNaN(es)?'':`Sin costo hasta igualar los clics impresos del mes; el excedente, USD ${fc(es)} c/u`],['Plazo del contrato',gv('rPlazo')?gv('rPlazo')+' meses':'']].filter(x=>x[1]);
  const mes=vol&&!isNaN(bn)?Math.max(isNaN(mn)?0:mn,vol*bn):null;
  const est='';// el volumen estimado no va en la proforma: repetía el mínimo y las observaciones
  const PG={c:`Contado${dp?`, con ${dp}% de descuento`:''}.`,t3:`Tarjeta de crédito de cualquier banco, 3 meses sin intereses: 3 cuotas de USD ${f2(tot/3)}.`,t6:`Tarjeta Banco Pichincha, 6 meses sin intereses: 6 cuotas de USD ${f2(tot/6)}.`,ct6:`Contado, o tarjeta Banco Pichincha a 6 meses sin intereses: 6 cuotas de USD ${f2(tot/6)}.`,cd:`Crédito directo: USD ${f2(tot*.5)} a la aprobación, USD ${f2(tot*.25)} a 30 días y USD ${f2(tot*.25)} a 60 días.`,o:'Según lo acordado (ver observaciones).'};
  const fmt=d=>d?d.toLocaleDateString('es-EC'):'';
  const REPT={p:'Reparación parcial',t:'Reparación total',m:'Mantenimiento y suministros'};
  return {t,tipoT:t==='1'?REPT[$('fRep').value]||TIPO[t]:TIPO[t],num:gv('fNum'),fecha:fmt(fe),hasta:fe&&vd?fmt(new Date(fe.getTime()+vd*864e5)):'',
    cli:gv('fCli'),ruc:gv('fRuc'),con:gv('fCon'),mail:gv('fMail'),tel:gv('fTel'),dir:gv('fDir'),
    eq:eqTxt(),eqL:t==='2'?'Equipo actual':'Equipo',its,sub,dp,desc,ppv,base,pp:t==='2'&&ppv?[gv('ppMod'),gv('ppSer')&&'serie '+gv('ppSer'),gv('ppCon')&&'contador '+f0(parseFloat(gv('ppCon'))),gv('ppEst')].filter(Boolean).join(' · ')||'Equipo usado del cliente':'',iva,iv,tot,ren,est,inc:gv('rInc'),
    pago:t==='3'?'':PG[ps],gar:gv('fGar'),ent:gv('fEnt'),obs:t==='3'||ps==='o'?gv('fObs'):gv('fObs').replace(/\s*Forma de pago:[^\n]*$/i,'').trim(),
    aNom:gv('aNom'),aCar:gv('aCar'),aTel:gv('aTel'),aMail:gv('aMail'),emp:gv('aEmp')};
}

function pfText(){const P=pfData();return [`Proforma Copiersa N.º ${P.num} · ${P.fecha}`,`Cliente: ${P.cli}${P.ruc?' · RUC '+P.ruc:''}`,P.tipoT+(P.eq?` · ${P.eqL}: ${P.eq}`:''),
  ...(P.t==='3'?[...P.ren.map(([k,v])=>`${k}: ${v}`),P.est,P.inc&&'Incluye: '+P.inc]:[...P.its.map(x=>`- ${x.d} x${fq(x.q)}: USD ${f2(x.t)}`),`Subtotal: USD ${f2(P.sub)}`,P.desc&&`Descuento por contado (${P.dp}%): -USD ${f2(P.desc)}`,P.ppv&&`Parte de pago (${P.pp}): -USD ${f2(P.ppv)}`,(P.desc||P.ppv)&&`Subtotal con descuentos: USD ${f2(P.base)}`,`IVA ${P.iva}%: USD ${f2(P.iv)}`,`Total: USD ${f2(P.tot)}`]),
  P.pago&&'Pago: '+P.pago,P.gar&&'Garantía: '+P.gar,P.ent&&'Entrega: '+P.ent,P.hasta&&'Válida hasta: '+P.hasta,P.obs&&'Observaciones: '+P.obs,
  [P.aNom,P.aCar,P.aTel&&'Tel. '+P.aTel].filter(Boolean).join(' · ')].filter(Boolean).join(NL)}

function pfPaint(){
  const P=pfData(),row=(k,v)=>v?`<div><span>${k}:</span> ${esc(v)}</div>`:'',h=(t,s)=>s?`<h4>${t}</h4><p>${esc(s)}</p>`:'';
  const det=P.t==='3'
    ?`<table><tbody>${P.ren.map(([k,v])=>`<tr><td>${esc(k)}</td><td class="r"><b>${esc(v)}</b></td></tr>`).join('')||'<tr><td>Completa la tarifa.</td></tr>'}</tbody></table>${P.est?`<p>${esc(P.est)}</p>`:''}${P.inc?`<p><b>Incluye:</b> ${esc(P.inc)}</p>`:''}`
    :`<table><thead><tr><th>Descripción</th><th class="r">Cant.</th><th class="r">P. unit.</th><th class="r">Total</th></tr></thead><tbody>${P.its.map(x=>`<tr><td>${esc(x.d||'—')}</td><td class="r">${fq(x.q)}</td><td class="r">${f2(x.p)}</td><td class="r">${f2(x.t)}</td></tr>`).join('')||'<tr><td colspan="4">Sin ítems todavía.</td></tr>'}</tbody></table>
     <div class="tot"><div><span>Subtotal</span><b>USD ${f2(P.sub)}</b></div>${P.desc?`<div><span>Descuento por contado (${P.dp}%)</span><b>−${f2(P.desc)}</b></div>`:''}${P.ppv?`<div><span>Parte de pago</span><b>−${f2(P.ppv)}</b></div>`:''}${P.desc||P.ppv?`<div><span><b>Subtotal con descuentos</b></span><b>USD ${f2(P.base)}</b></div>`:''}<div><span>IVA ${P.iva}%</span><b>${f2(P.iv)}</b></div><div class="g"><span>Total</span><span>USD ${f2(P.tot)}</span></div></div>`;
  $('paper').innerHTML=`<div class="ph"><div><div class="brand"><img src="logo-copiersa.jpg" alt="Copiersa"></div><div class="emp"><b>${CPS.raz}</b> · RUC ${CPS.ruc}<br>${CPS.mat}<br>${CPS.tel} · ${CPS.mail}${P.emp?'<br>'+esc(P.emp):''}</div></div><div class="pn"><span class="k">PROFORMA</span>N.º<b>${esc(P.num||'—')}</b>${esc(P.fecha)}${P.hasta?`<br>Válida hasta ${esc(P.hasta)}`:''}</div></div>
    <div class="cn">${esc(P.cli||'Cliente')}</div><div class="cl">${row('RUC',P.ruc)}${row('Contacto',P.con)}${row('Correo',P.mail)}${row('Teléfono',P.tel)}${row('Dirección',P.dir)}</div>
    <h3 style="font-size:26px;text-align:center;text-transform:uppercase;letter-spacing:.04em;margin:14px 0 10px">${esc(P.tipoT)}</h3>${P.eq?`<p style="color:#555">${P.eqL}: ${esc(P.eq)}</p>`:''}${det}
    ${P.ppv?h('Equipo recibido como parte de pago',P.pp+' · valor reconocido USD '+f2(P.ppv)):''}${h('Forma de pago',P.pago)}${h('Garantía',P.gar)}${h('Entrega / instalación',P.ent)}${h('Observaciones',P.obs)}
    <div class="ft"><b>${esc(P.aNom)}</b><br>${esc([P.aCar,CPS.raz].filter(Boolean).join(' · '))}<br>${esc([P.aTel&&'Tel. '+P.aTel,P.aMail].filter(Boolean).join(' · '))}</div>
    <div class="fb"><div>${CPS.mat}<br>${CPS.bod}<br>${CPS.tel} · ${CPS.mail}</div><img src="logo-ricoh.jpg" alt="Ricoh"></div>`;
  const dg=P.tel.replace(/[^0-9]/g,''),ph=/^09[0-9]{8}$/.test(dg)?'593'+dg.slice(1):/^5939[0-9]{8}$/.test(dg)?dg:'';
  $('fWa').href=`https://wa.me/${ph}?text=${encodeURIComponent(pfText())}`;
  try{localStorage.setItem('pf_draft',JSON.stringify(pfSnap()))}catch(e){}
}

function pfItems(){$('fIts').innerHTML=pfIt.map((x,i)=>`<div class="it"><input data-i="${i}" data-k="d" value="${esc(x.d)}" aria-label="Descripción"><input data-i="${i}" data-k="q" type="number" step="any" inputmode="decimal" value="${esc(x.q)}" aria-label="Cantidad"><input data-i="${i}" data-k="p" type="number" step="any" inputmode="decimal" value="${esc(x.p)}" aria-label="${x.n?'Valor a descontar (USD)':'Precio unitario (USD)'}"${x.n?' class="neg" placeholder="se resta"':''}><button type="button" data-x="${i}" aria-label="Quitar ítem">✕</button></div>`).join('')||'<p class="note">Agrega ítems con los botones de abajo.</p>'}

const PPR={rg:'Referencia: Ricoh grande hasta USD 200; puede ser más según su estado.',rp:'Referencia: Ricoh pequeño USD 80 a 100.',ot:'Referencia: otras marcas, tope USD 50.'};
function ppFicha(){$('ppMod').value=gv('modelo');$('ppSer').value=gv('serie');$('ppCon').value=gv('actual')}
function pfMode(ch){
  const t=$('fTipo').value;$('fItC').hidden=t==='3';$('fRen').hidden=t!=='3';$('fPagoW').hidden=t==='3';$('fDescW').hidden=t==='3';$('fPP').hidden=t!=='2';$('fRepW').hidden=t!=='1';$('ppRef').textContent=PPR[$('ppTip').value]||'';
  if(ch){$('fDesc').value=t==='2'?10:0;if(t==='2'&&!gv('fGar'))$('fGar').value='12 meses / 100.000 clics'}
  $('fQa').innerHTML=(QA[t]||[]).map((d,i)=>`<button type="button" data-q="${i}">+ ${esc(d.replace(': ',''))}</button>`).join('')+'<button type="button" data-q="x">+ Otro ítem</button>';
  $('fQn').textContent=t==='2'?'Pon el precio del equipo nuevo. La parte de pago va en su propio apartado, abajo.':t==='1'?'Escribe el precio de cada ítem.':'';
}

function pfOpen(){
  if(!gv('fNum'))$('fNum').value=pfNum();
  if(!gv('fFec'))$('fFec').value=hoyS();
  if(!gv('fCli'))$('fCli').value=gv('cliente');
  if(!gv('fCon'))$('fCon').value=gv('contacto');
  const el=F.elegida();if(el&&!pfIt.length&&$('fTipo').dataset.u!=='1'&&$('fTipo').value!==String(el)){$('fTipo').value=String(el);pfMode(true)}
  const r=calc();if(!gv('rVol')&&r.pm)$('rVol').value=Math.round(r.pm);
  [['rMin','t_min'],['rBn','t_bn'],['rCo','t_co'],['rPa','t_pa']].forEach(([a,b])=>{if(!gv(a)&&$(b))$(a).value=$(b).value});
  if(!gv('rInc')&&$('pInc'))$('rInc').value=$('pInc').value;
  if(!gv('ppMod')&&!gv('ppSer'))ppFicha();
  pfItems();pfMode(false);pfPaint();
}
window.pfOpen=pfOpen;

function pfSnap(){const o={it:pfIt,pfEq,t:new Date().toLocaleString('es-EC')};PF_F.forEach(f=>o[f]=$(f).value);return o}
function pfLoad(o){if(o.fRep==null)$('fRep').value='p';PF_F.forEach(f=>{if(o[f]!=null)$(f).value=o[f]});pfEq=o.pfEq||'';pfIt=Array.isArray(o.it)?JSON.parse(JSON.stringify(o.it)):[];pfItems();pfMode(false);pfPaint()}
function pfStore(){try{return JSON.parse(localStorage.getItem('pf_hist')||'[]')}catch(e){return[]}}
const pfPre=()=>{const h=pfStore().map(v=>v.fNum);return (window.PF_PRESET||[]).map((v,i)=>[v,i]).filter(([v])=>!h.includes(v.fNum))};
function pfList(){$('fList').innerHTML=pfPre().map(([v,i])=>`<li><span><b>Preparada</b> · ${esc(v.fNum||'')} · ${esc(v.fCli||'')} · ${esc(v.titulo||'')}</span><button data-p="${i}">Abrir</button></li>`).join('')+pfStore().map((v,i)=>`<li><span>${esc(v.fNum||'')} · ${esc(v.fCli||'Sin cliente')} · ${esc(v.t||'')}</span><button data-i="${i}">Abrir</button></li>`).join('')}
function pfKeep(quiet){try{const h=pfStore().filter(v=>v.fNum!==gv('fNum'));h.unshift(pfSnap());localStorage.setItem('pf_hist',JSON.stringify(h.slice(0,50)));pfList();if(!quiet)msg('Proforma guardada en este iPad.')}catch(e){if(!quiet)msg('Este navegador no permite guardar.')}}

function pfPdf(){
  const P=pfData(),d=new window.jspdf.jsPDF({unit:'mm',format:'a4'}),L=16,R=194,W=178;let y=20;
  const B=(b,s,c)=>{d.setFont('helvetica',b?'bold':'normal');d.setFontSize(s);if(Array.isArray(c))d.setTextColor(c[0],c[1],c[2]);else d.setTextColor(c==null?22:c)};
  const T=(s,x,o)=>d.text(String(s),x,y,o||{});
  const chk=hh=>{if(y+hh>270){d.addPage();y=20}};
  const para=(s,lh)=>{d.splitTextToSize(String(s),W).forEach(l=>{chk(lh||4.6);T(l,L);y+=lh||4.6})};
  d.setFillColor(...NAVY);d.rect(0,0,210,5,'F');d.setFillColor(...RED);d.rect(0,5,210,1.2,'F');
  y=12;let lg=0;if(IMG.cop){try{d.addImage(IMG.cop,'JPEG',L,y,56,12.7);lg=1}catch(e){}}if(!lg){B(1,22,NAVY);d.text('COPIERSA',L,y+9)}
  B(1,16,NAVY);d.text('PROFORMA',R,y+5,{align:'right'});B(1,11,RED);d.text('N.º '+(P.num||''),R,y+10.5,{align:'right'});
  B(0,9,90);d.text('Fecha: '+P.fecha,R,y+15.5,{align:'right'});if(P.hasta)d.text('Válida hasta: '+P.hasta,R,y+20,{align:'right'});
  y+=17;B(1,8.5,NAVY);T(CPS.raz+' · RUC '+CPS.ruc,L);y+=3.8;B(0,8.5,90);T(CPS.mat,L);y+=3.8;T(CPS.tel+' · '+CPS.mail,L);
  if(P.emp){y+=3.8;T(P.emp,L)}
  y+=4;d.setDrawColor(...NAVY);d.setLineWidth(.8);d.line(L,y,R,y);d.setDrawColor(...RED);d.setLineWidth(.4);d.line(L,y+1.1,R,y+1.1);y+=9;
  B(1,12,NAVY);para(P.cli||'Cliente',5.5);B(0,9.5,60);
  [['RUC',P.ruc],['Contacto',P.con],['Correo',P.mail],['Teléfono',P.tel],['Dirección',P.dir]].filter(x=>x[1]).forEach(x=>para(x[0]+': '+x[1]));
  y+=5;chk(14);B(1,16,NAVY);T(P.tipoT.toUpperCase(),(L+R)/2,{align:'center'});y+=8;
  if(P.eq){B(0,9.5,60);para(P.eqL+': '+P.eq)}
  y+=2;
  if(P.t==='3'){
    P.ren.forEach(([k,v])=>{chk(8);B(0,10,40);T(k,L);B(1,10);T(v,R,{align:'right'});y+=2.5;d.setDrawColor(220);d.setLineWidth(.2);d.line(L,y,R,y);y+=5});
    y+=1;B(0,9.5,50);if(P.est)para(P.est);if(P.inc)para('Incluye: '+P.inc);
  }else{
    chk(10);d.setFillColor(...NAVY);d.rect(L,y-4.6,W,7,'F');B(1,9,255);T('Descripción',L+2);T('Cant.',138,{align:'right'});T('P. unit.',164,{align:'right'});T('Total',R-2,{align:'right'});
    y+=7.5;
    P.its.forEach(x=>{const ls=d.splitTextToSize(x.d||'-',104);chk(ls.length*4.4+4);B(0,10,30);ls.forEach((l,i)=>d.text(l,L,y+i*4.4));T(fq(x.q),138,{align:'right'});T(f2(x.p),164,{align:'right'});T(f2(x.t),R,{align:'right'});y+=(ls.length-1)*4.4+2.5;d.setDrawColor(225);d.setLineWidth(.2);d.line(L,y,R,y);y+=5});
    const tr=(k,v,b)=>{chk(8);B(b,b?12:10,b?22:50);T(k,112);T('USD '+f2(v),R,{align:'right'});y+=b?7:5.5};
    y+=1;tr('Subtotal',P.sub);if(P.desc)tr(`Descuento por contado (${P.dp}%)`,-P.desc);if(P.ppv)tr('Parte de pago',-P.ppv);if(P.desc||P.ppv)tr('Subtotal con descuentos',P.base,1);tr(`IVA ${P.iva}%`,P.iv);
    y+=1.5;chk(10);d.setFillColor(...NAVY);d.rect(110,y-5.2,R-110,8,'F');B(1,12,255);T('TOTAL',112);T('USD '+f2(P.tot),R-2,{align:'right'});y+=7;
  }
  y+=3;const s=(hh,t)=>{if(!t)return;chk(12);B(1,10,NAVY);T(hh,L);y+=4.8;B(0,9.5,50);para(t);y+=1.5};
  if(P.ppv)s('Equipo recibido como parte de pago',P.pp+' · valor reconocido USD '+f2(P.ppv));s('Forma de pago',P.pago);s('Garantía',P.gar);s('Entrega / instalación',P.ent);s('Observaciones',P.obs);
  y+=3;chk(20);d.setDrawColor(...RED);d.setLineWidth(.5);d.line(L,y,R,y);y+=6;B(1,10,NAVY);T(P.aNom,L);y+=4.6;B(0,9.5,60);
  T([P.aCar,CPS.raz].filter(Boolean).join(' · '),L);y+=4.6;T([P.aTel&&'Tel. '+P.aTel,P.aMail].filter(Boolean).join(' · '),L);
  const np=d.getNumberOfPages();for(let i=1;i<=np;i++){d.setPage(i);d.setDrawColor(200);d.setLineWidth(.3);d.line(L,277,R,277);B(0,7.5,100);d.text(CPS.mat,L,280.5);d.text(CPS.bod,L,283.8);d.text(CPS.tel+' · '+CPS.mail,L,287.1);if(IMG.ricoh){try{d.addImage(IMG.ricoh,'JPEG',R-17,279.5,17,7)}catch(e){}}d.setFillColor(...NAVY);d.rect(0,292,210,5,'F')}
  return d.output('blob');
}

sec.addEventListener('input',e=>{const k=e.target.dataset.k;if(k){pfIt[+e.target.dataset.i][k]=e.target.value}if(e.target.id!=='fTipo')pfPaint()});
$('fTipo').addEventListener('change',()=>{$('fTipo').dataset.u='1';pfMode(true);pfPaint()});
$('fIts').addEventListener('click',e=>{const b=e.target.closest('button[data-x]');if(!b)return;pfIt.splice(+b.dataset.x,1);pfItems();pfPaint()});
$('ppFicha').onclick=()=>{ppFicha();pfPaint()};
$('ppTip').addEventListener('change',()=>pfMode(false));
$('fQa').addEventListener('click',e=>{const b=e.target.closest('button[data-q]');if(!b)return;const t=$('fTipo').value,k=b.dataset.q,x={d:'',q:'1',p:''};
  if(k!=='x'){const dd=QA[t][+k];x.d=dd;if(dd==='Equipo nuevo'){x.d='Equipo multifunción nuevo: ';x.p=gv('pventa')}if(dd==='Parte de pago'){x.d='Parte de pago: '+(eqTxt()||'equipo actual');x.n=1}}
  pfIt.push(x);pfItems();pfPaint();const rows=$('fIts').querySelectorAll('.it'),last=rows[rows.length-1];if(last)last.querySelector(!x.d||x.d.endsWith(': ')?'[data-k=d]':'[data-k=p]').focus()});
$('fCopy').onclick=async()=>{try{await navigator.clipboard.writeText(pfText());msg('Proforma copiada. Pégala en WhatsApp o en un correo.')}catch(e){msg('No se pudo copiar en este navegador.')}};
$('fSave').onclick=()=>pfKeep(false);
$('fNew').onclick=()=>{pfEq='';PF_F.filter(f=>!KEEP.includes(f)).forEach(f=>{const el=$(f);el.value=el.tagName==='SELECT'?el.options[0].value:el.defaultValue||''});$('fTipo').dataset.u='';pfIt=[];pfOpen();msg('Proforma nueva, con los datos de la ficha.')};
$('fList').onclick=e=>{const pb=e.target.closest('button[data-p]');if(pb){const o=(window.PF_PRESET||[])[+pb.dataset.p];if(o){pfLoad(o);pfKeep(true);msg('Proforma preparada abierta. Revísala y descarga el PDF.')}return}const b=e.target.closest('button[data-i]');if(b){const o=pfStore()[+b.dataset.i];if(o){pfLoad(o);msg('Proforma abierta.')}}};
$('fPdf').onclick=()=>{
  if(!window.jspdf){msg('El generador de PDF aún está cargando. Intenta de nuevo en unos segundos.');return}
  let blob;try{blob=pfPdf()}catch(e){msg('No se pudo armar el PDF.');return}
  const P=pfData(),fn=(`Proforma ${P.num} ${P.cli}`).replace(/[^A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ .-]+/g,' ').replace(/ +/g,' ').trim().slice(0,120)+'.pdf';
  (DL?DL.save({filename:fn,data:blob}):window.fichaSave(blob,fn)).then(()=>{msg('PDF listo.');pfKeep(true)}).catch(e=>msg(e&&e.code==='declined'?'Descarga cancelada.':'No se pudo guardar el PDF.'));
};
try{window.claude&&window.claude.use&&window.claude.use('downloads').then(d=>{if(d)DL=d}).catch(()=>{})}catch(e){}
try{const d=JSON.parse(localStorage.getItem('pf_draft')||'null');if(d)pfLoad(d);else{pfItems();pfMode(false)}}catch(e){pfItems();pfMode(false)}
pfList();
if(pfPre().length){const dd=$('fList').closest('details');if(dd)dd.open=true}
}}
