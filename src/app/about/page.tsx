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
    title: "Frontend Developer (React/Next.js)",
    organization: "IT Investments Center · Full-time",
    period: "Jul 2025 - Present",
    description:
      "Tashkent, Uzbekistan · On-site. Building frontend components for websites, web applications, LMS, Streaming, and Admin Dashboard systems from scratch, as well as improving existing systems. Completed 5+ projects and actively contributed to refining and handing them over to users.",
    logo: "",
  },
  {
    type: "work",
    title: "Fullstack Developer (React/Node.js)",
    organization: "Freelance · Self-Employed · Part-time",
    period: "May 2024 - Jun 2025",
    description:
      "Tashkent, Uzbekistan · Remote. Developed responsive, user-friendly frontend features with React, Next.js, TypeScript, and Tailwind CSS. Integrated REST APIs, optimized performance, communicated directly with clients, and delivered small to medium-scale projects independently.",
    logo: "",
  },
  {
    type: "education",
    title: "B.Sc. in Software Engineering",
    organization: "Tashkent University of Information Technologies (TUIT)",
    period: "Sep 2021 - Jun 2025",
    description:
      "Grade: GPA 4.4. Focused on web development and improving English proficiency. Active in programming hackathons and team projects.",
    logo: "",
  },
  {
    type: "education",
    title: "Front-End Web Development",
    organization: "Open Web Academy",
    period: "Sep 2022 - May 2023",
    description:
      "Certificate of Completion (75/100). Gained foundational knowledge of HTML, CSS, JavaScript, and React, while solving Codewars algorithmic problems.",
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
              Frontend Developer with 2+ years of experience building scalable
              and user-friendly web applications.
            </p>
            <div className="space-y-4 text-foreground/60 leading-relaxed max-w-2xl">
              <p>
                My core stack includes React.js, along with hands-on experience
                in Node.js, Express.js, and MongoDB. I&apos;ve worked on a
                variety of projects such as dashboards, LMS platforms, streaming
                systems, and task management tools, focusing on performance,
                clean UI, and real-world usability.
              </p>
              <p>
                Recently, I&apos;ve been actively working with AI models and
                integrating intelligent features into applications. I am always
                open to new opportunities, collaborations, and challenging
                projects.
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
