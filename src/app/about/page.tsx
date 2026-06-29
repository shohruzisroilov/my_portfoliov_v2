"use client";

import { Download, Briefcase, GraduationCap } from "lucide-react";
import Image from "next/image";

const skills = [
  {
    name: "Frontend",
    items: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Redux",
      "Tailwind CSS",
    ],
  },
  {
    name: "Backend & Data",
    items: ["Node.js", "Express.js", "MongoDB", "REST API"],
  },
  {
    name: "Tools",
    items: ["Git", "GitHub", "Docker", "Figma"],
  },
  {
    name: "AI Tools",
    items: ["Prompt Engineering", "AI Automation", "Cursor", "Claude", "ChatGPT"],
  },
];

const timeline = [
  {
    type: "work",
    title: "Frontend Developer (React/Next.js)",
    organization: "IT Investments Center · Full-time",
    location: "Tashkent, Uzbekistan · On-site",
    period: "Jul 2025 - Jul 2026",
    description:
      "Building frontend for websites, web apps, LMS, streaming, and admin dashboard systems from scratch, and improving existing ones. Completed 5+ projects and delivered them to users.",
    logo: "",
  },
  {
    type: "work",
    title: "Fullstack Developer (React/Node.js)",
    organization: "Freelance · Self-Employed · Part-time",
    location: "Tashkent, Uzbekistan · Remote",
    period: "May 2024 - Jun 2025",
    description:
      "Built responsive, user-friendly interfaces with React, Next.js, TypeScript, and Tailwind CSS. Integrated REST APIs, improved performance, and delivered projects directly with clients.",
    logo: "",
  },
  {
    type: "education",
    title: "B.Sc. in Software Engineering",
    organization: "Tashkent University of Information Technologies (TUIT)",
    location: "GPA 4.4",
    period: "Sep 2021 - Jun 2025",
    description:
      "Focused on web development and English. Active in hackathons and team projects.",
    logo: "",
  },
  {
    type: "education",
    title: "Front-End Web Development",
    organization: "Open Web Academy",
    location: "Certificate · 75/100",
    period: "Sep 2022 - May 2023",
    description:
      "Learned the basics of HTML, CSS, JavaScript, and React, and solved Codewars algorithm problems.",
    logo: "",
  },
];

export default function AboutPage() {
  return (
    <div className="py-24">
      <div className="container-portfolio">
        {/* Intro */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24 items-center">
          <div className="md:col-span-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-border bg-surface-soft">
              <Image
                src="/images/shohruz.jpg"
                alt="Shohruz Isroilov"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-8">
            <h1 className="text-4xl font-bold mb-6">About Me</h1>
            <p className="text-xl font-medium text-foreground mb-6">
              I&apos;m Shohruz, a Frontend Developer who enjoys building useful
              software and sharing everything I learn.
            </p>
            <div className="space-y-4 text-foreground/60 leading-relaxed max-w-2xl">
              <p>
                This website is my digital notebook, where I write about
                programming, AI, books, startups, productivity, and the lessons I
                discover through experience.
              </p>
              <p>
                My goal isn&apos;t just to write code — it&apos;s to build
                products that help people and to keep improving every day.
              </p>
            </div>

            <div className="mt-8">
              <a 
                href="/cv.pdf" 
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-full font-medium hover:opacity-90 transition-opacity"
              >
                <Download size={18} /> Download CV
              </a>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold mb-12">Skills & Expertise</h2>
          <div className="divide-y divide-border border-y border-border">
            {skills.map((skillGroup) => (
              <div
                key={skillGroup.name}
                className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-8 py-6"
              >
                <h3 className="font-bold uppercase tracking-widest text-xs text-foreground/40 pt-1.5">
                  {skillGroup.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-full border border-border bg-surface-soft/50 text-sm font-medium text-foreground/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h2 className="text-2xl font-bold mb-12">Experience & Education</h2>
          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {timeline.map((item, index) => (
              <div
                key={index}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                {/* Dot */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background text-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  {item.type === "work" ? (
                    <Briefcase size={16} />
                  ) : (
                    <GraduationCap size={16} />
                  )}
                </div>
                {/* Content */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-border bg-surface-soft/50 group-hover:bg-surface-soft transition-colors shadow-sm">
                  {/* Logo Placeholder */}
                  {item.logo && (
                    <div className="mb-4 h-10 w-10 relative">
                      <Image src={item.logo} alt={item.organization} fill className="object-contain" />
                    </div>
                  )}
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-foreground">
                      {item.title}
                    </div>
                    <time className="font-geist text-xs font-medium text-accent">
                      {item.period}
                    </time>
                  </div>
                  <div className="text-sm font-medium text-foreground/80 mb-1">
                    {item.organization}
                  </div>
                  {item.location && (
                    <div className="text-xs text-foreground/40 mb-3">
                      {item.location}
                    </div>
                  )}
                  <div className="text-sm text-foreground/60 leading-relaxed">
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
