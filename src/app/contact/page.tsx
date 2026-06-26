"use client";

import { motion } from "framer-motion";
import { Github, Youtube, Linkedin, Mail, Send } from "lucide-react";
import { useState } from "react";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/shohruzisroilov",
    color: "hover:text-foreground",
  },
  {
    name: "YouTube",
    icon: Youtube,
    href: "https://www.youtube.com/@shokhruzisroilov",
    color: "hover:text-red-500",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/shohruzisroilov/",
    color: "hover:text-blue-600",
  },
  {
    name: "Telegram",
    icon: Send,
    href: "https://t.me/ShohruzIsroilov",
    color: "hover:text-sky-500",
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:devshohruz@gmail.com",
    color: "hover:text-accent",
  },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      telegram: (form.elements.namedItem("telegram") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-24">
      <div className="container-blog">
        <div className="mb-16">
          <h1 className="text-4xl font-bold mb-6">Get in Touch</h1>
          <p className="text-lg text-foreground/60 leading-relaxed max-w-xl">
            Have a project in mind or just want to say hi? Feel free to reach
            out using the form below or via social media.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Contact Form */}
          <div className="md:col-span-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-12 rounded-3xl border border-border bg-surface-soft text-center"
              >
                <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
                <p className="text-foreground/60 mb-8">
                  Thanks for reaching out. I&apos;ll get back to you as soon as
                  possible.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-sm font-bold uppercase tracking-widest text-accent hover:opacity-70"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-semibold text-foreground/60 ml-1"
                    >
                      Name
                    </label>
                    <input
                      required
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Your name"
                      className="w-full px-5 py-3 rounded-xl border border-border bg-surface-soft focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-semibold text-foreground/60 ml-1"
                    >
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      id="email"
                      name="email"
                      placeholder="your@email.com"
                      className="w-full px-5 py-3 rounded-xl border border-border bg-surface-soft focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="phone"
                      className="text-sm font-semibold text-foreground/60 ml-1"
                    >
                      Phone <span className="font-normal opacity-60">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+998 90 123 45 67"
                      className="w-full px-5 py-3 rounded-xl border border-border bg-surface-soft focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="telegram"
                      className="text-sm font-semibold text-foreground/60 ml-1"
                    >
                      Telegram <span className="font-normal opacity-60">(optional)</span>
                    </label>
                    <input
                      type="text"
                      id="telegram"
                      name="telegram"
                      placeholder="@username"
                      className="w-full px-5 py-3 rounded-xl border border-border bg-surface-soft focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-semibold text-foreground/60 ml-1"
                  >
                    Message
                  </label>
                  <textarea
                    required
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="How can I help you?"
                    className="w-full px-5 py-3 rounded-xl border border-border bg-surface-soft focus:outline-none focus:border-accent transition-colors resize-none"
                  ></textarea>
                </div>
                {error && (
                  <p className="text-sm text-red-500 font-medium">{error}</p>
                )}
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background rounded-full font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  {!isSubmitting && <Send size={18} />}
                </button>
              </form>
            )}
          </div>

          {/* Social Links */}
          <div className="md:col-span-4 space-y-8">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/40 mb-4 ml-1">
                Social Profiles
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 py-3 px-4 rounded-xl border border-border bg-surface-soft/50 hover:bg-surface-soft hover:border-foreground/20 transition-all group"
                  >
                    <div className={social.color}>
                      <social.icon
                        size={20}
                        className="text-foreground/40 group-hover:text-inherit transition-colors"
                      />
                    </div>
                    <span className="text-sm font-bold text-foreground/60 group-hover:text-foreground transition-colors">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
