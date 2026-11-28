(() => {
"use strict";
const entries=window.ARCHIVE_ENTRIES||[], logs=window.STUDY_LOG||[];
const topics={Physics:["Classical Mechanics","Quantum Mechanics","Electrodynamics","Statistical Mechanics","Thermodynamics","Relativity","Quantum Field Theory","Quantum Optics","Condensed Matter Physics"],Mathematics:["Linear Algebra","Real Analysis","Complex Analysis","Differential Equations","Functional Analysis","Differential Geometry","Topology","Probability","Number Theory","Numerical Methods"]};
const kinds=["Problem","Concept","Derivation","Exam","Computation","Research","Formula","Mock","Revision","Reference"];
const $=id=>document.getElementById(id);
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function fillSelect(id,values){values.forEach(v=>{const o=el("option",v);o.value=v;$(id).append(o);});}
fillSelect("subject",Object.keys(topics));fillSelect("topic",Object.values(topics).flat());fillSelect("kind",kinds);
function setFilter(subject,topic,kind){$("search").value="";$("subject").value=subject||"";$("topic").value=topic||"";$("kind").value=kind||"";$("level").value="";$("status").value="";render();location.hash="archive";}
Object.entries(topics).forEach(([s,ts])=>ts.forEach(t=>{const b=el("button",t);b.type="button";b.addEventListener("click",()=>setFilter(s,t,""));$(s==="Physics"?"physics-topics":"math-topics").append(b);}));
[["Daily problems","Problem"],["Theory notes","Concept"],["Master derivations","Derivation"],["Entrance exams","Exam"],["Computational methods","Computation"],["Research notebook","Research"],["Formula library","Formula"],["Mock tests","Mock"],["Revision & mistakes","Revision"],["Books & references","Reference"]].forEach(([title,kind])=>{const a=el("article");a.append(el("h3",title),el("p",entries.filter(e=>e.kind===kind).length+" published entries","fine"));const b=el("button","Browse");b.type="button";b.className="secondary";b.style.background="transparent";b.addEventListener("click",()=>setFilter("","",kind));a.append(b);$("collections").append(a);});
function count(id,kind){$(id).textContent=entries.filter(e=>e.kind===kind).length;}
count("n-problems","Problem");count("n-theory","Concept");count("n-derivations","Derivation");$("n-days").textContent=new Set(logs.map(l=>l.date)).size;
let renderQueue=Promise.resolve();
function render(){const term=$("search").value.toLowerCase().trim(), filters=["subject","topic","kind","level","status"];
const chosen=entries.filter(e=>filters.every(k=>!$(k).value||e[k]===$(k).value)&&(!term||JSON.stringify(e).toLowerCase().includes(term))).sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id));
$("results-count").textContent=chosen.length+" / "+entries.length+" entries";
const root=$("entries");if(window.MathJax?.typesetClear)window.MathJax.typesetClear([root]);root.replaceChildren();
if(!chosen.length){root.append(el("p","No matching entries yet. Add a note using the maintenance guide.","muted"));return;}
chosen.forEach(e=>{const d=el("details",undefined,"entry");d.id=e.id;const s=el("summary"),g=el("div");g.append(el("div",e.id+" · "+e.date+" · "+e.status,"meta"),el("h3",e.title),el("div",e.subject+" / "+e.topic+" · "+e.kind+" · "+e.level,"meta"));s.append(g);d.append(s);const body=el("div",undefined,"entry-body");e.tags.forEach(t=>body.append(el("span",t,"tag")));e.sections.forEach(([h,p])=>body.append(el("h4",h),el("p",p)));const link=el("a","Permanent link");link.href="#"+e.id;body.append(link);d.append(body);root.append(d);
d.addEventListener("toggle",()=>{if(d.open)renderQueue=renderQueue.then(()=>window.MathJax?.typesetPromise?.([body])).catch(console.warn);});});
}
["search","subject","topic","kind","level","status"].forEach(k=>$(k).addEventListener(k==="search"?"input":"change",render));$("reset").addEventListener("click",()=>setFilter("","",""));render();
function openHash(){const id=decodeURIComponent(location.hash.slice(1));const target=entries.find(e=>e.id===id);if(target){let d=$(id);if(!d){setFilter("","","");location.hash=id;d=$(id);}if(d){d.open=true;d.scrollIntoView();}}}
window.addEventListener("hashchange",openHash);openHash();
const date=new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:"Asia/Kolkata"}).format(new Date());
function get(k){try{return localStorage.getItem(k)}catch{return null}}function save(k,v){try{localStorage.setItem(k,v)}catch{}}
["Physics practice","Mathematics practice","Theory notes","Derivation","Revision"].forEach(t=>{const l=el("label",undefined,"check"),c=el("input");c.type="checkbox";const k="pm-check-"+date+"-"+t;c.checked=get(k)==="1";c.addEventListener("change",()=>save(k,c.checked?"1":"0"));l.append(c,document.createTextNode(t));$("checklist").append(l);});
if(!logs.length)$("daily-log").append(el("p","No personal study days logged yet. Starter entries are available in the archive.","muted"));
logs.slice().sort((a,b)=>b.date.localeCompare(a.date)).forEach(l=>{const a=el("div");a.append(el("h3",l.date),el("p",l.summary));(l.ids||[]).forEach(id=>{const link=el("a",id);link.href="#"+id;a.append(link,document.createTextNode(" "));});$("daily-log").append(a);});
const theme=get("pm-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=theme;
$("theme").addEventListener("click",()=>{const n=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=n;save("pm-theme",n);});
})();