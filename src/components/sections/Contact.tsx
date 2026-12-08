"use client";

import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { FormEvent, useState } from "react";

// Prefer an environment variable over hardcoding the key.
// Add this to your .env.local file:
// NEXT_PUBLIC_WEB3FORMS_KEY=acb7111c-1540-47a9-a0f6-e28893070555
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY ??
  "acb7111c-1540-47a9-a0f6-e28893070555";

export default function Contact() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);

    // Optional but recommended by Web3Forms: honeypot spam field.
    // Add <input type="checkbox" name="botcheck" class="hidden" /> to the form
    // if you want to use this (see form JSX below).

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      // Log full diagnostics so real failures are easy to spot in DevTools.
      let data: { success?: boolean; message?: string } = {};
      try {
        data = await response.json();
      } catch {
        // Response wasn't valid JSON — likely blocked by an extension,
        // a network/CORS issue, or Web3Forms returned an HTML error page.
        throw new Error(
          `Non-JSON response (HTTP ${response.status} ${response.statusText}). ` +
            `This usually means the request was blocked before reaching Web3Forms ` +
            `(check for ad blockers) or the access key/domain isn't set up correctly.`,
        );
      }

      console.log("Web3Forms status:", response.status, response.statusText);
      console.log("Web3Forms Response:", data);

      if (response.ok && data.success) {
        setStatus("success");
        form.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        throw new Error(
          data.message ??
            `Failed to send (HTTP ${response.status} ${response.statusText})`,
        );
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown error occurred";
      console.error("Submission error:", message, error);
      setErrorMessage(message);
      setStatus("error");
      setTimeout(() => {
        setStatus("idle");
        setErrorMessage(null);
      }, 5000);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Contact"
          title="Let's work together."
          description="Have a project in mind? Let's talk about how I can help."
        />

        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Info */}
            <motion.div
              className="lg:col-span-2 space-y-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">
                  Get in touch
                </h3>
                <p className="text-sm text-foreground/50 leading-relaxed">
                  I&apos;m always open to discussing new projects, creative
                  ideas, or opportunities to push the boundaries of what&apos;s
                  possible with mobile technology.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="mailto:mohamedibrahimsoftware02@gmail.com"
                  className="flex items-center gap-3 text-sm text-foreground/60 hover:text-primary-400 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-xl bg-overlay/[0.05] flex items-center justify-center group-hover:bg-primary-500/10 transition-colors">
                    <Mail size={18} />
                  </span>
                  mohamedibrahimsoftware02@gmail.com
                </a>
                <a
                  href="tel:+201204306044"
                  className="flex items-center gap-3 text-sm text-foreground/60 hover:text-primary-400 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-xl bg-overlay/[0.05] flex items-center justify-center group-hover:bg-primary-500/10 transition-colors">
                    <Phone size={18} />
                  </span>
                  +20 12 04306044
                </a>
                <a
                  href="https://www.linkedin.com/in/elsankary02/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-foreground/60 hover:text-primary-400 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-xl bg-overlay/[0.05] flex items-center justify-center group-hover:bg-primary-500/10 transition-colors">
                    <Linkedin size={18} />
                  </span>
                  LinkedIn Profile
                </a>
                <a
                  href="https://github.com/elsankary02"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-foreground/60 hover:text-primary-400 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-xl bg-overlay/[0.05] flex items-center justify-center group-hover:bg-primary-500/10 transition-colors">
                    <Github size={18} />
                  </span>
                  GitHub Profile
                </a>
              </div>

              <Button
                variant="secondary"
                href="/resume/Mohamed_Ibrahim.pdf"
                download
                icon={<Download size={16} />}
              >
                Download Resume
              </Button>
            </motion.div>

            {/* Form */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-2xl bg-overlay/[0.03] border border-overlay/[0.06] space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground/60 mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-overlay/[0.05] border border-overlay/[0.1] text-foreground placeholder-foreground/20 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground/60 mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-overlay/[0.05] border border-overlay/[0.1] text-foreground placeholder-foreground/20 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-foreground/60 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    placeholder="What's this about?"
                    className="w-full px-4 py-3 rounded-xl bg-overlay/[0.05] border border-overlay/[0.1] text-foreground placeholder-foreground/20 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground/60 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 rounded-xl bg-overlay/[0.05] border border-overlay/[0.1] text-foreground placeholder-foreground/20 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/30 transition-all resize-none"
                  />
                </div>

                {/* Honeypot field for spam protection (optional, recommended by Web3Forms) */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <Button
                  type="submit"
                  variant="primary"
                  className={cn(
                    "w-full",
                    status === "loading" && "opacity-70 pointer-events-none",
                  )}
                  icon={
                    status === "loading" ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : status === "success" ? (
                      <Check size={18} />
                    ) : status === "error" ? (
                      <AlertCircle size={18} />
                    ) : (
                      <Send size={18} />
                    )
                  }
                >
                  {status === "loading"
                    ? "Sending..."
                    : status === "success"
                      ? "Message Sent!"
                      : status === "error"
                        ? "Failed to Send"
                        : "Send Message"}
                </Button>

                {status === "error" && errorMessage && (
                  <p className="text-xs text-red-400/80 text-center pt-1">
                    {errorMessage}
                  </p>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
