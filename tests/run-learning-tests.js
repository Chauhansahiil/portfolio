// Loads the real index.html in a simulated browser (jsdom) and checks the "Learning Journey" section.
// One-time setup:  npm install jsdom --no-save      Run from the site folder:  node tests/run-learning-tests.js
var fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
var jsdom;try{jsdom=require('jsdom')}catch(e){console.log('jsdom is not installed. Run:  npm install jsdom --no-save');process.exit(2)}
var html=fs.readFileSync(path.join(root,'index.html'),'utf8'),js=fs.readFileSync(path.join(root,'enhance.js'),'utf8'),data=fs.readFileSync(path.join(root,'learning.js'),'utf8');
function boot(learning){var vc=new jsdom.VirtualConsole();vc.on('jsdomError',function(e){var s=(e.detail&&e.detail.stack)||e.message;if(!/Not implemented/.test(s))console.log('PAGE ERROR:',String(s).split('\n').slice(0,3).join(' | '))});
 var w=new jsdom.JSDOM(html,{runScripts:'outside-only',pretendToBeVisual:true,url:'https://chauhansahiil.github.io/portfolio/',virtualConsole:vc}).window;
 w.matchMedia=function(q){return{matches:/reduce/.test(q),addListener:function(){},removeListener:function(){}}};w.SITE_CONFIG={};
 if(learning==='file')w.eval(data);else if(learning)w.LEARNING=learning;w.eval(js);return w}
var bad=0;function check(name,ok,info){console.log((ok?'PASS ':'FAIL ')+name+(ok?'':'  -> '+info));if(!ok)bad++}
var w=boot('file'),d=w.document,sec=d.querySelector('#learning'),prep=d.querySelector('#learning-prep'),box=d.querySelector('#learning-box');
function click(el){el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}))}
function key(el,k){el.dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true}))}
var pt=prep.textContent.replace(/\s+/g,' '),bt=box.textContent.replace(/\s+/g,' ');
check('the section is visible with its heading and description',sec.hidden===false&&sec.querySelector('.title').textContent==='Learning Journey'&&/exam I am preparing for/.test(sec.querySelector('.learn-intro').textContent));
check('the exam card says what is being prepared for',prep.hidden===false&&/Now preparing for exam/.test(pt)&&/Microsoft PL-300 certification exam/.test(pt)&&/Microsoft Power BI Data Analyst/.test(pt)&&/In preparation/.test(pt),pt);
check('the exam card lists the four focus areas',prep.querySelectorAll('.pc-focus li').length===4);
check('the exam card has no outside link',prep.querySelectorAll('a').length===0);
check('the retired 70-778 course is not mentioned or linked anywhere',!/70-778/.test(html+data+js));
check('the course shows as completed with all 48 sections',/Course completed/.test(bt)&&d.querySelectorAll('.lc-path li.done').length===48&&d.querySelectorAll('.lc-path li.now,.lc-path li.next').length===0);
check('the ring shows 100%, 48 of 48',/100% of the course/.test(bt)&&/48 of 48 sections/.test(bt)&&d.querySelector('.lc-ring .rf').getAttribute('style').indexOf('--p:1')>=0);
var tabsB=d.querySelectorAll('.lj-tabs button');
check('one box with two tabs, "Now preparing" shown first',d.querySelectorAll('.lj-box').length===1&&Array.prototype.map.call(tabsB,function(x){return x.textContent.replace('\u2713','')}).join('|')==='Now preparing|Completed'&&box.hidden===true&&prep.hidden===false);
click(tabsB[1]);check('the Completed tab swaps the view',box.hidden===false&&prep.hidden===true&&tabsB[1].getAttribute('aria-selected')==='true');
var panel=d.querySelector('.lc-right'),tog=d.querySelector('[data-sections]'),x=d.querySelector('.lc-close');
check('the section list is hidden until asked for',panel.hidden===true&&tog.textContent==='View completed sections'&&tog.getAttribute('aria-expanded')==='false');
click(tog);check('the button opens the list beside the course, with a Close button',panel.hidden===false&&d.querySelector('.lc-grid').classList.contains('open')&&/Close/.test(x.textContent)&&tog.textContent==='Hide sections');
click(x);check('Close hides it',panel.hidden===true&&tog.getAttribute('aria-expanded')==='false');
click(tog);key(x,'Escape');check('Escape hides it',panel.hidden===true);
click(d.querySelector('.lc-chip'));check('"All 48 sections completed" also opens the list',panel.hidden===false);
var btn=d.querySelector('.lc-cta [data-open]');check('there is a "View skills gained" button',btn&&btn.textContent==='View skills gained');
check('View course still opens the completed course',d.querySelector('.lc-cta a').href==='https://www.udemy.com/course/complete-data-analyst-bootcamp-from-basics-to-advanced');
btn.focus();click(btn);var dlg=d.querySelector('.sk-dlg');
check('the button opens a skills window',d.body.classList.contains('sk-open')&&dlg&&dlg.getAttribute('role')==='dialog'&&dlg.getAttribute('aria-modal')==='true');
check('it has four tabs',Array.prototype.map.call(dlg.querySelectorAll('.sk-tabs button'),function(x){return x.textContent}).join('|')==='Languages & tools|Topics|Course projects|PL-300 focus');
var body=function(){return dlg.querySelector('.sk-body').textContent};
check('it opens on languages, libraries and tools',/Languages/.test(body())&&/Pandas/.test(body())&&/Power BI/.test(body())&&/Snowflake/.test(body()));
var tabs=dlg.querySelectorAll('.sk-tabs button');click(tabs[1]);check('the Topics tab lists what was taught',/Descriptive statistics/.test(body())&&tabs[1].getAttribute('aria-selected')==='true');
click(tabs[2]);check('the projects tab says they are guided course projects',/Guided projects built during the course/.test(body())&&/Sales data analysis/.test(body()));
click(tabs[3]);check('the PL-300 tab shows the focus areas and that it is in preparation',/Manage and secure Power BI/.test(body())&&/In preparation/.test(body()));
click(dlg.querySelector('.sk-x'));check('the close button closes it',!d.body.classList.contains('sk-open'));
click(btn);key(d.querySelector('.sk-x'),'Escape');check('Escape closes it',!d.body.classList.contains('sk-open'));
click(btn);click(d.querySelector('.sk-back'));check('clicking outside closes it',!d.body.classList.contains('sk-open'));
click(prep.querySelector('.pc-title'));check('clicking the exam card opens the PL-300 tab',d.body.classList.contains('sk-open')&&/Manage and secure Power BI/.test(body()));
click(dlg.querySelector('.sk-x'));check('only one window is ever created',d.querySelectorAll('.sk-dlg').length===1);
check('the section sits between Education and Check the fit',!!(d.querySelector('.education').compareDocumentPosition(sec)&4)&&!!(sec.compareDocumentPosition(d.querySelector('#fit'))&4));
check('no learning data hides the whole section',boot(null).document.querySelector('#learning').hidden===true);
var w2=boot({title:'C',sectionsDone:2,sections:['a','b','c']});check('without an exam, only the course shows',w2.document.querySelector('#learning-prep').hidden===true&&w2.document.querySelectorAll('.lc-path li.now').length===1);
var w3=boot({preparing:{title:'Exam X'}});check('without a course, only the exam card shows',w3.document.querySelector('#learning-prep').hidden===false&&w3.document.querySelector('#learning-box').hidden===true);
var w4=boot({preparing:{title:'<img src=x onerror=1>',subtitle:'<b>s</b>',status:'<i>st</i>',focus:['<u>f</u>']},title:'<img src=y>',url:'javascript:alert(1)',sectionsDone:1,sections:['<img src=z>'],skills:{tools:['<img src=t>']}});
var w4d=w4.document;w4d.querySelector('.lc-cta [data-open]').dispatchEvent(new w4.MouseEvent('click',{bubbles:true}));
check('pasted HTML in learning.js cannot inject markup, and unsafe links are dropped',w4d.querySelectorAll('#learning img,.sk-dlg img,#learning u,.sk-dlg u').length===0&&w4d.querySelectorAll('#learning a').length===0,w4d.querySelectorAll('img').length);
console.log(bad?bad+' check(s) failed':'All learning-section checks passed');process.exit(bad?1:0);