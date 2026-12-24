// Loads the real index.html in a simulated browser (jsdom) and checks the "Currently learning" section.
// One-time setup:  npm install jsdom --no-save      Run from the site folder:  node tests/run-learning-tests.js
var fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
var jsdom;try{jsdom=require('jsdom')}catch(e){console.log('jsdom is not installed. Run:  npm install jsdom --no-save');process.exit(2)}
var html=fs.readFileSync(path.join(root,'index.html'),'utf8'),js=fs.readFileSync(path.join(root,'enhance.js'),'utf8'),data=fs.readFileSync(path.join(root,'learning.js'),'utf8');
function boot(learning){var vc=new jsdom.VirtualConsole();vc.on('jsdomError',function(e){var s=(e.detail&&e.detail.stack)||e.message;if(!/Not implemented/.test(s))console.log('PAGE ERROR:',String(s).split('\n').slice(0,3).join(' | '))});
 var w=new jsdom.JSDOM(html,{runScripts:'outside-only',pretendToBeVisual:true,url:'https://chauhansahiil.github.io/portfolio/',virtualConsole:vc}).window;
 w.matchMedia=function(q){return{matches:/reduce/.test(q),addListener:function(){},removeListener:function(){}}};w.SITE_CONFIG={};
 if(learning==='file')w.eval(data);else if(learning)w.LEARNING=learning;w.eval(js);return w}
var bad=0;function check(name,ok,info){console.log((ok?'PASS ':'FAIL ')+name+(ok?'':'  -> '+info));if(!ok)bad++}
var w=boot('file'),d=w.document,L=w.LEARNING,sec=d.querySelector('#learning'),card=d.querySelector('#learning-box');
var txt=card.textContent.replace(/\s+/g,' '),rows=Array.prototype.slice.call(d.querySelectorAll('.lc-path li'));
function byState(s){return rows.filter(function(r){return r.classList.contains(s)}).length}
check('the section is visible with a heading and a short description',sec.hidden===false&&sec.querySelector('.title').textContent==='Currently Learning'&&/Learning does not stop at graduation/.test(sec.querySelector('.learn-intro').textContent));
check('it shows the pill, course title and platform',/Currently learning/.test(txt)&&/Complete Data Analyst Bootcamp: From Basics to Advanced/.test(txt)&&/Udemy/.test(txt),txt.slice(0,160));
check('it shows the last completed section',/Completed through Section 22: DAX/.test(txt),txt.slice(0,300));
check('all 48 sections are listed in a scrolling area',rows.length===48&&!!d.querySelector('.lc-scroll .lc-path'),rows.length);
check('sections 1 to 22 are Done, 23 is In progress, 24 to 48 are Up next',byState('done')===22&&byState('now')===1&&byState('next')===25&&rows[22].classList.contains('now'),[byState('done'),byState('now'),byState('next')].join('/'));
check('section numbers and names are right',rows[21].querySelector('small').textContent==='Section 22'&&rows[21].querySelector('b').textContent==='DAX'&&rows[22].querySelector('b').textContent==='Power BI Project 1: Sales Data Analysis'&&rows[47].querySelector('b').textContent==='Prompt Engineering And Gen AI For Data Analytics');
check('the ring shows real progress (46%, 22 of 48)',/46% of the course/.test(txt)&&/22 of 48 sections/.test(txt)&&d.querySelector('.lc-ring .rf').getAttribute('style').indexOf('--p:0.46')>=0,d.querySelector('.lc-stat').textContent);
check('it shows when it was last updated',/Updated Dec 2026/.test(txt));
var links=d.querySelectorAll('#learning-box a');
check('the title, the Udemy tag and View course all open the course in a new tab',links.length===3&&Array.prototype.every.call(links,function(a){return a.href==='https://www.udemy.com/course/complete-data-analyst-bootcamp-from-basics-to-advanced'&&a.target==='_blank'&&/noopener/.test(a.rel)}),links.length);
check('every item can be reached with the keyboard',rows.every(function(r){return r.tabIndex===0})&&d.querySelector('.lc-stat').tabIndex===0&&d.querySelector('.learn-pill').tabIndex===0&&d.querySelector('.lc-upd').tabIndex===0);
var sc=d.querySelector('.lc-scroll'),calls=[];sc.scrollTo=function(o){calls.push(o)};
function click(el){el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}))}
function flashed(){return rows.map(function(r,i){return r.classList.contains('flash')?i+1:0}).filter(Boolean)}
click(d.querySelector('.lc-chip'));check('clicking "Completed through" jumps to section 22 and highlights it',calls.length===1&&flashed().join()==='22',calls.length+' | '+flashed());
rows.forEach(function(r){r.classList.remove('flash')});calls.length=0;
click(d.querySelector('.lc-stat'));check('clicking the progress tile jumps to the current section',calls.length===1&&flashed().join()==='23',flashed());
rows.forEach(function(r){r.classList.remove('flash')});calls.length=0;
click(rows[40].querySelector('b'));check('clicking a section brings it to the middle and highlights it',calls.length===1&&flashed().join()==='41',flashed());
rows.forEach(function(r){r.classList.remove('flash')});calls.length=0;
rows[30].dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true}));check('Enter works like a click',flashed().join()==='31',flashed());
check('the section sits between Education and Check the fit',!!(d.querySelector('.education').compareDocumentPosition(sec)&4)&&!!(sec.compareDocumentPosition(d.querySelector('#fit'))&4));
var w2=boot({title:'C',url:'https://x.com/c',sectionsDone:2,sections:['a','b','c'],completedThrough:'b'}),r2=w2.document.querySelectorAll('.lc-path li');
check('finishing more only needs sectionsDone changed',r2[0].classList.contains('done')&&r2[1].classList.contains('done')&&r2[2].classList.contains('now'));
check('a finished course shows no "In progress" section',boot({title:'C',sectionsDone:3,sections:['a','b','c']}).document.querySelectorAll('.lc-path li.now').length===0);
check('the older "path" format still works',boot({title:'C',path:[{name:'A',state:'done'},{name:'B',state:'now',note:'n'}],sectionsDone:1}).document.querySelectorAll('.lc-path li').length===2);
check('without a section list, topics show as chips',boot({title:'C',covers:['Python','SQL'],sectionsDone:2}).document.querySelectorAll('.learn-tags li').length===2);
check('no learning data hides the section',boot(null).document.querySelector('#learning').hidden===true);
check('an unsafe link is never used',boot({title:'C',platform:'P',url:'javascript:alert(1)',sectionsDone:1}).document.querySelectorAll('#learning-box a').length===0&&boot({title:'C',url:'http://x.com',sectionsDone:1}).document.querySelectorAll('#learning-box a').length===0);
var w3=boot({title:'<img src=x onerror=alert(1)>',platform:'<b>x</b>',completedThrough:'<script>alert(1)</script>',sections:['<img src=y>','<u>n</u>'],updated:'<u>n</u>',sectionsDone:1});
check('pasted HTML in learning.js cannot inject markup',w3.document.querySelectorAll('#learning-box img,#learning-box script,#learning-box b b,#learning-box i i,#learning-box u').length===0,w3.document.querySelector('#learning-box').innerHTML.slice(0,200));
console.log(bad?bad+' check(s) failed':'All learning-section checks passed');process.exit(bad?1:0);