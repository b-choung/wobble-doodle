import {
  FlaskConical,
  NotebookPen,
  Blocks,
  Bug,
  type LucideIcon,
} from "lucide-react";

export const CATEGORIES = [
  "wobble-lab",
  "doodle-notes",
  "playground",
  "oops",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  "wobble-lab": "Wobble Lab",
  "doodle-notes": "Doodle Notes",
  playground: "Playground",
  oops: "Oops!",
};

export const CATEGORY_DESCRIPTIONS: Record<
  Category,
  { icon: LucideIcon; desc: string; question: string; purpose: string }
> = {
  "wobble-lab": {
    icon: FlaskConical,
    desc: "기술을 탐구하고 실험합니다. 어떻게 동작하는지, 정말 되는지 직접 확인해 봅니다.",
    question: "이렇게 하면 어떤 결과가 나올까?",
    purpose: "기술 탐구 · 가설 검증 · 실험",
  },
  "doodle-notes": {
    icon: NotebookPen,
    desc: "기술 지식을 정리하고 공유합니다. 개념과 배운 것들의 노트.",
    question: "이건 어떻게 동작하는 걸까?",
    purpose: "개념 이해 · 지식 정리 · 학습",
  },
  playground: {
    icon: Blocks,
    desc: "무언가를 만들고, 그 과정에서 내린 결정들을 기록합니다.",
    question: "이런 게 있으면 재미있지 않을까?",
    purpose: "아이디어 · 프로젝트 · 제작",
  },
  oops: {
    icon: Bug,
    desc: "실수, 디버깅, 예상 밖의 결과, 그리고 거기서 배운 것들.",
    question: "어라, 이게 왜 안 되지?",
    purpose: "실패 · 문제 해결 · 회고",
  },
};

export function isCategory(value: unknown): value is Category {
  return (CATEGORIES as readonly unknown[]).includes(value);
}

/** Default article image per category, used when an article has no coverImage. */
export const CATEGORY_THUMBNAILS: Record<Category, string> = {
  "wobble-lab": "/images/posts/wobble-lab/thumb-wobble-lab.png",
  "doodle-notes": "/images/posts/doodle-notes/thumb-doodle-notes.png",
  playground: "/images/posts/playground/thumb-playground.png",
  oops: "/images/posts/oops/thumb-oops.png",
};

export function articleImage(article: { coverImage?: string; category: Category }): string {
  return article.coverImage ?? CATEGORY_THUMBNAILS[article.category];
}
