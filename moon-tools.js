(function(){
const S=window.SITE||{},$=id=>document.getElementById(id),N=MT.N,PHR=MT.PHR;
const ORD=['first','second','third','fourth','fifth','sixth','seventh'];
const QUOTE=["And God called the light Day, and the darkness he called Night.","And God called the firmament Heaven.","And God called the dry land Earth; and the gathering together of the waters called he Seas: and God saw that it was good.","And God made two great lights; the greater light to rule the day, and the lesser light to rule the night: he made the stars also.","And God blessed them, saying, Be fruitful, and multiply, and fill the waters in the seas, and let fowl multiply in the earth.","So God created man in his own image, in the image of God created he him; male and female created he them.","And God blessed the seventh day, and sanctified it: because that in it he had rested from all his work which God created and made."];
let TEX=null;const img=new Image();img.onload=()=>{TEX=img;ready()};img.src='assets/moon-texture.png';
function shadeInto(ctx,cx,cy,R,k,wax){
  const S=Math.round(R*2),o=document.createElement('canvas');o.width=o.height=S;const g=o.getContext('2d');g.drawImage(TEX,0,0,S,S);
  const d=g.getImageData(0,0,S,S),px=d.data,Rr=S/2,ph=Math.PI-Math.acos(Math.max(-1,Math.min(1,1-2*k))),phi=(wax?22:158)*Math.PI/180;
  const sx=Math.sin(ph)*Math.cos(phi),sy=-Math.sin(ph)*Math.sin(phi),sz=Math.cos(ph),E=.045,cl=v=>Math.max(0,Math.min(1,v));
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){const o4=(y*S+x)*4,a=px[o4+3]/255;if(a<=0)continue;
    const ux=(x+.5-Rr)/Rr,uy=(y+.5-Rr)/Rr,nz=Math.sqrt(Math.max(0,1-ux*ux-uy*uy)),alb=px[o4]/255,sph=nz*sz+ux*sx+uy*sy;
    let t=cl((sph+.03)/.22);t=t*t*(3-2*t);const lit=t*(.9+.1*cl(sph)),b=alb*(.10+.90*lit);
    px[o4]=255*cl(b+E*.85);px[o4+1]=255*cl(b*.985+E*.95);px[o4+2]=255*cl(b*.96+E*1.15)}
  g.putImageData(d,0,0);
  const gl=ctx.createRadialGradient(cx,cy,R*.9,cx,cy,R*1.8);gl.addColorStop(0,'rgba(255,244,220,'+(.10+.3*k)+')');gl.addColorStop(1,'rgba(255,244,220,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(cx,cy,R*1.8,0,7);ctx.fill();
  ctx.drawImage(o,cx-R,cy-R)}
// ---------- birth Moon time tool
let LAST=null;
function fmtOff(h){const s=h<0?'-':'+',a=Math.abs(h),hh=Math.floor(a),mm=Math.round((a-hh)*60);return 'UTC'+s+String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')}
function initBirth(){
  const sel=$('btz');if(!sel)return;
  const offs=[-12,-11,-10,-9.5,-9,-8,-7,-6,-5,-4,-3.5,-3,-2,-1,0,1,2,3,3.5,4,4.5,5,5.5,5.75,6,6.5,7,8,8.75,9,9.5,10,10.5,11,12,12.75,13,14];
  const loc=-new Date().getTimezoneOffset()/60;
  sel.innerHTML=offs.map(o=>'<option value="'+o+'"'+(o===loc?' selected':'')+'>'+fmtOff(o)+'</option>').join('');
  $('bform').addEventListener('submit',e=>{e.preventDefault();calcBirth()});
  $('bunknown').addEventListener('change',()=>{$('btime').disabled=$('bunknown').checked});
}
function calcBirth(){
  const dv=$('bdate').value;if(!dv){$('bres').hidden=false;$('bres').innerHTML='<p>Please choose your birthday.</p>';return}
  const [y,m,d]=dv.split('-').map(Number);if(y<1900||y>2100){$('bres').hidden=false;$('bres').innerHTML='<p>Please choose a year between 1900 and 2100.</p>';return}
  let hh=12,mi=0,off=0;
  if(!$('bunknown').checked&&$('btime').value){[hh,mi]=$('btime').value.split(':').map(Number);off=+$('btz').value}
  const t=Date.UTC(y,m-1,d,hh,mi)-off*36e5,r=MT.at(t),b=r.sec,o=(b+14)%28;
  LAST={b,o,pct:r.pct,wax:r.wax,k:r.a.kp,t,
   text:'My birth Moon time: '+(b+1)+' '+N[b]+' (a time to '+PHR[b]+'). Its opposite: '+(o+1)+' '+N[o]+' (a time to '+PHR[o]+'). Find yours at '+(S.url||'divinejezreel.com')};
  const q=MT.PR[b];
  $('bres').hidden=false;
  $('bres').innerHTML='<p class="mut small">The Moon was <b>'+r.pct.toFixed(0)+'% lit</b> and '+(r.wax?'growing':'shrinking')+' on your birthday'+($('bunknown').checked?' (I used noon, since the time is not known)':'')+'.</p>'+
   '<div class="pair"><div class="box who"><div class="eyebrow">Who you are</div><div class="num">'+(b+1)+' '+N[b]+'</div><p>A time to <b>'+PHR[b]+'</b>.</p><p class="mut small">Ask yourself gently: '+q+'</p></div>'+
   '<div class="box why"><div class="eyebrow">Your purpose</div><div class="num">'+(o+1)+' '+N[o]+'</div><p>A time to <b>'+PHR[o]+'</b>.</p><p class="mut small">Ask: where am I called to bring this into the world?</p></div></div>'+
   '<p class="note">A reflective idea, not scientific fact, a prediction or advice. Read it as a question, notice what rings true, and let the rest go. Only you can say.</p>'+
   '<div class="btns" style="justify-content:flex-start"><button class="btn small" id="bcard2" type="button">Download my card</button><button class="btn ghost small" id="bcopy2" type="button">Copy my result</button><a class="btn ghost small" data-link="pay" href="planner.html">Write it down for a year: get the planner</a></div>';
  $('bcard2').onclick=makeCard;$('bcopy2').onclick=async()=>{try{await navigator.clipboard.writeText(LAST.text);$('bcopy2').textContent='Copied'}catch(e){$('bcopy2').textContent='Copy not available'}};
  const pay=document.querySelector('#bres [data-link=pay]');if(S.payUrl){pay.href=S.payUrl;pay.target='_blank';pay.rel='noopener'}
  $('bres').scrollIntoView({behavior:'smooth',block:'nearest'});
}
function makeCard(){
  if(!LAST||!TEX)return;const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,1080,1350);g.addColorStop(0,'#0b1026');g.addColorStop(1,'#2a1a4a');x.fillStyle=g;x.fillRect(0,0,1080,1350);
  let s=7;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};x.fillStyle='#f4efe4';for(let i=0;i<260;i++){x.globalAlpha=.25+rnd()*.6;x.beginPath();x.arc(rnd()*1080,rnd()*1350,rnd()<.85?1.2:2.2,0,7);x.fill()}x.globalAlpha=1;
  x.textAlign='center';x.fillStyle='#ff9db0';x.font='600 34px Lora,Georgia,serif';x.fillText('MY BIRTH MOON TIME',540,120);
  shadeInto(x,540,420,220,LAST.k,LAST.wax);
  x.fillStyle='#f2b84b';x.font='700 120px Lora,Georgia,serif';x.fillText((LAST.b+1)+' '+N[LAST.b],540,780);
  x.fillStyle='#f4efe4';x.font='italic 500 44px Lora,Georgia,serif';x.fillText('a time to '+PHR[LAST.b],540,850);
  x.strokeStyle='rgba(255,200,160,.5)';x.lineWidth=2;x.beginPath();x.moveTo(340,920);x.lineTo(740,920);x.stroke();
  x.fillStyle='#ff9db0';x.font='600 34px Lora,Georgia,serif';x.fillText('ITS OPPOSITE',540,985);
  x.fillStyle='#f2b84b';x.font='700 84px Lora,Georgia,serif';x.fillText((LAST.o+1)+' '+N[LAST.o],540,1085);
  x.fillStyle='#f4efe4';x.font='italic 500 40px Lora,Georgia,serif';x.fillText('a time to '+PHR[LAST.o],540,1150);
  x.fillStyle='#b3adcf';x.font='500 30px Lora,Georgia,serif';x.fillText('Find yours at '+((S.url||'divinejezreel.com').replace(/^https?:\/\//,'')),540,1260);
  x.font='500 24px Lora,Georgia,serif';x.fillText('A reflective idea, not a prediction or advice.',540,1305);
  c.toBlob(bl=>{const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='my-birth-moon-time.png';document.body.appendChild(a);a.click();a.remove()});
}
// ---------- today's planner page
function renderToday(){
  const box=$('todaypage');if(!box)return;const now=new Date(),y=now.getUTCFullYear(),m=now.getUTCMonth()+1,d=now.getUTCDate(),wd=now.getUTCDay(),W=MT.WEEK[wd];
  const per=MT.periods(y,m,d),an=MT.at(Date.UTC(y,m-1,d,12)),key=y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0'),ecl=MT.ECL[key];
  const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  let h='<div class="ppage"><div class="pp-head"><b>'+WD[wd]+' '+d+' '+MS[m-1]+' '+y+'</b><canvas id="ppmoon" width="108" height="108"></canvas></div>'+
   '<img class="pp-pic" src="assets/days/'+W.slug+'-s.jpg" alt="'+W.name+': '+W.obj+'"><div class="pp-body">'+
   '<div class="pp-line">'+W.name+' - the '+ORD[W.day-1]+' day of creation - '+W.ref+'</div><div class="pp-q">'+QUOTE[wd]+'</div>';
  if(ecl)h+='<div class="pp-tag">'+ecl[0].toUpperCase()+'</div>';
  per.forEach((p,i)=>{const hb=MT.HEB[p.sec];
    h+='<div class="pp-per"><h4>'+p.from+' - '+p.to+' UTC | '+(p.sec+1)+' '+N[p.sec]+(p.tag?' <span class="pp-tag">'+p.tag+'</span>':'')+'</h4>'+
    '<div class="pp-heb"><span dir="rtl" lang="he">'+hb[0]+'</span>'+hb[1]+' - '+hb[2]+'</div>'+
    '<p><b>Think of how you can use the creation of '+W.obj+' ('+ORD[W.day-1]+' day) to bring about the present Moon time period, '+(p.sec+1)+' '+N[p.sec]+'.</b> Today, '+W.how+' Then '+PHR[p.sec]+'. Ask yourself: '+MT.PR[p.sec]+'</p></div>'});
  h+='<div class="pp-lines">MY PLAN FOR TODAY<i></i><i></i><i></i></div></div></div>';
  box.innerHTML=h;
  if(TEX){const c=$('ppmoon'),x=c.getContext('2d');shadeInto(x,54,54,46,an.a.kp,an.wax)}
}
// ---------- calendar file
function initIcs(){const b=$('icsbtn');if(!b)return;b.addEventListener('click',()=>{
  const now=new Date(),y=now.getUTCFullYear(),m=now.getUTCMonth()+1,d=now.getUTCDate(),segs=[];
  for(let i=0;i<61;i++){const dt=new Date(Date.UTC(y,m-1,d+i));MT.periods(dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate()).forEach(p=>{if(!segs.length||segs[segs.length-1].sec!==p.sec)segs.push({sec:p.sec,start:p.start,tag:p.tag})})}
  const f=t=>new Date(t).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
  let ics='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Divine Jezreel//28 Moon Times//EN\r\nCALSCALE:GREGORIAN\r\nX-WR-CALNAME:28 Moon Times\r\n';
  for(let i=0;i<segs.length-1;i++){const s=segs[i];ics+='BEGIN:VEVENT\r\nUID:mt-'+s.start+'@divinejezreel.com\r\nDTSTAMP:'+f(Date.now())+'\r\nDTSTART:'+f(s.start)+'\r\nDTEND:'+f(segs[i+1].start)+'\r\nSUMMARY:Moon time '+(s.sec+1)+': '+N[s.sec]+(s.tag?' ('+s.tag+')':'')+'\r\nDESCRIPTION:A time to '+PHR[s.sec]+'. A reflective idea, not a prediction or advice. '+(S.url||'')+'\r\nEND:VEVENT\r\n'}
  ics+='END:VCALENDAR\r\n';const bl=new Blob([ics],{type:'text/calendar'}),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='28-moon-times-next-60-days.ics';document.body.appendChild(a);a.click();a.remove()})}
function ready(){renderToday()}
initBirth();initIcs();renderToday();
})();
