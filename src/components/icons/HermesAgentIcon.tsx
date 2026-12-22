import Image from "next/image";

export default function HermesAgentIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/images/hermes-agent.png"
      alt=""
      width={20}
      height={20}
      className={className || "h-[1.15em] w-[1.15em] object-contain rounded-[3px] inline-block align-middle"}
      unoptimized
    />
  );
}
