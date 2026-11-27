/* Barra de compra: aparece quando a abertura sai da tela */
(function(){
  var barra=document.querySelector('[data-barra]'), hero=document.querySelector('[data-hero]');
  if(!barra||!hero) return;
  var link=barra.querySelector('a');
  new IntersectionObserver(function(es){
    var ver=!es[0].isIntersecting;
    barra.classList.toggle('ver',ver);
    barra.setAttribute('aria-hidden',ver?'false':'true');
    link.tabIndex=ver?0:-1;
  }).observe(hero);
})();

/* Gatos animados: tocam quando aparecem na tela e param sozinhos; o hover toca de novo */
document.querySelectorAll('.gato-mov[data-parar]').forEach(function(g){
  var t, ms=+g.getAttribute('data-parar')||4500;
  g.classList.add('parado');
  function tocar(){ g.classList.remove('parado'); clearTimeout(t); t=setTimeout(function(){g.classList.add('parado')},ms); }
  new IntersectionObserver(function(es){ if(es[0].isIntersecting) tocar(); },{threshold:.4}).observe(g);
  g.addEventListener('pointerenter',tocar);
});

/* É para você?: checklist — cada marcação desenha o visto e atualiza o placar */
document.querySelectorAll('[data-checklist]').forEach(function(lista){
  var itens=[].slice.call(lista.querySelectorAll('.pq-item')), n=lista.querySelector('[data-pq-n]'), msg=lista.querySelector('[data-pq-msg]'), card=lista.querySelector('.pq-sim');
  var frases=['Marque o que combina com você.','Já é um começo.','Seu gato vai agradecer.','O curso foi feito para você.','O curso foi feito para você.'];
  itens.forEach(function(it){
    var path=it.querySelector('.t-check path'); if(path) it.querySelector('.t-check').style.setProperty('--check-len', Math.ceil(path.getTotalLength())+1);
    it.addEventListener('click',function(){
      it.setAttribute('aria-checked', it.getAttribute('aria-checked')==='true'?'false':'true');
      var total=itens.filter(function(i){return i.getAttribute('aria-checked')==='true'}).length, antes=+n.textContent;
      n.textContent=total; msg.textContent=frases[total];
      if(window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        gsap.fromTo(n,{yPercent:total>antes?60:-60,autoAlpha:0},{yPercent:0,autoAlpha:1,duration:.45,ease:'back.out(2)'});
        gsap.fromTo(msg,{y:6,autoAlpha:0,filter:'blur(2px)'},{y:0,autoAlpha:1,filter:'blur(0px)',duration:.35,ease:'power2.out'});
      }
      card.classList.remove('completo'); void card.offsetWidth; if(total>=3) card.classList.add('completo');
    });
  });
});

/* Módulos: a ilustração troca por item */
document.querySelectorAll('[data-abas-imagem]').forEach(function(ia){
  var abas=[].slice.call(ia.querySelectorAll('.ia-aba')), imgs=[].slice.call(ia.querySelectorAll('.ia-palco .reserva'));
  function ativar(i){
    abas.forEach(function(a,k){a.classList.toggle('ativa',k===i); a.setAttribute('aria-selected',k===i?'true':'false')});
    imgs.forEach(function(m,k){m.classList.toggle('ativa',k===i)});
  }
  /* celular: bolinhas acompanham o deslize dos cartões */
  var lista=ia.querySelector('.ia-lista'), pontos=document.createElement('div');
  pontos.className='ia-pontos'; pontos.setAttribute('aria-hidden','true');
  abas.forEach(function(){ pontos.appendChild(document.createElement('i')); });
  lista.after(pontos);
  var bolinhas=[].slice.call(pontos.children);
  function marcar(){
    var largura=abas[0].offsetWidth+parseFloat(getComputedStyle(lista).columnGap||0), i=Math.round(lista.scrollLeft/largura);
    if(lista.scrollLeft+lista.clientWidth>=lista.scrollWidth-4) i=abas.length-1;
    bolinhas.forEach(function(b,k){b.classList.toggle('ativo',k===i)});
  }
  lista.addEventListener('scroll',marcar,{passive:true}); marcar();
  abas.forEach(function(a,i){
    a.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse') ativar(i)});
    a.addEventListener('focus',function(){ativar(i)});
    a.addEventListener('click',function(){ativar(i)});
  });
});

/* Perguntas: uma aberta por vez */
document.querySelectorAll('[data-faq]').forEach(function(fq){
  var itens=[].slice.call(fq.querySelectorAll('.fq-item'));
  itens.forEach(function(item){
    var b=item.querySelector('.fq-b');
    b.addEventListener('click',function(){
      var abrir=!item.classList.contains('aberto');
      itens.forEach(function(o){o.classList.remove('aberto'); o.querySelector('.fq-b').setAttribute('aria-expanded','false')});
      if(abrir){item.classList.add('aberto'); b.setAttribute('aria-expanded','true')}
    });
  });
});

/* ========== Animações com GSAP (ScrollTrigger, SplitText, DrawSVG) ========== */
window.addEventListener('DOMContentLoaded', function(){
  /* transitions.dev · texts reveal na abertura */
  var abertura=document.querySelector('.hero .t-stagger');
  if(abertura){ void abertura.offsetHeight; requestAnimationFrame(function(){ abertura.classList.add('is-shown'); }); }

  if(!window.gsap || !window.ScrollTrigger) return;   /* sem GSAP, a página fica estática e completa */
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

  var mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', function(){
    var ease='expo.out';

    /* abertura: o arco sobe e a ilustração assenta */
    gsap.from('.hero-arte .reserva', {y:60, scale:.94, autoAlpha:0, duration:1.2, ease:ease, delay:.15});
    gsap.from('.hero-arte .gato-mov', {scale:1.12, duration:1.6, ease:ease, delay:.15});

    /* pegadas de gato atravessando a abertura (só em telas largas) */
    var patas=document.querySelector('.hero .patas');
    if(patas && matchMedia('(min-width: 900px)').matches){
      var svgPata='<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 15.5c-4.6 0-8.4 3.9-8.4 7.6 0 2.6 2 4 4.4 4 1.6 0 2.6-.8 4-.8s2.4.8 4 .8c2.4 0 4.4-1.4 4.4-4 0-3.7-3.8-7.6-8.4-7.6z"/><ellipse cx="7" cy="12.5" rx="2.6" ry="3.4" transform="rotate(-20 7 12.5)"/><ellipse cx="12.6" cy="7.4" rx="2.7" ry="3.6" transform="rotate(-6 12.6 7.4)"/><ellipse cx="19.4" cy="7.4" rx="2.7" ry="3.6" transform="rotate(6 19.4 7.4)"/><ellipse cx="25" cy="12.5" rx="2.6" ry="3.4" transform="rotate(20 25 12.5)"/></svg>';
      var passeio=null;
      var caminhar=function(){
        if(passeio) passeio.kill();
        patas.innerHTML='';
        var W=patas.clientWidth, H=patas.clientHeight;
        /* do canto inferior esquerdo ao canto superior direito: anda por baixo do texto, sobe pelo vão entre o texto e o arco e sai pelo alto, à direita */
        var texto=document.querySelector('.hero-texto').getBoundingClientRect(), arco=document.querySelector('.hero-arte .reserva').getBoundingClientRect(), base=patas.getBoundingClientRect();
        var vao=((texto.right+arco.left)/2)-base.left, chao=Math.min(H*0.95, Math.max(texto.bottom-base.top+48, H*0.86)), topo=Math.max(28, arco.top-base.top-46);
        var trechos=[
          [{x:W*0.02,y:H*0.97},{x:W*0.25,y:chao+10},{x:vao,y:chao+14},{x:vao,y:chao-90}],
          [{x:vao,y:chao-90},{x:vao,y:(chao+topo)/2},{x:vao,y:(chao+topo)/2},{x:vao,y:topo+80}],
          [{x:vao,y:topo+80},{x:vao,y:topo},{x:vao+60,y:topo-6},{x:W*0.99,y:Math.max(18,topo-40)}]
        ];
        var curva=function(t){var m=Math.min(trechos.length-1,Math.floor(t*trechos.length)), lt=t*trechos.length-m, P=trechos[m], u=1-lt;
          return {x:u*u*u*P[0].x+3*u*u*lt*P[1].x+3*u*lt*lt*P[2].x+lt*lt*lt*P[3].x, y:u*u*u*P[0].y+3*u*u*lt*P[1].y+3*u*lt*lt*P[2].y+lt*lt*lt*P[3].y};};
        /* passos com espaçamento igual ao longo da curva */
        var amostras=[], total=0, ant=curva(0);
        for(var k=1;k<=400;k++){var q=curva(k/400); total+=Math.hypot(q.x-ant.x,q.y-ant.y); amostras.push({t:k/400,d:total}); ant=q;}
        var passo=62, n=Math.floor(total/passo), el=[], j=0;
        for(var i=0;i<=n;i++){
          var alvo=i*passo; while(j<amostras.length-1 && amostras[j].d<alvo) j++;
          var t=i===0?0:amostras[j].t, a=curva(t), c=curva(Math.min(1,t+0.004)), ang=Math.atan2(c.y-a.y,c.x-a.x), lado=(i%2?1:-1)*11;
          var d=document.createElement('span'); d.className='pata'; d.innerHTML=svgPata;
          d.style.left=(a.x+Math.cos(ang+Math.PI/2)*lado)+'px'; d.style.top=(a.y+Math.sin(ang+Math.PI/2)*lado)+'px';
          d.style.transform='rotate('+(ang*180/Math.PI+90)+'deg)';
          patas.appendChild(d); el.push(d);
        }
        passeio=gsap.timeline({repeat:-1, repeatDelay:1.2, delay:1.1});
        el.forEach(function(d,i){
          passeio.fromTo(d,{autoAlpha:0,scale:.5},{autoAlpha:.75,scale:1,duration:.25,ease:'back.out(3)',immediateRender:false}, i*.3)
                 .to(d,{autoAlpha:0,duration:.9,ease:'power1.in'}, i*.3+1.6);
        });
        gsap.set(el,{autoAlpha:0});
      };
      caminhar();
      /* o passeio só anda enquanto a abertura está na tela */
      ScrollTrigger.create({trigger:'.hero', start:'top bottom', end:'bottom top', onToggle:function(self){ if(passeio) self.isActive?passeio.resume():passeio.pause(); }});
      var redimensionar; window.addEventListener('resize', function(){ clearTimeout(redimensionar); redimensionar=setTimeout(caminhar, 250); });
    }

    /* títulos de seção: linhas sobem de dentro de uma máscara */
    gsap.utils.toArray('main section:not(.hero) h2.titulo, .final h2').forEach(function(h){
      var split=SplitText.create(h, {type:'lines', mask:'lines', linesClass:'titulo-linha', autoSplit:true, onSplit:function(self){
        return gsap.from(self.lines, {yPercent:110, duration:1, ease:ease, stagger:.09,
          scrollTrigger:{trigger:h, start:'top 85%', once:true}});
      }});
    });

    /* frase da virada: palavra por palavra */
    var grande=document.querySelector('.virada .grande');
    if(grande){
      SplitText.create(grande, {type:'words,lines', mask:'lines', aria:'none', autoSplit:true, onSplit:function(self){
        return gsap.from(self.words, {yPercent:110, duration:.9, ease:ease, stagger:.06,
          scrollTrigger:{trigger:grande, start:'top 80%', once:true}});
      }});
    }

    /* arcos e molduras de ilustração: sobem e a imagem assenta dentro */
    gsap.utils.toArray('.virada .reserva, .fatos-sec .reserva, .ensina .reserva, .ia-palco, .final .reserva').forEach(function(r){
      var tl=gsap.timeline({scrollTrigger:{trigger:r, start:'top 85%', once:true}});
      tl.from(r, {y:70, autoAlpha:0, duration:1.1, ease:ease})
        .from(r.querySelectorAll('img'), {scale:1.15, duration:1.4, ease:ease}, 0);
    });

    /* cartões e listas: entram em grupo, um depois do outro.
       Listas e cartões que se leem da esquerda para a direita deslizam nesse sentido; o resto sobe. */
    var entradas=[
      {sel:['.cena p', '.ep-passo p', '.pq-nao', '.fq-item', '.ensina-texto > *', '.virada .abertura'], de:{y:36}},
      {sel:['.ia-aba', '.inclui li', '.fatos > div', '.pq-sim', '.pq-item'], de:{x:-48}}
    ];
    entradas.forEach(function(g){
      g.sel.forEach(function(sel){
        gsap.set(sel, Object.assign({opacity:0}, g.de));
        ScrollTrigger.batch(sel, {start:'top 88%', once:true, onEnter:function(els){
          gsap.to(els, {opacity:1, x:0, y:0, duration:.9, ease:ease, stagger:.09, overwrite:true});
        }});
      });
    });

    /* oferta: os vistos se desenham, o preço conta e o selo aparece */
    var oferta=document.querySelector('#oferta');
    if(oferta){
      var tlo=gsap.timeline({scrollTrigger:{trigger:'.oferta', start:'top 75%', once:true}});
      tlo.from('.preco', {y:50, opacity:0, duration:1, ease:ease})
         .from('.inclui path.marca-v', {drawSVG:0, duration:.5, ease:'power2.out', stagger:.12}, .2)
         .from('.selo', {scale:0, rotation:-12, duration:.8, ease:'back.out(2.2)'}, .45);
      var num=oferta.querySelector('[data-contador]');
      if(num){ var alvo=+num.getAttribute('data-contador'), o={v:0};
        tlo.to(o, {v:alvo, duration:1.2, ease:'power3.out', onUpdate:function(){ num.textContent=Math.round(o.v); }}, .2); }
    }

    /* quem navega pelo teclado nunca cai num elemento ainda invisível */
    document.addEventListener('focusin', function(e){
      var el=e.target;
      while(el && el!==document.body){
        if(el.style && el.style.opacity!=='' && +getComputedStyle(el).opacity<1){ gsap.to(el,{opacity:1,x:0,y:0,duration:.25,overwrite:true}); }
        el=el.parentElement;
      }
    });

    /* faixas de etiqueta dos módulos */
    gsap.from('.formato .rotulo', {autoAlpha:0, x:-16, duration:.6, ease:ease, stagger:.07, scrollTrigger:{trigger:'.formato', start:'top 90%', once:true}});
  });

  /* imagens que carregam depois mudam a altura das seções */
  window.addEventListener('load', function(){ ScrollTrigger.refresh(); });
});
