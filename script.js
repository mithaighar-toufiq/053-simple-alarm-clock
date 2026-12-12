var KEY='alarm_clock_v1',alarms=[],ringingId=null,audioCtx=null,beepTimer=null;
try{alarms=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){alarms=[]}
function save(){localStorage.setItem(KEY,JSON.stringify(alarms))}
function esc(s){return s.replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fmt12(t){var p=t.split(':'),h=+p[0],ap=h>=12?'PM':'AM';h=h%12||12;return h+':'+p[1]+' '+ap}
function render(){var list=document.getElementById('list');
if(!alarms.length){list.innerHTML='<p>No alarms yet. Add one above.</p>';return;}
var sorted=alarms.slice().sort(function(a,b){return a.time<b.time?-1:1});
list.innerHTML=sorted.map(function(a){return '<div class="alarm'+(a.enabled?'':' off')+'"><div><b>'+fmt12(a.time)+'</b> <span>'+esc(a.label||'Alarm')+'</span>'+(a.snoozedUntil?'<br><small>Snoozed until '+new Date(a.snoozedUntil).toLocaleTimeString('en-IN')+'</small>':'')+'</div><div><button class="alt" data-toggle="'+a.id+'">'+(a.enabled?'Turn off':'Turn on')+'</button> <button class="alt" data-del="'+a.id+'">Delete</button></div></div>'}).join('');
list.querySelectorAll('[data-toggle]').forEach(function(b){b.onclick=function(){var a=find(+b.getAttribute('data-toggle'));a.enabled=!a.enabled;a.lastFired='';save();render();}});
list.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){alarms=alarms.filter(function(a){return a.id!==+b.getAttribute('data-del')});save();render();}});}
function find(id){return alarms.filter(function(a){return a.id===id})[0]}
document.getElementById('form').addEventListener('submit',function(e){e.preventDefault();
var t=document.getElementById('alarmTime').value,label=document.getElementById('alarmLabel').value.trim(),err=document.getElementById('err');
if(!t){err.textContent='Please choose a time first.';return;}
err.textContent='';alarms.push({id:Date.now(),time:t,label:label,enabled:true,lastFired:'',snoozedUntil:0});
save();render();e.target.reset();});
function beep(){try{if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
if(audioCtx.state==='suspended')audioCtx.resume();
var o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=880;
g.gain.setValueAtTime(0.25,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.7);
o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+0.7);}catch(e){}}
function startRinging(a){ringingId=a.id;
document.getElementById('ringTitle').textContent=fmt12(a.time);
document.getElementById('ringLabel').textContent=a.label||'Alarm';
document.getElementById('ringing').style.display='block';
beep();clearInterval(beepTimer);beepTimer=setInterval(beep,1200);}
function stopRinging(){ringingId=null;clearInterval(beepTimer);document.getElementById('ringing').style.display='none';}
document.getElementById('dismissBtn').onclick=function(){var a=find(ringingId);if(a){a.snoozedUntil=0;save();render();}stopRinging();};
document.getElementById('snoozeBtn').onclick=function(){var a=find(ringingId);if(a){a.snoozedUntil=Date.now()+5*60*1000;save();render();}stopRinging();};
document.getElementById('testBtn').onclick=function(){beep();setTimeout(beep,500);};
function tick(){var now=new Date();
document.getElementById('time').textContent=now.toLocaleTimeString('en-IN',{hour12:true});
document.getElementById('date').textContent=now.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
var hhmm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
var today=now.toDateString();
alarms.forEach(function(a){if(!a.enabled||ringingId)return;
if(a.snoozedUntil&&now.getTime()>=a.snoozedUntil){a.snoozedUntil=0;save();render();startRinging(a);return;}
if(!a.snoozedUntil&&a.time===hhmm&&a.lastFired!==today+hhmm){a.lastFired=today+hhmm;save();startRinging(a);}});}
setInterval(tick,1000);tick();render();
