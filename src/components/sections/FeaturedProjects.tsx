"use client";

import Badge from "@/components/ui/Badge";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { Project } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import {
  Apple,
  ChevronDown,
  ChevronUp,
  Github,
  Play,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const storeLink =
  "inline-flex items-center gap-1.5 rounded-lg border border-overlay/10 bg-overlay/10 px-3 py-1.5 text-xs font-semibold text-foreground/80 transition-colors hover:border-overlay/20 hover:bg-overlay/20 hover:text-foreground";

const groups: { key: Project["category"]; title: string; note: string }[] = [
  {
    key: "professional",
    title: "Professional Contributions",
    note: "Published apps I contributed to as part of a team.",
  },
  {
    key: "personal",
    title: "Personal Projects",
    note: "Apps I designed and built myself.",
  },
]; title: string; note: string }[] = [
  {
    key: "personal",
    title: "Personal Projects",
    note: "Apps I designed and built myself.",
  },
  {
    key: "professional",
    title: "Professional Contributions",
    note: "Published apps I contributed to as part of a team.",
  },
];

function ProjectMedia({ project }: { project: Project }) {
  if (project.cardLight && project.cardDark) {
    return (
      <div className="relative w-full overflow-hidden rounded-xl border border-overlay/[0.08]">
        {/* Plain <img> so the animations inside the SVGs keep running */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cardLight}
          alt={project.title}
          className="block w-full h-auto dark:hidden"
          loading="lazy"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cardDark}
          alt={project.title}
          className="hidden w-full h-auto dark:block"
          loading="lazy"
        />
      </div>
    );
  }

  const source = project.showcaseImage ?? project.image;
  if (!source) return null;
  const hasShowcase = Boolean(project.showcaseImage);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-overlay/[0.08] bg-background/70 ${
        hasShowcase ? "aspect-[16/10]" : "aspect-video"
      }`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} blur-2xl scale-110 opacity-50`}
      />
      <div className={`relative w-full h-full ${hasShowcase ? "" : "p-4"}`}>
        <div className="relative w-full h-full">
          <Image
            src={source}
            alt={project.title}
            fill
            className={hasShowcase ? "object-cover" : "object-contain"}
            sizes="(max-width: 1024px) 100vw, 60vw"
            style={
              hasShowcase
                ? { transform: `scale(${project.showcaseScale ?? 1})` }
                : undefined
            }
          />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  expanded,
  onToggle,
}: {
  project: Project;
  index: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      layout
    >
      <div className="rounded-2xl bg-overlay/[0.03] border border-overlay/[0.06] overflow-hidden transition-all duration-500 hover:bg-overlay/[0.05]">
        <div className="p-6 sm:p-8">
          <div className="grid lg:grid-cols-5 gap-6 lg:gap-10">
            <div className="lg:col-span-3">
              <ProjectMedia project={project} />
            </div>

            <div className="lg:col-span-2 flex flex-col justify-center">
              <div className="flex flex-wrap gap-2 mb-3">
                {project.appStore && (
                  <a
                    href={project.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={storeLink}
                  >
                    <Apple size={14} />
                    App Store
                  </a>
                )}
                {project.googlePlay && (
                  <a
                    href={project.googlePlay}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={storeLink}
                  >
                    <Play size={14} />
                    Google Play
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={storeLink}
                  >
                    <Github size={14} />
                    GitHub
                  </a>
                )}
              </div>

              <h4 className="text-2xl sm:text-3xl font-bold text-foreground">
                {project.title}
              </h4>
              <p className="text-sm text-foreground/60 mt-1 mb-3">
                {project.subtitle}
              </p>
              <p className="text-sm text-foreground/50 leading-relaxed line-clamp-3">
                {project.overview}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.technologies.slice(0, 6).map((tech) => (
                  <Badge key={tech} variant="primary" size="sm">
                    {tech}
                  </Badge>
                ))}
                {project.technologies.length > 6 && (
                  <Badge variant="outline" size="sm">
                    +{project.technologies.length - 6}
                  </Badge>
                )}
              </div>


              <button
                onClick={onToggle}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors mt-4"
              >
                {expanded ? (
                  <>
                    Less details <ChevronUp size={16} />
                  </>
                ) : (
                  <>
                    View details <ChevronDown size={16} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="px-6 sm:px-8 pb-8 border-t border-overlay/[0.06] pt-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <h5 className="text-xs font-semibold tracking-widest uppercase text-foreground/40 mb-2">
                      My Role
                    </h5>
                    <p className="text-sm text-foreground/70 leading-relaxed whitespace-pre-line">
                      {project.role}
                    </p>
                  </div>

                  <div>
                    <h5 className="text-xs font-semibold tracking-widest uppercase text-foreground/40 mb-2">
                      Key Features
                    </h5>
                    <ul className="space-y-1">
                      {project.keyFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="text-sm text-foreground/60 flex gap-2"
                        >
                          <span className="text-primary-400 shrink-0">
                            &rsaquo;
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="sm:col-span-2">
                    <h5 className="text-xs font-semibold tracking-widest uppercase text-foreground/40 mb-2">
                      Technologies Used
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="primary" size="sm">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function FeaturedProjects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Projects"
          title="Apps I've built and shipped."
          description="Personal projects I built myself, and published apps I contributed to."
        />

        <div className="space-y-16">
          {groups.map((group) => {
            const items = projects.filter((p) => p.category === group.key);
            if (items.length === 0) return null;
            return (
              <div key={group.key}>
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    {group.title}
                  </h3>
                  <p className="text-sm text-foreground/50 mt-1">
                    {group.note}
                  </p>
                </div>
                <div className="space-y-8">
                  {items.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                      expanded={expandedId === project.id}
                      onToggle={() =>
                        setExpandedId(
                          expandedId === project.id ? null : project.id,
                        )
                      }
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
