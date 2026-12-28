(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const NB=s=>s.replace(/(^|[\s\u00A0(„])(a|i|o|u|w|z|na|do|od|ze|we|po|za|ku) (?=\S)/gi,"$1$2\u00A0").replace(/(\d) (\d{3})(?!\d)/g,"$1\u00A0$2");
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm=s=>s.toLowerCase().replace(/ł/g,"l").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
let tt;const toast=m=>{const t=$(".toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2200)};
const copy=async v=>{try{await navigator.clipboard.writeText(v)}catch(e){const a=document.createElement("textarea");a.value=v;document.body.append(a);a.select();document.execCommand("copy");a.remove()}};
// menu
const mn=$(".mn"),bg=$(".burger");const menu=o=>{mn.classList.toggle("on",o);bg.setAttribute("aria-expanded",o);document.documentElement.style.overflow=o?"hidden":"";(o?$(".x",mn):bg).focus()};
bg.onclick=()=>menu(true);$(".x",mn).onclick=()=>menu(false);addEventListener("keydown",e=>{if(e.key==="Escape"&&mn.classList.contains("on"))menu(false)});
matchMedia("(min-width:1160px)").addEventListener("change",e=>{if(e.matches&&mn.classList.contains("on")){mn.classList.remove("on");document.documentElement.style.overflow=""}});
// pliki
const DL='<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M4 17.5V20h16v-2.5"/></svg>',ML='<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4zM4 7l8 6 8-6"/></svg>';
const row=p=>{const web=/^https?:/.test(p.plik),mail=`mailto:${OPIEKUN.mail}?subject=${encodeURIComponent("Brandbook – proszę o plik: "+p.tytul)}`;
return `<div class="f"><div><div class="h4">${esc(NB(p.tytul))}</div><div class="d">${esc(NB(p.opis))}</div></div><div class="fm">${esc(p.format)}</div>${p.plik?`<a href="${esc(p.plik)}" ${web?'target="_blank" rel="noopener"':"download"} aria-label="${web?"Otwórz":"Pobierz"}: ${esc(p.tytul)}">${web?"Otwórz":"Pobierz"}${DL}</a>`:`<a class="ask" href="${esc(mail)}" aria-label="Poproś o plik: ${esc(p.tytul)}">Poproś o plik${ML}</a>`}</div>`};
$$("[data-pliki]").forEach(e=>{e.innerHTML=e.dataset.pliki.split(",").map(i=>PLIKI.find(p=>p.id===i)).filter(Boolean).map(row).join("")});
const lib=$("#lib");
if(lib){const fm=["Wszystkie",...new Set(PLIKI.flatMap(p=>p.format.split(" · ")))];let f="Wszystkie";const q=$("#fq"),ch=$("#fc");
ch.innerHTML=fm.map(x=>`<button aria-pressed="${x===f}">${esc(x)}</button>`).join("");
const draw=()=>{const s=norm(q.value.trim()),r=PLIKI.filter(p=>(f==="Wszystkie"||p.format.split(" · ").includes(f))&&norm(p.tytul+" "+p.opis+" "+p.grupa).includes(s));
lib.innerHTML=[...new Set(r.map(p=>p.grupa))].map(g=>`<div class="fg"><h3>${esc(NB(g))}</h3><div class="fl">${r.filter(p=>p.grupa===g).map(row).join("")}</div></div>`).join("")||'<p class="none">Nie ma takiego pliku. Zmień filtr albo napisz do opiekuna marki.</p>'};
ch.onclick=e=>{if(!e.target.matches("button"))return;f=e.target.textContent;$$("button",ch).forEach(b=>b.setAttribute("aria-pressed",b.textContent===f));draw()};q.oninput=draw;draw()}
// kopiowanie kolorów
$$("[data-copy]").forEach(b=>b.onclick=async()=>{await copy(b.dataset.copy);toast("Skopiowano: "+b.dataset.copy)});
// ikony
const svg=p=>`<svg class="ic" viewBox="0 0 48 48" aria-hidden="true">${p}</svg>`;
$$("[data-ic]").forEach(e=>{const i=IKONY.find(x=>x[0]===e.dataset.ic);if(i)e.outerHTML=svg(i[2])});
const il=$("#il");
if(il){const G={t:["Tematyczne","Usługi, proces, strefy i produkty. Druk, prezentacje, social media, www."],i:["Informacyjne","Kontakt, spotkania, oferta i firma. Stopki, wizytówki, ulotki, bannery, www."],w:["Tylko na WWW","Nawigacja i funkcje interfejsu. Nie stosujemy ich w druku."]};let g="";const q=$("#iq"),ch=$("#ic"),n=k=>IKONY.filter(i=>!k||i[1]===k).length;
ch.innerHTML=[["","Wszystkie"],["t","Tematyczne"],["i","Informacyjne"],["w","Tylko WWW"]].map(([k,l])=>`<button data-g="${k}" aria-pressed="${!k}">${l} · ${n(k)}</button>`).join("");
const draw=()=>{const s=norm(q.value.trim());il.innerHTML=Object.keys(G).filter(k=>!g||g===k).map(k=>{const r=IKONY.filter(i=>i[1]===k&&norm(i[0]).includes(s));return r.length?`<div class="col" style="gap:22px"><div class="sh"><h3>${G[k][0]}</h3><p class="sm">${NB(G[k][1])}</p></div><div class="ig">${r.map(i=>`<button data-n="${esc(i[0])}">${svg(i[2])}<span>${esc(NB(i[0]))}</span></button>`).join("")}</div></div>`:""}).join("")||'<p class="none">Nie ma takiej ikony.</p>'};
ch.onclick=e=>{const b=e.target.closest("button");if(!b)return;g=b.dataset.g;$$("button",ch).forEach(x=>x.setAttribute("aria-pressed",x===b));draw()};q.oninput=draw;draw();
const D=$("#ik");let cur;const file=(c)=>`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="${c}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${cur[2]}</svg>`;
const save=(u,e)=>{const a=document.createElement("a");a.href=u;a.download=norm(cur[0]).replace(/[^a-z0-9]+/g,"-")+"."+e;document.body.append(a);a.click();a.remove()};
il.onclick=e=>{const b=e.target.closest("button");if(!b)return;cur=IKONY.find(i=>i[0]===b.dataset.n);$("h3",D).textContent=cur[0];$(".box",D).innerHTML=svg(cur[2]);D.showModal()};
$("#dsvg").onclick=()=>{const u=URL.createObjectURL(new Blob([file("#471224")],{type:"image/svg+xml"}));save(u,"svg");setTimeout(()=>URL.revokeObjectURL(u),4e3)};
$("#dpng").onclick=()=>{const m=new Image();m.onload=()=>{const c=document.createElement("canvas");c.width=c.height=384;c.getContext("2d").drawImage(m,0,0,384,384);save(c.toDataURL("image/png"),"png")};m.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(file("#471224"))};
$("#dcp").onclick=async()=>{await copy(file("currentColor"));$("#dcp").textContent="Skopiowano";setTimeout(()=>$("#dcp").textContent="Kopiuj kod SVG",1800)}}
// powiększenie
const lb=$("#lb");document.addEventListener("click",e=>{const b=e.target.closest(".z-i");if(!b)return;const i=$("img",b);$("img",lb).src=i.src;$("img",lb).alt=i.alt;$("p",lb).textContent=i.alt;lb.showModal()});
// e-mail: wybór programu zamiast od razu domyślnej poczty
const md=document.createElement("dialog");md.id="ml";md.setAttribute("aria-labelledby","mlh");
md.innerHTML=`<button class="cl" aria-label="Zamknij"><svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button><h3 id="mlh">Napisz do opiekuna brandbooka</h3><dl><dt>Do</dt><dd id="mlt"></dd><dt>Temat</dt><dd id="mls"></dd></dl><a class="btn p" id="mlo" target="_blank" rel="noopener">Otwórz Outlook w przeglądarce</a><a class="btn s" id="mld">Otwórz program pocztowy</a><button class="btn s" id="mlc">Kopiuj adres i temat</button>`;
document.body.append(md);let ms="";
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="mailto:"]');if(!a||a.id==="mld")return;e.preventDefault();
const u=new URL(a.href),to=decodeURIComponent(u.pathname),sub=u.searchParams.get("subject")||"Brandbook – pytanie";ms=to+"\n"+sub;
$("#mlt").textContent=to;$("#mls").textContent=sub;$("#mlo").href=`https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(to)}&subject=${encodeURIComponent(sub)}`;$("#mld").href=`mailto:${to}?subject=${encodeURIComponent(sub)}`;$("#mlc").textContent="Kopiuj adres i temat";md.showModal()});
$("#mlc").onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(ms)}catch(e){ok=false}$("#mlc").textContent=ok?"Skopiowano":"Zaznacz i skopiuj adres powyżej"};
$$("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d||e.target.closest(".cl"))d.close()}));
})();
