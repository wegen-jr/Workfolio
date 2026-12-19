
import Link from "next/link";
import {
  UserRound,
  FolderPlus,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

const actions = [
  {
    title: "Update Profile",
    description: "Edit your personal information",
    href: "/dashboard/profile",
    icon: UserRound,
  },
  {
    title: "Add Project",
    description: "Showcase something you've built",
    href: "/dashboard/projects",
    icon: FolderPlus,
  },
  {
    title: "Add Skill",
    description: "Highlight your technical abilities",
    href: "/dashboard/skills",
    icon: Code2,
  },
  {
    title: "Add Education",
    description: "Update your academic background",
    href: "/dashboard/education",
    icon: GraduationCap,
  },
  {
    title: "Add Experience",
    description: "Show your professional experience",
    href: "/dashboard/experience",
    icon: BriefcaseBusiness,
  },
];

export default function QuickActions() {
  return (
    <section className="rounded-xl border border-zinc-800 bg-[#111113] p-6">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-white">
          Quick actions
        </h3>
        <p className="mt-1 text-sm text-zinc-400">
          Manage and improve your portfolio.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              href={action.href}
              className="group flex items-center justify-between rounded-lg border border-zinc-800 p-4 transition hover:border-blue-500/50 hover:bg-zinc-900"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-zinc-800 p-2 transition group-hover:bg-blue-500/10">
                  <Icon
                    size={19}
                    className="text-zinc-400 transition group-hover:text-blue-400"
                  />
                </div>

                <div>
                  <p className="text-sm font-medium text-white">
                    {action.title}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {action.description}
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={16}
                className="text-zinc-600 transition group-hover:text-blue-400"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
