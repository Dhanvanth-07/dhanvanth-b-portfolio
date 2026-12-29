import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ExternalLink,
  FolderGit2,
  GitFork,
  Github,
  RefreshCw,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { GlowCard } from "../components/GlowCard";
import { SectionTitle } from "../components/SectionTitle";
import { DHANVANTH_PROFILE, PROJECT_PLACEHOLDERS } from "../data/dhanvanth";
import { fetchRepoReadme, type GitHubSyncResult } from "../services/github";
import type { GitHubRepo } from "../types/portfolio";

interface ProjectsSectionProps {
  githubData: GitHubSyncResult;
  loading: boolean;
  onRefresh: () => void;
}

export function ProjectsSection({ githubData, loading, onRefresh }: ProjectsSectionProps) {
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);
  const [readmeContent, setReadmeContent] = useState<string | null>(null);
  const [readmeLoading, setReadmeLoading] = useState(false);
  const [avatarLoaded, setAvatarLoaded] = useState(false);

  const { user, repos, source } = githubData;

  useEffect(() => {
    setAvatarLoaded(false);
  }, [user?.avatar_url]);

  useEffect(() => {
    if (!selectedRepo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedRepo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedRepo]);

  const openRepoModal = async (repo: GitHubRepo) => {
    setSelectedRepo(repo);
    setReadmeContent(null);
    setReadmeLoading(true);
    const text = await fetchRepoReadme(repo.full_name);
    setReadmeContent(text);
    setReadmeLoading(false);
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <SectionTitle
        eyebrow="05 // Projects & GitHub"
        title="Projects with Live GitHub Integration"
        subtitle="Automatically synchronized with github.com/Dhanvanth-07, paired with placeholder slots for upcoming builds."
      />

      {/* Live GitHub Profile Bar */}
      <GlowCard className="mb-8 p-5 sm:p-6" accent="blue">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-electric-400/40 bg-gradient-to-br from-navy-800 to-void text-electric-400 shadow-glow-blue">
              <Github className="h-7 w-7" />
              {user?.avatar_url && (
                <img
                  src={user.avatar_url}
                  alt={`${DHANVANTH_PROFILE.githubUsername} GitHub avatar`}
                  onLoad={() => setAvatarLoaded(true)}
                  onError={() => setAvatarLoaded(false)}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                    avatarLoaded ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-lg font-bold text-white">
                  @{user?.login || DHANVANTH_PROFILE.githubUsername}
                </h3>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    source === "live"
                      ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
                      : "border-electric-400/30 bg-electric-400/10 text-electric-400"
                  }`}
                >
                  {source === "live" ? "Live GitHub API" : "Verified GitHub Cache"}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {user?.public_repos ?? repos.length} Public{" "}
                {(user?.public_repos ?? repos.length) === 1 ? "Repository" : "Repositories"} ·{" "}
                {user?.followers ?? 0} Followers · github.com/{DHANVANTH_PROFILE.githubUsername}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-electric-400/35 bg-navy-950/80 px-4 py-2 text-xs font-semibold text-electric-400 transition-all hover:bg-electric-400/15 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              {loading ? "Syncing..." : "Sync GitHub"}
            </button>

            <a
              href={DHANVANTH_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric-600 to-cyber-600 px-4 py-2 text-xs font-semibold text-white shadow-glow-blue transition-transform hover:-translate-y-0.5"
            >
              <Github className="h-3.5 w-3.5" />
              Visit Profile
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </GlowCard>

      {/* Repositories + Placeholders Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {repos.map((repo, idx) => (
          <motion.article
            key={repo.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
          >
            <GlowCard
              className="h-full p-6"
              innerClassName="flex flex-col justify-between"
              accent="blue"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-electric-400/30 bg-electric-400/10 text-electric-400">
                    <FolderGit2 className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-electric-400" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5 text-cyber-400" />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white break-words">
                  {repo.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {repo.description || "Public repository hosted on Dhanvanth-07's GitHub profile."}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {repo.language && (
                    <span className="rounded-md border border-electric-400/30 bg-electric-400/10 px-2.5 py-0.5 font-mono text-[11px] text-electric-400">
                      {repo.language}
                    </span>
                  )}
                  {(repo.topics?.length ? repo.topics : ["GitHub Repository"]).slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-navy-950/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => openRepoModal(repo)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric-400 transition-colors hover:text-white"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Inspect README
                </button>

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-navy-950/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-electric-400/50 hover:text-electric-400"
                >
                  Code
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </GlowCard>
          </motion.article>
        ))}

        {/* Honest placeholder slots when fewer than 3 projects exist */}
        {PROJECT_PLACEHOLDERS.slice(0, Math.max(0, 3 - repos.length)).map((slot, idx) => (
          <motion.div
            key={slot.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: (repos.length + idx) * 0.06 }}
          >
            <GlowCard
              className="h-full p-6"
              innerClassName="flex flex-col justify-between"
              accent="purple"
              dashed
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {slot.slotLabel}
                  </span>
                  <Sparkles className="h-4 w-4 text-cyber-400/70" />
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-slate-200">
                  {slot.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{slot.description}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                {slot.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-navy-950/70 px-2.5 py-0.5 font-mono text-[11px] text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>

      {/* Interactive Repository README Inspector Modal */}
      <AnimatePresence>
        {selectedRepo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedRepo(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="repo-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card max-h-[82vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-electric-400/35"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-electric-400">
                    GitHub Repository Inspector
                  </span>
                  <h4 id="repo-modal-title" className="font-display text-lg font-bold text-white">
                    {selectedRepo.full_name}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRepo(null)}
                  aria-label="Close modal"
                  className="rounded-lg border border-white/10 bg-navy-900 p-2 text-slate-300 hover:border-electric-400/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[58vh] overflow-y-auto p-6">
                <p className="text-sm leading-relaxed text-slate-300">
                  {selectedRepo.description || "No repository description set."}
                </p>

                <div className="mt-5 rounded-xl border border-white/10 bg-void/80 p-4">
                  <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-cyber-400">
                    README.md Preview
                  </div>
                  {readmeLoading ? (
                    <div className="space-y-2 py-2">
                      <div className="h-4 w-2/3 animate-pulse rounded bg-navy-800" />
                      <div className="h-4 w-full animate-pulse rounded bg-navy-800" />
                      <div className="h-4 w-4/5 animate-pulse rounded bg-navy-800" />
                    </div>
                  ) : readmeContent ? (
                    <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-300">
                      {readmeContent}
                    </pre>
                  ) : (
                    <p className="text-xs text-slate-400">
                      README preview unavailable right now. Open the repository directly on GitHub to view full files.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-white/10 px-6 py-4">
                <a
                  href={selectedRepo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric-600 to-cyber-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  <Github className="h-4 w-4" />
                  Open on GitHub
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
