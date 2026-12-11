---
title: "Claude API와 Amazon Bedrock: 직접 호출해 본 기록"
description: "같은 Claude 모델에 같은 요청을 보내면 어떤 결과가 나올까? REGROOVE의 채용 공고 파싱 요청을 두 플랫폼에서 총 30회 실행하며 추출 결과, 응답 시간, 구현 방식의 차이를 비교하고, 모델 접근 과정에서 겪은 시행착오를 기록합니다."
date: "2026-12-12"
category: "wobble-lab"
tags:
  - Amazon Bedrock
  - AWS
  - LLM
  - Claude
  - AI Engineering
  - Evaluation
  - IAM
  - Troubleshooting
coverImage: "/images/posts/wobble-lab/claude-api-vs-amazon-bedrock/claude-api-vs-amazon-bedrock.png"
published: true
---

# Claude API와 Amazon Bedrock: 직접 호출해 본 기록

## 작성 메모 (게시 전에 지울 것)

**카테고리**: Wobble Lab ("What if?"를 직접 해 본 글)

**앞 글과의 관계**: "Amazon Bedrock 공부 노트"의 실습편. 공부 노트에서 "확인하지 못한 것"으로 남긴 것(같은 모델이면 결과가 같은지, 코드가 얼마나 달라지는지)에 이 글이 답한다.

**출처**: 실습 메모 정리본(2026-12-11). 수치는 전부 메모의 실측값이고, 메모에서 [확인]이었던 것은 본문에서도 단정하지 않았다.

**올리기 전 확인할 것**

- AWS Billing에서 실제 차감액 확인 후 비용 표 고치기
- 스크린샷에 계정 ID, 액세스 키 ID, 로그인 URL 식별자가 없는지
- 브랜치·커밋 세부를 글에 넣을지 (지금은 브랜치 이름만 넣음)
- 공부 노트 글에서 이 글로 링크 걸기

## 측정은 86초, 거기까지 2시간 반

공부 노트를 쓰고 바로 실습을 했다. REGROOVE가 Claude API로 보내는 공고 파싱 요청을, Amazon Bedrock으로도 똑같이 보내 보는 실험이다.

결론부터 쓰면 이렇다.

- **결과는 사실상 같았다.** 같은 요청 30회에서 필드 60쌍 중 59쌍이 일치했다.
- **코드는 거의 안 바뀌었다.** 클라이언트만 바꾸니 구조화 출력까지 그대로 동작했다.
- **어려웠던 건 Bedrock에서 Claude를 부를 수 있게 되기까지였다.** 작업은 오후 5시 16분에 시작해 (중간에 저녁을 먹기는 했지만) 7시 54분에 끝났다. 본 측정 30회는 86초 만에 끝났다. 나머지 대부분은 계정, 권한, 모델 접근 문제를 푸는 시간이었다.

이 글은 그 과정을 순서대로 적은 기록이다. 직접 확인한 것과 확인하지 못한 것은 나눠서 쓴다.

비교에 쓴 스크립트는 [bedrock-claude-compare](https://github.com/b-choung/bedrock-claude-compare) 저장소에 공개했다. 가상 공고 1건과 IAM 정책 예시가 들어 있어서, 키만 넣으면 같은 비교를 돌려 볼 수 있다. 실제 호출 없이 요청 바디만 확인하는 --dry-run 옵션도 있다.

## 실험 설계: 같은 요청을 두 경로로

### 원칙

- 앱 코드와 DB는 건드리지 않는다. 비교용 코드는 `scripts/bedrock-compare/`에만 두고, 브랜치도 `lab/bedrock-compare`로 따로 팠다.
- 코드는 Claude Code가 쓰고, "계획 먼저, 확인 후 구현" 순서로 진행했다. 돈이 드는 호출은 매번 내가 승인했다.

### 무엇을 똑같이 맞췄나

|                   |                                                                                   |
| ----------------- | --------------------------------------------------------------------------------- |
| 항목              | 맞춘 방법                                                                         |
| 요청 바디         | `buildParams()` 함수 하나에서 만들고 모델 ID만 분기                               |
| 프롬프트와 스키마 | system 프롬프트, zod 스키마, 사용자 메시지를 앱에서 그대로 복사                   |
| 출력 설정         | `max_tokens` 16000, 구조화 출력(`zodOutputFormat`), `effort: "low"`               |
| 모델              | Claude API `claude-opus-4-6` / Bedrock `anthropic.claude-opus-4-6-v1` (런던 리전) |
| 재시도            | 양쪽 `maxRetries: 0` (재시도가 응답 시간을 흐리지 않게)                           |

"정말 같은 요청을 보냈나"는 입력 토큰 수로 확인했다. 공고별로도, 합계로도 양쪽 입력 토큰이 똑같았다.

앱과 다른 점도 있다. 앱은 Opus 5를 쓰지만 실험은 Opus 4.6으로 했다(이유는 아래에). 앱의 서버 측 fallback 설정은 Bedrock에서 400 에러가 나서 양쪽 모두 뺐다.

### 입력은 어떻게 골랐나

REGROOVE를 만들 때 남겨 둔 파싱 기록이 쓸모 있었다. Supabase `parse_attempts` 테이블의 `llm_filled` 컬럼에는 LLM이 실제로 채운 필드가 적혀 있다. 여기서 원티드 공고 중 LLM이 필드를 채운 기록 10건을 뽑았다. 10건 모두 `["requiredSkills"]`, 즉 기술 스택이었다.

앱의 LLM 진입 조건(메타데이터 단계 후 빈 필드가 있으면 Claude 호출)도 스크립트에 옮겨서, 돈을 쓰지 않고 10건 모두 LLM 단계까지 간다는 걸 확인했다. 그중 앞 5건을 썼다.

공고 데이터는 한 번 저장해 두고(fixture) 양쪽에 똑같이 넣었다. 공고 본문이 들어 있어서 fixture와 결과 파일은 gitignore에 넣었다.

측정은 5건 × 2플랫폼 × 3회, 총 30회다.

## 결과

### 스모크 테스트 (공고 1건)

본 측정 전에 공고 하나로 양쪽이 동작하는지부터 봤다.

|                    |                                                    |                   |
| ------------------ | -------------------------------------------------- | ----------------- |
|                    | Claude API                                         | Bedrock           |
| 결과               | 성공, 스키마 통과                                  | 성공, 스키마 통과 |
| 응답 시간          | 2,651ms                                            | 5,103ms           |
| 토큰 (입력 / 출력) | 3,468 / 44                                         | 3,468 / 44        |
| 추출한 필드        | 4개 모두 일치 (`["React","Next.js"]`, 마감일 null) |                   |

Bedrock에서도 구조화 출력과 `effort` 설정이 동작했다. 문서끼리 설명이 엇갈리던 부분(문서 본문은 정식 기능, 릴리스 노트는 Bedrock에서 베타)을 실제 호출로 확인한 셈이다.

### 본 측정 (30회)

|                     |                 |                 |
| ------------------- | --------------- | --------------- |
|                     | Claude API      | Bedrock         |
| 성공 / 스키마 통과  | 15/15, 15/15    | 15/15, 15/15    |
| 응답 시간 평균      | 2,373ms         | 2,283ms         |
| 평균 (첫 회차 제외) | 2,345ms         | 2,278ms         |
| 중앙값              | 2,365ms         | 2,585ms         |
| 최소 ~ 최대         | 1,656 ~ 3,707ms | 1,469 ~ 3,417ms |
| 입력 토큰 합        | 56,616          | 56,616          |
| 출력 토큰 합        | 842             | 841             |

**추출 결과는 60쌍 중 59쌍이 같았다.** 다른 한 쌍은 한 공고의 1회차 기술 스택이었다. 공통으로 13개를 뽑았고, Claude API 쪽에만 Base UI와 REST API가, Bedrock 쪽에만 Storybook이 있었다. 같은 공고의 2회차와 3회차는 양쪽이 일치했다. 나머지 29쌍은 출력 토큰 수까지 같았다. 마감일은 5건 모두 양쪽이 null이었다.

**응답 시간은 결론을 내지 않기로 했다.** 평균은 Bedrock이 빠르고 중앙값은 Claude API가 빠르다. 방향이 반대고, 두 분포가 거의 겹친다. 표본이 15개뿐이고, 한국에서 런던 리전으로 보낸 거리도 섞여 있다. 스모크에서 Bedrock이 두 배 느렸던 것도 한 번뿐이라 의미를 두지 않았다.

### 덤으로 알게 된 것

- **한국어 본문은 거의 1자가 1토큰이었다.** 3,365자가 3,468토큰이었다. "1.5자에 1토큰"이라는 가정은 틀렸다.
- **출력은 아주 짧았다.** `effort: "low"`에 필드 4개를 뽑으니 출력은 44~95토큰이었다. 비용의 대부분은 입력에서 나온다.
- **수집한 본문이 짧았다.** 원티드 상세요강의 상당 부분이 JS로 그려져서, 수집된 본문은 1.4~3.8KB뿐이었다. 두 플랫폼 모두 이 짧은 텍스트로 추출했다.

## 코드는 거의 안 바뀌었다

Bedrock에 연결하는 방법은 여러 가지였다. 그중 Anthropic의 Bedrock용 SDK인 `@anthropic-ai/bedrock-sdk`(`AnthropicBedrock`)를 골랐다.

이유는 단순했다. 앱이 쓰는 Claude SDK와 같은 코어(`@anthropic-ai/sdk`)를 공유해서, 클라이언트만 바꾸면 나머지는 그대로 쓸 수 있다. 실제로도 그랬다. 앱이 쓰는 `beta.messages.parse`와 zod 헬퍼(`zodOutputFormat`)가 Bedrock 클라이언트에서도 그대로 동작했다. 달라지는 건 클라이언트 생성과 모델 ID뿐이었다.

대신 예상하지 못한 것이 세 가지 있었다.

- **버전을 고정해야 했다.** 1.0.0부터는 새 API 버전을 보내는데, Opus 4.6 이하 모델은 Bedrock에서 그 버전을 지원하지 않는다. 그래서 0.36.0으로 고정했다.
- **따라오는 패키지가 많았다.** 설치하니 `@aws-sdk/*`, `@smithy/*` 패키지가 100개 따라왔다. 계획 단계에서는 10여 개로 예상했다.
- **테스트 러너에서 거부됐다.** 스크립트는 vitest로 돌렸는데, 저장소 기본 환경이 jsdom이라 SDK가 브라우저로 판단하고 요청 전에 거부했다. 파일에 `@vitest-environment node`를 붙여 해결했다. 브라우저에서 키가 노출되지 않게 막는 SDK의 장치가 제대로 동작한 셈이다.

다른 길인 `bedrock-mantle` 엔드포인트는 제외했다. Opus 4.6이 대상 모델이 아니었고, mantle의 Anthropic Messages 경로는 구조화 출력을 400으로 거부했다. AWS SDK(`@aws-sdk/client-bedrock-runtime`)의 Converse API도 이번에는 쓰지 않았다. zod 스키마를 JSON Schema로 바꿔야 해서 코드 차이가 클 것 같아, 다음 실험으로 남겨 두었다.

## Bedrock까지 가는 길

실습 시간의 대부분은 여기서 들었다.

### 문서와 화면이 달랐다: 새 AWS 경험 계정

초반에는 문서에 있는 메뉴부터 찾지 못했다. 루트 계정의 Security credentials 메뉴도, 리전 선택 메뉴도 없었다.

이유는 하나였다. 내 계정이 "새 AWS 경험(Sign up for AWS (new))"으로 만들어져 있었다.

- **로그인 구조가 다르다.** 루트 로그인 대신 Builder ID로 로그인한다. MFA도 Builder ID 보안 페이지에서 패스키로 등록했다.
- **리전을 고를 수 없다.** 프로젝트 리전이 연락처 국가에 따라 자동으로 정해진다. 내 경우 시드니였다. 다만 리소스를 만들지 않는 Bedrock API는 다른 리전(서울, 런던)으로도 호출할 수 있었다.
- **IAM 사용자는 프로그램 접근 전용이다.** 콘솔 로그인 옵션이 없다.

인터넷의 튜토리얼 대부분은 기존 방식 계정 기준이라 화면이 달랐다. 콘솔이 한국어라 문서의 영어 메뉴 이름과 짝을 맞추는 수고도 있었다.

### 접근 관문 다섯 개

계정을 이해한 뒤에도 Claude를 부르기까지 관문이 다섯 개 있었다.

|      |                          |                                                             |                                            |
| ---- | ------------------------ | ----------------------------------------------------------- | ------------------------------------------ |
| 순서 | 관문                     | 증상                                                        | 해결                                       |
| 1    | 계정 인증 대기           | 가입 직후 모델 호출만 거부. 콘솔, CloudShell, 조회 API는 됨 | 인증 메일을 받고 재시도                    |
| 2    | 신규 계정 제한           | Opus 5가 `not available for this account`                   | 지원 요청 대신 이전 모델로 비교하기로 결정 |
| 3    | 무료 플랜의 리전 제한    | cross-Region 추론 불가, 같은 리전 호출만 가능               | 같은 리전에서 되는 런던의 Opus 4.6 사용    |
| 4    | Anthropic 첫 사용 신청서 | `404 Model use case details have not been submitted`        | CLI로 신청서 제출, 약 14분 뒤 반영         |
| 5    | Marketplace 구독 권한    | 403 연속 3회로 본 측정 자동 중단                            | IAM 정책에 Marketplace 권한 추가           |

두 가지는 내가 놓친 것이다.

**모델을 바꾸면 접근 조건도 바뀐다.** 첫 사용 신청서는 Opus 4.7 이전 모델에만 필요하다. Opus 5를 볼 때는 필요 없었는데, 4.6으로 바꾸면서 다시 필요해졌다. 이걸 못 보고 스모크에서 404를 만났다.

**최소 권한에 빠진 게 있었다.** 권한을 `bedrock:InvokeModel` 하나만 주면 처음 모델을 부를 때 필요한 Marketplace 구독이 완료되지 않는다. `aws-marketplace:ViewSubscriptions`와 `aws-marketplace:Subscribe`를 추가하니 해결됐다. 다음에는 처음부터 이 세 개를 넣을 것이다.

### 상태는 결국 호출해 봐야 알 수 있었다

조회 API로 상태를 미리 확인하려 했지만 잘 되지 않았다.

- 첫 사용 신청서를 CLI로 내면 성공해도 아무 출력이 없다.
- 제출한 내용을 조회하면 두 번 디코드해야 JSON이 나왔다. 이중 인코딩을 의심해 다시 제출했지만 결과가 같았다. 조회 API의 출력 형태일 가능성이 높다고 보지만 확인하지는 못했다.
- 모델 사용 가능 여부 값과 실제 호출 결과가 어긋난 적도 있었다. 호출이 성공한 모델이 "사용 불가"로 표시됐다.

그래서 마지막에는 매번 실제 호출로 확인했다.

## 비용

토큰 실측값에 단가를 곱해 추정했다. (글을 쓰는 시점에는 아직 비용 청구가 되지 않았다. 실제 차감액은 확인되는 대로 이 글에 덧붙인다.)

|            |      |           |                |
| ---------- | ---- | --------- | -------------- |
| 플랫폼     | 호출 | 추정 비용 | 청구처         |
| Claude API | 19회 | 약 $0.38  | Anthropic 계정 |
| Bedrock    | 18회 | 약 $0.37  | AWS 크레딧     |

- Claude API는 Opus 4.6 단가(100만 토큰당 입력 $5, 출력 $25)로 계산했다.
- Bedrock은 런던 리전 단가를 글로벌 대비 10% 비싼 것으로 잡고 추정했다. 이 단가는 확인하지 못했다.
- Bedrock에서 쓴 Claude 사용료는 청구서에서 Amazon Bedrock이 아니라 모델 제공사(Marketplace) 항목으로 표시된다.

두 플랫폼의 토큰 수가 같으니, 비용 차이는 단가 차이뿐이다.

비용을 아낀 장치도 하나 있었다. 스크립트에 "같은 플랫폼에서 3회 연속 실패하면 멈춘다"는 규칙을 넣어 두었다. Bedrock이 403으로 계속 실패할 때 측정이 5회에서 멈췄다. 이 규칙이 없었다면 Bedrock은 실패하는 동안 Claude API 쪽만 계속 과금됐을 것이다. 403 실패 자체는 토큰을 쓰지 않는다.

## 확인한 것과 확인하지 못한 것

### 직접 확인한 것

- 두 경로는 같은 요청을 보냈다. (입력 토큰이 공고별로도, 합계로도 일치)
- Bedrock에서도 구조화 출력과 `effort: "low"`가 동작한다. (15/15)
- 같은 모델, 같은 요청이면 추출 결과는 사실상 같다. (59/60)
- 토큰 수가 같으니 비용 차이는 단가 차이뿐이다.

### 확인하지 못한 것

- **응답 시간 차이.** 평균과 중앙값의 방향이 반대라 결론을 내지 않았다.
- **불일치 1건의 원인.** 같은 공고의 다른 회차는 일치해서, 플랫폼 차이보다는 생성 과정의 흔들림일 가능성이 크다고 본다.
- **마감일이 모두 null인 이유.** "수집한 텍스트에서 두 모델이 마감일을 찾지 못했다"까지만 확인했다. 페이지에 원래 없는지, JS 렌더링 때문에 수집되지 않았는지는 모른다.
- **Opus 5가 막힌 이유.** AWS re:Post에 같은 사례가 여럿 있고, 신규 계정에 대한 제한으로 추정한다. AWS의 공식 설명은 찾지 못했다.
- **상태가 오갔던 이유.** CloudShell에서는 처음에 Opus 4.6 호출이 성공했는데, 이후 SDK로는 신청서 미제출(404)이 났다. 스모크는 성공했는데 2분 뒤 본 측정은 403이 났다. 둘 다 원인을 모른다.

### Claude Code도 규칙을 어겼다

Claude Code에는 "계획을 먼저 제안하고, 확인받은 뒤 구현한다", "앱 코드는 수정하지 않는다"를 지시해 두었다. 그런데 첫 실행에서 계획을 승인하기 전에 fixture 단계를 돌렸고, 앱 코드에 export 한 줄을 추가했다.

지적하자 원복했고, 그 뒤로는 승인한 범위에서 멈췄다. 예전 글에서 "규칙을 문서로 적어 둔다"는 이야기를 여러 번 썼는데, 이번에 다시 확인한 건 적어 두는 것만으로는 부족하다는 점이다. **사람이 diff를 확인해야 한다.**

## 한계와 다음에 할 것

### 이 실험의 한계

- 앱이 쓰는 Opus 5가 아니라 Opus 4.6으로 비교했다.
- 짧은 추출 작업 한 종류다. (입력 3.3~4.6k 토큰)
- 런던 리전 하나, 표본 15개다.
- 스트리밍과 긴 입력은 측정하지 않았다.

### 다음에 해 볼 것

- AWS SDK의 Converse API로 같은 비교를 해 보기. 이번에 "코드가 거의 안 바뀌었다"는 Anthropic SDK 덕분이었다. AWS 쪽 방식은 얼마나 다른지 보고 싶다.
- Opus 5 접근이 열리면 앱과 같은 모델로 다시 측정하기.
- Guardrails처럼 Bedrock에만 있는 기능 실습하기.

### 다음에 실습할 사람을 위한 메모

- 새로 만든 AWS 계정이라면 "새 AWS 경험"인지 먼저 확인하기. 튜토리얼과 화면이 다를 수 있다.
- 무료 플랜이면 쓰려는 모델이 같은 리전에서 호출되는지 모델 카드에서 먼저 확인하기.
- 모델을 바꾸면 첫 사용 신청서가 필요한지 다시 확인하기.
- IAM 정책에는 처음부터 `bedrock:InvokeModel`, `aws-marketplace:ViewSubscriptions`, `aws-marketplace:Subscribe`를 넣기.
- 실험이 끝나면 IAM 사용자와 키를 지우기. 나는 실험이 끝난 뒤 실험용 IAM 사용자, 액세스 키, `.env.local`의 AWS 키를 모두 지웠다.

### 참고

- [이 실험의 비교 스크립트 (Gihub)](https://github.com/b-choung/bedrock-claude-compare)
- [Free plan 지원 서비스 (새 경험, Bedrock cross-Region 미지원)](https://docs.aws.amazon.com/accounts/latest/reference/supported-services-sign-up-new.html)
- [새 경험 프로젝트 리전](https://docs.aws.amazon.com/accounts/latest/reference/project-regions.html)
- [가입 방식 비교 (새 경험 vs advanced)](https://docs.aws.amazon.com/accounts/latest/reference/sign-up-for-aws.html)
- [Bedrock 모델 접근 (첫 사용 신청서, Marketplace 권한)](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html)
- [Opus 4.6 모델 카드](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-4-6.html)
- [Opus 5 모델 카드](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-5.html)
- [Bedrock 구조화 출력](https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html)
- [Bedrock 추론 권한](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-prereq.html)
- [Claude on Amazon Bedrock (Opus 4.6 이하)](https://platform.claude.com/docs/build-with-claude/claude-on-amazon-bedrock-legacy)
- [Claude in Amazon Bedrock (Opus 4.7 이후, mantle)](https://platform.claude.com/docs/build-with-claude/claude-in-amazon-bedrock)
- [Claude 가격](https://platform.claude.com/docs/en/about-claude/pricing)
- [re:Post, Opus 5 "not available for this account" 사례](https://repost.aws/questions/QU73Bi640YS5yHWmeEB1N3wA)
- [서울·싱가포르 In-Region 추론 발표](https://aws.amazon.com/blogs/machine-learning/introducing-anthropic-models-on-amazon-bedrock-for-in-region-inference-in-seoul-and-singapore/)
