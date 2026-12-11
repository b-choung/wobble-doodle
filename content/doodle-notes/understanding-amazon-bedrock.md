---
title: "Amazon Bedrock 이해하기: 모델과 서비스 사이"
description: "Amazon Bedrock은 무엇이고, Claude API를 직접 호출하는 것과 무엇이 다를까? 모델 호출부터 RAG, Agents, Guardrails까지, AI 모델을 실제 서비스에 연결하는 방법을 공부하며 정리한 기록입니다."
date: "2026-12-12"
category: "doodle-notes"
tags:
  - Amazon Bedrock
  - AWS
  - LLM
  - Claude
  - AI Engineering
  - RAG
coverImage: "/images/posts/doodle-notes/understanding-amazon-bedrock/understanding-amazon-bedrock.png"
published: true
---

# Amazon Bedrock 이해하기: 모델과 서비스 사이

## 왜 Bedrock을 공부했나

REGROOVE에서 Claude API를 직접 불러 채용 공고를 파싱했다. API 키를 넣고, 요청을 보내고, 응답을 받는다. 모델을 직접 부르는 방법은 이것 하나뿐이라고 생각했다.

그런데 모델을 부르는 방법이 그것 하나만은 아니었다. 같은 Claude를 AWS의 Amazon Bedrock을 거쳐 부를 수도 있다. 관심 있는 서비스의 개발 공고에서 Bedrock이라는 이름을 보고, 이게 무엇인지 제대로 알고 싶어졌다.

이 글은 Bedrock을 공부하면서 이해한 것을 정리한 노트다. 아직 직접 호출해 보지는 않았다. 그래서 "해 보니 이랬다"가 아니라 "이해한 것"과 "아직 확인하지 못한 것"을 나눠서 적는다.

## Bedrock은 모델이 아니라 모델을 빌려 쓰는 곳이다

가장 먼저 짚고 갈 건 이거다. **Bedrock 자체는 AI 모델이 아니다.** 여러 회사의 AI 모델을 한곳에 모아 두고, 개발자가 골라서 자기 서비스에 연결하게 해 주는 AWS의 서비스다.

비유하면 두뇌를 빌려주는 대여점이다. 로봇을 만들고 싶은데 두뇌를 직접 만들려면 돈과 시간, 기술이 너무 많이 든다. 그래서 이미 만들어진 두뇌를 빌린다. Bedrock에는 그런 두뇌가 여러 개 있다.

|                     |                   |
| ------------------- | ----------------- |
| 제공사              | 모델 예시         |
| Anthropic           | Claude            |
| Amazon              | Nova              |
| Meta                | Llama             |
| Mistral AI          | Mistral           |
| OpenAI, DeepSeek 등 | 그 밖의 여러 모델 |

공식 문서 기준으로 100개가 넘는 모델이 올라와 있다. 개발자는 이 중에서 필요한 모델을 고르면 된다. 모델을 처음부터 만들 필요도, 모델을 돌릴 서버를 직접 관리할 필요도 없다.

### 헷갈리기 쉬운 것: ChatGPT, Claude, Bedrock

이름이 서로 겹쳐서 헷갈리기 쉽다. 정리하면 이렇다.

|                    |                                                     |                                 |
| ------------------ | --------------------------------------------------- | ------------------------------- |
| 이름               | 무엇인가                                            | 누가 쓰나                       |
| ChatGPT, Claude 앱 | 완성된 AI 서비스                                    | 사람이 직접 대화한다            |
| GPT, Claude 모델   | 서비스 뒤에서 답을 만드는 두뇌                      | 서비스가 API로 부른다           |
| Amazon Bedrock     | 여러 회사의 모델을 빌려 쓰는 곳                     | 개발자가 자기 서비스에 연결한다 |
| AWS                | 서버, 저장소 등 서비스를 만드는 데 필요한 자원 전체 | 개발자                          |

Claude라는 이름 하나가 "사람이 쓰는 앱"과 "개발자가 부르는 모델" 두 가지를 다 가리키기 때문이다. Bedrock에서 말하는 Claude는 뒤쪽, 모델이다.

한 문장으로 하면 이렇다. AWS가 서버를 사지 않고도 웹 서비스를 만들게 해 준다면, Bedrock은 AI 모델을 만들지 않고도 AI 서비스를 만들게 해 준다.

## 요청은 어떻게 흐르나

예를 들어 AI 요리 추천 서비스를 만든다고 하자. 사용자가 "계란과 양파로 뭘 만들 수 있어?"라고 묻는다.사용자는 내가 만든 웹사이트만 본다. 질문은 백엔드를 거쳐 Bedrock으로 가고, Bedrock에 연결된 모델이 답을 만든다. 답은 같은 길을 거쳐 화면에 표시된다.

여기서 하나 눈여겨볼 건, 모델을 부르는 쪽이 백엔드라는 점이다. 브라우저에서 바로 부르지 않는다. 모델을 부르려면 인증 정보가 필요하고, 그건 사용자 화면에 노출되면 안 되기 때문이다. REGROOVE에서도 Claude API 키는 맨 위에 import "server-only"가 있는 파일에서만 읽는다. 이 파일을 클라이언트 컴포넌트에서 불러오면 빌드가 실패하기 때문에, 실수로 키가 브라우저 코드에 섞여 들어갈 수 없다. Bedrock을 써도 이 원칙은 똑같다.

## Claude API를 직접 부르는 것과 뭐가 다른가

그럼 REGROOVE처럼 Claude API를 직접 부르는 것과 Bedrock을 거치는 건 뭐가 다를까. 모델이 같아도 **연결하는 대상**이 다르다.

|                      |                      |                      |
| -------------------- | -------------------- | -------------------- |
|                      | Claude API 직접 호출 | Amazon Bedrock       |
| 연결하는 곳          | Anthropic            | AWS                  |
| 쓸 수 있는 모델      | Claude               | 여러 회사의 모델     |
| 인증                 | API 키               | AWS 계정 권한(IAM)   |
| 비용 청구            | Anthropic            | AWS                  |
| 다른 AWS 서비스 연동 | 따로 구성            | 같은 AWS 안에서 연결 |

표로 보면 Bedrock이 더 좋아 보이지만, 상황에 따라 다르다고 이해했다.

- **이미 AWS를 쓰는 회사**라면 Bedrock이 편하다. 권한 관리와 비용이 다른 AWS 서비스와 한곳에 모인다. 여러 모델을 비교하거나 바꿔 끼우기도 쉽다.
- **REGROOVE 같은 개인 프로젝트**는 사정이 다르다. Vercel에 배포하고 Supabase를 쓰니 AWS를 쓸 일이 없다. Claude 하나만 쓴다면 API 키 하나로 바로 부르는 쪽이 단순하다.

결국 기준은 "어느 쪽이 더 좋은가"가 아니라 **내 서비스가 어디에 서 있는가**인 것 같다.

## 모델을 부르는 것 말고도

Bedrock은 모델을 빌려주는 데서 끝나지 않는다. AI 서비스를 만들 때 거의 항상 필요해지는 기능들이 같이 있다.

|                  |                                            |                                |
| ---------------- | ------------------------------------------ | ------------------------------ |
| 기능             | 하는 일                                    | 한 줄 정리                     |
| Knowledge Bases  | 내 문서를 AI가 참고해서 답하게 한다 (RAG)  | 모델이 모르는 우리 회사 이야기 |
| Agents           | AI가 외부 도구를 쓰고 여러 단계를 수행한다 | 답만 하는 게 아니라 일을 한다  |
| Guardrails       | 부적절한 입력과 답을 막는다                | 안전장치                       |
| Model Evaluation | 어떤 모델이 내 서비스에 맞는지 비교한다    | 모델 고르기                    |

### Knowledge Bases와 RAG

가장 익숙한 건 Knowledge Bases였다. 전에 공부한 RAG, 임베딩, 벡터 DB가 여기서 다시 나온다. 문서를 S3에 올려 두면, Bedrock이 문서를 작은 조각으로 나누고, 임베딩으로 바꿔서, 벡터 저장소에 넣는다. 직접 만들면 하나하나 구현해야 하는 파이프라인을 관리형으로 제공하는 셈이다.

### Guardrails

예를 들어 개인정보가 들어간 입력을 거부하거나, 답변에 나온 개인정보를 가릴 수 있다. Agents, Knowledge Bases와도 같이 묶어 쓸 수 있다.

이 표를 보고 알게 된 건, AI 서비스를 만드는 일에서 모델 호출은 일부라는 점이다. 내 데이터를 붙이고, 도구를 쓰게 하고, 이상한 답을 막고, 모델을 비교하는 일이 다 따라온다. REGROOVE에서 측정 코드를 넣고 LLM이 실제로 무엇을 채웠는지 확인한 것도, 돌이켜 보면 작은 평가(Evaluation)였다.

## 앞으로 공부할 순서

Bedrock을 공부한다는 건 AI 모델을 만드는 법이 아니라, 이미 있는 모델을 실제 서비스에 붙이는 법을 공부하는 것에 가깝다. 프론트엔드 개발자가 AI 서비스를 만드는 쪽으로 넓혀 가려면 이쪽이 더 가깝다고 느꼈다.

그래서 이 순서로 공부하려고 한다.

1. **LLM API 호출** — 질문하고 답 받기. REGROOVE에서 해 봤다.
2. **Bedrock으로 호출** — 같은 일을 AWS 환경에서 해 보기.
3. **RAG / Knowledge Bases** — 내 데이터를 참고해서 답하게 하기.
4. **Agents** — AI가 도구를 쓰고 일을 처리하게 하기.
5. **Guardrails / Evaluation** — 안전성과 품질 관리하기.

### 다음에 해 볼 것

다음에는 2번을 직접 해 보려고 한다. REGROOVE의 공고 파싱 요청 하나를 Bedrock으로도 보내 보고, 코드와 설정에서 뭐가 달라지는지 비교하는 것이다. 실습편은 바로 이어서 올릴 예정이다.

### 참고

- [What is Amazon Bedrock? (AWS 문서)](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html)
- [Supported foundation models in Amazon Bedrock (AWS 문서)](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html)
- [Amazon Bedrock 문서 홈](https://docs.aws.amazon.com/bedrock/)
