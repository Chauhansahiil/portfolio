// Loads the real index.html in a simulated browser (jsdom) and checks the "Get my resume for" chips.
// One-time setup:  npm install jsdom --no-save      Run from the site folder:  node tests/run-role-tests.js
var fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
var jsdom;try{jsdom=require('jsdom')}catch(e){console.log('jsdom is not installed. Run:  npm install jsdom --no-save');process.exit(2)}
var html=fs.readFileSync(path.join(root,'index.html'),'utf8'),js=fs.readFileSync(path.join(root,'enhance.js'),'utf8');
function boot(cfg){var vc=new jsdom.VirtualConsole();vc.on('jsdomError',function(e){var s=(e.detail&&e.detail.stack)||e.message;if(!/Not implemented/.test(s))console.log('PAGE ERROR:',String(s).split('\n').slice(0,3).join(' | '))});
 var w=new jsdom.JSDOM(html,{runScripts:'outside-only',pretendToBeVisual:true,url:'https://chauhansahiil.github.io/portfolio/',virtualConsole:vc}).window;
 w.matchMedia=function(q){return{matches:/reduce/.test(q),addListener:function(){},removeListener:function(){}}};w.SITE_CONFIG=cfg;w.eval(js);return w}
var bad=0;function check(name,ok,info){console.log((ok?'PASS ':'FAIL ')+name+(ok?'':'  -> '+info));if(!ok)bad++}
function click(w,sel,i){w.document.querySelectorAll(sel)[i||0].dispatchEvent(new w.MouseEvent('click',{bubbles:true}))}
var w=boot({WORKER_URL:'https://api.example.workers.dev',ROLE_RESUMES:true}),d=w.document,dl=d.querySelector('[data-resume]');
function nothingHighlighted(){return d.querySelectorAll('.role-dim,.role-match,.rel-badge').length===0&&!d.documentElement.hasAttribute('data-role')}
check('the home section has no role buttons',d.querySelector('.home')&&d.querySelector('.home .role-pick')===null&&html.indexOf('hiring for')<0);
check('there is exactly one set of role chips, in the About section',d.querySelectorAll('.role-pick').length===1&&!!d.querySelector('.about .role-pick'));
check('the chips are Data Analyst, AI / GenAI and Software',Array.prototype.map.call(d.querySelectorAll('.role-pick button'),function(b){return b.textContent.trim()}).join('|')==='Data Analyst|AI / GenAI|Software');
check('Download Resume is hidden before a role is chosen',dl.hidden===true);
click(w,'.role-pick button[data-role="data"]');
check('choosing Data Analyst shows the Download button',dl.hidden===false&&dl.textContent.trim()==='Download Resume (Data Analyst)',dl.textContent);
check('the Data Analyst resume link is used',dl.href.indexOf('/resume?role=data')>0,dl.href);
check('the chosen chip is marked selected',d.querySelector('.role-pick button.on').getAttribute('data-role')==='data'&&d.querySelectorAll('.role-pick button.on').length===1);
check('nothing is dimmed or highlighted anywhere',nothingHighlighted());
click(w,'.role-pick button[data-role="ai"]');
check('switching to AI / GenAI updates label and link',dl.hidden===false&&dl.textContent.trim()==='Download Resume (AI / GenAI)'&&dl.href.indexOf('role=ai')>0,dl.textContent+' | '+dl.href);
click(w,'.role-pick button[data-role="software"]');
check('switching to Software updates label and link',dl.textContent.trim()==='Download Resume (Software Developer)'&&dl.href.indexOf('role=software')>0,dl.textContent+' | '+dl.href);
check('still nothing dimmed or highlighted (Software)',nothingHighlighted());
click(w,'.role-pick button[data-role="software"]');
check('clicking the chosen role again hides the Download button',dl.hidden===true&&d.querySelectorAll('.role-pick button.on').length===0);
var w2=boot({WORKER_URL:'https://api.example.workers.dev'});click(w2,'.role-pick button[data-role="ai"]');var b2=w2.document.querySelector('[data-resume]');
check('without separate resumes set up, the button still appears and stays general',b2.hidden===false&&/\/resume$/.test(b2.href)&&b2.textContent.trim()==='Download Resume',b2.href+' | '+b2.textContent);
console.log(bad?bad+' check(s) failed':'All resume-chip checks passed');process.exit(bad?1:0);
