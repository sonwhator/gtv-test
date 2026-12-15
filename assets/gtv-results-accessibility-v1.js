(function(){
'use strict';
if(window.__gtvExternalResultsA11yV1)return;
var tries=0, maxTries=50;
function qs(id){return document.getElementById(id);}
function el(tag,id,cls,text){var n=document.createElement(tag);if(id)n.id=id;if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function mode(){
  try{var m=localStorage.getItem('gtv_audience_mode');if(m==='patient'||m==='professional')return m;}catch(e){}
  var p=qs('gtv-enh-v1-btn-patient');return p&&p.getAttribute('aria-pressed')==='true'?'patient':'professional';
}
function caveat(){
  return mode()==='patient'
    ?'Educational estimate only; this is not a diagnosis and should not be used to change treatment or medicines.'
    :'Interpret with the stated Methods, assumptions, confidence intervals, study population, references and limitations.';
}
function institutionName(){try{var q=new URLSearchParams(location.search).get('institution');if(q)return q;}catch(e){}return window.__gtvInstitutionName||'';}
function announce(t){var s=qs('gtv-raf-v1-status');if(s)s.textContent=t;}
function ersData(){
  var f=qs('gtv-frame-ers-2026'),card=qs('gtv-raf-v1-card');
  if(!f){if(card)card.setAttribute('data-ers-debug','no-frame');return null;}
  try{
    var w=f.contentWindow,d=f.contentDocument||(w&&w.document);
    if(!d){if(card)card.setAttribute('data-ers-debug','no-document');return null;}
    var r=d.getElementById('result'),copy=d.getElementById('copyBtn');
    var summary=(w&&w.__ersSummaryText?String(w.__ersSummaryText):'').trim();
    var resultText=(r&&r.innerText?String(r.innerText):'').trim();
    if(card)card.setAttribute('data-ers-debug',
      'doc=1;result='+(r?1:0)+';summary='+(summary?1:0)+';text='+(resultText?1:0)+';copy='+(copy?1:0)+';copyDisabled='+(copy?String(!!copy.disabled):'na'));
    // A completed ERS can be recognized by its generated summary, rendered result,
    // or by the calculator's own Copy Summary control becoming enabled.
    var completed=!!summary ||
      (resultText&&(resultText.indexOf('Total ERS Score')!==-1||resultText.indexOf('Endothelial Risk Assessment')!==-1)) ||
      (copy&&copy.disabled===false);
    if(!completed)return null;
    var text=(summary||resultText).trim();
    if(!text&&r)text=(r.textContent||'').trim();
    return {doc:d,text:text||'ERS calculation completed.',name:'ERS'};
  }catch(e){
    if(card)card.setAttribute('data-ers-debug','error='+(e&&e.name?e.name:'unknown')+':'+(e&&e.message?e.message:''));
    return null;
  }
}
function rgData(){
  if(window.__gtvRGResultState&&window.__gtvRGResultState.ready){
    return {doc:null,text:window.__gtvRGResultState.text||'PISA-RG calculation completed.',name:'PISA-RG'};
  }
  var f=qs('gtv-frame-rg-2026');if(!f)return null;
  try{
    var w=f.contentWindow,d=f.contentDocument||(w&&w.document),e=d&&d.getElementById('egfrEffectAbs');
    var eText=(e&&e.textContent?String(e.textContent):'').trim();
    var dyn=d&&d.getElementById('dynamicExplanation');
    var dynText=(dyn&&dyn.innerText?String(dyn.innerText):'').trim();
    if((!eText||eText==='—')&&(!dynText||/enter your values/i.test(dynText)))return null;
    var parts=[];
    if(dynText&&!/enter your values/i.test(dynText))parts.push(dynText);
    ['.card.ckd-card','.card.dm-card'].forEach(function(sel){var x=d.querySelector(sel);if(x&&x.innerText.trim())parts.push(x.innerText.trim());});
    if(!parts.length&&eText&&eText!=='—')parts.push('eGFR effect: '+eText);
    return {doc:d,text:parts.join('\n\n').trim(),name:'PISA-RG'};
  }catch(e){return null;}
}
function collectInputs(d){
  var out=[];
  if(!d||!d.querySelectorAll)return out;
  Array.prototype.forEach.call(d.querySelectorAll('input:not([type="hidden"]):not([type="button"]):not([type="submit"]),select,textarea'),function(x){
    var label='';
    if(x.id){var l=d.querySelector('label[for="'+x.id+'"]');if(l)label=l.innerText.trim();}
    if(!label&&x.closest){var w=x.closest('label');if(w)label=w.innerText.replace(x.value||'','').trim();}
    if(!label)label=x.name||x.id||'Field';
    var val=x.tagName==='SELECT'?(x.options[x.selectedIndex]?x.options[x.selectedIndex].text:''):x.value;
    if(val!==undefined&&String(val).trim()!=='')out.push(label+': '+String(val).trim());
  });
  return out;
}
function report(which){
  var data=which==='ers'?ersData():rgData();if(!data)return null;
  var title=mode()==='patient'?'Gum-to-Vitals Educational Discussion Summary':'Gum-to-Vitals Teaching / Case Discussion Report';
  var inst=institutionName();
  return [
    title,
    inst?('Licensed institution: '+inst):null,
    'Calculator: '+data.name,
    'Generated: '+new Date().toLocaleString(),
    'Mode: '+(mode()==='patient'?'Patient/Public':'Professional/Teaching & Research'),
    '',
    'Entered values',
    collectInputs(data.doc).join('\n')||'No entered values available.',
    '',
    'Current result',
    data.text,
    '',
    'Interpretation / safety',
    caveat(),
    '',
    'Provenance',
    'Gum-to-Vitals contains two independent calculators. No combined score is produced.',
    'Authoritative Methods, references and limitations are those displayed within the calculator.',
    'This is an educational/teaching discussion report, not an EHR or diagnostic record.'
  ].filter(function(x){return x!==null;}).join('\\n');
}
function copyText(t){
  if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t);
  return new Promise(function(res,rej){
    try{var ta=el('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();res();}catch(e){rej(e);}
  });
}
function escapeHtml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function printText(t){
  var w=window.open('','_blank');if(!w){announce('Print window was blocked. Use Copy instead.');return;}var inst=institutionName(),wm=inst?'<div class="gtv-wm">Licensed to '+escapeHtml(inst)+'</div>':'';
  w.document.open();
  w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Gum-to-Vitals Report</title><style>body{font-family:Arial,sans-serif;max-width:800px;margin:32px auto;line-height:1.5;padding:0 20px;position:relative}pre{white-space:pre-wrap;font-family:inherit;position:relative;z-index:2}.gtv-wm{position:fixed;inset:42% 0 auto 0;text-align:center;transform:rotate(-30deg);font-size:44px;font-weight:700;color:rgba(0,0,0,.07);z-index:1;pointer-events:none}</style></head><body>'+wm+'<pre>'+escapeHtml(t+(inst?'\\n\\nInstitutional licence issued exclusively to '+inst+'. Not transferable.\\nhttps://theperiodontalprofessor.com/blog/':''))+'</pre></body></html>');
  w.document.close();w.focus();w.print();
}
function stopVoice(){
  if('speechSynthesis'in window)window.speechSynthesis.cancel();
  announce('Voice stopped.');
}
function speak(which){
  var data=which==='ers'?ersData():rgData();
  if(!data){announce('Calculate '+(which==='ers'?'ERS':'PISA-RG')+' first.');return;}
  if(!('speechSynthesis'in window)||!('SpeechSynthesisUtterance'in window)){
    announce('Voice is not supported in this browser.');
    return;
  }
  window.speechSynthesis.cancel();
  var u=new SpeechSynthesisUtterance(caveat()+' '+data.text);
  u.rate=.9;
  window.__gtvCurrentUtterance=u;
  u.onend=function(){
    window.__gtvCurrentUtterance=null;
    announce('Result voice finished.');
  };
  u.onerror=function(e){
    window.__gtvCurrentUtterance=null;
    var err=e&&e.error?String(e.error):'unknown';
    announce('Voice playback error: '+err+'.');
  };
  announce('Speaking '+data.name+' result.');
  window.speechSynthesis.speak(u);
}
function setSize(key){
  var map={standard:'100%',large:'112.5%',xlarge:'125%'},v=map[key]||map.standard;
  var p=qs('gtv-enhance-v1-panel');if(p)p.style.fontSize=v;
  ['gtv-frame-ers-2026','gtv-frame-rg-2026'].forEach(function(id){var f=qs(id);try{if(f&&f.contentDocument)f.contentDocument.documentElement.style.fontSize=v;}catch(e){}});
  ['standard','large','xlarge'].forEach(function(k){var b=qs('gtv-raf-v1-size-'+k);if(b)b.setAttribute('aria-pressed',String(k===key));});
  try{localStorage.setItem('gtv_text_size',key);}catch(e){}
  announce('Text size set to '+(key==='xlarge'?'Extra large':key.charAt(0).toUpperCase()+key.slice(1))+'.');
}
function updateAvailability(){
  var e=!!ersData(),r=!!rgData();
  ['hear','copy','print'].forEach(function(a){var b=qs('gtv-raf-v1-ers-'+a);if(b)b.disabled=!e;});
  ['hear','copy','print'].forEach(function(a){var b=qs('gtv-raf-v1-rg-'+a);if(b)b.disabled=!r;});
}
function scheduleAvailability(){
  updateAvailability();
  setTimeout(updateAvailability,50);
  setTimeout(updateAvailability,250);
  setTimeout(updateAvailability,700);
}
function wireCalculatorFrame(id,which){
  var f=qs(id);if(!f)return;
  function attach(){
    try{
      var d=f.contentDocument||(f.contentWindow&&f.contentWindow.document);
      if(!d)return;
      var calc=d.getElementById(which==='ers'?'calculateBtn':'calcBtn');
      if(calc&&!calc.__gtvResultsWired){
        calc.__gtvResultsWired=true;
        calc.addEventListener('click',scheduleAvailability);
      }
      var reset=d.getElementById('resetBtn');
      if(reset&&!reset.__gtvResultsWired){
        reset.__gtvResultsWired=true;
        reset.addEventListener('click',scheduleAvailability);
      }
      var target=which==='ers'?d.getElementById('result'):d.getElementById('egfrEffectAbs');
      if(target&&!target.__gtvResultsObserved&&'MutationObserver'in window){
        target.__gtvResultsObserved=true;
        new MutationObserver(scheduleAvailability).observe(target,{
          childList:true,
          subtree:true,
          characterData:true,
          attributes:true
        });
      }
      scheduleAvailability();
    }catch(e){}
  }
  f.addEventListener('load',attach);
  attach();
}
function addButton(parent,id,text,fn){var b=el('button',id,'gtv-raf-v1-btn',text);b.type='button';b.addEventListener('click',fn);parent.appendChild(b);return b;}
window.addEventListener('message',function(ev){
  var f=qs('gtv-frame-rg-2026');
  if(!f||ev.source!==f.contentWindow||!ev.data||ev.data.channel!=='gum-to-vitals-2026'||ev.data.type!=='gtv-result-state')return;
  window.__gtvRGResultState={
    ready:!!ev.data.ready,
    text:ev.data.text?String(ev.data.text):''
  };
  scheduleAvailability();
});
function init(){
  var panel=qs('gtv-enhance-v1-panel'),wrap=qs('gtv-integrated-2026');
  if(!panel||!wrap){if(++tries<maxTries)setTimeout(init,200);return;}
  if(qs('gtv-raf-v1-card'))return;
  window.__gtvExternalResultsA11yV1=true;
  var style=el('style','gtv-raf-v1-style');
  style.textContent='.gtv-raf-v1-card{margin-top:1rem;padding:1rem;border:1px solid #d0d5dd;border-radius:10px;background:#fff}.gtv-raf-v1-row{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0}.gtv-raf-v1-btn{padding:.55rem .8rem;border:1px solid #98a2b3;border-radius:7px;background:#f8fafc;cursor:pointer}.gtv-raf-v1-btn:focus{outline:3px solid currentColor;outline-offset:2px}.gtv-raf-v1-btn:disabled{opacity:.45;cursor:not-allowed}.gtv-raf-v1-note{font-size:.9em;color:#475467}.gtv-raf-v1-card details{margin-top:.8rem}@media(max-width:600px){.gtv-raf-v1-row{flex-direction:column}.gtv-raf-v1-btn{width:100%}}';
  document.head.appendChild(style);
  var card=el('section','gtv-raf-v1-card','gtv-raf-v1-card');var inst=institutionName();if(inst&&window.__gtvLicensed===true){var mark=el('div',null,'gtv-raf-v1-note','Licensed Institutional Edition — '+inst);mark.style.fontWeight='700';mark.style.marginBottom='.6rem';card.appendChild(mark);}card.appendChild(el('h3',null,null,'Results & Reports'));
  card.appendChild(el('p',null,'gtv-raf-v1-note','These controls read the current calculator outputs; they do not recalculate or store results.'));
  var row1=el('div',null,'gtv-raf-v1-row');
  addButton(row1,'gtv-raf-v1-ers-hear','Hear ERS result',function(){speak('ers');});
  addButton(row1,'gtv-raf-v1-rg-hear','Hear PISA-RG result',function(){speak('rg');});
  addButton(row1,'gtv-raf-v1-stop','Stop result voice',stopVoice);
  card.appendChild(row1);
  var row2=el('div',null,'gtv-raf-v1-row');
  addButton(row2,'gtv-raf-v1-ers-copy','Copy ERS report',function(){var t=report('ers');if(!t){announce('Calculate ERS first.');return;}copyText(t).then(function(){announce('ERS report copied.');});});
  addButton(row2,'gtv-raf-v1-ers-print','Print ERS report',function(){var t=report('ers');if(!t){announce('Calculate ERS first.');return;}printText(t);});
  addButton(row2,'gtv-raf-v1-rg-copy','Copy PISA-RG report',function(){var t=report('rg');if(!t){announce('Calculate PISA-RG first.');return;}copyText(t).then(function(){announce('PISA-RG report copied.');});});
  addButton(row2,'gtv-raf-v1-rg-print','Print PISA-RG report',function(){var t=report('rg');if(!t){announce('Calculate PISA-RG first.');return;}printText(t);});
  card.appendChild(row2);
  card.appendChild(el('h4',null,null,'Text size'));
  var row3=el('div',null,'gtv-raf-v1-row');
  addButton(row3,'gtv-raf-v1-size-standard','Standard',function(){setSize('standard');});
  addButton(row3,'gtv-raf-v1-size-large','Large',function(){setSize('large');});
  addButton(row3,'gtv-raf-v1-size-xlarge','Extra large',function(){setSize('xlarge');});
  card.appendChild(row3);
  var det=el('details','gtv-raf-v1-provenance'),sum=el('summary',null,null,'Version, Methods & provenance');det.appendChild(sum);
  var prov=el('p',null,'gtv-raf-v1-note','Gum-to-Vitals contains two independent calculators, ERS and PISA-RG; no combined score. Scientific calculations remain in the existing GumToVitals Calculator scientific core (#2126) and are not modified by this presentation module. Methods, assumptions, references and limitations are those displayed within each calculator. Platform verification date: '+new Date().toLocaleDateString()+'. This is a platform verification date, not a scientific validation or review date. This module does not store calculator values or results.');
  det.appendChild(prov);card.appendChild(det);
  var more=el('p',null,'gtv-raf-v1-note');more.appendChild(document.createTextNode('For broader oral–systemic topics beyond these two calculators, '));var a=el('a',null,null,'read The Periodontal Professor Blog');a.href='https://theperiodontalprofessor.com/blog/';a.target='_blank';a.rel='noopener';more.appendChild(a);more.appendChild(document.createTextNode('.'));card.appendChild(more);
  var status=el('div','gtv-raf-v1-status','gtv-raf-v1-note');status.setAttribute('aria-live','polite');card.appendChild(status);
  panel.appendChild(card);
  wireCalculatorFrame('gtv-frame-ers-2026','ers');
  wireCalculatorFrame('gtv-frame-rg-2026','rg');
  ['gtv-frame-ers-2026','gtv-frame-rg-2026'].forEach(function(id){var f=qs(id);if(f)f.addEventListener('load',function(){scheduleAvailability();var k='standard';try{k=localStorage.getItem('gtv_text_size')||'standard';}catch(e){}setSize(k);});});
  var k='standard';try{k=localStorage.getItem('gtv_text_size')||'standard';}catch(e){}setSize(k);
  updateAvailability();
  // Keep report controls synchronized for the full page session.
  // Results may be calculated long after initial page load or after switching calculators,
  // so a finite startup poll can leave Hear/Copy/Print stale until refresh.
  setInterval(function(){
    if(document.visibilityState!=='hidden')updateAvailability();
  },1000);
  document.addEventListener('visibilitychange',function(){
    if(document.visibilityState!=='hidden')updateAvailability();
  });
}
init();
})();