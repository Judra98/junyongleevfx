(() => {
  const paper = document.querySelector('.dragon-breakdown');
  if (!paper) return;
  const folder = 'Demoreel_data_for_vscode_dragon_v2/';
  const topics = [
    ['overview','프로젝트 개요'], ['asset','에셋 구조'], ['rbd','파괴와 재조립'],
    ['spark','스파크와 불똥'], ['rain','비와 표면 충돌'], ['tracer','예광탄'], ['comp','합성']
  ];
  function figure(file, caption) {
    const src = folder + encodeURIComponent(file);
    const media = file.endsWith('.mp4')
      ? `<video src="${src}" aria-label="${caption}" muted autoplay loop playsinline preload="metadata"></video>`
      : `<img src="${src}" alt="${caption}" loading="lazy">`;
    return `<figure>${media}<figcaption>${caption}</figcaption></figure>`;
  }
  const image = (index, caption) => figure(index ? `image ${index}.png` : 'image.png', caption);
  paper.innerHTML = `
    <div class="paper-shell">
      <nav class="paper-index" aria-label="기술서 목차"><strong>CONTENTS</strong>
        ${topics.map(([id,title]) => `<a href="#${id}">${title}</a>`).join('')}
      </nav>
      <article aria-label="Mech Dragon Combat FX 기술서">
        <section class="paper-page" aria-label="1쪽">
          <span class="folio">01 / 08</span>
          <div class="paper-columns">
          <div>
            <h2 id="overview">프로젝트 방향</h2>
            <p>이전 두 프로젝트를 마치면서 에셋의 퀄리티와 한 씬에서 보여준 FX의 다양성에 아쉬움이 남았습니다. 이번에는 디테일이 살아 있는 KitBash3D 에셋으로 RBD를 작업하고, 파괴뿐 아니라 스파크와 비까지 하나의 전투 시퀀스 안에서 보여주고 싶었습니다.</p>

          </div>
          <div>
            <h3 id="asset">KitBash3D 에셋 구조와 RBD 타깃 분리</h3>
            <p>처음 에셋을 열었을 때 가장 막막했던 부분은 지오메트리와 머터리얼의 구조였습니다. 각 컴포넌트 안에는 여러 GeomSubset이 있었고, 에셋 전체가 인스턴스로 묶여 있어 파괴할 부분만 따로 제어하기 어려웠습니다.</p>
            ${image(0, '신전의 부품과 재질 구조')}
            <p>Karma에서 이 구조를 제어할 방법을 찾아봤지만 작업에 적용할 만한 사례를 찾기 어려웠습니다. 결국 RBD 대상만 인스턴싱을 해제해 Collection으로 지정하고, LOP Import로 SOP에 가져왔습니다. 원래 name과 path는 comp_name과 comp_path에 보관한 뒤 비워 두어 Fracture에 사용할 수 있게 했습니다.</p>
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="2쪽">
          <span class="folio">02 / 08</span>
          <div class="paper-columns">
          <div>
            <h3 id="rbd">흙벽의 질감을 살린 Boolean Fracture</h3>
            <p>RBD 작업에 앞서 지오메트리를 부위별로 나눴습니다. 고대 신전 에셋인 만큼, 파괴됐을 때도 무른 흙벽의 질감이 피스 단면에 남기를 원했습니다. 참고 이미지와 같이 Grid를 변형한 뒤 Boolean Fracture에 사용하니, 의도했던 흙벽의 질감이 드러나는 세밀한 피스를 만들 수 있었습니다.</p>
            ${image(1, '변형한 Grid를 적용한 Boolean Fracture')}
            ${image(2, '분리된 파편의 단면')}
          </div>
          <div>
            <h3>Procedural RBD Clustering</h3>
            <p>Fracture로 만든 흙벽 피스들이 파괴 순간부터 낱개로 흩어지지 않고, 자연스러운 덩어리(Cluster) 단위로 떨어지도록 Constraint의 결합 강도를 조정했습니다.</p>
            <p><strong>Cluster ID 부여 (VOP).</strong> 포인트 위치 <code>P</code>에 Turbulence Noise를 더한 값을 Voronoi Noise의 입력으로 사용해 Cluster 경계를 불규칙하게 만들었습니다. 각 포인트가 속한 Voronoi 셀의 ID를 <code>seed</code>라는 포인트 어트리뷰트로 저장했습니다.</p>
            ${figure('VOP_CONSTRAINT_01.png', 'VOP Constraint Clustering · 01')}
            <p><strong>내부와 경계의 Constraint 분리 (VEX).</strong> 각 Constraint 라인의 양 끝 포인트(<code>pt0</code>, <code>pt1</code>)에서 <code>seed</code>를 읽어 비교했습니다. 두 값이 같으면 같은 Cluster 내부를 잇는 라인이므로 강하게 결합하고, 값이 다르면 Cluster 경계를 가로지르는 라인이므로 약하게 결합했습니다. 이렇게 강도에 차이를 두어 내부 피스들은 결합을 유지하면서 경계부터 분리되도록 했습니다.</p>
            ${figure('VOP_CONSTRAINT_02.png', 'VOP Constraint Clustering · 02')}
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="3쪽">
          <span class="folio">03 / 08</span>
          <div class="paper-columns">
          <div>
            <h3>RBD Procedural과 머터리얼 재할당</h3>
            <p>SOP의 RBD 결과를 매 프레임 지오메트리로 저장하면 캐시 용량과 I/O 부담이 커집니다. 피스와 애니메이션 포인트를 따로 Karma로 가져간 뒤 Houdini RBD Procedural에서 조립하기로 했습니다. 아래 식처럼 piecename을 구성해 포인트가 대응하는 피스를 찾도록 했습니다.</p>
            <pre><code>s@piecename = "/rbd_sim_frac" + prim(1, "path", 0) + "/" + s@name;</code></pre>
            <p>조립 후에는 원래 머터리얼을 다시 할당해야 했습니다. 한 메시 안에서도 폴리곤 그룹마다 Material ID가 달랐고, Solaris에서는 이 그룹이 GeomSubset으로 표현됐습니다. 자동화할 방법도 고민했지만, 이번 작업에서는 각 GeomSubset 경로를 확인해 수동으로 머터리얼을 연결했습니다.</p>
            ${image(3, 'GeomSubset별 머터리얼 할당')}
          </div>
          <div>
            <h3>Secondary Debris와 Dirt</h3>
            <p>메인 파괴에 작은 파편과 먼지를 더하기 위해 Debris Source에서 Dirt Particle을 생성했습니다. 그중 일부만 추출해 Small Debris에 사용했습니다. 각 포인트의 orient와 pscale에 랜덤 값을 줘 파편이 서로 다른 방향과 크기로 보이도록 했습니다.</p>
            ${image(4, '파편의 회전과 크기 설정')}
            ${image(5, '흩어진 작은 파편')}
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="4쪽">
          <span class="folio">04 / 08</span>
          <div class="paper-columns">
          <div>
            <h3 id="spark">피격점에서 Spark와 Ember 방향 제어</h3>
            <p>이번 프로젝트에서 가장 공을 들인 부분은 피격 지점마다 스파크의 방향과 스케일을 제어하는 로직이었습니다. 히어로 드래곤과 주변 지형에서 Hit Point를 추출하고 표면 Normal을 전송했습니다. 이 Normal과 병사의 총구 방향을 비교해 도탄 방향을 잡았습니다. POP Wrangle에서는 fan angle과 lift angle로 방출 방향의 범위를, min/max speed와 life로 스파크가 뻗는 거리와 지속 시간을 조절했습니다. 일부 입자는 Ember로 분리하고 그 비율과 속도, 수명을 따로 설정해 천천히 떨어지도록 했습니다.</p>
            <p>POP 포인트의 속도(v@v)를 따라 세그먼트가 있는 Polyline Streak를 생성했습니다. 꼬리에서 머리로 이어지는 u 값에 비선형 커브를 적용해 굵기와 투명도를 바꾸고, 백금색에서 진한 오렌지색으로 이어지는 열감을 표현했습니다. is_ember로 Spark와 Ember를 구분하고 spark_glow에는 지수 분포의 랜덤 값을 줘, 과노출을 억제하면서 발광 대비를 살렸습니다.</p>
          </div>
          <div>
            ${image(6, '스파크 방출 설정')}
          </div>
          </div>
          <div class="paper-columns" role="group" aria-label="Spark와 Ember 결과 영상 비교">
            ${figure('spark_pop.mp4', 'Ember의 비율과 낙하')}
            ${figure('spark_line_cd.mp4', 'Polyline Streak의 컬러 그라데이션')}
          </div>
        </section>
        <section class="paper-page" aria-label="5쪽">
          <span class="folio">05 / 08</span>
          <div class="paper-columns">
            <div>
              <h3>Muzzle Flash</h3>
              <p>이후 Line을 기반으로 여러 Muzzle Flash 볼륨을 만들어 총구에 랜덤하게 배치하고, 탄피 배출도 시뮬레이션했습니다.</p>
              ${image(7, '총구 섬광과 탄피')}
            <h3 id="rain">Rain Streak의 렌더 노이즈</h3>
            <p>Rain은 메인 빗줄기, Rain Splash, 표면을 타고 흐르는 Dripping의 세 레이어로 나눴습니다. 메인 빗줄기를 포인트와 Velocity Blur만으로 렌더했을 때는 노이즈가 심했습니다. 속도 반대 방향에 꼬리 포인트를 추가하고(streak_len = 0.025), 원래 포인트와 연결해 2-point Polyline을 만들었습니다. 포인트마다 굵기와 투명도에 편차를 주고 꼬리의 Alpha는 0으로 설정했습니다. Streak에 렌더러의 Motion Blur가 과하게 겹치지 않도록 최종 v@v를 0.25배로 줄였습니다. 노이즈는 줄었지만 완전히 해소되지는 않았습니다.</p>
            ${image(8, '두 점으로 만든 빗줄기')}
          </div>
          <div>
            <h3>Collision Hit 기반 Rain Splash</h3>
            <p>1차 Rain 시뮬레이션에서 Collision에 Hit된 포인트만 추출해 Splash Emitter로 사용했습니다. 기존 velocity에 -1과 bias를 곱해 위로 튀는 방향을 만든 뒤, Point Replicate로 충돌 위치마다 포인트를 복제했습니다. Cone Angle 안에서 각 포인트의 속도 방향에 편차를 주자 충돌 지점을 중심으로 Splash가 방사형으로 퍼졌습니다.</p>
            ${figure('rain_splash_emit_pts.mp4', '표면 충돌점')}
            ${figure('rain_splash_final.mp4', '충돌 후 튀는 물방울')}
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="6쪽">
          <span class="folio">06 / 08</span>
          <div class="paper-columns">
          <div>
            <h3>VDB SDF를 이용한 Dripping</h3>
            <p>건물과 드래곤 표면에서는 물방울이 튀어 오른 뒤에도 표면을 따라 흘러야 했습니다. VDB SDF를 참조하는 POP Wrangle에서 물방울이 Collision 내부에 들어오면(@depth &lt; 0) volumegradient 방향으로 위치를 보정했습니다. reflect 벡터의 Normal 성분을 90% 감쇠하고 랜덤 bias로 collisionvel과 블렌딩해, 튕김을 줄이면서 표면을 따라 미끄러지는 Dripping을 만들었습니다.</p>
            ${figure('Rain_splash_dragon.mp4', '드래곤 몸 위의 빗물')}
          </div>
          <div>
            <h3 id="tracer">Hit Frame에 맞춘 Tracer</h3>
            <p>Spark에 사용한 hit_pos와 hit_frame을 Tracer에도 사용했습니다. 피격 프레임에서 travel_frames를 빼 발사 시점을 구하고, 각 Hit Point를 병사의 muzzle_pos와 랜덤하게 매칭했습니다. last_shot[]과 cooldown으로 총구별 연사 간격을 제어해 Tracer가 도착할 때 Spark가 발생하도록 맞췄습니다. 간헐적으로 Missed Shot도 섞어 전투 씬의 밀도를 높였습니다.</p>
            ${figure('tracer_line.mp4', '피격 시점에 맞춘 탄도')}
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="7쪽">
          <span class="folio">07 / 08</span>
          <div class="paper-columns">
          <div>
            <h3 id="comp">LPE 색보정과 Wet Specular</h3>
            <p>Nuke 합성에서 라이트별로 색을 조절할 수 있도록 LPE 태그로 각 패스를 분리해 저장했습니다. 비에 젖은 표면의 Specular를 표현하고 싶었지만, KitBash3D 에셋의 복잡한 머터리얼 구조 안에서 직접 구현하기는 어려웠습니다. 메시에서 Ambient Occlusion(AO)을 추출한 뒤 Specular Map으로 변환해 합성에 사용했습니다.</p>
            ${image(9, '반사광 보정')}
          </div>
          <div>
            <h3>Rain 레이어와 Emission 합성</h3>
            <p>Rain 레이어가 배경과 자연스럽게 어울리도록 배경 시퀀스와 Multiply하고 색을 보정했습니다. Emission은 LPE 태그로 분리해 드래곤의 발광 영역을 조정했습니다.</p>
            ${image(10, '원본 rain pass')}
            ${image(11, '최종 합성 pass')}
          </div>
          </div>
        </section>
        <section class="paper-page" aria-label="8쪽">
          <span class="folio">08 / 08</span>
          <div class="paper-columns">
          <div>
            <h3>Camera와 Ray Transform으로 Lens Flare 배치</h3>
            <p>Lens Flare의 위치를 드래곤의 Ray 시작점에 정확히 맞추고 싶었습니다. 이를 위해 Camera 데이터와 Ray의 시작 Transform을 Nuke로 가져와 Flare를 배치하는 기준으로 사용했습니다.</p>
            ${image(12, '광선의 시작 위치')}
          </div>
          <div>
            <h3>Lens Flare와 Emission 룩 조정</h3>
            <p>Lens Flare는 Nuke의 기본 기능으로 구성했습니다. 보라색 계열의 광원 효과가 두드러지도록 룩을 잡고, 히어로 드래곤의 Emission에는 Blur 노드를 중첩해 발광이 주변으로 번지는 모습을 표현했습니다.</p>
            ${image(13, '보라색 렌즈 플레어')}
            ${image(14, '드래곤 발광 합성')}
          </div>
          </div>
        </section>
      </article>
    </div>`;
})();
