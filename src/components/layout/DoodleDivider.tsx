import Image from "next/image";
import { LongWave } from "@/components/doodles/Doodles";

/** Long lavender (or lime) squiggle with the peeking bunny, closing a listing above the footer. */
export function DoodleDivider({
  color = "lavender",
}: {
  color?: "lavender" | "lime";
}) {
  return (
    <div aria-hidden="true" className="relative mt-14 h-24 sm:h-28">
      <LongWave color={color} className="inset-x-0 bottom-3 h-4 w-full" />
      <Image
        src="/images/decorations/home/footer-peeking-bunny.png"
        alt=""
        width={1276}
        height={579}
        sizes="160px"
        className="absolute -bottom-10 right-5 h-auto w-[120px] sm:w-[160px]"
      />
    </div>
  );
}
