export const CATEGORIES = ["wobble-lab", "doodle-notes", "playground", "oops"] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  "wobble-lab": "Wobble Lab",
  "doodle-notes": "Doodle Notes",
  playground: "Playground",
  oops: "Oops!",
};

export function isCategory(value: unknown): value is Category {
  return (CATEGORIES as readonly unknown[]).includes(value);
}
