import Image from "next/image";

export default function ClaudeCodeIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/images/claude-code.png"
      alt=""
      width={22}
      height={22}
      className={className || "h-[1.15em] w-[1.15em] object-contain inline-block align-middle"}
      unoptimized
    />
  );
}
