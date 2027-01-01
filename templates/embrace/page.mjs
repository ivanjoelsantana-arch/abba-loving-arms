// page.mjs: "The Embrace" template (style H). Markup only; all copy comes from site.config.mjs.
import { readFileSync } from 'node:fs';

const svg = readFileSync('../abba-logo-with-tagline-color-round-5.svg', 'utf8');
const round = d => d.replace(/-?\d+\.\d+/g, n => String(+(+n).toFixed(1)));
const paths = [...svg.matchAll(/<path fill="[^"]+" d="([^"]+)"/g)].map(m => round(m[1]));
if (paths.length !== 4) throw new Error(`expected 4 logo paths, found ${paths.length}`);
export const logo = { purple: paths[0], gold: paths[1], word: paths[2], tag: paths[3] };

// straight quotes -> typographic quotes, in text only (never inside tags or URLs)
const curl = t => t.split(/(<[^>]+>)/).map(p => p.startsWith('<') ? p : p
  .replace(/(^|[\s([])"/g, '$1\u201c').replace(/"/g, '\u201d')
  .replace(/(^|[\s([])'/g, '$1\u2018').replace(/'/g, '\u2019')).join('');
const smart = v => typeof v === 'string' ? (/^(https?:|#|')/.test(v) ? v : curl(v)) : Array.isArray(v) ? v.map(smart)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, ['font', 'disp', 'sans', 'contact'].includes(k) ? x : smart(x)])) : v;
const strip = s => s.replace(/<[^>]+>/g, '');
const attr = s => strip(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export const page = (raw) => {
  const s = smart(raw);
  const c = s.contact, mapQ = encodeURIComponent(c.address);
  const digits = c.phone.replace(/\D/g, '');
  const tel = digits ? `tel:+${digits.length === 10 ? '1' : ''}${digits}` : '';
  const wa = c.whatsapp ? `https://wa.me/${c.whatsapp.replace(/\D/g, '')}` : '';
  const ld = {
    '@context': 'https://schema.org', '@type': 'LocalBusiness', name: s.wm, description: s.meta.desc,
    founder: { '@type': 'Person', name: 'Magdalena Delgado' }, areaServed: s.areas.map(a => `${a}, Ontario`),
    address: { '@type': 'PostalAddress', streetAddress: 'Marshall Dr', addressLocality: 'Brampton', addressRegion: 'ON', postalCode: 'L6V 3C8', addressCountry: 'CA' },
    ...(c.phone && { telephone: c.phone }), ...(c.email && { email: c.email }), ...(s.siteUrl && { url: s.siteUrl }),
  };
  const mark = (cls = '') => `<svg class="mark ${cls}" viewBox="-258 -208 516 536" aria-hidden="true"><use href="#lg-purple" class="mk-p"/><use href="#lg-gold" class="mk-g"/></svg>`;
  let qn = 0;
  // animation libraries, stored with the site (templates/embrace/vendor): each row loads in order, rows load side by side
  const libs = [['_shared/gsap.min.js', '_shared/ScrollTrigger.min.js'], ['_shared/lenis.min.js']];

  return `<!DOCTYPE html>
<html lang="en-CA"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${s.meta.title}</title>
<meta name="description" content="${attr(s.meta.desc)}">
<meta name="theme-color" content="#1b0a2e">
<meta property="og:type" content="website"><meta property="og:site_name" content="${attr(s.wm)}"><meta property="og:title" content="${attr(s.meta.linkTitle)}">
${s.siteUrl ? `<link rel="canonical" href="${s.siteUrl}/"><meta property="og:url" content="${s.siteUrl}/">
` : ''}<meta property="og:description" content="${attr(s.meta.desc)}"><meta property="og:image" content="${s.siteUrl ? s.siteUrl + '/' : ''}assets/link-card.jpg">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${attr(s.meta.linkAlt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="assets/icon.svg">
<script>document.documentElement.classList.add('js','loading')</script>
${['jost-v20', 'goudy-v16', 'goudy-italic-v16'].map(f => `<link rel="preload" as="font" type="font/woff2" crossorigin href="_shared/fonts/${f}-latin.woff2">`).join('\n')}
${libs.flat().map(u => `<link rel="preload" as="script" href="${u}">`).join('\n')}
<link rel="preload" as="script" href="_shared/premium2.js"><link rel="preload" as="script" href="_shared/embrace.js">
<link rel="preload" as="image" href="assets/embrace.webp">
<link rel="stylesheet" href="_shared/premium2.css">
<link rel="stylesheet" href="_shared/embrace.css">
<style>:root{--disp:${s.disp};--sans:${s.sans}}</style>
<noscript><style>[data-reveal]{opacity:1;transform:none}</style></noscript>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head><body>

<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <path id="lg-purple" d="${logo.purple}"/><path id="lg-gold" d="${logo.gold}"/><path id="lg-word" d="${logo.word}"/><path id="lg-tag" d="${logo.tag}"/>
</defs></svg>

<a class="skip" href="#main">Skip to the page</a>

<nav id="nav" aria-label="Main">
  <a class="brand" href="#top" aria-label="${attr(s.wm)}, back to top">${mark()}<span>${s.wm}</span></a>
  <div class="nl">${s.nav.map(([t, h]) => `<a href="${h}">${t}</a>`).join('')}</div>
  <div class="nr"><a class="btn btn-sm" href="#contact" data-magnetic>${s.cta}</a>
  <button class="burger" id="menuBtn" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="menu"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>Menu</button></div>
</nav>

<!-- MENU: slides in from the right; sits outside the nav so the nav can hide without taking it along -->
<dialog class="menu" id="menu" aria-label="Menu" data-lenis-prevent>
  <div class="menu-p" id="menuP" tabindex="-1" autofocus>
    <div class="menu-t">${mark('light')}<button class="burger x" id="menuX" type="button"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>Close</button></div>
    <ul>${s.menu.map(([t, h], i) => `<li style="--i:${i}"><a href="${h}">${t}</a></li>`).join('')}</ul>
    <div class="menu-b"><a class="btn" href="#contact">${s.cta}</a>${tel ? `<p>Or call <a class="tel" href="${tel}">${c.phone}</a><span>${c.hours}</span></p>` : ''}</div>
  </div>
</dialog>

<main id="main">

<!-- HERO: loader, logo and heart-shaped photo all live on one canvas so they flow into each other -->
<section class="hero" id="top">
  <div class="hero-pin">
    <div class="bg hero-bg" aria-hidden="true"><img class="silk" src="assets/bg-silk-pearl.webp" alt=""><img class="halo" src="assets/bg-halo.webp" alt=""></div>
    <canvas id="embrace" role="img" aria-label="${attr(s.hero.alt)}"></canvas>
    <img class="hero-fallback" src="assets/embrace.webp" alt="${attr(s.hero.alt)}">
    <div class="load-words" aria-hidden="true">${s.loader.map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ')}</div>
    <button class="load-skip" type="button">Skip</button>
    <div class="hero-copy" id="heroCopy">
      <p class="eye hero-in" style="--i:0">${s.hero.eye}</p>
      <h1 class="hero-in" style="--i:1">${s.hero.h}</h1>
      <p class="lede hero-in" style="--i:2">${s.hero.p}</p>
      <div class="acts hero-in" style="--i:3"><a class="btn" href="#contact" data-magnetic>${s.cta}</a><a class="link" href="#visits">${s.hero.second}</a></div>
    </div>
    <div class="hero-cap" id="heroCap"><p>${s.hero.capK}</p><h2>${s.hero.capH}</h2></div>
  </div>
</section>

<!-- THE PHONE CALL -->
<section class="night problem" id="problem">
  <div class="bg" aria-hidden="true"><div class="hold"><img class="silk" src="assets/bg-silk-night.webp" alt="" loading="lazy" decoding="async"><img class="win" src="assets/bg-window.webp" alt="" loading="lazy" decoding="async"></div></div>
  <div class="wrap">
  <div class="lit" id="lit">${s.problem.lines.map(l => `<p>${l}</p>`).join('')}</div>
  <div class="stat" data-reveal><b>${s.problem.stat}</b><p>${s.problem.statText}<a href="${s.problem.statUrl}" target="_blank" rel="noopener">${s.problem.statSrc}</a></p></div>
</div></section>

<!-- WHY MOST HELP DOESN'T HELP -->
<section class="others" id="others">
  <div class="bg" aria-hidden="true"><img class="silk" src="assets/bg-silk-pearl.webp" alt="" loading="lazy" decoding="async" data-drift="-8,8"></div>
  <div class="wrap">
  <header class="sec-h"><h2 data-lines>${s.others.h}</h2><p data-reveal>${s.others.p}</p></header>
  <dl class="fails">${s.others.rows.map(([t, d]) => `<div data-reveal><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
</div></section>

<!-- MAGDALENA -->
<section class="story" id="magdalena">
  <div class="bg" aria-hidden="true"></div>
  <div class="wrap story-g">
  <figure class="arch" data-reveal><div class="plx"><img src="assets/magdalena.webp" alt="${attr(s.story.alt)}" width="1067" height="1067" loading="lazy"></div></figure>
  <div class="story-t">
    <h2 data-lines>${s.story.h}</h2>
    ${s.story.p.map(p => `<p data-reveal>${p}</p>`).join('')}
    <blockquote data-reveal><p>“${s.story.quote}”</p><cite>${s.story.sign}</cite></blockquote>
    <div class="name" data-reveal>${mark()}<div><h3>${s.story.nameK}</h3><p>${s.story.nameP}</p></div></div>
  </div>
</div>
<div class="wrap tagline"><p class="tag-n" data-reveal>${s.wm}</p><p class="tag-l" data-lines>${s.tagline}</p></div>
</section>

<!-- VISITS: sideways scroll on desktop, swipe on mobile -->
<section class="visits" id="visits"><div class="visits-pin" id="visitsPin"><div class="bg" aria-hidden="true"><img class="silk" src="assets/bg-silk-purple.webp" alt="" loading="lazy" decoding="async" id="visitSilk"></div><div class="track" id="track" tabindex="0" role="region" aria-label="${attr(s.visits.h)}" style="--n:${s.visits.items.length}">
  <header class="v-h"><h2>${s.visits.h}</h2><p>${s.visits.p}</p><span class="v-hint"><span class="only-d">${s.visits.hint}</span><span class="only-m">Swipe</span><svg viewBox="0 0 60 12" aria-hidden="true"><path d="M0 6h57M52 1l5 5-5 5"/></svg></span></header>
  ${s.visits.items.map(v => `<article class="v ${v.shape}"><div class="v-img"><img src="assets/${v.img}.webp" alt="${attr(v.alt)}" loading="lazy"></div><p class="v-t">${v.t}</p><h3>${v.h}</h3><p class="v-p">${v.p}</p></article>`).join('\n  ')}
</div></div></section>

<!-- NEVER FORGOTTEN -->
<section class="band">
  <div class="bg" aria-hidden="true"><img class="rel" src="assets/bg-relief-paper.webp" alt="" loading="lazy" decoding="async" data-drift="3,-3"></div>
  <div class="band-g">
  <figure class="hands" data-reveal><img src="assets/couple.webp" alt="${attr(s.band.alt)}" width="953" height="860" loading="lazy"></figure>
  <div class="band-t">
    <blockquote><h2 data-lines>${s.band.q}</h2><cite data-reveal>${s.band.by}</cite></blockquote>
    <h3 data-reveal>${s.band.h}</h3>
    <ul data-reveal>${s.band.list.map(l => `<li>${l}</li>`).join('')}</ul>
  </div>
</div></section>

<!-- HOW IT STARTS -->
<section class="start" id="start">
  <div class="bg" aria-hidden="true"><img class="rib" src="assets/bg-ribbon.svg" alt="" loading="lazy" decoding="async" data-drift="9,-9"></div>
  <div class="wrap">
  <div class="start-h"><header class="sec-h"><h2 data-lines>${s.start.h}</h2><p data-reveal>${s.start.p}</p></header>
  <figure class="judge" data-reveal><img src="assets/judge.webp" alt="${attr(s.start.alt)}" width="800" height="1000" loading="lazy"></figure></div>
  <div class="steps" id="steps">
    <svg class="thread" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 96C120 96 130 26 250 26S420 92 500 92S640 22 760 22S900 74 1000 60"/></svg>
    <ol>${s.start.steps.map(([t, d], i) => `<li data-reveal><span class="n">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
  </div>
  <div class="warn" data-reveal><h3>${s.start.warnH}</h3><p>${s.start.warnP}</p><a class="btn" href="#contact" data-magnetic>${s.cta}</a></div>
</div></section>

<!-- TESTIMONIALS -->
<section class="words" id="families">
  <div class="bg" aria-hidden="true"><img class="silk" src="assets/bg-silk-purple.webp" alt="" loading="lazy" decoding="async" data-drift="-8,8"></div>
  <div class="wrap">
  ${s.words.letters.map((l, i) => `<div class="told${i % 2 ? ' flip' : ''}">
    <div class="pull">${i ? '' : `<h2 data-lines>${s.words.h}</h2>`}${l.pull.map(t => `<figure data-reveal><blockquote>${t.q}</blockquote><figcaption>${t.n ? `<b>${t.n}</b>` : ''}${t.r}</figcaption></figure>`).join('')}</div>
    <div class="sheet note" data-reveal><article class="letter" aria-label="${attr(l.k)}">
      <p class="letter-k">${l.k}</p>
      <p>${l.p[0]}</p>
      <div class="rest" id="letter${i + 1}"><div>${l.p.slice(1).map(p => `<p>${p}</p>`).join('')}${l.close ? `<p class="close">${l.close}</p>` : ''}<p class="sign">${l.sign}</p>${l.place ? `<p class="from">${l.place}</p>` : ''}</div></div>
      <button type="button" class="link" aria-expanded="false" aria-controls="letter${i + 1}" data-less="${attr(s.words.less)}">${s.words.more}</button>
    </article></div>
  </div>`).join('\n  ')}${s.words.items.length ? `
  <div class="quotes">${s.words.items.map(t => `<figure data-reveal><blockquote>${t.q}</blockquote><figcaption><b>${t.n}</b>${t.r}</figcaption></figure>`).join('')}</div>` : ''}
</div></section>

<!-- OBJECTIONS -->
<section class="faq" id="questions">
  <div class="bg" aria-hidden="true"><div class="hold"><img class="silk" src="assets/bg-silk-pearl.webp" alt="" loading="lazy" decoding="async"></div></div>
  <div class="wrap faq-g">
  <header class="faq-h"><h2 data-lines>${s.faq.h}</h2><p data-reveal>${s.faq.p}</p><a class="link" href="#contact" data-reveal>Ask Magdalena something else</a></header>
  <div class="faq-l">${s.faq.groups.map(([g, qs]) => `<section class="fg"><h3>${g}</h3>${qs.map(([q, a]) => { qn++; const open = qn === 1; return `<div class="qa${open ? ' open' : ''}"><h4><button type="button" id="q${qn}" aria-expanded="${open}" aria-controls="a${qn}"><span>${q}</span><i aria-hidden="true"></i></button></h4><div class="ans" id="a${qn}" role="region" aria-labelledby="q${qn}"><div><p>${a}</p></div></div></div>`; }).join('')}</section>`).join('')}</div>
</div></section>

<!-- FREE CHECKLIST -->
<section class="check" id="checklist">
  <div class="bg" aria-hidden="true"><img class="silk" src="assets/bg-silk-night.webp" alt="" loading="lazy" decoding="async" data-drift="-8,8"></div>
  <div class="wrap check-g">
  <header><h2 data-lines>${s.checklist.h}</h2><p data-reveal>${s.checklist.p}</p><button class="btn btn-line" type="button" id="printList" data-reveal>${s.checklist.btn}</button></header>
  <div class="sheet" data-reveal><ol class="paper">${s.checklist.items.map(([q, n], i) => `<li><label><input type="checkbox"><span><b>${q}</b>${n ? `<small>${n}</small>` : ''}</span></label></li>`).join('')}</ol></div>
</div></section>

<!-- CONTACT -->
<section class="contact" id="contact">
  <div class="bg" aria-hidden="true"><img class="rel" src="assets/bg-relief-velvet.webp" alt="" loading="lazy" decoding="async" data-drift="4,-4"></div>
  <div class="wrap contact-g">
  <div class="contact-t">
    <h2 data-lines>${s.close.h}</h2>
    <p data-reveal>${s.close.p}</p>
    <div class="lines" data-reveal>
      ${tel ? `<a class="big" href="${tel}">${c.phone}</a>` : `<span class="big todo">Phone number goes here</span>`}
      ${wa ? `<a href="${wa}" target="_blank" rel="noopener">Message on WhatsApp</a>` : ''}
      ${c.email ? `<a href="mailto:${c.email}">${c.email}</a>` : ''}
      <span>${c.hours}</span>
    </div>
    <p class="ps" data-reveal>${s.close.ps}</p>
  </div>
  <form id="ask" class="ask" data-wa="${c.whatsapp.replace(/\D/g, '')}" data-mail="${attr(c.email)}" data-tel="${attr(c.phone)}" novalidate>
    <div class="f"><label for="fn">Your name</label><input id="fn" name="name" autocomplete="name" required></div>
    <div class="f"><label for="fp">Your phone number</label><input id="fp" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
    <div class="f"><label for="fe">Your email <em>Optional</em></label><input id="fe" name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false"></div>
    <fieldset class="f"><legend>Who would Magdalena be visiting?</legend><div class="pick">${['My mom', 'My dad', 'Both', 'Someone else'].map((o, i) => `<label><input type="radio" name="who" value="${o}"${i ? '' : ' checked'}><span>${o}</span></label>`).join('')}</div></fieldset>
    <div class="f"><label for="fm">What should she know first? <em>Optional</em></label><textarea id="fm" name="note" rows="3"></textarea></div>
    <button class="btn" type="submit">${s.close.btn}</button>
    <p class="msg" role="status" aria-live="polite">${wa ? 'WhatsApp opens with your message written. You just press send.' : ''}</p>
  </form>
</div></section>

<!-- MAP -->
<section class="place" id="map">
  <div class="map" id="mapBox">
    <iframe title="Map showing ${attr(c.address)}" src="https://www.google.com/maps?q=${mapQ}&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    <div class="tint" aria-hidden="true"></div><div class="fade" aria-hidden="true"></div>
    <div class="pin-h" aria-hidden="true"><i></i><i></i><svg class="light" viewBox="-60 -150 120 154">
      <path class="pin-b" d="M0 1C-5-9-14-16-15-28C-16-40-27-45-36.8-55.2A52 52 0 1 1 36.8-55.2C27-45 16-40 15-28C14-16 5-9 0 1Z"/>
      <g transform="translate(0 -92) scale(.147) translate(0 -48)"><use href="#lg-purple" class="mk-p"/><use href="#lg-gold" class="mk-g"/></g></svg></div>
  </div>
  <div class="place-c" data-reveal>
    <h2>${s.place.h}</h2>
    <p class="towns">${s.areaList}</p>
    <address>Marshall Dr<br>Brampton, ON L6V 3C8<br>Canada</address>
    <p>${s.place.p}</p>
    <a class="link" href="https://www.google.com/maps/dir/?api=1&destination=${mapQ}" target="_blank" rel="noopener">Get directions</a>
  </div>
</section>

</main>

<footer><div class="wrap foot">
  <svg class="foot-logo" viewBox="-258 -208 516 594" role="img" aria-label="${attr(s.wm)}, companionship for seniors"><use href="#lg-purple" class="mk-p"/><use href="#lg-gold" class="mk-g"/><use href="#lg-word" class="mk-p"/><use href="#lg-tag" class="mk-p"/></svg>
  <p class="foot-line">${s.tagline}</p>
  <div class="foot-n">${s.nav.map(([t, h]) => `<a href="${h}">${t}</a>`).join('')}<a href="#contact">Contact</a></div>
  <p class="foot-c">&copy; <time id="year">${new Date().getFullYear()}</time> ${s.wm}. <span>${s.areaList}, Ontario.</span></p>
  ${s.credit ? `<p class="foot-by">Designed by <a href="${s.credit.url}" target="_blank" rel="noopener">${s.credit.name}</a></p>` : ''}
</div></footer>

<a class="stick btn" id="stick" href="${tel || '#contact'}">${tel ? s.ctaCall : s.cta}</a>

<script>
/* Starts the page. The animation libraries get 4 seconds; after that the page starts without them.
   A script that fails to download is retried, and if the page still can't run, a simple version of it is shown. */
(function(){
  var yr=document.getElementById('year');yr.textContent=Math.max(+yr.textContent,new Date().getFullYear());  /* the copyright year follows the calendar, and never goes backwards */
  var r=document.documentElement,begun=false,waiting=0;
  function load(src,ok,no,max,n){
    var s=document.createElement('script');n=n||0;s.src=n?src+(src.indexOf('?')<0?'?':'&')+'r='+n:src;
    s.onload=ok;s.onerror=function(){if(n<max)setTimeout(function(){load(src,ok,no,max,n+1);},400*(n+1));else no();};document.body.appendChild(s);
  }
  function plain(){if(r.dataset.hero)return;r.classList.remove('js','loading','lit-up');r.classList.add('plain');}
  function hero(){load("_shared/embrace.js",function(){},plain,3);}
  function begin(){if(begun)return;begun=true;load("_shared/premium2.js",hero,hero,2);}
  function need(){var over=false;waiting++;return function(){if(over)return;over=true;if(!--waiting)begin();};}
  var got=need();
  ${JSON.stringify(libs)}.forEach(function(chain){var end=need();(function next(i){i<chain.length?load(chain[i],function(){next(i+1);},end,2):end();})(0);});
  got();
  setTimeout(begin,4000);setTimeout(plain,15000);
})();
</script>
</body></html>`;
};
