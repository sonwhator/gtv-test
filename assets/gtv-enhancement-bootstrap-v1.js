(function(){
'use strict';
if(window.__gtvEnhancementBootstrapV1)return;
window.__gtvEnhancementBootstrapV1=true;
function id(x){return document.getElementById(x);}
function el(t,i,c,tx){var n=document.createElement(t);if(i)n.id=i;if(c)n.className=c;if(tx!==undefined)n.textContent=tx;return n;}
function mode(){try{return localStorage.getItem('gtv_audience_mode')||'patient';}catch(e){return 'patient';}}
function setMode(m){
  try{localStorage.setItem('gtv_audience_mode',m);}catch(e){}
  var p=id('gtv-enh-v1-btn-patient'),r=id('gtv-enh-v1-btn-professional');
  if(p)p.setAttribute('aria-pressed',String(m==='patient'));
  if(r)r.setAttribute('aria-pressed',String(m==='professional'));
  var s=id('gtv-enh-v1-status');if(s)s.textContent='Mode changed to '+(m==='patient'?'Patient / Public.':'Professional / Teaching & Research.');
}
function init(){
  var wrap=id('gtv-integrated-2026');if(!wrap){setTimeout(init,200);return;}
  if(id('gtv-enhance-v1-panel'))return;
  var style=el('style','gtv-enh-bootstrap-style');
  style.textContent='.gtv-enh-bootstrap{margin:1rem 0;padding:1rem;border:1px solid #d0d5dd;border-radius:10px;background:#fff}.gtv-enh-bootstrap-row{display:flex;flex-wrap:wrap;gap:.5rem}.gtv-enh-bootstrap button{padding:.6rem .85rem;border:1px solid #98a2b3;border-radius:8px;background:#f8fafc;cursor:pointer}.gtv-enh-bootstrap button[aria-pressed="true"]{font-weight:700;outline:2px solid currentColor}.gtv-enh-bootstrap-note{font-size:.92em;color:#475467;margin-top:.6rem}';
  document.head.appendChild(style);
  var panel=el('section','gtv-enhance-v1-panel','gtv-enh-bootstrap');
  panel.appendChild(el('h2',null,null,'Gum-to-Vitals™ Audience Mode'));
  panel.appendChild(el('p',null,'gtv-enh-bootstrap-note','Choose the presentation mode. The two calculators remain scientifically independent in either mode.'));
  var row=el('div',null,'gtv-enh-bootstrap-row');
  var p=el('button','gtv-enh-v1-btn-patient',null,'Patient / Public Mode');p.type='button';
  var r=el('button','gtv-enh-v1-btn-professional',null,'Professional / Teaching & Research Mode');r.type='button';
  p.addEventListener('click',function(){setMode('patient');});
  r.addEventListener('click',function(){setMode('professional');});
  row.appendChild(p);row.appendChild(r);panel.appendChild(row);
  var s=el('div','gtv-enh-v1-status','gtv-enh-bootstrap-note');s.setAttribute('aria-live','polite');panel.appendChild(s);
  wrap.parentNode.insertBefore(panel,wrap);
  setMode(mode()==='professional'?'professional':'patient');
}
init();
})();