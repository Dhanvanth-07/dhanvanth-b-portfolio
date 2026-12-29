import { useCallback, useEffect, useState } from "react";
import { CustomCursor } from "./components/CustomCursor";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { ParticleField } from "./components/ParticleField";
import { VERIFIED_FALLBACK_REPOS } from "./data/dhanvanth";
import { AboutSection } from "./sections/AboutSection";
import { AchievementsSection } from "./sections/AchievementsSection";
import { ContactSection } from "./sections/ContactSection";
import { EducationSection } from "./sections/EducationSection";
import { HeroSection } from "./sections/HeroSection";
import { NccSection } from "./sections/NccSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { SkillsSection } from "./sections/SkillsSection";
import { fetchGitHubPortfolioData, type GitHubSyncResult } from "./services/github";

const INITIAL_GITHUB_STATE: GitHubSyncResult = {
  user: null,
  repos: VERIFIED_FALLBACK_REPOS,
  source: "fallback",
  syncedAt: "",
};

export function App() {
  const [githubData, setGithubData] = useState<GitHubSyncResult>(INITIAL_GITHUB_STATE);
  const [githubLoading, setGithubLoading] = useState(true);

  const syncGitHub = useCallback(async (signal?: AbortSignal) => {
    setGithubLoading(true);
    const result = await fetchGitHubPortfolioData(signal);
    if (!signal?.aborted) {
      setGithubData(result);
      setGithubLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void syncGitHub(controller.signal);
    return () => controller.abort();
  }, [syncGitHub]);

  return (
    <div className="relative min-h-screen bg-void bg-hero-radial text-slate-100">
      <ParticleField />
      <CustomCursor />
      <Navbar />

      <main className="relative z-10">
        <HeroSection
          repoCount={githubData.user?.public_repos ?? githubData.repos.length}
          githubSource={githubData.source}
        />
        <AboutSection />
        <EducationSection />
        <NccSection />
        <SkillsSection />
        <ProjectsSection
          githubData={githubData}
          loading={githubLoading}
          onRefresh={() => void syncGitHub()}
        />
        <AchievementsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
