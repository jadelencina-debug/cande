/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FolderGit, Eye, Code2, Plus, Edit2, Trash2, 
  ChevronLeft, ChevronRight, Save, Upload, Link2, 
  Terminal, Globe, ToggleLeft, ToggleRight, LayoutDashboard, 
  LogOut, ShieldCheck, Mail, Sparkles, MessageSquare, AlertCircle, X
} from 'lucide-react';
import { Project, Message } from '../types';
import { ADMIN_AVATAR } from '../data';

interface AdminViewProps {
  projects: Project[];
  messages: Message[];
  onAddProject: (project: Omit<Project, 'id' | 'updatedAt'>) => void;
  onEditProject: (id: string, updated: Partial<Project>) => void;
  onDeleteProject: (id: string) => void;
  onLogout: () => void;
}

type AdminSubView = 'dashboard' | 'form';

export default function AdminView({
  projects,
  messages,
  onAddProject,
  onEditProject,
  onDeleteProject,
  onLogout
}: AdminViewProps) {
  
  const [subView, setSubView] = useState<AdminSubView>('dashboard');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [currentTab, setCurrentTab] = useState<'projects' | 'messages'>('projects');

  // Form State
  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formTechs, setFormTechs] = useState<string[]>([]);
  const [techInput, setTechInput] = useState('');
  const [formProjUrl, setFormProjUrl] = useState('');
  const [formGitUrl, setFormGitUrl] = useState('');
  const [formImgUrl, setFormImgUrl] = useState('');
  const [formIsPublic, setFormIsPublic] = useState(true);
  const [formStatus, setFormStatus] = useState<'Publicado' | 'En Progreso'>('Publicado');
  const [formBadge, setFormBadge] = useState('');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Alerts feedback
  const [alertInfo, setAlertInfo] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  // Pagination calculations
  const totalPages = Math.ceil(projects.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProjects = projects.slice(startIndex, startIndex + itemsPerPage);

  // Initialize form for adding a new project
  const handleAddNewClick = () => {
    setEditingProject(null);
    setFormName('');
    setFormDesc('');
    setFormTechs(['React', 'Node.js', 'Tailwind CSS']);
    setTechInput('');
    setFormProjUrl('');
    setFormGitUrl('');
    setFormImgUrl('https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60');
    setFormIsPublic(true);
    setFormStatus('Publicado');
    setFormBadge('Sostenible');
    setAlertInfo(null);
    setSubView('form');
  };

  // Initialize form for editing an existing project
  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setFormName(project.name);
    setFormDesc(project.description);
    setFormTechs([...project.technologies]);
    setTechInput('');
    setFormProjUrl(project.projectUrl);
    setFormGitUrl(project.githubUrl);
    setFormImgUrl(project.imageUrl);
    setFormIsPublic(project.isPublic);
    setFormStatus(project.status);
    setFormBadge(project.badge || '');
    setAlertInfo(null);
    setSubView('form');
  };

  const handleAddTechTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && techInput.trim()) {
      e.preventDefault();
      if (!formTechs.includes(techInput.trim())) {
        setFormTechs([...formTechs, techInput.trim()]);
      }
      setTechInput('');
    }
  };

  const handleAddTechBtn = (e: React.MouseEvent) => {
    e.preventDefault();
    if (techInput.trim() && !formTechs.includes(techInput.trim())) {
      setFormTechs([...formTechs, techInput.trim()]);
    }
    setTechInput('');
  };

  const handleRemoveTechTag = (tech: string) => {
    setFormTechs(formTechs.filter(t => t !== tech));
  };

  const handleFormSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      setAlertInfo({ type: 'error', msg: 'Por favor, introduce el nombre del proyecto.' });
      return;
    }

    if (editingProject) {
      onEditProject(editingProject.id, {
        name: formName,
        description: formDesc,
        technologies: formTechs,
        projectUrl: formProjUrl,
        githubUrl: formGitUrl,
        imageUrl: formImgUrl,
        isPublic: formIsPublic,
        status: formStatus,
        badge: formBadge || undefined,
        updatedAt: 'Hace unos instantes'
      });
      setAlertInfo({ type: 'success', msg: `¡Proyecto "${formName}" editado con éxito!` });
    } else {
      onAddProject({
        name: formName,
        description: formDesc,
        technologies: formTechs,
        projectUrl: formProjUrl,
        githubUrl: formGitUrl,
        imageUrl: formImgUrl,
        isPublic: formIsPublic,
        status: formStatus,
        badge: formBadge || undefined
      });
      setAlertInfo({ type: 'success', msg: `¡Proyecto "${formName}" creado con éxito!` });
    }

    setTimeout(() => {
      setSubView('dashboard');
      setAlertInfo(null);
    }, 1200);
  };

  return (
    <div className="flex pt-16 min-h-screen bg-[#080808]">
      {/* NavigationDrawer / Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-16 bottom-0 bg-[#0B0B0B] border-r border-white/5 py-8 z-30 justify-between">
        <div className="space-y-6">
          <div className="px-6">
            <span className="text-[9px] font-bold text-white/40 tracking-[0.25em] uppercase block">
              Panel Administrativo
            </span>
          </div>
          
          <nav className="space-y-1 px-3">
            <button
              onClick={() => { setSubView('dashboard'); setCurrentTab('projects'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-none font-sans text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer border-none bg-transparent ${
                subView === 'dashboard' && currentTab === 'projects'
                  ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-l-2 border-[#D4AF37]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Mis Proyectos</span>
            </button>
            
            <button
              onClick={() => { setSubView('dashboard'); setCurrentTab('messages'); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-none font-sans text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer border-none bg-transparent ${
                subView === 'dashboard' && currentTab === 'messages'
                  ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-l-2 border-[#D4AF37]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Bandeja Entrada</span>
              {messages.length > 0 && (
                <span className="ml-auto bg-rose-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-none shrink-0">
                  {messages.length}
                </span>
              )}
            </button>
          </nav>
        </div>

        <div className="px-3">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-none font-sans text-[10px] font-bold uppercase tracking-widest text-rose-400 hover:bg-rose-950/20 transition-all cursor-pointer border-none bg-transparent"
          >
            <LogOut className="w-4 h-4" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Canvas Area */}
      <main className="flex-1 lg:ml-64 p-6 md:p-8 space-y-8">
        
        {/* Dynamic header panel context */}
        <div className="bg-[#0B0B0B] p-6 rounded-none border border-white/5 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#D4AF37]/10 text-[#D4AF37] rounded-none">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-headline text-2xl font-light text-white italic">
                {subView === 'dashboard' ? 'Panel de Control' : 'Configuración del Proyecto'}
              </h2>
              <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em] font-mono">
                {subView === 'dashboard' ? 'Métricas y Gestión del Portafolio' : 'Formulario de Edición Técnica'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-l md:border-l border-t-0 md:border-t-0 pl-0 md:pl-6 pt-0 border-white/10">
            <div className="text-left md:text-right">
              <span className="text-[9px] font-bold text-white/40 tracking-[0.25em] uppercase block">ADMINISTRADORA</span>
              <span className="font-bold text-white block">Candela Castro</span>
            </div>
            <img 
              className="w-12 h-12 rounded-full border border-[#D4AF37] object-cover filter grayscale" 
              src={ADMIN_AVATAR} 
              alt="Candela Admin Portrait" 
            />
          </div>
        </div>

        {subView === 'dashboard' ? (
          <>
            {/* Metrics Grid */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Stat 1 */}
              <div className="bg-[#0B0B0B] p-6 rounded-none border border-white/5 shadow-md hover:border-white/10 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 bg-white/5 border border-white/10 text-[#D4AF37] rounded-none">
                    <FolderGit className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded-none">+12%</span>
                </div>
                <p className="text-white/40 font-sans text-[10px] font-bold uppercase tracking-[0.2em]">Total Proyectos</p>
                <h3 className="text-3xl font-light text-white mt-1">{projects.length}</h3>
              </div>

              {/* Stat 2 */}
              <div className="bg-[#0B0B0B] p-6 rounded-none border border-white/5 shadow-md hover:border-white/10 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 bg-white/5 border border-white/10 text-[#D4AF37] rounded-none">
                    <Eye className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded-none">+5.4k</span>
                </div>
                <p className="text-white/40 font-sans text-[10px] font-bold uppercase tracking-[0.2em]">Visitas Totales</p>
                <h3 className="text-3xl font-light text-white mt-1">12,840</h3>
              </div>

              {/* Stat 3 */}
              <div className="bg-[#0B0B0B] p-6 rounded-none border border-white/5 shadow-md hover:border-white/10 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 bg-white/5 border border-white/10 text-[#D4AF37] rounded-none">
                    <Code2 className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <span className="text-[9px] font-mono text-white/50 bg-white/5 px-2 py-0.5 border border-white/10 rounded-none">v2.4.1</span>
                </div>
                <p className="text-white/40 font-sans text-[10px] font-bold uppercase tracking-[0.2em]">Tecnologías Usadas</p>
                <h3 className="text-3xl font-light text-white mt-1">18</h3>
              </div>
            </section>

            {/* Sub-tabs inside dashboard */}
            <div className="flex border-b border-white/10 gap-4">
              <button
                onClick={() => setCurrentTab('projects')}
                className={`pb-3 px-4 font-sans text-xs font-bold tracking-[0.2em] uppercase border-b-2 cursor-pointer transition-colors bg-transparent border-none ${
                  currentTab === 'projects'
                    ? 'border-[#D4AF37] text-[#D4AF37]'
                    : 'border-transparent text-white/40 hover:text-white'
                }`}
              >
                Mis Proyectos ({projects.length})
              </button>
              <button
                onClick={() => setCurrentTab('messages')}
                className={`pb-3 px-4 font-sans text-xs font-bold tracking-[0.2em] uppercase border-b-2 cursor-pointer transition-colors flex items-center gap-2 bg-transparent border-none ${
                  currentTab === 'messages'
                    ? 'border-[#D4AF37] text-[#D4AF37]'
                    : 'border-transparent text-white/40 hover:text-white'
                }`}
              >
                <span>Bandeja Entrada ({messages.length})</span>
                {messages.length > 0 && (
                  <span className="bg-rose-600 text-white text-[9px] px-1.5 py-0.5 rounded-none font-bold">
                    {messages.length}
                  </span>
                )}
              </button>
            </div>

            {currentTab === 'projects' ? (
              <div className="space-y-6">
                {/* Section header for project list */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h3 className="font-serif text-xl italic text-white">Gestión de Proyectos</h3>
                    <p className="text-xs text-white/50 font-light">Administra, edita, borra y publica tus últimos trabajos técnicos.</p>
                  </div>
                  <button
                    onClick={handleAddNewClick}
                    className="px-6 py-3 bg-[#D4AF37] hover:bg-[#E5C158] text-black font-bold uppercase tracking-[0.2em] text-[10px] rounded-none flex items-center gap-2 cursor-pointer shadow-lg shadow-[#D4AF37]/5 active:scale-95 transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Añadir Proyecto</span>
                  </button>
                </div>

                {/* Projects Table Box */}
                <div className="bg-[#0B0B0B] rounded-none border border-white/5 shadow-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#131313] border-b border-white/10">
                          <th className="px-6 py-4 font-sans text-[9px] font-bold text-white/40 uppercase tracking-[0.15em]">Proyecto</th>
                          <th className="px-6 py-4 font-sans text-[9px] font-bold text-white/40 uppercase tracking-[0.15em]">Estado</th>
                          <th className="px-6 py-4 font-sans text-[9px] font-bold text-white/40 uppercase tracking-[0.15em]">Tecnologías</th>
                          <th className="px-6 py-4 font-sans text-[9px] font-bold text-white/40 uppercase tracking-[0.15em] text-right">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {paginatedProjects.map((proj) => (
                          <tr key={proj.id} className="hover:bg-white/5 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-4">
                                <img 
                                  className="w-12 h-12 rounded-none object-cover bg-stone-900 border border-white/10 filter grayscale" 
                                  src={proj.imageUrl} 
                                  alt={proj.name} 
                                />
                                <div>
                                  <p className="font-bold text-white flex items-center gap-2 text-sm">
                                    <span>{proj.name}</span>
                                    {proj.isPublic ? (
                                      <span className="text-[9px] font-sans font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-1.5 py-0.5 rounded-none">
                                        Público
                                      </span>
                                    ) : (
                                      <span className="text-[9px] font-sans font-bold text-white/40 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded-none">
                                        Borrador
                                      </span>
                                    )}
                                  </p>
                                  <p className="text-xs text-white/40 font-light mt-0.5">{proj.updatedAt}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-none text-[9px] font-bold uppercase tracking-wider ${
                                proj.status === 'Publicado' 
                                  ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20' 
                                  : 'bg-amber-950/40 text-[#D4AF37] border border-[#D4AF37]/20'
                              }`}>
                                {proj.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex flex-wrap gap-1.5 max-w-xs">
                                {proj.technologies.slice(0, 3).map(tech => (
                                  <span key={tech} className="text-[9px] font-mono bg-white/5 text-white/70 px-2 py-0.5 rounded-none border border-white/10">
                                    {tech}
                                  </span>
                                ))}
                                {proj.technologies.length > 3 && (
                                  <span className="text-[9px] font-mono text-[#D4AF37] font-bold">
                                    +{proj.technologies.length - 3}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex justify-end gap-1">
                                <button
                                  onClick={() => handleEditClick(proj)}
                                  className="p-2 text-white/50 hover:text-[#D4AF37] hover:bg-white/5 rounded-none transition-colors cursor-pointer border-none bg-transparent"
                                  title="Editar"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => onDeleteProject(proj.id)}
                                  className="p-2 text-white/50 hover:text-rose-400 hover:bg-rose-955/20 rounded-none transition-colors cursor-pointer border-none bg-transparent"
                                  title="Eliminar"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination Footer */}
                  <div className="px-6 py-4 bg-[#131313] border-t border-white/10 flex justify-between items-center text-xs">
                    <span className="text-white/40 font-light">
                      Mostrando {Math.min(startIndex + 1, projects.length)} al {Math.min(startIndex + itemsPerPage, projects.length)} de {projects.length} proyectos
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                        disabled={currentPage === 1}
                        className="p-1.5 bg-transparent border border-white/10 rounded-none hover:bg-white/5 text-white/60 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="p-1.5 bg-transparent border border-white/10 rounded-none hover:bg-white/5 text-white/60 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Logs / Stats Block */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
                  {/* Recent Activity Log */}
                  <div className="bg-[#0B0B0B] p-6 rounded-none border border-white/5 shadow-sm space-y-4">
                    <h4 className="font-bold text-white text-sm uppercase tracking-[0.2em] flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-[#D4AF37]" />
                      Actividad Reciente / Logs
                    </h4>
                    <ul className="space-y-4 font-sans text-xs">
                      <li className="flex gap-3">
                        <span className="w-1.5 h-1.5 mt-1.5 bg-[#D4AF37] rounded-full shrink-0"></span>
                        <div>
                          <p className="text-white/80 font-light">Candela actualizó el proyecto <span className="font-bold text-white">NeoFinance Dashboard</span></p>
                          <p className="text-[10px] text-white/40 mt-0.5">Hace 2 horas</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="w-1.5 h-1.5 mt-1.5 bg-emerald-400 rounded-full shrink-0"></span>
                        <div>
                          <p className="text-white/80 font-light">Nueva visita registrada desde <span className="font-bold text-white">Madrid, ES</span></p>
                          <p className="text-[10px] text-white/40 mt-0.5">Hace 5 horas</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="w-1.5 h-1.5 mt-1.5 bg-amber-400 rounded-full shrink-0"></span>
                        <div>
                          <p className="text-white/80 font-light">Error de despliegue en rama <span className="font-mono bg-white/5 px-1 font-bold text-[#D4AF37] border border-white/5">feat-auth</span> corregido</p>
                          <p className="text-[10px] text-white/40 mt-0.5">Ayer a las 18:45</p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Real-time metrics connection info */}
                  <div className="bg-[#0B0B0B] p-6 rounded-none border border-white/5 shadow-sm text-center flex flex-col justify-center items-center">
                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-none flex items-center justify-center text-[#D4AF37] mb-3">
                      <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <h4 className="font-serif text-lg italic text-white">Métricas en Tiempo Real</h4>
                    <p className="text-xs text-white/50 mt-2 max-w-xs leading-relaxed font-light">
                      Configura Google Analytics o Supabase DB para sincronizar datos en tiempo real y visualizar el tráfico directamente en tu panel de control.
                    </p>
                    <button className="mt-4 px-5 py-2.5 border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 font-bold rounded-none text-[9px] uppercase tracking-[0.2em] cursor-pointer active:scale-95 transition-all bg-transparent">
                      Conectar Servicios
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Message Inbox view */
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl italic text-white">Bandeja de Mensajes</h3>
                  <p className="text-xs text-white/50 font-light">Revisa y responde a las propuestas de proyectos y solicitudes recibidas.</p>
                </div>

                {messages.length === 0 ? (
                  <div className="bg-[#0B0B0B] p-12 text-center rounded-none border border-white/5 text-white/40 space-y-3">
                    <MessageSquare className="w-10 h-10 mx-auto opacity-30 text-[#D4AF37]" />
                    <p className="font-medium text-sm">No has recibido ningún mensaje todavía.</p>
                    <p className="text-xs font-light">Los mensajes enviados por tus usuarios aparecerán aquí al instante.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {messages.map((msg) => (
                      <div 
                        key={msg.id}
                        className="bg-[#0B0B0B] p-6 rounded-none border border-white/5 shadow-sm space-y-4 hover:border-white/15 transition-all"
                      >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 border-b border-white/5 pb-3">
                          <div>
                            <span className="text-[9px] font-sans font-bold text-[#D4AF37] uppercase tracking-[0.2em] bg-[#D4AF37]/10 px-2.5 py-1 border border-[#D4AF37]/20 rounded-none">
                              {msg.subject}
                            </span>
                            <h4 className="text-base font-bold text-white mt-3">
                              {msg.name} <span className="text-xs font-light text-white/50">({msg.email})</span>
                            </h4>
                          </div>
                          <span className="text-xs text-white/40 font-mono">{msg.createdAt}</span>
                        </div>
                        <p className="text-sm text-white/70 leading-relaxed whitespace-pre-line font-light">
                          {msg.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          /* Form for adding/editing project */
          <form onSubmit={handleFormSave} className="space-y-6">
            
            {/* Header actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-serif text-xl italic text-white">
                  {editingProject ? 'Configurar Proyecto Existente' : 'Registrar Nuevo Proyecto'}
                </h3>
                <p className="text-xs text-white/50 font-light">Sincroniza detalles visuales, metadatos y enlaces del trabajo.</p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setSubView('dashboard')}
                  className="px-5 py-2.5 rounded-none border border-white/20 text-white/80 hover:bg-white hover:text-black transition-all font-bold text-[10px] uppercase tracking-[0.2em] cursor-pointer bg-transparent"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-none bg-[#D4AF37] text-black hover:bg-[#E5C158] transition-all font-bold text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 cursor-pointer shadow-xl shadow-[#D4AF37]/5"
                >
                  <Save className="w-3.5 h-3.5 text-black" />
                  <span>Guardar Cambios</span>
                </button>
              </div>
            </div>

            {alertInfo && (
              <div className={`p-4 rounded-none flex items-start gap-3 border ${
                alertInfo.type === 'success' 
                  ? 'bg-emerald-950/40 border-emerald-500/20 text-emerald-400' 
                  : 'bg-rose-950/40 border-rose-500/20 text-rose-400'
              }`}>
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-xs uppercase tracking-wider">{alertInfo.type === 'success' ? '¡Éxito!' : 'Error de Validación'}</p>
                  <p className="text-xs mt-0.5 font-light">{alertInfo.msg}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Form detail inputs */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Core configuration card */}
                <div className="bg-[#0B0B0B] p-6 rounded-none border border-white/5 shadow-md space-y-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-white/50 tracking-[0.2em] uppercase block" htmlFor="proj-name">
                      Nombre del Proyecto
                    </label>
                    <input
                      id="proj-name"
                      type="text"
                      required
                      placeholder="Ej. E-commerce Quantum"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full bg-[#131313] border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 text-sm font-medium"
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-white/50 tracking-[0.2em] uppercase block" htmlFor="proj-desc">
                      Descripción Larga
                    </label>
                    <textarea
                      id="proj-desc"
                      rows={6}
                      required
                      placeholder="Describe los retos técnicos, metodologías y las soluciones implementadas..."
                      value={formDesc}
                      onChange={(e) => setFormDesc(e.target.value)}
                      className="w-full bg-[#131313] border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 text-sm font-light resize-none placeholder-white/20"
                    />
                  </div>

                  {/* Technologies Tags Editor */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-white/50 tracking-[0.2em] uppercase block">
                      Tecnologías (Enter para añadir)
                    </label>
                    <div className="w-full bg-[#131313] border border-white/10 rounded-none p-3 flex flex-wrap gap-2 items-center">
                      {formTechs.map(tech => (
                        <span 
                          key={tech} 
                          className="bg-white/5 text-[#D4AF37] px-3 py-1 rounded-none text-[10px] font-mono font-semibold flex items-center gap-1 border border-white/10"
                        >
                          <span>{tech}</span>
                          <button 
                            type="button"
                            onClick={() => handleRemoveTechTag(tech)}
                            className="hover:bg-rose-950/40 hover:text-rose-400 rounded-none p-0.5 transition-colors cursor-pointer border-none bg-transparent"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                      <div className="flex-1 min-w-[120px] flex items-center">
                        <input
                          type="text"
                          placeholder="Añadir tag..."
                          value={techInput}
                          onChange={(e) => setTechInput(e.target.value)}
                          onKeyDown={handleAddTechTag}
                          className="w-full bg-transparent border-none focus:ring-0 focus:outline-none px-2 py-1 font-mono text-xs text-white"
                        />
                        <button
                          type="button"
                          onClick={handleAddTechBtn}
                          className="px-2 py-1 bg-[#1A1A1A] text-[10px] border border-white/10 rounded-none hover:bg-white hover:text-black text-[#D4AF37] font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enlaces y referencias card */}
                <div className="bg-[#0B0B0B] p-6 rounded-none border border-white/5 shadow-md space-y-6">
                  <h4 className="font-serif text-lg italic text-white">Enlaces y Referencias</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Project URL */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-white/50 tracking-[0.2em] uppercase block">
                        URL del Proyecto
                      </label>
                      <div className="flex items-center bg-[#131313] border border-white/10 rounded-none overflow-hidden px-3">
                        <Globe className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <input
                          type="url"
                          placeholder="https://example.com"
                          value={formProjUrl}
                          onChange={(e) => setFormProjUrl(e.target.value)}
                          className="w-full bg-transparent border-none focus:ring-0 focus:outline-none px-3 py-3 text-sm text-white font-medium"
                        />
                      </div>
                    </div>

                    {/* GitHub URL */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-white/50 tracking-[0.2em] uppercase block">
                        Repositorio GitHub
                      </label>
                      <div className="flex items-center bg-[#131313] border border-white/10 rounded-none overflow-hidden px-3">
                        <Terminal className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <input
                          type="url"
                          placeholder="https://github.com/..."
                          value={formGitUrl}
                          onChange={(e) => setFormGitUrl(e.target.value)}
                          className="w-full bg-transparent border-none focus:ring-0 focus:outline-none px-3 py-3 text-sm text-white font-medium"
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Visual configuration settings */}
              <div className="space-y-6">
                
                {/* Visual Settings box */}
                <div className="bg-[#0B0B0B] p-6 rounded-none border border-white/5 shadow-md space-y-6">
                  <label className="text-[9px] font-bold text-white/50 tracking-[0.2em] uppercase block">
                    Imagen del Proyecto
                  </label>

                  {/* Preview box */}
                  <div className="relative group cursor-pointer overflow-hidden rounded-none bg-[#131313] aspect-video border border-dashed border-white/20 flex flex-col items-center justify-center text-center p-4">
                    {formImgUrl ? (
                      <>
                        <div 
                          className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-300 filter grayscale" 
                          style={{ backgroundImage: `url('${formImgUrl}')` }}
                        />
                        <div className="relative z-10 p-2 bg-black/80 rounded-none border border-white/10 shadow-sm text-[9px] tracking-widest uppercase font-bold text-[#D4AF37] flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Cambiar Imagen</span>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col items-center">
                        <Upload className="w-8 h-8 text-[#D4AF37] mb-2 animate-bounce" />
                        <p className="text-[10px] text-white/40">Introduce una URL de imagen abajo para ver la miniatura</p>
                      </div>
                    )}
                  </div>

                  {/* Image URL input */}
                  <div className="space-y-2">
                    <div className="flex items-center bg-[#131313] border border-white/10 rounded-none overflow-hidden px-3">
                      <Link2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <input
                        type="url"
                        placeholder="Pegar URL de la imagen..."
                        value={formImgUrl}
                        onChange={(e) => setFormImgUrl(e.target.value)}
                        className="w-full bg-transparent border-none focus:ring-0 focus:outline-none px-3 py-3 text-xs text-white/80 font-mono"
                      />
                    </div>
                  </div>

                  <hr className="border-white/5" />

                  {/* Status selection */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-white/50 tracking-[0.2em] uppercase block" htmlFor="proj-status">
                      Estado de Avance
                    </label>
                    <div className="relative">
                      <select
                        id="proj-status"
                        value={formStatus}
                        onChange={(e) => setFormStatus(e.target.value as 'Publicado' | 'En Progreso')}
                        className="w-full bg-[#131313] border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] text-sm font-medium cursor-pointer appearance-none"
                      >
                        <option className="bg-[#131313]" value="Publicado">Publicado</option>
                        <option className="bg-[#131313]" value="En Progreso">En Progreso</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#D4AF37]">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Custom Badge */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-white/50 tracking-[0.2em] uppercase block" htmlFor="proj-badge">
                      Etiqueta Temática
                    </label>
                    <input
                      id="proj-badge"
                      type="text"
                      placeholder="Ej. Sostenible, AI Powered, Social, IoT"
                      value={formBadge}
                      onChange={(e) => setFormBadge(e.target.value)}
                      className="w-full bg-[#131313] border border-white/10 rounded-none px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 text-sm font-medium"
                    />
                  </div>

                  <hr className="border-white/5" />

                  {/* Visibility Switch */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="block text-xs font-bold text-white">Proyecto Público</span>
                      <span className="block text-[10px] text-white/40 font-light mt-0.5">Visibilidad en el portafolio público.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormIsPublic(!formIsPublic)}
                      className="text-[#D4AF37] hover:opacity-90 cursor-pointer focus:outline-none transition-transform active:scale-90 border-none bg-transparent"
                    >
                      {formIsPublic ? (
                        <ToggleRight className="w-10 h-10 text-[#D4AF37]" />
                      ) : (
                        <ToggleLeft className="w-10 h-10 text-white/20" />
                      )}
                    </button>
                  </div>

                </div>
              </div>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
