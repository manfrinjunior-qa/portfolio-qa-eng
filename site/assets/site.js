/* Tema: "dark", "light" ou "system" */
(function(){
  var root=document.documentElement,still=matchMedia("(prefers-reduced-motion: reduce)"),
      sys=matchMedia("(prefers-color-scheme: light)"),buttons=document.querySelectorAll("[data-set]"),
      bar=document.querySelector("meta[name=theme-color]"),toggle=document.querySelector(".theme-btn");
  function paint(){
    var m=root.dataset.mode;
    root.dataset.theme=m==="system"?(sys.matches?"light":"dark"):m;
    bar.content=getComputedStyle(root).getPropertyValue("--background").trim();
    buttons.forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.set===m))});
    toggle.setAttribute("aria-pressed",String(root.dataset.theme==="dark"));
  }
  function change(){document.startViewTransition&&!still.matches?document.startViewTransition(paint):paint()}
  buttons.forEach(function(b){b.addEventListener("click",function(){
    root.dataset.mode=b.dataset.set;
    try{localStorage.setItem("theme",b.dataset.set)}catch(e){}
    change();
  })});
  sys.addEventListener("change",function(){if(root.dataset.mode==="system")change()});
  paint();
  /* Celular: o botão de ícone alterna entre escuro e claro */
  toggle.addEventListener("click",function(){
    var m=root.dataset.theme==="dark"?"light":"dark";
    root.dataset.mode=m;
    try{localStorage.setItem("theme",m)}catch(e){}
    change();
  });
})();

/* Projetos: monta os cards e o artigo a partir de assets/projetos.js.
   Roda antes do bloco de idioma, que lê os data-en criados aqui. */
(function(){
  var list=window.PROJETOS||[];
  function pair(v){return Array.isArray(v)?v:[v,v]}
  function attr(v){return String(v).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}
  function en(v){v=pair(v);return v[0]===v[1]?"":' data-en="'+attr(v[1])+'"'}
  function el(tag,v,cls){return "<"+tag+(cls?' class="'+cls+'"':"")+en(v)+">"+pair(v)[0]+"</"+tag+">"}
  function icon(id){return '<svg aria-hidden="true" width="18" height="18"><use href="#'+id+'"/></svg>'}
  /* Ilustração de conversa avaliada, nas cores do tema */
  var ART='<svg class="art" aria-hidden="true" viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice"><rect width="640" height="320" fill="var(--surface-2)" stroke="none"/><g transform="translate(0 26)"><g stroke="none">'+
    '<g fill="var(--border)"><rect x="150" y="62" width="210" height="50" rx="14"/><rect x="150" y="208" width="170" height="50" rx="14"/></g>'+
    '<rect x="250" y="135" width="240" height="50" rx="14" fill="var(--primary)" opacity=".22"/>'+
    '<g fill="var(--text-2)"><rect x="170" y="78" width="150" height="6" rx="3"/><rect x="170" y="91" width="104" height="6" rx="3"/><rect x="170" y="224" width="118" height="6" rx="3"/><rect x="170" y="237" width="78" height="6" rx="3"/></g>'+
    '<g fill="var(--primary)"><rect x="270" y="151" width="180" height="6" rx="3"/><rect x="270" y="164" width="126" height="6" rx="3"/></g></g>'+
    '<g stroke-width="3"><circle cx="388" cy="87" r="13"/><path d="M382 87.500l4 4 8-9"/><circle cx="518" cy="160" r="13"/><path d="M512 160.500l4 4 8-9"/><circle cx="348" cy="233" r="13"/><path d="M342 233.500l4 4 8-9"/></g></g></svg>';
  function cover(p){return p.capa==="ia"?ART:'<img src="assets/projetos/'+p.capa+'" alt="" width="1200" height="600" loading="lazy">'}
  function site(p,cls){
    if(!p.site)return "";
    var name=pair(p.nome),label=pair(p.site[1]||(cls==="more"?"Site":["Acessar o site","Visit the site"]));
    return '<a class="'+cls+'" href="'+p.site[0]+'" target="_blank" rel="noopener" aria-label="'+attr(label[0]+": "+name[0])+'" data-en-label="'+attr(label[1]+": "+name[1])+'">'+el("span",label)+icon("out")+"</a>";
  }
  function card(p){
    return '<li class="card"><div class="shot">'+cover(p)+el("span",p.situacao,"tag")+'</div><div class="card-body">'+el("p",p.tipo,"kind")+
      '<h3><a href="projetos.html?p='+p.slug+'"'+en(p.nome)+">"+pair(p.nome)[0]+"</a></h3>"+el("p",p.resumo)+
      '<div class="card-foot"><span class="see" aria-hidden="true">'+el("span",["Ver detalhes","See details"])+icon("go")+"</span>"+site(p,"more")+"</div></div></li>";
  }
  function section(s){
    var h="<section>"+el("h2",s.titulo);
    (s.texto||[]).forEach(function(t){h+=el("p",t)});
    if(s.lista)h+="<ul>"+s.lista.map(function(t){return el("li",t)}).join("")+"</ul>";
    if(s.imagem){var a=pair(s.imagem.alt);h+='<figure><img src="assets/projetos/'+s.imagem.arquivo+'" alt="'+attr(a[0])+'" data-en-alt="'+attr(a[1])+'" loading="lazy">'+el("figcaption",s.imagem.legenda)+"</figure>"}
    return h+"</section>";
  }
  function fact(label,html){return "<div>"+el("dt",label)+"<dd"+html+"</dd></div>"}
  function article(p){
    var rest=list.filter(function(x){return x!==p}).slice(0,3);
    return '<article class="article"><a class="back" href="projetos.html">'+icon("go")+el("span",["Todos os projetos","All projects"])+"</a>"+
      el("p",["Projeto pessoal · "+pair(p.tipo)[0],"Personal project · "+pair(p.tipo)[1]],"kind")+el("h1",p.nome)+el("p",p.resumo,"lead")+
      (p.site?'<div class="btns">'+site(p,"btn main")+"</div>":"")+
      '<div class="cover">'+cover(p)+'</div><div class="read"><dl class="facts">'+
      fact(["Autoria","Author"],en(["Desenvolvido e testado por mim","Built and tested by me"])+">Desenvolvido e testado por mim")+
      fact(["Situação","Status"],en(p.situacao)+">"+pair(p.situacao)[0])+
      fact(["Objetivo dos testes","Test goal"],en(p.objetivo)+">"+pair(p.objetivo)[0])+
      fact(["Tipo de teste","Test type"],en(p.teste)+">"+pair(p.teste)[0])+
      fact("Stack",'><ul class="chips">'+p.stack.map(function(t){return el("li",t)}).join("")+"</ul>")+
      '</dl><div class="body">'+p.secoes.map(section).join("")+"</div></div></article>"+
      '<div class="others">'+el("h2",["Outros projetos","Other projects"])+'<ul class="cards">'+rest.map(card).join("")+"</ul></div>";
  }
  document.querySelectorAll("[data-projetos]").forEach(function(ul){
    ul.innerHTML=list.slice(0,+ul.dataset.projetos||list.length).map(card).join("");
  });
  var page=document.getElementById("pagina-projetos");
  if(!page)return;
  var slug=new URLSearchParams(location.search).get("p"),p=list.filter(function(x){return x.slug===slug})[0];
  if(!p)return;
  page.innerHTML=article(p);
  var name=pair(p.nome),sum=pair(p.resumo),title=document.querySelector("title"),desc=document.querySelector("meta[name=description]");
  title.innerHTML=name[0]+" · Roberto Manfrin Jr";title.setAttribute("data-en",name[1]+" · Roberto Manfrin Jr");
  desc.content=sum[0];desc.setAttribute("data-en",sum[1]);
})();

/* Idioma: o português fica no HTML e o inglês no atributo data-en de cada elemento. */
(function(){
  var root=document.documentElement,buttons=document.querySelectorAll("[data-lang]"),items=[];
  document.querySelectorAll("[data-en]").forEach(function(el){
    var prop=el.tagName==="META"?"content":"innerHTML";
    items.push({el:el,prop:prop,pt:el[prop],en:el.getAttribute("data-en")});
  });
  document.querySelectorAll("[data-en-href]").forEach(function(el){
    items.push({el:el,prop:"href",pt:el.getAttribute("href"),en:el.getAttribute("data-en-href")});
  });
  document.querySelectorAll("[data-en-label]").forEach(function(el){
    items.push({el:el,prop:"ariaLabel",pt:el.getAttribute("aria-label"),en:el.getAttribute("data-en-label")});
  });
  document.querySelectorAll("[data-en-alt]").forEach(function(el){
    items.push({el:el,prop:"alt",pt:el.alt,en:el.getAttribute("data-en-alt")});
  });
  function setLang(lang){
    var en=lang==="en";
    root.lang=en?"en":"pt-BR";
    items.forEach(function(i){
      var v=en?i.en:i.pt;
      if(i.prop==="ariaLabel")i.el.setAttribute("aria-label",v);else i.el[i.prop]=v;
    });
    buttons.forEach(function(b){b.setAttribute("aria-pressed",String((b.dataset.lang==="en")===en))});
  }
  buttons.forEach(function(b){b.addEventListener("click",function(){
    setLang(b.dataset.lang);
    try{localStorage.setItem("lang",b.dataset.lang)}catch(e){}
  })});
  var saved;try{saved=localStorage.getItem("lang")}catch(e){}
  if(saved==="en")setLang("en");
})();

/* Experiência: mostra as 3 primeiras e expande no botão. Sem JavaScript, todas ficam visíveis. */
(function(){
  var MAX=3,btn=document.querySelector(".jobs-btn");if(!btn)return;
  var extra=[].slice.call(document.querySelectorAll(".jobs>li"),MAX),labels=btn.querySelectorAll("span");
  if(!extra.length)return;
  function show(open){
    extra.forEach(function(li){li.hidden=!open});
    labels[0].hidden=open;labels[1].hidden=!open;
    btn.setAttribute("aria-expanded",String(open));
  }
  btn.hidden=false;show(false);
  btn.addEventListener("click",function(){
    var open=btn.getAttribute("aria-expanded")!=="true";
    show(open);
    if(open){var h=extra[0].querySelector("h3");h.tabIndex=-1;h.focus({preventScroll:true})}
    else btn.scrollIntoView({block:"center",behavior:"instant"});
  });
})();

/* Copiar o e-mail */
document.querySelectorAll("[data-copy]").forEach(function(btn){
  var labels=btn.querySelectorAll(".lab"),icon=btn.querySelector(":scope > svg use"),status=btn.parentNode.querySelector("[role=status]"),timer;
  function show(done){
    labels[0].hidden=done;labels[1].hidden=!done;
    icon.setAttribute("href",done?"#check":"#copy");
    status.textContent=done?labels[1].textContent:"";
  }
  function done(){show(true);clearTimeout(timer);timer=setTimeout(function(){show(false)},2500)}
  /* Sem permissão para copiar: deixa o e-mail selecionado para o visitante copiar. */
  function select(){getSelection().selectAllChildren(btn.querySelector("b"));try{if(document.execCommand("copy"))done()}catch(e){}}
  btn.addEventListener("click",function(){
    navigator.clipboard?navigator.clipboard.writeText(btn.dataset.copy).then(done,select):select();
  });
});

/* Menu no celular e indicador da seção atual */
(function(){
  var btn=document.querySelector(".menu-btn"),menu=document.getElementById("menu"),links=menu.querySelectorAll("nav a");
  function open(v){menu.classList.toggle("open",v);btn.setAttribute("aria-expanded",String(v))}
  btn.addEventListener("click",function(){open(btn.getAttribute("aria-expanded")!=="true")});
  links.forEach(function(a){a.addEventListener("click",function(){open(false)})});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&menu.classList.contains("open")){open(false);btn.focus()}});
  document.addEventListener("click",function(e){if(!e.target.closest(".top"))open(false)});
  if(!document.querySelector(".hero"))return; /* só a página inicial tem seções no menu */
  /* Seção atual: a última que passou de 35% da tela; o contato, curto, vale quando aparece quase inteiro. */
  var sections=[].slice.call(document.querySelectorAll("main section")),last=sections[sections.length-1],queued=false;
  function mark(){
    queued=false;
    var box=last.getBoundingClientRect(),current=sections[0];
    if(box.top+box.height*.9<=innerHeight)current=last;
    else sections.forEach(function(s){if(s.getBoundingClientRect().top<=innerHeight*.35)current=s});
    links.forEach(function(a){a.getAttribute("href")==="#"+current.id?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")});
  }
  function queue(){if(!queued){queued=true;requestAnimationFrame(mark)}}
  addEventListener("scroll",queue,{passive:true});addEventListener("resize",queue);
  mark();
})();
