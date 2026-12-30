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
var route=make({}),routeBook=make({BOOKING_URL:'https://cal.com/sahil/15min'}),routeRoles=make({WORKER_URL:'https://api.example',ROLE_RESUMES:true}),routeLearn=make({LEARNING:(function(){var window={};eval(fs.readFileSync(path.join(__dirname,'..','learning.js'),'utf8'));return window.LEARNING})()});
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
// learning and exam questions, asked in order so that follow-ups ("and the tools?") are tested too
[['When did he start the course?','start or completion date'],['How long did it take him?','start or completion date'],['When did he complete the bootcamp?','start or completion date'],
 ['What has he learned from the course?','The course covered'],['What technologies did he learn?','Technologies covered'],['What tools do they teach?','Technologies covered'],['Which languages did he learn in the course?','Languages covered: Python, SQL, DAX'],
 ['Which Python libraries did he learn?','Pandas'],['Did he learn Tableau?','Yes, Tableau is covered'],['Did he learn Java?',"java isn't listed"],['What projects did he do in the course?','Guided course projects'],
 ['Who teaches the course?','Krish Naik'],['How long is the course?','542 lectures'],['Does he have a certificate for the course?',"doesn't list a course certificate"],
 ['How much of the course has he completed?','48 of 48'],['How many sections are left?','48 of 48'],['And the tools?','Technologies covered'],['tell me more','PL-300'],
 ['What is he learning now?','preparing for'],['Is he preparing for any exam?','PL-300'],['when?',"doesn't list an exam date"],['Does he have PL-300?','Not yet'],['Is he certified in Power BI?','not certified'],
 ['When is the exam?',"doesn't list an exam date"],['What does the exam cover?','Model the data'],['Which course is he using to prepare for the exam?',"doesn't list the study material"],['and what about the course?','all 48 sections'],
 ['What are his certifications?','PL-300'],['Get his resume','Download resume']].forEach(function(q){var r=routeLearn(q[0]),out=plain(r.a||(r.hit&&r.hit.a)||'').replace(/&#39;/g,"'");var ok=out.indexOf(q[1])>=0&&out.indexOf('70-778')<0;console.log((ok?'PASS ':'FAIL ')+'[learning] '+q[0]+(ok?'':'  -> '+out.slice(0,170)));if(!ok)bad++;CNT++});
[['Tell me about PL-300','preparing'],['why?','lines up with the data analyst roles'],['what does model the data mean?','relationships'],['and manage and secure?','row-level security'],['how does the bootcamp help with it?','closely related'],
 ['Tell me about the bootcamp','all 48 sections'],['why did he take it?',"doesn't state why"],['was it difficult?',"doesn't say which parts"],['which sections cover SQL?','Advanced SQL'],['and Power BI?','Power BI'],['what is section 22?','DAX'],['how many projects?','Course projects'.toLowerCase()],['can I see the sections?','View completed sections'],['what dashboards did he make?','Sales data analysis'],['more details','all 48 sections']].forEach(function(q){var r=routeLearn(q[0]),out=plain(r.a||'').replace(/&#39;/g,"'").replace(/&quot;/g,'"');var ok=out.toLowerCase().indexOf(q[1].toLowerCase())>=0;console.log((ok?'PASS ':'FAIL ')+'[follow-up] '+q[0]+(ok?'':'  -> '+out.slice(0,170)));if(!ok)bad++;CNT++});
routeLearn('Tell me about the bootcamp');
[['Does he know React?'],['When can he join?'],['What is his notice period?'],['Where is he located?']].forEach(function(q){var r=routeLearn(q[0]),out=plain(r.a||'');var ok=!/bootcamp|PL-300|start or completion/.test(out);console.log((ok?'PASS ':'FAIL ')+'[change of subject] '+q[0]+(ok?'':'  -> '+out.slice(0,150)));if(!ok)bad++;CNT++});
[['What did he study in college?'],['Does he know machine learning?'],['Is he a quick learner?'],['What are his projects?'],['What is his coursework?'],['What is his salary expectation?']].forEach(function(q){var r=routeLearn(q[0]),out=plain(r.a||(r.hit&&r.hit.a)||'');var ok=!/bootcamp|PL-300|Guided course/.test(out);console.log((ok?'PASS ':'FAIL ')+'[not a course question] '+q[0]+(ok?'':'  -> '+out.slice(0,120)));if(!ok)bad++;CNT++});
(function(){var r=route('What is he learning right now?'),out=plain(r.a||'');var ok=out.indexOf('bootcamp')<0&&out.indexOf('PL-300')<0;console.log((ok?'PASS ':'FAIL ')+'[no learning data] nothing is made up'+(ok?'':'  -> '+out));if(!ok)bad++;CNT++})();
console.log(bad?bad+' checks failed':'All '+(T.length+CNT)+' questions passed');process.exit(bad?1:0);