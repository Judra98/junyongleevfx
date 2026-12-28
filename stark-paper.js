(() => {
  const root = document.querySelector('.fade-breakdown');
  if (!root) return;
  function figure(file, caption) {
    const src = 'starkhouse_breakdown/' + encodeURIComponent(file);
    const media = file.endsWith('.mp4')
      ? `<video src="${src}" aria-label="${caption}" autoplay muted loop playsinline preload="metadata"></video>`
      : `<img src="${src}" alt="${caption}" loading="lazy">`;
    return `<figure>${media}<figcaption>${caption}</figcaption></figure>`;
  }
  const pages = [
    ['setup', '에셋 전처리와 파괴 설계',
      `<h2>프로젝트 배경</h2>
      <p>Houdini 입문 5개월 차에 진행한 첫 RBD 파괴 프로젝트입니다. 정돈되지 않은 외부 에셋을 기반으로 다중 폭발 시퀀스를 구현하는 과정에서, 에셋 전처리부터 다단계 파괴 제어까지 다양한 시도를 하며 많은 것을 배운 시기입니다. 시행착오를 하나씩 해결해 나가며 파이프라인의 기초와 문제 해결 능력을 다졌습니다.</p>
      <h3>시뮬레이션에 쓸 수 있는 저택 만들기</h3>
      <p>외부에서 가져온 저택 에셋은 그대로 RBD 시뮬레이션에 투입하기 어려웠습니다. Blender에서 원본을 먼저 정리한 뒤 Houdini로 가져와 각 Mesh를 클린업했습니다. 이렇게 RBD Ready 상태를 만드는 작업이 파괴 세팅의 출발점이었습니다.</p>`,
      `<h3>세 번의 폭발 사이에 무엇이 남아야 할까?</h3>
      <p>첫 충격에 건물 전체가 무너지면 두 번째와 세 번째 폭발에서 보여 줄 변화가 사라집니다. 반대로 결합을 강하게 유지하면 피격 부위까지 한 덩어리로 버팁니다. 그래서 충격을 받은 순간과 실제로 연결이 끊어지는 순간을 별개의 조건으로 다뤘습니다.</p>
      <p>먼저 주변의 힘을 읽어 Glue를 Soft로 전환하고, Soft 상태에서는 부위별 허용 거리를 넘었을 때 최종 파단이 일어나도록 구성했습니다.</p>`],
    ['constraint', '충격에 따른 상태 전환',
      `<h3>Adaptive_Constraint · 힘을 읽고 Soft로 전환하기</h3>
      <p>각 Constraint 위치에서 <code>nearpoint</code>로 인접 포인트를 찾고, 그 포인트의 <code>force</code> 벡터 길이를 <code>@breakforce</code>와 비교했습니다. 임계값을 넘었을 때 다음 상태가 지정돼 있으면 <code>s@next_constraint_name</code>을 현재 Constraint 이름에 할당했습니다. 연결이 Soft 상태로 남아 충격 이후의 변형을 표현할 수 있습니다.</p>
      ${figure('image.png','Adaptive_Constraint에서 force 크기와 breakforce를 비교하는 Wrangle')}`,
      `<h3>일반 부위 · Soft 전환 이후의 파단</h3>
      <p>Soft로 바뀐 연결을 언제까지 유지할지는 별도 Wrangle에서 결정했습니다. 일반 부위는 그룹 조건으로 <code>Soft_roof</code>를 제외하고, <code>f@distance</code>가 1.2를 넘으면 <code>removeprim</code>으로 해당 Constraint를 제거했습니다.</p>
      ${figure('image 1.png','Break_Soft_Constraint · 지붕을 제외한 부위의 파단 조건')}`],
    ['roof', '지붕의 파단 조건',
      `<h3>Soft_roof · 지붕에 더 긴 변형 구간 주기</h3>
      <p>지붕은 일반 부위보다 더 변형된 뒤 떨어져야 했습니다. <code>Soft_roof</code> 그룹만 따로 선택해 허용 거리를 2.0으로 설정했습니다. 일반 부위와 같은 Soft 상태라도 최종 파단에 이르는 시점을 다르게 조정할 수 있었습니다.</p>
      ${figure('image 2.png','Break_Soft_roof_Constraint · distance가 2.0을 넘을 때 연결 제거')}`,
      `<h3>Second_cut · 위치 조건으로 연결 선별하기</h3>
      <p>Second_cut에서는 다음 Constraint 이름이 <code>Soft_roof</code>인 요소를 대상으로 Y 위치를 검사했습니다. <code>@P.y &lt; -10</code>인 Primitive를 제거해 거리 조건과 별도로 특정 높이 아래의 연결을 정리했습니다.</p>
      ${figure('image 3.png','Second_cut의 그룹 필터와 Y 위치 조건')}`],
    ['comparison', '거리 조건 테스트',
      `<h3>파단 테스트 · f@distance_2</h3>
      <p>두 테스트 클립에서는 지붕과 주변 부재가 얼마 동안 연결된 채 움직이는지, 어느 순간부터 독립적인 피스로 떨어지는지를 비교할 수 있습니다.</p>
      ${figure('f@distance_2.mp4','거리 조건 테스트 · f@distance_2')}`,
      `<h3>파단 테스트 · f@distance_4</h3>
      <p>이 프로젝트에서 배운 점은 파괴의 타이밍을 조절할 때 결합 강도뿐 아니라 Constraint가 어떤 상태를 거쳐 끊어지는지도 살펴야 한다는 것이었습니다.</p>
      ${figure('f@distance_4.mp4','거리 조건 테스트 · f@distance_4')}`]
  ];
  root.innerHTML = `<div class="paper-shell"><nav class="paper-index" aria-label="기술서 목차"><strong>CONTENTS</strong>
    ${pages.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>
    <article aria-label="Stark House 기술서">${pages.map(([id, , left, right], index) => `
      <section class="paper-page" id="${id}" style="scroll-margin-top:100px" aria-label="${index + 1}쪽">
        <span class="folio">0${index + 1} / 04</span>
        <div class="paper-columns"><div>${left}</div><div>${right}</div></div>
      </section>`).join('')}</article></div>`;
})();
