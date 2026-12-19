
"use client";

import { useEffect, useState } from "react";
import {
  FolderKanban,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";

import WelcomeSection from "@/components/dashboard/overview/welcomeSection";
import SummaryCard from "@/components/dashboard/overview/summaryCard";
import PortfolioProgress from "@/components/dashboard/overview/portfolioProgress";
import PublicationStatus from "@/components/dashboard/overview/publicationStatus";
import QuickActions from "@/components/dashboard/overview/quickActions";

interface Profile {
  fullName: string;
  username: string;
  status: "PUBLISHED" | "DRAFT" | "UNPUBLISHED";
}

interface DashboardData {
  profile: Profile | null;
  projects: unknown[];
  skills: unknown[];
  educations: unknown[];
  experiences: unknown[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData>({
    profile: null,
    projects: [],
    skills: [],
    educations: [],
    experiences: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setLoading(true);
        setError(null);

        const [
          profileResponse,
          projectsResponse,
          skillsResponse,
          educationResponse,
          experienceResponse,
        ] = await Promise.all([
          fetch("/api/profile", { cache: "no-store" }),
          fetch("/api/projects", { cache: "no-store" }),
          fetch("/api/skills", { cache: "no-store" }),
          fetch("/api/education", { cache: "no-store" }),
          fetch("/api/experience", { cache: "no-store" }),
        ]);

        // A missing profile is valid because onboarding is optional.
        let profile: Profile | null = null;

        if (profileResponse.status === 200) {
          const result = await profileResponse.json();
          profile = result.profile;
        } else if (profileResponse.status !== 404) {
          throw new Error("Failed to retrieve profile.");
        }

        if (
          !projectsResponse.ok ||
          !skillsResponse.ok ||
          !educationResponse.ok ||
          !experienceResponse.ok
        ) {
          throw new Error("Failed to retrieve dashboard information.");
        }

        const [
          projectsResult,
          skillsResult,
          educationResult,
          experienceResult,
        ] = await Promise.all([
          projectsResponse.json(),
          skillsResponse.json(),
          educationResponse.json(),
          experienceResponse.json(),
        ]);

        setData({
          profile,
          projects: projectsResult.projects ?? [],
          skills: skillsResult.data ?? [],
          educations: educationResult.data ?? [],
          experiences: experienceResult.data ?? [],
        });
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-zinc-400">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  const projectCount = data.projects.length;
  const skillCount = data.skills.length;
  const educationCount = data.educations.length;
  const experienceCount = data.experiences.length;

  const completedSections = [
    data.profile !== null,
    projectCount > 0,
    skillCount > 0,
    educationCount > 0,
    experienceCount > 0,
  ].filter(Boolean).length;

  const totalSections = 5;
  const completionPercentage = Math.round(
    (completedSections / totalSections) * 100
  );

  const statistics = [
    {
      title: "Projects",
      value: projectCount,
      description: "Your portfolio projects",
      icon: FolderKanban,
    },
    {
      title: "Skills",
      value: skillCount,
      description: "Your technical skills",
      icon: Code2,
    },
    {
      title: "Education",
      value: educationCount,
      description: "Your education records",
      icon: GraduationCap,
    },
    {
      title: "Experience",
      value: experienceCount,
      description: "Your work experience",
      icon: BriefcaseBusiness,
    },
  ];

  return (
    <div className="space-y-8">
      <WelcomeSection
        name={data.profile?.fullName || "there"}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((stat) => (
          <SummaryCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
          />
        ))}
      </div>

      <PortfolioProgress
        percentage={completionPercentage}
        completedSections={completedSections}
        totalSections={totalSections}
      />

      <PublicationStatus
        isPublished={Boolean(data.profile?.username)}
        username={data.profile?.username ?? null}
      />

      <QuickActions />
    </div>
  );
}
