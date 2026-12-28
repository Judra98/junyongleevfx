# STARKHOUSE_Breakdown_paper

Houdini 입문 5개월 차에 진행한 첫 RBD 파괴 프로젝트입니다. 정돈되지 않은 외부 에셋을 기반으로 다중 폭발 시퀀스를 구현하는 과정에서, 에셋 전처리부터 다단계 파괴 제어까지 다양한 시도를 하며 많은 것을 배운 시기입니다. 시행착오를 하나씩 해결해 나가며 파이프라인의 기초와 문제 해결 능력을 다졌습니다.

**Key Challenges & Solutions**

- **RBD Ready 에셋 전처리**
    - 시뮬레이션에 적합하지 않은 원본 에셋의 문제를 해결하기 위해 Blender에서 1차 정리를 진행하고, Houdini에서 모든 Mesh를 클린업하여 RBD Ready 상태로 가공했습니다.
- **Progressive Multi-Stage Destruction (Custom Constraint Wrangle)**
    - 시간차를 두고 발생하는 1·2·3차 연쇄 폭발 각본을 맞추기 위해, 단일 성질의 Constraint로는 부서질 부분과 버텨야 할 부분을 구분할 수 없는 한계가 있었습니다. 이를 해결하기 위해 충격량에 따라 상태가 변하는 다단계 Constraint 전환 시스템을 설계했습니다.
    - **1. Adaptive_Constraint:** `nearpoint`로 인접 충격량(`force`) 크기를 계산해 `@breakforce`를 초과하면, `removeprim`으로 즉시 파괴하는 대신 지정된 `s@next_constraint_name`(Soft Constraint)으로 상태를 전환해 구조적 버팀과 변형을 유도했습니다.
    - **2. 부위별 차등 파단 (Break_Soft_Constraint):** Soft 상태로 전환된 이후에는 `f@distance`를 기준으로 최종 파단 시점을 제어하되, 일반 부위(`> 1.2`)와 지붕(`Soft_roof`, `> 2.0`)의 허용 거리를 다르게 설정해 의도한 파괴 타이밍과 룩(Look)을 도출했습니다.

![image.png](image.png)

![image.png](image%201.png)

![image.png](image%202.png)

![image.png](image%203.png)