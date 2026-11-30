// Loads the real index.html in a simulated browser (jsdom) and checks the "Book a call" card.
// One-time setup:  npm install jsdom --no-save      Run from the site folder:  node tests/run-booking-tests.js
var fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
var jsdom;try{jsdom=require('jsdom')}catch(e){console.log('jsdom is not installed. Run:  npm install jsdom --no-save');process.exit(2)}
var html=fs.readFileSync(path.join(root,'index.html'),'utf8'),js=fs.readFileSync(path.join(root,'enhance.js'),'utf8');
function boot(cfg){var vc=new jsdom.VirtualConsole();vc.on('jsdomError',function(e){var s=(e.detail&&e.detail.stack)||e.message;if(!/Not implemented/.test(s))console.log('PAGE ERROR:',String(s).split('\n').slice(0,3).join(' | '))});
 var w=new jsdom.JSDOM(html,{runScripts:'outside-only',pretendToBeVisual:true,url:'https://chauhansahiil.github.io/portfolio/',virtualConsole:vc}).window;
 w.matchMedia=function(q){return{matches:/reduce/.test(q),addListener:function(){},removeListener:function(){}}};w.SITE_CONFIG=cfg;w.eval(js);return w}
var bad=0;function check(name,ok,info){console.log((ok?'PASS ':'FAIL ')+name+(ok?'':'  -> '+info));if(!ok)bad++}
function card(w){return w.document.querySelector('.contact [data-book-wrap]')}
var URL='https://cal.com/sahil-chauhan/15min';
var w=boot({BOOKING_URL:URL}),a=w.document.querySelector('.contact [data-book]');
check('the Book a call card is inside the Contact section',!!card(w)&&!!a);
check('it is visible when a booking link is set',card(w).hidden===false);
check('the button opens the booking page in a new tab',a.href===URL&&a.target==='_blank'&&/noopener/.test(a.rel),a.href+' | '+a.target+' | '+a.rel);
['',undefined,'http://cal.com/x','javascript:alert(1)','cal.com/x','https://cal.com/x y'].forEach(function(v){var w2=boot({BOOKING_URL:v});check('card stays hidden for '+JSON.stringify(v),card(w2).hidden===true&&w2.document.querySelector('.contact [data-book]').getAttribute('href')==='#')});
var hero=w.document.querySelector('.home [data-book]');
check('a Book a call button sits next to Hire me in the Home section',!!hero&&hero.hidden===false&&hero.href===URL&&hero.target==='_blank'&&/Book a 15-min call/.test(hero.textContent)&&hero.previousElementSibling&&/Hire me/.test(hero.previousElementSibling.textContent),hero&&hero.textContent);
var wn=boot({});check('without a link, the Home button and the contact card are both hidden',wn.document.querySelector('.home [data-book]').hidden===true&&card(wn).hidden===true);
check('chat suggestions include "Book a call" when a link is set',Array.prototype.some.call(w.document.querySelectorAll('#chips button'),function(x){return x.textContent==='Book a call'}));
check('chat suggestions do not include it without a link',!Array.prototype.some.call(wn.document.querySelectorAll('#chips button'),function(x){return x.textContent==='Book a call'}));
var em=w.document.querySelector('#contact-form input[name="email"]');check('the email box has a short placeholder that fits',em&&em.placeholder==='Email address',em&&em.placeholder);
check('the card text is clear',/15-minute call/.test(card(w).textContent)&&/Book a call/.test(card(w).textContent));
console.log(bad?bad+' check(s) failed':'All booking checks passed');process.exit(bad?1:0);