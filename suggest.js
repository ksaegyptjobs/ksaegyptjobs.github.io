(function(){
var AR=document.documentElement.lang!=="en";
var DURL=AR?"/suggest-ar.json":"/suggest-en.json";
var SPAGE=AR?"/search":"/en-search";
var LBL=AR?["وظيفة","مدينة","شركة"]:["Job","City","Company"];
var ICO=["💼","📍","🏢"];
var NORES=AR?"لا اقتراحات مطابقة":"No matching suggestions";
function norm(s){return String(s||"").toLowerCase().replace(/[\u064b-\u065f\u0670\u0640]/g,"").replace(/[\u0623\u0625\u0622\u0671]/g,"\u0627").replace(/\u0649/g,"\u064a").replace(/\u0629/g,"\u0647").replace(/[^a-z0-9\u0600-\u06ff]+/g," ").trim()}
var css=".sug{position:absolute;z-index:60;border-radius:12px;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.28);display:none}"
+".sug.on{display:block}.sug .it{display:flex;align-items:center;gap:9px;padding:12px 14px;font-size:15px;cursor:pointer;line-height:1.35;text-align:start}"
+".sug .it .ic{flex:0 0 auto}.sug .it .tx{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"
+".sug .it .mt{flex:0 0 auto;font-size:11.5px;font-weight:700;opacity:.85;white-space:nowrap}"
+".sug .nr{padding:12px 14px;font-size:13.5px;opacity:.65}"
+".sug.dk{background:#161616;border:1px solid rgba(217,180,74,.4);color:#eee}"
+".sug.dk .it{background:#161616}"
+".sug.dk .it:hover,.sug.dk .it.act{background:rgba(217,180,74,.16)}"
+".sug.dk .it+.it{border-top:1px solid rgba(255,255,255,.07)}"
+".sug.dk .mt{color:#d9b44a}"
+".sug.lt{background:#fff;border:1px solid #d8dee9;color:#1a2433}"
+".sug.lt .it{background:#fff}"
+".sug.lt .it:hover,.sug.lt .it.act{background:#eef3fb}"
+".sug.lt .it+.it{border-top:1px solid #e8edf5}"
+".sug.lt .mt{color:#8a6d1f}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function attach(inp){
 if(!inp||inp._sug)return;inp._sug=1;
 var dark=inp.id==="q";
 var box=document.createElement("div");box.className="sug "+(dark?"dk":"lt");
 box.setAttribute("role","listbox");
 document.body.appendChild(box);
 inp.setAttribute("autocomplete","off");
 function place(){var r=inp.getBoundingClientRect();box.style.top=(r.bottom+window.scrollY+6)+"px";box.style.left=(r.left+window.scrollX)+"px";box.style.width=r.width+"px"}
 window.addEventListener("resize",function(){if(box.classList.contains("on"))place()});
 window.addEventListener("scroll",function(){close()},true);
 var data=null,reqs=null,items=[],act=-1;
 function load(cb){if(data)return cb(data);if(reqs){reqs.push(cb);return}reqs=[cb];
  var x=new XMLHttpRequest();x.open("GET",DURL);x.onreadystatechange=function(){if(x.readyState===4){try{data=JSON.parse(x.responseText)}catch(e){data={titles:[],cities:[],comps:[]}}reqs.forEach(function(f){f(data)});reqs=null}};x.send()}
 function pick(i){var it=items[i];if(!it)return;location.href=SPAGE+"?q="+encodeURIComponent(it[0])}
 function close(){box.classList.remove("on");act=-1}
 function render(){
  var q=norm(inp.value);items=[];act=-1;
  if(q.length<2){close();return}
  var words=q.split(" "),out=[];
  [["titles",0],["cities",1],["comps",2]].forEach(function(pair){
   var key=pair[0],ti=pair[1],pref=[],part=[];
   for(var i=0;i<data[key].length;i++){
    var txt=data[key][i][0],cnt=data[key][i][1],n=norm(txt),ok=true;
    for(var w=0;w<words.length;w++){if(n.indexOf(words[w])<0){ok=false;break}}
    if(!ok)continue;
    (n.indexOf(q)===0?pref:part).push([txt,cnt,ti]);
    if(pref.length>=4&&part.length>=4)break;
   }
   out=out.concat(pref.slice(0,4),part.slice(0,3));
  });
  items=out.slice(0,8);
  if(!items.length){box.innerHTML='<div class="nr">'+NORES+'</div>';place();box.classList.add("on");return}
  box.innerHTML=items.map(function(it,i){return '<div class="it" role="option" data-i="'+i+'"><span class="ic">'+ICO[it[2]]+'</span><span class="tx"></span><span class="mt">'+it[1]+" · "+LBL[it[2]]+"</span></div>"}).join("");
  var txs=box.querySelectorAll(".tx");
  for(var i=0;i<txs.length;i++)txs[i].textContent=items[i][0];
  place();box.classList.add("on");
 }
 inp.addEventListener("input",function(){load(render)});
 inp.addEventListener("focus",function(){if(inp.value.trim().length>=2)load(render)});
 inp.addEventListener("keydown",function(e){
  if(!box.classList.contains("on"))return;
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();var d=e.key==="ArrowDown"?1:-1;act=(act+d+items.length)%items.length;
   var its=box.querySelectorAll(".it");for(var i=0;i<its.length;i++)its[i].classList.toggle("act",i===act)}
  else if(e.key==="Enter"&&act>=0){e.preventDefault();pick(act)}
  else if(e.key==="Escape"){close()}
 });
 box.addEventListener("mousedown",function(e){var it=e.target.closest(".it");if(it){e.preventDefault();pick(+it.getAttribute("data-i"))}});
 document.addEventListener("click",function(e){if(e.target!==inp&&!box.contains(e.target))close()});
}
attach(document.getElementById("q"));
attach(document.getElementById("sq"));
})();
