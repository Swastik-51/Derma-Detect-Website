import { architectureBlocks } from "@/lib/content";
import { GlowCard } from "@/components/ui/spotlight-card";

export default function ArchitectureDiagram() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {architectureBlocks.map((block) => (
        <GlowCard
          key={block.title}
          customSize
          glowColor="blue"
          className="w-full bg-transparent"
        >
          <div>
            <p className="text-sm font-semibold text-white">{block.title}</p>
            <p className="mt-2 text-xs text-[color:var(--muted)]">
              {block.detail}
            </p>
          </div>
        </GlowCard>
      ))}
    </div>
  );
}
