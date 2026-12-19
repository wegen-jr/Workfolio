
"use client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  UserRound,
  FolderKanban,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  Menu,
  X,
  Bell,
  ChevronDown,
} from "lucide-react";

const navigation = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Profile", href: "/dashboard/profile", icon: UserRound },
  { label: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { label: "Skills", href: "/dashboard/skills", icon: Code2 },
  { label: "Education", href: "/dashboard/education", icon: GraduationCap },
  { label: "Experience", href: "/dashboard/experience", icon: BriefcaseBusiness },
];

interface DashboardShellProps {
  children: React.ReactNode;
  user: {
    name: string;
    email: string;
  };
}

export default function DashboardShell({
  children,
  user,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
const router = useRouter();
const [isLoggingOut, setIsLoggingOut] = useState(false);

const handleLogout = async () => {
  try {
    setIsLoggingOut(true);

    await authClient.signOut();

    router.replace("/login");
    router.refresh();
  } catch (error) {
    console.error("Logout failed:", error);
    setIsLoggingOut(false);
  }
};
  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-zinc-800 bg-[#111113] transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-zinc-800 px-6">
          <Link href="/dashboard" className="text-2xl font-bold tracking-tight">
            <Image
                src="/images/logo.png"
                alt="Workfolio Logo"
                width={160}
                height={50}
                priority
                className="h-[50px] w-[160px] object-contain"
                />           
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-zinc-400 hover:text-white lg:hidden"
            aria-label="Close navigation"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Workspace
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
              >
                <Icon size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar footer */}
            <div className="border-t border-zinc-800 p-4 space-y-4">
              <div>
                <p className="truncate text-sm font-medium">{user.name}</p>
                <p className="truncate text-xs text-zinc-500">{user.email}</p>
              </div>

              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-400 transition hover:bg-red-500/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <LogOut size={19} />
                {isLoggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
      </aside>

      {/* Main section */}
      <div className="min-h-screen lg:pl-64">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-zinc-800 bg-[#09090B]/90 px-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-zinc-400 hover:text-white lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={23} />
            </button>

            <div>
              <h1 className="text-lg font-semibold">Workspace</h1>
              <p className="hidden text-xs text-zinc-500 sm:block">
                Manage your professional portfolio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
              aria-label="Notifications"
            >
              <Bell size={20} />
            </button>

            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <ChevronDown size={16} className="text-zinc-500" />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl p-5 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
