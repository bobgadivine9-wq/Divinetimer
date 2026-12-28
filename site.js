(function(){
const S=window.SITE||{};
// starfield
const cv=document.getElementById('sky');
if(cv){const g=cv.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let W,H,stars=[],dpr=1;
 function build(){dpr=Math.min(2,devicePixelRatio||1);W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr;stars=[];const n=Math.floor(W*H/(dpr*dpr)/2600);
  for(let i=0;i<n;i++){const u=Math.random(),m=u<.75?0:u<.95?1:2;stars.push({x:Math.random()*W,y:Math.random()*H,r:[.7,1.2,2][m]*dpr,a:.3+Math.random()*.6,p:Math.random()*6.28,s:.6+Math.random()*1.6,tw:Math.random()<.3,c:['255,255,255','205,222,255','255,240,215'][Math.floor(Math.random()*3)]})}}
 function draw(t){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#01030a');gr.addColorStop(.6,'#070d24');gr.addColorStop(1,'#141c45');g.fillStyle=gr;g.fillRect(0,0,W,H);
  for(const s of stars){let a=s.a;if(!reduce&&s.tw)a*=.65+.35*Math.sin(t/1000*s.s+s.p);g.fillStyle='rgba('+s.c+','+a.toFixed(2)+')';if(s.r<1.1*dpr)g.fillRect(s.x,s.y,Math.max(1,s.r),Math.max(1,s.r));else{g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill()}}}
 let last=0;function loop(t){if(!document.hidden&&t-last>60){draw(t);last=t}requestAnimationFrame(loop)}
 build();draw(0);if(!reduce)requestAnimationFrame(loop);let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{build();draw(0)},200)})}
// config-driven links
const SO=S.social||{},COMM=SO.whatsapp||SO.discord||SO.telegram||SO.facebook||'';
document.querySelectorAll('[data-link]').forEach(a=>{const k=a.dataset.link;const v={pay:S.payUrl,youtube:SO.youtube,community:COMM,mail:S.contactEmail?'mailto:'+S.contactEmail:''}[k];if(v){a.href=v;if(k!=='mail'){a.target='_blank';a.rel='noopener'}}else if(a.dataset.fallback){a.href=a.dataset.fallback}});
document.querySelectorAll('[data-needs]').forEach(el=>{const k=el.dataset.needs;const ok={community:COMM,youtube:SO.youtube,email:S.emailFormAction,contact:S.contactEmail}[k];if(!ok)el.hidden=true});
document.querySelectorAll('[data-without]').forEach(el=>{const k=el.dataset.without;const ok={community:COMM,youtube:SO.youtube,email:S.emailFormAction}[k];if(ok)el.hidden=true});
document.querySelectorAll('form[data-emailform]').forEach(f=>{if(S.emailFormAction){f.action=S.emailFormAction;f.method='post';f.target='_blank';const i=f.querySelector('input[type=email]');if(i)i.name=S.emailFieldName||'email';if(S.emailProvider==='brevo'){[['locale','en'],['html_type','simple']].forEach(([n,v])=>{const h=document.createElement('input');h.type='hidden';h.name=n;h.value=v;f.appendChild(h)})}}});
const SOC=[['whatsapp','WhatsApp'],['discord','Discord'],['telegram','Telegram'],['facebook','Facebook'],['youtube','YouTube: 28 Moon Times'],['youtube2','YouTube: Divine Jezreel'],['instagram','Instagram'],['threads','Threads'],['tiktok','TikTok'],['x','X'],['pinterest','Pinterest'],['linkedin','LinkedIn']];
document.querySelectorAll('[data-socials]').forEach(box=>{const mode=box.dataset.socials;const list=SOC.filter(([k])=>SO[k]&&(mode!=='community'||['whatsapp','discord','telegram','facebook'].includes(k)));if(!list.length){box.hidden=true;return}box.innerHTML=list.map(([k,n])=>'<a class="btn ghost small" href="'+SO[k]+'" target="_blank" rel="noopener">'+n+'</a>').join('')});
// dropdown
const closeDD=()=>document.querySelectorAll('.dd.open').forEach(x=>{x.classList.remove('open');const b=x.querySelector('.ddb');if(b)b.setAttribute('aria-expanded','false')});
document.querySelectorAll('.dd').forEach(dd=>{const b=dd.querySelector('.ddb');b.addEventListener('click',e=>{e.stopPropagation();const o=!dd.classList.contains('open');closeDD();if(o){dd.classList.add('open');b.setAttribute('aria-expanded','true');document.documentElement.style.setProperty('--navh',document.querySelector('header.nav').offsetHeight+'px')}})});
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))closeDD()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDD()});
// active nav
const here=(location.pathname.split('/').pop()||'index.html');document.querySelectorAll('.nav li a').forEach(a=>{if(a.getAttribute('href')===here)a.classList.add('on')});
// today widgets
if(window.MT){const now=new Date(),wd=now.getUTCDay(),w=MT.WEEK[wd],r=MT.at(Date.now());
 document.querySelectorAll('[data-today-day]').forEach(el=>el.textContent=w.name+', the '+['first','second','third','fourth','fifth','sixth','seventh'][w.day-1]+' day of creation');
 document.querySelectorAll('[data-today-obj]').forEach(el=>el.textContent=w.obj);
 document.querySelectorAll('[data-today-moon]').forEach(el=>el.textContent=(r.sec+1)+' '+MT.N[r.sec]);
 document.querySelectorAll('[data-today-pct]').forEach(el=>el.textContent=r.pct.toFixed(1)+'% lit, '+(r.wax?'growing':'shrinking'));
 document.querySelectorAll('[data-today-link]').forEach(el=>el.href=(w.page||w.slug)+'.html');
 document.querySelectorAll('.daycard[data-day],.tile[data-day]').forEach(el=>{if(+el.dataset.day===w.day){el.classList.add('today');const b=document.createElement('span');b.className='badge';b.textContent='Today';el.querySelector('b').appendChild(b)}})}
})();
