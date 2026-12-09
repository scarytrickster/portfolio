import Image from "next/image";

export function AgentIcon({ size = 28 }: { size?: number }) {
  return <Image src="/images/agent-icon.svg" width={size} height={size} alt="" className="shrink-0 border border-divider" />;
}
