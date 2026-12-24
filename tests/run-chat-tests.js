// Regression tests for the chat assistant's built-in answers (the part that works without the AI model).
// Run from the site folder:  node tests/run-chat-tests.js
// Each line: a question a visitor might type, and text the answer must contain.
// "AI" means the built-in rules do not answer it, so it is passed to the AI model.
var fs=require('fs'),path=require('path');
var src=fs.readFileSync(path.join(__dirname,'..','enhance.js'),'utf8');
var code=src.slice(src.indexOf('/* ---------- job fit checker'),src.indexOf('function ask(q)'));
function make(C){
var els={};function mk(id){return els[id]||(els[id]={value:'',innerHTML:'',hidden:false,textContent:'',scrollIntoView:function(){},addEventListener:function(){},onclick:null})}
var $=function(s){return mk(s)},$$=function(){return[]},calm=true,resume='RESUME',openAI=function(){},document={};
var window={LEARNING:C.LEARNING};
var roleHas=function(r){return C.ROLE_RESUMES===true},rurl=function(role){return'https://api.example/resume'+(role?'?role='+role:'')};
var bookUrl=function(){var u=String(C.BOOKING_URL||'').trim();return/^https:\/\/[^\s"'<>]+$/.test(u)?u:''};
eval(code);return route}
var route=make({}),routeBook=make({BOOKING_URL:'https://cal.com/sahil/15min'}),routeRoles=make({WORKER_URL:'https://api.example',ROLE_RESUMES:true}),routeLearn=make({LEARNING:{title:'Complete Data Analyst Bootcamp: From Basics to Advanced',platform:'Udemy',url:'https://www.udemy.com/course/x',completedThrough:'Section 13: SQL basic questions',covers:['Python','Statistics','SQL Server','Power BI'],sectionsDone:22,totalSections:48}});
function plain(h){return h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')}
var T=[
 ['Hello','Ask me about'],['hi','Ask me about'],['Thanks!',"You're welcome"],['ok bye','Thanks for stopping by'],
 ['When did he graduate','graduated in 2025'],['In which year he completed his B.Tech','graduated in 2025'],['what is his passing year','graduated in 2025'],
 ['When did he started his secure banking system using blockchain technology project',"doesn't give start or completion dates"],['when was the paper published','December 2024'],
 ['How he build you ???','2026 build'],['When he build this portfolio','2026 build'],['What tech is this portfolio built with','HTML, CSS and JavaScript'],['who are you','AI assistant on Sahil'],
 ['When he is available','notice period is 15 days'],['what is his notice period','15 days'],['Can he relocate?','relocating to any city'],
 ['Whats he dont know','has not listed big-data'],['What does he not know?','has not listed big-data'],['What are his skill gaps?','has not listed big-data'],
 ['Does he know Tableau?','Tableau'],['Does he know Java?','Java / Spring is not on his skills list'],['Does he know Spark and Tableau?','Spark / PySpark is not on his skills list'],
 ['How good is his SQL?','strong and practical'],['How much experience does he have in Python?','4 out of 5'],['Does he know R?','R is listed'],['Does he know machine learning?','ML coursework'],
 ['How much experience does he have?','three internships'],['Is he a fresher?','graduated in 2025'],['is he currently working?',"doesn't state his current employment status"],
 ['What is his phone number?',"isn't listed"],['What is his email address?','chauhansahil03115@gmail.com'],['How old is he?',"aren't shared"],['Is he married?',"aren't shared"],
 ['Does he have a linkedin?','find Sahil on GitHub and LinkedIn'],['Can he work night shifts?',"doesn't cover shift"],['Is he available for freelance work?','freelance'],
 ['What is his salary expectation?','4.5 LPA'],['Does he need a visa sponsorship?','visa'],['Get his resume','Download resume'],
 ['Where does he see himself in 5 years?','Which role'],['Where does he see himself in 3 to 5 years as a Data Analyst?','dependable data analyst'],
 ['what are his hobbies','cricket'],['what languages does he speak','Marathi'],['What are his certifications','Accenture'],['Why should we hire him','Three reasons'],
 ['What are his skills?','Analysis:'],['What did he do at KultureHire?','pivot table'],['Which college did he study in?','Raisoni'],['Any backlogs?','backlogs'],
 ['Can I schedule a call with him?',"doesn't have an online booking page"],['How can I book a meeting','contact form'],['Is he available for a call?','booking page'],['Can I talk to him?','booking page'],['do you use calendly?','booking page'],['what is his work schedule','AI'],
 ['Explain quantum physics','AI'],['What is the weather today','AI']];
var bad=0,CNT=0;
T.forEach(function(t){var r=route(t[0]),out=plain(r.a||'');
 var ok=t[1]==='AI'?(!r.a):(out.indexOf(t[1])>=0||(!r.a&&r.hit&&plain(r.hit.a).indexOf(t[1])>=0));
 console.log((ok?'PASS ':'FAIL ')+t[0]+(ok?'':'  -> '+(r.a?out.slice(0,140):'(AI) fallback hit: '+(r.hit?r.hit.k.split(' ')[0]:'none'))));if(!ok)bad++});
[['Can I schedule a call with him?','https://cal.com/sahil/15min'],['How do I book a call?','free 15-minute call'],['Book a call','free 15-minute call'],['How can i book a call with him','free 15-minute call'],
 ['How long is the call?','The call is 15 minutes'],['Is the call free?','booking is free'],['Is booking free?','booking is free'],['What will we talk about on the call?','quick introduction'],['What should I prepare for the meeting?','quick introduction'],
 ['Will the call be on Google Meet or Zoom?','meeting details'],['What time zone are the slots in?','your own time zone'],['Any free slots this week?','your own time zone'],
 ['Can I reschedule or cancel the call?','reschedule or cancel'],['What happens after I book?','confirmation email'],['I cannot find a slot that works','few times that work'],
 ['Is the call a formal interview?','formal interview'],['Which language will the call be in?','English, Hindi and Marathi'],['Is my data safe when I book?','name and email'],
 ['Who will I be talking to on the call?','with Sahil himself'],['Can I call him?',"isn't listed"],['Can I speak to him on the phone?',"isn't listed"],['What is his phone number?',"isn't listed"],
 ['Is he available for a call?','free 15-minute call'],['Can I meet him?','free 15-minute call'],['do you use calendly?','free 15-minute call'],['What is his work schedule','AI'],['Does he have call center experience?','AI']].forEach(function(q){var r=routeBook(q[0]),out=plain(r.a||'');var ok=q[1]==='AI'?!r.a:(out.indexOf(q[1])>=0||(r.a||'').indexOf(q[1])>=0);console.log((ok?'PASS ':'FAIL ')+'[with booking link] '+q[0]+(ok?'':'  -> '+out.slice(0,160)));if(!ok)bad++;CNT++});
[['Get his resume','resumes by role'],['What is his resume for AI?','role=ai']].forEach(function(q){var r=routeRoles(q[0]),h=(r.a||'');var ok=h.indexOf(q[1])>=0&&(q[0]!=='Get his resume'||(h.indexOf('Data Analyst')>0&&h.indexOf('Software Developer')>0));console.log((ok?'PASS ':'FAIL ')+'[role resumes set up] '+q[0]+(ok?'':'  -> '+plain(h).slice(0,160)));if(!ok)bad++;CNT++});
[['What is he learning right now?','Complete Data Analyst Bootcamp'],['What course is he currently taking?','Section 13: SQL basic questions'],['Is he studying anything at the moment?','on Udemy'],['Which course is he doing on Udemy?','Python, Statistics, SQL Server, Power BI'],['Is he upskilling?','View the course'],['What is Sahil learning these days','Complete Data Analyst Bootcamp'],['How much of the course has he completed?','22 of 48 sections'],['What is his course progress?','22 of 48 sections'],['How many sections are left?','22 of 48 sections']].forEach(function(q){var r=routeLearn(q[0]),out=plain(r.a||'');var ok=out.indexOf(q[1])>=0;console.log((ok?'PASS ':'FAIL ')+'[learning strip set up] '+q[0]+(ok?'':'  -> '+out.slice(0,160)));if(!ok)bad++;CNT++});
[['What courses has he completed?'],['What are his certifications?'],['What is his coursework?']].forEach(function(q){var r=routeLearn(q[0]),out=plain(r.a||(r.hit&&r.hit.a)||'');var ok=out.indexOf('currently taking')<0;console.log((ok?'PASS ':'FAIL ')+'[not mistaken for the learning question] '+q[0]+(ok?'':'  -> '+out.slice(0,120)));if(!ok)bad++;CNT++});
(function(){var r=route('What is he learning right now?'),out=plain(r.a||'');var ok=out.indexOf("doesn't list a course")>=0;console.log((ok?'PASS ':'FAIL ')+'[no learning data] honest fallback'+(ok?'':'  -> '+out));if(!ok)bad++;CNT++})();
console.log(bad?bad+' checks failed':'All '+(T.length+CNT)+' questions passed');process.exit(bad?1:0);