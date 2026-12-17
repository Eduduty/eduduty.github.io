(function(){
if(document.getElementById('ma-btn'))return;
var PH='916289577229';
function wa(t){return 'https://wa.me/'+PH+'?text='+encodeURIComponent(t);}
function chatText(){return 'Hello Hanzala, here is my chat with the Mentor Assistant:\n- '+trail.slice(-8).join('\n- ')+'\nPlease help me.';}
var css='#ma-btn{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:6;background:var(--accent,#2457d6);color:var(--bg,#fff);border:0;border-radius:999px;padding:13px 18px;font:600 1rem system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}'
+'#ma-box{position:fixed;left:12px;right:12px;bottom:calc(74px + env(safe-area-inset-bottom,0px));max-width:380px;height:min(72vh,540px);display:none;flex-direction:column;background:var(--surface,#fff);color:var(--ink,#17233b);border:2px solid var(--ink,#17233b);border-radius:16px;z-index:7;overflow:hidden;font:400 16px/1.45 system-ui,sans-serif}'
+'#ma-box.on{display:flex}'
+'#ma-h{padding:12px 14px;background:var(--ink,#17233b);color:var(--bg,#fbfaf5);display:flex;justify-content:space-between;align-items:center}'
+'#ma-h small{display:block;opacity:.8;font-size:.78rem}'
+'#ma-x{background:none;border:0;color:inherit;font-size:1.4rem;cursor:pointer}'
+'#ma-m{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}'
+'.ma-b{max-width:88%;padding:9px 12px;border-radius:12px;white-space:pre-wrap}'
+'.ma-bot{background:var(--bg,#f1f1ea);border:1px solid var(--line,#d9dccf);align-self:flex-start}'
+'.ma-me{background:var(--accent,#2457d6);color:var(--bg,#fff);align-self:flex-end}'
+'.ma-b a{display:block;margin-top:6px;color:var(--accent,#2457d6);font-weight:600}'
+'#ma-c{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px}'
+'#ma-c button{border:1.5px solid var(--accent,#2457d6);background:transparent;color:var(--accent,#2457d6);border-radius:999px;padding:6px 12px;font:600 .9rem system-ui,sans-serif;cursor:pointer}'
+'#ma-f{display:flex;gap:6px;padding:10px;border-top:1px solid var(--line,#d9dccf)}'
+'#ma-i{flex:1;min-width:0;font:inherit;color:inherit;background:var(--bg,#fff);border:1.5px solid var(--line,#d9dccf);border-radius:8px;padding:9px}'
+'#ma-s{background:var(--wa,#128c4a);color:var(--waink,#fff);border:0;border-radius:8px;padding:0 14px;font:600 1rem system-ui,sans-serif;cursor:pointer}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

var GREET='Hey, future leader of our nation! \uD83D\uDE80 I am the Mentor Assistant, an automated guide on this site.\n\nEvery big dream comes with obstacles, and beating them is how champions are made. Tell me what is holding you back right now, and I will show you a plan to beat it.\n\nYour messages stay on your phone. If you want Hanzala to see your chat, tap the WhatsApp link under any reply.';
var CHIPS=[['Pending chapters','backlog'],['Exam fear','fear'],['Cannot focus','focus'],['I forget','forget'],['JEE / NEET','jneet'],['Low marks','marks']];
var L={c10:['Class 10 backlog plan','class-10-backlog-plan.html'],c12:['Class 12 board backlog plan','class-12-board-backlog-plan.html'],c11:['Class 11 backlog for JEE and NEET','class-11-backlog-jee-neet.html'],jee:['JEE Maths revision plan','jee-maths-revision-plan.html'],neet:['NEET Biology revision plan','neet-biology-revision-plan.html'],phy:['Physics numericals practice','physics-numericals-practice.html'],chem:['Chemistry revision tips','chemistry-revision-tips.html'],fear:['Beat exam fear and stress','beat-exam-fear.html'],forget:['Stop forgetting what you study','stop-forgetting-revision-method.html'],tt:['Daily study timetable','daily-study-timetable.html'],focus:['Improve focus and stop phone distraction','improve-focus-no-phone.html'],base:['Class 6 to 9 Maths and Science basics','class-6-to-9-maths-science-basics.html']};
var T=[
{id:'backlog',re:/backlog|pending|behind|syllabus|incomplete|not covered|chapters/i,say:'Backlogs feel big, but a plan makes them small.\n1) List every pending chapter.\n2) Do easy, high-mark chapters first.\n3) Study in 45-minute blocks and solve questions after each chapter.\nYou can also try the Backlog planner on this page for a week-by-week plan.',links:['c10','c12','c11']},
{id:'fear',re:/fear|stress|anxi|nervous|scared|panic|tension|afraid/i,say:'Feeling nervous before exams is common. Break the syllabus into small daily tasks, take one timed paper a week, and sleep 8 hours or more. If the stress feels too heavy, please talk to a parent, teacher or counsellor.',links:['fear','tt']},
{id:'focus',re:/focus|concentrat|distract|phone|mobile|reels|attention/i,say:'Focus is a habit. Keep your phone in another room, pick the exact chapter before you sit down, and start with a 25-minute block. Take a short break after each block, not before it.',links:['focus','tt']},
{id:'forget',re:/forget|remember|memory|memoris|revise|revision/i,say:'Forgetting is normal. Revise the same day, then after 3 days, 1 week and 1 month. Close the book and write what you remember before checking your notes.',links:['forget']},
{id:'jneet',re:/jee|iit|neet|medical|doctor|engineer/i,say:'For JEE: NCERT first, then chapter-wise previous year questions and a mock test every week. For NEET: read NCERT Biology line by line, then practise MCQs daily. Clear Class 11 backlog early, because Class 12 builds on it.',links:['jee','neet','c11']},
{id:'marks',re:/marks|score|result|fail|low|poor|weak/i,say:'Low marks show where to work. Sort your mistakes into concept gaps, silly errors and time problems, then fix one type each week. A timed paper every week shows your real progress.',links:['forget','tt']},
{id:'tt',re:/timetable|schedule|routine|time management|plan my day/i,say:'A good timetable is realistic. Fix school and sleep first, study in 45-minute blocks with 10-minute breaks, put the hardest subject first, and keep one block daily for revision.',links:['tt']},
{id:'phy',re:/physics|numerical/i,say:'For Physics, write what is given and asked, draw a diagram, choose the formula, then check the units. If you are stuck for 10 minutes, read the solution and redo the question after a day.',links:['phy']},
{id:'chem',re:/chemistry|organic|inorganic|reaction/i,say:'Chemistry has three parts. Practise numericals for Physical, learn mechanisms for Organic, and read NCERT line by line for Inorganic.',links:['chem']},
{id:'maths',re:/math|maths|algebra|calculus|geometry/i,say:'Practise Maths every day. Learn why each rule works, solve questions the same day you learn a topic, and keep a notebook of your mistakes.',links:['jee','base']},
{id:'parents',re:/parent|pressure|expect|family/i,say:'Share a weekly plan and your progress with your parents. Showing your effort in numbers helps them see how hard you are working. If the pressure feels heavy, talk to a teacher or counsellor.',links:[]},
{id:'fees',re:/fee|free|cost|price|pay|coaching|afford/i,say:'This site is 100% free for every student. There are no fees, ever.',links:[]}
];
var CRISIS=/suicid|kill my ?self|end my life|end it all|want to die|don.?t want to live|self.?harm|hurt myself|cut myself|no reason to live|can.?t go on/i;
var CRISIS_SAY='I am really sorry you are in this much pain. You matter, and you do not have to carry this alone. Please talk to a parent, teacher or another adult you trust right now. In India you can call the free helplines Tele-MANAS at 14416 or KIRAN at 1800-599-0019. If you are in danger right now, call 112.\n\nYou can also request a call with Hanzala and a professional counsellor.\nCounselling hours: 4:00 PM to 7:30 PM.\nHanzala can be contacted: 8:00 AM to 10:00 PM.\nOutside these hours, please call a helpline or tell a trusted adult.';

var btn=document.createElement('button');btn.id='ma-btn';btn.type='button';btn.textContent='Ask Mentor';btn.setAttribute('aria-label','Open the Mentor Assistant chat');
var box=document.createElement('div');box.id='ma-box';box.setAttribute('role','dialog');box.setAttribute('aria-label','Mentor Assistant chat');
box.innerHTML='<div id="ma-h"><div>Mentor Assistant<small>Automated study guide</small></div><button id="ma-x" type="button" aria-label="Close chat">\u00D7</button></div><div id="ma-m" aria-live="polite"></div><div id="ma-c"></div><form id="ma-f"><input id="ma-i" type="text" maxlength="200" placeholder="Type your problem..." aria-label="Type your problem"><button id="ma-s" type="submit">Send</button></form>';
document.body.appendChild(btn);document.body.appendChild(box);
var M=document.getElementById('ma-m'),C=document.getElementById('ma-c'),I=document.getElementById('ma-i'),started=false,last='',trail=[];

function bub(cls,txt,links,waText,waLabel,extra){
 var d=document.createElement('div');d.className='ma-b '+cls;d.textContent=txt;
 (links||[]).forEach(function(k){var a=document.createElement('a');a.href=L[k][1];a.textContent=L[k][0];d.appendChild(a);});
 (extra||[]).forEach(function(x){var e=document.createElement('a');e.href=x[1];e.textContent=x[0];d.appendChild(e);});
 if(waText){var w=document.createElement('a');w.href=wa(waText);w.target='_blank';w.rel='noopener';w.textContent=waLabel||'Talk to Hanzala on WhatsApp';d.appendChild(w);}
 M.appendChild(d);M.scrollTop=M.scrollHeight;
}
function chips(){C.innerHTML='';CHIPS.forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c[0];b.onclick=function(){say(c[0],c[1]);};C.appendChild(b);});}
function reply(id,text){
 setTimeout(function(){
  if(id==='crisis'){bub('ma-bot',CRISIS_SAY,[],'Hello Hanzala, I am feeling very low and would like a call with you and the counsellor.','Request a call with Hanzala and a counsellor',[['Call Tele-MANAS: 14416','tel:14416'],['Call KIRAN: 1800-599-0019','tel:18005990019'],['Emergency: call 112','tel:112']]);return;}
  var t=null;T.forEach(function(x){if(x.id===id)t=x;});
  if(t){bub('ma-bot',t.say,t.links,chatText());}
  else if(/^(hi|hello|hey|hii)\b/i.test(text)){bub('ma-bot','Hello! Tell me your obstacle, or tap one of the buttons below.');}
  else{bub('ma-bot','I do not have a ready answer for that. Please message Hanzala on WhatsApp and he will guide you personally.',[],chatText());}
 },450);
}
function say(text,id){
 text=(text||'').trim();if(!text)return;
 bub('ma-me',text);last=text;trail.push(text);
 if(!id){if(CRISIS.test(text))id='crisis';else T.forEach(function(x){if(!id&&x.re.test(text))id=x.id;});}
 reply(id,text);
}
function open(){box.classList.add('on');if(!started){started=true;setTimeout(function(){bub('ma-bot',GREET);chips();},300);}I.focus();}
function close(){box.classList.remove('on');btn.focus();}
btn.onclick=function(){box.classList.contains('on')?close():open();};
document.getElementById('ma-x').onclick=close;
document.getElementById('ma-f').onsubmit=function(e){e.preventDefault();var v=I.value;I.value='';say(v);};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('on'))close();});
})();
