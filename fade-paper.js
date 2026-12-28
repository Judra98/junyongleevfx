(() => {
  const root = document.querySelector('.fade-breakdown');
  if (!root) return;
  function figure(file, caption) {
    const src = 'paper_for_FadeFX/' + encodeURIComponent(file);
    const media = file.endsWith('.mp4')
      ? `<video src="${src}" aria-label="${caption}" autoplay muted loop playsinline preload="metadata"></video>`
      : `<img src="${src}" alt="${caption}" loading="lazy">`;
    return `<figure>${media}<figcaption>${caption}</figcaption></figure>`;
  }
  const pages = [
    {
      id: 'trajectory', label: 'Reference Curve와 Velocity',
      left: `<h2>두 캐릭터를 잇는 Reference Curve</h2>
        <p>마법이 한 캐릭터에서 다른 캐릭터로 전이되는 경로를 먼저 잡았습니다. 두 캐릭터에서 시작점과 끝점으로 쓸 포인트를 추출하고, 두 점을 잇는 라인에 움직임을 주었습니다. 이후 파티클의 진행 방향은 이 Reference Curve를 기준으로 제어했습니다.</p>
        ${figure('curve_flip_01.mp4','캐릭터에서 추출한 시작점과 끝점을 잇는 Reference Curve')}`,
      right: `<h3>커브를 따라 회전하는 Particle</h3>
        <p>VEX의 첫 번째 입력에는 파티클 소스, 두 번째에는 Reference Curve, 세 번째에는 타깃 포인트를 연결했습니다. <code>pcopen</code>으로 커브 주변을 탐색해 위치(<code>P</code>)와 방향(<code>N</code>)을 구했습니다.</p>
        ${figure('image.png','Reference Curve를 참조하는 파티클 세팅')}
        <p>커브를 따라가는 방향(<code>fN</code>)과 커브 쪽으로 끌어당기는 방향(<code>attractDir</code>)의 외적으로 회전 방향(<code>orbitdir</code>)을 구했습니다. 세 방향을 조합해 <code>@v</code>를 설정하고, 커브까지의 거리를 <code>fit</code>으로 매핑해 전진과 흡인의 비율을 조절했습니다. 그 결과 파티클이 경로 주변을 회전하면서 타깃으로 수렴합니다.</p>
        ${figure('image 1.png','커브를 기준으로 제어한 Particle Velocity')}`
    },
    {
      id: 'density', label: '밀도 기반 RGB 마스크',
      left: `<h3>인접 파티클 수로 밀도 측정하기</h3>
        <p>Nuke에서 파티클이 성긴 부분과 밀집한 부분의 컬러와 Glow를 따로 조절하고 싶었습니다. 이를 위해 각 포인트에서 <code>pcopen</code>으로 지정 반경 안을 탐색하고, <code>pcnumfound</code>로 찾은 이웃의 수를 세었습니다. 이 값을 <code>fit</code>으로 0~1 범위에 맞춰 밀도 마스크의 입력으로 사용했습니다.</p>
        ${figure('20261228_184240.png','파티클 밀도를 기준으로 한 RGB 마스크 작업 · 01')}`,
      right: `<h3>밀도 구간을 합성용 채널로 분리하기</h3>
        <p><code>density_map</code> 램프의 보간을 Constant로 설정했습니다. 저밀도는 Red, 중밀도는 Green, 고밀도는 Blue에 할당한 뒤 결과를 <code>v@pt_density</code>에 저장했습니다. 이렇게 만든 RGB 패스를 이용하면 Nuke에서 원하는 밀도 구간만 선택해 발광과 색을 보정할 수 있습니다.</p>
        ${figure('20261228_184305.png','파티클 밀도를 기준으로 한 RGB 마스크 작업 · 02')}`
    },
    {
      id: 'terrain', label: 'Terrain과 Copernicus',
      left: `<h3>HeightField로 배경 지형 구성하기</h3>
        <p>캐릭터와 FX가 놓이는 배경은 Houdini의 HeightField 노드로 제작했습니다. 지형의 형태를 프로시저럴하게 구성한 뒤, Copernicus에서 지형에 사용할 머터리얼을 만들었습니다.</p>
        ${figure('image 2.png','HeightField 기반 Terrain')}
        ${figure('terrain_cop_png.png','Copernicus로 제작한 Terrain 머터리얼')}`,
      right: `<h3>Labs Biome을 이용한 에셋 배치</h3>
        <p>지형과 머터리얼을 구성한 다음, Labs Biome 노드로 배경 에셋을 배치했습니다.</p>
        ${figure('image 3.png','Labs Biome을 이용한 배경 에셋 배치')}`
    },
    {
      id: 'layers', label: '마법 전이 레이어',
      left: `<h3>마법 전이 구간의 FX 레이어</h3>
        <p>마법사의 이펙트가 전이되는 구간에는 여러 레이어를 사용했습니다. 아래 영상과 오른쪽 두 영상에서 이 구간에 사용한 각 레이어의 움직임을 비교할 수 있습니다.</p>
        ${figure('magic_layer_01.mp4','마법 전이 · 레이어 01')}`,
      right: `${figure('magic_layer_02.mp4','마법 전이 · 레이어 02')}
        ${figure('magic_layer_03.mp4','마법 전이 · 레이어 03')}`
    }
  ];
  root.innerHTML = `<div class="paper-shell">
    <nav class="paper-index" aria-label="기술서 목차"><strong>CONTENTS</strong>
      ${pages.map(page => `<a href="#${page.id}">${page.label}</a>`).join('')}
    </nav>
    <article aria-label="Magical Fade FX 기술서">
      ${pages.map((page, i) => `<section class="paper-page" id="${page.id}" style="scroll-margin-top:100px" aria-label="${i+1}쪽">
        <span class="folio">0${i+1} / 04</span>
        <div class="paper-columns"><div>${page.left}</div><div>${page.right}</div></div>
      </section>`).join('')}
    </article>
  </div>`;
})();
