
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { DeveloperProfile } from "../developerTypes";

interface Props {
  profile: DeveloperProfile;
}

export default function DeveloperHero({ profile }: Props) {
  const firstName = profile.name.trim().split(" ")[0];

  return (
    <section
      id="home"
      className="grid min-h-[690px] items-center gap-16 py-24 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div id="about">
        <p className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em]"
          style={{ color: "var(--dev-muted)" }}
        >
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          {profile.headline || "Software Developer"}
        </p>

        <h1 className="max-w-3xl text-6xl font-bold leading-[0.98] tracking-[-0.065em] sm:text-7xl lg:text-[92px]">
          Software
          <br />
          <span className="italic" style={{ color: "var(--dev-accent)" }}>
            is craft.
          </span>
        </h1>

        <div className="mt-9 flex flex-wrap items-center gap-3 text-sm">
          <ArrowRight size={17} style={{ color: "var(--dev-accent)" }} />
          <span className="font-semibold">{profile.name}</span>
          <span style={{ color: "var(--dev-muted)" }}>·</span>
          <span style={{ color: "var(--dev-muted)" }}>Developer</span>
        </div>

        {profile.location && (
          <p className="mt-4 font-mono text-[10px] uppercase tracking-widest"
            style={{ color: "var(--dev-muted)" }}
          >
            {profile.location} · Available worldwide
          </p>
        )}

        <p className="mt-8 max-w-xl text-sm leading-7 sm:text-base"
          style={{ color: "var(--dev-muted)" }}
        >
          {profile.bio || "I build thoughtful digital products with modern technologies, focusing on quality, performance, and user experience."}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-7">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-md px-5 py-3.5 text-xs font-semibold text-white"
            style={{
              background: "linear-gradient(110deg, #4777F5, #815BFF)",
            }}
          >
            START A PROJECT <ArrowUpRight size={15} />
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 border-b pb-1 text-xs font-semibold"
            style={{ borderColor: "var(--dev-muted)" }}
          >
            VIEW MY WORK <ArrowDown size={13} />
          </a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[390px]">
        <div
          className="absolute -inset-10 rounded-full opacity-30 blur-[90px]"
          style={{
            background: "linear-gradient(135deg, #315DFF, #8C40FF)",
          }}
        />

        <div
          className="relative overflow-hidden rounded-xl border shadow-2xl"
          style={{
            backgroundColor: "#101114",
            borderColor: "#30333B",
          }}
        >
          <div className="flex h-11 items-center gap-2 border-b px-4"
            style={{ borderColor: "#30333B" }}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            <span className="ml-auto font-mono text-[10px] text-gray-500">
              developer.ts
            </span>
          </div>

          <div className="space-y-3 p-6 font-mono text-xs leading-relaxed text-gray-300 sm:p-8">
            <p><span className="text-purple-400">const</span> developer = {"{"}</p>
            <p className="pl-4">name: <span className="text-green-400">'{firstName}'</span>,</p>
            <p className="pl-4">role: <span className="text-green-400">'Developer'</span>,</p>
            <p className="pl-4">focus: [<span className="text-green-400">'Web'</span>, <span className="text-green-400">'Software'</span>],</p>
            <p className="pl-4">alwaysLearning: <span className="text-blue-400">true</span>,</p>
            <p>{"};"}</p>
            <p className="pt-8 text-gray-500">// Craftsmanship meets technology.</p>
          </div>
        </div>

        <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.25em]"
          style={{ color: "var(--dev-muted)" }}
        >
          Thoughtful code · Meaningful products
        </p>
      </div>
    </section>
  );
}
