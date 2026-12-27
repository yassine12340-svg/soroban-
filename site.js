var TEL="212641067841",MAIL="Yassine1234@gmail.com";
var NAV=[["index.html","Accueil","home"],["livre-soroban.html","Livre Soroban","soroban"],["livre-maths.html","Livre Maths","maths"],["application.html","Application","app"],["videos.html","Vidéos","videos"],["index.html#contact","Contact",""]];
var PG=document.body.getAttribute("data-page")||"";
function el(id){return document.getElementById(id)}
function waLink(t){return"https://wa.me/"+TEL+"?text="+encodeURIComponent(t||"Bonjour, je vous contacte depuis votre site.")}
function mailLink(s,b){return"mailto:"+MAIL+"?subject="+encodeURIComponent(s||"Contact depuis le site")+"&body="+encodeURIComponent(b||"Bonjour,\n\n")}
(function(){
 var h='<a class="brand" href="index.html"><img src="logo.png" alt="Logo"><span><b>Yassine El Adrouji</b><small>Auteur · Coach soroban</small></span></a><button id="mb" aria-label="Menu">☰</button><nav id="nv">'+NAV.map(function(n){return'<a href="'+n[0]+'"'+(n[2]===PG?' class="on"':'')+'>'+n[1]+'</a>'}).join("")+'</nav>';
 var hd=document.createElement("header");hd.innerHTML=h;document.body.insertBefore(hd,document.body.firstChild);
 el("mb").onclick=function(){el("nv").classList.toggle("o")};
 var ft=document.createElement("footer");ft.innerHTML='<div class="in"><div class="lg"><img src="logo.png" alt="Logo"><div><b style="color:#fff">Yassine El Adrouji</b><br>Auteur · Coach soroban</div></div>Livres de soroban et de mathématiques · Applications · Vidéos<br><a href="confidentialite.html">Politique de confidentialité</a><br>© 2027 Yassine El Adrouji. Tous droits réservés. Les pages affichées sont des extraits gratuits ; toute reproduction ou diffusion sans autorisation écrite de l\'auteur est interdite.</div>';
 document.body.appendChild(ft);
 var fb=document.createElement("a");fb.className="fab";fb.textContent="💬 WhatsApp";fb.href=waLink("Bonjour, je souhaite des informations.");fb.target="_blank";fb.rel="noopener";document.body.appendChild(fb);
 document.querySelectorAll("[data-wa]").forEach(function(a){a.href=waLink(a.getAttribute("data-wa"));a.target="_blank";a.rel="noopener"});
 document.querySelectorAll("[data-mail]").forEach(function(a){a.href=mailLink(a.getAttribute("data-mail"))});
 document.addEventListener("contextmenu",function(e){if(e.target.tagName==="IMG")e.preventDefault()});
})();
/* Lecteur d'extrait */
function reader(id,files,label,badge,waText){
 var box=el(id),h='<div class="sl" id="'+id+'s">';
 files.forEach(function(f,i){h+='<div class="pg"><img src="'+f+'" alt="Page '+(i+1)+'" draggable="false" loading="lazy" onerror="this.outerHTML=\'<div class=lock><div class=em>⚠️</div><b>Image introuvable</b><small>\'+this.getAttribute(\'src\')+\'</small></div>\'">'+(badge?'<span class="rib">'+badge+'</span>':'')+'</div>'});
 h+='<div class="pg"><div class="lock"><div class="em">🔒</div><h2 style="margin:0">Envie de lire la suite ?</h2><p style="margin:0">Pour continuer la lecture ou recevoir le livre complet, contactez-moi directement.</p><a class="btn w" data-wa="'+waText+'" href="#">💬 WhatsApp</a><a class="btn l" data-mail="'+label+'" href="#">✉️ E-mail</a></div></div></div><div class="bar"><button id="'+id+'p" aria-label="Page précédente">‹</button><span class="dots" id="'+id+'c">Page 1 / '+files.length+'</span><button id="'+id+'n" aria-label="Page suivante">›</button></div>';
 if(!box.querySelector(".sl"))box.innerHTML=h;box.querySelectorAll("[data-wa]").forEach(function(a){a.href=waLink(a.getAttribute("data-wa"));a.target="_blank"});box.querySelectorAll("[data-mail]").forEach(function(a){a.href=mailLink(a.getAttribute("data-mail"))});
 var sl=el(id+"s"),ct=el(id+"c"),N=files.length;
 function cur(){return Math.round(sl.scrollLeft/(sl.children[0].getBoundingClientRect().width+10))}
 sl.addEventListener("scroll",function(){clearTimeout(sl._t);sl._t=setTimeout(function(){var i=cur();ct.textContent=i>=N?"🔒 Suite sur demande":"Page "+(i+1)+" / "+N},60)});
 function go(d){sl.scrollTo({left:(cur()+d)*(sl.children[0].getBoundingClientRect().width+10),behavior:"smooth"})}
 el(id+"p").onclick=function(){go(-1)};el(id+"n").onclick=function(){go(1)};
}
/* Vidéos */
function videos(id,list){var vg=el(id);list.forEach(function(v){var c=document.createElement("div");c.className="vc";c.innerHTML='<div class="vp" role="button" aria-label="Lire la vidéo"><img src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg" alt="" loading="lazy"><div class="pl">▶</div></div><div class="tx"><b>'+v.t+'</b><small>'+v.d+'</small></div>';c.querySelector(".vp").onclick=function(){this.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1&rel=0" title="'+v.t+'" allow="autoplay;encrypted-media;picture-in-picture;fullscreen" allowfullscreen></iframe>'};vg.appendChild(c)})}
/* Avis et commentaires */
function stars(n){var s="";for(var i=1;i<=5;i++)s+=i<=Math.round(n)?"★":"☆";return s}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function reviews(id,key,title){
 var box=el(id),L=(window.REVIEWS&&REVIEWS[key])||[],sum=L.reduce(function(a,r){return a+r.s},0),avg=L.length?sum/L.length:0,sel=0;
 var h='<h2>Avis et commentaires</h2><div class="avg" style="margin-top:12px">'+(L.length?'<b>'+avg.toFixed(1)+'</b><span class="st">'+stars(avg)+'</span><span>'+L.length+' avis</span>':'<span>Soyez le premier à donner votre avis sur « '+esc(title)+' ».</span>')+'</div><div class="rl">'+L.map(function(r){return'<div class="ri"><b>'+esc(r.n)+'</b> <span class="st" style="font-size:16px">'+stars(r.s)+'</span><br>'+esc(r.c)+(r.d?'<br><small>'+esc(r.d)+'</small>':'')+'</div>'}).join("")+'</div>'+
 '<h3 style="margin:16px 0 4px;color:#3b1a7a">Donner mon avis</h3><div class="stars" id="'+id+'st">'+[1,2,3,4,5].map(function(i){return'<button data-s="'+i+'" aria-label="'+i+' étoiles">★</button>'}).join("")+'</div><input id="'+id+'n" placeholder="Votre prénom" maxlength="40" autocomplete="given-name"><textarea id="'+id+'t" rows="3" placeholder="Votre commentaire…" maxlength="500"></textarea><div><button class="btn w" id="'+id+'w">💬 Envoyer par WhatsApp</button><button class="btn l" id="'+id+'m">✉️ Envoyer par e-mail</button></div><div id="'+id+'o"></div><small style="color:#6b7280">Votre avis m\'est transmis directement. Il est publié sur cette page après validation.</small>';
 box.className="rv";box.innerHTML=h;
 var bs=box.querySelectorAll(".stars button");bs.forEach(function(b){b.onclick=function(){sel=+b.getAttribute("data-s");bs.forEach(function(x){x.classList.toggle("on",+x.getAttribute("data-s")<=sel)})}});
 function msg(){var n=el(id+"n").value.trim(),t=el(id+"t").value.trim();if(!sel||!t){el(id+"o").innerHTML='<div class="ok" style="background:#fee2e2;color:#991b1b">Choisissez une note (étoiles) et écrivez un commentaire.</div>';return null}
  return"Avis sur « "+title+" »\nNote : "+stars(sel)+" ("+sel+"/5)\nNom : "+(n||"Anonyme")+"\nCommentaire : "+t}
 function done(){el(id+"o").innerHTML='<div class="ok">Merci ! Votre avis est prêt à être envoyé. Après validation, il apparaîtra ici.</div>'}
 el(id+"w").onclick=function(){var m=msg();if(!m)return;window.open(waLink(m),"_blank");done()};
 el(id+"m").onclick=function(){var m=msg();if(!m)return;location.href=mailLink("Avis : "+title,m);done()};
}
