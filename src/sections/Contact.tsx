import { useState } from 'react';
import { Mail, MapPin, Phone, Send, Github, Linkedin, CheckCircle2, Download } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { PERSONAL, SOCIAL_LINKS, isConfiguredEmail, isConfiguredUrl } from '@/data/portfolio';

const ICONS: Record<string, typeof Github> = {
  GitHub: Github,
  LinkedIn: Linkedin,
};

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 3500);
  };

  return (
    <section id="contact" className="section-pad relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="06 — Contact"
          title="Let's build the"
          highlight="future together"
          description="Have an idea, opportunity, or just want to connect? I'd love to hear from you."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Left: info */}
          <Reveal>
            <div className="glass rounded-3xl p-8 h-full flex flex-col">
              <h3 className="font-display text-2xl font-semibold text-white">
                Get in touch
              </h3>
              <p className="mt-3 text-slate-400 leading-relaxed">
                Whether it's a collaboration, a question, or a conversation about AI —
                my inbox is always open.
              </p>

              <div className="mt-8 space-y-4">
                {isConfiguredEmail(PERSONAL.email) ? (
                  <a
                    href={`mailto:${PERSONAL.email}`}
                    className="flex items-center gap-3 group"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-glow/15 border border-white/10 group-hover:bg-violet-glow/25 transition-colors">
                      <Mail size={18} className="text-violet-glow" />
                    </span>
                    <span className="text-slate-300 group-hover:text-white transition-colors">
                      {PERSONAL.email}
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center gap-3 text-slate-400">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-glow/15 border border-white/10">
                      <Mail size={18} className="text-violet-glow" />
                    </span>
                    <span className="text-sm text-slate-400">
                      Email not yet published
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan-glow/15 border border-white/10">
                    <MapPin size={18} className="text-cyan-glow" />
                  </span>
                  <span className="text-slate-300">{PERSONAL.location}</span>
                </div>
                <a
                  href={`tel:${PERSONAL.phone}`}
                  className="flex items-center gap-3 group"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-glow/15 border border-white/10 group-hover:bg-violet-glow/25 transition-colors">
                    <Phone size={18} className="text-violet-glow" />
                  </span>
                  <span className="text-slate-300 group-hover:text-white transition-colors">
                    {PERSONAL.phone}
                  </span>
                </a>
                <a
                  href={PERSONAL.resumeUrl}
                  download={PERSONAL.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-glow/40 bg-cyan-glow/10 px-4 py-2 text-xs font-medium text-white transition-all hover:bg-cyan-glow/20 hover:border-cyan-glow/70 mt-2"
                >
                  <Download size={14} className="text-cyan-glow" />
                  Download Resume (PDF)
                </a>
              </div>

              <div className="mt-auto pt-8">
                <div className="font-mono text-xs uppercase tracking-[0.25em] text-slate-500 mb-4">
                  Find me online
                </div>
                <div className="flex flex-wrap gap-3">
                  {SOCIAL_LINKS.map((link) => {
                    const Icon = ICONS[link.label] ?? Github;
                    const active = isConfiguredUrl(link.href);
                    return active ? (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={link.label}
                        className="grid h-11 w-11 place-items-center rounded-xl glass glass-hover text-slate-300 hover:text-white"
                      >
                        <Icon size={18} />
                      </a>
                    ) : (
                      <span
                        key={link.label}
                        aria-disabled="true"
                        title={`${link.label} link not added yet`}
                        className="inline-flex h-11 items-center gap-2 rounded-xl glass px-3.5 text-xs text-slate-500 cursor-not-allowed opacity-70"
                      >
                        <Icon size={16} />
                        <span>{link.label} (Soon)</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={150}>
            <form
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-8 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Name"
                  value={form.name}
                  onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                  placeholder="Your name"
                  required
                />
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                  placeholder="you@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your idea..."
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-slate-600 outline-none transition-colors focus:border-violet-glow/50 focus:bg-white/[0.05]"
                />
              </div>

              <button
                type="submit"
                disabled={sent}
                className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow px-7 py-3.5 font-medium text-ink-950 transition-transform hover:scale-[1.02] disabled:opacity-70"
              >
                {sent ? (
                  <>
                    <CheckCircle2 size={18} />
                    Demo only — not sent
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    Send message
                  </>
                )}
                {!sent && (
                  <span className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow blur-lg opacity-40 group-hover:opacity-70 transition-opacity" />
                )}
              </button>
              <p className="text-xs text-slate-400">
                {sent
                  ? 'No backend is connected yet, so this message was not delivered.'
                  : 'Demo form — no backend is connected yet, so submitting will not send an email.'}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-slate-600 outline-none transition-colors focus:border-violet-glow/50 focus:bg-white/[0.05]"
      />
    </div>
  );
}
