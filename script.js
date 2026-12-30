document.addEventListener('DOMContentLoaded', () => {
  const projectsSection = document.querySelector('#projects');
  if (projectsSection) {
    const videoIntro = document.createElement('section');
    videoIntro.className = 'video-intro';
    videoIntro.innerHTML = '<div class="video-intro-frame"><iframe src="https://player.vimeo.com/video/1257918091?autoplay=1&muted=1&loop=1&autopause=0&controls=1" title="JUDRA VFX showreel" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>';
    
    projectsSection.before(videoIntro);
    const videoStyle = document.createElement('style');
    videoIntro.insertAdjacentHTML('beforeend', '<a class="reel-explore" href="#projects">SCROLL TO EXPLORE<span aria-hidden="true"></span></a>');
    videoStyle.textContent = `
      .video-intro {display:flex;flex-direction:column;align-items:center;background:#000;padding:176px 0 0}
      .video-intro {row-gap:12px}
      .video-intro-frame {width:min(66.67%,calc(max(220px,100vh - 264px) * 1.77778));aspect-ratio:16/9;position:relative;background:#000}
      .video-intro-frame::after {content:"";position:absolute;inset:auto 0 0;height:2px;background:#000;pointer-events:none}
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
      @media(max-width:720px){.video-intro{padding:164px 12px 0}.video-intro-frame{width:100%}.reel-explore{height:64px}}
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
  const projectIds = ['dragon', 'soul', 'stark'];
  const logo = document.querySelector('.logo');
  if (logo) { logo.innerHTML = 'JUDRA<br><span>VFX</span>'; logo.style.cssText = 'font-family:Arial,"Noto Sans KR",sans-serif;font-size:24px;font-weight:700;line-height:.82;letter-spacing:-.08em;color:#fff;text-decoration:none;'; }
  const logoAccent = document.querySelector('.logo span');
  if (logoAccent) logoAccent.style.color = '#d4ff36';
  const mainHeader = document.querySelector('.site-header');
  if (mainHeader) mainHeader.style.cssText += 'position:fixed;top:0;left:0;right:0;width:100%;z-index:100;height:88px;';
  const firstTitle = document.querySelector('.project-card h3');
  if (firstTitle) firstTitle.textContent = 'MECH DRAGON COMBAT FX';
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
