
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowRight,
  BriefcaseBusiness,
  ExternalLink,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "Professional Profile",
  description:
    "Professional profile, experience, skills, education, and contact information for a Product Designer specializing in analytics and enterprise SaaS.",
};

const experiences = [
  {
    company: "Sigmoid Analytics",
    role: "Associate UI Designer",
    location: "Bangalore, India",
    period: "Apr 2025 – Present",
    highlights: [
      "Delivered design solutions for Fortune 500 enterprises across CPG, Retail, Healthcare & Life Sciences, and Manufacturing.",
      "Designed 40+ analytical views and data-intensive dashboards across 18 client engagements.",
      "Led end-to-end product design, combining Figma-driven design workflows with AI-assisted exploration, rapid prototyping, and design iteration.",
      "Redesigned analytical interfaces and workflows across Supply Chain, R&D, and RGM domains.",
      "Received monthly recognition and four formal appreciations from Product Delivery Owners and Project Managers.",
    ],
  },
  {
    company: "BeamX TechLabs Pvt Ltd",
    role: "UI/UX Designer",
    location: "Hyderabad, India",
    period: "Dec 2023 – Feb 2025",
    highlights: [
      "Delivered end-to-end digital product designs across seven projects spanning Private Security, E-commerce, Fitness & Wellness, Healthcare, and AI.",
      "Created responsive web and mobile applications, fitness tracking apps, logistics workflows, and CRM platforms.",
      "Designed conversational interfaces for AI-powered healthcare and enterprise platforms.",
      "Shaped complex role-based admin dashboards, navigation, access management, and configurable user experiences.",
      "Collaborated with product managers and developers on information architecture, user flows, and implementation-ready prototypes.",
    ],
  },
  {
    company: "ENut Technologies Pvt Ltd",
    role: "UI/UX Designer Intern",
    location: "Hyderabad, India",
    period: "Apr 2023 – Oct 2023",
    highlights: [
      "Translated product requirements into user flows, wireframes, and responsive high-fidelity screens.",
      "Iterated on designs with senior mentors, developing practical skills in usability, design standards, and developer handoff.",
    ],
  },
  {
    company: "LBIT Labs Pvt Ltd",
    role: "ReactJS Developer Trainee",
    location: "Hyderabad, India",
    period: "Nov 2022 – Mar 2023",
    highlights: [
      "Developed frontend workflows for a CRM application tailored to an automotive dealership network.",
      "Collaborated with Java backend developers to integrate APIs and deliver functional workflows.",
    ],
  },
];

const skillGroups = [
  {
    title: "Product Strategy & UX",
    skills: [
      "Product Thinking",
      "Product Discovery",
      "Problem Framing",
      "Business Understanding",
      "Requirements Analysis",
      "Competitive Analysis",
      "Jobs to be Done (JTBD)",
      "Stakeholder Collaboration",
      "Cross-Functional Collaboration",
      "Agile/Scrum",
      "User Research",
      "User Journey Mapping",
      "User Personas",
      "Empathy Mapping",
      "Information Architecture",
      "User Flows",
      "Usability Testing",
    ],
  },
  {
    title: "Product Design & UI",
    skills: [
      "Visual Design",
      "High-Fidelity UI Design",
      "Wireframing",
      "Prototyping",
      "Interaction Design",
      "Typography & Color Theory",
      "Layout & Grid Systems",
      "Design Systems",
      "Component Libraries",
      "Design Tokens",
      "Figma Auto Layout",
      "Component Variants",
      "Mobile App Design",
      "Responsive Design",
      "Accessibility",
      "Developer Handoff",
    ],
  },
  {
    title: "Analytics & Enterprise Product Design",
    skills: [
      "Analytics UX",
      "Data Visualization",
      "Data Storytelling",
      "KPI & Metrics Design",
      "Dashboard Architecture",
      "Analytical Workflows",
      "Data Hierarchy",
      "Data Interpretation",
      "Drill-down & Drill-through",
      "Business Intelligence",
      "Enterprise SaaS",
      "B2B Product Design",
      "Complex Workflow Design",
      "Role-Based Experiences",
    ],
  },
  {
    title: "AI Product Design",
    skills: [
      "AI Product Design",
      "AI UX Patterns",
      "Conversational UX",
      "AI-Assisted Research & Ideation",
      "AI Prototyping",
      "AI Workflow Design",
    ],
  },
];

const toolGroups = [
  {
    title: "Design & Research Tools",
    tools: [
      "Figma",
      "FigJam",
      "Miro",
      "ProtoPie",
      "Figma Dev Mode",
      "Zeplin",
      "Maze",
      "Dovetail",
      "UserTesting",
      "Hotjar",
    ],
  },
  {
    title: "Data & Analytics Tools",
    tools: [
      "Power BI",
      "Tableau",
      "Looker Studio",
      "Excel",
    ],
  },
  {
    title: "AI, Development & Collaboration Tools",
    tools: [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Perplexity",
      "Figma AI",
      "Make",
      "Lovable",
      "v0",
      "Cursor",
      "Google Stitch",
      "Bolt",
      "UX Pilot",
      "VS Code",
      "GitHub",
      "Jira",
    ],
  },
];

const technicalSkills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Next.js",
  "Bootstrap 5",
  "SQL (Basic)",
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Wesley PG College, Osmania University",
    location: "Hyderabad, India",
    year: "2022",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Apollo Arts & Science College, University of Madras",
    location: "Chennai, India",
    year: "2019",
  },
];

const certifications = [
  "Google UX Design Professional Certificate",
  "Data Storytelling & Data Visualization Mastery",
  "Microsoft Power BI: The Art of Designing Incredible Tools",
  "Power BI: Build UI/UX Designed Modern Desktop Report",
];

export default function ProfilePage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-10 lg:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="relative max-w-5xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs font-medium">
            <Sparkles className="size-3.5 text-primary" />
            Professional Profile
          </span>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Designing digital products that make complexity clear.
          </h1>

          <p className="mt-6 max-w-5xl text-base leading-8 text-muted-foreground sm:text-lg">
    I’m a Product Designer with 3+ years of experience designing enterprise
  SaaS and data-intensive products. I specialize in analytics experiences,
  dashboard UX, and complex business workflows, translating business
  requirements and complex datasets into intuitive, scalable product
  experiences. Combining product thinking, user research, data visualization,
  frontend development knowledge, and AI-driven design approaches, I bridge
  user needs, business objectives, and engineering execution.
          </p>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4" />
              Hyderabad, India
            </span>
            <span>3+ Years Experience</span>
            <span>Product Designer</span>
            <span>Analytics & Data Visualization</span>
            <span>AI Product Design</span>
            <span>Enterprise Product Design</span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore experience
              <ArrowRight className="size-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-accent"
            >
              Contact me
              <Mail className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Career journey"
          title="Professional experience"
          description="My professional journey spans product design, enterprise applications, analytics experiences, AI-powered interfaces, and frontend development."
        />

        <div className="mt-10 space-y-6">
          {experiences.map((experience, index) => (
            <article
              key={experience.company}
              className="grid gap-5 rounded-2xl border border-border bg-card p-5 sm:p-7 md:grid-cols-[200px_minmax(0,1fr)]"
            >
              <div>
                <p className="text-sm font-medium text-primary">
                  {experience.period}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {experience.location}
                </p>
              </div>

              <div>
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <BriefcaseBusiness className="size-5" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">
                      {experience.role}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {experience.company}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  {experience.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-6 text-muted-foreground"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 py-12 sm:py-16">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills & tools"
          description="A blend of product thinking, analytical design, enterprise UX, prototyping, and technical understanding."
        />

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <div className="flex items-center gap-3">
                <Layers3 className="size-5 text-primary" />
                <h3 className="font-semibold">{group.title}</h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-muted px-3 py-2 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
          
        </div>

         <div className="mt-5 grid gap-5 lg:grid-cols-2">
  {[
    ...toolGroups,
    {
      title: "Technical Skills",
      tools: technicalSkills,
    },
  ].map((group) => (
    <article
      key={group.title}
      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="flex items-center gap-3">
        <Layers3 className="size-5 text-primary" />
        <h3 className="font-semibold">{group.title}</h3>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {group.tools.map((tool) => (
          <span
            key={tool}
            className="rounded-lg bg-muted px-3 py-2 text-sm"
          >
            {tool}
          </span>
        ))}
      </div>
    </article>
  ))}
</div>
        

      </section>

      <section id="education" className="scroll-mt-24 py-12 sm:py-16">
        <SectionHeading
          eyebrow="Academic background"
          title="Education & certifications"
          description="Academic foundations in computer applications, complemented by product design and analytics learning."
        />

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {education.map((item) => (
            <article
              key={item.degree}
              className="rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <GraduationCap className="size-6 text-primary" />

              <p className="mt-4 text-xs font-medium text-primary">
                {item.year}
              </p>

              <h3 className="mt-2 text-lg font-semibold">
                {item.degree}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {item.institution}
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                {item.location}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h3 className="font-semibold">Certifications</h3>

          <ul className="mt-4 space-y-3">
            {certifications.map((certification) => (
              <li
                key={certification}
                className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
              >
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                {certification}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="resume" className="scroll-mt-24 py-12 sm:py-16">
        <div className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-sm font-medium text-primary">
              Resume
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Want the complete professional overview?
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              View or download my resume for a concise overview of my
              experience, projects, skills, and qualifications.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href="/Manish Kumar PDA Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-medium hover:bg-accent"
            >
              View resume
              <ExternalLink className="size-4" />
            </a>

            <a
              href="/Manish Kumar PDA Resume.pdf"
              download="Manish Kumar PDA Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Download PDF
              <ArrowDownToLine className="size-4" />
            </a>
          </div>
        </div>

        <p className="mt-3 text-sm text-muted-foreground">
          Resume PDF will become available after it is added to the
          public folder.
        </p>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 rounded-3xl border border-border bg-muted/50 p-6 sm:p-10 lg:p-12"
      >
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's connect"
          description="Open to conversations about product design, analytics experiences, enterprise SaaS, and meaningful digital products."
        />

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="mailto:mvmanishmk@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            <Mail className="size-4" />
            Email me
          </a>

          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-medium hover:bg-accent"
          >
            Explore case studies
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          mvmanishmk@gmail.com
        </p>
      </section>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-medium text-primary">{eyebrow}</p>

      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>

      <p className="mt-4 text-base leading-7 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
