-- Crear tabla de proyectos
CREATE TABLE public.projects (
    id text primary key,
    name text not null,
    description text not null,
    technologies text[] not null,
    "projectUrl" text not null,
    "githubUrl" text not null,
    "imageUrl" text not null,
    "isPublic" boolean default true,
    status text not null,
    badge text,
    "updatedAt" text not null
);

-- Crear tabla de mensajes
CREATE TABLE public.messages (
    id text primary key,
    name text not null,
    email text not null,
    subject text not null,
    message text not null,
    "createdAt" text not null
);

-- Configurar políticas de seguridad de lectura pública
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Permitir lectura pública de proyectos" ON public.projects FOR SELECT USING (true);

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Permitir lectura pública de mensajes" ON public.messages FOR SELECT USING (true);

-- (Opcional) Políticas para permitir insertar y actualizar solo a administradores autenticados:
-- CREATE POLICY "Permitir insertar a admins" ON public.projects FOR INSERT TO authenticated WITH CHECK (true);
-- CREATE POLICY "Permitir actualizar a admins" ON public.projects FOR UPDATE TO authenticated USING (true);
-- CREATE POLICY "Permitir borrar a admins" ON public.projects FOR DELETE TO authenticated USING (true);
-- CREATE POLICY "Permitir insertar mensajes a todos" ON public.messages FOR INSERT WITH CHECK (true);
