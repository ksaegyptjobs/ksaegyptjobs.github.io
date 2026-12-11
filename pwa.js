(function(){
var en=(document.documentElement.lang||"").indexOf("en")===0;
if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js",{scope:"/"}).catch(function(){})})}
var fev=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();fev=e});
function footBtn(){
if(/MohandisApp/.test(navigator.userAgent))return;
if(window.matchMedia("(display-mode: standalone)").matches||navigator.standalone)return;
try{if(localStorage.getItem("mj_inst_x")>Date.now())return}catch(e){}
if(document.getElementById("mjfoot"))return;
var iosd=/iphone|ipad|ipod/i.test(navigator.userAgent);
var L=en?{b:"Install the app",n:"Open your browser menu and choose Add to Home Screen.",i:"Tap Share, then Add to Home Screen.",x:"Close"}:{b:"حمّل التطبيق",n:"افتح قائمة المتصفح واختر \"إضافة إلى الشاشة الرئيسية\".",i:"اضغط مشاركة ثم \"إضافة إلى الشاشة الرئيسية\".",x:"إغلاق"};
var w=document.createElement("div");w.id="mjfoot";w.setAttribute("style","position:fixed;bottom:14px;left:0;right:0;z-index:9999;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none;font-family:system-ui,Tahoma,sans-serif");
var n=document.createElement("div");n.setAttribute("style","display:none;pointer-events:auto;background:#0a0a0a;color:#f4efe0;border:1px solid #d9b44a;border-radius:12px;padding:8px 14px;font-size:14px;max-width:300px;text-align:center;box-shadow:0 6px 22px rgba(0,0,0,.45)");
var p=document.createElement("div");p.setAttribute("style","pointer-events:auto;display:flex;align-items:center;background:#d9b44a;color:#0a0a0a;border-radius:999px;box-shadow:0 6px 22px rgba(0,0,0,.45);padding:3px 4px 3px 4px");
var b=document.createElement("button");b.type="button";b.textContent="\u2B07 "+L.b;
b.setAttribute("style","background:none;border:0;font:700 15px system-ui,Tahoma,sans-serif;color:inherit;padding:9px 14px;cursor:pointer");
var x=document.createElement("button");x.type="button";x.textContent="\u00D7";x.setAttribute("aria-label",L.x);
x.setAttribute("style","background:rgba(0,0,0,.15);border:0;border-radius:50%;width:28px;height:28px;font-size:18px;line-height:1;color:inherit;cursor:pointer");
b.onclick=function(){if(fev){var e=fev;fev=null;e.prompt()}else{n.textContent=iosd?L.i:L.n;n.style.display="block"}};
x.onclick=function(){w.remove();try{localStorage.setItem("mj_inst_x",Date.now()+2*864e5)}catch(e){}};
window.addEventListener("appinstalled",function(){w.remove()});
p.appendChild(b);p.appendChild(x);w.appendChild(n);w.appendChild(p);document.body.appendChild(w);
document.body.style.paddingBottom=(parseInt(getComputedStyle(document.body).paddingBottom)||0)+64+"px"}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",footBtn);else footBtn();
var p=location.pathname.replace(/\/index\.html$/,"/").replace(/\.html$/,"");
return;
if(/MohandisApp/.test(navigator.userAgent))return;
if(window.matchMedia("(display-mode: standalone)").matches||navigator.standalone)return;
try{if(localStorage.getItem("mj_inst_x")>Date.now())return}catch(e){}
var ev=null,ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
var T=en?{b:"Install the app",i:"To install: tap Share, then Add to Home Screen",x:"Close"}:{b:"ثبّت التطبيق",i:"للتثبيت: اضغط مشاركة ثم إضافة إلى الشاشة الرئيسية",x:"إغلاق"};
function show(){if(document.getElementById("mjinst"))return;var d=document.createElement("div");d.id="mjinst";d.setAttribute("style","position:fixed;bottom:14px;"+(en?"left":"right")+":14px;z-index:9999;background:#d9b44a;color:#0a0a0a;border-radius:999px;box-shadow:0 6px 22px rgba(0,0,0,.45);display:flex;align-items:center;gap:6px;padding:4px 6px 4px 16px;font:700 15px system-ui,Tahoma,sans-serif");
var b=document.createElement("button");b.textContent=T.b;b.setAttribute("style","background:none;border:0;font:inherit;color:inherit;padding:10px 6px;cursor:pointer");
var x=document.createElement("button");x.textContent="×";x.setAttribute("aria-label",T.x);x.setAttribute("style","background:rgba(0,0,0,.15);border:0;border-radius:50%;width:30px;height:30px;font-size:18px;color:inherit;cursor:pointer");
b.onclick=function(){if(ev){ev.prompt();ev.userChoice.then(function(){d.remove()})}else if(ios){alert(T.i)}};
x.onclick=function(){d.remove();try{localStorage.setItem("mj_inst_x",Date.now()+7*864e5)}catch(e){}};
if(!ios){var a=document.createElement("a");a.href=en?"/en-app":"/app";a.textContent=en?"APK":"APK";a.setAttribute("style","color:inherit;font-size:13px;text-decoration:underline;padding:0 4px");d.appendChild(a)}d.appendChild(b);d.appendChild(x);document.body.appendChild(d)}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();ev=e;show()});
window.addEventListener("appinstalled",function(){var d=document.getElementById("mjinst");if(d)d.remove()});
if(ios)setTimeout(show,1500);
})();
