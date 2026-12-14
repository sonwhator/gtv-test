(function(){
'use strict';
if(window.__gtvTeachingExternalV1)return;
var attempts=0,maxAttempts=50;
function id(x){return document.getElementById(x);}
function el(tag,idv,cls,txt){var n=document.createElement(tag);if(idv)n.id=idv;if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function mode(){
  try{var m=localStorage.getItem('gtv_audience_mode');if(m==='patient'||m==='professional')return m;}catch(e){}
  var p=id('gtv-enh-v1-btn-patient');return p&&p.getAttribute('aria-pressed')==='true'?'patient':'professional';
}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function copyText(t,status){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){status.textContent='Copied.';});return;}var ta=el('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();status.textContent='Copied.';}
function institutionName(){try{var q=new URLSearchParams(location.search).get('institution');if(q)return q;}catch(e){}return window.__gtvInstitutionName||'';}
function brandText(t){var n=institutionName();return n?('Gum-to-Vitals™ Institutional Teaching Edition — '+n+'\nLicensed to '+n+'\n\n'+t+'\n\nInstitutional licence issued exclusively to '+n+'. Not transferable.\nThe Periodontal Professor · https://theperiodontalprofessor.com/blog/'):t;}
function printText(t,status){var w=window.open('','_blank');if(!w){status.textContent='Print window blocked. Use Copy instead.';return;}var n=institutionName(),wm=n?'<div class="gtv-wm">Licensed to '+esc(n)+'</div>':'';w.document.open();w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Gum-to-Vitals Teaching Resource</title><style>body{font-family:Arial,sans-serif;max-width:800px;margin:32px auto;line-height:1.5;padding:0 20px;position:relative}pre{white-space:pre-wrap;font-family:inherit;position:relative;z-index:2}.gtv-wm{position:fixed;inset:42% 0 auto 0;text-align:center;transform:rotate(-30deg);font-size:44px;font-weight:700;color:rgba(0,0,0,.07);z-index:1;pointer-events:none}@media print{.gtv-wm{display:block}}</style></head><body>'+wm+'<pre>'+esc(brandText(t))+'</pre></body></html>');w.document.close();w.focus();w.print();}
function detail(title){var d=el('details',null,'gtv-trx-v1-detail'),s=el('summary',null,null,title);d.appendChild(s);return d;}
function bullets(items){var ul=el('ul');items.forEach(function(x){var li=el('li',null,null,x);ul.appendChild(li);});return ul;}
function addCase(parent,title,values,questions){var d=detail(title);d.appendChild(el('p',null,'gtv-trx-v1-note','Simulated teaching case. Enter the values into the relevant calculator and use the calculator’s own output.'));d.appendChild(el('p',null,null,values));d.appendChild(el('p',null,'gtv-trx-v1-q','Questions: '+questions));parent.appendChild(d);}
function accessLevel(){
  var b=document.body;
  if((b&&b.classList.contains('logged-in')&&b.classList.contains('admin-bar'))||id('wpadminbar'))return 'admin';
  if(window.__gtvAccessLevel==='licensed'||window.__gtvLicensed===true||window.GTV_LICENSE_VALID===true)return 'licensed';
  return 'public';
}
function updateVisibility(){
  var root=id('gtv-trx-v1-root');
  if(root)root.style.display=mode()==='professional'?'block':'none';
}
function init(){
  var panel=id('gtv-enhance-v1-panel');
  if(!panel){if(++attempts<maxAttempts)setTimeout(init,200);return;}
  if(id('gtv-trx-v1-root'))return;
  window.__gtvTeachingExternalV1=true;
  var style=el('style','gtv-trx-v1-style');style.textContent='.gtv-trx-v1-root{margin-top:1rem;padding:1rem;border:1px solid #d0d5dd;border-radius:10px;background:#fff}.gtv-trx-v1-licence{margin:-.2rem 0 1rem;padding:.8rem 1rem;border:2px solid #344054;border-radius:9px;background:#f8fafc;font-weight:700;text-align:center}.gtv-trx-v1-licence small{display:block;font-weight:400;margin-top:.2rem;color:#475467}.gtv-trx-v1-detail{margin:.55rem 0;padding:.5rem .7rem;border:1px solid #eaecf0;border-radius:8px}.gtv-trx-v1-detail summary{font-weight:700;cursor:pointer}.gtv-trx-v1-row{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0}.gtv-trx-v1-btn{padding:.55rem .8rem;border:1px solid #98a2b3;border-radius:7px;background:#f8fafc;cursor:pointer}.gtv-trx-v1-btn:focus{outline:3px solid currentColor;outline-offset:2px}.gtv-trx-v1-note{font-size:.92em;color:#475467}.gtv-trx-v1-q{font-style:italic}.gtv-trx-v1-answer{margin:.35rem 0 .7rem;padding:.5rem;background:#f8fafc;border-radius:6px}@media(max-width:600px){.gtv-trx-v1-row{flex-direction:column}.gtv-trx-v1-btn{width:100%}}';document.head.appendChild(style);
  var level=accessLevel();
  var root=el('section','gtv-trx-v1-root','gtv-trx-v1-root');
  if(level==='public'){
    root.appendChild(el('h3',null,null,'Professional / Teaching & Research Mode'));
    root.appendChild(el('p',null,'gtv-trx-v1-note','Designed for universities, faculties, teaching hospitals, postgraduate programmes and research groups. Full Teaching & Research resources require an institutional/faculty licence.'));
    var preview=detail('Preview: What the faculty mode includes');
    preview.open=true;
    preview.appendChild(bullets([
      'Structured learning outcomes for oral-systemic teaching.',
      'Faculty guidance and 30 / 60 / 90 minute teaching formats.',
      'A structured multi-level simulated case bank spanning foundation, clinical interpretation, critical appraisal and research/advanced teaching.',
      'Student worksheet, discussion questions and formative assessment.',
      'Research-use guidance covering Methods, assumptions, reproducibility and limitations.'
    ]));
    root.appendChild(preview);
    var sample=detail('Sample teaching case');
    sample.open=true;
    sample.appendChild(el('p',null,'gtv-trx-v1-note','Illustrative preview only.'));
    sample.appendChild(el('p',null,null,'ERS sample: Age 52; Female; SBP 132; DBP 82; CRP 2.5; Diabetes No; Smoking 0. Compare PISA 400 with PISA 1600 while holding the other values constant.'));
    sample.appendChild(el('p',null,'gtv-trx-v1-q','Teaching prompt: What changes and what does not? Why is this comparison educational rather than proof that periodontal treatment will reduce vascular events by a specific amount?'));
    root.appendChild(sample);
    var licence=detail('Institutional / Faculty Access');
    licence.open=true;
    licence.appendChild(el('p',null,null,'Licensed faculty access unlocks the complete teaching formats, expanded multi-level case bank, learner worksheet, discussion prompts, formative assessment, copy/print resources and research-use guide.'));
    root.appendChild(licence);
    panel.appendChild(root);
    var pp=id('gtv-enh-v1-btn-patient'),ppr=id('gtv-enh-v1-btn-professional');if(pp)pp.addEventListener('click',updateVisibility);if(ppr)ppr.addEventListener('click',updateVisibility);window.addEventListener('storage',function(e){if(e.key==='gtv_audience_mode')updateVisibility();});
    updateVisibility();
    return;
  }
  var inst=institutionName();if(level==='licensed'&&inst){var ib=el('div',null,'gtv-trx-v1-licence','Gum-to-Vitals™ Institutional Teaching Edition — '+inst);ib.appendChild(el('small',null,null,'Licensed exclusively to '+inst+' · Institutional licence is not transferable.'));root.appendChild(ib);}root.appendChild(el('h3',null,null,'Teaching & Research Resources'));root.appendChild(el('p',null,'gtv-trx-v1-note','Professional/Teaching & Research Mode resources. These materials do not alter either calculator.'));
  var outcomes=detail('Learning Outcomes');outcomes.appendChild(bullets([
    'Explain why periodontal inflammatory burden may be considered in oral-systemic health discussions.',
    'Distinguish ERS from PISA-RG and state that the two calculators are independent and must not be combined into one score.',
    'Enter known clinical values appropriately and identify when a value should not be guessed.',
    'Interpret ERS as a hypothesis-generating vascular-burden framework rather than a validated clinical event predictor.',
    'Interpret PISA-RG as a regression-based educational/research estimate, including confidence intervals and study-range limitations.',
    'Distinguish association or modelled estimates from causation or guaranteed treatment effects.',
    'Identify key assumptions, limitations, references, and appropriate professional uses of each calculator.'
  ]));root.appendChild(outcomes);
  var facultyText='Suggested audience: dental students, medical students, postgraduate trainees, clinicians, researchers, CPD groups.\n\nSuggested preparation: review periodontal inflammation/PISA, cardiovascular risk concepts, renal/glycaemic measures, and basic interpretation of confidence intervals.\n\nFaculty approach: begin with the clinical question; run one calculator at a time; ask learners to predict direction before calculation; examine output and limitations; then compare interpretation across cases. Never combine ERS and PISA-RG scores.\n\nSafety/ethics: use simulated or de-identified cases for teaching; do not use the tool to diagnose or alter treatment; do not guess unavailable values.';
  var faculty=detail('Faculty Guide');faculty.appendChild(el('p',null,null,facultyText));root.appendChild(faculty);
  var formats=detail('30 / 60 / 90 Minute Formats');formats.appendChild(bullets([
    '30 min: 5-min orientation; 10-min ERS case; 10-min PISA-RG case; 5-min limitations/debrief.',
    '60 min: 10-min oral-systemic context; 15-min ERS; 15-min PISA-RG; 10-min paired interpretation; 10-min critical appraisal/debrief.',
    '90 min: 15-min context/Methods; 20-min ERS case work; 20-min PISA-RG case work; 15-min small-group comparison; 10-min research/limitations discussion; 10-min formative assessment/debrief.'
  ]));root.appendChild(formats);
  var cases=detail('Case Bank — 16 Illustrative Simulated Cases');
  cases.appendChild(el('h4',null,null,'Foundation'));
  addCase(cases,'ERS Case 1 — lower-burden comparison','Age 38; Female; SBP 118; DBP 76; PISA 350; CRP 0.8; ADMA leave blank; Diabetes No; HbA1c leave blank; Smoking 0 cigarettes/day, 0 years.','Which factors contribute to the ERS output? How much of the total burden is periodontal? What is the limitation of interpreting a low score as absence of cardiovascular risk?');
  addCase(cases,'PISA-RG Case 1 — within-study-range exploration','PISA 500; Age 55; HbA1c 7.0; eGFR 90.','Interpret the renal and glycaemic estimates and confidence intervals. What does the “without inflammation” projection mean and not mean?');
  addCase(cases,'ERS Case 2 — missing-information discipline','Age 44; Male; SBP 126; DBP 78; PISA known; CRP unavailable; ADMA unavailable; Diabetes status known; smoking history known.','Which fields may legitimately remain unknown? Which values must never be guessed? How should uncertainty be documented?');
  cases.appendChild(el('h4',null,null,'Clinical interpretation'));
  addCase(cases,'ERS Case 3 — multi-factor burden','Age 58; Male; SBP 148; DBP 90; PISA 1800; CRP 8.5; ADMA 0.6; Diabetes Yes; HbA1c 8.2; Smoking 15 cigarettes/day for 20 years.','Which components drive the score most? How should periodontal contribution be discussed without implying causation? Which elements require conventional medical risk assessment outside ERS?');
  addCase(cases,'ERS Case 4 — periodontal contrast','Age 52; Female; SBP 132; DBP 82; CRP 2.5; ADMA leave blank; Diabetes No; HbA1c leave blank; Smoking 0. Run twice with PISA 400 and PISA 1600 while holding all other values constant.','What changes and what does not? Why is this a teaching comparison rather than proof that treating periodontitis will reduce vascular events by a specific amount?');
  addCase(cases,'PISA-RG Case 2 — higher inflammatory burden','PISA 1500; Age 65; HbA1c 8.1; eGFR 58.','How do absolute and relative effects differ? What clinical context is needed before discussing the renal estimate? Why must medication comparisons remain magnitude comparisons rather than therapeutic equivalence?');
  addCase(cases,'ERS Case 5 — discordant systemic and periodontal burden','Age 40; Female; SBP 116; DBP 74; PISA 2100; CRP 1.1; Diabetes No; Smoking 0.','How should a high periodontal burden be interpreted when conventional systemic variables are otherwise favourable? What should not be inferred about future cardiovascular events?');
  addCase(cases,'ERS Case 6 — converse discordance','Age 67; Male; SBP 162; DBP 94; PISA 300; CRP 6.0; Diabetes Yes; HbA1c 8.0; Smoking 10 cigarettes/day for 25 years.','How does a relatively low periodontal burden sit within a high overall systemic risk context? Which established medical assessments remain essential?');
  addCase(cases,'Medical–Dental Integration Case — shared-care interpretation','Age 62; Female; SBP 146; DBP 88; PISA 1450; CRP 4.8; Diabetes Yes; HbA1c 7.9; Smoking 0. For a separate PISA-RG exploration use PISA 1450; Age 62; HbA1c 7.9; eGFR 64.','Run ERS and PISA-RG separately and keep their outputs independent. What should the dentist communicate to the physician, and what should the physician communicate back? Which conventional cardiovascular, renal and diabetes assessments remain necessary? Draft a concise shared-care plan without treating either calculator as a diagnostic or treatment-prescribing tool.');
  cases.appendChild(el('h4',null,null,'Critical appraisal'));
  addCase(cases,'PISA-RG Case 3 — extrapolation discussion','PISA 2500; Age 60; HbA1c 7.8; eGFR 70.','Identify the study-range warning. How should extrapolation affect confidence in interpretation? What additional research would strengthen use beyond the observed study range?');
  addCase(cases,'PISA-RG Case 4 — borderline interpretation','PISA near the upper observed study range; Age 59; HbA1c 7.2; eGFR 61.','Which parts of the result are most sensitive to the boundary of the study range? How would you communicate uncertainty without making the output sound useless?');
  addCase(cases,'Communication Case — explain without causation','Use any completed ERS or PISA-RG case above.','Explain the result to a patient in two or three sentences without saying that periodontitis caused the systemic finding or that periodontal treatment guarantees a specific systemic improvement.');
  addCase(cases,'Longitudinal Case — same patient, two time points','Run the same simulated patient at baseline and a later visit after clinically measured inputs have changed.','What changed in the model output? Which changes are observed, which are model-derived, and why does a before/after difference not by itself establish treatment causality?');
  cases.appendChild(el('h4',null,null,'Research / advanced'));
  addCase(cases,'Research Case 1 — external validation','A research team proposes using ERS or PISA-RG in a population with different age, comorbidity and periodontal distributions from the derivation sample.','What design, calibration, discrimination, missing-data and reporting issues should be addressed before claiming external validity?');
  addCase(cases,'Research Case 2 — governance and reproducibility','A postgraduate project will use de-identified clinical records to reproduce a Gum-to-Vitals analysis.','What variables, units, version information, missing-data rules, governance approvals and reproducibility records should be prespecified? Why should calculator outputs not replace the source variables?');
  addCase(cases,'Advanced Postgraduate Case — model critique and study design','A postgraduate team proposes a prospective multi-centre study using ERS and PISA-RG as separate exploratory tools before and after periodontal care, with medical outcomes collected independently.','Identify threats to causal interpretation, regression-to-the-mean and confounding; define primary and secondary outcomes; specify how ERS and PISA-RG should be analysed separately; propose calibration or external-validation analyses; and state what evidence would be required before any calculator output could influence clinical decision-making.');
  root.appendChild(cases);
  var worksheetText='Case number / simulated case:\nCalculator used: ERS or PISA-RG\nClinical question:\nInputs available / inputs deliberately left unknown:\nOutput summary:\nMain interpretation:\nKey assumption:\nImportant limitation:\nWhat this result does NOT prove:\nWhat additional clinical information would be needed:\nOne research question generated by the case:';
  var worksheet=detail('Student / Learner Worksheet');worksheet.appendChild(el('pre',null,null,worksheetText));root.appendChild(worksheet);
  var critical=detail('Discussion / Critical Appraisal Questions');critical.appendChild(bullets([
    'What is the difference between association, prediction, and causation in this calculator?',
    'Which inputs are directly measured and which outputs are model-derived?',
    'What does a confidence interval add to interpretation?',
    'What happens when an input falls outside the study range?',
    'Which parts of the output are appropriate for patient communication and which require professional interpretation?',
    'What conventional cardiovascular, renal, or diabetes assessments remain necessary outside Gum-to-Vitals?',
    'How could calibration or external validation be studied in another population?',
    'What safeguards are needed before a research calculator is used in routine clinical decision-making?'
  ]));root.appendChild(critical);
  var qa=[
    ['Can ERS and PISA-RG be added together into a combined score?','No; they are independent tools with different constructs and outputs.'],
    ['If a patient does not know their PISA or laboratory value, should they estimate it?','No; unknown clinical values should not be guessed.'],
    ['Does a modelled “without inflammation” PISA-RG projection guarantee the improvement that periodontal treatment will produce?','No; it is a model-derived estimate, not a guaranteed treatment effect.'],
    ['Is ERS a validated cardiovascular event-prediction model equivalent to Framingham?','No; ERS is hypothesis-generating and should not replace validated risk assessment.'],
    ['Why are confidence intervals important in PISA-RG?','They show uncertainty around the estimated association/effect size and should temper interpretation.'],
    ['What should happen when PISA exceeds the study range?','The result should be treated as extrapolation with greater interpretive caution.'],
    ['Should medication comparisons in PISA-RG be read as proof of equal therapeutic effect?','No; they are magnitude/context comparisons, not therapeutic equivalence.'],
    ['What is the safest teaching use of real patient material?','Prefer simulated or properly de-identified cases and follow applicable governance/consent requirements.']
  ];
  var assess=detail('Formative Assessment — 8 Questions');qa.forEach(function(pair,i){var box=el('div');box.appendChild(el('p',null,null,'Q'+(i+1)+': '+pair[0]));var ans=el('div','gtv-trx-v1-answer-'+i,'gtv-trx-v1-answer',pair[1]);ans.hidden=true;var b=el('button',null,'gtv-trx-v1-btn','Reveal answer');b.type='button';b.addEventListener('click',function(){ans.hidden=!ans.hidden;b.textContent=ans.hidden?'Reveal answer':'Hide answer';});box.appendChild(b);box.appendChild(ans);assess.appendChild(box);});root.appendChild(assess);
  var research=detail('Research Use Guide');research.appendChild(bullets([
    'Use a documented Gum-to-Vitals version.',
    'Preserve the exact input definitions and units.',
    'State whether ERS or PISA-RG was used — never report a combined Gum-to-Vitals score.',
    'Report Methods, assumptions, study-range considerations, and limitations.',
    'Pre-specify how missing values are handled; do not substitute guessed values.',
    'For reproducibility, retain de-identified source variables in the research dataset under appropriate governance, not in this calculator layer.',
    'Distinguish exploratory/hypothesis-generating use from validation studies.',
    'External validation/calibration should be reported separately from derivation evidence.'
  ]));root.appendChild(research);
  var wider=detail('Explore the wider oral–systemic connection');wider.appendChild(el('p',null,'gtv-trx-v1-note','Gum-to-Vitals™ focuses on selected vascular, renal and glycaemic relationships. For broader evidence-based discussions on periodontal and systemic health, continue to The Periodontal Professor Blog.'));var blog=el('a',null,'gtv-trx-v1-btn','Read more on oral–systemic health →');blog.href='https://theperiodontalprofessor.com/blog/';blog.target='_blank';blog.rel='noopener';wider.appendChild(blog);root.appendChild(wider);
  var status=el('div','gtv-trx-v1-status','gtv-trx-v1-note');status.setAttribute('aria-live','polite');
  var controls=detail('Copy / Print Resource Controls'),row=el('div',null,'gtv-trx-v1-row');
  function addBtn(text,fn){var b=el('button',null,'gtv-trx-v1-btn',text);b.type='button';b.addEventListener('click',fn);row.appendChild(b);}
  var assessText=qa.map(function(p,i){return 'Q'+(i+1)+': '+p[0]+'\nAnswer: '+p[1];}).join('\n\n');
  function caseBankText(){var out=['Gum-to-Vitals™ Teaching Case Bank','The Periodontal Professor','https://theperiodontalprofessor.com/','','16 Illustrative Simulated Cases'];Array.prototype.forEach.call(cases.children,function(node){if(node.tagName==='H4'){out.push('',node.textContent.trim());return;}if(node.tagName==='DETAILS'){var sm=node.querySelector('summary');if(sm)out.push('',sm.textContent.trim());Array.prototype.forEach.call(node.querySelectorAll('p'),function(p){var t=p.textContent.trim();if(t)out.push(t);});}});out.push('','Further reading on oral–systemic health: https://theperiodontalprofessor.com/blog/');return out.join('\n');}
  addBtn('Copy faculty guide',function(){copyText(brandText(facultyText),status);});addBtn('Print faculty guide',function(){printText(facultyText,status);});
  addBtn('Copy blank worksheet',function(){copyText(brandText(worksheetText),status);});addBtn('Print blank worksheet',function(){printText(worksheetText,status);});
  addBtn('Copy case bank',function(){copyText(brandText(caseBankText()),status);});addBtn('Print case bank',function(){printText(caseBankText(),status);});
  addBtn('Copy formative assessment',function(){copyText(brandText(assessText),status);});addBtn('Print formative assessment',function(){printText(assessText,status);});
  controls.appendChild(row);controls.appendChild(status);root.appendChild(controls);
  panel.appendChild(root);
  var p=id('gtv-enh-v1-btn-patient'),pro=id('gtv-enh-v1-btn-professional');if(p)p.addEventListener('click',updateVisibility);if(pro)pro.addEventListener('click',updateVisibility);window.addEventListener('storage',function(e){if(e.key==='gtv_audience_mode')updateVisibility();});
  updateVisibility();
}
init();
})();