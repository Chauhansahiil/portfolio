// Loads the real index.html in a simulated browser (jsdom) and checks the "Currently learning" panel.
// One-time setup:  npm install jsdom --no-save      Run from the site folder:  node tests/run-learning-tests.js
var fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
var jsdom;try{jsdom=require('jsdom')}catch(e){console.log('jsdom is not installed. Run:  npm install jsdom --no-save');process.exit(2)}
var html=fs.readFileSync(path.join(root,'index.html'),'utf8'),js=fs.readFileSync(path.join(root,'enhance.js'),'utf8'),data=fs.readFileSync(path.join(root,'learning.js'),'utf8');
function boot(learning){var vc=new jsdom.VirtualConsole();vc.on('jsdomError',function(e){var s=(e.detail&&e.detail.stack)||e.message;if(!/Not implemented/.test(s))console.log('PAGE ERROR:',String(s).split('\n').slice(0,3).join(' | '))});
 var w=new jsdom.JSDOM(html,{runScripts:'outside-only',pretendToBeVisual:true,url:'https://chauhansahiil.github.io/portfolio/',virtualConsole:vc}).window;
 w.matchMedia=function(q){return{matches:/reduce/.test(q),addListener:function(){},removeListener:function(){}}};w.SITE_CONFIG={};
 if(learning==='file')w.eval(data);else if(learning)w.LEARNING=learning;w.eval(js);return w}
var bad=0;function check(name,ok,info){console.log((ok?'PASS ':'FAIL ')+name+(ok?'':'  -> '+info));if(!ok)bad++}
var w=boot('file'),d=w.document,sec=d.querySelector('#learning'),card=d.querySelector('#learning-box');
var txt=card.textContent.replace(/\s+/g,' ');
check('the panel is visible with the real learning.js',sec.hidden===false);
check('it says "Currently learning" and shows the course and platform',/Currently learning/.test(txt)&&/Complete Data Analyst Bootcamp: From Basics to Advanced/.test(txt)&&/Udemy/.test(txt),txt.slice(0,160));
check('it shows the last completed section',/Completed through Section 13: SQL basic questions/.test(txt),txt);
check('the big counter shows 13',d.querySelector('.lc-num').textContent==='13');
check('without a total the ring is decorative (no fake percentage)',!!d.querySelector('.lc-ring.deco')&&d.querySelector('.lc-ring .rf')===null&&!/%/.test(card.textContent));
var rows=Array.prototype.slice.call(d.querySelectorAll('.lc-path li'));
check('the course path lists 7 steps in order',rows.map(function(r){return r.querySelector('b').textContent}).join('|')==='Python|Statistics|Feature engineering|EDA|SQL Server|Power BI|Capstone projects');
check('4 steps done, SQL Server is the current step, 2 are up next',rows.filter(function(r){return r.classList.contains('done')}).length===4&&rows[4].classList.contains('now')&&rows.filter(function(r){return r.classList.contains('next')}).length===2);
check('the current step shows its note and "In progress"',/Section 13: SQL basic questions/.test(rows[4].textContent)&&/In progress/.test(rows[4].textContent));
check('done steps show a tick',rows.slice(0,4).every(function(r){return r.querySelector('.n').textContent==='\u2713'}));
var a=d.querySelector('.lc-cta a');check('View course opens the Udemy course in a new tab',a&&a.href==='https://www.udemy.com/course/complete-data-analyst-bootcamp-from-basics-to-advanced'&&a.target==='_blank'&&/noopener/.test(a.rel),a&&a.href);
check('it shows when it was last updated',/Updated Nov 2026/.test(txt));
check('the animation switches on (go class)',card.classList.contains('go'));
check('the panel sits between Education and Check the fit',!!(d.querySelector('.education').compareDocumentPosition(sec)&4)&&!!(sec.compareDocumentPosition(d.querySelector('#fit'))&4));
var w2=boot({title:'Course',platform:'Udemy',url:'https://x.com/c',completedThrough:'Section 13',sectionsDone:13,totalSections:40,path:[{name:'A',state:'now'}]});
check('with a total, the ring becomes real progress (33%)',w2.document.querySelector('.lc-ring .rf').getAttribute('style').indexOf('--p:0.33')>=0&&/33% of the course/.test(w2.document.querySelector('.lc-stat').textContent)&&/13 of 40 sections/.test(w2.document.querySelector('.lc-stat').textContent),w2.document.querySelector('.lc-stat')&&w2.document.querySelector('.lc-stat').textContent);
check('a total smaller than the sections done is ignored',boot({title:'C',sectionsDone:13,totalSections:5}).document.querySelector('.lc-ring .rf')===null);
var w4=boot({title:'C',covers:['Python','SQL'],sectionsDone:2});
check('without a path, the topics show as chips instead',w4.document.querySelectorAll('.learn-tags li').length===2&&w4.document.querySelector('.lc-path')===null);
check('an unknown step state falls back to "up next"',boot({title:'C',path:[{name:'X',state:'weird'}]}).document.querySelector('.lc-path li').classList.contains('next'));
check('no learning data hides the panel',boot(null).document.querySelector('#learning').hidden===true);
check('an unsafe link is not shown',boot({title:'C',url:'javascript:alert(1)',sectionsDone:1}).document.querySelector('.lc-cta a')===null&&boot({title:'C',url:'http://x.com',sectionsDone:1}).document.querySelector('.lc-cta a')===null);
var w3=boot({title:'<img src=x onerror=alert(1)>',platform:'<b>x</b>',completedThrough:'<script>alert(1)</script>',covers:['<i>a</i>'],path:[{name:'<u>n</u>',state:'now',note:'<img src=y>'}],updated:'<u>n</u>',sectionsDone:1});
check('pasted HTML in learning.js cannot inject markup',w3.document.querySelectorAll('#learning-box img,#learning-box script,#learning-box b b,#learning-box i i,#learning-box u').length===0,w3.document.querySelector('#learning-box').innerHTML.slice(0,200));
console.log(bad?bad+' check(s) failed':'All learning-panel checks passed');process.exit(bad?1:0);