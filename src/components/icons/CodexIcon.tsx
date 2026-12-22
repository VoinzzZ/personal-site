import Image from "next/image";

export default function CodexIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/images/codex.png"
      alt=""
      width={20}
      height={20}
      className={className || "h-[1.15em] w-[1.15em] object-contain inline-block align-middle"}
      unoptimized
    />
  );
}
