/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, Sparkles, Database, CheckCircle } from 'lucide-react';
import { Project, ViewType } from '../types';

interface SkillsViewProps {
  projects: Project[];
  setView: (view: ViewType) => void;
  onOpenProjectDetail: (project: Project) => void;
}

export default function SkillsView({ projects, setView, onOpenProjectDetail }: SkillsViewProps) {
  
  // Filter for public projects
  const publicProjects = projects.filter(p => p.isPublic);

  const skills = [
    { name: 'Desarrollo Web', percentage: 90, color: 'bg-[#D4AF37]' },
    { name: 'Diseño UI/UX', percentage: 75, color: 'bg-[#D4AF37]' },
    { name: 'Desarrollo con IA', percentage: 60, color: 'bg-[#D4AF37]' },
  ];

  const techStack = [
    { name: 'HTML5' },
    { name: 'CSS3' },
    { name: 'JavaScript' },
    { name: 'React' },
    { name: 'TailwindCSS' },
    { name: 'Supabase' },
    { name: 'TypeScript' },
    { name: 'Next.js' },
    { name: 'Node.js' },
    { name: 'Firebase' },
    { name: 'PostgreSQL' }
  ];

  const getBadgeColor = (badge?: string) => {
    switch (badge?.toLowerCase()) {
      case 'sostenible':
        return 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20';
      case 'ai powered':
        return 'bg-amber-950/40 text-[#D4AF37] border border-[#D4AF37]/20';
      case 'social':
        return 'bg-slate-950/40 text-white/80 border border-white/10';
      default:
        return 'bg-stone-950/40 text-stone-300 border border-stone-800';
    }
  };

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6 bg-[#080808]">
      {/* Header / Context */}
      <section className="mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-headline text-5xl md:text-6xl font-light text-white mb-4"
        >
          Habilidades y Proyectos
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-base text-white/60 max-w-3xl leading-relaxed font-light"
        >
          Visualización de mi ecosistema técnico exclusivo y soluciones digitales de alto rendimiento creadas con rigor y precisión funcional.
        </motion.p>
      </section>

      {/* Skills Section */}
      <section className="mb-24" id="skills">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Progress Bars */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-card p-8 rounded-none border border-white/5"
          >
            <h2 className="font-serif text-xl italic mb-8 text-[#D4AF37] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              Core Competencies
            </h2>
            <div className="space-y-8">
              {skills.map(skill => (
                <div key={skill.name} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-white/90 font-light">{skill.name}</span>
                    <span className="font-mono text-xs font-bold text-[#D4AF37]">{skill.percentage}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-none overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className={`h-full ${skill.color} rounded-none`}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tech List */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-[#0B0B0B] p-8 rounded-none border border-white/10 flex flex-col justify-between"
          >
            <div>
              <h2 className="font-serif text-xl italic mb-8 text-white flex items-center gap-2">
                <Database className="w-4 h-4 text-[#D4AF37]" />
                Stack Tecnológico
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {techStack.map(tech => (
                  <span 
                    key={tech.name} 
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-none font-mono text-xs font-semibold flex items-center gap-2 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all cursor-default text-white/80"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10 flex items-start gap-3">
              <CheckCircle className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
              <p className="text-xs text-white/50 italic leading-relaxed font-light">
                Enfoque en arquitecturas limpias y escalables siguiendo los principios SOLID, Clean Code y accesibilidad WCAG.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="space-y-8">
        <div className="flex items-end justify-between border-b border-white/10 pb-4">
          <h2 className="font-headline text-3xl font-light text-white">Proyectos Destacados</h2>
          <button 
            onClick={() => setView('contact')}
            className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] hover:text-[#E5C158] flex items-center gap-1 cursor-pointer bg-transparent border-none"
          >
            <span>Ver Todo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publicProjects.map(project => (
            <motion.div 
              key={project.id}
              whileHover={{ y: -6 }}
              className="group glass-card rounded-none overflow-hidden border border-white/5 hover:border-white/15 hover:shadow-2xl transition-all duration-300 flex flex-col h-full bg-[#0B0B0B]"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden bg-stone-900 border-b border-white/10">
                <div className="absolute inset-0 bg-[#080808]/40 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale contrast-110 opacity-90" 
                  src={project.imageUrl} 
                  alt={project.name} 
                />
                {project.badge && (
                  <div className="absolute top-4 right-4 z-20">
                    <span className={`font-sans text-[9px] font-bold px-3 py-1 uppercase tracking-widest ${getBadgeColor(project.badge)}`}>
                      {project.badge}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-light text-white italic group-hover:text-[#D4AF37] transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed line-clamp-3 font-light">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map(tech => (
                      <span key={tech} className="text-[10px] font-mono text-[#D4AF37] bg-white/5 border border-white/10 px-2.5 py-0.5 font-semibold">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <hr className="border-white/10" />

                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => onOpenProjectDetail(project)}
                      className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wider text-[#D4AF37] hover:text-[#E5C158] group-hover:gap-2 transition-all cursor-pointer bg-transparent border-none"
                    >
                      <span>VER DETALLES</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    
                    <a 
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-white/10 rounded-none text-white/50 hover:text-[#D4AF37] transition-all cursor-pointer border border-transparent hover:border-white/10"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
