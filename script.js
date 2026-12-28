document.addEventListener('DOMContentLoaded', () => {
  const originalHero = document.querySelector('.hero');
  const originalMarquee = document.querySelector('.marquee');
  const projectsSection = document.querySelector('#projects');
  if (originalHero && projectsSection) {
    const videoIntro = document.createElement('section');
    videoIntro.className = 'video-intro';
    videoIntro.innerHTML = '<div class="video-intro-frame"><iframe src="https://player.vimeo.com/video/1257918091?autoplay=1&muted=1&loop=1&autopause=0&controls=1" title="JUDRA VFX showreel" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>';
    
    originalHero.parentNode.insertBefore(videoIntro, originalHero);
    const aboutSection = document.querySelector('#about');
    projectsSection.parentNode.insertBefore(originalHero, (aboutSection || projectsSection).nextSibling);
    if (originalMarquee) originalHero.parentNode.insertBefore(originalMarquee, originalHero.nextSibling);
    originalHero.style.removeProperty('visibility');
    originalMarquee?.style.removeProperty('visibility');
    const videoStyle = document.createElement('style');
    videoIntro.insertAdjacentHTML('beforeend', '<a class="reel-explore" href="#projects">SCROLL TO EXPLORE<span aria-hidden="true"></span></a>');
    videoStyle.textContent = `
      .video-intro {display:flex;flex-direction:column;align-items:center;background:#000;padding:88px 0 0}
      .video-intro {row-gap:12px}
      .video-intro-frame {width:min(100%,calc((100vh - 176px) * 1.77778));aspect-ratio:16/9}
      .video-intro iframe {display:block;width:100%;height:100%;border:0}
      .reel-explore {height:76px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;color:#ddd;text-decoration:none;font:12px/1.3 'DM Mono',monospace;letter-spacing:.06em}
      .reel-explore span {width:9px;height:9px;border:solid #d4ff36;border-width:0 2px 2px 0;transform:rotate(45deg)}
      @keyframes reel-arrow-bob {
        0%, 100% {transform:translateY(0) rotate(45deg)}
        50% {transform:translateY(6px) rotate(45deg)}
      }
      @media(prefers-reduced-motion:no-preference) {
        .reel-explore span {animation:reel-arrow-bob 2s ease-in-out infinite}
      }
      #projects {scroll-margin-top:88px}
      @media(max-width:720px){.video-intro{padding:88px 12px 0}.video-intro-frame{width:100%}.reel-explore{height:64px}}
    `;
    document.head.appendChild(videoStyle);
  }
  const compactStyle = document.createElement('style');
  compactStyle.textContent = `.hero{min-height:82vh!important;padding:115px 7vw 45px!important;grid-template-columns:1fr .72fr!important;gap:5vw!important}.hero-image{height:min(48vh,440px)!important}.hero h1{font-size:clamp(46px,6.2vw,96px)!important;margin-bottom:28px!important}.content{padding:85px 7vw!important}.project-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:42px 18px!important;margin-top:36px!important}.project-card,.project-card.large{grid-column:auto!important;min-width:0!important}.project-image,.large .project-image{height:auto!important;aspect-ratio:16/9!important;position:relative!important;background:#171717!important}.project-image img{display:block!important;position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:contain!important;background:#111!important;opacity:1!important;mix-blend-mode:normal!important;z-index:1!important}.project-image:after,.collision-form,.blue-form,.ember-form,.nocturne-form{display:none!important}.index,.play{z-index:2!important}.project-title{padding-top:12px!important}.project-title h3{font-size:13px!important}.project-title p{font-size:9px!important}@media(max-width:980px){.project-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}@media(max-width:720px){.hero{min-height:auto!important;padding-top:115px!important}.hero-image{height:360px!important}.project-grid{display:grid!important;grid-template-columns:1fr!important;gap:42px!important}.project-image,.large .project-image{aspect-ratio:16/9!important}}`;
  document.head.appendChild(compactStyle);
  const darkTheme = document.createElement('style');
  darkTheme.textContent = `body{background:#000!important;color:#fff!important}.site-header{background:#000!important;border-bottom:1px solid #242424}.site-header nav a,.search,.logo{color:#fff!important}.hero{background:#000!important}.hero h1,.hero h1 i{color:#fff!important;-webkit-text-stroke-color:#fff!important}.intro,.section-description,.project-title p,.kicker{color:#aaa!important}.button,.project-card a,.project-title h3{color:#fff!important}.marquee{background:#111!important;color:#fff!important}.projects,.content{background:#000!important}.section-top{border-bottom-color:#292929!important}.project-image,.project-image img{background:#000!important}.project-title{border-top-color:#292929!important}.project-title>span{color:#fff!important}.about{background:#000!important;border-top:1px solid #292929;border-bottom:1px solid #292929}.about h2,.about h2 i{color:#fff!important;-webkit-text-stroke-color:#fff!important}.about-body p,.about-body .muted{color:#aaa!important}.text-link{color:#fff!important;border-bottom-color:#fff!important}footer{background:#000!important;border-top:1px solid #292929}footer h2,footer h2 i{color:#fff!important;-webkit-text-stroke-color:#fff!important}footer .kicker{color:#aaa!important}.email,.footer-bottom,.footer-bottom a{color:#fff!important}`;
  document.head.appendChild(darkTheme);
  const readableType = document.createElement('style');
  readableType.textContent = `.site-header{padding:24px 4vw!important}.logo{font-size:24px!important;line-height:.82!important}.site-header nav{gap:44px!important}.site-header nav a,.search{font-size:13px!important;letter-spacing:.04em!important}.search span{font-size:17px!important}.hero .kicker{font-size:14px!important;letter-spacing:.05em!important}.button{font-size:14px!important;padding:17px 0!important}.button span{font-size:20px!important}.project-title p{font-size:11px!important}.project-title h3{font-size:15px!important}.section-top .kicker,.section-top span{font-size:13px!important}.section-description{font-size:15px!important}`;
  document.head.appendChild(readableType);
  const heroImageStyle = document.createElement('style');
  heroImageStyle.textContent = `.hero-image img{display:block!important;width:100%!important;height:100%!important;object-fit:contain!important;background:#000!important}.hero-image:after{display:none!important}`;
  document.head.appendChild(heroImageStyle);
  const heroBackgroundStyle = document.createElement('style');
  heroBackgroundStyle.textContent = `.hero{position:relative;isolation:isolate;grid-template-columns:1fr!important;background-size:cover!important;background-position:center 50%!important;transition:none!important}.hero-image{display:none!important}.hero:before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.78) 0%,rgba(0,0,0,.58) 25%,rgba(0,0,0,.18) 52%,rgba(0,0,0,0) 78%);z-index:-1}.hero:after{content:'';position:absolute;inset:0;background-image:var(--next-bg);background-size:cover;background-position:center 50%;opacity:0;z-index:-2;pointer-events:none}.hero.color-dissolve:after{animation:softFade 900ms ease-in-out forwards}@keyframes softFade{0%{opacity:0}100%{opacity:1}}.hero>*{position:relative;z-index:1}.hero-copy{max-width:760px}`;
  document.head.appendChild(heroBackgroundStyle);
  const heroBackgrounds = ['thumbnail.png','MAGIC_FOR_MAIN.png','20261225_145850.png'];
  let heroBackgroundIndex = 0;
  const updateHeroBackground = () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const nextBackground = `url("${heroBackgrounds[heroBackgroundIndex]}")`;
    if (!hero.dataset.ready) {
      hero.style.setProperty('background-image', nextBackground, 'important');
      hero.dataset.ready = 'true';
    } else {
      hero.style.setProperty('--next-bg', nextBackground);
      hero.classList.remove('color-dissolve');
      void hero.offsetWidth;
      hero.classList.add('color-dissolve');
      setTimeout(() => {
        hero.style.setProperty('background-image', nextBackground, 'important');
        hero.classList.remove('color-dissolve');
      }, 900);
    }
    heroBackgroundIndex = (heroBackgroundIndex + 1) % heroBackgrounds.length;
  };
  updateHeroBackground();
  setInterval(updateHeroBackground, 3000);
  const projectIds = ['dragon', 'soul', 'stark'];
  const logo = document.querySelector('.logo');
  if (logo) { logo.innerHTML = 'JUDRA<br><span>VFX</span>'; logo.style.cssText = 'font-family:Arial,"Noto Sans KR",sans-serif;font-size:24px;font-weight:700;line-height:.82;letter-spacing:-.08em;color:#fff;text-decoration:none;'; }
  const logoAccent = document.querySelector('.logo span');
  if (logoAccent) logoAccent.style.color = '#d4ff36';
  const mainHeader = document.querySelector('.site-header');
  if (mainHeader) mainHeader.style.cssText += 'position:fixed;top:0;left:0;right:0;width:100%;z-index:100;height:88px;';
  const firstTitle = document.querySelector('.project-card h3');
  if (firstTitle) firstTitle.textContent = 'MECH DRAGON COMBAT FX';
  const heroVisual = document.querySelector('.hero-image');
  if (heroVisual) heroVisual.innerHTML = '<img src="thumbnail.png" alt="Mech Dragon Combat FX thumbnail">';
  const heroKicker = document.querySelector('.hero-copy .kicker');
  const heroTitle = document.querySelector('.hero-copy h1');
  const heroIntro = document.querySelector('.hero-copy .intro');
  if (heroKicker) { heroKicker.style.display = 'block'; heroKicker.innerHTML = '<span style="color:#d4ff36;font-size:21px;text-shadow:0 0 5px #d4ff36,0 0 14px rgba(212,255,54,.8)">•</span>&nbsp; JUNYONG LEE &nbsp;&nbsp;/&nbsp;&nbsp; FX ARTIST'; heroKicker.style.fontFamily = 'Arial, "Noto Sans KR", sans-serif'; heroKicker.style.setProperty('font-size','18px','important'); heroKicker.style.letterSpacing = '-.015em'; heroKicker.style.fontWeight = '400'; heroKicker.style.setProperty('color','#fff','important'); heroKicker.style.lineHeight = '1.35'; heroKicker.style.marginBottom = '28px'; heroKicker.style.transform = 'translateY(10px)'; }
  if (heroTitle) { heroTitle.innerHTML = 'PROCEDURAL<br>FX &amp; SIMULATION.'; heroTitle.style.fontFamily = 'Arial, "Noto Sans KR", sans-serif'; heroTitle.style.fontWeight = '700'; heroTitle.style.setProperty('font-size','clamp(51px,4.65vw,75px)','important'); heroTitle.style.letterSpacing = '-.025em'; heroTitle.style.lineHeight = '1.06'; heroTitle.style.whiteSpace = 'nowrap'; heroTitle.style.marginBottom = '32px'; }
  if (heroIntro) { heroIntro.textContent = 'Houdini를 중심으로 RBD 파괴, 파이로, 파티클, 플립 시뮬레이션을 제작합니다. 기술적 문제 해결과 시네마틱한 룩뎁을 결합해 설득력 있는 FX 장면을 구현합니다.'; heroIntro.style.wordBreak = 'keep-all'; heroIntro.style.overflowWrap = 'normal'; heroIntro.style.lineHeight = '1.8'; heroIntro.style.maxWidth = '430px'; }
  const projectButton = document.querySelector('.hero-copy .button');
  if (projectButton) { projectButton.innerHTML = 'VIEW PROJECTS <span>➘</span>'; projectButton.style.setProperty('display','inline-flex','important'); projectButton.style.setProperty('width','210px','important'); projectButton.style.setProperty('box-sizing','border-box','important'); projectButton.style.setProperty('justify-content','space-between','important'); projectButton.style.setProperty('align-items','center','important'); projectButton.style.setProperty('white-space','nowrap','important'); projectButton.style.color = '#e2e2e2'; projectButton.style.background = '#1d1d1d'; projectButton.style.border = '1px solid #666'; projectButton.style.setProperty('padding','17px 18px','important'); projectButton.style.marginTop = '30px'; projectButton.querySelector('span').style.color = '#fff'; projectButton.querySelector('span').style.fontFamily = 'Arial Black, Arial, sans-serif'; projectButton.querySelector('span').style.fontWeight = '900'; projectButton.querySelector('span').style.fontSize = '22px'; projectButton.querySelector('span').style.lineHeight = '1'; }
  const marqueeStyle = document.createElement('style');
  marqueeStyle.textContent = `.marquee{font-family:Arial,'Noto Sans KR',sans-serif!important;font-size:11px!important;letter-spacing:.04em!important;color:#c8c8c8!important}.marquee b{color:#666!important;font-size:13px!important}.section-top h2,.section-top h2 i{font-family:Arial,'Noto Sans KR',sans-serif!important;font-size:clamp(40px,5vw,72px)!important;font-weight:700!important;letter-spacing:-.055em!important}`;
  document.head.appendChild(marqueeStyle);
  const wideScreenStyle = document.createElement('style');
  wideScreenStyle.textContent = `@media(min-width:1200px){.hero{width:min(100%,1920px);min-height:min(88vh,900px);margin:0 auto}.content{width:min(100%,1800px);margin:0 auto;padding-left:7vw;padding-right:7vw}.marquee{width:min(100%,1920px);margin:0 auto}body{background:#000}}`;
  document.head.appendChild(wideScreenStyle);
  document.querySelectorAll('.project-card a').forEach((link, index) => {
    if (index < 3) link.addEventListener('click', event => {
      event.preventDefault();
      window.location.href = `project.html?id=${projectIds[index]}`;
    });
  });
});
