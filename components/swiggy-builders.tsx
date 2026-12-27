import Image from "next/image";

export function SwiggyBuildersIcon({ size = 20 }: { size?: number }) {
  return (
    <Image
      src="/swiggy-builders-club.png"
      width={size}
      height={size}
      alt=""
      className="shrink-0"
      unoptimized
    />
  );
}

export function SwiggyBuildersMember() {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold">
      <SwiggyBuildersIcon size={22} />
      Swiggy Builders Club member
    </span>
  );
}
