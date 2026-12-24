/* embrace.js: loader, heart hero and scroll scenes for Abba Loving Arms.
   Runs after engine/premium2.js (Lenis + GSAP are already wired there). */
(function(){
  'use strict';
  if(document.documentElement.classList.contains('plain'))return;  // arrived too late: the simple version is already showing
  const D=document, root=D.documentElement, $=(s,c)=>(c||D).querySelector(s), $$=(s,c)=>[...(c||D).querySelectorAll(s)];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lenis=window.__lenis||null, gsap=window.gsap, ST=window.ScrollTrigger;
  if(!(gsap&&ST))root.classList.add('still');   // scroll effects unavailable: rows scroll by hand instead
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
  const io3=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, out3=t=>1-Math.pow(1-t,3);
  const seg=(t,a,b,e)=>{const v=clamp((t-a)/(b-a));return e?e(v):v;};

  /* ================= hero canvas ================= */
  const cv=$('#embrace'), ctx=cv.getContext('2d');
  const C={night:'#18082b',purple:'#3B1A5C',gold:'#BF9447',light:'#f4effa'};
  const d=id=>$('#'+id).getAttribute('d');
  const dP=d('lg-purple'), dG=d('lg-gold');
  const P=new Path2D(dP), G=new Path2D(dG), Wd=new Path2D(d('lg-word'));
  // the photo sits inside this heart, tucked just behind the arms of the logo
  const HEART=new Path2D('M0-112C-22-158-70-190-124-190C-196-190-244-138-244-68C-244 62-112 176 0 256C112 176 244 62 244-68C244-138 196-190 124-190C70-190 22-158 0-112Z');
  // solid shapes of the two hands (outer outline only) so they read as hands in front of the photo
  const outline=(p,i)=>new Path2D(p.split(/(?=M)/)[i]);
  const handP=outline(dP,1), handG=outline(dG,1);

  const photo=new Image(); let photoOK=false; photo.onload=()=>{photoOK=true;};
  let tries=0; photo.onerror=()=>{if(++tries<5)setTimeout(()=>{photo.src='assets/embrace.webp?r='+tries;},500*tries);}; photo.src='assets/embrace.webp';

  let W=0,H=0,dpr=1,small=false,side=false,navH=0,key='',LO,HE,R1;
  const sideways=matchMedia('(max-height:500px) and (orientation:landscape)');
  const copy=$('#heroCopy'), cap=$('#heroCap'), nav=$('#nav'), hero=$('#top');
  // everything the drawing was measured from; when any of it changes, the opening is measured again before the next picture is drawn
  const shape=()=>[cv.clientWidth,cv.clientHeight,copy.offsetTop,copy.offsetHeight,devicePixelRatio].join();
  function refit(){layout();scrollHero();}
  const snug=n=>{hero.dataset.snug=n;hero.classList.toggle('snug',n>0);};
  function layout(){
    const r=cv.getBoundingClientRect(); W=r.width; H=r.height; dpr=Math.min(devicePixelRatio||1,2); if(!W||!H){W=H=0;key='';return;}
    cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); side=sideways.matches; small=W<=900&&!side;
    if(!navH||!nav.classList.contains('solid'))navH=nav.offsetHeight;
    // short screens or large text: tighten the words step by step until the heart has room of its own
    const top=navH+6, room=()=>copy.offsetTop-top-14; let free=0;
    if(small)for(let n=0;n<4;n++){snug(n);free=room();if(free>=[170,130,100,0][n])break;}else snug(0);
    key=shape();
    // on phones the stage is as tall as the screen gets; V is the part you can see while the browser's bars are showing
    const V=small?Math.min(H,copy.offsetTop+copy.offsetHeight+Math.max(26,H*.034)):side?Math.min(H,copy.offsetTop+copy.offsetHeight+12):H;
    LO={x:W/2,y:V*(small?.42:.44),s:Math.min(W*.66,V*.56)/536};
    if(small){
      const size=clamp(Math.min(free,W*.86),40,520);
      HE={x:W/2,y:top+free/2,s:size/536};
    }else if(side){
      const size=Math.min(W*.36,V-navH-16);
      HE={x:W-clamp(W*.05,20,80)-W*.2,y:navH+4+(V-navH-16)/2,s:size/536};
    }else{
      const size=Math.min(W*.43,H*.8,H-navH-24), pad=Math.max(clamp(W*.05,20,80),(W-1360)/2+clamp(W*.05,20,80));
      const clear=pad+Math.min(W*.46,660)+10;                               // never let the heart reach the headline
      HE={x:Math.min(W-size*.47-16,Math.max(W-pad-size*.47,clear+size*.47)),y:Math.max(H*.535,navH+8+size/2),s:size/536};
    }
    // final full-bleed photo: cover on wide screens, both faces kept in frame on phones
    const pw=W/H<.95?Math.max(W/.58,H*.6*4/3):Math.max(W,H*4/3), ph=pw*.75;
    // the glow is centred on the heart in the photo
    const pin=cv.parentNode.style; pin.setProperty('--hx',HE.x+'px'); pin.setProperty('--hy',(HE.y-40*HE.s)+'px'); pin.setProperty('--hr',1200*HE.s+'px');
    R1=W/H<.95?{x:W/2-pw*.475,y:0,w:pw,h:ph}:{x:clamp(W/2-pw*.5,W-pw,0),y:clamp(H*.4-ph*.47,H-ph,0),w:pw,h:ph};
  }

  /* ---- loader particles, sampled from the real logo shapes ---- */
  let parts=[];
  function glow(rgb){const c=D.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d'),g=x.createRadialGradient(24,24,0,24,24,24);
    g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(.16,`rgba(${rgb},.75)`);g.addColorStop(.45,`rgba(${rgb},.16)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(0,0,48,48);return c;}
  const spG=glow('240,202,128'), spL=glow('214,186,248');
  function seed(){
    const o=D.createElement('canvas');o.width=516;o.height=536;const x=o.getContext('2d',{willReadFrequently:true});
    x.translate(258,208);x.fillStyle='#f00';x.fill(P);x.fillStyle='#0f0';x.fill(G);
    const px=x.getImageData(0,0,516,536).data,pool=[];
    for(let y=0;y<536;y+=2)for(let i=0;i<516;i+=2){const k=(y*516+i)*4;if(px[k+3]>200)pool.push([i-258,y-208,px[k+1]>px[k]]);}
    const n=small?620:1100;parts=[];
    for(let i=0;i<n;i++){
      const [tx,ty,g]=pool[(Math.random()*pool.length)|0];
      // light travels up the arms from where they cross, through the hands, then over the top to meet in the middle
      const u=ty>-32?(320-ty)/352*.62:.62+.38*clamp(tx<0?(tx+249)/258:(249-tx)/245);
      const a=Math.random()*6.283,r=.35+Math.random()*.75;
      parts.push({tx,ty,g,u,sx:.5+Math.cos(a)*r*.75,sy:.5+Math.sin(a)*r*.75,z:.5+Math.random()*1.1,w:Math.random()*6.283,b:(Math.random()-.5)*1.1});
    }
  }
  // floating lights in the opening section: deeper gold and purple than the loader's, so they show on the pale silk
  const dayG=glow('196,142,48'), dayP=glow('118,70,182');
  const motes=Array.from({length:36},(_,i)=>({x:Math.random(),y:(i+Math.random())/36,z:.4+Math.random()*.85,v:.5+Math.random()*.8,w:Math.random()*6.283,p:i%9<4}));

  const at=(o,k=1)=>{ctx.translate(o.x,o.y);ctx.scale(o.s*k,o.s*k);ctx.translate(0,-60);};
  function drawLogo(o,k,purple,gold,word,a){
    ctx.save();ctx.globalAlpha*=a;at(o,k);ctx.fillStyle=purple;ctx.fill(P);ctx.fillStyle=gold;ctx.fill(G);
    if(word>0){ctx.globalAlpha*=word;ctx.fillStyle=purple;ctx.fill(Wd);}ctx.restore();
  }

  let T=reduce?99:0, shown=reduce?1:0, rush=performance.now()>3500?1.7:1, last=0, sp=0, visible=true, done=false, waited=0;
  const beat=t=>{const b=(c,w,a)=>a*Math.exp(-Math.pow((t-c)/w,2));return 1+b(2.45,.075,.055)+b(2.72,.1,.035);};

  function scene(now){
    if(!W)return;
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    const bloom=seg(T,3.0,3.85,io3), move=seg(T,3.45,4.6,io3), t=now/1000;

    /* --- dark stage --- */
    if(bloom<1){
      ctx.fillStyle=C.night;ctx.fillRect(0,0,W,H);
      const halo=ctx.createRadialGradient(LO.x,LO.y,0,LO.x,LO.y,Math.max(W,H)*.55);
      halo.addColorStop(0,`rgba(98,52,150,${.55*seg(T,.2,2.2)})`);halo.addColorStop(1,'rgba(24,8,43,0)');ctx.fillStyle=halo;ctx.fillRect(0,0,W,H);
      const solid=seg(T,1.75,2.35), fade=1-seg(T,2.05,2.6);
      if(fade>0){
        ctx.globalCompositeOperation='lighter';
        for(const q of parts){
          const m=seg(T,.25+q.u*1.05,1.2+q.u*1.05,io3);
          const wx=q.sx*W+Math.sin(t*.5+q.w)*16, wy=q.sy*H+Math.cos(t*.42+q.w)*16;
          const gx=LO.x+q.tx*LO.s, gy=LO.y+(q.ty-60)*LO.s, dx=gx-wx, dy=gy-wy, arc=Math.sin(m*Math.PI)*q.b*.34;
          const x=wx+dx*m-dy*arc, y=wy+dy*m+dx*arc, sz=(m<1?lerp(9,6.5,m):6.5)*q.z*(small?.85:1.15);
          ctx.globalAlpha=clamp(T*2)*fade*(m<1?lerp(.42+.25*Math.sin(t*2+q.w),.95,m):.95);
          ctx.drawImage(q.g?spG:spL,x-sz,y-sz,sz*2,sz*2);
        }
        ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
      }
      const k=beat(T);
      if(solid>0)drawLogo(LO,k,C.light,'#d3a95b',seg(T,2.0,2.5),solid);
      // one heartbeat, one ripple
      for(const c of [2.45,2.72]){const r=seg(T,c,c+.95,out3);if(r>0&&r<1){ctx.save();at(LO,1+r*1.15);ctx.globalAlpha=(1-r)*.55;ctx.lineWidth=2.4/(1+r);ctx.strokeStyle='#e4bf78';ctx.stroke(HEART);ctx.restore();}}
      // the light opens from the middle of the heart
      if(bloom>0){
        const R=bloom*Math.hypot(W,H)*.62+1;
        ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';ctx.beginPath();ctx.arc(LO.x,LO.y,R,0,7);ctx.fill();
        ctx.globalCompositeOperation='source-over';
        ctx.lineWidth=2.5;ctx.strokeStyle=`rgba(191,148,71,${1-bloom})`;ctx.stroke();
      }
    }

    /* --- light stage: logo flies to its place, photo appears in its arms --- */
    if(bloom>0){
      const o={x:lerp(LO.x,HE.x,move),y:lerp(LO.y,HE.y,move),s:lerp(LO.s,HE.s,move)};
      if(bloom<1){ctx.save();ctx.beginPath();ctx.arc(LO.x,LO.y,bloom*Math.hypot(W,H)*.62+1,0,7);ctx.clip();}
      const ph=photoOK?io3(shown):0, breathe=done?1+Math.sin(t*1.1)*.004:1;
      const e=io3(clamp(sp/.74)), s1=Math.max(W/165,H/125), S=o.s*Math.pow(s1/o.s,e);
      const ax=lerp(o.x,W/2,out3(e)), ay=lerp(o.y-(60-20)*o.s,H/2,out3(e));      // anchor: (0,20) in logo units

      if(ph>0){
        ctx.save();
        if(e<.999){ctx.translate(ax,ay);ctx.scale(S*breathe*lerp(.86,1,ph),S*breathe*lerp(.86,1,ph));ctx.translate(0,-20);ctx.clip(HEART);ctx.setTransform(dpr,0,0,dpr,0,0);
        }
        ctx.globalAlpha=ph;
        const w0=664*o.s*lerp(1.16,1,ph), h0=w0*.75, r0={x:o.x-w0*.472,y:o.y-(60-20)*o.s-h0*.522,w:w0,h:h0}, k=e;
        let x=lerp(r0.x,R1.x,k),y=lerp(r0.y,R1.y,k),w=r0.w*Math.pow(R1.w/r0.w,k),h=w*.75;
        // the photo must always fill the part of the heart you can see
        const L=Math.max(0,ax-246*S),Rr=Math.min(W,ax+246*S),Tt=Math.max(0,ay-212*S),B=Math.min(H,ay+238*S),need=Math.max(Rr-L,(B-Tt)/.75)*(small?1-seg(e,.5,1):1);
        if(need>w){const cx=x+w*.47,cy=y+h*.5;x=cx-need*.47;y=cy-need*.375;w=need;h=w*.75;}
        const hold=small?1-seg(e,.5,1):1;
        x=lerp(x,clamp(x,Rr-w,L),hold);y=small?Math.min(lerp(y,clamp(y,B-h,Tt),hold),Tt):lerp(y,clamp(y,B-h,Tt),hold);
        if(e>.02){ctx.fillStyle=C.night;ctx.fillRect(0,0,W,H);}
        ctx.drawImage(photo,x,y,w,h);
        if(e>.3){
          const a=seg(e,.35,1),b=Math.min(H,y+h),g=ctx.createLinearGradient(0,b-(small?h*.52:Math.max(H*.62,h*.55)),0,b);
          g.addColorStop(0,'rgba(24,8,43,0)');g.addColorStop(.55,`rgba(24,8,43,${.66*a})`);g.addColorStop(1,`rgba(24,8,43,${a})`);
          ctx.fillStyle=g;ctx.fillRect(0,0,W,b+1);if(b<H){const f=ctx.createLinearGradient(0,b-h*.24,0,b);f.addColorStop(0,'rgba(24,8,43,0)');f.addColorStop(1,C.night);ctx.fillStyle=f;ctx.fillRect(0,b-h*.24,W,h*.24+1);}
          const n=ctx.createLinearGradient(0,0,0,H*.22);n.addColorStop(0,`rgba(24,8,43,${.45*a})`);n.addColorStop(1,'rgba(24,8,43,0)');ctx.fillStyle=n;ctx.fillRect(0,0,W,H*.22);
        }
        ctx.restore();
      }
      // arms: closed around the photo, then they open and let you in
      const open=seg(sp,.02,.5,io3), arms=1-seg(sp,.3,.52);
      if(arms>0){
        for(const side of [1,-1]){
          ctx.save();ctx.globalAlpha=arms;ctx.translate(ax,ay);ctx.scale(S*breathe,S*breathe);ctx.rotate(side*open*.2);ctx.translate(side*open*70,-20);
          if(ph>0){ctx.save();ctx.globalAlpha=arms*ph;ctx.fillStyle='#f6f3fa';ctx.fill(side>0?handP:handG);ctx.restore();}
          ctx.fillStyle=side>0?C.purple:C.gold;ctx.fill(side>0?P:G);ctx.restore();
        }
        const wd=1-seg(T,3.35,3.75);if(wd>0){ctx.save();ctx.globalAlpha=wd;at(o);ctx.fillStyle=C.purple;ctx.fill(Wd);ctx.restore();}
      }
      if(bloom<1)ctx.restore();
      if(done&&sp<.5){
        const a=(1-seg(sp,.1,.5))*seg(T,4.4,5.6);
        const mt=reduce?0:t, n=small?24:36;
        for(let i=0;i<n;i++){
          const m=motes[i], z=9.5*m.z, y=(((m.y-mt*.017*m.v)%1)+1)%1*(H+2*z)-z, x=(small?m.x:.4+m.x*.6)*W+Math.sin(mt*.45*m.v+m.w)*30;
          const face=1-.7*(1-seg(Math.hypot(x-HE.x,y-HE.y+30*HE.s)/(215*HE.s),.8,1.1));                    // stay faint over the faces
          ctx.globalAlpha=a*face*(.46+.2*Math.sin(mt*.95+m.w*3));ctx.drawImage(m.p?dayP:dayG,x-z,y-z,z*2,z*2);
        }
        ctx.globalAlpha=1;
      }
    }
  }

  function scrollHero(){
    const span=hero.offsetHeight-H; sp=reduce?0:clamp((scrollY-hero.offsetTop)/span);
    cv.parentNode.style.setProperty('--sp',sp.toFixed(3)); hero.classList.toggle('deep',sp>.5);
    const f=1-seg(sp,.03,.22); copy.style.opacity=f; copy.style.visibility=f<=0?'hidden':'visible'; copy.style.translate=`0 ${(1-f)*-46}px`;
    const c=seg(sp,.66,.84,out3); cap.style.opacity=c; cap.style.translate=`0 ${(1-c)*44}px`;
  }

  function unlock(){
    if(done)return; done=true; root.classList.remove('loading','lit-up'); if(lenis)lenis.start(); if(ST)ST.refresh();
  }
  function frame(now){
    const dt=clamp((now-last)/1000||0,0,.2); last=now;   // keeps real time on slow phones
    if((visible||!done)&&shape()!==key)refit();
    if(photoOK&&T>=3.5&&shown<1)shown=Math.min(1,shown+dt/1.05);
    if(T<7){
      // hold on the logo until the photo is ready, but never for long
      if(T<3.45&&T+dt>=3.45&&!photoOK&&waited<3){waited+=dt;}else T+=dt*(T<3.45?rush:1);   // slow start? play the loader faster
      if(T>=3.0&&!done)root.classList.add('lit-up');
      if(T>=3.9)unlock();
    }
    if(visible||!done){scene(now);if(W&&!root.dataset.hero)root.dataset.hero='on';}
    requestAnimationFrame(frame);
  }
  function skip(){if(T<3)T=3;}

  layout(); seed();
  const mid=scrollY>200||location.hash.length>1;
  if(reduce||mid){T=99;unlock();}
  else{if(lenis)lenis.stop();$('.load-skip').addEventListener('click',skip);addEventListener('keydown',e=>{if(e.key==='Escape')skip();});}
  // safety net: whatever happens, nobody gets stuck behind the loader
  setTimeout(()=>{T=Math.max(T,3.9);unlock();},11000);
  photo.decode?photo.decode().catch(()=>{}):0;
  requestAnimationFrame(t=>{last=t;frame(t);});
  scrollHero(); addEventListener('scroll',scrollHero,{passive:true});
  let rw=innerWidth;
  addEventListener('resize',()=>{
    if(innerWidth!==rw){rw=innerWidth;root.style.removeProperty('--full');}
    else if((small||side)&&innerHeight>cv.clientHeight+1)root.style.setProperty('--full',innerHeight+'px');  // screen turned out taller than reported: grow to fill it
  });
  // late fonts change the length of the page, so the scroll scenes are measured again
  if(D.fonts&&ST){let ft;const again=()=>{clearTimeout(ft);ft=setTimeout(()=>{if(done)ST.refresh();},200);};D.fonts.ready.then(again);if(D.fonts.addEventListener)D.fonts.addEventListener('loadingdone',again);}
  new IntersectionObserver(e=>{visible=e[0].isIntersecting;}).observe(hero);

  /* ================= words ================= */
  function eachWord(node,make){
    [...node.childNodes].forEach(n=>{
      if(n.nodeType===3){
        const f=D.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;f.appendChild(/^\s+$/.test(w)?D.createTextNode(' '):make(w));});
        n.replaceWith(f);
      }else if(n.nodeType===1)eachWord(n,make);
    });
  }
  // headings: each word rises from its own line
  $$('[data-lines]').forEach(h=>{
    if(!reduce)eachWord(h,w=>{const a=D.createElement('span'),b=D.createElement('span');a.className='wd';b.textContent=w;a.appendChild(b);return a;});
    h.classList.add('ready');
  });
  const lineIO=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return; const h=e.target; lineIO.unobserve(h);
    let y=null,l=-1; $$('.wd',h).forEach(w=>{const t=w.offsetTop;if(y===null||Math.abs(t-y)>8){l++;y=t;}w.style.setProperty('--l',l);});
    h.classList.add('go');
  }),{rootMargin:'0px 0px -12% 0px',threshold:.2});
  $$('[data-lines]').forEach(h=>lineIO.observe(h));

  // the phone call: words light up as you read down
  const lit=$('#lit');
  if(lit&&!reduce){
    eachWord(lit,w=>{const s=D.createElement('span');s.className='w';s.textContent=w;return s;});
    const ws=$$('.w',lit); let n=-1;
    const upd=()=>{const r=lit.getBoundingClientRect(),p=clamp((innerHeight*.8-r.top)/(r.height+innerHeight*.22)),k=Math.round(p*ws.length);if(k===n)return;n=k;ws.forEach((w,i)=>w.classList.toggle('on',i<k));};
    addEventListener('scroll',upd,{passive:true});upd();
  }

  /* ================= scroll scenes ================= */
  if(gsap&&ST&&!reduce){
    const mm=gsap.matchMedia();
    // backdrops move slower than the words in front of them
    $$('[data-drift]').forEach(el=>{const [a,b]=el.dataset.drift.split(',').map(Number);
      gsap.fromTo(el,{yPercent:a},{yPercent:b,ease:'none',scrollTrigger:{trigger:el.closest('section'),start:'top bottom',end:'bottom top',scrub:true}});});
    // the afternoon light crosses the wall while the phone call plays out, then leaves
    const day={trigger:'#problem',start:'top 80%',end:'bottom 30%',scrub:true};
    gsap.timeline({scrollTrigger:day}).fromTo('.problem .win',{xPercent:-22,opacity:0},{xPercent:14,opacity:.46,ease:'none',duration:.45}).to('.problem .win',{xPercent:52,opacity:0,ease:'none',duration:.55});
    gsap.fromTo('.plx',{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:'.arch',start:'top bottom',end:'bottom top',scrub:true}});
    gsap.fromTo('.hands img',{scale:1.14},{scale:1,ease:'none',scrollTrigger:{trigger:'.hands',start:'top bottom',end:'center 40%',scrub:true}});
    gsap.fromTo('.thread path',{'--d':1},{'--d':0,ease:'none',scrollTrigger:{trigger:'#steps',start:'top 82%',end:'top 26%',scrub:.6}});
    mm.add('(min-width:901px)',()=>{
      const tr=$('#track'), dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
      const side=gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#visitsPin',start:'top top',end:()=>'+='+dist()*.92,pin:true,scrub:true,invalidateOnRefresh:true}});
      gsap.fromTo('#visitSilk',{xPercent:0},{xPercent:-20,ease:'none',scrollTrigger:{trigger:'#visitsPin',start:'top top',end:()=>'+='+dist()*.92,scrub:true,invalidateOnRefresh:true}});
      $$('.v-img img').forEach(im=>gsap.fromTo(im,{xPercent:0},{xPercent:-10.7,ease:'none',scrollTrigger:{trigger:im.parentNode,containerAnimation:side,start:'left right',end:'right left',scrub:true}}));
      // keyboard users: arrow keys move along the row
      const key=e=>{const k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!k)return;e.preventDefault();const y=scrollY+k*innerWidth*.5;lenis?lenis.scrollTo(y):scrollTo(0,y);};
      tr.addEventListener('keydown',key);return()=>tr.removeEventListener('keydown',key);
    });
  }

  /* ================= nav, links, sticky button ================= */
  const stick=$('#stick'), contact=$('#contact'); let py=scrollY;
  function onScroll(){
    const y=scrollY; nav.classList.toggle('solid',y>40);
    if(y<innerHeight*.35||y<py-4){nav.classList.remove('away');py=y;}else if(y>py+4){nav.classList.add('away');py=y;}
    const c=contact.getBoundingClientRect(); stick.classList.toggle('show',y>hero.offsetHeight*.75&&c.top>innerHeight*.7);
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  /* menu: a real dialog, so Escape, screen readers and keyboard focus all behave.
     Its listener runs first (capture) and frees the page; the link code below then does the scrolling. */
  const menu=$('#menu'), menuP=$('#menuP'), menuBtn=$('#menuBtn'), menuLinks=$$('li a',menu); let menuT=0;
  const freeScroll=()=>{root.style.overflow='';root.style.paddingRight='';if(lenis&&done)lenis.start();menuBtn.setAttribute('aria-expanded','false');};
  function openMenu(){
    if(menu.open)return;
    const past=el=>el.getBoundingClientRect().top<innerHeight*.45, last=menuLinks[menuLinks.length-1]; let here=null;
    menuLinks.forEach(a=>{a.removeAttribute('aria-current');if(past($(a.getAttribute('href'))))here=a;});
    if(here&&(here===last||!past(contact)))here.setAttribute('aria-current','true');
    root.style.paddingRight=innerWidth-root.clientWidth+'px'; root.style.overflow='hidden'; if(lenis)lenis.stop();
    menu.classList.remove('off'); menu.showModal(); menuP.focus({preventScroll:true}); menuP.scrollTop=0; menu.classList.add('on');   // focus first, then move menuBtn.setAttribute('aria-expanded','true');
  }
  function closeMenu(then){
    if(!menu.open||menuT)return; menu.classList.replace('on','off'); freeScroll();
    menuT=setTimeout(()=>{menuT=0;menu.close();if(then)then();else menuBtn.focus({preventScroll:true});},reduce?0:420);
  }
  menuBtn.addEventListener('click',openMenu); $('#menuX').addEventListener('click',()=>closeMenu());
  menu.addEventListener('cancel',e=>{e.preventDefault();closeMenu();});
  menu.addEventListener('close',()=>{menu.classList.remove('on','off');freeScroll();});
  addEventListener('pointerdown',()=>root.classList.add('touch'),true); addEventListener('keydown',()=>root.classList.remove('touch'),true);
  menu.addEventListener('click',e=>{
    const a=e.target.closest('a'); if(!a){if(!e.target.closest('.menu-p'))closeMenu();return;}
    const h=a.getAttribute('href'), t=h[0]==='#'?$(h):null; closeMenu(()=>{if(t)t.focus({preventScroll:true});});
  },true);

  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    const id=a.getAttribute('href'), t=id==='#top'?0:$(id); if(t===null)return; e.preventDefault();
    if(lenis)lenis.scrollTo(t,{offset:t&&t.getBoundingClientRect().top<0?1-nav.offsetHeight:0,duration:1.5}); else t?t.scrollIntoView():scrollTo(0,0);
    if(t){t.setAttribute('tabindex','-1');t.focus({preventScroll:true});}
    history.replaceState(null,'',id==='#top'?location.pathname:id);
  }));

  /* ================= the family's letter: opens on a tap on phones ================= */
  const letter=$('#letter'), letterBtn=$('#letterBtn'), letterMore=letterBtn.textContent;
  letterBtn.addEventListener('click',()=>{
    const open=letter.classList.toggle('open'); letterBtn.setAttribute('aria-expanded',open); letterBtn.textContent=open?letterBtn.dataset.less:letterMore;
    if(!open&&letter.getBoundingClientRect().top<0) lenis?lenis.scrollTo(letter,{offset:-100,duration:.7}):letter.scrollIntoView({block:'start'});
    setTimeout(()=>ST&&ST.refresh(),600);
  });

  /* ================= questions ================= */
  $$('.qa button').forEach(b=>b.addEventListener('click',()=>{
    const open=b.getAttribute('aria-expanded')!=='true'; b.setAttribute('aria-expanded',open); b.closest('.qa').classList.toggle('open',open);
    setTimeout(()=>ST&&ST.refresh(),600);
  }));

  /* ================= checklist ================= */
  $('#printList').addEventListener('click',()=>print());

  /* ================= call-back form: opens WhatsApp or email with the message written ================= */
  const form=$('#ask'), msg=$('.msg',form);
  form.addEventListener('submit',e=>{
    e.preventDefault(); let bad=null;
    ['name','phone','email'].forEach(n=>{const f=form.elements[n],ok=n==='phone'?f.value.replace(/\D/g,'').length>=10:n==='email'?/^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()):!!f.value.trim();f.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=f;});
    if(bad){msg.textContent={name:'Please add your name, so Magdalena knows who she’s calling.',phone:'Please add a phone number with the area code, so Magdalena can call you back.',email:'That email doesn’t look quite right. Please check it, or leave it blank.'}[bad.name];bad.focus();return;}
    const v=n=>form.elements[n].value.trim(), body=`Hi Magdalena, my name is ${v('name')}. Please call me at ${v('phone')}.${v('email')?` My email is ${v('email')}.`:''} This is about: ${v('who')}.${v('note')?' '+v('note'):''}`;
    const {wa,mail}=form.dataset;
    if(wa){open(`https://wa.me/${wa}?text=${encodeURIComponent(body)}`,'_blank','noopener');msg.textContent='WhatsApp is open with your message ready. Press send and Magdalena will call you back.';}
    else if(mail){location.href=`mailto:${mail}?subject=${encodeURIComponent('Please call me')}&body=${encodeURIComponent(body)}`;msg.textContent='Your email is open with the message ready. Press send and Magdalena will call you back.';}
    else if(form.dataset.tel)msg.textContent=`This form isn’t switched on yet, so nothing was sent. Please call Magdalena at ${form.dataset.tel}.`;
    else msg.textContent='Preview only: nothing was sent. Add Magdalena’s WhatsApp number or email in site.config.mjs to switch this form on.';
  });

  /* ================= map: our marker steps aside once someone starts using the map ================= */
  addEventListener('blur',()=>setTimeout(()=>{if(D.activeElement&&D.activeElement.tagName==='IFRAME')$('#mapBox').classList.add('touched');},0));

  /* ================= footer: more light in the aurora, more particles ================= */
  const fx=$('footer .footfx');
  if(fx){
    const a=D.createElement('div');a.className='aurora two';fx.insertBefore(a,fx.children[1]||null);
    for(let i=0;i<30;i++){const p=D.createElement('div');p.className='dot'+(i%3?'':' l');p.style.left=Math.random()*100+'%';p.style.animationDuration=(10+Math.random()*13).toFixed(1)+'s';p.style.animationDelay=(-Math.random()*20).toFixed(1)+'s';fx.appendChild(p);}
    $$('.dot',fx).forEach(p=>{p.style.setProperty('--dx',(Math.random()*120-60).toFixed(0)+'px');p.style.setProperty('--sy',-(Math.random()*420).toFixed(0));const z=(2.5+Math.random()*3.5).toFixed(1)+'px';p.style.width=p.style.height=z;});
  }
})();
