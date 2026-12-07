export const CATEGORIES = ["wobble-lab", "doodle-notes", "playground", "oops"] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  "wobble-lab": "Wobble Lab",
  "doodle-notes": "Doodle Notes",
  playground: "Playground",
  oops: "Oops!",
};

// Purposes from docs/content_guide.md §2.
export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  "wobble-lab": "기술을 탐구하고 실험합니다. 어떻게 동작하는지, 정말 되는지 직접 확인해 봅니다.",
  "doodle-notes": "기술 지식을 정리하고 공유합니다. 개념과 배운 것들의 노트.",
  playground: "무언가를 만들고, 그 과정에서 내린 결정들을 기록합니다.",
  oops: "실수, 디버깅, 예상 밖의 결과, 그리고 거기서 배운 것들.",
};

export function isCategory(value: unknown): value is Category {
  return (CATEGORIES as readonly unknown[]).includes(value);
}
