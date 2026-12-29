import { useState, type FormEvent } from "react";
import { Check, Copy, ExternalLink, Github, GraduationCap, Linkedin, Mail, Send } from "lucide-react";
import { GlowCard } from "../components/GlowCard";
import { SectionTitle } from "../components/SectionTitle";
import { DHANVANTH_PROFILE } from "../data/dhanvanth";

const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || "";

export function ContactSection() {
  const [copiedTarget, setCopiedTarget] = useState<"personal" | "college" | null>(null);
  const [recipient, setRecipient] = useState<"personal" | "college">("personal");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ tone: "ok" | "err"; text: string } | null>(null);

  const handleCopy = async (email: string, kind: "personal" | "college") => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedTarget(kind);
      window.setTimeout(() => setCopiedTarget(null), 2000);
    } catch {
      setCopiedTarget(null);
    }
  };

  const targetEmail =
    recipient === "personal" ? DHANVANTH_PROFILE.personalEmail : DHANVANTH_PROFILE.collegeEmail;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      if (CONTACT_ENDPOINT) {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: senderName,
            email: senderEmail,
            recipient: targetEmail,
            subject,
            message,
          }),
        });
        if (!res.ok) throw new Error("Form endpoint error");
        setFeedback({
          tone: "ok",
          text: `Message sent successfully to ${targetEmail}.`,
        });
        setSenderName("");
        setSenderEmail("");
        setSubject("");
        setMessage("");
      } else {
        const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
        const mailBody = encodeURIComponent(
          `Hi Dhanvanth,\n\nFrom: ${senderName} (${senderEmail})\n\n${message}`
        );
        window.location.href = `mailto:${targetEmail}?subject=${mailSubject}&body=${mailBody}`;
        setFeedback({
          tone: "ok",
          text: `Opened your default email client with a pre-filled draft to ${targetEmail}.`,
        });
      }
    } catch {
      setFeedback({
        tone: "err",
        text: `Direct form delivery is unavailable right now. Please email ${targetEmail} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <SectionTitle
        eyebrow="07 // Contact"
        title="Connect with Dhanvanth Balaji"
        subtitle="Reach out via personal email, KPRIET college email, LinkedIn, or GitHub."
      />

      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.15fr]">
        {/* Direct Working Links */}
        <div className="space-y-4">
          <GlowCard className="p-5 sm:p-6" accent="blue">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-electric-400">
              <Mail className="h-4 w-4" />
              Personal Email
            </div>
            <p className="mt-2 break-all font-display text-lg font-semibold text-white">
              {DHANVANTH_PROFILE.personalEmail}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${DHANVANTH_PROFILE.personalEmail}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-electric-500 to-electric-600 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95"
              >
                <Mail className="h-3.5 w-3.5" />
                Send Email
              </a>
              <button
                type="button"
                onClick={() => handleCopy(DHANVANTH_PROFILE.personalEmail, "personal")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-navy-950/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-electric-400/50"
              >
                {copiedTarget === "personal" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </GlowCard>

          <GlowCard className="p-5 sm:p-6" accent="purple">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyber-400">
              <GraduationCap className="h-4 w-4" />
              College Email (KPRIET)
            </div>
            <p className="mt-2 break-all font-display text-lg font-semibold text-white">
              {DHANVANTH_PROFILE.collegeEmail}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${DHANVANTH_PROFILE.collegeEmail}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyber-500 to-cyber-600 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95"
              >
                <Mail className="h-3.5 w-3.5" />
                Send College Mail
              </a>
              <button
                type="button"
                onClick={() => handleCopy(DHANVANTH_PROFILE.collegeEmail, "college")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-navy-950/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyber-400/50"
              >
                {copiedTarget === "college" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </GlowCard>

          <a
            href={DHANVANTH_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <GlowCard
              className="p-5"
              innerClassName="flex items-center justify-between gap-3"
              accent="blue"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-electric-400/30 bg-electric-400/10 text-electric-400">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-white">LinkedIn</div>
                  <div className="truncate text-xs text-slate-400">
                    linkedin.com/in/dhanvanth-balaji-a6ab0b438
                  </div>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-electric-400" />
            </GlowCard>
          </a>

          <a
            href={DHANVANTH_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <GlowCard
              className="p-5"
              innerClassName="flex items-center justify-between gap-3"
              accent="purple"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyber-400/30 bg-cyber-400/10 text-cyber-400">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-white">GitHub</div>
                  <div className="truncate text-xs text-slate-400">github.com/Dhanvanth-07</div>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-cyber-400" />
            </GlowCard>
          </a>
        </div>

        {/* Interactive Message Form */}
        <GlowCard className="p-6 sm:p-8" accent="mixed">
          <h3 className="font-display text-xl font-bold text-white">Compose Direct Message</h3>
          <p className="mt-1 text-xs text-slate-400">
            Choose a recipient email and send an inquiry regarding ECE projects, NCC collaborations,
            or opportunities.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Recipient Inbox
              </span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setRecipient("personal")}
                  className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                    recipient === "personal"
                      ? "border-electric-400/60 bg-electric-400/15 text-white"
                      : "border-white/10 bg-navy-950/70 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <div className="font-semibold">Personal Email</div>
                  <div className="truncate font-mono text-[10px] text-electric-400">
                    {DHANVANTH_PROFILE.personalEmail}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setRecipient("college")}
                  className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                    recipient === "college"
                      ? "border-cyber-400/60 bg-cyber-400/15 text-white"
                      : "border-white/10 bg-navy-950/70 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <div className="font-semibold">College Email (KPRIET)</div>
                  <div className="truncate font-mono text-[10px] text-cyber-400">
                    {DHANVANTH_PROFILE.collegeEmail}
                  </div>
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300" htmlFor="c_name">
                  Your Name
                </label>
                <input
                  id="c_name"
                  required
                  minLength={2}
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-white/10 bg-navy-950/85 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300" htmlFor="c_email">
                  Your Email
                </label>
                <input
                  id="c_email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-navy-950/85 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300" htmlFor="c_subject">
                Subject
              </label>
              <input
                id="c_subject"
                required
                minLength={2}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project collaboration / ECE inquiry"
                className="w-full rounded-xl border border-white/10 bg-navy-950/85 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300" htmlFor="c_msg">
                Message
              </label>
              <textarea
                id="c_msg"
                required
                rows={4}
                minLength={8}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="w-full rounded-xl border border-white/10 bg-navy-950/85 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                className={`rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                  feedback.tone === "ok"
                    ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
                    : "border-rose-400/35 bg-rose-400/10 text-rose-200"
                }`}
              >
                {feedback.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric-500 via-electric-600 to-cyber-600 px-5 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition-all hover:-translate-y-0.5 hover:shadow-glow-purple disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Preparing..." : `Send to ${targetEmail}`}
            </button>
          </form>
        </GlowCard>
      </div>
    </section>
  );
}
