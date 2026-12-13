import Image from "next/image";
import { AnimatedSection } from "@/components/AnimatedSection";
import { TechStack } from "@/components/TechStack";
import { Experience } from "@/components/Experience";

export const metadata = {
  title: "About | Taahira Carter",
  description: "Background, skills, and experience of Taahira Carter.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <AnimatedSection>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-lg text-zinc-400 leading-relaxed mb-4">
              Applied AI systems builder with 7+ years in production support at
              ConnectiveRx. I joined as a Production Support Engineer in 2019 and
              was promoted to Senior Production Support Engineer in July 2026,
              with expanded ownership of team training and internal tooling.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-4">
              I train teammates through incident walkthroughs, shadowing, and
              runbooks, and I design AI-assisted tools that support investigation,
              reporting, and ticket resolution. I translate operational gaps into
              technical solutions that improve investigation quality and how the
              team works.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              I combine deep production-support expertise with hands-on experience
              building AI-powered workflow orchestration and investigation
              platforms using tools like Kiro and Cursor — designing the
              underlying architecture, prompts, and reasoning logic personally.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="md:pt-[72px]">
            <figure className="mx-auto w-full max-w-[360px] overflow-hidden rounded-xl border border-emerald-500/20 bg-zinc-900 md:mx-0 md:max-w-[390px]">
              <Image
                src="/taahira-carter-portrait-bw.jpg?v=6cd3a9b9"
                alt="Taahira Carter smiling"
                width={960}
                height={1200}
                sizes="(min-width: 860px) 390px, (min-width: 768px) calc((100vw - 80px) / 2), (min-width: 408px) 360px, calc(100vw - 48px)"
                className="aspect-[4/5] h-auto w-full object-cover"
                priority
              />
            </figure>
          </AnimatedSection>
        </div>

        <div className="max-w-4xl mx-auto">
          <TechStack />
          <Experience />
        </div>
      </div>
    </div>
  );
}
