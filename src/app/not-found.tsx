import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없어요",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[60svh] flex-col items-center justify-center py-16 text-center">
      <p className="inline-block rotate-2 rounded-lg border border-ink bg-peach px-3 py-1 text-sm font-bold shadow-[3px_3px_0_var(--color-ink)]">
        404 · Oops!
      </p>
      <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight break-keep">이 페이지는 아직 낙서도 안 됐어요</h1>
      <p className="mx-auto mt-4 max-w-md text-ink/80">
        주소가 바뀌었거나, 아직 세상에 나오지 않은 글일 수도 있어요.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-full border border-ink bg-lavender px-6 font-bold shadow-[3px_3px_0_var(--color-ink)] transition hover:-translate-y-0.5"
        >
          홈으로
        </Link>
        <Link href="/blog" className="inline-flex min-h-11 items-center rounded-full border border-ink/25 px-6 font-bold hover:bg-butter">
          모든 글 보기
        </Link>
      </div>
    </section>
  );
}
