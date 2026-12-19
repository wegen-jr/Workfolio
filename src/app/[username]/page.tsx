
import { notFound } from "next/navigation";

import { getPublicPortfolio } from "@/services/portfolio.service";

import DeveloperPortfolio from "@/components/portfolio/templates/developer/developerPortfolio";

import {
  adaptDeveloperProfile,
  adaptDeveloperProjects,
  adaptDeveloperTechnologies,
  adaptDeveloperEducation,
  adaptDeveloperExperience,
} from "@/components/portfolio/templates/developer/developerPortfolioAdapter";

import PortfolioShell from "@/components/portfolio/layout/portfolioShell";
import PortfolioFooter from "@/components/portfolio/layout/portfolioFooter";

import PortfolioHero from "@/components/portfolio/sections/portfolioHero";
import AboutSection from "@/components/portfolio/sections/aboutSection";
import ProjectsSection, {
  type PortfolioProject,
} from "@/components/portfolio/sections/projectsSection";
import SkillsSection, {
  type PortfolioSkill,
} from "@/components/portfolio/sections/skillsSection";
import ExperienceSection, {
  type PortfolioExperience,
} from "@/components/portfolio/sections/experienceSection";
import EducationSection, {
  type PortfolioEducation,
} from "@/components/portfolio/sections/educationSection";
import ContactSection from "@/components/portfolio/sections/contactSection";

import SocialLinks from "@/components/portfolio/shared/socialLinks";

export default async function PublicPortfolioPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  const portfolio = await getPublicPortfolio(username);

  if (!portfolio) {
    notFound();
  }

  const { profile, projects, skills, education, experience } = portfolio;

  // Developer template
  if (profile.template === "DEVELOPER") {
    return (
      <DeveloperPortfolio
        profile={adaptDeveloperProfile(profile)}
        projects={adaptDeveloperProjects(projects)}
        technologies={adaptDeveloperTechnologies(skills)}
        experiences={adaptDeveloperExperience(experience)}
        education={adaptDeveloperEducation(education)}
      />
    );
  }

  // General template
  const generalProjects: PortfolioProject[] = projects.map((project) => ({
    id: project.id,
    title: project.title,
    description: project.description,
    imageUrl: project.imageUrl,
    liveUrl: project.liveUrl,
    githubUrl: project.githubUrl,
    technologies: project.technologies.map(
      (technology) => technology.name
    ),
  }));

  const generalSkills: PortfolioSkill[] = skills.map((skill) => ({
    id: skill.id,
    proficiency: skill.proficiency,
    name: skill.technology.name,
    category: skill.technology.category,
  }));

  const generalExperiences: PortfolioExperience[] = experience.map(
    (item) => ({
      id: item.id,
      position: item.position,
      organization: item.organization,
      location: item.location,
      employmentType: item.employmentType,
      description: item.description,
      startDate: item.startDate?.toISOString() ?? null,
      endDate: item.endDate?.toISOString() ?? null,
      isCurrent: item.currentlyWorking,
    })
  );

  const generalEducation: PortfolioEducation[] = education.map((item) => ({
    id: item.id,
    institution: item.institution,
    degree: item.qualification,
    fieldOfStudy: item.fieldOfStudy,
    startDate: item.startDate?.toISOString() ?? null,
    endDate: item.endDate?.toISOString() ?? null,
    isCurrent: item.currentlyStudying,
    description: item.description,
  }));

  return (
    <PortfolioShell
      name={profile.fullName}
      initialTheme="light"
      accentColor="#356AE6"
    >
      <PortfolioHero
        name={profile.fullName}
        headline={profile.headline}
        bio={profile.bio}
        location={profile.location}
        avatarUrl={profile.avatarUrl}
      />

      <AboutSection bio={profile.bio} />

      <ProjectsSection projects={generalProjects} />

      <SkillsSection skills={generalSkills} />

      <ExperienceSection experiences={generalExperiences} />

      <EducationSection education={generalEducation} />

      <ContactSection
        email={profile.contactEmail}
        location={profile.location}
      />

      <div className="px-6 pb-10 sm:px-10 lg:px-16">
        <SocialLinks
          githubUrl={profile.githubUrl}
          linkedinUrl={profile.linkedinUrl}
          websiteUrl={profile.websiteUrl}
        />
      </div>

      <PortfolioFooter name={profile.fullName} />
    </PortfolioShell>
  );
}
