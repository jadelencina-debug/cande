/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, Globe, Terminal, Calendar, Layers, Activity } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, isOpen, onClose }: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#080808]/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative bg-[#0B0B0B] border border-white/10 rounded-none shadow-2xl w-full max-w-2xl overflow-hidden z-10"
          >
            {/* Header / Dismiss */}
            <div className="absolute top-4 right-4 z-20">
              <button 
                onClick={onClose}
                className="p-1.5 bg-[#080808]/80 hover:bg-[#1A1A1A] backdrop-blur-md rounded-none text-white/50 hover:text-white shadow-sm cursor-pointer border border-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Banner Photo */}
            <div className="relative h-64 bg-[#111111] border-b border-white/5">
              <img 
                src={project.imageUrl} 
                alt={project.name} 
                className="w-full h-full object-cover filter grayscale contrast-110 opacity-80" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent"></div>
              {project.badge && (
                <div className="absolute bottom-4 left-6 z-10">
                  <span className="font-sans text-[9px] font-bold px-3 py-1 bg-[#D4AF37] text-black tracking-[0.25em] uppercase">
                    {project.badge}
                  </span>
                </div>
              )}
            </div>

            {/* Body Info */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <h3 className="font-serif text-3xl font-light text-white italic">
                  {project.name}
                </h3>
                <div className="flex flex-wrap gap-4 text-xs font-mono text-white/50">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#D4AF37]" />
                    <span>Última actualización: {project.updatedAt}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-[#D4AF37]" />
                    <span>Estado: {project.status}</span>
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-headline text-xs font-bold text-[#D4AF37] uppercase tracking-[0.25em] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#D4AF37]" />
                  Sobre el proyecto
                </h4>
                <p className="text-white/70 text-sm leading-relaxed font-light whitespace-pre-line">
                  {project.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="space-y-3">
                <h4 className="font-headline text-[9px] font-bold text-white/40 uppercase tracking-[0.2em]">
                  Tecnologías Implementadas
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map(tech => (
                    <span 
                      key={tech} 
                      className="text-[10px] font-mono font-semibold bg-white/5 text-[#D4AF37] border border-white/10 px-2.5 py-0.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <hr className="border-white/10" />

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-3.5 bg-[#D4AF37] hover:bg-[#E5C158] text-black rounded-none uppercase tracking-[0.25em] font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xl shadow-[#D4AF37]/5 cursor-pointer text-center"
                >
                  <Globe className="w-4 h-4" />
                  <span>Visitar Sitio Web</span>
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-3.5 bg-transparent border border-white/20 text-white hover:bg-white hover:text-black rounded-none uppercase tracking-[0.25em] font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer text-center"
                >
                  <Terminal className="w-4 h-4" />
                  <span>Ver Código en GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
