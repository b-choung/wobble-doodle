---
title: "CLAUDE.md가 목차가 되기까지: docs 폴더로 규칙 나누기"
description: "하나의 CLAUDE.md에 쌓이던 규칙을 역할별 문서로 분리한 과정을 기록합니다. 문서별 책임 정의, 중복 규칙 관리, 프로젝트별 문서 구조 설계를 통해 AI와 협업하기 위한 문서 체계를 만들어가는 이야기입니다."
date: "2026-12-11"
category: "doodle-notes"
series: "ai-work"
seriesOrder: 2
tags:
  - Claude Code
  - CLAUDE.md
  - AI Collaboration
  - Documentation
  - Context Engineering
  - Single Source of Truth
  - Developer Experience
coverImage: "https://github.com/user-attachments/assets/40d50b45-d24c-4633-90b5-85390cbd5d45"
published: true
---

## 파일 하나가 너무 길어졌다

[CLAUDE.md 4개월](https://wobble-doodle.vercel.app/blog/claude-md-rules-as-failure-records) 글에서는 규칙이 문제를 겪을 때마다 하나씩 늘어난 과정을 썼다. REGROOVE의 CLAUDE.md에는 기술 스택, 상태 관리 원칙, 파싱 폴백 순서, 데이터 모델, 개발 순서, 테스트 범위, 환경변수가 한 파일에 다 들어 있었다.

그런데 블로그와 포트폴리오를 만들면서는 적어야 할 게 훨씬 많아졌다. 브랜드의 성격, 색과 폰트의 값, 두들을 어디에 몇 개나 쓸지, 글의 프런트매터 형식, 배포 절차까지. 이걸 전부 CLAUDE.md 하나에 넣으니 파일이 너무 길어졌다.

문제는 두 가지였다.

- **읽기 어려웠다.** 색 값 하나를 찾으려고 배포 규칙과 브랜치 규칙 사이를 지나가야 했다.
- **관리하기 어려웠다.** 디자인을 고치는데 코드 규칙이 있는 파일을 건드려야 했고, 어디를 고쳤는지 한눈에 보이지 않았다.

그래서 규칙을 역할별로 나눠 `docs` 폴더로 옮겼다. 지금 CLAUDE.md는 모든 규칙을 담은 문서가 아니라, **어느 문서를 읽어야 하는지 알려주는 목차**다.

## 무엇으로 나눴나

나눈 기준은 **어떤 질문에 답하는 문서인가**였다.

|                    |                                 |        |            |
| ------------------ | ------------------------------- | ------ | ---------- |
| 문서               | 답하는 질문                     | 블로그 | 포트폴리오 |
| `brand.md`         | 우리는 누구이고 무엇을 말하는가 | ✓      | ✓          |
| `design_system.md` | 어떻게 보여야 하는가            | ✓      | ✓          |
| `architecture.md`  | 어떻게 만들어져 있는가          | ✓      |            |
| `content_guide.md` | 글을 어떻게 쓰는가              | ✓      |            |
| `page_guide.md`    | 페이지마다 무엇을 보여주는가    |        | ✓          |

블로그의 CLAUDE.md에는 각 문서가 이렇게 소개돼 있다.

```markdown
## 2. Read These Documents

Before making substantial changes, read the relevant project documentation:

- `docs/brand.md` — brand identity, philosophy, personality, and messaging.
- `docs/design_system.md` — visual language, colors, typography, components, and motion.
- `docs/architecture.md` — technology stack, application structure, and engineering conventions.
- `docs/content_guide.md` — content categories, article structure, and editorial rules.
```

파일 구조로 보면 이렇다.

```text
wobble-doodle/
├── content/          # 글 (카테고리별 .md)
├── docs/
│   ├── brand.md
│   ├── design_system.md
│   ├── architecture.md
│   └── content_guide.md
├── src/
└── CLAUDE.md         # 목차 역할
```

포트폴리오는 파일 이름을 대문자로 썼다.

```text
portfolio/
├── docs/
│   ├── BRAND.md
│   ├── DESIGN_SYSTEM.md
│   └── PAGE_GUIDE.md
├── src/
└── CLAUDE.md         # 목차 + 기술 규칙
```

## CLAUDE.md는 목차가 됐다

문서를 나눌 때 가장 중요했던 문장은 이 두 줄이다.

> These documents are the source of truth for their respective areas. Do not duplicate their full contents here.

각 문서는 자기 영역의 기준이고, CLAUDE.md는 그 내용을 복사하지 않는다. 같은 규칙이 두 곳에 있으면 한쪽만 고쳐지는 순간 어긋나기 때문이다. 그리고 문서와 다른 요청이 들어오면 AI가 알아서 판단하지 않게 했다.

> If a requested change conflicts with a documented decision, explain the conflict and ask before making a significant change.

### CLAUDE.md에 남긴 것

문서로 떼어낸 건 영역별 규칙이다. 반대로 **어떤 작업을 하든 항상 지켜야 하는 것**은 CLAUDE.md에 남겼다.

|                      |                                                                                                      |
| -------------------- | ---------------------------------------------------------------------------------------------------- |
| 남긴 항목            | 내용                                                                                                 |
| 작업 원칙            | 구현 전에 저장소와 문서를 먼저 읽고, 큰 변경은 계획부터 제안한다. 끝나면 실제로 돌린 검사만 보고한다 |
| 디자인 판단 우선순위 | 가독성 → 사용성·접근성 → 브랜드 일관성 → 유지보수·성능 → 장식                                        |
| 범위 통제            | 요청하지 않은 전체 리디자인, 기능 추가, 의존성 설치를 하지 않는다                                    |
| 완료 기준            | 구현, 문서 준수, 반응형, 접근성, 검사, 관련 없는 변경 없음, 한계 정리                                |
| 발행과 배포          | `published: false`로 초안을 쓰고, Preview를 확인한 뒤 머지한다. 허락 없이 push·merge·배포하지 않는다 |
| 브랜치 규칙          | 글은 `post/<category>/<slug>`, 개발은 `feat/`, `fix/`, `design/` 등                                  |

이 중 두 문장은 앞의 경험에서 바로 나온 것이다.

> Never claim a check passed unless it was executed successfully.

> Do not invent personal experiences, article content, metrics, or test results.

테스트가 통과했는데도 의도와 다르게 동작하던 코드를 겪어 본 뒤라, "했다"는 말과 "실제로 했다"를 구분하게 했다. 글을 다루는 블로그이니 경험이나 수치를 지어내지 말라는 규칙도 넣었다.

이 원칙은 CLAUDE.md에만 있지 않다. 나눈 문서마다 그 영역에서 지어내기 쉬운 것을 따로 짚어 두었다.

|                            |                                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| 문서                       | 지어내지 말라는 것                                                                                  |
| PAGE_GUIDE.md (포트폴리오) | 측정하지 않은 수치나 개선율, 확인되지 않은 이메일 주소, 구현하지 않은 프로젝트를 완료된 것처럼 쓰기 |
| content_guide.md (블로그)  | 근거 없는 주장과 지어낸 수치, 검토하지 않은 AI 설명, 확인하지 않은 코드 예시                        |
| BRAND.md (포트폴리오)      | Passionate developer, Code ninja 같은 추상적인 자기평가                                             |
| CLAUDE.md (포트폴리오)     | 확인되지 않은 경력, 성과, 수치                                                                      |

CLAUDE.md의 한 줄이 원칙이라면, 각 문서의 줄은 그 원칙이 해당 영역에서 어떤 모양이 되는지 적은 것이다.

마지막에는 브랜드를 한 번 더 상기시키는 줄도 넣었다.

> A playground, not a classroom. A notebook, not a textbook. An experiment, not a finished answer.

## 문서 하나 들여다보기: 포트폴리오의 DESIGN_SYSTEM.md

나눈 문서 중 가장 긴 건 포트폴리오의 DESIGN_SYSTEM.md다. 따로 떼어내길 잘했다고 느끼는 이유는, 이 문서가 값만 담는 게 아니라 **판단 기준과 결정의 이유**까지 담기 때문이다.

|                               |                                                               |
| ----------------------------- | ------------------------------------------------------------- |
| 섹션                          | 담은 것                                                       |
| Theme · Color · Typography    | 색 토큰, CSS 변수, 폰트별 쓰임, 타입 스케일                   |
| Layout · Surface              | 컨테이너 폭, 간격, 그리드, 모서리와 그림자                    |
| Doodle System                 | 허용된 장식, 구현 방법, 사용 규칙, 이미 만든 컴포넌트         |
| Motion                        | 시간·easing 토큰, 허용된 모션, 기존 컴포넌트의 유지·제거 결정 |
| Accessibility · Anti-patterns | 명도 대비, 터치 영역, 금지하는 스타일                         |
| Editorial Composition         | 카드를 언제 쓸지 판단하는 순서, 예전 디자인으로 돌아가지 않기 |

### 값보다 판단 순서

새 컴포넌트를 만들 때 카드부터 만들지 않도록 질문을 순서대로 적었다.

1. 일반 텍스트와 여백만으로 표현할 수 있는가?
2. 얇은 구분선으로 충분한가?
3. 이미지와 텍스트의 배치만으로 구조를 전달할 수 있는가?
4. 독립적인 카드 컨테이너가 반드시 필요한가?

카드는 마지막 선택지다. AI에게 "카드를 너무 많이 쓰지 마"라고 하는 것보다, 어떤 순서로 판단할지를 적어 주는 편이 더 분명하다.

### 결정의 이유도 적는다

이미 만든 두들 컴포넌트에는 왜 따로 만들었는지까지 적었다. 예를 들면 형광펜 강조 `DoodleBrushHighlight`는 비슷한 역할의 `IrregularHighlight`가 이미 다른 페이지에서 쓰이고 있어서, 그걸 건드리지 않고 별도 컴포넌트로 분리했다고 적혀 있다. 이걸 적어 두지 않으면 다음에 AI가 "중복이네요, 합칠게요"라며 멀쩡한 페이지를 깨뜨릴 수 있다.

그래서 이걸 아예 규칙으로 올렸다. 새 장식 컴포넌트를 만들면 구현 목록에 이름, 위치, 따로 분리한 이유를 함께 적는다.

없앤 것도 적는다. 예전 디자인에 있던 `CustomCursor`와 `GlowBlob`은 "제거"라고 명시해 두었다. 그리고 이 문장도 있다.

> 기존 Modern Grotesque의 구조에 새로운 파스텔 팔레트만 적용하는 것을 금지합니다.

색만 바꾼다고 디자인이 바뀌지는 않는다. 구조, 위계, 간격까지 함께 바꿔야 한다는 걸 문서가 기억하게 했다.

문서의 마지막 줄이 이 문서 전체를 요약한다.

> Whimsy in the details, professionalism in the structure.

## 블로그와 포트폴리오의 문서가 다른 이유

두 프로젝트는 같은 브랜드를 쓰지만 문서 구성은 다르다. 두 사이트가 풀어야 하는 문제가 다르기 때문이다.

- **블로그**는 글이 계속 늘어난다. 그래서 글을 어떻게 쓰는지(`content_guide.md`)와, 글이 어떻게 저장되고 검증되고 배포되는지(`architecture.md`)가 필요하다. architecture.md에는 프런트매터 타입, 초안을 공개 페이지에서 감추는 규칙, 잘못된 메타데이터가 있으면 빌드를 실패시키는 규칙까지 들어 있다.
- **포트폴리오**는 글이 아니라 페이지가 중심이다. `PAGE_GUIDE.md`는 방문자가 사이트에서 알아내야 할 것부터 적는다. 어떤 개발자인지, 어떤 문제를 해결해 왔는지, 어떻게 연락할 수 있는지 같은 질문이다. 그다음 Home, Work, 프로젝트 상세, About, Playground 페이지마다 제목 문구와 담을 내용을 정하고, 마지막에 우선순위를 둔다. 실무 프로젝트가 먼저, 개인 프로젝트가 그다음이고, 브랜드 장식은 콘텐츠를 돕는 역할이다.

CLAUDE.md의 모양도 다르다. 포트폴리오에는 architecture 문서가 없고, 기술 스택과 규칙, 파일 구조가 CLAUDE.md 안에 그대로 있다. 로그인과 데이터베이스 없이 Local Storage만 쓰고, 컴포넌트는 200줄을 넘기지 않는다. 200줄 규칙은 MiniHub 때 만든 규칙을 그대로 가져온 것이다. 블로그의 CLAUDE.md가 거의 목차와 작업 원칙만 남았다면, 포트폴리오의 CLAUDE.md는 목차와 기술 규칙을 함께 담고 있다. 대신 블로그 CLAUDE.md에 있던 원칙은 포트폴리오에도 옮겨 왔다. 각 문서를 기준으로 삼고 내용을 복사하지 않기, 문서와 다른 요청은 먼저 확인받기, 실제로 실행한 검사만 통과했다고 보고하기.

`brand`와 `design_system`은 두 프로젝트에 모두 있지만, 같은 파일은 아니다.

- 블로그의 `brand.md`는 Wobble Doodle이라는 블로그의 브랜드를 다룬다. 태그라인은 Make. Break. Doodle.이고, 독자가 누구인지와 글의 목소리를 적었다.
- 포트폴리오의 `BRAND.md`는 b-choung이라는 개인 브랜드를 다룬다. 슬로건은 Professionally curious. Occasionally wobbly.이고, 어떤 문구를 어느 영역에 쓸지까지 정했다.

포트폴리오의 BRAND.md에는 세 공간의 역할도 나눠 적었다. GitHub는 만들어가는 공간, Wobble Doodle은 생각을 기록하는 공간, 포트폴리오는 만들어온 결과와 사고방식을 보여주는 공간이다. 그리고 블로그는 셋 중 가장 실험적인 표현을 허용하고, 포트폴리오는 가장 정돈된 표현을 유지한다고 정했다.

디자인 문서에도 그 차이가 보인다. 포트폴리오 DESIGN_SYSTEM.md는 카드를 마지막 선택지로 두고, 무작위로 기울인 UI를 금지한다. 블로그 design_system.md는 훑어보기 좋을 때 카드를 쓰고, 가끔 카드를 기울여도 된다고 적었다. 폰트도 다르다. 포트폴리오 제목은 Space Grotesk를 쓰고, 블로그는 더 장난스러운 느낌을 내려고 둥근 Nunito를 쓴다.

결국 문서 구성도 프로젝트마다 정해져 있는 게 아니라, **그 프로젝트에서 반복해서 답해야 하는 질문**에 맞춰 정해진다.

## 나눠서 좋아진 점과 지켜야 할 것

### 좋아진 점

- **읽기와 관리가 쉬워졌다.** 디자인을 고칠 때는 design_system.md만, 글 형식을 바꿀 때는 content_guide.md만 열면 된다.
- **필요한 문서만 골라 읽게 할 수 있다.** 페이지 간격을 고치는 작업에 배포 절차나 프런트매터 규칙까지 읽힐 필요가 없다. 상황에 따라 관련 문서만 읽게 하니 AI가 지금 작업에 필요한 규칙에 더 집중할 수 있다.
- **문서의 틀을 다른 프로젝트로 옮길 수 있다.** brand와 design_system은 두 프로젝트에 모두 있지만, 내용은 각 사이트에 맞게 따로 썼다. 무엇을 어느 문서에 적을지 틀이 정해져 있으니, 새 프로젝트에서도 같은 질문으로 시작할 수 있다.

### 지켜야 할 것

나눈다고 끝은 아니다. 문서가 여러 개가 되면 새로 생기는 일이 있다.

- **같은 규칙을 두 곳에 쓰지 않는다.** CLAUDE.md에 "내용을 중복해서 적지 말 것"을 넣었고, architecture.md에도 같은 규칙이 있었다. 그런데 이 글을 쓰면서 문서를 다시 읽어 보니 겹친 곳이 꽤 있었다. 정리한 내용은 아래에 따로 적었다.
- **문서와 코드를 함께 고친다.** 컴포넌트를 추가하거나 없앴으면 design_system.md도 같이 고친다. 문서가 틀리면 AI는 틀린 문서를 따른다.
- **문서끼리의 값도 맞춘다.** 색 비중이 포트폴리오 DESIGN_SYSTEM.md에는 80/15/5, 브랜드 마스터 프롬프트에는 70/20/10으로 달랐다. 프롬프트를 80/15/5로 고쳐 맞췄다. 문서가 여러 개면 같은 값이 서로 다른 곳에 적히기 쉽다.

### 다시 읽고 정리한 것

|                      |                                                                                      |                                                                      |
| -------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| 겹치거나 어긋난 것   | 있던 곳                                                                              | 정리한 뒤                                                            |
| 글 발행 절차         | architecture.md, content_guide.md                                                    | 발행 순서는 content_guide.md, 배포가 동작하는 방식은 architecture.md |
| 글 브랜치 이름       | CLAUDE.md(`post/<category>/<slug>`), content_guide.md 예시(`post/understanding-rag`) | 규칙은 CLAUDE.md에만 두고 예시를 규칙에 맞춤                         |
| 글의 목소리          | brand.md, content_guide.md                                                           | brand.md에만 두고 content_guide.md는 참조                            |
| 프런트매터 필드 정의 | architecture.md, content_guide.md                                                    | 정의는 architecture.md, content_guide.md에는 템플릿만                |
| 슬로건과 태그라인    | 포트폴리오 CLAUDE.md, BRAND.md                                                       | BRAND.md에만                                                         |
| 접근성·모션 기준     | 포트폴리오 CLAUDE.md, DESIGN_SYSTEM.md                                               | DESIGN_SYSTEM.md에만                                                 |

고치는 기준은 처음 문서를 나눌 때와 같았다. 이 규칙이 어떤 질문에 답하는가. "글을 어떻게 발행하나"는 content_guide.md가, "배포가 어떻게 동작하나"는 architecture.md가 답한다.

지금 상태와 맞지 않는 문장도 고쳤다. 블로그가 이미 만들어졌는데 architecture.md에는 "새 프로젝트를 위한 추천 스택"이라고 적혀 있었다. 포트폴리오 DESIGN_SYSTEM.md에는 이미 끝난 모션 조정이 "이렇게 조정할 것"이라는 지시로 남아 있었다. 둘 다 그대로 두면 AI가 이미 한 일을 다시 하려 들 수 있어서, 현재 상태를 적는 문장으로 바꿨다.

CLAUDE.md 하나로 시작했을 때는 규칙을 더하는 게 일이었다. 문서가 늘어나면서는 규칙을 **어디에 둘지** 정하는 게 일이 됐다. 규칙의 양이 늘어나면 구조가 필요하다. 코드도 그렇고, AI에게 주는 문서도 그렇다.
