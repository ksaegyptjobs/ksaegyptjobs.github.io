(function(){try{if(!document.getElementById('mjc-v')&&!document.getElementById('mjc-p'))return;var ua=navigator.userAgent||'';var bot=navigator.webdriver||/bot|crawl|spider|headless|lighthouse|preview/i.test(ua);
var q='?r=1',k='mj_visitor_counted';if(!bot){q='?v=1';try{if(!localStorage.getItem(k)){q+='&u=1';localStorage.setItem(k,'1')}}catch(e){}}
function put(d){var a=document.getElementById('mjc-v'),b=document.getElementById('mjc-p');
function f(n){try{return Number(n).toLocaleString('en')}catch(e){return n}}
if(a&&d&&typeof d.visitors==='number')a.textContent=f(d.visitors);if(b&&d&&typeof d.views==='number')b.textContent=f(d.views)}
fetch('https://mj-counter.mohamedtammam-ksa.workers.dev/'+q,{cache:'no-store'}).then(function(r){return r.json()}).then(put).catch(function(){})}catch(e){}})();