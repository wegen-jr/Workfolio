
import DeveloperTemplate from "./developerTemplate";
import DeveloperHero from "./components/developerHero";
import TechnologyMarquee from "./components/technologyMarquee";
import FeaturedProjects from "./components/featuredProjects";
import TechStack from "./components/techStack";
import Experience from "./components/experience";
import Education from "./components/education";
import DeveloperContact from "./components/developerContact";
import DeveloperFooter from "./components/developerFooter";

import type {
  DeveloperProfile,
  DeveloperProject,
  DeveloperTechnology,
  DeveloperExperience,
  DeveloperEducation,
} from "./developerTypes";

interface DeveloperPortfolioProps {
  profile: DeveloperProfile;
  projects: DeveloperProject[];
  technologies: DeveloperTechnology[];
  experiences: DeveloperExperience[];
  education: DeveloperEducation[];
}

export default function DeveloperPortfolio({
  profile,
  projects,
  technologies,
  experiences,
  education,
}: DeveloperPortfolioProps) {
  return (
    <DeveloperTemplate name={profile.name}>
      <DeveloperHero profile={profile} />

      <TechnologyMarquee technologies={technologies} />

      <FeaturedProjects projects={projects} />

      <TechStack technologies={technologies} />

      <Experience experiences={experiences} />

      <Education education={education} />

      <DeveloperContact profile={profile} />

      <DeveloperFooter profile={profile} />
    </DeveloperTemplate>
  );
}
