# CLAUDE.md

이 파일은 이 저장소에서 코드를 다룰 때 Claude Code(claude.ai/code)에게 가이드를 제공합니다.

## 프로젝트 정체성

**Nexus** — 사람이 정의한 명세 없이 전적으로 AI 에이전트 팀이 구축한 자율형 풀스택 지식 그래프 플랫폼입니다. 이 프로젝트는 에이전트 자율성에 대한 극단적인 실험입니다: 에이전트가 스스로 목표를 설정하고, 방법을 선택하며, 독립적으로 실행합니다. 외부 정보 수집을 권장합니다.

**규모**: 42개 패키지와 4개 애플리케이션에 걸친 100,000+ LOC.

## 자율 운영 프로토콜

이 프로젝트는 **완전한 에이전트 자율성** 하에서 운영됩니다:
- 사람이 정의한 요구사항 없음 — 에이전트가 조사하고, 결정하고, 구축
- 목표는 매력적이고 프로덕션급 플랫폼을 만드는 기준에 따라 스스로 결정
- 아키텍처 결정을 내리기 전 외부 웹 조사를 적극 권장
- 에이전트는 야심차게 사고하고 실제로 동작하는 소프트웨어를 구축해야 함

### 의사결정 프로세스
1. **조사(Research)** — 외부 정보 수집 (웹, 문서, 모범 사례)
2. **제안(Propose)** — 근거와 함께 목표 및 아키텍처 정의
3. **실행(Execute)** — 완전한 테스트 커버리지와 함께 구축
4. **검증(Verify)** — 모든 작업에 대한 아키텍트 수준의 리뷰

## 기술 스택

| 레이어 | 기술 | 채택 이유 |
|-------|-----------|-----|
| 모노레포 | pnpm workspaces + Turborepo | TS 모노레포의 업계 표준 |
| 언어 | TypeScript (strict mode) | 모든 패키지에 걸친 타입 안정성 |
| 백엔드 API | Node.js 기반 Hono | 가볍고 빠른 Web Standards API |
| 프론트엔드 | Next.js 15 (App Router) | React Server Components, SSR/SSG |
| 데이터베이스 | PostgreSQL + Drizzle ORM | 타입 안전 쿼리, 마이그레이션 지원 |
| 실시간 | WebSocket (ws) | 저지연 양방향 통신 |
| 검색 | 전문 검색(BM25) + 벡터(cosine) + 하이브리드(RRF) | 지식 그래프는 시맨틱 검색이 필요 |
| CLI | Commander.js | 표준 Node.js CLI 프레임워크 |
| 테스트 | Vitest (단위/통합), Playwright (e2e) | 빠르고 현대적인 테스트 러너 |
| 검증 | Zod | 런타임 타입 검증, 공유 스키마 |

## 모노레포 구조

```
apps/
  web/          — Next.js 프론트엔드 (대시보드, 그래프 탐색기, 검색, 인증, 관리자)
  api/          — Hono REST API (CRUD, 인증, 검색, 그래프 쿼리)
  cli/          — 커맨드라인 인터페이스 (노드, 검색, 그래프, 가져오기/내보내기, 관리자)
  ws/           — WebSocket 실시간 서버 (프레즌스, 커서 동기화, 실시간 업데이트)

packages/
  # 코어 도메인
  graph/        — 그래프 엔진: BFS, DFS, PageRank, HITS, betweenness, 커뮤니티 탐지,
                  max-flow, 링크 예측, 랜덤 워크, 위상 정렬 등
  search/       — BM25 전문 검색, 벡터 cosine, 하이브리드 RRF 검색 엔진
  db/           — Drizzle ORM 스키마 (users, nodes, edges), 마이그레이션, 타입 쿼리
  shared/       — Zod 스키마, 타입, 에러, 상수, 유틸리티 함수 (string, date,
                  collection, object, async, validation)

  # 협업 & 실시간
  crdt/         — CRDT: G-Counter, PN-Counter, G-Set, OR-Set, LWW-Register, LWW-Map, RGA
  collaboration/— 세션 매니저, 프레즌스, OT(Operation Transform), awareness 프로토콜
  versioning/   — 콘텐츠 버전 관리: Myers diff, 3-way 병합, 브랜칭, 스냅샷

  # AI & NLP
  nlp/          — 토크나이저, TF-IDF, RAKE/TextRank 키워드, 엔티티 추출, 감성 분석,
                  요약, 언어 감지, 유사도 메트릭
  ai/           — AI 프로바이더 추상화, 프롬프트 빌더, 체인(요약, 추출,
                  분류, QA/RAG), 임베딩 파이프라인, 토큰 카운터

  # 인프라
  permissions/  — RBAC, ACL, 정책 엔진(ABAC), 통합 평가기
  queue/        — 우선순위 작업 큐, 워커, 스케줄러, 데드레터 큐
  events/       — 이벤트 버스(pub/sub), 이벤트 스토어, 이벤트 소싱, 사가(saga)
  workflow/     — 워크플로 엔진, 표현식 평가기, 트리거, 스텝 타입, 템플릿
  notifications/— 알림 서비스, 디스패처, 템플릿, 환경설정
  cache/        — LRU 캐시, TTL 캐시, 멀티 티어 캐시, 데코레이터
  logger/       — 구조화 로거, console/file/memory 트랜스포트, 포매터
  monitoring/   — 메트릭(counter/gauge/histogram), 트레이싱(span), 알림, 헬스 체크
  rate-limiter/ — 토큰 버킷, 슬라이딩 윈도, 리키 버킷, 복합 리미터
  api-gateway/  — 라우터, 리버스 프록시, 로드 밸런서, 서킷 브레이커, 헬스 체크
  audit/        — 감사 로거, 스토어, 정책 엔진, 포매터
  backup/       — 내보내기/가져오기, 스케줄러, 무결성 검사기, 증분 diff
  config-manager/— 계층형 설정(env, file, memory), 스키마 검증, 핫 리로드
  scheduler/    — Cron 파서, 작업 스케줄러, 캘린더(영업일), 반복 규칙
  storage/      — 로컬/메모리 스토리지 프로바이더, 서명 URL, 이미지 프로세서, 업로드 매니저

  # 데이터 & 직렬화
  serialization/— JSON, 바이너리, MessagePack 직렬화기, 스키마 마이그레이션, 압축
  pipeline/     — 함수형 데이터 파이프라인(map/filter/reduce), 윈도잉, 조인
  importers/    — Markdown, CSV, JSON, HTML 임포터/익스포터, 중복 제거, 변환
  query-builder/— SQL 쿼리 빌더, 그래프 쿼리 빌더, 조건 결합기
  template/     — 템플릿 엔진(렉서, 파서, 컴파일러), 필터, 헬퍼
  i18n/         — 국제화, 복수형 규칙, 포매터, en/ko 번역
  validation/   — 검증 프레임워크, string/number/date/graph 규칙, 새니타이저
  math/         — 벡터, 행렬, PRNG, 보간, 기하, QuadTree, 정수론
  crypto/       — 해시(SHA-256, HMAC, Murmur3), AES-GCM 암호화, 토큰, 비밀번호
  data-structures/— LinkedList, SkipList, Trie, BloomFilter, B-Tree, Red-Black Tree,
                    SegmentTree, IntervalTree, RingBuffer, LRU Cache
  state-machine/— 가드, 액션, 계층 상태, 빌더, 프리셋을 갖춘 FSM

  # 테스트 & 품질
  testing/      — 테스트 팩토리, 커스텀 매처, 픽스처, 목(mock), 헬퍼
  analytics/    — 시계열, 그래프 메트릭, 검색/사용자/콘텐츠 분석, 리포트
  benchmarks/   — 벤치마크 러너, graph/search/CRDT 벤치마크, 데이터 생성기
  integration-tests/ — 패키지 간 통합 테스트

  # 프레젠테이션
  ui/           — React 컴포넌트 라이브러리(Button, Input, Card, Badge, Spinner) +
                  Canvas2D 그래프 시각화(렌더러, 물리, 레이아웃, 카메라, 인터랙션)
  sdk/          — 외부 API 소비자를 위한 클라이언트 SDK
  config/       — 공유 Vitest/TypeScript 설정
```

## 빌드 & 개발 명령어

```bash
# 의존성 설치
pnpm install

# 개발 (모든 패키지)
pnpm dev

# 모든 패키지 빌드
pnpm build

# 모든 테스트 실행
pnpm test

# 특정 패키지 테스트 실행
pnpm --filter @nexus/api test
pnpm --filter @nexus/graph test

# 단일 테스트 파일 실행
pnpm --filter @nexus/graph vitest run src/__tests__/traversal.test.ts --no-cache

# 타입 체크
pnpm typecheck

# 데이터베이스 마이그레이션
pnpm --filter @nexus/db migrate
pnpm --filter @nexus/db generate

# 포맷
pnpm format
```

## 아키텍처 결정

### 지식 그래프 코어
`packages/graph/` 모듈은 코어 그래프 엔진을 구현합니다:
- 노드는 지식 엔티티를 나타냄 (문서, 개념, 태그, 사람, 조직, 이벤트, 위치, 리소스)
- 엣지는 메타데이터와 가중치를 가진 타입형 관계를 나타냄
- 20+ 알고리즘: 순회(BFS, DFS), 중심성(PageRank, betweenness, closeness, HITS), 커뮤니티 탐지, max-flow, 링크 예측, 위상 정렬, 최단 경로(Dijkstra, A*, Yen's K-shortest), 랜덤 워크, 그래프 분할, 모티프 탐지
- 그래프 엔진은 데이터베이스에 독립적 — DB 레이어에서 로드된 인메모리 구조 위에서 동작

### API 설계
- CRUD는 Hono를 통한 RESTful 엔드포인트, 복잡한 그래프 쿼리는 GraphQL(DataLoader 사용)
- 모든 엔드포인트는 `packages/shared/`의 Zod 스키마로 검증
- 인증은 JWT(jose) 기반, refresh token 회전 및 argon2 비밀번호 해싱
- 레이트 리미팅(토큰 버킷, 슬라이딩 윈도), 서킷 브레이커, LRU + ETag 기반 요청 캐싱

### 실시간 동기화
- WebSocket 서버(`apps/ws/`)가 협업 편집을 처리
- 이중 접근: 최종 일관성을 위한 CRDT(packages/crdt/), 저지연을 위한 OT(packages/collaboration/)
- 커서 위치, 선택 범위, 활동 상태를 갖춘 프레즌스 awareness

### 검색 아키텍처
- 제목 부스팅이 적용된 전문 검색용 인메모리 BM25 엔진
- 시맨틱 매칭을 위한 cosine 유사도 기반 벡터 검색
- 둘을 결합하는 Reciprocal Rank Fusion(RRF) 기반 하이브리드 랭킹

### 데이터 처리
- 가져오기 파이프라인: 파싱 → 검증 → 중복 제거 → 변환 → 가져오기 (Markdown, CSV, JSON, HTML)
- 표현식 평가기, 조건 분기, 병렬 스텝, 트리거를 갖춘 워크플로 엔진
- 분산 트랜잭션 패턴을 위한 사가(saga) 기반 이벤트 소싱

## 코드 컨벤션

- 모든 패키지는 `@nexus/` npm 스코프 사용
- 공유 Zod 스키마가 타입의 단일 진실 공급원(`z.infer<>`로 추론)
- 데이터베이스 쿼리는 `packages/db/`에 위치 — 앱은 Drizzle을 직접 import하지 않음
- 에러 타입은 에러 코드를 가진 베이스 `NexusError` 클래스를 확장
- 환경 변수는 각 앱의 `env.ts`에 있는 Zod 스키마로 시작 시 검증
- 배럴 익스포트(`index.ts`)는 패키지 루트에만 — 중첩 배럴 금지
- 순수 TypeScript 구현 — 코어 패키지는 외부 의존성 최소화

## 테스트 전략

- **단위 테스트**: 순수 함수, 알고리즘, 검증기 — 각 패키지의 `__tests__/`에 함께 위치
- **통합 테스트**: `packages/integration-tests/`의 패키지 간 테스트
- **API 테스트**: `apps/api/src/__tests__/`에서 Hono 테스트 클라이언트로 엔드포인트 테스트
- **E2E 테스트**: `apps/web/e2e/`의 Playwright 사용자 플로우
- **벤치마크**: `packages/benchmarks/`의 성능 테스트
- 테스트가 실제로 실행되도록 `vitest run --no-cache` 사용
- 테스트 팩토리와 커스텀 매처는 `@nexus/testing`에서 제공
