
import { ArrowUpRight, Mail, MoveUpRight } from "lucide-react";
import type { DeveloperProfile } from "../developerTypes";

interface Props {
  profile: DeveloperProfile;
}

export default function DeveloperContact({ profile }: Props) {
  return (
    <section id="contact" className="py-28">
      <div
        className="group relative overflow-hidden rounded-2xl border p-8 sm:p-12 lg:p-16"
        style={{
          borderColor: "var(--dev-border)",
          backgroundColor: "var(--dev-surface)",
        }}
      >
        {/* Ambient background effects */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-36 h-96 w-96 rounded-full opacity-20 blur-[110px] transition-opacity duration-700 group-hover:opacity-35"
          style={{
            background: "linear-gradient(135deg, #315DFF, #8C40FF)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-20 h-72 w-72 rounded-full opacity-10 blur-[100px]"
          style={{ backgroundColor: "var(--dev-accent)" }}
        />

        {/* Content */}
        <div className="relative z-10">
          <div className="mb-12 flex items-center gap-3">
            <span
              className="h-px w-8"
              style={{ backgroundColor: "var(--dev-accent)" }}
            />

            <p
              className="font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ color: "var(--dev-accent)" }}
            >
              What's next?
            </p>
          </div>

          <div className="grid items-end gap-12 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Have an idea?
                <br />
                <span
                  className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"
                >
                  Let's make it real.
                </span>
              </h2>

              <p
                className="mt-7 max-w-lg text-sm leading-7 sm:text-base"
                style={{ color: "var(--dev-muted)" }}
              >
                Open to interesting projects, meaningful collaborations, and
                conversations about building better digital experiences.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              {profile.contactEmail ? (
                <a
                  href={`mailto:${profile.contactEmail}`}
                  className="group/button inline-flex items-center gap-4 rounded-lg px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/20"
                  style={{
                    background: "linear-gradient(110deg, #4777F5, #815BFF)",
                  }}
                >
                  <Mail size={17} />
                  Start a conversation
                  <MoveUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1"
                  />
                </a>
              ) : (
                <p
                  className="text-sm"
                  style={{ color: "var(--dev-muted)" }}
                >
                  Contact details not available.
                </p>
              )}

              <p
                className="text-[10px] font-mono tracking-wider"
                style={{ color: "var(--dev-muted)" }}
              >
                GOOD THINGS START WITH A CONVERSATION.
              </p>
            </div>
          </div>

          <div
            className="mt-14 flex items-center justify-between border-t pt-6"
            style={{ borderColor: "var(--dev-border)" }}
          >
            <span
              className="font-mono text-[9px] uppercase tracking-wider"
              style={{ color: "var(--dev-muted)" }}
            >
              Available for opportunities
            </span>

            <ArrowUpRight
              size={18}
              style={{ color: "var(--dev-accent)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
