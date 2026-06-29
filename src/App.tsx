/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeView from './components/HomeView';
import SkillsView from './components/SkillsView';
import ContactView from './components/ContactView';
import AdminView from './components/AdminView';
import LoginModal from './components/LoginModal';
import ProjectDetailModal from './components/ProjectDetailModal';
import { Project, Experience, Message, ViewType } from './types';
import { INITIAL_PROJECTS, INITIAL_EXPERIENCES, INITIAL_MESSAGES } from './data';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Twitter, Terminal } from 'lucide-react';
import { supabase } from './supabaseClient';

export default function App() {
  // Views
  const [currentView, setView] = useState<ViewType>('home');

  // Persistence State
  const [projects, setProjects] = useState<Project[]>(() => {
    const local = localStorage.getItem('candela_projects');
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        console.error('Error loading projects', e);
      }
    }
    return INITIAL_PROJECTS;
  });

  const [experiences] = useState<Experience[]>(INITIAL_EXPERIENCES);

  const [messages, setMessages] = useState<Message[]>(() => {
    const local = localStorage.getItem('candela_messages');
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        console.error('Error loading messages', e);
      }
    }
    return INITIAL_MESSAGES;
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('candela_is_logged_in') === 'true';
  });

  // Modal State
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('candela_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('candela_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('candela_is_logged_in', isLoggedIn ? 'true' : 'false');
  }, [isLoggedIn]);

  // Supabase Data Fetching
  useEffect(() => {
    if (!supabase) return;

    const fetchData = async () => {
      const { data: projData, error: projError } = await supabase
        .from('projects')
        .select('*');
      
      if (!projError && projData && projData.length > 0) {
        // Ordenar por defecto inverso (mas reciente primero simulado)
        setProjects(projData.reverse() as Project[]);
      }

      const { data: msgData, error: msgError } = await supabase
        .from('messages')
        .select('*');
      
      if (!msgError && msgData && msgData.length > 0) {
        setMessages(msgData.reverse() as Message[]);
      }
    };

    fetchData();

    // Check auth
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Actions
  const handleAddProject = async (newProj: Omit<Project, 'id' | 'updatedAt'>) => {
    const project: Project = {
      ...newProj,
      id: Math.random().toString(36).substring(2, 9),
      updatedAt: 'Recién añadido'
    };
    if (supabase) await supabase.from('projects').insert([project]);
    setProjects([project, ...projects]);
  };

  const handleEditProject = async (id: string, updated: Partial<Project>) => {
    if (supabase) await supabase.from('projects').update(updated).eq('id', id);
    setProjects(projects.map(p => p.id === id ? { ...p, ...updated } as Project : p));
  };

  const handleDeleteProject = async (id: string) => {
    if (window.confirm('¿Estás segura de que quieres eliminar este proyecto?')) {
      if (supabase) await supabase.from('projects').delete().eq('id', id);
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const handleAddMessage = async (newMsg: Omit<Message, 'id' | 'createdAt'>) => {
    const message: Message = {
      ...newMsg,
      id: Math.random().toString(36).substring(2, 9),
      createdAt: 'Hace unos instantes'
    };
    if (supabase) await supabase.from('messages').insert([message]);
    setMessages([message, ...messages]);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setView('admin');
  };

  const handleLogout = async () => {
    if (window.confirm('¿Quieres cerrar sesión?')) {
      if (supabase) await supabase.auth.signOut();
      setIsLoggedIn(false);
      setView('home');
    }
  };

  const handleOpenProjectDetail = (project: Project) => {
    setSelectedProject(project);
    setIsDetailOpen(true);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e] flex flex-col justify-between selection:bg-[#adc6ff] selection:text-[#001a42]">
      {/* Universal Header */}
      <Header
        currentView={currentView}
        setView={setView}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        onOpenLogin={() => setIsLoginOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Container with transitions */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {currentView === 'home' && (
              <HomeView
                experiences={experiences}
                setView={setView}
                onScrollToSection={handleScrollToSection}
              />
            )}

            {currentView === 'projects' && (
              <SkillsView
                projects={projects}
                setView={setView}
                onOpenProjectDetail={handleOpenProjectDetail}
              />
            )}

            {currentView === 'contact' && (
              <ContactView
                onSubmitMessage={handleAddMessage}
                onOpenLogin={() => setIsLoginOpen(true)}
              />
            )}

            {currentView === 'admin' && isLoggedIn && (
              <AdminView
                projects={projects}
                messages={messages}
                onAddProject={handleAddProject}
                onEditProject={handleEditProject}
                onDeleteProject={handleDeleteProject}
                onLogout={handleLogout}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Standard Footer - hidden inside Admin view */}
      {currentView !== 'admin' && (
        <footer className="w-full bg-white border-t border-[#c2c6d6]/30 py-8 mt-16">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left space-y-1">
              <span className="font-headline text-lg font-extrabold text-[#0058be] flex items-center justify-center md:justify-start gap-1.5">
                <Terminal className="w-4 h-4" />
                Candela Castro
              </span>
              <p className="text-xs text-[#727785]">
                © {new Date().getFullYear()} Candela Castro. Todos los derechos reservados.
              </p>
            </div>

            {/* Social Network actions */}
            <div className="flex gap-6 items-center">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#424754] hover:text-[#0058be] transition-colors flex items-center gap-1 text-sm font-semibold cursor-pointer"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#424754] hover:text-[#0058be] transition-colors flex items-center gap-1 text-sm font-semibold cursor-pointer"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#424754] hover:text-[#0058be] transition-colors flex items-center gap-1 text-sm font-semibold cursor-pointer"
              >
                <Twitter className="w-4 h-4" />
                <span>Twitter</span>
              </a>
            </div>
          </div>
        </footer>
      )}

      {/* Login Modal Overlay */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Project Details Modal */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setSelectedProject(null);
        }}
      />
    </div>
  );
}
