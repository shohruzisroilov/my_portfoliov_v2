"use client";

import { Download, Briefcase, GraduationCap } from "lucide-react";
import Image from "next/image";

const skills = [
  {
    name: "Frontend",
    items: ["JavaScript", "TypeScript", "React.js", "Next.js", "Framer Motion", "Lodash"],
  },
  {
    name: "State & API",
    items: ["Redux", "Zustand", "React Query", "REST API", "GraphQL"],
  },
  {
    name: "UI & Styling",
    items: ["Tailwind CSS", "Material UI", "Ant Design", "Shadcn UI", "dnd-kit"],
  },
  {
    name: "Backend & Data",
    items: ["Node.js", "Express.js", "MongoDB", "Postman", "Swagger"],
  },
  {
    name: "Tools & DevOps",
    items: ["Git", "GitHub", "GitLab", "Docker", "CI/CD", "Figma"],
  },
  {
    name: "AI & Prompting",
    items: [
      "Prompt Engineering",
      "System & User Prompts",
      "Few-shot & CoT",
      "Structured Outputs",
    ],
  },
  {
    name: "AI Dev Tools",
    items: ["Cursor", "v0.dev", "GitHub Copilot", "AI-Assisted Coding"],
  },
  {
    name: "Soft Skills",
    items: [
      "Team Collaboration",
      "Problem Solving",
      "Code Review",
      "Time Management",
      "Responsibility",
    ],
  },
];

const timeline = [
  {
    type: "work",
    title: "Senior Full Stack Developer",
    organization: "Tech Innovators",
    period: "2022 - Present",
    description:
      "Leading the development of high-traffic web applications using Next.js and Node.js.",
    logo: "/logos/tuit.png",
  },
  {
    type: "work",
    title: "Full Stack Developer",
    organization: "Digital Solutions",
    period: "2020 - 2022",
    description:
      "Built and maintained various client projects focusing on performance and scalability.",
    logo: "",
  },
  {
    type: "education",
    title: "B.S. in Computer Science",
    organization: "Tashkent University of IT",
    period: "2016 - 2020",
    description: "Specialized in software engineering and database management.",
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
              <div className="absolute inset-0 flex items-center justify-center text-foreground/10 font-bold text-2xl uppercase">
                Photo
              </div>
              {/* <Image src="/me.jpg" alt="Shohruz" fill className="object-cover" /> */}
            </div>
          </div>
          <div className="md:col-span-8">
            <h1 className="text-4xl font-bold mb-6">About Me</h1>
            <p className="text-xl font-medium text-foreground mb-6">
              I&apos;m a full-stack developer who loves building products that
              make a difference.
            </p>
            <div className="space-y-4 text-foreground/60 leading-relaxed max-w-2xl">
              <p>
                My journey in tech started over 6 years ago when I first
                discovered the power of the web. Since then, I&apos;ve worked
                with startups and established companies to bring their visions
                to life.
              </p>
              <p>
                I believe in writing clean, maintainable code and putting the
                user experience first. When I&apos;m not coding, you&apos;ll
                find me reading about new technologies, contributing to
                open-source, or exploring the outdoors.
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skillGroup) => (
              <div
                key={skillGroup.name}
                className="p-6 border border-border rounded-2xl bg-surface-soft/50"
              >
                <h3 className="font-bold mb-4 uppercase tracking-widest text-xs text-foreground/40">
                  {skillGroup.name}
                </h3>
                <ul className="space-y-3">
                  {skillGroup.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 text-sm font-medium"
                    >
                      <div className="w-1 h-1 rounded-full bg-accent" />
                      {skill}
                    </li>
                  ))}
                </ul>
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
                  <div className="mb-4 h-10 w-10 relative">
                    {/* Logotipni shu yerga qo'shishingiz mumkin */}
                    <Image src={item.logo} alt={item.organization} fill className="object-contain" />
                  </div>
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-foreground">
                      {item.title}
                    </div>
                    <time className="font-geist text-xs font-medium text-accent">
                      {item.period}
                    </time>
                  </div>
                  <div className="text-sm font-medium text-foreground/80 mb-2">
                    {item.organization}
                  </div>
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
