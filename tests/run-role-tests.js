// Loads the real index.html in a simulated browser (jsdom) and checks the "Get my resume for" chips.
// One-time setup:  npm install jsdom --no-save      Run from the site folder:  node tests/run-role-tests.js
var fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
var jsdom;try{jsdom=require('jsdom')}catch(e){console.log('jsdom is not installed. Run:  npm install jsdom --no-save');process.exit(2)}
var html=fs.readFileSync(path.join(root,'index.html'),'utf8'),js=fs.readFileSync(path.join(root,'enhance.js'),'utf8');
function boot(cfg,avail){var vc=new jsdom.VirtualConsole();vc.on('jsdomError',function(e){var s=(e.detail&&e.detail.stack)||e.message;if(!/Not implemented/.test(s))console.log('PAGE ERROR:',String(s).split('\n').slice(0,3).join(' | '))});
 var w=new jsdom.JSDOM(html,{runScripts:'outside-only',pretendToBeVisual:true,url:'https://chauhansahiil.github.io/portfolio/',virtualConsole:vc}).window;
 w.matchMedia=function(q){return{matches:/reduce/.test(q),addListener:function(){},removeListener:function(){}}};w.SITE_CONFIG=cfg;
 if(avail)w.fetch=function(u){w.__fetched=u;return Promise.resolve({ok:true,json:function(){return Promise.resolve(avail)}})};w.eval(js);return w}
var bad=0;function check(name,ok,info){console.log((ok?'PASS ':'FAIL ')+name+(ok?'':'  -> '+info));if(!ok)bad++}
function click(w,sel,i){w.document.querySelectorAll(sel)[i||0].dispatchEvent(new w.MouseEvent('click',{bubbles:true}))}
function wait(){return new Promise(function(r){setTimeout(r,30)})}
(async function(){
 var W='https://api.example.workers.dev';
 var w=boot({WORKER_URL:W},{general:true,data:true,ai:true,software:false}),d=w.document,dl=d.querySelector('[data-resume]');await wait();
 check('the site asks the Worker which resumes exist',/\/resumes$/.test(w.__fetched||''),w.__fetched);
 check('the home section has no role buttons',d.querySelector('.home .role-pick')===null&&html.indexOf('hiring for')<0);
 check('there is one set of role chips, in the About section',d.querySelectorAll('.role-pick').length===1&&!!d.querySelector('.about .role-pick'));
 check('Download Resume is hidden before a role is chosen',dl.hidden===true);
 click(w,'.role-pick button[data-role="data"]');
 check('Data Analyst: button appears, labelled and linked to the data resume',dl.hidden===false&&dl.textContent.trim()==='Download Resume (Data Analyst)'&&dl.href===W+'/resume?role=data',dl.textContent+' | '+dl.href);
 click(w,'.role-pick button[data-role="ai"]');
 check('AI / GenAI: labelled and linked to the AI resume',dl.textContent.trim()==='Download Resume (AI / GenAI)'&&dl.href===W+'/resume?role=ai',dl.textContent+' | '+dl.href);
 click(w,'.role-pick button[data-role="software"]');
 check('Software has no separate resume yet: the link still carries the role, but the label stays general',dl.hidden===false&&dl.textContent.trim()==='Download Resume'&&dl.href===W+'/resume?role=software',dl.textContent+' | '+dl.href);
 check('nothing is dimmed or highlighted anywhere',d.querySelectorAll('.role-dim,.role-match,.rel-badge').length===0);
 click(w,'.role-pick button[data-role="software"]');
 check('clicking the chosen role again hides the Download button',dl.hidden===true&&d.querySelectorAll('.role-pick button.on').length===0);
 var w2=boot({WORKER_URL:W});var b2=w2.document.querySelector('[data-resume]');await wait();click(w2,'.role-pick button[data-role="ai"]');
 check('with no availability information the button stays general but still sends the role',b2.hidden===false&&b2.textContent.trim()==='Download Resume'&&b2.href===W+'/resume?role=ai',b2.textContent+' | '+b2.href);
 var w3=boot({WORKER_URL:W,ROLE_RESUMES:true});click(w3,'.role-pick button[data-role="software"]');
 check('the old ROLE_RESUMES: true setting still labels every role',w3.document.querySelector('[data-resume]').textContent.trim()==='Download Resume (Software Developer)');
 console.log(bad?bad+' check(s) failed':'All resume-chip checks passed');process.exit(bad?1:0)})();