/* IHN — config */
const CFG={email:"info@example.com",lang:"en"}; // change the email; default language: en | fa | ar

/* Translations (add a language by adding a key here) */
const T={
en:{
nav:["About","Portfolio","Ecosystem","Capabilities","Structure","Partner"],
hero:["Building Productive Systems.","We develop industrial ventures, energy systems and productive infrastructure by connecting resources, technology, capital and opportunity."],
cta:["Explore the portfolio","Partner with us"],
steps:["Opportunity","Development","Production","Market","Ecosystem"],
about:["Who we are","Different industries,","one productive purpose.","IHN is an industrial development and investment group. We identify opportunities, develop projects, allocate capital and build independent businesses that turn resources, knowledge and technology into lasting economic value."],
port:["Portfolio","Five business areas,","independent by design."],
biz:[["Minerals & Mining","Titanium extraction and processing from ilmenite ore, turning natural resources into industrial raw materials."],["Durable Products","Badavam, a platform connecting product development, supply chains and consumer markets."],["Energy & Power","Solar panels, generators and energy systems that support industry and infrastructure."],["LNG & Gas","Gas processing and liquefaction, with the storage and infrastructure to deliver it."],["Bio-City","Productive cities where industry, energy, logistics and daily life support one another."]],
more:"View details",status:"Status: to be confirmed",site:"Website: coming soon",close:"Close",
eco:["Ecosystem","Connected,","not entangled.","Select a business to explore it. Dashed lines are potential relationships, not completed integrations."],
views:["Portfolio","Value chain","Infrastructure"],rel:"Potential links",
cap:["Capabilities","What the group","brings."],
caps:[["Project Development","Opportunities into viable projects."],["Capital Allocation","Funding directed to productive work."],["Engineering & Technology","Shared technical expertise."],["Procurement & Supply","Equipment, materials and suppliers."],["Strategic Partnerships","Investors, customers and partners."],["Governance","Clear decisions and accountability."]],
struct:["Structure","From group","to ground."],
levels:[["Group headquarters","Strategy · Investment · Project development · Technology · Partnerships · Legal & risk"],["Business platforms","Minerals & Mining · Durable Products · Energy & Power · LNG & Gas · Bio-City"],["Project companies (SPVs)","Separate ownership, agreements and operations per project"],["Operations & assets","Mines · Plants · Factories · Power · LNG · Networks · Urban infrastructure"]],
ct:["Partner with us","Let's build","something productive.","Name","Email","Message","Send message"],
topics:["General inquiry","Investment","Partnership","Supplier"],
foot:"Content is placeholder until verified by the group."},
fa:{
nav:["درباره","سبد کسب‌وکارها","اکوسیستم","توانمندی‌ها","ساختار","همکاری"],
hero:["ساختنِ نظام‌های مولد.","ما با پیوند دادن منابع، فناوری، سرمایه و فرصت‌ها، پروژه‌های صنعتی، سامانه‌های انرژی و زیرساخت‌های مولد توسعه می‌دهیم."],
cta:["مشاهده سبد کسب‌وکارها","همکاری با ما"],
steps:["فرصت","توسعه","تولید","بازار","اکوسیستم"],
about:["ما کیستیم","صنایع متفاوت،","یک هدف مولد.","IHN یک گروه توسعه و سرمایه‌گذاری صنعتی است. ما فرصت‌ها را شناسایی می‌کنیم، پروژه‌ها را توسعه می‌دهیم، سرمایه را تخصیص می‌دهیم و کسب‌وکارهای مستقلی می‌سازیم که منابع، دانش و فناوری را به ارزش اقتصادی پایدار تبدیل می‌کنند."],
port:["سبد کسب‌وکارها","پنج حوزه کسب‌وکار،","مستقل در طراحی."],
biz:[["معدن و مواد معدنی","استخراج و فرآوری تیتانیوم از سنگ ایلمنیت؛ تبدیل منابع طبیعی به مواد اولیه صنعتی."],["کالاهای بادوام","بادوام؛ پلتفرمی که توسعه محصول، زنجیره تأمین و بازار مصرف را به هم وصل می‌کند."],["انرژی و برق","پنل خورشیدی، موتورژنراتور و سامانه‌های انرژی برای پشتیبانی از صنعت و زیرساخت."],["ال‌ان‌جی و گاز","فرآوری و مایع‌سازی گاز، همراه با ذخیره‌سازی و زیرساخت لازم برای عرضه آن."],["بیو-سیتی","شهرهای مولد که در آن صنعت، انرژی، لجستیک و زندگی روزمره پشتیبان یکدیگرند."]],
more:"مشاهده جزئیات",status:"وضعیت: در انتظار تأیید",site:"وب‌سایت: به‌زودی",close:"بستن",
eco:["اکوسیستم","به‌هم‌پیوسته،","نه درهم‌تنیده.","یک کسب‌وکار را انتخاب کنید. خطوط خط‌چین، ارتباطات بالقوه‌اند، نه یکپارچگی‌های محقق‌شده."],
views:["سبد","زنجیره ارزش","زیرساخت"],rel:"ارتباطات بالقوه",
cap:["توانمندی‌ها","آنچه گروه","به همراه دارد."],
caps:[["توسعه پروژه","تبدیل فرصت‌ها به پروژه‌های عملی."],["تخصیص سرمایه","هدایت منابع مالی به کار مولد."],["مهندسی و فناوری","تخصص فنی مشترک."],["تأمین و تدارکات","تجهیزات، مواد و تأمین‌کنندگان."],["شراکت‌های راهبردی","سرمایه‌گذاران، مشتریان و شرکا."],["حاکمیت شرکتی","تصمیم‌گیری روشن و پاسخگویی."]],
struct:["ساختار","از گروه","تا میدان عمل."],
levels:[["دفتر مرکزی گروه","راهبرد · سرمایه‌گذاری · توسعه پروژه · فناوری · مشارکت‌ها · حقوقی و ریسک"],["پلتفرم‌های کسب‌وکار","معدن · کالاهای بادوام · انرژی و برق · ال‌ان‌جی و گاز · بیو-سیتی"],["شرکت‌های پروژه (SPV)","مالکیت، قراردادها و عملیات مستقل برای هر پروژه"],["عملیات و دارایی‌ها","معادن · کارخانه‌ها · نیروگاه‌ها · ال‌ان‌جی · شبکه‌ها · زیرساخت شهری"]],
ct:["همکاری با ما","بیایید چیزی","مولد بسازیم.","نام","ایمیل","پیام","ارسال پیام"],
topics:["پرسش عمومی","سرمایه‌گذاری","مشارکت","تأمین‌کننده"],
foot:"تا زمان تأیید گروه، محتوا نمونه (placeholder) است."},
ar:{
nav:["من نحن","المحفظة","المنظومة","القدرات","الهيكل","شراكة"],
hero:["بناء منظومات إنتاجية.","نطوّر المشاريع الصناعية وأنظمة الطاقة والبنية التحتية الإنتاجية عبر الربط بين الموارد والتكنولوجيا ورأس المال والفرص."],
cta:["استكشف المحفظة","شاركنا"],
steps:["الفرصة","التطوير","الإنتاج","السوق","المنظومة"],
about:["من نحن","صناعات مختلفة،","غاية إنتاجية واحدة.","IHN مجموعة للتطوير والاستثمار الصناعي. نحدد الفرص ونطوّر المشاريع ونوزّع رأس المال ونبني شركات مستقلة تحوّل الموارد والمعرفة والتكنولوجيا إلى قيمة اقتصادية دائمة."],
port:["المحفظة","خمسة مجالات أعمال،","مستقلة بتصميمها."],
biz:[["المعادن والتعدين","استخراج التيتانيوم ومعالجته من خام الإلمنيت، وتحويل الموارد الطبيعية إلى مواد خام صناعية."],["المنتجات المعمّرة","بادوام، منصة تربط تطوير المنتجات وسلاسل الإمداد وأسواق المستهلكين."],["الطاقة والكهرباء","ألواح شمسية ومولدات وأنظمة طاقة تدعم الصناعة والبنية التحتية."],["الغاز الطبيعي المسال","معالجة الغاز وإسالته، مع التخزين والبنية التحتية اللازمة لتوريده."],["المدينة الحيوية","مدن إنتاجية تتكامل فيها الصناعة والطاقة واللوجستيات والحياة اليومية."]],
more:"عرض التفاصيل",status:"الحالة: قيد التأكيد",site:"الموقع: قريبًا",close:"إغلاق",
eco:["المنظومة","مترابطة،","دون تشابك.","اختر نشاطًا لاستكشافه. الخطوط المتقطعة علاقات محتملة وليست تكاملات منجزة."],
views:["المحفظة","سلسلة القيمة","البنية التحتية"],rel:"روابط محتملة",
cap:["القدرات","ما تقدمه","المجموعة."],
caps:[["تطوير المشاريع","تحويل الفرص إلى مشاريع قابلة للتنفيذ."],["توزيع رأس المال","توجيه التمويل إلى العمل الإنتاجي."],["الهندسة والتكنولوجيا","خبرة فنية مشتركة."],["المشتريات والإمداد","المعدات والمواد والموردون."],["الشراكات الاستراتيجية","مستثمرون وعملاء وشركاء."],["الحوكمة","قرارات واضحة ومساءلة."]],
struct:["الهيكل","من المجموعة","إلى الميدان."],
levels:[["مقر المجموعة","الاستراتيجية · الاستثمار · تطوير المشاريع · التكنولوجيا · الشراكات · القانون والمخاطر"],["منصات الأعمال","المعادن · المنتجات المعمّرة · الطاقة · الغاز المسال · المدينة الحيوية"],["شركات المشاريع (SPV)","ملكية واتفاقيات وعمليات مستقلة لكل مشروع"],["العمليات والأصول","مناجم · مصانع · محطات طاقة · الغاز المسال · الشبكات · البنية الحضرية"]],
ct:["شاركنا","لنبنِ معًا","شيئًا إنتاجيًا.","الاسم","البريد الإلكتروني","الرسالة","إرسال"],
topics:["استفسار عام","استثمار","شراكة","مورّد"],
foot:"المحتوى نموذجي إلى حين اعتماده من المجموعة."}
};

const IDS=["about","portfolio","ecosystem","capabilities","structure","contact"];
const IC=["mining","durable","energy","lng","city"];
const P=[[120,100],[120,300],[400,50],[400,350],[680,200],[400,200]]; // 5 = group hub
const EV=[[[5,0],[5,1],[5,2],[5,3],[5,4]],[[0,1],[2,0],[2,1]],[[3,2],[2,4],[3,4],[2,0]]]; // portfolio, value chain, infrastructure
const $=s=>document.querySelector(s);
let lang=new URLSearchParams(location.search).get("lang")||localStorage.ihnLang||CFG.lang,sel=-1,view=0,k=0;
if(!T[lang])lang="en";

/* Isometric line illustrations */
const S=22,pr=(x,y,z)=>[(x-y)*.866*S,(x+y)*.5*S-z*S];
const pts=a=>a.map(p=>p.map(n=>n.toFixed(1)).join(",")).join(" ");
const poly=(a,c)=>`<polygon class="${c}" pathLength="1" style="--i:${k++}" points="${pts(a.map(p=>pr(...p)))}"/>`;
const box=(x,y,z,w,d,h,c="")=>`<g class="${c}">`+poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],"t")+poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],"l")+poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],"r")+"</g>";
const tank=`<path pathLength="1" d="M-40 0v46a40 16 0 0 0 80 0V0"/><ellipse pathLength="1" rx="40" ry="16"/><path class="g" d="M-40 23a40 16 0 0 0 80 0"/>`;
const ILL={
hero:()=>box(-.6,-.6,-.25,7.4,3.8,.25)+[0,1,2,3].map(i=>box(i*1.5,0,0,1.2,2.6,1+i*1.2)).join("")+box(4.5,0,5.4,1.2,2.6,1.2,"gh bob"),
mining:()=>box(0,0,0,4,4,1)+box(.5,.5,1,3,3,1)+box(1,1,2,2,2,1,"bob"),
durable:()=>[[0,0],[2.4,0],[0,2.4],[2.4,2.4]].map(([x,y])=>box(x,y,0,2,2,1.2)).join("")+box(1.2,1.2,2.2,2,2,1.2,"gh bob"),
energy:()=>{const[a,b]=pr(-1.5,-1,3.6);let s=box(1.7,1,0,.3,.3,1.4);for(let j=0;j<3;j++)for(let i=0;i<4;i++)s+=poly([[i,j,2-j/3],[i+1,j,2-j/3],[i+1,j+1,2-(j+1)/3],[i,j+1,2-(j+1)/3]],"t");return s+`<circle class="sun" cx="${a}" cy="${b}" r="10"/>`},
lng:()=>tank+`<g transform="translate(115 30) scale(.7)">${tank}</g><path class="g flow" d="M40 34H85M0 -16V-40H115V16"/>`,
city:()=>box(-.5,-.5,-.3,4.6,4.6,.3)+box(0,0,0,1.6,1.6,3)+box(2,0,0,1.6,1.6,2)+box(0,2,0,1.6,1.6,1.4)+box(2,2,0,1.6,1.6,2.6,"bob")
};
const ill=(n,c="")=>{k=0;return `<div class="ill ${c}"><svg aria-hidden="true">${ILL[n]()}</svg></div>`};
const fit=r=>r.querySelectorAll(".ill svg").forEach(s=>{const b=s.getBBox();s.setAttribute("viewBox",[b.x-12,b.y-12,b.width+24,b.height+24].join(" "))});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
const watch=r=>r.querySelectorAll(".rv,.ill").forEach(n=>io.observe(n));

const H=x=>`<p class="k"><b></b>${x[0]}</p><h2>${x[1]} <span>${x[2]}</span></h2>`;
const arrow=`<i class="ar">↗</i>`;

function render(){
 const t=T[lang],D=document.documentElement;
 D.lang=lang;D.dir=lang=="en"?"ltr":"rtl";
 $("#app").innerHTML=`
<header class="nav"><div class="w"><a class="logo" href="#top">IHN<small>Iran Happy Nation</small></a>
<nav class="links">${IDS.map((id,i)=>`<a href="#${id}">${t.nav[i]}</a>`).join("")}</nav>
<div class="tools">${["en","fa","ar"].map(l=>`<button data-l="${l}" class="${l==lang?"on":""}">${l.toUpperCase()}</button>`).join("")}<button id="th" aria-label="Theme">◐</button></div></div></header>
<main class="w">
<section class="hero" id="top"><div><h1>${t.hero[0]}</h1><p class="lead">${t.hero[1]}</p>
<div class="row"><a class="btn pri" href="#portfolio">${t.cta[0]}</a><a class="btn" href="#contact">${t.cta[1]}</a></div></div>${ill("hero")}</section>
<div class="steps rv">${t.steps.map((s,i)=>`<span style="--j:${i}">${s}</span>`).join("")}</div>
<section class="sec rv" id="about"><div class="two"><div>${H(t.about)}</div><p class="lead">${t.about[3]}</p></div></section>
<section class="sec" id="portfolio">${H(t.port)}<div class="grid">${t.biz.map((b,i)=>`<article class="card rv">${ill(IC[i])}<h3>${b[0]}</h3><p>${b[1]}</p><button class="lnk" data-b="${i}">${t.more} ${arrow}</button></article>`).join("")}</div></section>
<section class="sec rv" id="ecosystem">${H(t.eco)}
<div class="tabs">${t.views.map((v,i)=>`<button data-v="${i}" class="${i==view?"on":""}">${v}</button>`).join("")}</div>
<div class="map"><svg id="map" viewBox="0 0 800 400" role="group" aria-label="${t.eco[0]}"></svg><aside class="info" id="info"></aside></div></section>
<section class="sec" id="capabilities">${H(t.cap)}<div class="grid g3">${t.caps.map(c=>`<article class="card cap rv"><i></i><h3>${c[0]}</h3><p>${c[1]}</p></article>`).join("")}</div></section>
<section class="sec rv" id="structure">${H(t.struct)}<div class="acc">${t.levels.map((l,i)=>`<details ${i?"":"open"}><summary>${l[0]}</summary><div>${l[1].split(" · ").map(x=>`<span>${x}</span>`).join("")}</div></details>`).join("")}</div></section>
<section class="sec rv" id="contact"><div class="two"><div>${H(t.ct)}</div>
<form><select name="topic" aria-label="Topic">${t.topics.map(x=>`<option>${x}</option>`).join("")}</select>
<input name="name" placeholder="${t.ct[3]}" aria-label="${t.ct[3]}" required><input name="email" type="email" placeholder="${t.ct[4]}" aria-label="${t.ct[4]}" required>
<textarea name="msg" rows="4" placeholder="${t.ct[5]}" aria-label="${t.ct[5]}" required></textarea><button class="btn pri">${t.ct[6]}</button></form></div></section>
</main><footer class="w foot"><span>© IHN — Iran Happy Nation</span><span>${t.foot}</span></footer>`;
 fit($("#app"));watch($("#app"));drawMap();
}

/* Ecosystem map */
function drawMap(){
 const t=T[lang],E=EV[view],on=new Set(E.flat());
 const nm=i=>i>4?"IHN":t.biz[i][0],ds=i=>i>4?t.about[3]:t.biz[i][1];
 $("#map").innerHTML=E.map(([a,b])=>`<line class="e ${view?"p":""} ${sel==a||sel==b?"hot":""}" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`).join("")+
 P.map((p,i)=>`<g class="n ${sel==i?"s":""} ${on.has(i)?"":"dim"}" data-n="${i}" transform="translate(${p})" tabindex="0" role="button" aria-label="${nm(i)}">${i>4?`<circle r="32"/>`:`<rect x="-75" y="-22" width="150" height="44" rx="4"/>`}<text y="5">${nm(i)}</text></g>`).join("");
 const rel=sel<0?[]:E.filter(e=>e.includes(sel)).map(e=>e[0]==sel?e[1]:e[0]);
 $("#info").innerHTML=sel<0?`<p>${t.eco[3]}</p>`:`<h3>${nm(sel)}</h3><p>${ds(sel)}</p><p class="k">${t.rel}</p><div>${rel.length?rel.map(i=>`<button class="chip" data-n="${i}">${nm(i)}</button>`).join(""):"—"}</div>`;
}

/* Business detail dialog */
function openB(i){
 const t=T[lang],d=$("#dlg");
 d.innerHTML=`<div class="x"><span class="k">${t.biz[i][0]}</span><button data-c aria-label="${t.close}">✕</button></div>${ill(IC[i],"big in")}<h3>${t.biz[i][0]}</h3><p>${t.biz[i][1]}</p><p class="k">${t.status}</p><p class="k">${t.site}</p>`;
 d.showModal();fit(d);
}

/* Events */
document.addEventListener("click",e=>{
 const c=e.target.closest("[data-l],[data-b],[data-v],[data-n],[data-c],#th");if(!c)return;const d=c.dataset;
 if(d.l){lang=d.l;localStorage.ihnLang=lang;history.replaceState(null,"","?lang="+lang+location.hash);sel=-1;render()}
 else if(c.id=="th"){const m=document.documentElement.dataset.theme=="dark"?"light":"dark";document.documentElement.dataset.theme=m;localStorage.ihnTheme=m}
 else if(d.b!=null)openB(+d.b);
 else if(d.v!=null){view=+d.v;document.querySelectorAll("[data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v==view));drawMap()}
 else if(d.n!=null){sel=+d.n;drawMap()}
 else if(d.c!=null)$("#dlg").close();
});
document.addEventListener("keydown",e=>{if(e.key=="Enter"&&e.target.matches("[data-n]"))e.target.dispatchEvent(new Event("click",{bubbles:true}))});
document.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
 location.href=`mailto:${CFG.email}?subject=${encodeURIComponent("[IHN] "+f.get("topic"))}&body=${encodeURIComponent(f.get("msg")+"\n\n"+f.get("name")+" <"+f.get("email")+">")}`});
$("#dlg").addEventListener("click",e=>{if(e.target.id=="dlg")e.target.close()});
render();
