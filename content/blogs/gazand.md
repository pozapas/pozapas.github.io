---
draft: false
title: "Gazand: From Crash Records to Crash Scenes"
date: 2026-11-30
lastmod: 2026-12-01
author: "Amir Rafe"
tags:
  - Transportation Safety
  - Crash Reconstruction
  - Sun Glare
  - Hydroplaning
  - Work Zones
  - 3D Visualization
  - Texas
image: "/images/gazand/thumb.jpg"
og_image: "/images/gazand/og.jpg"
hide_lead: true
description: "Gazand is a crash reconstruction engine. It rebuilds every crash in a dataset as a 3D scene on its own road, under the light and weather of that minute, with a diagram drawn to scale. Its first case study is Texas, 2017 to 2025."
---

{{< rawhtml >}}
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,700&display=swap">
<style>
.gz-lock{display:inline-flex;align-items:center;gap:.5em;text-decoration:none}
.gz-lock img{width:1.45em;height:1.45em;border-radius:.32em;flex:none}
.gz-wm{--wm-up:#111315;--wm-dn:#00a892;--wm-line:#111315;--wm-sun:#ffc857;position:relative;display:inline-block;padding-right:.34em;font-family:"Google Sans Flex",system-ui,sans-serif;font-weight:720;line-height:1;letter-spacing:.17em;white-space:nowrap}
.gz-wm .up{display:block;color:var(--wm-up);clip-path:inset(-20% -10% 43.5% -10%)}
.gz-wm .dn{position:absolute;left:0;top:0;color:var(--wm-dn);clip-path:inset(62% -10% -20% -10%)}
.gz-wm::after{content:"";position:absolute;left:-.12em;right:0;top:59.2%;height:max(1px,.035em);background:var(--wm-line);opacity:.22}
.gz-wm i{position:absolute;right:.03em;top:59.2%;width:.26em;height:.26em;margin-top:-.2em;border-radius:50%;background:var(--wm-sun);box-shadow:0 0 .45em #ffc857b3}
.gzp .gz-brand{display:block;margin:0 0 18px;font-size:26px}
.gzp{--ink:#1c2a38;--ink2:#4a5866;--mute:#7b8794;--line:#dde3e9;--ember:#e8762b;--ember-d:#b4531a;--sky:#1565a7;--rain:#2b7fae;--paper:#fbfaf7}
.gzp *{box-sizing:border-box}
.gzp p,.gzp .lede,.gzp figure figcaption{max-width:none!important}
.article-header{max-width:none}
.article-header .article-description{max-width:none}
.gzp .lede{font-size:19px;line-height:1.65;color:var(--ink);max-width:760px}
.gzp h2{scroll-margin-top:90px}
.gzp .eyebrow{display:block;font:600 12px/1 "Roboto",system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--ember-d);margin:3.2em 0 -1.4em}
/* hero */
.gzp .hero{position:relative;margin:4px 0 30px;border-radius:16px;overflow:hidden;background:#0c131c;box-shadow:0 30px 60px -30px rgba(8,16,28,.7)}
.gzp .hero-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:3px}
.gzp .hero figure{position:relative;margin:0;aspect-ratio:4/3;overflow:hidden}
.gzp .hero img{width:100%;height:100%;object-fit:cover;display:block;max-width:none;transform:scale(1.04)}
.gzp .hero figure:first-child img{object-position:40% 50%}
.gzp .hero figure:last-child img{object-position:45% 50%}
@media (prefers-reduced-motion:no-preference){.gzp .hero img{animation:gzp-drift 18s ease-in-out infinite alternate}.gzp .hero figure:nth-child(2) img{animation-delay:-6s}.gzp .hero figure:last-child img{animation-delay:-12s}}
@keyframes gzp-drift{from{transform:scale(1.04)}to{transform:scale(1.12) translate(-1.5%,-1%)}}
.gzp .hero figcaption{position:absolute;left:16px;bottom:14px;font:600 11px/1 "Roboto",system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#fff;padding:7px 11px;border-radius:999px;background:rgba(10,18,28,.55);border:1px solid rgba(255,255,255,.28);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.gzp .hero figcaption i{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:8px;vertical-align:0;font-style:normal}
.gzp .hero-cta{position:absolute;right:16px;bottom:12px;display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 16px;border-radius:999px;background:#fff;color:var(--ink);font:600 13.5px/1 "Roboto",system-ui,sans-serif;text-decoration:none;box-shadow:0 10px 24px -10px rgba(0,0,0,.6);transition:transform .2s ease,background-color .2s ease,color .2s ease}
.gzp .hero-cta:hover,.gzp .hero-cta:focus-visible{background:var(--ember);color:#fff;transform:translateY(-1px)}
.gzp .name-note{font-size:14px;color:var(--mute);margin-top:-6px}
/* stats */
.gzp .stats{list-style:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin:34px 0 8px;padding:0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);max-width:none}
.gzp .stats li{padding:18px 16px 16px;border-left:1px solid var(--line)}
.gzp .stats li:first-child{border-left:0;padding-left:0}
.gzp .stats strong{display:block;font:600 30px/1.05 "Roboto",system-ui,sans-serif;color:var(--ink);letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.gzp .stats span{display:block;margin-top:6px;font-size:13.5px;line-height:1.4;color:var(--ink2)}
/* figures */
.gzp figure.fig{margin:30px 0 34px;padding:22px 22px 16px;border:1px solid var(--line);border-radius:14px;background:var(--paper)}
.gzp figure.fig svg{display:block;width:100%;height:auto;overflow:visible}
.gzp figure.fig figcaption,.gzp figure.pair figcaption{margin-top:12px;font-size:14px;line-height:1.55;color:var(--ink2);max-width:740px}
.gzp figure.fig figcaption b,.gzp figure.pair figcaption b{color:var(--ink);font-weight:600}
.gzp svg text{font-family:"Roboto",system-ui,sans-serif}
.gzp .t-ax{font-size:12px;fill:var(--ink2)}
.gzp .t-sm{font-size:11px;fill:var(--mute)}
.gzp .t-lb{font-size:13px;font-weight:600;fill:var(--ink)}
.gzp .t-em{font-size:13px;font-weight:600;fill:var(--ember-d)}
/* photo pairs */
.gzp figure.pair{margin:30px 0 34px}
.gzp .pair-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.gzp .pair-grid > div{position:relative;border-radius:12px;overflow:hidden;background:#0c131c;aspect-ratio:16/10}
.gzp .pair-grid img{width:100%;height:100%;object-fit:cover;display:block;max-width:none}
.gzp .pair-grid span{position:absolute;left:12px;top:12px;font:600 10.5px/1 "Roboto",system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#fff;padding:6px 9px;border-radius:999px;background:rgba(10,18,28,.55);border:1px solid rgba(255,255,255,.25)}
/* record to scene */
.gzp .record{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin:4px 0 22px;padding:0;list-style:none;max-width:none}
.gzp .record li{font:500 12.5px/1 "Roboto",system-ui,sans-serif;color:var(--ink);padding:8px 11px;border-radius:8px;background:#fff;border:1px solid var(--line);box-shadow:0 1px 0 rgba(16,42,62,.04)}
.gzp .record li.k{background:transparent;border:0;box-shadow:none;padding-left:0;font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:11px;color:var(--mute)}
.gzp .record li.narr{font-style:italic;color:var(--ink2)}
.gzp ol.flow{list-style:none;counter-reset:st;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:0;padding:0;max-width:none;position:relative}
.gzp ol.flow li{counter-increment:st;position:relative;padding:16px 16px 15px;border-radius:12px;background:#fff;border:1px solid var(--line);opacity:0;transform:translateY(10px);transition:opacity .6s ease,transform .6s ease,border-color .3s ease}
.gzp .is-in ol.flow li{opacity:1;transform:none}
.gzp .is-in ol.flow li:nth-child(2){transition-delay:.12s}.gzp .is-in ol.flow li:nth-child(3){transition-delay:.24s}
.gzp .is-in ol.flow li:nth-child(4){transition-delay:.36s}.gzp .is-in ol.flow li:nth-child(5){transition-delay:.48s}.gzp .is-in ol.flow li:nth-child(6){transition-delay:.6s}
.gzp ol.flow li::before{content:counter(st,decimal-leading-zero);display:block;font:700 11px/1 "Roboto",system-ui,sans-serif;letter-spacing:.14em;color:var(--ember-d);margin-bottom:9px}
.gzp ol.flow li::after{content:"";position:absolute;left:16px;right:16px;top:0;height:2px;border-radius:2px;background:linear-gradient(90deg,var(--ember),rgba(232,118,43,0));transform:scaleX(0);transform-origin:left;opacity:.9}
@media (prefers-reduced-motion:no-preference){.gzp .is-in ol.flow li::after{animation:gzp-pulse 6s ease-in-out infinite}
.gzp .is-in ol.flow li:nth-child(2)::after{animation-delay:1s}.gzp .is-in ol.flow li:nth-child(3)::after{animation-delay:2s}.gzp .is-in ol.flow li:nth-child(4)::after{animation-delay:3s}.gzp .is-in ol.flow li:nth-child(5)::after{animation-delay:4s}.gzp .is-in ol.flow li:nth-child(6)::after{animation-delay:5s}}
@keyframes gzp-pulse{0%{transform:scaleX(0);opacity:1}14%{transform:scaleX(1);opacity:1}30%,100%{transform:scaleX(1);opacity:0}}
.gzp ol.flow h4{margin:0 0 5px;font:600 15.5px/1.25 "Raleway",system-ui,sans-serif;color:var(--ink)}
.gzp ol.flow p{margin:0;font-size:14px;line-height:1.55;color:var(--ink2)}
.gzp .flow-out{display:flex;align-items:center;gap:12px;margin:16px 0 0;font:600 13px/1.3 "Roboto",system-ui,sans-serif;color:var(--ink)}
.gzp .flow-out::before{content:"";flex:none;width:28px;height:2px;background:var(--ember)}
/* views */
.gzp .views{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:18px 0 6px;max-width:none}
.gzp .views div{padding:14px 15px;border-left:3px solid var(--ember);background:var(--paper);border-radius:0 10px 10px 0}
.gzp .views b{display:block;font:600 14px/1.3 "Raleway",system-ui,sans-serif;color:var(--ink);margin-bottom:4px}
.gzp .views span{font-size:13.5px;line-height:1.5;color:var(--ink2)}
/* engine stack */
.gzp .stack{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:0;align-items:stretch;margin:0;max-width:none}
.gzp .stack section{position:relative;padding:16px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.gzp .stack section.core{background:#16212d;border-color:#16212d;color:#e9eef3;margin:0 18px}
.gzp .stack section:not(.core)::after{content:"";position:absolute;top:50%;width:18px;height:2px;background:repeating-linear-gradient(90deg,var(--ember) 0 5px,transparent 5px 8px)}
.gzp .stack section:first-child::after{right:-19px}
.gzp .stack section:last-child::after{left:-19px}
@media (prefers-reduced-motion:no-preference){.gzp .is-in .stack section:not(.core)::after{animation:gzp-dash .9s linear infinite}}
@keyframes gzp-dash{to{background-position:8px 0}}
.gzp .stack h4{margin:0 0 10px;font:700 11px/1 "Roboto",system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}
.gzp .stack .core h4{color:#ffb98a}
.gzp .stack ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}
.gzp .stack li{font-size:13.5px;line-height:1.35;padding:8px 10px;border-radius:8px;background:var(--paper);border:1px solid var(--line);color:var(--ink)}
.gzp .stack .core li{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12);color:#e9eef3}
.gzp .stack li.on{border-color:rgba(232,118,43,.55);background:#fdf3ea}
.gzp .stack li.on::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--ember);margin-right:8px;vertical-align:1px}
.gzp .stack li.next{border-style:dashed;color:var(--ink2);background:transparent}
/* notes */
.gzp .notes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:18px 0 0;max-width:none;padding:0;list-style:none}
.gzp .notes li{padding:14px 16px;border-radius:12px;border:1px solid var(--line);background:#fff;font-size:14.5px;line-height:1.55;color:var(--ink2)}
.gzp .notes b{color:var(--ink);font-weight:600}
/* closing */
.gzp .cta{margin:46px 0 10px;padding:30px 30px 28px;border-radius:16px;color:#e9eef3;background:radial-gradient(120% 140% at 85% 0%,#5a2c14 0%,#1a2531 46%,#101820 100%);position:relative;overflow:hidden}
.gzp .cta::before{content:"";position:absolute;right:-60px;top:-80px;width:280px;height:280px;border-radius:50%;background:radial-gradient(circle,rgba(255,196,130,.55),rgba(255,160,80,0) 65%)}
.gzp .cta h3{position:relative;margin:0 0 8px;color:#fff;font-size:24px}
.gzp .cta p{position:relative;margin:0 0 18px;color:#c9d4de;max-width:600px}
.gzp .cta a{position:relative;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border-radius:10px;background:var(--ember);color:#fff;font:600 14.5px/1 "Roboto",system-ui,sans-serif;text-decoration:none;transition:background-color .2s ease,transform .2s ease}
.gzp .cta a:hover,.gzp .cta a:focus-visible{background:#ff8c3f;transform:translateY(-1px)}
.gzp .credits{margin-top:30px;padding-top:16px;border-top:1px solid var(--line);font-size:13px;line-height:1.6;color:var(--mute);max-width:none}
.gzp .credits b{color:var(--ink2);font-weight:600}
.gzp a:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}
/* svg motion, gated on view and on reduced motion */
.gzp .draw{stroke-dasharray:var(--len,900);stroke-dashoffset:var(--len,900);transition:stroke-dashoffset 1.8s cubic-bezier(.3,.1,.2,1)}
.gzp .is-in .draw{stroke-dashoffset:0}
.gzp .rise{opacity:0;transform:translateY(6px);transition:opacity .7s ease,transform .7s ease}
.gzp .is-in .rise{opacity:1;transform:none}
.gzp .is-in .d1{transition-delay:.5s}.gzp .is-in .d2{transition-delay:1.1s}.gzp .is-in .d3{transition-delay:1.7s}
@media (prefers-reduced-motion:reduce){.gzp .draw{stroke-dashoffset:0;transition:none}.gzp .rise,.gzp ol.flow li{opacity:1;transform:none;transition:none}}
@media (max-width:760px){
  .gzp .lede{font-size:17px}
  .gzp .hero-grid{grid-template-columns:1fr}
  .gzp .hero figure{aspect-ratio:16/9}
  .gzp .hero-cta{position:static;margin:12px;display:flex;justify-content:center}
  .gzp .stats{grid-template-columns:repeat(2,minmax(0,1fr))}
  .gzp .stats li:nth-child(3){border-left:0;padding-left:0}
  .gzp .stats li:nth-child(n+3){border-top:1px solid var(--line)}
  .gzp .stats strong{font-size:25px}
  .gzp figure.fig{padding:14px 12px 12px;margin-left:-4px;margin-right:-4px}
  .gzp ol.flow{grid-template-columns:1fr}
  .gzp .views,.gzp .notes{grid-template-columns:1fr}
  .gzp .pair-grid{grid-template-columns:1fr}
  .gzp .stack{grid-template-columns:1fr;gap:18px}
  .gzp .stack section.core{margin:0}
  .gzp .stack section:not(.core)::after{display:none}
  .gzp .cta{padding:24px 20px}
}
.gzp .swipe{display:none}
@media (max-width:760px){
  .gzp .svgwrap{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 -12px;padding:0 12px 6px;scrollbar-width:thin}
  .gzp .svgwrap svg{min-width:620px}
  .gzp .swipe{display:block;margin:6px 0 0;font:600 11px/1 "Roboto",system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
}
/* synced with gazand.app/story */
.gzp .lensgo{margin:-.2em 0 1.2em}
.gzp .lensgo a{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:999px;border:1px solid var(--line);font:600 13.5px/1 "Roboto",system-ui,sans-serif;text-decoration:none;color:var(--ink);background:#fff;transition:border-color .2s ease,background-color .2s ease,transform .25s ease}
.gzp .lensgo a:hover{border-color:var(--ember);background:#fdf3ea;transform:translateY(-1px)}
.gzp .lensgo a span{color:var(--ember-d)}
.gzp .lenses{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:30px 0 10px}
.gzp .lens-card{display:flex;flex-direction:column;border-radius:16px;overflow:hidden;color:#fff!important;text-decoration:none!important;background:#121b25;box-shadow:0 24px 40px -28px rgba(8,16,28,.8);transition:transform .4s cubic-bezier(.16,1,.3,1),box-shadow .4s ease}
.gzp .lens-card .lc-img{display:block;aspect-ratio:16/9;overflow:hidden;background:#0b1118}
.gzp .lens-card img{display:block;width:100%;height:100%;object-fit:cover;max-width:none;transition:transform .9s cubic-bezier(.16,1,.3,1)}
.gzp .lens-card .lc-body{display:flex;flex-direction:column;padding:16px 18px 18px;border-top:2px solid var(--c)}
.gzp .lens-card:hover{transform:translateY(-4px)}
.gzp .lens-card:hover img{transform:scale(1.06)}
.gzp .lc-t{display:flex;align-items:center;gap:8px;font:600 11.5px/1 "Roboto",system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase}
.gzp .lc-t i{width:8px;height:8px;border-radius:50%;background:var(--c)}
.gzp .lc-n{margin-top:10px;font:700 26px/1.05 "Raleway",system-ui,sans-serif;color:#fff}
.gzp .lc-d{margin-top:6px;font-size:14.5px;line-height:1.45;color:#d3dbe3}
.gzp .lc-go{margin-top:14px;font:600 13.5px/1 "Roboto",system-ui,sans-serif;color:var(--c)}
.gzp .acc{display:flex;flex-direction:column;gap:10px;margin:18px 0 6px}
.gzp .acc details{border:1px solid var(--line);border-radius:12px;background:#fff}
.gzp .acc details[open]{box-shadow:0 10px 24px -18px rgba(13,18,26,.4)}
.gzp .acc summary{display:flex;align-items:center;gap:12px;padding:16px 18px;cursor:pointer;list-style:none;font:600 15.5px/1.3 "Roboto",system-ui,sans-serif;color:var(--ink)}
.gzp .acc summary::-webkit-details-marker{display:none}
.gzp .acc summary::after{content:"";margin-left:auto;width:9px;height:9px;border-right:2px solid var(--mute);border-bottom:2px solid var(--mute);transform:rotate(45deg) translateY(-3px);transition:transform .3s ease}
.gzp .acc details[open] summary::after{transform:rotate(-135deg) translateY(-1px)}
.gzp .acc-k{flex:none;width:10px;height:10px;border-radius:50%;background:var(--c)}
.gzp .acc-b{padding:0 18px 6px 40px;font-size:16px;line-height:1.65;color:var(--ink2)}
@media (max-width:760px){.gzp .lenses{grid-template-columns:1fr}.gzp .acc-b{padding-left:18px}}
</style>

<div class="gzp">

<a class="gz-brand" href="https://gazand.app/" target="_blank" rel="noopener"><span class="gz-lock" role="img" aria-label="Gazand, open the app"><img src="/images/gazand/icon.svg" alt=""><span class="gz-wm" aria-hidden="true"><span class="up">GAZAND</span><span class="dn">GAZAND</span><i></i></span></span></a>

<div class="hero">
  <div class="hero-grid">
    <figure><img src="/images/gazand/glare-scene.webp" alt="A rebuilt intersection crash at sunset: two vehicles on a Texas road, with the low sun hazing the sky ahead" width="1600" height="746"><figcaption><i style="background:#ffb070"></i>Sun glare</figcaption></figure>
    <figure><img src="/images/gazand/hydro-scene.webp" alt="A rebuilt hydroplaning crash: an SUV losing grip on a wet divided highway in the rain, with spray behind it" width="1600" height="684"><figcaption><i style="background:#8cc8ef"></i>Hydroplaning</figcaption></figure>
    <figure><img src="/images/gazand/wz-scene.webp" alt="A rebuilt work zone crash: a line of trucks and a pickup stopped at a lane closure, with barricades and a worker ahead" width="1600" height="742"><figcaption><i style="background:#f2a541"></i>Work zones</figcaption></figure>
  </div>
  <a class="hero-cta" href="https://gazand.app/" target="_blank" rel="noopener">Open Gazand <span aria-hidden="true">&#8599;</span></a>
</div>

<p class="lede">A crash record is a row: a date, a time, a place, a handful of codes, and a few lines written by the officer at the scene. A state collects hundreds of thousands of them every year. Safety analysis usually reads them as counts on a map or bars in a chart. What the rows rarely give back is the crash itself: where each vehicle was, what the driver could see, and what the road and the sky were doing at that minute.</p>

<p><strong>Gazand is an engine built to give that back.</strong> It reads a crash dataset and rebuilds each crash as a scene: the road as it is built, the vehicles and their paths, the sun or the rain at that minute, and the analysis that goes with it. You can watch a crash from above, sit in the driver's seat, or read it as a diagram. Then you can step back to the map and see the same crash among thousands of others.</p>

<p class="name-note">The name is Persian: <em>gazand</em> (گزند) means harm.</p>



<ul class="stats" data-count>
  <li><strong>1</strong><span>engine for any crash dataset</span></li>
  <li><strong data-to="6">6</strong><span>stages from a crash record to a scene</span></li>
  <li><strong data-to="3">3</strong><span>views of every crash: scene, driver, diagram</span></li>
  <li><strong data-to="3">3</strong><span>use cases so far: sun glare, hydroplaning and work zones</span></li>
</ul>

<span class="eyebrow">The gap</span>
<h2>Why a scene, and not another chart</h2>

<p>Crash analysis today happens at two ends. At one end, a reconstruction expert spends days on a single crash and produces a detailed, defensible account of it. At the other, analytics platforms summarize thousands of crashes as rates, hot spots and trends, but cannot show any one of them. Between the two ends there is little: a safety engineer who finds a cluster of crashes on a corridor has no quick way to see what happened in each one.</p>

<figure class="fig" data-reveal>
<div class="svgwrap"><svg viewBox="0 0 720 300" role="img" aria-labelledby="g1t g1d">
  <title id="g1t">Where Gazand sits</title>
  <desc id="g1d">A chart with the number of crashes in one analysis on the horizontal axis, from one to one hundred thousand, and the detail per crash on the vertical axis. Crash reconstruction sits at high detail and one to ten crashes. Crash analytics sits at low detail and one thousand to one hundred thousand crashes. Gazand spans the chart just below reconstruction: a 3D scene for every crash, at every scale.</desc>
  <defs>
    <linearGradient id="g1band" x1="0" x2="1"><stop offset="0" stop-color="#e8762b" stop-opacity=".22"/><stop offset="1" stop-color="#e8762b" stop-opacity=".5"/></linearGradient>
  </defs>
  <g stroke="#c9d1d9" stroke-width="1">
    <line x1="80" y1="250" x2="690" y2="250"/><line x1="80" y1="250" x2="80" y2="24"/>
    <g stroke-dasharray="2 4" stroke="#e1e6eb"><line x1="202" y1="250" x2="202" y2="30"/><line x1="324" y1="250" x2="324" y2="30"/><line x1="446" y1="250" x2="446" y2="30"/><line x1="568" y1="250" x2="568" y2="30"/></g>
  </g>
  <g class="t-ax" text-anchor="middle">
    <text x="80" y="270">1</text><text x="202" y="270">10</text><text x="324" y="270">100</text><text x="446" y="270">1,000</text><text x="568" y="270">10,000</text><text x="690" y="270">100,000</text>
    <text x="385" y="292" class="t-sm">Crashes in one analysis</text>
  </g>
  <text class="t-sm" transform="translate(30 140) rotate(-90)" text-anchor="middle">Detail per crash</text>
  <text class="t-sm" x="72" y="44" text-anchor="end">high</text><text class="t-sm" x="72" y="244" text-anchor="end">low</text>
  <g class="rise">
    <rect x="94" y="34" width="150" height="56" rx="12" fill="#eef3f8" stroke="#a9bccd"/>
    <text class="t-lb" x="169" y="58" text-anchor="middle">Reconstruction</text>
    <text class="t-sm" x="169" y="77" text-anchor="middle">one crash, by an expert</text>
  </g>
  <g class="rise d1">
    <rect x="452" y="176" width="226" height="56" rx="12" fill="#eef3f8" stroke="#a9bccd"/>
    <text class="t-lb" x="565" y="200" text-anchor="middle">Crash analytics</text>
    <text class="t-sm" x="565" y="219" text-anchor="middle">thousands, as counts and rates</text>
  </g>
  <rect class="rise d2" x="90" y="104" width="592" height="40" rx="20" fill="url(#g1band)" stroke="#e8762b" stroke-opacity=".6"/>
  <path class="draw d2" style="--len:600" d="M110 124 H662" stroke="#c4561a" stroke-width="2" fill="none" stroke-linecap="round"/>
  <g class="rise d3">
    <circle cx="662" cy="124" r="5" fill="#c4561a"/>
    <text class="t-em" x="386" y="129" text-anchor="middle" style="paint-order:stroke;stroke:#fbfaf7;stroke-width:5px">Gazand: a 3D scene for every crash, at the scale of a dataset</text>
  </g>
</svg></div>
<p class="swipe" aria-hidden="true">Swipe to see the whole figure &#8594;</p>
<figcaption><b>Figure 1.</b> Gazand fills the space between the two. Each crash becomes a 3D scene with its own analysis, though not a forensic reconstruction, and this happens across a whole dataset, so an analyst can move between a pattern and the crashes inside it.</figcaption>
</figure>

<span class="eyebrow">The engine</span>
<h2>From a row to a scene</h2>

<p>Gazand starts from what a crash record already holds. Coded fields give the time, place, manner of collision, lighting, surface and weather. The officer's account adds what the codes leave out: which vehicle turned, which lane it was in, what it struck and where it stopped. The engine brings these together with the road and the environment, and builds the crash in six stages.</p>

<ul class="record" aria-label="What one crash record holds">
  <li class="k">One record</li><li>Date &amp; time</li><li>Location</li><li>Manner of collision</li><li>Light</li><li>Surface</li><li>Weather</li><li>Vehicles &amp; people</li><li class="narr">&ldquo;Officer's account&rdquo;</li>
</ul>

<figure class="fig" data-reveal style="background:#fff">
<ol class="flow">
  <li><h4>Read the record</h4><p>Codes and the officer's account become a structured script: who moved where, in which lane, how they collided and where they came to rest.</p></li>
  <li><h4>Place it on the road</h4><p>The crash is matched to the right road, carriageway and direction of travel, not only to a point on a map.</p></li>
  <li><h4>Build the road</h4><p>Lanes, medians, turn bays, markings, signals, signs and terrain come from state road inventories and open map data.</p></li>
  <li><h4>Set the sky</h4><p>The sun is placed for that exact minute and place. For wet-weather crashes, the rain of that hour comes from the nearest weather station.</p></li>
  <li><h4>Move and collide</h4><p>Vehicles follow drivable paths into the collision, then slide to rest within physical limits.</p></li>
  <li><h4>Check and explain</h4><p>Each scene is tested against its own record and for physical plausibility, and it carries a confidence label that says how sure it is.</p></li>
</ol>
<p class="flow-out">A replayable 3D scene and an analysis notebook, for every crash in the dataset.</p>
<figcaption><b>Figure 2.</b> The six stages, in outline. Each stage writes down what it assumed, so the notebook can show which inputs were measured and which were defaults.</figcaption>
</figure>

<p>Each crash opens in three views that share one clock:</p>
<div class="views">
  <div><b>Scene</b><span>The crash from above, on its real road, with a timeline you can scrub second by second.</span></div>
  <div><b>Driver</b><span>The view from the driver's seat, including what the sun or the rain did to it.</span></div>
  <div><b>Diagram</b><span>A clean plan view in the form a crash report would use, with paths, impact and rest.</span></div>
</div>

<span class="eyebrow">First case study</span>
<h2>Texas, 2017 to 2025</h2>

<p>The first application of Gazand reads the crash records of the Texas Department of Transportation (CRIS) for 2017 to 2025. Each use case is a subset of those records, chosen for one research question and rebuilt by the same engine with a lens of its own. Together they hold more than 150,000 crashes, and the map opens every one of them.</p>

<div class="lenses" aria-label="The use cases of the Texas case study">
  <a class="lens-card" href="https://gazand.app/" target="_blank" rel="noopener" style="--c:#ffb070">
    <span class="lc-img"><img src="/images/gazand/glare-scene.webp" alt="" width="1600" height="746" loading="lazy"></span>
    <span class="lc-body">
    <span class="lc-t"><i></i>Sun glare</span>
    <span class="lc-n">24,778 crashes</span>
    <span class="lc-d">Each scene lit by the sun of its own minute.</span>
    <span class="lc-go">Open the lens <span aria-hidden="true">&#8594;</span></span>
    </span>
  </a>
  <a class="lens-card" href="https://gazand.app/#lens=hydro" target="_blank" rel="noopener" style="--c:#8cc8ef">
    <span class="lc-img"><img src="/images/gazand/hydro-scene.webp" alt="" width="1600" height="684" loading="lazy"></span>
    <span class="lc-body">
    <span class="lc-t"><i></i>Hydroplaning</span>
    <span class="lc-n">100,520 crashes</span>
    <span class="lc-d">Set in the rain of the crash hour, with the water on the road.</span>
    <span class="lc-go">Open the lens <span aria-hidden="true">&#8594;</span></span>
    </span>
  </a>
  <a class="lens-card" href="https://gazand.app/#lens=wz" target="_blank" rel="noopener" style="--c:#f2a541">
    <span class="lc-img"><img src="/images/gazand/wz-scene.webp" alt="" width="1600" height="742" loading="lazy"></span>
    <span class="lc-body">
    <span class="lc-t"><i></i>Work zones</span>
    <span class="lc-n">31,995 crashes</span>
    <span class="lc-d">Drawn inside a typical zone, with the crash in its area.</span>
    <span class="lc-go">Open the lens <span aria-hidden="true">&#8594;</span></span>
    </span>
  </a>
</div>

<span class="eyebrow">Use case 1</span>
<h2>Driving into a low sun</h2>
<p class="lensgo"><a href="https://gazand.app/" target="_blank" rel="noopener">Open sun glare in the map <span aria-hidden="true">&#8594;</span></a></p>

<p>When the sun sits low and straight ahead, it can drop below a car's visor and into the driver's eyes. Texas crash records hold <strong>24,778 crashes from 2017 to 2025</strong> in which sun glare played a part. Gazand places each one under the sun of its own minute and asks two questions: how high was the sun, and how far was it from the driver's line of travel?</p>

<figure class="fig" data-reveal>
<div class="svgwrap"><svg viewBox="0 0 720 262" role="img" aria-labelledby="g3t g3d">
  <title id="g3t">The glare window</title>
  <desc id="g3d">A side view of a driver looking down the road. A line from the driver's eye along the lower edge of the sun visor marks the top of the glare window, and the horizon marks the bottom. The sun moves down its arc toward the horizon and enters the window, where it shines under the visor into the driver's eyes. A plan view on the right shows the angle between the car's heading and the direction of the sun.</desc>
  <defs>
    <linearGradient id="g3sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef3f8"/><stop offset="1" stop-color="#fde7d2"/></linearGradient>
    <linearGradient id="g3win" x1="0" x2="1"><stop offset="0" stop-color="#e8762b" stop-opacity=".05"/><stop offset="1" stop-color="#e8762b" stop-opacity=".32"/></linearGradient>
    <radialGradient id="g3sun"><stop offset="0" stop-color="#fff6df"/><stop offset=".45" stop-color="#ffc27a"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient>
    <clipPath id="g3clip"><rect x="20" y="20" width="440" height="230" rx="10"/></clipPath>
  </defs>
  <g clip-path="url(#g3clip)">
    <rect x="20" y="20" width="440" height="230" fill="url(#g3sky)"/>
    <path d="M148 162 L460 162 L460 61 Z" fill="url(#g3win)"/>
    <rect x="20" y="206" width="440" height="44" fill="#5d6772"/>
    <path d="M20 228 H460" stroke="#f4d35e" stroke-width="2" stroke-dasharray="14 12"/>
    <g id="g3sunG">
      <circle r="30" fill="url(#g3sun)"/><circle r="10" fill="#fff4d6"/>
      <animateMotion dur="9s" repeatCount="indefinite" path="M418 32 Q440 96 432 150" keyPoints="0;1;1" keyTimes="0;.8;1" calcMode="linear"/>
    </g>
  </g>
  <rect x="20" y="20" width="440" height="230" rx="10" fill="none" stroke="#dde3e9"/>
  <g>
    <path d="M36 206 V188 Q36 176 50 174 L92 170 L112 147 Q116 143 124 143 L154 143 Q161 143 166 148 L188 170 L216 174 Q228 176 228 190 V206 Z" fill="#26323f"/>
    <path d="M158 149 L180 170 L150 170 L150 149 Z" fill="#9fb0c0" opacity=".85"/>
    <path d="M120 149 L104 170 L142 170 L142 149 Z" fill="#9fb0c0" opacity=".55"/>
    <rect x="146" y="147" width="18" height="4" rx="1.5" fill="#0f1720"/>
    <circle cx="148" cy="162" r="4" fill="#ffd9a8" stroke="#0f1720" stroke-width="1.4"/>
    <circle cx="74" cy="206" r="13" fill="#0f1720"/><circle cx="74" cy="206" r="5" fill="#6d7884"/>
    <circle cx="190" cy="206" r="13" fill="#0f1720"/><circle cx="190" cy="206" r="5" fill="#6d7884"/>
  </g>
  <path class="draw" style="--len:330" d="M148 162 L458 61" stroke="#c4561a" stroke-width="1.8" fill="none" stroke-dasharray="6 5"/>
  <path d="M148 162 L458 162" stroke="#4a5866" stroke-width="1.2" fill="none" stroke-dasharray="3 4"/>
  <g class="rise d1">
    <text class="t-em" x="262" y="114" transform="rotate(-18 262 114)">visor edge</text>
    <text class="t-sm" x="300" y="178" style="fill:#4a5866">eye level, toward the horizon</text>
    <text class="t-lb" x="262" y="152" style="fill:#9a4513">glare window</text>
  </g>
  <g transform="translate(500 20)">
    <rect width="200" height="230" rx="10" fill="#fff" stroke="#dde3e9"/>
    <text class="t-sm" x="16" y="24" style="font-weight:600;letter-spacing:.12em">PLAN VIEW</text>
    <rect x="86" y="40" width="28" height="176" fill="#5d6772" rx="2"/>
    <path d="M100 46 V210" stroke="#f4d35e" stroke-width="1.5" stroke-dasharray="8 7"/>
    <path d="M100 176 L91 196 L109 196 Z" fill="#26323f"/>
    <path class="draw" style="--len:150" d="M100 176 L100 52" stroke="#1565a7" stroke-width="2.2" fill="none" marker-end="url(#g3arr)"/>
    <path class="draw d1" style="--len:150" d="M100 176 L152 64" stroke="#c4561a" stroke-width="2.2" fill="none"/>
    <circle class="rise d1" cx="156" cy="56" r="9" fill="#ffc27a" stroke="#e8762b"/>
    <path class="rise d2" d="M100 128 A48 48 0 0 1 120 132" stroke="#4a5866" stroke-width="1.5" fill="none"/>
    <g class="rise d2"><text class="t-sm" x="16" y="226" style="fill:#4a5866">sun off heading</text><text class="t-sm" x="128" y="120" style="fill:#4a5866">&#952;</text></g>
    <text class="t-sm" x="16" y="44" style="fill:#1565a7">heading</text>
  </g>
  <defs><marker id="g3arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#1565a7"/></marker></defs>
</svg></div>
<p class="swipe" aria-hidden="true">Swipe to see the whole figure &#8594;</p>
<figcaption><b>Figure 3.</b> The glare window. A sun lower than the visor edge but above the horizon reaches the driver's eyes, and the risk is greatest when it also sits close to the line of travel. Gazand computes both for the exact minute, place and heading of each crash.</figcaption>
</figure>

<p>The notebook for each crash then shows the sun's height and its angle off the heading at that minute, whether the sun was under the visor edge, a calendar of the dates and times of year when that stretch of road points into the sun, and the driver's view with the glare drawn in. On the map, crashes where the driver was heading into a low sun stand apart from the rest, and a small wedge on each one points toward the sun.</p>

<figure class="pair">
  <div class="pair-grid">
    <div><img src="/images/gazand/glare-scene.webp" alt="Scene view of a sun-glare crash at an intersection: an SUV and a pickup under a low evening sun" loading="lazy" width="1600" height="746"><span>Scene</span></div>
    <div><img src="/images/gazand/glare-driver.webp" alt="Driver's view of the same crash: the low sun shines in below the visor and washes out the road ahead" loading="lazy" width="1600" height="666"><span>Driver's seat</span></div>
  </div>
  <figcaption><b>Figure 4.</b> One sun-glare crash in two views. Left: the scene from above, a few seconds before the impact. Right: the same moment from the driver's seat, with the sun below the visor and the road ahead washed out by the glare.</figcaption>
</figure>

<span class="eyebrow">Use case 2</span>
<h2>Hydroplaning in the rain</h2>
<p class="lensgo"><a href="https://gazand.app/#lens=hydro" target="_blank" rel="noopener">Open hydroplaning in the map <span aria-hidden="true">&#8594;</span></a></p>

<p>A tire hydroplanes when water on the road builds up faster than the tread can push it aside, and the tire rides on the water instead of the pavement. Whether that happens depends on how hard it was raining, how water drains off that road, the state of the tires and the speed. Texas crash records hold <strong>100,520 hydroplaning crashes from 2017 to 2025</strong>, and Gazand maps 99,103 of them.</p>

<figure class="fig" data-reveal>
<div class="svgwrap"><svg viewBox="0 0 720 290" role="img" aria-labelledby="g5t g5d">
  <title id="g5t">How rain turns into risk</title>
  <desc id="g5d">On the left, a cross-section of a road in the rain: water flows across the sloped pavement and builds into a film that is deepest at the low edge, with a tire riding on it. On the right, a chart against rain intensity: as the rain grows heavier, the water film grows deeper and the speed at which a tire can start to lose contact falls. Once that speed falls below the speed limit, the road is at risk.</desc>
  <defs>
    <linearGradient id="g5w" x1="0" x2="1"><stop offset="0" stop-color="#8cc8ef" stop-opacity=".35"/><stop offset="1" stop-color="#2b7fae" stop-opacity=".85"/></linearGradient>
    <clipPath id="g5c"><rect x="20" y="20" width="320" height="250" rx="10"/></clipPath>
  </defs>
  <g clip-path="url(#g5c)">
    <rect x="20" y="20" width="320" height="250" fill="#eef3f8"/>
    <g stroke="#7fb3d5" stroke-width="1.4" stroke-linecap="round" opacity=".8">
      <path d="M60 30 l-6 18 M110 50 l-6 18 M160 26 l-6 18 M210 46 l-6 18 M260 30 l-6 18 M310 52 l-6 18 M85 80 l-6 18 M135 96 l-6 18 M185 76 l-6 18 M235 98 l-6 18 M285 82 l-6 18">
        <animateTransform attributeName="transform" type="translate" from="0 -40" to="-12 60" dur="1.1s" repeatCount="indefinite"/>
      </path>
    </g>
    <path d="M20 196 L340 226 L340 270 L20 270 Z" fill="#5d6772"/>
    <path d="M20 196 L340 226 L340 270 L20 270 Z" fill="none" stroke="#4a5562"/>
    <path fill="url(#g5w)">
      <animate attributeName="d" dur="6s" repeatCount="indefinite" values="M20 196 L340 226 L340 223 L20 195 Z;M20 196 L340 226 L340 210 L20 192 Z;M20 196 L340 226 L340 210 L20 192 Z;M20 196 L340 226 L340 223 L20 195 Z" keyTimes="0;.45;.8;1"/>
    </path>
    <g transform="translate(232 171)">
      <circle r="44" fill="#1d2630"/><circle r="27" fill="#6d7884"/><circle r="9" fill="#1d2630"/>
      <animateTransform attributeName="transform" type="translate" dur="6s" repeatCount="indefinite" values="232 171;232 160;232 160;232 171" keyTimes="0;.45;.8;1"/>
    </g>
    <path d="M60 236 C120 238 220 246 320 256" stroke="#c9d1d9" stroke-width="1.5" fill="none" marker-end="url(#g5a)"/>
  </g>
  <rect x="20" y="20" width="320" height="250" rx="10" fill="none" stroke="#dde3e9"/>
  <text class="t-sm" x="34" y="262" style="fill:#e7edf3">cross slope</text>
  <text class="t-lb" x="34" y="44" style="paint-order:stroke;stroke:#eef3f8;stroke-width:5px">water film</text>
  <text class="t-sm" x="34" y="60" style="paint-order:stroke;stroke:#eef3f8;stroke-width:5px">deepest at the low edge</text>
  <defs><marker id="g5a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#c9d1d9"/></marker></defs>
  <g transform="translate(380 20)">
    <line x1="40" y1="220" x2="320" y2="220" stroke="#c9d1d9"/><line x1="40" y1="220" x2="40" y2="10" stroke="#c9d1d9"/>
    <text class="t-sm" x="180" y="244" text-anchor="middle">Rain at the hour &#8594;</text>
    <path d="M40 118 H320" stroke="#4a5866" stroke-width="1.3" stroke-dasharray="5 5"/>
    <text class="t-sm" x="316" y="111" text-anchor="end" style="fill:#4a5866">speed limit</text>
    <rect class="rise d2" x="214" y="10" width="106" height="210" fill="#e8762b" fill-opacity=".1"/>
    <path class="draw" style="--len:330" d="M44 214 C110 200 170 150 214 112 S290 46 318 30" stroke="#2b7fae" stroke-width="2.6" fill="none"/>
    <path class="draw d1" style="--len:330" d="M44 36 C110 46 170 82 214 118 S290 178 318 196" stroke="#c4561a" stroke-width="2.6" fill="none"/>
    <g class="rise d1"><text class="t-lb" x="140" y="212" style="fill:#2b7fae">water depth</text><text class="t-lb" x="56" y="30" style="fill:#c4561a">onset speed</text></g>
    <g class="rise d3"><text class="t-em" x="267" y="236" text-anchor="middle">at risk</text></g>
  </g>
</svg></div>
<p class="swipe" aria-hidden="true">Swipe to see the whole figure &#8594;</p>
<figcaption><b>Figure 5.</b> How rain turns into risk, in concept. Heavier rain on a road that drains slowly builds a deeper water film, and the speed at which a worn tire can start to lose contact falls. In heavy rain, the estimated onset speed can fall below the posted limit.</figcaption>
</figure>

<p>For each crash, Gazand finds the rain at the crash hour from the nearest airport weather station; this covers about two-thirds of the crashes, and the rest use a typical rate for the weather the officer coded. It estimates how deep the water ran across that road from its slope, width and surface texture, and the speed at which a worn tire can begin to hydroplane, shown next to the speed limit for context. A road-surface panel marks every one of these inputs as measured or default. The replay then puts the rain, the wet pavement, the spray and the loss of control on screen.</p>

<figure class="pair">
  <div class="pair-grid">
    <div><img src="/images/gazand/hydro-scene.webp" alt="Scene view of a hydroplaning crash: an SUV losing grip on a wet divided highway in the rain, with spray behind it" loading="lazy" width="1600" height="684"><span>Scene</span></div>
    <div><img src="/images/gazand/hydro-driver.webp" alt="Driver's view on the same wet highway, with the sun reflected on the wet road surface" loading="lazy" width="1600" height="604"><span>Driver's seat</span></div>
  </div>
  <figcaption><b>Figure 6.</b> One hydroplaning crash in two views: the vehicle losing grip on the wet highway, seen from above, and the wet road from the driver's seat, where reflected light adds to the difficulty.</figcaption>
</figure>

<span class="eyebrow">Use case 3</span>
<h2>Work zones</h2>
<p class="lensgo"><a href="https://gazand.app/#lens=wz" target="_blank" rel="noopener">Open work zones in the map <span aria-hidden="true">&#8594;</span></a></p>

<p>A work zone narrows the road, shifts traffic out of its lane and puts people and equipment beside moving vehicles. Texas crash records hold <strong>31,995 crashes from 2017 to 2025</strong> in which the officer's codes and narrative agree that a work zone was related to the crash, and Gazand maps 31,294 of them.</p>

<figure class="fig" data-reveal>
<div class="svgwrap"><svg viewBox="0 0 720 250" role="img" aria-labelledby="g7t g7d">
  <title id="g7t">The four areas of a typical lane closure</title>
  <desc id="g7d">A plan view of a two-lane road with traffic moving left to right and the right lane closed. Warning signs stand in the advance warning area. A line of devices tapers across the right lane in the transition area. The work space sits behind the devices in the activity area, with a worker. In the termination area the devices taper back and the lane reopens. A crash is marked in the activity area. Brackets under the road show that the sign spacing and the taper are sized for the posted speed.</desc>
  <g class="rise">
    <rect x="20" y="56" width="250" height="8" rx="4" fill="#3b82c4"/>
    <rect x="272" y="56" width="98" height="8" rx="4" fill="#e8762b"/>
    <rect x="372" y="56" width="208" height="8" rx="4" fill="#8a4b2a"/>
    <rect x="582" y="56" width="118" height="8" rx="4" fill="#2f9e6a"/>
    <text class="t-lb" x="20" y="44">Advance warning</text>
    <text class="t-lb" x="272" y="44">Transition</text>
    <text class="t-lb" x="372" y="44">Activity area</text>
    <text class="t-lb" x="582" y="44">Termination</text>
  </g>
  <rect x="20" y="92" width="680" height="76" fill="#5d6772"/>
  <path d="M20 92 H700 M20 168 H700" stroke="#e7edf3" stroke-width="2"/>
  <path d="M20 130 H700" stroke="#e7edf3" stroke-width="2" stroke-dasharray="14 12"/>
  <path d="M40 111 h26 m-6 -5 l6 5 l-6 5" stroke="#c9d1d9" stroke-width="1.6" fill="none"/>
  <path d="M40 149 h26 m-6 -5 l6 5 l-6 5" stroke="#c9d1d9" stroke-width="1.6" fill="none"/>
  <rect class="rise d1" x="384" y="136" width="186" height="28" fill="#f2a541" fill-opacity=".22" stroke="#f2a541" stroke-dasharray="4 3"/>
  <g class="rise d1" fill="#f2a541" stroke="#7a3d12" stroke-width=".8">
    <path d="M70 186 l7 -7 l7 7 l-7 7z M150 186 l7 -7 l7 7 l-7 7z M230 186 l7 -7 l7 7 l-7 7z"/>
  </g>
  <g class="rise d2" fill="#e8762b">
    <circle cx="272" cy="164" r="3.2"/><circle cx="292" cy="158" r="3.2"/><circle cx="312" cy="152" r="3.2"/><circle cx="332" cy="146" r="3.2"/><circle cx="352" cy="140" r="3.2"/><circle cx="370" cy="134" r="3.2"/>
    <circle cx="400" cy="134" r="3.2"/><circle cx="430" cy="134" r="3.2"/><circle cx="460" cy="134" r="3.2"/><circle cx="490" cy="134" r="3.2"/><circle cx="520" cy="134" r="3.2"/><circle cx="550" cy="134" r="3.2"/><circle cx="580" cy="134" r="3.2"/>
    <circle cx="608" cy="146" r="3.2"/><circle cx="636" cy="158" r="3.2"/>
  </g>
  <g class="rise d2"><rect x="372" y="141" width="18" height="12" rx="2" fill="#1d2630"/><path d="M386 147 h-10 m4 -3.5 l-4 3.5 l4 3.5" stroke="#ffd27a" stroke-width="1.5" fill="none"/></g>
  <g class="rise d3"><circle cx="470" cy="150" r="5" fill="#d7f24a" stroke="#1d2630"/><text class="t-sm" x="482" y="154" style="fill:#fff">worker</text></g>
  <g class="rise d3">
    <circle cx="424" cy="111" r="11" fill="none" stroke="#c4561a" stroke-width="2.4"/>
    <path d="M418 105 l12 12 M430 105 l-12 12" stroke="#c4561a" stroke-width="2.4"/>
    <path d="M434 102 L452 82" stroke="#c4561a" stroke-width="1.2"/>
    <text class="t-em" x="456" y="84">crash, in the area the report gives</text>
  </g>
  <g stroke="#9aa5b1" stroke-width="1.2" fill="none">
    <path d="M20 206 v8 M270 206 v8 M20 210 H270"/><path d="M272 206 v8 M370 206 v8 M272 210 H370"/>
  </g>
  <text class="t-sm" x="20" y="236">sign spacing and taper length, sized for the posted speed</text>
</svg></div>
<p class="swipe" aria-hidden="true">Swipe to see the whole figure &#8594;</p>
<figcaption><b>Figure 7.</b> The four areas of a typical lane closure, with the crash marked in its area. Sign spacing and taper length follow the Texas manual for the posted speed. The layout is the typical one for that kind of zone, not the zone as it stood.</figcaption>
</figure>

<p>No public file keeps where Texas work zones stood in past years, so Gazand does not claim to know. From the report it takes what the officer wrote down: the kind of zone, the side that was closed, the devices and people named, and the part of the zone where the crash happened. It then lays a typical zone of that kind on the real road, following the Texas Manual on Uniform Traffic Control Devices. In the zone diagram, what the report names is drawn solid and the typical rest is faded, and the notebook marks each part of the zone as from the report or typical.</p>

<figure class="pair">
  <div class="pair-grid">
    <div><img src="/images/gazand/wz-scene.webp" alt="Scene view of a work zone crash: a pickup runs into a line of trucks stopped at a lane closure, with barricades and a worker ahead" loading="lazy" width="1600" height="742"><span>Scene</span></div>
    <div><img src="/images/gazand/wz-driver.webp" alt="Driver's view of the same work zone: barricades and a worker in a high-visibility vest ahead, with the stopped vehicles beyond" loading="lazy" width="1600" height="405"><span>Driver's seat</span></div>
  </div>
  <figcaption><b>Figure 8.</b> One work zone crash in two views: a rear end in the line of traffic at a lane closure, seen from above, and the barricades and a worker ahead from the driver's seat.</figcaption>
</figure>

<span class="eyebrow">Beyond Texas</span>
<h2>One engine, any crash data</h2>

<p>Sun glare, hydroplaning and work zones in Texas are the first three use cases, not the limits of the engine. Gazand separates three things. The <strong>data</strong> comes in through an adapter, so the engine knows no particular state or file format. The <strong>engine</strong> builds roads, motion, collisions and checks, the same way for every crash. A <strong>lens</strong> is a research question placed on top: it adds the environment and the analysis that question needs.</p>

<figure class="fig" data-reveal style="background:#fff">
<div class="stack">
  <section><h4>Data</h4><ul><li class="on">Texas crash records (CRIS)</li><li class="next">Other states' crash files</li><li class="next">Research and agency datasets</li><li>Any subset: a county, a corridor, a year, a severity, a manner of collision</li></ul></section>
  <section class="core"><h4>Gazand engine</h4><ul><li>Road and junction builder</li><li>Paths, motion and collision</li><li>Checks and confidence</li><li>Scene, driver and diagram views</li><li>Map of every crash</li></ul></section>
  <section><h4>Lenses</h4><ul><li class="on">Sun glare</li><li class="on">Hydroplaning</li><li class="on">Work zones</li><li class="next">Pedestrians at night</li><li class="next">Wrong-way driving</li></ul></section>
</div>
<figcaption><b>Figure 9.</b> Data, engine and lenses. The Texas case study uses the Texas adapter and three lenses. A new dataset needs a new adapter, and a new research question needs a new lens; the engine in the middle stays the same.</figcaption>
</figure>

<p>Because every crash becomes a scene, any filter becomes a set of scenes. An agency could open all night-time pedestrian crashes on one arterial, all wet-weather crashes on one interchange, or all fatal crashes in one county, and step from the map into each one. The aim is a tool that moves between the pattern and the single crash in both directions.</p>

<span class="eyebrow">Limits</span>
<h2>Honest about what it knows</h2>

<p>A crash record does not hold everything a reconstruction needs, and Gazand is built to say so instead of hiding it.</p>
<ul class="notes">
  <li><b>Illustrative, not forensic.</b> Each scene is reconstructed from the record. It is a way to see and compare crashes, not a substitute for an investigation at the site.</li>
  <li><b>Speeds are rarely recorded.</b> Where the record gives no speed, the replay uses the posted limit and textbook values, and the notebook says so.</li>
  <li><b>Measured or default.</b> Every input that shapes a result, from rain to road texture, is marked as measured or as a default value.</li>
  <li><b>A confidence label on every scene.</b> Scenes that disagree with their own record, or with physics, are flagged rather than smoothed over.</li>
</ul>

<span class="eyebrow">Method notes</span>
<h2>How each lens is built</h2>

<p>The details behind the scenes, for readers who want them. Every notebook in the map marks its own inputs the same way.</p>

<div class="acc">
<details>
<summary><span class="acc-k" style="--c:#ffb070"></span>How a sun-glare scene is made</summary>
<div class="acc-b">
<p>Gazand · Sun Glare covers 24,778 sun-glare crashes on Texas roads from 2017 to 2025; 23,157 have usable coordinates and appear on the map. Each unit's direction, manoeuvre and lane come from the coded crash record and the officer's report, turned into a fixed scene script. Road and building shapes come from OpenStreetMap at the crash location. The sun's height and bearing are computed for the crash date, time and place, in Central or Mountain time.</p>
<p>Speeds start at the posted limit; perception&ndash;reaction time (1.5 s), glare delay (1.0 s) and braking (3.4 m/s&sup2;, AASHTO) are illustrative values you can change. Positions before impact are modelled, not measured. Each notebook shows how clearly the report describes the movements.</p>
</div>
</details>
<details>
<summary><span class="acc-k" style="--c:#8cc8ef"></span>How the water is estimated</summary>
<div class="acc-b">
<p>Gazand · Hydroplaning covers 100,520 Texas crashes from 2017 to 2025 in which a vehicle hydroplaned, included where the officer's codes and narrative agree. The rain rate is the hourly total at the nearest airport gauge within 40 km (Automated Surface Observing System), in the report window that holds the crash minute. Where no gauge recorded that hour, or a gauge read dry while the officer coded rain, a typical rate for the coded weather is used and the notebook says so.</p>
<p>The water film depth on the road follows Gallaway et al. (1979), from the rain rate, the width the water crosses (lanes and lane width from the TxDOT Roadway Inventory), the grade along the road (from terrain) and a typical texture depth for the surface type. Cross-slope is not in the road inventory: 2% is used, with 1.5&ndash;3% giving the range shown. The onset speed is the PAVDRN model (NCHRP 1-29) for a worn design tyre; a tyre with good tread needs a faster speed. These values give context for the crash; CRIS records no vehicle speeds, and the notebook marks every input as measured or default.</p>
</div>
</details>
<details>
<summary><span class="acc-k" style="--c:#f2a541"></span>How the work zone is drawn</summary>
<div class="acc-b">
<p>Gazand · Work Zones covers 31,995 Texas crashes from 2017 to 2025 in a road work zone, included where the officer's codes and narrative agree that a work zone was related to the crash; 31,294 have usable coordinates and appear on the map.</p>
<p>No public record keeps where past work zones stood, so each zone is a typical layout from the Texas Manual on Uniform Traffic Control Devices (Part 6), sized for the posted limit: advance warning signs, the taper, a buffer, the work area and the end of the zone. The report gives the kind of zone, the side closed, the devices and the people it names, and where in the zone the crash happened; the layout is placed on the mapped road so that the crash falls in that part of the zone. Everything else stands at typical positions, and the notebook marks each element as taken from the report, from a crash code, or typical. The devices did not necessarily stand where they are drawn.</p>
</div>
</details>
<details>
<summary><span class="acc-k" style="--c:#9aa5b1"></span>Where the road comes from</summary>
<div class="acc-b">
<p>Lanes, lane widths, medians, shoulders, curbs and traffic volumes come from the TxDOT Roadway Inventory. Turn lanes and their arrows, crosswalks, signals and stop signs come from OpenStreetMap, and the traffic control from the crash record. Where none of them says, the road is drawn with 12 ft lanes by road class and shown grey and dashed in the collision diagram.</p>
<p>Over the 23,157 mapped sun-glare crashes, a TxDOT inventory segment lies within 30 m of 99.5% of them; where the crash record codes a signal, TxDOT's own intersection records show one in 99.2% of cases; and TxDOT and OpenStreetMap lane counts are within one lane of each other for 81.8% (OpenStreetMap also counts turn lanes).</p>
</div>
</details>
</div>

<span class="eyebrow">Next</span>
<h2>Where it goes</h2>

<p>Gazand is in active development. The next steps are more lenses, crash data from more states, and an editor in which an analyst can change a speed, a reaction time or the road friction and watch the outcome change. The long-term goal is simple to state: any crash dataset, opened as a set of scenes that people can see, question and learn from.</p>

<div class="cta">
  <h3>See the crashes for yourself</h3>
  <p>Open the Texas case study, pick a use case and a county, and step into any of more than 150,000 rebuilt crashes, under the sun, in the rain or in a work zone.</p>
  <a href="https://gazand.app/" target="_blank" rel="noopener">Open Gazand <span aria-hidden="true">&#8599;</span></a>
</div>

<p class="credits"><b>Data and credits.</b> Crash records: Texas Department of Transportation, Crash Records Information System (CRIS), used for non-commercial research. Work zone layouts: Texas Manual on Uniform Traffic Control Devices, Part 6 (Texas Department of Transportation). Rain: Iowa Environmental Mesonet ASOS archive, Iowa State University (airport stations of the National Weather Service and the Federal Aviation Administration). Roadway data: Texas Department of Transportation, Roadway Inventory (TxDOT Open Data Portal). Map, lane and crossing data &copy; OpenStreetMap contributors, available under the Open Database License (ODbL, <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">openstreetmap.org/copyright</a>); tiles by OpenFreeMap and OpenMapTiles. Terrain: Terrain Tiles (Mapzen, AWS Open Data, <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">registry.opendata.aws/terrain-tiles</a>); 3DEP, SRTM and GMTED2010 data courtesy of the U.S. Geological Survey. Vehicle models: Kenney Car Kit (CC0); motorcycle from Kenney Starter Kit Racing, &copy; 2023 Kenney, MIT licence (<a href="https://gazand.app/cars/LICENSE-motorcycle.txt" target="_blank" rel="noopener">licence text</a>). Street imagery: Google Street View.</p>
<p class="credits" style="margin-top:0;padding-top:0;border:0">The public case study shows no state crash numbers and no officer report text. Crash IDs and narratives are confidential and open only with a key.</p>

</div>

<script>
(function(){
  var root=document.querySelector('.gzp'); if(!root) return;
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var figs=[].slice.call(root.querySelectorAll('[data-reveal]'));
  if(still||!('IntersectionObserver' in window)){figs.forEach(function(f){f.classList.add('is-in');});}
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{threshold:.25});figs.forEach(function(f){io.observe(f);});}
  if(still){[].forEach.call(root.querySelectorAll('svg'),function(s){if(s.pauseAnimations)s.pauseAnimations();});}
  var stats=root.querySelector('[data-count]');
  if(stats&&!still&&'IntersectionObserver' in window){
    var nums=[].slice.call(stats.querySelectorAll('[data-to]'));
    var fmt=function(el,v){el.textContent=el.dataset.fmt==='k'?Math.round(v/1000)+'k+':String(Math.round(v));};
    nums.forEach(function(el){fmt(el,0);});
    var so=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;so.disconnect();var t0=performance.now();
      (function tick(t){var p=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-p,3);nums.forEach(function(el){fmt(el,e*Number(el.dataset.to));});if(p<1)requestAnimationFrame(tick);})(t0);},{threshold:.6});
    so.observe(stats);
  }
})();
</script>
{{< /rawhtml >}}
