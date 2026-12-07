---
title: "[예시] Markdown 렌더링 확인용 글"
description: "실제 글이 아닌 예시입니다. 제목, 목록, 표, 코드 블록 등 Markdown 요소가 어떻게 보이는지 확인하기 위한 글입니다."
date: "2026-12-07"
category: "playground"
tags:
  - 예시
  - Markdown
published: false
---

> 이 글은 사이트 개발 중 화면 확인을 위한 **예시**입니다. 실제 글을 발행하기 전에 삭제하거나 `published: false`로 바꿔 주세요.

## 제목과 문단

본문 섹션은 H2부터 시작합니다. 페이지의 H1은 frontmatter의 `title`로 렌더링됩니다.

### 하위 제목

[링크](https://nextjs.org/docs)와 _기울임_, **굵게**, `인라인 코드`를 확인합니다.

## 목록

- 순서 없는 목록
- 두 번째 항목
  - 중첩 항목

1. 순서 있는 목록
2. 두 번째 항목

- [x] 완료한 작업
- [ ] 남은 작업

## 표

| 요소      | 확인할 점                 |
| --------- | ------------------------- |
| 표        | 좁은 화면에서 가로 스크롤 |
| 코드 블록 | 구문 강조와 가로 스크롤   |

## 코드 블록

```ts
type Greeting = { name: string };

export function greet({ name }: Greeting): string {
  return `Hello, ${name}!`;
}
```

```bash
npm run build
```
