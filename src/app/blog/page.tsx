import type { Metadata } from "next";
import { BlogListing } from "@/components/blog/BlogListing";

export const metadata: Metadata = {
  title: "Blog",
  description: "Wobble Doodle의 모든 글: 실험, 노트, 만들기, 그리고 실수의 기록.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <BlogListing page={1} />;
}
