(function(){
'use strict';
if(window.__gtvAdminClientPackageV1)return;
window.__gtvAdminClientPackageV1=true;
function clean(s){return String(s||'').replace(/\s+/g,' ').trim();}
function domain(s){return clean(s).replace(/^https?:\/\//i,'').split('/')[0].replace(/^www\./i,'');}
function copyText(t,status){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){status.textContent='Copied.';});return;}var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();status.textContent='Copied.';}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
var style=document.createElement('style');style.textContent='#gtv-client-package-modal{display:none;position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);align-items:center;justify-content:center}#gtv-client-package-box{background:#fff;max-width:900px;width:92%;max-height:88vh;overflow:auto;padding:24px;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.25)}#gtv-client-package-box textarea{width:100%;min-height:150px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}#gtv-client-package-box .gtv-row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 18px}.gtv-package-link{font-weight:600}.gtv-package-note{color:#50575e}';document.head.appendChild(style);
var modal=document.createElement('div');modal.id='gtv-client-package-modal';modal.innerHTML='<div id="gtv-client-package-box" role="dialog" aria-modal="true" aria-labelledby="gtv-package-title"><h2 id="gtv-package-title">Gum-to-Vitals Client Package</h2><p id="gtv-package-meta" class="gtv-package-note"></p><h3>Embed code</h3><textarea id="gtv-package-embed" readonly></textarea><div class="gtv-row"><button type="button" class="button button-primary" id="gtv-copy-embed">Copy Embed Code</button></div><h3>Ready-to-send webmaster instructions</h3><textarea id="gtv-package-instructions" readonly></textarea><div class="gtv-row"><button type="button" class="button button-primary" id="gtv-copy-instructions">Copy Client Instructions</button><button type="button" class="button" id="gtv-close-package">Close</button></div><div id="gtv-package-status" class="gtv-package-note" aria-live="polite"></div></div>';document.body.appendChild(modal);
var meta=document.getElementById('gtv-package-meta'),embedBox=document.getElementById('gtv-package-embed'),instructionsBox=document.getElementById('gtv-package-instructions'),status=document.getElementById('gtv-package-status');
function openPackage(row){
  var td=row.querySelectorAll('td');if(td.length<6)return;
  var client=clean(td[0].innerText),approved=domain(td[1].innerText),expiry=clean(td[3].innerText),state=clean(td[4].innerText);
  var getEmbed=Array.prototype.slice.call(row.querySelectorAll('a')).find(function(a){return /[?&]embed=\d+/.test(a.href);});if(!getEmbed)return;
  var id=new URL(getEmbed.href).searchParams.get('embed');
  var src='https://sonwhator.github.io/gtv-test/?licence='+encodeURIComponent(id)+'&institution='+encodeURIComponent(client)+'&domain='+encodeURIComponent(approved);
  var code='<div class="gtv-institutional-embed" style="width:100%;max-width:100%">\n  <iframe src="'+src+'" title="Gum-to-Vitals™ Institutional Teaching Edition — '+esc(client)+'" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" style="width:100%;min-height:1200px;border:0;display:block"></iframe>\n</div>';
  var instructions='Gum-to-Vitals™ Institutional Teaching Edition\nLicensed to: '+client+'\nApproved domain: '+approved+'\nLicence ID: '+id+'\nStatus: '+state+'\nExpiry: '+expiry+'\n\nWEBMASTER INSTALLATION\n1. Add the embed code below to a page hosted on '+approved+'.\n2. Keep the iframe referrerpolicy exactly as supplied; it is used for approved-domain verification.\n3. Do not change the licence ID, institution name or approved-domain parameters.\n4. The licence is valid only for '+approved+' and is not transferable to another institution.\n5. The institution name appears in the licensed teaching interface and on printable teaching materials.\n\nEMBED CODE\n'+code+'\n\nSupport: https://theperiodontalprofessor.com/';
  meta.textContent='Licensed to '+client+' · '+approved+' · expires '+expiry;embedBox.value=code;instructionsBox.value=instructions;status.textContent='';modal.style.display='flex';
}
function addButtons(){
  document.querySelectorAll('table tbody tr').forEach(function(row){
    var getEmbed=Array.prototype.slice.call(row.querySelectorAll('a')).find(function(a){return /[?&]embed=\d+/.test(a.href);});
    if(!getEmbed||row.querySelector('.gtv-package-link'))return;
    var a=document.createElement('a');a.href='#';a.className='gtv-package-link';a.textContent='Generate Client Package';a.addEventListener('click',function(e){e.preventDefault();openPackage(row);});
    var cell=getEmbed.closest('td');if(cell){cell.appendChild(document.createTextNode(' · '));cell.appendChild(a);}
  });
}
document.getElementById('gtv-copy-embed').addEventListener('click',function(){copyText(embedBox.value,status);});
document.getElementById('gtv-copy-instructions').addEventListener('click',function(){copyText(instructionsBox.value,status);});
document.getElementById('gtv-close-package').addEventListener('click',function(){modal.style.display='none';});
modal.addEventListener('click',function(e){if(e.target===modal)modal.style.display='none';});
addButtons();
})();