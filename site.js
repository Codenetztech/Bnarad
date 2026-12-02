function renderFooterCategories(items){const archive='<a href="https://berkyanarad.blogspot.com/" target="_blank" rel="noopener noreferrer">जुन्या बातम्या वाचा</a>';const links=items.map(c=>'<a href="'+route(c)+'">'+esc(c)+'</a>').join("");el("footcategories").innerHTML=links+archive;}
// Remove the retired footer tagline on every page, including older article HTML.
for (const p of document.querySelectorAll("footer.footer p")) { if (p.textContent.trim() === "मराठी पत्रकारिता व माध्यमविश्वातील घडामोडी.") p.remove(); }

"use strict";
const cats=["मुख्य बातमी","ताज्या बातम्या","विशेष बातम्या","लेख","ब्लॉग","फोटो","Video"],bodies=window.BERKYA_ARTICLES||{},data=(()=>{const raw=window.BERKYA_NEWS||{},out=Object.fromEntries(cats.map(c=>[c,[]])),seen=new Set();for(const c of cats)for(const item of raw[c]||[]){const primary=bodies[item.id]?.cms?.category;if(cats.includes(primary)&&primary!==c)continue;if(seen.has(item.id))continue;seen.add(item.id);out[c].push({...item,category:c})}return out})(),pages=window.BERKYA_PAGES||{},el=id=>document.getElementById(id),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),plain=s=>String(s??"").replace(/&nbsp;|&#160;/g," ").replace(/&amp;/g,"&").trim(),url=s=>{try{const u=new URL(s);return /^https?:$/.test(u.protocol)?u.href:""}catch{return""}},categorySlugs={"मुख्य बातमी":"main-news","ताज्या बातम्या":"latest-news","विशेष बातम्या":"featured-news","लेख":"articles","ब्लॉग":"blog","फोटो":"photos","Video":"video"},categoryLabels=Object.fromEntries(Object.entries(categorySlugs).map(([label,slug])=>[slug,label])),route=c=>"#category/"+encodeURIComponent(Object.hasOwn(categorySlugs,c)?categorySlugs[c]:c),art=a=>"article/"+encodeURIComponent(a.id)+".html",all=[...new Map(cats.flatMap(c=>(data[c]||[]).map(a=>[a.id,{...a,category:c}]))).values()].sort((a,b)=>new Date(b.date)-new Date(a.date)),latest=all.slice(0,10),fmt=s=>new Date(s).toLocaleDateString("mr-IN",{day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Kolkata"}),title=a=>esc(plain(a.title)),summary=a=>esc(plain(a.summary)),category=a=>a.category||cats.find(c=>(data[c]||[]).some(x=>x.id===a.id))||"",label=a=>'<div class="label">'+esc(category(a))+'</div>',date=a=>'<div class="date">'+fmt(a.date)+'</div>',img=(a,load=true,cl="photo")=>{let s=url(a.img)||url(bodies[a.id]?.images?.[0]);return s?'<img class="'+cl+'" '+(load?'loading="lazy" ':'')+'src="'+esc(s)+'" alt="'+title(a)+'" onerror="this.onerror=null;this.src=\'berkya-logo-hd.webp\';this.style.objectFit=\'contain\'">':'<div class="emptyphoto"><img src="berkya-logo-hd.webp" alt="बेरक्या"></div>'},card=a=>'<article class="card"><a href="'+art(a)+'">'+img(a)+'<h3>'+title(a)+'</h3></a>'+date(a)+'</article>',row=a=>'<article class="rowitem"><div>'+label(a)+'<a href="'+art(a)+'"><h3>'+title(a)+'</h3></a>'+date(a)+'</div><a href="'+art(a)+'">'+img(a)+'</a></article>',head=(s,c="")=>'<h2 class="heading"><span class="mark"></span>'+esc(s)+(c?'<a class="more" href="'+route(c)+'">सर्व पहा ›</a>':'')+'</h2>',links='<a href="#home">मुख्यपान</a>'+cats.map(c=>'<a href="'+route(c)+'">'+esc(c)+'</a>').join(""),pagelinks=[["about-us","About Us"],["privacy","Privacy Policy"],["contact","Contact Us"]].map(([id,n])=>'<a href="#page/'+id+'">'+n+'</a>').join("");
el("today").textContent=new Date().toLocaleDateString("mr-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Kolkata"});el("year").textContent=new Date().getFullYear();el("navlinks").innerHTML=links;el("mobilelinks").innerHTML=links;renderFooterCategories(cats);el("footpages").innerHTML=pagelinks;
let ticker='<div class="tickgroup">'+latest.map(a=>'<a href="'+art(a)+'">'+title(a)+'</a>').join("")+'</div>';el("ticktrack").innerHTML=ticker+ticker.replace('<div class="tickgroup">','<div class="tickgroup" aria-hidden="true">').replace(/<a /g,'<a tabindex="-1" ');
el("tickpause").onclick=()=>{let b=el("ticktrack").classList.toggle("paused");el("tickpause").textContent=b?"▶":"Ⅱ";el("tickpause").setAttribute("aria-label",b?"बातमीपट्टी सुरू करा":"बातमीपट्टी थांबवा")};
function toggle(b,p){let open=el(p).hidden;el(p).hidden=!open;el(b).setAttribute("aria-expanded",String(open));if(p==="searchbox"&&open)el("query").focus()}function closePanels(){for(let [b,p] of [["menubtn","mobilemenu"],["searchbtn","searchbox"]]){el(p).hidden=true;el(b).setAttribute("aria-expanded","false")}}
el("menubtn").onclick=()=>{el("searchbox").hidden=true;el("searchbtn").setAttribute("aria-expanded","false");toggle("menubtn","mobilemenu")};el("searchbtn").onclick=()=>{el("mobilemenu").hidden=true;el("menubtn").setAttribute("aria-expanded","false");toggle("searchbtn","searchbox")};el("searchform").onsubmit=e=>{e.preventDefault();location.href=new URL("#search/"+encodeURIComponent(el("query").value.trim()),document.baseURI).href;closePanels()};document.addEventListener("keydown",e=>{if(e.key==="Escape")closePanels()});el("backtop").onclick=()=>window.scrollTo({top:0,behavior:"smooth"});window.addEventListener("scroll",()=>el("backtop").hidden=window.scrollY<500,{passive:true});
const side=(exclude=[],compact=false,onlyCategory="")=>{let list=(onlyCategory?(data[onlyCategory]||[]):(compact?all:latest)).filter(x=>!exclude.includes(x.id)).slice(0,6);let f=onlyCategory?null:(data["विशेष बातम्या"]||[])[0];return '<aside class="sidebar'+(compact?' compact-sidebar':'')+'">'+head(onlyCategory?onlyCategory:"अलीकडील बातम्या",onlyCategory||(compact?"ताज्या बातम्या":""))+list.map(row).join("")+(compact?'':(f?'<div class="feature">'+head("विशेष बातमी")+'<a href="'+art(f)+'">'+img(f)+'<h3>'+title(f)+'</h3></a></div>':'')+'<div class="side-note"><strong>निवेदन</strong><p>पत्रकारिता क्षेत्रातील माहिती व सूचना आमच्यापर्यंत पोहोचवा.</p><a href="#page/contact">संपर्क साधा ›</a></div>')+'</aside>'};
function section(c,style="feature"){let list=(data[c]||[]);if(!list.length)return"";if(style==="dark")return '<section class="section dark">'+head(c,c)+'<div class="grid four">'+list.slice(0,4).map(card).join("")+'</div></section>';if(style==="grid")return '<section class="section">'+head(c,c)+'<div class="section-main"><div class="grid">'+list.slice(0,6).map(card).join("")+'</div><aside class="subside">'+list.slice(6,10).map(row).join("")+'</aside></div></section>';let a=list[0];return '<section class="section">'+head(c,c)+'<div class="section-main"><div><div class="featurelead"><div><a href="'+art(a)+'"><h3>'+title(a)+'</h3></a><p class="desc">'+summary(a)+'</p>'+date(a)+'</div><a class="media" href="'+art(a)+'">'+img(a)+'</a></div><div class="grid">'+list.slice(1,4).map(card).join("")+'</div></div><aside class="subside">'+list.slice(4,9).map(row).join("")+'</aside></div></section>'}
function home(){let top=(data["ताज्या बातम्या"]||[]),a=top[0],main=(data["मुख्य बातमी"]||[]),others=top.filter(x=>x.id!==a?.id);if(!a)return '<section class="section">'+head("ताज्या बातम्या","ताज्या बातम्या")+'<p class="empty">या विभागात सध्या बातम्या उपलब्ध नाहीत.</p></section>'+cats.filter(c=>c!=="ताज्या बातम्या").map(c=>section(c)).join("");return '<div class="topgrid"><div>'+head("ताज्या बातम्या","ताज्या बातम्या")+'<div class="newscolumns"><div><article class="hero"><a href="'+art(a)+'">'+img(a,false,"photo")+'<h1>'+title(a)+'</h1></a><p class="desc">'+summary(a)+'</p>'+date(a)+'</article><div class="hero-bottom">'+others.slice(0,2).map(card).join("")+'</div><div class="lead-more">'+others.slice(2,4).map(row).join("")+'</div></div><div class="newslist">'+head("मुख्य बातमी","मुख्य बातमी")+main.slice(0,6).map(row).join("")+'</div></div></div>'+side([a.id,...others.slice(0,4).map(x=>x.id),...main.slice(0,6).map(x=>x.id)],true)+'</div>'+section("विशेष बातम्या")+section("मुख्य बातमी","grid")+section("लेख")+section("ब्लॉग","grid")+section("फोटो","dark")+section("ताज्या बातम्या","grid")+section("Video","dark")}
function formatText(s){let t=plain(s).replace(/\r/g,"");const inline=x=>{let y=esc(x);y=y.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g,"<em>$1</em>");return y};let out=[],buf=[],list=[];const flush=()=>{if(buf.length){out.push("<p>"+buf.map(inline).join("<br>")+"</p>");buf=[]}if(list.length){out.push("<ul>"+list.map(x=>"<li>"+inline(x)+"</li>").join("")+"</ul>");list=[]}};for(let l of t.split("\n")){l=l.trim();if(!l){flush();continue}if(/^[-*]\s+/.test(l)){if(buf.length)flush();list.push(l.replace(/^[-*]\s+/,""));continue}if(list.length)flush();if(/^#{1,6}\s/.test(l)){flush();out.push("<h2>"+inline(l.replace(/^#{1,6}\s+/,""))+"</h2>")}else if(/^>\s?/.test(l)){buf.push(l.replace(/^>\s?/,""))}else if(/^!\[.*\]\(.*\)$/.test(l)){flush();let m=l.match(/^!\[(.*?)\]\((.*?)\)$/),u=url(m?.[2]);if(u)out.push('<img class="inlineimage" loading="lazy" src="'+esc(u)+'" alt="'+esc(m[1])+'">')}else buf.push(l)}flush();return out.join("")}
const share=a=>{let dest=new URL(art(a),document.baseURI).href;return '<div class="share"><strong>शेअर करा</strong><a class="whatsapp" href="https://wa.me/?text='+encodeURIComponent(plain(a.title)+" "+dest)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.4-.2-2.8.7.8-2.8-.2-.4A8 8 0 1 1 12 20zm4.5-5.9c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.6.2l-.8 1c-.2.2-.4.2-.6.1-1.4-.7-2.4-1.4-3.2-2.8-.2-.3 0-.4.1-.6l.6-.7c.1-.2.1-.4 0-.6l-.8-1.9c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.3s1 2.6 1.2 2.8c.1.2 2 3.1 5 4.2.7.3 1.3.5 1.8.5.7.1 1.5-.3 1.8-.9.2-.5.2-1 .1-1.1z"/></svg><span>WhatsApp</span></a><a class="fb" href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(dest)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7v-3.5h3.1V9.3c0-3.1 1.8-4.8 4.6-4.8 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12z"/></svg><span>Facebook</span></a><button id="copy"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7 .7l3-3a5 5 0 0 0-7-7l-1.8 1.8M14 11a5 5 0 0 0-7-.7l-3 3a5 5 0 0 0 7 7l1.8-1.8"/></svg><span>लिंक कॉपी</span></button></div>'};
function articleSubheading(a,b){
 const clean=s=>String(s??"").replace(/&nbsp;|&#160;/g," ").replace(/&amp;/g,"&").replace(/\*\*/g,"").replace(/\s+/g," ").trim();
 const editorial=clean(b?.cms?.subheading||b?.cms?.subtitle||a.subheading||a.subtitle);
 if(editorial)return editorial;
 const special={"174052566238044491":"जळगाव आवृत्तीतील श्रद्धांजलीच्या बातमीवरून माध्यमविश्वात चर्चा.","7988517016306230513":"मराठी पत्रकार परिषदेच्या औरंगाबाद अधिवेशनातील निवडक क्षण.","8988985477588470071":"बेळगाव तरुण भारत प्रकरणासंदर्भात राज्यपालांसोबत पत्रकारांची भेट."};
 if(special[a.id])return special[a.id];
 let s=clean(a.summary);
 if(!s)return "";
 const sentences=[...s.matchAll(/[.!?।](?=\s|$)/gu)];
 for(const m of sentences){const end=m.index+1;if(end<45||end>220)continue;const candidate=s.slice(0,end);if(/(?:डॉ|प्रा|श्री|कै|क्र|दि|ना|मा|सौ|कु|स्व|चि|अॅड|ॲड|इ|Dr|Mr|Mrs|Prof)\.$/iu.test(candidate))continue;return candidate;}
 if(s.length<=155&&/[.!?।]$/.test(s))return s;
 let cut=s.slice(0,155),last=cut.lastIndexOf(" ");
 if(last>60)cut=cut.slice(0,last);
 return cut.replace(/[.,;:!?।…\s]+$/u,"")+"…";
}
function article(a){let b=bodies[a.id]||{},cms=b.cms||{},images=(b.images||[]).map(url).filter(Boolean),key=s=>s.replace(/\/(?:s|w|h)\d+(?:-[^/]+)?\//g,"/").replace(/=[swh]\d+.*$/,""),first=url(a.img)||images[0]||"",extra=[...new Map(images.map(u=>[key(u),u])).values()].filter(u=>key(u)!==key(first));let gallery=extra.length?'<div class="gallery">'+extra.map(u=>'<img loading="lazy" src="'+esc(u)+'" alt="बातमीचे छायाचित्र">').join("")+'</div>':"",videos=(b.videos||[]).map(url).filter(u=>u&&/^(https:\/\/)(www\.)?(youtube\.com|youtube-nocookie\.com|player\.vimeo\.com)\//i.test(u)).map(u=>'<iframe class="video" src="'+esc(u)+'" title="बातमीचा व्हिडिओ" loading="lazy" allowfullscreen></iframe>').join("");return '<div class="articlelayout"><article class="article"><div class="breadcrumb"><a href="#home">मुख्यपान</a> › <a href="'+route(category(a))+'">'+esc(category(a))+'</a></div><h1>'+title(a)+'</h1>'+((sub)=>sub?'<p class="article-subheading">'+esc(sub)+'</p>':'')(articleSubheading(a,b))+'<div class="meta">बेरक्या उर्फ नारद &nbsp; | &nbsp; '+fmt(a.date)+'</div>'+(first?'<img class="mainphoto" src="'+esc(first)+'" alt="'+title(a)+'">'+(a.id==="1380844425625305538"&&first===puneBanner?'<div class="illustration-note">प्रातिनिधिक चित्र (AI निर्मित)</div>':''):'')+'<div class="articlebody">'+(b.text?formatText(b.text):'<p>'+summary(a)+'</p><p>या बातमीचा संपूर्ण मजकूर सध्या उपलब्ध नाही.</p>')+'</div>'+gallery+videos+share(a)+'<section class="section">'+head("संबंधित बातम्या")+'<div class="grid">'+(data[category(a)]||[]).filter(x=>x.id!==a.id).slice(0,3).map(card).join("")+'</div></section></article>'+side([a.id],false,category(a))+'</div>'}
// Category archive: ten stories per page.
function newsArchivePage(items,requested,link){
 const size=10,total=Math.max(1,Math.ceil(items.length/size));
 const parsed=Number(requested),page=Number.isSafeInteger(parsed)&&parsed>0?Math.min(parsed,total):1;
 const rows=items.slice((page-1)*size,page*size);
 if(!items.length)return {rows,nav:'',page};
 const button=(n,label,rel='')=>'<a href="'+esc(link(n))+'"'+(rel?' rel="'+rel+'"':'')+'>'+label+'</a>';
 const numbers=[...new Set([1,total,...Array.from({length:5},(_,i)=>page+i-2).filter(n=>n>=1&&n<=total)])].sort((a,b)=>a-b);
 let nav='<div class="news-archive-pagination" role="navigation" aria-label="बातम्यांची पृष्ठे">';
 if(page>1)nav+=button(page-1,'‹ मागील','prev');
 numbers.forEach((n,i)=>{if(i&&n>numbers[i-1]+1)nav+='<span aria-hidden="true">…</span>';nav+=n===page?'<span aria-current="page">'+n+'</span>':button(n,n);});
 if(page<total)nav+=button(page+1,'पुढील ›','next');
 nav+='<span class="news-archive-count">पृष्ठ '+page+' / '+total+' · एकूण '+items.length+' बातम्या</span></div>';
 if(!document.getElementById('news-archive-pagination-style')){const style=document.createElement('style');style.id='news-archive-pagination-style';style.textContent='.news-archive-pagination{display:flex!important;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin:24px 0;padding:12px 0;background:transparent!important;border:0!important;grid-column:1/-1}.news-archive-pagination a,.news-archive-pagination span[aria-current]{display:inline-flex;align-items:center;justify-content:center;min-width:40px;min-height:40px;padding:5px 12px;border:1px solid #b6b6b6;border-radius:5px;color:inherit;text-decoration:none;font-weight:700;box-sizing:border-box}.news-archive-pagination span[aria-current]{background:#b71922;color:#fff;border-color:#b71922}.news-archive-count{flex-basis:100%;text-align:center;font-size:13px;opacity:.8;margin-top:4px}.news-archive-pagination a:hover,.news-archive-pagination a:focus-visible{outline:2px solid #b71922;outline-offset:2px}';document.head.appendChild(style);}
 return {rows,nav,page};
}
function newsArchiveQueryLink(n){const u=new URL(location.href);if(n===1)u.searchParams.delete('newsPage');else u.searchParams.set('newsPage',String(n));return u.pathname+u.search+u.hash;}

function render(){let [type,...rest]=(location.hash.slice(1)||(document.documentElement.dataset.article?"article/"+document.documentElement.dataset.article:"home")).split("/"),v="",requestedPage=1;if(type==="category"&&rest.length===2&&/^\d+$/.test(rest[1]))requestedPage=Number(rest.pop());try{v=decodeURIComponent(rest.join("/"))}catch{}if(type==="category"){if(Object.hasOwn(categoryLabels,v))v=categoryLabels[v];const canonical=route(v)+(Number.isSafeInteger(requestedPage)&&requestedPage>1?"/"+requestedPage:"");if(Object.hasOwn(categorySlugs,v)&&location.hash!==canonical)history.replaceState(history.state,"",location.pathname+location.search+canonical)}const tickItems=type==="category"?(data[v]||[]).slice(0,10):latest;const tickMarkup='<div class="tickgroup">'+tickItems.map(a=>'<a href="'+art(a)+'">'+title(a)+'</a>').join("")+'</div>';el("ticktrack").innerHTML=tickMarkup+tickMarkup.replace('<div class="tickgroup">','<div class="tickgroup" aria-hidden="true">').replace(/<a /g,'<a tabindex="-1" ');document.querySelector(".ticker strong").textContent=type==="category"?v:"ताज्या घडामोडी";closePanels();document.querySelectorAll(".navlinks a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")===(type==="category"?route(v):(location.hash||"#home"))));let content="",name="बेरक्या उर्फ नारद | बातमी मीडियाची... नजर बेरक्याची!";if(type==="article"){let a=all.find(x=>x.id===v);content=a?article(a):'<p class="empty">बातमी सापडली नाही.</p>';if(a)name=plain(a.title)+" | बेरक्या उर्फ नारद"}else if(type==="category"||type==="search"){let list=type==="category"?(data[v]||[]):all.filter(a=>plain(a.title+" "+a.summary+" "+(bodies[a.id]?.text||"")).toLowerCase().includes(v.toLowerCase())),h=type==="search"?"शोध : "+v:v;name=h+" | बेरक्या उर्फ नारद";const paged=type==="category"?newsArchivePage(list,requestedPage,n=>route(v)+(n>1?"/"+n:"")):{rows:list,nav:""};content='<div class="archive"><div>'+head(h)+'<div class="grid">'+paged.rows.map(card).join("")+'</div>'+paged.nav+(!list.length?'<p class="empty">बातम्या उपलब्ध नाहीत.</p>':'')+'</div>'+side([],false,type==="category"?v:"")+'</div>'}else if(type==="page"){let p=pages[v];name=(p?.title||"माहिती")+" | बेरक्या उर्फ नारद";content=p?'<article class="policy"><div class="breadcrumb"><a href="#home">मुख्यपान</a> › '+esc(p.title)+'</div><h1>'+esc(p.title)+'</h1><div class="articlebody">'+formatText(p.text)+'</div></article>':'<p class="empty">पान उपलब्ध नाही.</p>'}else content=home();el("main").innerHTML=content;document.title=name;let copy=el("copy");if(copy)copy.onclick=async()=>{let dest=new URL("article/"+encodeURIComponent(v)+".html",document.baseURI).href;try{await navigator.clipboard.writeText(dest);copy.querySelector("span").textContent="लिंक कॉपी झाली"}catch{prompt("बातमीची लिंक",dest)}};window.scrollTo(0,0)}const puneBanner=new URL("pune-newspaper-banner.jpg",document.baseURI).href;window.addEventListener("hashchange",render);render();const bannerProbe=new Image();bannerProbe.onload=()=>{let a=all.find(x=>x.id==="1380844425625305538");if(a)a.img=puneBanner;for(const list of Object.values(data))for(const item of list)if(item.id==="1380844425625305538")item.img=puneBanner;render()};bannerProbe.src=puneBanner;

/* Keep shared header branding consistent on legacy article pages. */
(function(){const tagline="बातमी मीडियाची... नजर बेरक्याची!";const t=document.querySelector('.topbar .wrap span:last-child');if(t)t.textContent=tagline;const legacy=document.querySelector('.brand .tag');if(legacy)legacy.hidden=true;const logo=new URL('berkya-logo-hd.webp',document.baseURI).href;for(const i of document.querySelectorAll('.brand img,.footer .footgrid>div:first-child img')){if(i.src!==logo)i.src=logo;if(i.closest('.brand')){i.width=640;i.height=321;i.loading='eager';i.fetchPriority='high';}}})();

/* Optional newsroom appearance configuration. Existing design stays unchanged when no settings exist. */
let berkyaLayout=null;
function applyBerkyaLayout(){
 if(!berkyaLayout)return;
 const o=berkyaLayout,a=o.appearance||{},s=o.site||{};
 const safeURL=x=>{try{let u=new URL(x,document.baseURI);return u.protocol==='https:'?u.href:''}catch{return''}};
 if(Array.isArray(o.menu)&&o.menu.length){let items=o.menu.filter(c=>cats.includes(c));let n='<a href="#home">मुख्यपान</a>'+items.map(c=>'<a href="'+route(c)+'">'+esc(c)+'</a>').join('');el('navlinks').innerHTML=n;el('mobilelinks').innerHTML=n;renderFooterCategories(items);}
 if(typeof o.tagline==='string'){let t=document.querySelector('.topbar .wrap span:last-child');if(t)t.textContent=o.tagline}
 if(a.logoPath&&safeURL(a.logoPath)){for(let i of document.querySelectorAll('.brand img,.footer .footgrid>div:first-child img'))if(i.src!==safeURL(a.logoPath))i.src=safeURL(a.logoPath)}
 if(a.logoWidth){let i=document.querySelector('.brand img');if(i)i.style.setProperty('--berkya-logo-width',Math.max(210,Math.min(450,Number(a.logoWidth)))+'px')}
 if(a.fontScale)document.documentElement.style.fontSize=(Math.max(1,Math.min(1.12,Number(a.fontScale)))*100)+'%';
 const ticker=document.querySelector('.ticker');if(ticker)ticker.hidden=a.showBreaking===false;
 if(!location.hash.startsWith("#category/")&&Array.isArray(o.breaking)&&o.breaking.length){const tick='<div class="tickgroup">'+o.breaking.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>';el('ticktrack').innerHTML=tick+tick;}
 if(a.tickerSeconds)el('ticktrack').style.animationDuration=Math.max(3,Math.min(15,Number(a.tickerSeconds)))*Math.max(1,o.breaking?.length||latest.length)+'s';
 let fp=document.querySelector('.footer .footgrid>div:first-child p');if(fp&&typeof s.footerStatement==='string')fp.textContent=s.footerStatement;
 let cp=document.querySelector('.copyright');if(cp&&s.footerLabel)cp.textContent='© '+new Date().getFullYear()+' '+s.footerLabel;
 let isHome=!location.hash||location.hash==='#home';if(isHome&&!document.documentElement.dataset.article){if(s.title)document.title=s.title;if(s.description){let m=document.querySelector('meta[name="description"]');if(m)m.content=s.description}}
 let socials=document.querySelector('.topright');if(socials&&s.social){for(let x of socials.querySelectorAll('[data-cms-social]'))x.remove();for(let [k,v] of Object.entries(s.social)){let u=safeURL(v);if(!u)continue;let link=document.createElement('a');link.href=u;link.target='_blank';link.rel='noopener';link.dataset.cmsSocial=k;link.textContent=({facebook:'f',instagram:'IG',youtube:'▶',x:'X'})[k]||k;link.setAttribute('aria-label',k);if(k==='facebook'){let old=socials.querySelector('a[aria-label="Facebook"]');if(old){old.href=u;continue}}socials.append(link)}}
 if(a.showRelated===false&&document.querySelector('.articlelayout')){let x=document.querySelector('.articlelayout .section');if(x)x.hidden=true;let y=document.querySelector('.articlelayout>.sidebar');if(y)y.hidden=true}
 if(a.showCategorySections===false&&isHome)for(let x of document.querySelectorAll('#main>.section'))x.hidden=true;
 let st=document.getElementById('berkya-cms-theme');if(!st){st=document.createElement('style');st.id='berkya-cms-theme';document.head.append(st)}
 st.textContent=(a.themePreset==='night'?'body{background:#15171c;color:#f2f2f2}.mainarea,.card,.section,.sidebar,.article,.archive,.rowitem{background:#20232b!important;color:#f2f2f2!important}.mainarea a{color:inherit}':a.themePreset==='paper'?'.mainarea h1,.mainarea h2,.mainarea h3{color:#a71920}':'')+(a.density==='compact'?'.section{margin-top:12px!important}.rowitem{padding:5px!important}.card h3{line-height:1.25!important}':'');
}
fetch(new URL('berkya-layout.json',document.baseURI),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(o=>{if(o){berkyaLayout=o;applyBerkyaLayout();window.addEventListener('hashchange',applyBerkyaLayout)}}).catch(()=>{});


// PUBLIC_TEXT_COPY_PROTECTION_V1 — UI deterrent only; never alters indexed content or share URLs.
(function () {
  'use strict';
  if (/(?:^|\/)(?:admin(?:[-_][^/]*)?|editor|dashboard|login|cms)(?:\/|\.html?$|$)/i.test(location.pathname)) return;
  if (document.getElementById('public-text-copy-protection')) return;
  const style = document.createElement('style');
  style.id = 'public-text-copy-protection';
  style.textContent = 'body, body * {-webkit-user-select:none!important;user-select:none!important;} body input,body textarea,body select,body [contenteditable]:not([contenteditable="false"]),body [contenteditable]:not([contenteditable="false"]) *,body [role="textbox"],body [role="textbox"] *{-webkit-user-select:text!important;user-select:text!important;}';
  document.head.appendChild(style);
  const element = node => node && (node.nodeType === 1 ? node : node.parentElement);
  const editable = node => {
    const e = element(node);
    return !!(e && (e.isContentEditable || e.closest('input,textarea,select,[role="textbox"]')));
  };
  const preventText = event => {
    if (editable(event.target)) return;
    event.preventDefault();
  };
  document.addEventListener('selectstart', preventText, true);
  document.addEventListener('copy', preventText, true);
  document.addEventListener('cut', preventText, true);
  document.addEventListener('contextmenu', event => {
    const e = element(event.target);
    if (editable(e) || (e && e.closest('a,button,video,audio,iframe'))) return;
    event.preventDefault();
  }, true);
})();

// BERKYA_PAGE_VIEWS_V1 — anonymous, once per article per browser, no public display.
(function(){
 if(!["https://berkya.com","https://www.berkya.com"].includes(location.origin))return;
 if(/(?:^|\/)admin(?:\/|$)/i.test(location.pathname))return;
 const memory=new Map(), pending=new Set();
 function track(){
  if(document.visibilityState!=="visible")return;
  const route=location.hash.slice(1)||(document.documentElement.dataset.article?"article/"+document.documentElement.dataset.article:"home");
  if(!route.startsWith("article/"))return;
  let slug;try{slug=decodeURIComponent(route.slice(8))}catch{return}
  if(!/^[a-z0-9][a-z0-9_-]{2,95}$/.test(slug)||!all.some(a=>String(a.id)===slug)||pending.has(slug))return;
  const key="berkya-pv-v1:"+slug;
  let record=memory.get(slug);
  try{record=JSON.parse(localStorage.getItem(key)||"null")||record}catch{}
  if(record?.sent)return;
  if(!record?.id){record={id:crypto.randomUUID(),sent:false};}
  memory.set(slug,record);
  try{localStorage.setItem(key,JSON.stringify(record))}catch{}
  pending.add(slug);
  fetch("https://bnarad.catonpe.workers.dev/page-view",{method:"POST",body:JSON.stringify({slug,reader:record.id}),headers:{"Content-Type":"text/plain"},keepalive:true,credentials:"omit",referrerPolicy:"no-referrer"}).then(r=>{
   if(!r.ok)return;record.sent=true;
   try{localStorage.setItem(key,JSON.stringify(record))}catch{}
  }).catch(()=>{}).finally(()=>pending.delete(slug));
 }
 window.addEventListener("hashchange",track);
 window.addEventListener("pageshow",track);
 document.addEventListener("visibilitychange",track);
 track();
})();
