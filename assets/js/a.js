/* Apparate visitor statistics. No cookies, no personal data, runs after the page has loaded. */
(function(){try{
  if(navigator.doNotTrack==='1'||/[?&]nostats=1/.test(location.search)||localStorage.getItem('nostats')==='1')return;
  if(/[?&]nostats=0/.test(location.search))localStorage.removeItem('nostats');
  var PTR='https://raw.githubusercontent.com/GomaaK/apparate-stats-ep/main/ep.json',url='',queue=[],sent={};
  function ptr(){try{var c=JSON.parse(localStorage.getItem('apt_ep')||'{}');if(c.u&&Date.now()-c.t<36e5){url=c.u+'/c';return flush()}}catch(x){}
    fetch(PTR,{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(j.u){url=j.u+'/c';try{localStorage.setItem('apt_ep',JSON.stringify({u:j.u,t:Date.now()}))}catch(x){}}flush()}).catch(function(){try{var c=JSON.parse(localStorage.getItem('apt_ep')||'{}');if(c.u){url=c.u+'/c'}}catch(x){}flush()})}
  function flush(){if(!url){queue=[];return}queue.splice(0).forEach(post)}
  var q=new URLSearchParams(location.search),S={};
  try{S=JSON.parse(sessionStorage.getItem('apt_s')||'{}')}catch(x){}
  if(!S.l){S={l:location.pathname,r:document.referrer,u:q.get('utm_source')||q.get('ref')||''};try{sessionStorage.setItem('apt_s',JSON.stringify(S))}catch(x){}}
  function send(e,d){var o={e:e,p:location.pathname,h:location.hostname,r:S.r,u:S.u,tz:(Intl.DateTimeFormat().resolvedOptions().timeZone||''),l:(navigator.language||'').slice(0,5),w:innerWidth,d:(d==='act'?S.l:'')};
    queue.push(JSON.stringify(o));if(url)flush()}
  function post(b){try{if(navigator.sendBeacon&&navigator.sendBeacon(url,new Blob([b],{type:'text/plain'})))return}catch(x){}
    try{fetch(url,{method:'POST',body:b,keepalive:true,mode:'no-cors',headers:{'content-type':'text/plain'}})}catch(x){}}
  ptr();
  function go(){send('pv')}
  if(document.readyState==='complete')setTimeout(go,50);else addEventListener('load',function(){setTimeout(go,50)});
  var sc=function(){var h=document.documentElement.scrollHeight-innerHeight;if(h>0&&scrollY/h>.75&&!sent.sc){sent.sc=1;send('scroll75')}};
  addEventListener('scroll',sc,{passive:true});
  document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a,button');if(!a)return;var h=a.getAttribute('href')||'',id=a.id||'';
    var e=id==='waBrief'?'brief_whatsapp':id==='mailBrief'?'brief_email':id==='copyBrief'?'brief_copy':/wa\.me|whatsapp/i.test(h)?'whatsapp':/^mailto:/i.test(h)?'email':/^tel:/i.test(h)?'call':/\/start\/?(#|$)/.test(h)?'start_brief_open':'';
    if(e)send(e,'act')},true);
  var f=document.getElementById('brief')||document.querySelector('form');if(f)f.addEventListener('input',function(){if(!sent.fs){sent.fs=1;send('brief_started')}},{once:false});
}catch(x){}})();
