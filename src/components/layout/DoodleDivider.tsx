import Image from "next/image";
import { LongWave } from "@/components/doodles/Doodles";

/** Long lavender squiggle with the peeking bunny, closing a listing above the footer. */
export function DoodleDivider() {
  return (
    <div aria-hidden="true" className="relative mt-14 h-24 sm:h-28">
      <LongWave className="inset-x-0 bottom-3 h-4 w-full" />
      <Image
        src="/images/home/footer-peeking-bunny.png"
        alt=""
        width={261}
        height={152}
        sizes="160px"
        className="absolute -bottom-0.5 -right-2.5 h-auto w-[120px] sm:w-[160px]"
      />
    </div>
  );
}
