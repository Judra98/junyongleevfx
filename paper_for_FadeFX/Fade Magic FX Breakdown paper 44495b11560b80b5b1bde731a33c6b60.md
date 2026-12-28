# Fade Magic FX Breakdown paper

우선 시작점과 끝점의 포인트를 각 캐릭터에서 추출하여 라인을 만들고 움직임을 주었습니다. 해당 라인은 후에 생성될 매지컬 파티클의 래퍼런스로 사용됩니다.

[curve_flip_01.mp4](curve_flip_01.mp4)

1번 인풋에는 파티클이 생성될 포인트 소스, 2번 인풋에는 래퍼런스 커브, 3번 인풋에는 타겟 포인트를 연결하여 `pcopen`을 이용해 레퍼런스 커브의 위치(`P`)와 방향(`N`)을 탐색한 뒤, 커브 진행 방향(`fN`), 커브로 끌어당기는 방향(`attractDir`), 두 벡터의 외적(`cross`)으로 구한 회전 방향(`orbitdir`)을 조합해 속도(`@v`)를 제어했습니다. 커브와의 거리에 따라 `fit` 함수로 이동과 흡인 힘의 비율을 블렌딩하여, 파티클이 커브에서 벗어나지 않으면서 타겟 포인트를 향해 자연스럽게 회전하며 수렴하도록 구현했습니다.   

![image.png](image.png)

![image.png](image%201.png)

합성(Nuke) 단계에서 파티클의 밀도 구간별로 컬러와 발광(Glow)을 세밀하게 제어하기 위해 제작한 RGB 마스크 패스입니다. `pcopen`과 `pcnumfound` 함수로 지정된 반경(`radius`) 내 인접 파티클 개수를 계산하고, 이를 `fit` 함수로 `0~1` 사이 값으로 정규화했습니다. 이후 `Constant` 보간이 적용된 `density_map` 램프를 통해 밀도에 따라 Red(저밀도), Green(중밀도), Blue(고밀도) 3개 채널로 명확히 분리하여 `v@pt_density` 속성에 저장했습니다. 

![20261228_184240.png](20261228_184240.png)

![20261228_184305.png](20261228_184305.png)

Heightfield노드로 배경의 프로시저럴 terrain을 만들고 코페르니쿠스로 머터리얼까지 생성했어

![image.png](image%202.png)

![terrain_cop_png.png](terrain_cop_png.png)

이후 LabsBiome노드로 에셋을 배치했어

![image.png](image%203.png)

마법사의 매직 이펙트가 전이되는 부분에서는 이러한 레이어들을 사용했다.

[magic_layer_01.mp4](magic_layer_01.mp4)