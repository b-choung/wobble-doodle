---
title: "[예시] 개념을 정리하는 노트"
description: "실제 글이 아닌 예시입니다. Doodle Notes 글이 개념을 어떻게 풀어 설명하는지 보여 줍니다."
date: "2026-12-03"
category: "doodle-notes"
tags:
  - 예시
  - TypeScript
published: false
---

> 이 글은 Doodle Notes 카테고리의 **예시**입니다. 실제 글을 발행하기 전에 삭제하거나 `published: false`로 바꿔 주세요.

## 한 줄 요약

정리할 개념을 한 문장으로 먼저 설명합니다.

## 왜 알아야 할까

이 개념이 어떤 문제를 해결하는지, 언제 마주치게 되는지 적습니다.

## 예제로 보기

개념을 보여 주는 가장 작은 코드를 넣습니다.

```ts
type Status = "draft" | "published";

function isPublished(status: Status): boolean {
  return status === "published";
}
```

`Status`처럼 정해진 문자열만 허용하는 타입을 쓰면, 오타가 난 값을 컴파일 단계에서 잡을 수 있습니다.

## 헷갈리기 쉬운 점

- 비슷한 개념과의 차이
- 자주 하는 오해

## 더 읽어 보기

- [TypeScript Handbook: Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
