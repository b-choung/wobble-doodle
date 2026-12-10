<p align="center">
  <img src="public/images/decorations/about/banner.svg" alt="Wobble Doodle — Make. Break. Doodle." width="100%" />
</p>

# Wobble Doodle

**Make. Break. Doodle.**

_A playful playground for code, AI, and curious experiments._

코드와 AI, 그리고 호기심에서 시작된 다양한 실험을 기록하는 작은 기술 놀이터.

🔗 **https://wobble-doodle.vercel.app**

---

## About

**Wobble** — 흔들리다, 비틀거리다.  
**Doodle** — 자유롭게 낙서하다, 끄적이다.

Wobble Doodle은 불완전한 시작과 자유로운 실험을 위한 공간입니다.

새로운 기술을 탐구하고, 작은 아이디어를 구현하고, 때로는 실패하며 그 과정에서 발견한 것들을 기록합니다.

완벽한 정답보다는 탐구의 과정을, 완성된 결과물만큼이나 그 과정에서의 시행착오를 중요하게 생각합니다.

> A little wobbly, a lot curious.

## Philosophy

- **Curiosity** — 익숙한 것에도 질문을 던지고 새로운 가능성을 탐구합니다.
- **Experimentation** — 직접 만들고, 부수고, 다시 시도하며 배웁니다.
- **Creativity** — 기술과 아이디어를 자유롭게 연결합니다.
- **Documentation** — 결과뿐만 아니라 과정과 발견을 기록합니다.

## Categories

| Category            | Question                         | Keywords                      |
| ------------------- | -------------------------------- | ----------------------------- |
| 🧪 **Wobble Lab**   | 이렇게 하면 어떤 결과가 나올까?  | 기술 탐구 · 가설 검증 · 실험  |
| 📝 **Doodle Notes** | 이건 어떻게 동작하는 걸까?       | 개념 이해 · 지식 정리 · 학습  |
| 🛝 **Playground**   | 이런 게 있으면 재미있지 않을까?  | 아이디어 · 프로젝트 · 제작    |
| 💥 **Oops!**        | 어라, 이게 왜 안 되지?           | 실패 · 문제 해결 · 회고       |

## Tech Stack

| Area            | Technology                                                   |
| --------------- | ------------------------------------------------------------ |
| Framework       | Next.js · App Router                                         |
| Language        | TypeScript                                                   |
| UI              | React                                                        |
| Styling         | Tailwind CSS                                                 |
| Icons           | Lucide                                                       |
| Font            | Pretendard                                                   |
| Content         | Markdown · YAML Frontmatter                                  |
| Markdown        | gray-matter · react-markdown · remark-gfm · rehype-highlight |
| Version Control | Git · GitHub                                                 |
| Deployment      | Vercel                                                       |

## Design Concept

**Playful Editorial × Digital Scrapbook × Creative Laboratory**

정형화된 기술 블로그에서 벗어나, 개발자의 자유로운 노트와 작은 실험실을 결합한 시각적 경험을 지향합니다.

부드러운 색상, 손으로 그린 듯한 그래픽, 유쾌한 인터랙션을 활용하되 콘텐츠의 가독성과 사용성을 우선합니다.

### Color Palette

| Color    | HEX       |
| -------- | --------- |
| Paper    | `#F5F1E8` |
| Surface  | `#FBF8F1` |
| Ink      | `#292722` |
| Muted    | `#6E6A62` |
| Line     | `#D8D2C7` |
| Butter   | `#F7E8A6` |
| Lavender | `#CDBBFA` |
| Lime     | `#C8E8A4` |
| Peach    | `#F4B9B2` |

## Content Management

Wobble Doodle은 별도의 CMS나 데이터베이스 없이 Markdown과 Git을 기반으로 콘텐츠를 관리합니다.

각 글은 카테고리별 디렉터리에 저장되며, YAML Frontmatter를 통해 메타데이터와 발행 상태를 관리합니다.

```text
content/
├── wobble-lab/
├── doodle-notes/
├── playground/
└── oops/
```

### Writing a Post

카테고리에 해당하는 디렉터리에 새로운 `.md` 파일을 생성합니다.

```markdown
---
title: "My First Experiment"
description: "A little experiment driven by curiosity."
date: "2026-12-07"
category: "wobble-lab"
tags:
  - AI
  - Experiment
published: false
---

## Introduction

Every experiment starts with a little curiosity.

## What I Learned

Write something worth remembering.
```

- 파일명은 글의 URL slug로 사용됩니다.
- `published: false`는 작성 중인 초안을 의미합니다.
- `published: true`로 설정된 글만 블로그에 노출됩니다.

### Publishing Workflow

```mermaid
flowchart TD
    A["Create branch<br/>post/&lt;category&gt;/&lt;slug&gt;"] --> B["Write with published: false"]
    B --> C["Set published: true"]
    C --> D[Commit and push]
    D --> E[Review Vercel Preview]
    E --> F[Merge into main]
    F --> G[Automatic build and deployment]
    G --> H[Published!]
```

- `published: false`인 글은 Preview에서도 보이지 않으므로, 미리보기 전에 작업 브랜치에서 `published: true`로 바꿉니다.
- GitHub의 `main` 브랜치에 변경 사항이 반영되면 Vercel을 통해 자동으로 빌드 및 배포됩니다.
- 브랜치 규칙은 [CLAUDE.md](./CLAUDE.md)를 따릅니다.

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build

```bash
npm run build
npm run start
```

### Checks

```bash
npm test           # unit tests
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Project Documentation

프로젝트의 일관성을 유지하고 AI-assisted development를 지원하기 위해 브랜드, 디자인, 기술 구조 및 콘텐츠 작성 규칙을 문서로 관리합니다.

| Document                                 | Description                   |
| ---------------------------------------- | ----------------------------- |
| [CLAUDE.md](./CLAUDE.md)                 | Claude Code 개발 지침         |
| [Brand Guide](./docs/brand.md)           | 브랜드 정체성 및 철학         |
| [Design System](./docs/design_system.md) | 시각적 요소 및 UI 디자인 원칙 |
| [Architecture](./docs/architecture.md)   | 기술 아키텍처 및 개발 규칙    |
| [Content Guide](./docs/content_guide.md) | 콘텐츠 작성 및 발행 가이드    |

## Built with Curiosity

Wobble Doodle은 완성된 결과물이 아니라 지속적으로 변화하는 프로젝트입니다.

새로운 기술을 배우고, 흥미로운 아이디어를 실험하며, 그 과정에 따라 블로그 자체도 함께 발전해 나갑니다.

---

**Make things. Break things. Learn something. Write it down.**

Made with curiosity, code, and a little bit of wobble.
