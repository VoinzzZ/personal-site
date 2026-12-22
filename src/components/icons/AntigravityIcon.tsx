import Image from "next/image";

export default function AntigravityIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/images/antigravity.png"
      alt=""
      width={20}
      height={20}
      className={className || "h-[1.1em] w-[1.1em] object-contain rounded-[3px] inline-block align-middle"}
      unoptimized
    />
  );
}
