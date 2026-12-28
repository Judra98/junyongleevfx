const dragonSections=[
 {title:'01 / PROCEDURAL RBD CLUSTERING',lead:'파괴 시 조각들이 낱개로 흩어지지 않고 자연스러운 덩어리(Cluster) 단위로 쪼개지도록 컨스트레인트를 분리했습니다.',text:'VOP에서 포인트 위치 P에 Turbulence Noise를 더해 불규칙한 경계를 만들고, Voronoi Noise의 셀 ID(seed)를 포인트 어트리뷰트로 저장했습니다. 이후 각 컨스트레인트의 양끝 포인트 pt0, pt1의 seed를 비교해 같은 구역은 강하게, 서로 다른 구역은 약하게 결합했습니다.',code:'seed = voronoiNoise(@P + turbulence);\nif (seed(pt0) == seed(pt1))\n    constraint_strength = 1.0;\nelse\n    constraint_strength = 0.15;',images:[['image.png','VOP을 통해 노이즈를 주고 클러스터가 될 영역을 지정합니다.'],['image 1.png','노이즈에서 seed를 추출하고 서로 다른 클러스터의 컨스트레인트를 분리합니다.'],['image 2.png','클러스터 내부를 중심으로 컨스트레인트가 생성된 모습입니다.'],['image 3.png','클러스터 사이를 연결하는 컨스트레인트를 생성한 최종 구조입니다.']]},
 {title:'02 / SPARK & EMBER CONTROL',lead:'단순한 원뿔형 방출이 아닌, 금속 피격 시 발생하는 불규칙한 파편감을 구현했습니다.',text:'init_done 단계에서 하나의 이미터로부터 불씨(Ember)와 스파크(Spark)를 듀얼 레이어로 분리했습니다. 표면 법선 N과 입사 방향 v를 기준으로 주력 갈래 75%, 보조 갈래 25%를 만들고 pow() 분포로 중심은 뭉치고 외곽은 자연스럽게 퍼지도록 제어했습니다. 중심에서 벗어날수록 속도와 수명을 최대 35% 감쇠해 샷마다 일관된 다이내믹을 유지했습니다.',code:'float is_ember = rand(@id);\nvector dir = normalize(@N + @v);\ndir *= pow(rand(@id), 0.75);\n@life *= fit(angle, 0, 1, 1.0, 0.65);',images:[['image 4.png','스파크와 불씨를 분리해 방향성과 수명을 제어한 결과입니다.']]},
 {title:'03 / MATERIAL REBINDING',lead:'KitBash3D 에셋에 RBD 프랙처를 적용한 뒤 Solaris/Karma에서 머터리얼이 유실되는 문제를 해결했습니다.',text:'RBD 파괴 과정에서 원본 지오메트리의 계층 구조가 변경되며 material_path가 깨지는 현상이 발생했습니다. SOP 단계에서 각 RBD piece가 원본 머터리얼 경로를 유지하도록 Karma용 경로를 직접 재지정하고, Solaris 스테이징 단계에서 재바인딩해 파괴 전후의 룩뎁 일관성을 유지했습니다.',code:'s@material_path = s@source_material_path;\n// Solaris stage\nassign_material(piece, material_path);',images:[['image 5.png','RBD 프랙처 전 에셋과 원본 머터리얼 구조입니다.'],['image 6.png','파괴 이후에도 각 피스가 원본 머터리얼 경로를 참조합니다.'],['image 7.png','Solaris/Karma에서 재바인딩된 최종 머터리얼 결과입니다.']]},
 {title:'04 / PROCEDURAL RAIN STREAKS',lead:'무거운 트레일 시뮬레이션 없이 파티클의 속도 v를 이용해 렌더링 최적화된 빗줄기를 직접 생성했습니다.',text:'카메라 1.5m 이내의 근접 빗방울과 정지 포인트를 먼저 제거합니다. 각 포인트 뒤에 tail_pt를 추가해 polyline을 만들고, 랜덤한 width와 Alpha를 부여합니다. 꼬리의 Alpha를 0으로 떨어뜨리고 머리와 꼬리에 동일한 v * 0.25를 적용해 Karma XPU에서 안정적인 모션블러를 얻었습니다.',code:'if (distance(@P, cam_pos) < 1.5) removepoint(0,@ptnum);\nint tail_pt = addpoint(0, @P - v@v * 0.025);\naddprim(0, "polyline", @ptnum, tail_pt);\nsetpointattrib(0, "Alpha", tail_pt, 0.0);',images:[['image 8.png','파티클 포인트에서 직접 생성한 procedural rain streak 결과입니다.']]}
];
const key=new URLSearchParams(location.search).get('id')||'dragon';
if(key==='dragon'){
const paperLoader = document.createElement('script');
paperLoader.src = 'dragon-paper.js';
document.head.appendChild(paperLoader);
setTimeout(()=>{const cover=document.querySelector('.hero-cover');if(cover){cover.innerHTML='<iframe src="https://player.vimeo.com/video/1257730638?autoplay=1&muted=1&loop=1&autopause=0&controls=1" title="Mech Dragon Combat FX" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';const frame=cover.querySelector('iframe');frame.style.cssText='display:block;width:100%;height:100%;border:0;';}},0);
 document.title='MECH DRAGON COMBAT FX | Jun yong';
 document.querySelector('.logo').innerHTML='JUDRA<br><span>VFX</span>';
 document.querySelector('.logo span').style.color='#d4ff36';
 document.querySelector('.logo').style.cssText='font-family:Arial,"Noto Sans KR",sans-serif;font-size:24px;font-weight:700;line-height:.82;letter-spacing:-.08em;color:#fff;text-decoration:none;';
 document.querySelector('header').style.cssText='position:fixed;top:0;left:0;right:0;width:100%;height:88px;padding:24px 4vw;z-index:100;background:#000;display:flex;align-items:flex-start;justify-content:space-between;';
 setTimeout(()=>{const h=document.querySelector('.hero-meta h1'),e=document.querySelector('.hero-meta .eyebrow'),t=document.querySelector('.hero-meta .type'),d=document.querySelector('.hero-meta .desc'),hero=document.querySelector('.project-hero');if(hero)hero.style.paddingTop='125px';if(h){h.innerHTML='MECH DRAGON<br>COMBAT FX';h.style.fontSize='clamp(36px,4vw,62px)';h.style.letterSpacing='-.035em';h.style.lineHeight='1.02';}if(e)e.textContent='PERSONAL PROJECT / 2027';if(t)t.textContent='MULTI-LAYERED FX · RBD · PYRO · PARTICLE';if(d)d.textContent='프로시저럴 RBD 클러스터링과 VEX 기반의 비대칭 히트 스파크, 레인 스트릭을 결합한 복합 전투 시퀀스입니다. KitBash3D 에셋의 머터리얼 경로를 Solaris/Karma XPU까지 유실 없이 연결하여 파괴 전후의 룩뎁 일관성을 완성했습니다.';document.querySelectorAll('.breakdown-copy>p:not(.eyebrow):not(.lead),.breakdown-media figcaption').forEach(el=>el.style.color='#d0d0d0');},0);
 document.title='DRAGON / FX PROJECT | Jun yong';
 document.querySelector('#project').innerHTML=`<section class="project-hero"><div class="hero-cover"><img src="thumbnail.png" alt="Dragon FX project"></div><div class="hero-meta"><p class="eyebrow">PROJECT / 2026</p><h1>DRAGON /<br>FX PROJECT</h1><p class="type">CREATURE FX · DEMOREEL</p><p class="desc">프로시저럴 RBD와 VEX 기반의 파괴, 스파크, 머터리얼 파이프라인, 레인 스트릭을 하나의 FX 프로젝트로 정리한 브레이크다운입니다.</p><a class="video-button" href="https://vimeo.com/1257730638?fl=ip&fe=ec" target="_blank">WATCH VIMEO REEL ↗</a></div></section><section class="dragon-breakdown">${dragonSections.map(s=>`<section class="breakdown-section"><div class="breakdown-copy"><p class="eyebrow">${s.title}</p><p class="lead">${s.lead}</p><p>${s.text}</p><pre><code>${s.code}</code></pre></div><div class="breakdown-media">${s.images.map(x=>`<figure><img src="${x[0]}" alt="${x[1]}"><figcaption>${x[1]}</figcaption></figure>`).join('')}</div></section>`).join('')}</section>`;
} else {
  const projects = new Map([
    ['vemon', ['Vemon - Character Study', 'Illustration', 'Vemon - Character Study.png', null, 'A personal illustration study focusing on organic forms, lighting, and surface textures.']],
    ['soul', ['Magical Fade FX', 'FX 작업물 · Magical Fade · Particles', '20261225_145914.png', '1257935495', '파티클로 마법 효과가 서서히 사라지는 순간을 표현한 작업입니다.']],
    ['stark', ['Stark House: RBD & Explosion', 'RBD · Pyro · Mantra', '20261225_145850.png', '1182319599', 'Houdini의 RBD와 Pyro 시뮬레이션으로 세 차례의 폭발에 따라 말리부 저택이 단계적으로 붕괴하는 시퀀스를&nbsp;제작했습니다.']],
    ['showreel-2023', ['Junyong Lee - Showreel 2023', 'Motion Graphics · 2023', '2023_title_png.png', '1258043866', '대학 시절 영상과 3D에 대한 흥미를 바탕으로 제작한 모션그래픽 및 3D 아트워크 과제들을 엮은 쇼릴입니다.<br>차량을 활용한 라이팅·룩뎁 연구부터 추상적인 지오메트리와 질감 표현, HUD/타이포그래피 기반의 그래픽 연출까지 다양한 시각적 스타일을 실험하며 3D 툴과 영상 편집의 기본기를 다졌던 초기 작업 모음입니다.']],
    ['exhibition-2023', ['Exhibition Main Title Film 2023', 'Motion Graphics · 2023', 'graduation_title.png', '1258044196', '졸업전시회 주제였던 ‘YOUR TEXTURE’를 바탕으로, 학과 홍보 영상 및 전시장 입구 대형 미디어아트로 제작한 작품입니다.<br>전시회에 참여한 다양한 학생들의 개성과 작업 주제를 하나의 핵심 조형인 알파벳 ‘T’에 담아, 자연물(식물·암석)과 유기적 형태, 네온 라이팅, 디지털 픽셀·타이포그래피 등 상반된 질감과 스타일로 변주해 시각화했습니다.']]
  ]);
  if (projects.has(key)) {
    const [title, category, cover, vimeo, description = '프로젝트 소개 준비 중'] = projects.get(key);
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
    document.querySelector('.back').href = 'index.html#projects';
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
      ${archiveEntries ? `<article class="archive-gallery" aria-label="작품 이미지와 설명">
        ${archiveEntries.map(({ image, caption }, index) => `<figure>
          <img src="${image}" alt="${title} · 작품 이미지 ${index + 1}" loading="lazy">
          ${caption ? `<figcaption>${caption}</figcaption>` : ''}
        </figure>`).join('')}
      </article>` : '<section class="fade-breakdown"></section>'}`;
    if (!archiveEntries) {
      const paper = document.createElement('script');
      paper.src = key === 'stark' ? 'stark-paper.js' : 'fade-paper.js';
      document.head.appendChild(paper);
    }
  } else { location.replace('index.html#projects'); }
}
const readability=document.createElement('style');readability.textContent=`body{font-family:Arial,'Noto Sans KR',sans-serif;background:#000;color:#fff}.site-header,header{background:#000;color:#fff}.logo,.back,.hero-meta h1,.hero-meta .desc,.video-button{color:#fff}.hero-meta .eyebrow,.breakdown-copy .eyebrow{font-family:Arial,'Noto Sans KR',sans-serif;font-size:14px;font-weight:600;letter-spacing:.04em;color:#aaa}.hero-meta .type{font-family:Arial,'Noto Sans KR',sans-serif;font-size:14px;color:#aaa}.hero-meta .desc{font-size:16px;line-height:1.75}.breakdown-section{border-top-color:#292929}.breakdown-copy .lead{font-size:23px;line-height:1.45;margin:36px 0 24px;color:#fff}.breakdown-copy>p:not(.eyebrow):not(.lead){font-size:16px;line-height:1.8;color:#b8b8b8;max-width:460px}.breakdown-copy pre{background:#0d0d0d;color:#a8a8a8;border:1px solid #242424;font-size:13px;line-height:1.7}.hero-cover,.breakdown-media,.breakdown-media figure,.breakdown-media img{background:#000!important}.breakdown-media{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}.breakdown-media figure{margin:0!important}.breakdown-media figure:only-child{grid-column:1/-1}.breakdown-media figcaption{font-family:Arial,'Noto Sans KR',sans-serif;font-size:14px!important;font-weight:600;line-height:1.65;color:#aaa;padding-top:14px}.video-button{display:inline-flex;align-items:center;gap:12px;font-family:Arial,'Noto Sans KR',sans-serif;font-size:14px;font-weight:600;letter-spacing:.03em;border:1px solid #666;border-radius:2px;padding:14px 18px}.video-button:before{content:'▶';display:inline-grid;place-items:center;width:20px;height:20px;border:1px solid #fff;border-radius:50%;font-size:9px}@media(max-width:800px){.breakdown-media{grid-template-columns:1fr}}`;document.head.appendChild(readability);
const detailStyle=document.createElement('style');detailStyle.textContent=`.dragon-breakdown{padding:0 8vw 120px}.breakdown-section{display:grid;grid-template-columns:.72fr 1.28fr;gap:7vw;padding:110px 0;border-top:1px solid #c6c0b7}.breakdown-copy{padding-top:8px}.breakdown-copy .lead{font-size:20px;line-height:1.35;letter-spacing:-.03em;margin:36px 0 22px}.breakdown-copy>p:not(.eyebrow):not(.lead){font-size:14px;line-height:1.7;color:#555;max-width:430px}.breakdown-copy pre{background:#171717;color:#d4ff36;padding:22px;overflow:auto;font:12px/1.6 'DM Mono',monospace;margin-top:34px}.breakdown-media figure{margin:0 0 28px}.breakdown-media img{display:block;width:100%;aspect-ratio:16/9;object-fit:contain;background:#111}.breakdown-media figcaption{font:11px 'DM Mono',monospace;color:#666;padding-top:10px}.breakdown-media figure:not(:first-child){margin-top:38px}@media(max-width:800px){.dragon-breakdown{padding:0 6vw 70px}.breakdown-section{display:flex;flex-direction:column;gap:38px;padding:70px 0}.breakdown-copy .lead{font-size:18px}}`;document.head.appendChild(detailStyle);
