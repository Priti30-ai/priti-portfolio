import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Github,
  Linkedin,
  Code,
  Send,
  Copy,
  Check,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? "";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() ?? "";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? "";

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY,
);

const ContactSection = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = "Please enter a brief subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || "Visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!isEmailJsConfigured) {
      setStatus("error");
      setFeedbackMsg(
        "Direct delivery requires EmailJS environment variables. Use the email client button below to send directly.",
      );
      return;
    }

    setStatus("sending");
    setFeedbackMsg("");

    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          to_email: PROFILE.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );

      if (response.status === 200) {
        setStatus("sent");
        setFeedbackMsg("Thank you! Your message has been delivered successfully.");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setFeedbackMsg("Message delivery could not be confirmed. Please use email below.");
      }
    } catch {
      setStatus("error");
      setFeedbackMsg("Failed to send via EmailJS. Please reach out directly via email below.");
    }
  };

  return (
    <section id="contact" className="section-padding border-t border-border/50" ref={ref}>
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Short Invitation & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="section-eyebrow">Contact</p>
              <h2 className="section-title mb-3">
                Let&apos;s <span className="gradient-text">Connect</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Open to software engineering internships, placement roles, and collaborative projects in web development and AI/ML.
              </p>
            </div>

            <div className="glass rounded-xl p-4 flex items-center justify-between gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors min-w-0"
              >
                <Mail size={17} className="text-primary shrink-0" />
                <span className="truncate font-mono">{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border bg-secondary/70 text-xs font-mono text-muted-foreground hover:text-foreground shrink-0"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
              <a
                href="https://github.com/Priti30-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-xl px-4 py-3 flex items-center justify-between text-sm text-muted-foreground hover:text-foreground hover:border-primary/45 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Github size={16} className="text-primary" />
                  <span>GitHub</span>
                </span>
                <ExternalLink size={14} />
              </a>
              <a
                href="https://www.linkedin.com/in/ahire-priti"
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-xl px-4 py-3 flex items-center justify-between text-sm text-muted-foreground hover:text-foreground hover:border-primary/45 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Linkedin size={16} className="text-primary" />
                  <span>LinkedIn</span>
                </span>
                <ExternalLink size={14} />
              </a>
              <a
                href="https://leetcode.com/Priti_30"
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-xl px-4 py-3 flex items-center justify-between text-sm text-muted-foreground hover:text-foreground hover:border-primary/45 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Code size={16} className="text-primary" />
                  <span>LeetCode</span>
                </span>
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>

          {/* Right: Clean Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 glass rounded-xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-secondary/70 border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="text-xs text-destructive mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  aria-invalid={Boolean(errors.email)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-secondary/70 border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="text-xs text-destructive mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5 block">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                maxLength={160}
                value={form.subject}
                onChange={(e) => {
                  setForm({ ...form, subject: e.target.value });
                  if (errors.subject) setErrors({ ...errors, subject: undefined });
                }}
                aria-invalid={Boolean(errors.subject)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-secondary/70 border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Internship / Collaboration"
              />
              {errors.subject && (
                <p className="text-xs text-destructive mt-1">{errors.subject}</p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5 block">
                Message
              </label>
              <textarea
                id="contact-message"
                maxLength={1500}
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: undefined });
                }}
                aria-invalid={Boolean(errors.message)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-secondary/70 border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                placeholder="Write your message..."
              />
              {errors.message && (
                <p className="text-xs text-destructive mt-1">{errors.message}</p>
              )}
            </div>

            {status === "sent" && (
              <div
                role="status"
                className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 p-3.5 text-sm text-emerald-500 flex items-center gap-2"
              >
                <CheckCircle2 size={17} className="shrink-0" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="rounded-lg border border-destructive/40 bg-destructive/10 p-3.5 text-sm text-foreground space-y-2"
              >
                <div className="flex items-start gap-2 text-destructive">
                  <AlertCircle size={17} className="shrink-0 mt-0.5" />
                  <span>{feedbackMsg}</span>
                </div>
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-primary hover:underline"
                >
                  <ExternalLink size={13} />
                  <span>Compose in email client</span>
                </a>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={status === "sending"}
                className="gradient-bg text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60 inline-flex items-center gap-2"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>{isEmailJsConfigured ? "Send Message" : "Send via Email Client"}</span>
                  </>
                )}
              </button>

              <a
                href={buildMailtoHref()}
                className="px-4 py-2.5 rounded-lg border border-border bg-secondary/60 text-sm font-medium text-foreground hover:border-primary/50 transition-colors inline-flex items-center gap-2"
              >
                <Mail size={15} />
                <span>Mailto</span>
              </a>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
