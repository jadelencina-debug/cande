/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Compass, Code, Database, Palette } from 'lucide-react';
import { BIOGRAPHY_TEXT, PROFILE_IMAGE, WORKSPACE_IMAGE } from '../data';
import { Experience, ViewType } from '../types';

interface HomeViewProps {
  experiences: Experience[];
  setView: (view: ViewType) => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function HomeView({ experiences, setView, onScrollToSection }: HomeViewProps) {
  
  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="pt-20 bg-[#080808]">
      {/* Hero Section */}
      <section className="relative min-h-[680px] flex items-center px-6 max-w-7xl mx-auto overflow-hidden py-12">
        {/* Background Decorative Element */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute top-1/2 left-10 w-72 h-72 bg-[#D4AF37]/2 rounded-full blur-[140px] -z-10"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Hero Content */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-6"
          >
            {/* Status Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-none font-sans text-xs font-bold uppercase tracking-[0.2em] border border-[#D4AF37]/20"
            >
              <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-ping"></span>
              <span className="w-2 h-2 bg-[#D4AF37] rounded-full absolute"></span>
              Disponible para proyectos selectos
            </motion.div>

            {/* Headline */}
            <motion.h1 
              variants={itemVariants}
              className="font-headline text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-white font-light"
            >
              Hola, soy <span className="text-[#D4AF37] italic font-normal">
                Candela Castro
              </span>, Desarrolladora Full Stack.
            </motion.h1>

            {/* Description */}
            <motion.p 
              variants={itemVariants}
              className="text-base text-white/60 max-w-xl leading-relaxed font-sans font-light"
            >
              Combino arquitectura técnica impecable con un diseño minimalista y exclusivo. Construyo productos digitales refinados para resolver problemas complejos de forma elegante.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button
                onClick={() => setView('contact')}
                className="px-8 py-4 bg-[#D4AF37] text-black font-bold uppercase tracking-[0.2em] text-[10px] rounded-none flex items-center gap-2 hover:bg-[#E5C158] transition-all cursor-pointer shadow-xl shadow-[#D4AF37]/10 active:scale-95"
              >
                Hablemos
                <ArrowRight className="w-4 h-4 text-black" />
              </button>
              <button
                onClick={() => setView('projects')}
                className="px-8 py-4 border border-white/20 text-white font-medium uppercase tracking-[0.2em] text-[10px] rounded-none hover:bg-white hover:text-black transition-all cursor-pointer bg-transparent active:scale-95"
              >
                Ver Colección
              </button>
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative group flex justify-center lg:justify-end"
          >
            <div className="absolute inset-0 bg-[#D4AF37]/5 rounded-none rotate-2 group-hover:rotate-4 transition-transform duration-500 max-w-[420px] ml-auto border border-[#D4AF37]/20"></div>
            <div className="relative aspect-square w-full max-w-[420px] overflow-hidden rounded-none border border-white/10 shadow-2xl">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-110" 
                alt="Candela Castro portrait"
                src={PROFILE_IMAGE}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Me Section (Bento Grid) */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div className="space-y-3">
            <span className="font-sans text-xs font-bold text-[#D4AF37] uppercase tracking-[0.3em] bg-[#D4AF37]/10 px-3 py-1 border border-[#D4AF37]/20">
              FILOSOFÍA
            </span>
            <h2 className="font-headline text-4xl md:text-5xl font-light text-white leading-tight">
              Ingeniería de precisión con estética <span className="italic font-light text-white/70">minimalista</span>
            </h2>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Bio Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="col-span-12 md:col-span-8 glass-card p-8 md:p-10 rounded-none flex flex-col justify-between shadow-sm border border-white/5"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[#D4AF37]">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.25em]">Estándar de Calidad</span>
              </div>
              <p className="text-white/75 text-lg leading-relaxed font-light">
                {BIOGRAPHY_TEXT}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3 mt-8">
              <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-none border border-white/10">
                <Code className="w-4 h-4 text-[#D4AF37]" />
                <span className="font-mono text-xs text-white/80">React / Next.js</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-none border border-white/10">
                <Database className="w-4 h-4 text-[#D4AF37]" />
                <span className="font-mono text-xs text-white/80">Node.js / PostgreSQL</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-none border border-white/10">
                <Palette className="w-4 h-4 text-[#D4AF37]" />
                <span className="font-mono text-xs text-white/80">Tailwind / Figma</span>
              </div>
            </div>
          </motion.div>

          {/* Stats Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="col-span-12 md:col-span-4 bg-[#0B0B0B] border border-white/10 p-8 rounded-none text-white flex flex-col justify-center items-center text-center shadow-lg relative overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-2xl"></div>
            
            <div className="space-y-1">
              <span className="text-6xl font-light block text-[#D4AF37] tracking-tighter">15+</span>
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/50">Proyectos Completados</span>
            </div>
            
            <hr className="w-16 border-white/10 my-8" />
            
            <div className="space-y-1">
              <span className="text-5xl font-light block text-[#D4AF37] tracking-tighter">3</span>
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/50">Años de Trayectoria</span>
            </div>
          </motion.div>

          {/* Values Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="col-span-12 md:col-span-4 glass-card p-8 rounded-none space-y-4 shadow-sm"
          >
            <div className="w-10 h-10 bg-white/5 rounded-none border border-white/10 flex items-center justify-center text-[#D4AF37]">
              <Compass className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <h3 className="font-serif text-xl italic text-white">Arquitectura Limpia</h3>
            <p className="text-white/50 leading-relaxed text-sm font-light">
              Código estructurado para perdurar, testeado y sumamente escalable. Sigo los patrones de diseño modernos para garantizar estabilidad e independencia técnica.
            </p>
          </motion.div>

          {/* Visual Desk Card */}
          <motion.div 
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="col-span-12 md:col-span-8 relative rounded-none overflow-hidden min-h-[220px] border border-white/10 shadow-md group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/40 to-transparent z-10"></div>
            <img 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-120 opacity-80" 
              src={WORKSPACE_IMAGE} 
              alt="Estación de trabajo" 
            />
            <div className="absolute bottom-6 left-6 z-20 text-white">
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#D4AF37] block mb-1">PROCESO CREATIVO</span>
              <p className="font-serif text-lg italic text-white/90">Foco absoluto, rigor técnico y atención obsesiva al detalle.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-[#0B0B0B] border-y border-white/5 relative overflow-hidden">
        <div className="absolute -left-40 top-40 w-96 h-96 bg-[#D4AF37]/2 rounded-full blur-[140px] -z-10"></div>
        <div className="px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <span className="font-sans text-xs font-bold text-[#D4AF37] uppercase tracking-[0.3em] bg-[#D4AF37]/10 px-3 py-1 border border-[#D4AF37]/20">
              HISTORIAL
            </span>
            <h2 className="font-headline text-4xl md:text-5xl font-light text-white">Trayectoria Profesional</h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {experiences.map((exp, index) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 rounded-none border border-white/5 flex flex-col md:flex-row gap-6 shadow-sm hover:border-white/15 hover:shadow-lg transition-all duration-300"
              >
                <div className="md:w-1/4">
                  <span className={`inline-block font-mono text-[10px] font-bold tracking-widest px-3 py-1.5 rounded-none uppercase ${
                    exp.current 
                      ? 'text-black bg-[#D4AF37]' 
                      : 'text-[#D4AF37] bg-white/5 border border-[#D4AF37]/20'
                  }`}>
                    {exp.period}
                  </span>
                </div>
                <div className="md:w-3/4 space-y-4">
                  <div>
                    <h3 className="font-serif text-2xl font-light text-white italic">{exp.role}</h3>
                    <p className="text-[#D4AF37] text-sm font-semibold tracking-wider uppercase">{exp.company}</p>
                  </div>
                  <p className="text-white/60 leading-relaxed font-light text-sm">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.technologies.map(tech => (
                      <span key={tech} className="text-[10px] font-mono bg-white/5 text-white/70 px-3 py-1 rounded-none border border-white/10">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="bg-gradient-to-tr from-[#0F0F0F] to-[#161616] border border-white/10 rounded-none p-12 md:p-20 text-center space-y-8 relative overflow-hidden shadow-2xl">
          {/* Decorative gradients */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#D4AF37]/2 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#D4AF37]/4 rounded-full blur-3xl -z-10"></div>
          
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
          
          <h2 className="font-headline text-4xl md:text-6xl font-light text-white tracking-tight leading-none">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto leading-relaxed font-light">
            Estoy siempre disponible para discutir colaboraciones exclusivas y soluciones técnicas que requieran un estándar técnico y de diseño superior.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
            <button
              onClick={() => setView('contact')}
              className="px-8 py-4 bg-[#D4AF37] text-black font-bold text-[10px] uppercase tracking-[0.25em] hover:bg-[#E5C158] hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl shadow-[#D4AF37]/10"
            >
              <ArrowRight className="w-4 h-4 text-black" />
              <span>Enviar Mensaje</span>
            </button>
            <button
              onClick={() => setView('contact')}
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-medium text-[10px] uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Agendar llamada</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
