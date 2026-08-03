'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  FolderGit2,
  ExternalLink,
  ChevronRight,
  Shield,
  Cloud,
  Cog,
  Server,
  X,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Section } from '@/components/layout/Section';
import { PROJECTS_DATA } from '@/data/profile';
import { cn } from '@/lib/utils';

const CATEGORY_ICONS = {
  security: Shield,
  cloud: Cloud,
  devops: Cog,
  platform: Server,
};

const CATEGORY_COLORS = {
  security: 'from-red-500 to-rose-400',
  cloud: 'from-blue-500 to-cyan-400',
  devops: 'from-purple-500 to-violet-400',
  platform: 'from-emerald-500 to-teal-400',
};

interface ProjectModalProps {
  project: typeof PROJECTS_DATA[0];
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto glass rounded-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-white/10 bg-background/80 backdrop-blur-lg">
          <div>
            <h2 className="text-2xl font-bold">{project.title}</h2>
            <p className="text-sm text-muted-foreground">{project.shortDescription}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-red-400 uppercase tracking-wider">Problem</h3>
              <p className="text-sm text-muted-foreground">{project.problem}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-green-400 uppercase tracking-wider">Solution</h3>
              <p className="text-sm text-muted-foreground">{project.solution}</p>
            </div>
          </div>

          {/* Architecture */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Architecture</h3>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-sm text-muted-foreground">{project.architecture}</p>
            </div>
          </div>

          {/* Infrastructure & CI/CD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Infrastructure</h3>
              <p className="text-sm text-muted-foreground">{project.infrastructure}</p>
            </div>
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">CI/CD Pipeline</h3>
              <p className="text-sm text-muted-foreground">{project.cicd}</p>
            </div>
          </div>

          {/* Security */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-orange-400 uppercase tracking-wider">Security</h3>
            <p className="text-sm text-muted-foreground">{project.security}</p>
          </div>

          {/* Challenges & Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider">Challenges</h3>
              <p className="text-sm text-muted-foreground">{project.challenges}</p>
            </div>
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Results</h3>
              <p className="text-sm text-muted-foreground">{project.results}</p>
            </div>
          </div>

          {/* Metrics */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">Key Metrics</h3>
            <div className="grid grid-cols-3 gap-4">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                  <p className="text-2xl font-bold text-primary">{metric.value}</p>
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm rounded-full bg-white/5 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-4 pt-4 border-t border-white/10">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors"
            >
              <FaGithub className="w-4 h-4" />
              View Code
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS_DATA[0] | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = ['all', 'security', 'devops', 'cloud', 'platform'];
  const filteredProjects = activeCategory && activeCategory !== 'all'
    ? PROJECTS_DATA.filter((p) => p.tags.includes(activeCategory as typeof p.tags[number]))
    : PROJECTS_DATA;

  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="Real-world solutions I've designed and implemented"
    >
      {/* Category filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat === 'all' ? null : cat)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-all',
              (activeCategory === cat || (cat === 'all' && !activeCategory))
                ? 'bg-primary text-white'
                : 'bg-white/5 border border-white/10 hover:bg-white/10'
            )}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Project cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => {
          const CategoryIcon = CATEGORY_ICONS[project.category];
          const colorClass = CATEGORY_COLORS[project.category];

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group glass rounded-2xl hover:border-white/20 transition-all cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Header */}
              <div className={cn('h-32 bg-gradient-to-br', colorClass, 'opacity-20 relative')}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <CategoryIcon className="w-16 h-16 opacity-30" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {project.shortDescription}
                </p>

                {/* Metrics preview */}
                <div className="flex gap-4 mb-4">
                  {project.metrics.slice(0, 2).map((metric) => (
                    <div key={metric.label}>
                      <p className="text-lg font-bold text-primary">{metric.value}</p>
                      <p className="text-xs text-muted-foreground">{metric.label}</p>
                    </div>
                  ))}
                </div>

                {/* Tech stack preview */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs rounded bg-white/5 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-2 py-0.5 text-xs rounded bg-white/5 text-muted-foreground">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                {/* View more */}
                <div className="flex items-center text-sm text-primary group-hover:gap-2 transition-all">
                  <span>View details</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Project modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </Section>
  );
}