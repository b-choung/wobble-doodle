import type { Metadata } from "next";
import { BlogListing } from "@/components/blog/BlogListing";
import { FEED_TYPES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Wobble Doodle의 모든 글: 실험, 노트, 만들기, 그리고 실수의 기록.",
  alternates: { canonical: "/blog", types: FEED_TYPES },
};

export default function BlogPage() {
  return <BlogListing page={1} />;
}
