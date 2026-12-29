const dragonSections=[];
const key=new URLSearchParams(location.search).get('id')||'dragon';
if(key==='dragon'){
const paperLoader = document.createElement('script');
paperLoader.src = 'dragon-paper-en.js';
document.head.appendChild(paperLoader);
setTimeout(()=>{const cover=document.querySelector('.hero-cover');if(cover){cover.innerHTML='<iframe src="https://player.vimeo.com/video/1257730638?autoplay=1&muted=1&loop=1&autopause=0&controls=1" title="Mech Dragon Combat FX" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';const frame=cover.querySelector('iframe');frame.style.cssText='display:block;width:100%;height:100%;border:0;';}},0);
 document.title='MECH DRAGON COMBAT FX | Jun yong';
 document.querySelector('.logo').innerHTML='JUDRA<br><span>VFX</span>';
 document.querySelector('.logo span').style.color='#d4ff36';
 document.querySelector('.logo').style.cssText='font-family:Arial,"Noto Sans KR",sans-serif;font-size:24px;font-weight:700;line-height:.82;letter-spacing:-.08em;color:#fff;text-decoration:none;';
 document.querySelector('header').style.cssText='position:fixed;top:0;left:0;right:0;width:100%;height:88px;padding:24px 4vw;z-index:100;background:#000;display:flex;align-items:flex-start;justify-content:space-between;';
 setTimeout(()=>{const h=document.querySelector('.hero-meta h1'),e=document.querySelector('.hero-meta .eyebrow'),t=document.querySelector('.hero-meta .type'),d=document.querySelector('.hero-meta .desc'),hero=document.querySelector('.project-hero');if(hero)hero.style.paddingTop='125px';if(h){h.innerHTML='MECH DRAGON<br>COMBAT FX';h.style.fontSize='clamp(36px,4vw,62px)';h.style.letterSpacing='-.035em';h.style.lineHeight='1.02';}if(e)e.textContent='PERSONAL PROJECT / 2027';if(t)t.textContent='MULTI-LAYERED FX · RBD · PYRO · PARTICLE';if(d)d.textContent='A layered combat sequence combining procedural RBD clustering, asymmetric VEX-driven impact sparks, and rain streaks. KitBash3D material paths were carried into Solaris and Karma XPU to keep the look consistent before and after destruction.';document.querySelectorAll('.breakdown-copy>p:not(.eyebrow):not(.lead),.breakdown-media figcaption').forEach(el=>el.style.color='#d0d0d0');},0);
 document.title='DRAGON / FX PROJECT | Jun yong';
 document.querySelector('#project').innerHTML=`<section class="project-hero"><div class="hero-cover"><img src="thumbnail.png" alt="Dragon FX project"></div><div class="hero-meta"><p class="eyebrow">PROJECT / 2026</p><h1>DRAGON /<br>FX PROJECT</h1><p class="type">CREATURE FX · DEMOREEL</p><p class="desc"></p><a class="video-button" href="https://vimeo.com/1257730638?fl=ip&fe=ec" target="_blank">WATCH VIMEO REEL ↗</a></div></section><section class="dragon-breakdown">${dragonSections.map(s=>`<section class="breakdown-section"><div class="breakdown-copy"><p class="eyebrow">${s.title}</p><p class="lead">${s.lead}</p><p>${s.text}</p><pre><code>${s.code}</code></pre></div><div class="breakdown-media">${s.images.map(x=>`<figure><img src="${x[0]}" alt="${x[1]}"><figcaption>${x[1]}</figcaption></figure>`).join('')}</div></section>`).join('')}</section>`;
} else {
  const projects = new Map([
    ['vemon', ['Vemon - Character Study', 'Illustration', 'Vemon - Character Study.png', null, 'A personal illustration study focusing on organic forms, lighting, and surface textures.']],
    ['soul', ['Magical Fade FX', 'FX Project · Magical Fade · Particles', '20261225_145914.png', '1257935495', 'Particles shape a magical effect that gradually fades away.']],
    ['stark', ['Stark House: RBD & Explosion', 'RBD · Pyro · Mantra', '20261225_145850.png', '1182319599', 'A Houdini RBD and Pyro sequence in which three explosions progressively collapse a Malibu mansion.']],
    ['showreel-2023', ['Junyong Lee - Showreel 2023', 'Motion Graphics · 2023', '2023_title_png.png', '1258043866', 'A reel of my university motion graphics and 3D artwork, from vehicle lighting and look development to abstract geometry, textures, HUDs, and typography. These early projects helped me develop my 3D and editing fundamentals.']],
    ['exhibition-2023', ['Exhibition Main Title Film 2023', 'Motion Graphics · 2023', 'graduation_title.png', '1258044196', 'A promotional film and large-format entrance installation for the graduation exhibition YOUR TEXTURE. The letter T represents the participating students and their work through contrasting textures, including plants, stone, organic forms, neon, pixels, and typography.']]
  ]);
  if (projects.has(key)) {
    const [title, category, cover, vimeo, description = 'Project overview coming soon'] = projects.get(key);
    // 이전 작업물은 배열에 이미지와 설명을 추가한 순서대로 표시합니다.
    const archiveEntries = {
      'showreel-2023': ['210556', '210628', '210749', '210810', '210838'].map(time => ({
        image: `Previous_project_paper/junyonglee_showreel2023/20261228_${time}.png`
      })),
      'exhibition-2023': ['210927', '210946', '211010', '211038', '211055'].map(time => ({
        image: `Previous_project_paper/exhibition main title/20261228_${time}.png`
      })),
      vemon: [{ image: cover, caption: description }]
    }[key];
    document.title = title + ' | JUDRA VFX';
    document.body.classList.add('detail-template');
    document.querySelector('.logo').innerHTML = 'JUDRA<br><span>VFX</span>';
    document.querySelector('.back').href = 'index-en.html#projects';
    document.querySelector('#project').innerHTML = `
      <section class="project-hero">
        <div class="hero-cover">${vimeo
          ? `<iframe src="https://player.vimeo.com/video/${vimeo}?autoplay=1&amp;muted=1&amp;loop=1&amp;controls=1" title="${title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`
          : `<img src="${cover}" alt="${title}">`}</div>
        <div class="hero-meta"><p class="eyebrow">${category}</p><h1>${title}</h1>
          <p class="desc">${description}</p>
          ${vimeo ? '<a class="video-button" href="https://vimeo.com/' + vimeo + '">WATCH VIMEO REEL ↗</a>' : ''}
        </div>
      </section>
      ${archiveEntries ? `<article class="archive-gallery" aria-label="Project gallery">
        ${archiveEntries.map(({ image, caption }, index) => `<figure>
          <img src="${image}" alt="${title} · Project still ${index + 1}" loading="lazy">
          ${caption ? `<figcaption>${caption}</figcaption>` : ''}
        </figure>`).join('')}
      </article>` : '<section class="fade-breakdown"></section>'}`;
    if (!archiveEntries) {
      const paper = document.createElement('script');
      paper.src = key === 'stark' ? 'stark-paper-en.js' : 'fade-paper-en.js';
      document.head.appendChild(paper);
    }
  } else { location.replace('index-en.html#projects'); }
}
const readability=document.createElement('style');readability.textContent=`body{font-family:Arial,'Noto Sans KR',sans-serif;background:#000;color:#fff}.site-header,header{background:#000;color:#fff}.logo,.back,.hero-meta h1,.hero-meta .desc,.video-button{color:#fff}.hero-meta .eyebrow,.breakdown-copy .eyebrow{font-family:Arial,'Noto Sans KR',sans-serif;font-size:14px;font-weight:600;letter-spacing:.04em;color:#aaa}.hero-meta .type{font-family:Arial,'Noto Sans KR',sans-serif;font-size:14px;color:#aaa}.hero-meta .desc{font-size:16px;line-height:1.75}.breakdown-section{border-top-color:#292929}.breakdown-copy .lead{font-size:23px;line-height:1.45;margin:36px 0 24px;color:#fff}.breakdown-copy>p:not(.eyebrow):not(.lead){font-size:16px;line-height:1.8;color:#b8b8b8;max-width:460px}.breakdown-copy pre{background:#0d0d0d;color:#a8a8a8;border:1px solid #242424;font-size:13px;line-height:1.7}.hero-cover,.breakdown-media,.breakdown-media figure,.breakdown-media img{background:#000!important}.breakdown-media{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}.breakdown-media figure{margin:0!important}.breakdown-media figure:only-child{grid-column:1/-1}.breakdown-media figcaption{font-family:Arial,'Noto Sans KR',sans-serif;font-size:14px!important;font-weight:600;line-height:1.65;color:#aaa;padding-top:14px}.video-button{display:inline-flex;align-items:center;gap:12px;font-family:Arial,'Noto Sans KR',sans-serif;font-size:14px;font-weight:600;letter-spacing:.03em;border:1px solid #666;border-radius:2px;padding:14px 18px}.video-button:before{content:'▶';display:inline-grid;place-items:center;width:20px;height:20px;border:1px solid #fff;border-radius:50%;font-size:9px}@media(max-width:800px){.breakdown-media{grid-template-columns:1fr}}`;document.head.appendChild(readability);
const detailStyle=document.createElement('style');detailStyle.textContent=`.dragon-breakdown{padding:0 8vw 120px}.breakdown-section{display:grid;grid-template-columns:.72fr 1.28fr;gap:7vw;padding:110px 0;border-top:1px solid #c6c0b7}.breakdown-copy{padding-top:8px}.breakdown-copy .lead{font-size:20px;line-height:1.35;letter-spacing:-.03em;margin:36px 0 22px}.breakdown-copy>p:not(.eyebrow):not(.lead){font-size:14px;line-height:1.7;color:#555;max-width:430px}.breakdown-copy pre{background:#171717;color:#d4ff36;padding:22px;overflow:auto;font:12px/1.6 'DM Mono',monospace;margin-top:34px}.breakdown-media figure{margin:0 0 28px}.breakdown-media img{display:block;width:100%;aspect-ratio:16/9;object-fit:contain;background:#111}.breakdown-media figcaption{font:11px 'DM Mono',monospace;color:#666;padding-top:10px}.breakdown-media figure:not(:first-child){margin-top:38px}@media(max-width:800px){.dragon-breakdown{padding:0 6vw 70px}.breakdown-section{display:flex;flex-direction:column;gap:38px;padding:70px 0}.breakdown-copy .lead{font-size:18px}}`;document.head.appendChild(detailStyle);
