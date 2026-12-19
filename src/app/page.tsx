
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  LayoutDashboard,
  Sparkles,
  UserRound,
} from "lucide-react";

const features = [
  {
    icon: UserRound,
    title: "Your professional profile",
    description:
      "Create a profile that introduces who you are, what you do, and what you bring to the table.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Showcase your projects",
    description:
      "Present your work, highlight your achievements, and give people a reason to explore your skills.",
  },
  {
    icon: GraduationCap,
    title: "Organize your journey",
    description:
      "Keep your education, experience, and skills organized in one professional space.",
  },
  {
    icon: LayoutDashboard,
    title: "Manage everything easily",
    description:
      "Update your portfolio whenever you grow, learn something new, or complete a project.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo.png"
            alt="Workfolio"
            width={160}
            height={50}
            priority
            className="h-auto w-36 object-contain"
          />
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 transition hover:text-white"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium transition hover:bg-blue-500"
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
              <Sparkles size={15} />
              Your journey. Your portfolio.
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Turn your skills into a{" "}
              <span className="text-blue-500">professional presence.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
              Your education, experience, skills, and projects deserve more
              than a simple document. Build and manage your professional
              portfolio with Workfolio.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-7 py-3.5 font-semibold transition hover:bg-blue-500"
              >
                Create your portfolio
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-lg border border-zinc-700 px-7 py-3.5 font-semibold text-zinc-300 transition hover:border-zinc-500 hover:bg-zinc-900"
              >
                Sign in to your account
              </Link>
            </div>

            <p className="mt-6 text-sm text-zinc-500">
              Build your profile. Showcase your work. Grow your opportunities.
            </p>
          </div>

          {/* Product preview */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-3xl bg-blue-500/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114] shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-zinc-500">
                  Your portfolio dashboard
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                    <UserRound size={27} />
                  </div>
                  <div>
                    <h3 className="font-semibold">Your professional identity</h3>
                    <p className="mt-1 text-sm text-zinc-500">
                      A place to tell your story.
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  {[
                    { label: "Projects", value: "Your work", icon: Code2 },
                    { label: "Skills", value: "Your abilities", icon: Sparkles },
                    { label: "Education", value: "Your learning", icon: GraduationCap },
                    { label: "Experience", value: "Your journey", icon: BriefcaseBusiness },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4"
                    >
                      <item.icon size={19} className="text-blue-400" />
                      <p className="mt-4 text-sm font-medium text-zinc-200">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-zinc-200">
                      Your portfolio
                    </span>
                    <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                      Personal space
                    </span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-800">
                    <div className="h-full w-3/4 rounded-full bg-blue-500" />
                  </div>
                  <p className="mt-2 text-xs text-zinc-500">
                    Keep building your professional story.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-zinc-800/80 bg-[#0d0d10]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500">
              Everything in one place
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Build a portfolio that grows with you.
            </h2>
            <p className="mt-5 leading-7 text-zinc-400">
              Workfolio gives you the tools to organize your professional
              identity and present your journey with confidence.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-zinc-800 bg-[#111114] p-6 transition hover:-translate-y-1 hover:border-blue-500/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <feature.icon size={22} />
                </div>
                <h3 className="mt-6 font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-2xl border border-zinc-800 bg-[#111114] px-6 py-16 text-center sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Your next opportunity starts with your story.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-zinc-400">
            Start organizing your achievements and create a professional
            portfolio that represents your potential.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-7 py-3.5 font-semibold transition hover:bg-blue-500"
          >
            Get started with Workfolio
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row lg:px-10">
          <Image
            src="/images/logo.png"
            alt="Workfolio"
            width={120}
            height={38}
            className="h-auto w-28 object-contain"
          />
          <p className="text-center text-sm text-zinc-500">
            © {new Date().getFullYear()} Workfolio. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
