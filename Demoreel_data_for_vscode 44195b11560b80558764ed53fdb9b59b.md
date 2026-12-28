# Demoreel_data_for_vscode

**프로시저럴 RBD 클러스터링 (Procedural RBD Clustering)**
파괴 시 조각들이 낱개로 흩어지지 않고 자연스러운 덩어리(Cluster) 단위로 쪼개지도록 컨스트레인트를 분리했습니다.

1. **클러스터 ID 부여 (VOP):** 포인트 위치(`P`)에 `Turbulence Noise`를 더해 경계를 불규칙하게 만든 뒤, `Voronoi Noise`의 셀 ID(`seed`)를 포인트 어트리뷰트로 저장했습니다.
2. **내부 / 경계 컨스트레인트 분리 (VEX):** 각 컨스트레인트 선의 양끝 포인트(`pt0`, `pt1`)가 가진 `seed` 값을 비교해, **같은 구역(내부)은 강한 결합**, **다른 구역(경계)은 약한 결합**으로 나누어 강도를 다르게 적용했습니다.

![image.png](image.png)

VOP을 통해 노이즈를 줘서 클러스터가 될 영역을 지정해준다.

![image.png](image%201.png)

노이즈에서 seed를 추출해서 클러스터 덩어리가 다른 콘스트레인은 삭제한다

![image.png](image%202.png)

다음과 같이 클러스터 끼리 콘스트레인이 생성된다.

![image.png](image%203.png)

반대로 클러스터 끼리 이어주는 콘스트레인을 생성한 후 합치면 이런 모습이다.

**스파크 방향성 및 불씨 분리 제어 (VEX in POPnet)**
단순한 원뿔형(Cone) 방출이 아닌, 실제 금속 피격 시의 불규칙한 파편감을 구현하기 위해 초기화 단계(`init_done`)에서 방향·속도·수명을 커스텀 제어했습니다.

- **듀얼 레이어 분리:** 하나의 이미터에서 `is_ember` 확률로 중력에 처지며 떨어지는 불씨(Ember)와 고속으로 튕겨 나가는 스파크(Spark)를 동시에 생성했습니다.
- **비대칭 클러스터링(Asymmetric Lobes):** 표면 법선(`N`)과 입사 방향(`v`)을 기준으로 스파크를 주력 갈래(75%)와 보조 갈래(25%)로 나누고, `pow()` 지수 분포를 적용해 중심은 뭉치고 외곽은 자연스럽게 퍼지도록 설계했습니다.
- **각도 감쇠(Angle Attenuation):** 중심에서 벗어날수록 속도와 수명을 최대 35%까지 감쇠시키고 `survival_ramp`를 연결해 샷마다 일관된 다이내믹을 유지했습니다.

![image.png](image%204.png)

**KitBash3D 에셋 파이프라인 및 머터리얼 재결합 (SOP → Solaris/Karma)**
상용 KitBash3D 에셋에 RBD 프랙처를 적용한 뒤, Solaris(Karma XPU) 환경으로 넘어갈 때 발생하는 머터리얼 유실 및 경로 충돌 문제를 해결했습니다.

- **이슈:** RBD 파괴 및 프랙처 과정에서 원본 지오메트리의 계층 구조가 변경되며, 기존 쉐이더 할당(`material_path`)이 깨지는 현상 발생.
- **해결:** SOP 단계에서 각 RBD 피스(Piece)가 원본 머터리얼 경로를 유지·참조할 수 있도록 Karma용 경로를 직접 재지정하고, Solaris 스테이징 단계에서 재바인딩(Re-binding)하여 파괴 전후의 룩뎁 일관성을 완벽하게 유지했습니다.

![image.png](image%205.png)

![image.png](image%206.png)

![image.png](image%207.png)

**커스텀 레인 스트릭 생성 (Procedural Rain Streaks, VEX)**
별도의 무거운 트레일 시뮬레이션 없이, 파티클 포인트의 속도(`v`) 정보를 활용해 렌더링에 최적화된 빗줄기(Polyline)를 직접 생성했습니다.

- **카메라 컬링 및 필터링:** 카메라 1.5m 이내 근접 빗방울과 정지 포인트(`length(v) < 0.01`)를 사전에 제거해 시인성을 확보하고 렌더 부하를 줄였습니다.
- **자연스러운 빗줄기 룩 (Head-to-Tail Fade):** 랜덤 두께(`width: 0.002~0.004`)와 투명도(`Alpha`)를 부여하고, 꼬리(`tail_pt`)의 알파값을 `0.0`으로 떨어뜨려 부드러운 그라데이션을 구현했습니다.
- **모션블러 안정화:** 머리와 꼬리 포인트에 동일한 감쇠 속도(`v * 0.25`)를 할당해, Karma XPU 렌더 시 모션블러 왜곡 없이 깔끔한 빗줄기가 표현되도록 제어했습니다.

![image.png](image%208.png)

vector cam_pos = point(1, "P", 0);
if (distance(@P, cam_pos) < 1.5) {
removepoint(0, @ptnum);
return;
}

if (length(v@v) < 0.01) {
removepoint(0, @ptnum);
return;
}

float rand_w = fit01(rand(@ptnum + 11.3), 0.002, 0.004);
float base_alpha = fit01(rand(@ptnum + 47.7), 0.08, 0.25);

float streak_len = 0.025;
int tail_pt = addpoint(0, @P - v@v * streak_len);
addprim(0, "polyline", @ptnum, tail_pt);

vector final_v = v@v * 0.25;

f@width = rand_w;
f@Alpha = base_alpha;
v@v = final_v;

setpointattrib(0, "width", tail_pt, rand_w);
setpointattrib(0, "Alpha", tail_pt, 0.0);
setpointattrib(0, "v", tail_pt, final_v);

아래는 영상 링크를 가져와서 프로젝트로 나열 할 링크들과 썸네일 이미지야. 이걸 참고해서 메인 페이지에 요소로 사용해서 데모릴 리스트를 만들어줘.

1번 영상 dragon 프로젝트

https://vimeo.com/1257730638?fl=ip&fe=ec

![thumbnail.png](thumbnail.png)

2번 영상 soul fx 프로젝트

[https://vimeo.com/1257935495?fl=ip&fe=ec](https://vimeo.com/1257935495?fl=ip&fe=ec)

![20261225_145914.png](20261225_145914.png)

3번 영상 stark house 건물 붕괴 프로젝트

https://vimeo.com/1182319599?fl=ip&fe=ec

![20261225_145850.png](20261225_145850.png)