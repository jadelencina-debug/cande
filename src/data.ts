/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Experience, Message } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'ecomarket',
    name: 'EcoMarket',
    description: 'Plataforma de E-commerce enfocada en productos de bajo impacto ambiental con sistema de trazabilidad de carbono.',
    technologies: ['React', 'Tailwind', 'Supabase'],
    projectUrl: 'https://ecomarket.candelacastro.dev',
    githubUrl: 'https://github.com/candelacastro/ecomarket',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArlzt6KvPyAJqGbyJKfSY14P9d8QTRvPOPLsBXtzShdhxFjn8yV5JqO-mFyUwSadu6M0-ZChR4e5Yn4RfT3O59jeZqquOBP_OA9p4X59SBCk8tpeZ2otiiHriMAhjhcL5e-bBOe7bY0H35d-IwKSbG542qfuKzcUVdESeakZgXZmmlYH-C5OFBy4VXUyHxT6yPP2O7NyGQTOKOnlOEFCTjxLvMhMst__nmDEbhXIIC6rOMiX7PQ5fwql0SpnpQZhWBNIWEZQQ53T41',
    isPublic: true,
    status: 'Publicado',
    badge: 'Sostenible',
    updatedAt: 'Hace 2 días'
  },
  {
    id: 'taskmaster',
    name: 'TaskMaster',
    description: 'Gestor de tareas inteligente que utiliza modelos de IA para priorizar flujos de trabajo y optimizar el tiempo.',
    technologies: ['Next.js', 'OpenAI SDK', 'PostgreSQL'],
    projectUrl: 'https://taskmaster.candelacastro.dev',
    githubUrl: 'https://github.com/candelacastro/taskmaster',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEeWAZ2qFEUjk4aVEvYDpM0pf3hNB8Ttjulp8tfS1_XMaX2GvI9TMfwYmC0m8Ww3epC1ZQkwy0w6Zaswro1zCFxkP2rk6LNYfrN0rRbco_GXQ__j9RG7kDFzZeEd4ynxIBYgEQoBc4Y9gx7HoWMO30sYHunbuvN38gb2IjGIu5TTKd5ZeT4Dbir32EaUsSVsRBgtGGBnxeYJ0uHmT0hI4h9Ot460banGMxLwI2kk1B9DveotZA2wJOxHhp1JeCH7PFgt4P--U62ukO',
    isPublic: true,
    status: 'Publicado',
    badge: 'AI Powered',
    updatedAt: 'Hace 5 días'
  },
  {
    id: 'travellog',
    name: 'TravelLog',
    description: 'Red social para viajeros con geolocalización en tiempo real y diarios de viaje interactivos compartibles.',
    technologies: ['React Native', 'Firebase', 'Maps API'],
    projectUrl: 'https://travellog.candelacastro.dev',
    githubUrl: 'https://github.com/candelacastro/travellog',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQ8eRaWMwqwFV2aEkMWu-Exqzhmv_nTJpWDbyAq2fDY9dn1x5ETiP5U9QBcHolhCnncCmsM7drouJUqiwJgVGBZ-ihZbxGTfxfhe1wkxnDrS4g_pyiPCGpvwwni0KSA3IEJBulcE2q5pgK6Bp_G6mXhYnvT0LIgSAD1kL2sVn9XAQ5YKuz1a1G2EE7ds0mNsRORFdZ-3sNPZsznvDe-IP15F0PzNQjTN8J5aBz3jLapDP_a8Ws5Jd_kIvRbMrCu-5lT5fEBccpdhUG',
    isPublic: true,
    status: 'Publicado',
    badge: 'Social',
    updatedAt: 'Hace 1 semana'
  },
  {
    id: 'neofinance',
    name: 'NeoFinance Dashboard',
    description: 'Cuadro de mando financiero de alto rendimiento con analíticas predictivas, visualizaciones interactivas y seguridad de grado bancario.',
    technologies: ['React', 'Tailwind', 'D3.js'],
    projectUrl: 'https://neofinance.candelacastro.dev',
    githubUrl: 'https://github.com/candelacastro/neofinance',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWxSIWlafWEA4ixLj_zhEHmDMdQg3PxmB7gj-eT2ffliMdbDZMo7tnsFCCA6pTO_yynbq23uHqiBojv6M6_vR6cdGpfkAlJKa4OOSTntZJyFxbVUfmdX2GA4SlClQ7qdOcMWThS9X7r3oAmIHJefudK-zIIY9c2p6YFXs8yRstxVC1o4B5WmtLqUSuX7tJyX5qSgQ-BxB11nWo4gIwd-zp9x4P5HOha69Xt1dWByRh1Fl-JmzW0Baxm_ZQ_BlIPZNaNq9m0W1LxIKx',
    isPublic: false,
    status: 'Publicado',
    badge: 'Fintech',
    updatedAt: 'Hace 2 días'
  },
  {
    id: 'smarthome',
    name: 'SmartHome App',
    description: 'Aplicación de domótica inteligente para control de climatización, iluminación y sistemas de seguridad integrados.',
    technologies: ['Vue.js', 'Firebase', 'IoT Hub'],
    projectUrl: 'https://smarthome.candelacastro.dev',
    githubUrl: 'https://github.com/candelacastro/smarthome',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCK7D73Joqcob2EW0woPtg9OicXE1SI3S-kfXzVK1anS17wKjstNjFIF3NiDYZAATxijKkGKIJPvTnVcq1upf_yGslQes1oIpXwiZDnMNON3JWQydpMyBOqJsHpHPAl13HuRJD3t5S10WtoDe8FM_8pxbUrNyYLNHvqRgzM2xBEBjcQsTbd0ajbLDgCNb7uMBYRUrQlEkexvJqcqjPetDgq5ZmDZ9EOqzDC31H_Z9OpWZtGRt2shSN3OhGqBDN3N_ehFo1SS5U56IuB',
    isPublic: false,
    status: 'En Progreso',
    badge: 'IoT',
    updatedAt: 'Hace 1 semana'
  },
  {
    id: 'focus-shop',
    name: 'Focus Shop',
    description: 'E-commerce especializado en venta de equipamiento fotográfico profesional con pasarela de pago y cotización en tiempo real.',
    technologies: ['Next.js', 'Stripe', 'Node.js'],
    projectUrl: 'https://focus-shop.candelacastro.dev',
    githubUrl: 'https://github.com/candelacastro/focus-shop',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoYseHR3UcYf_7NGC-IFj1ZGApoVhLXBDZK0tOpwWJBYcLj5sSyDKsDnQJO2jzWaMJPl8QilmNIUNpMwA3ve4tXJ_hM7Veoro442YzwTjzn60BpG0ocq_UBySLX_giPuzw4r6YBsW9x6IYwSGRdlUXBjHaXIn3fayhahB7iLbc24gitMYSt1yfu4XhpPiH0NPAZ0vx-QdA0WBQ4pRFo9IC7CyQG5eaQVA5T-k7z2R7ZiyCrmbt0cQR4IkO6FYnm_t10DrYOb0nZs5K',
    isPublic: false,
    status: 'Publicado',
    badge: 'Photography',
    updatedAt: 'Hace 3 semanas'
  }
];

export const INITIAL_EXPERIENCES: Experience[] = [
  {
    id: 'exp1',
    period: '2022 — Presente',
    role: 'Junior Full Stack Developer',
    company: 'TechFlow Solutions',
    description: 'Lidero el desarrollo front-end de aplicaciones administrativas complejas. He optimizado el rendimiento de carga en un 40% mediante la implementación de estrategias de caching y carga perezosa en React.',
    technologies: ['React', 'TypeScript', 'Redux'],
    current: true
  },
  {
    id: 'exp2',
    period: '2021 — 2022',
    role: 'Practicante de Desarrollo Web',
    company: 'WebSolutions Inc.',
    description: 'Colaboré en el mantenimiento de sitios e-commerce de alto tráfico. Implementé nuevos componentes de interfaz siguiendo guías de diseño estrictas y asegurando la accesibilidad web (WCAG).',
    technologies: ['HTML/CSS', 'JavaScript', 'WordPress']
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg1',
    name: 'Alejandro Sanz',
    email: 'alejandro@innovatech.com',
    subject: 'Nuevo Proyecto',
    message: 'Hola Candela, nos encantó tu portfolio. Queremos construir una app en React con backend Node.js y nos gustaría coordinar una reunión de 15 minutos para comentarte más detalles.',
    createdAt: 'Hace 2 horas'
  },
  {
    id: 'msg2',
    name: 'Beatriz Gómez',
    email: 'beatriz.gomez@startup.es',
    subject: 'Colaboración',
    message: '¡Excelente trabajo con EcoMarket! Nos interesa tu perfil para un proyecto de trazabilidad de carbono. ¿Tienes disponibilidad freelance?',
    createdAt: 'Ayer a las 18:45'
  }
];

export const BIOGRAPHY_TEXT = `Con más de 3 años de experiencia en el ecosistema JavaScript, me especializo en crear aplicaciones web que no solo funcionan a la perfección bajo el capó, sino que también ofrecen experiencias memorables. Mi proceso se basa en la rigurosidad técnica y la claridad visual.`;

export const PROFILE_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyiyMOo5Am4YX7XKNjcpr8gDMhfLdyf-BkELkWkTBAobt1n-2WPwKNK0dYE3gGXBaLdquDyggsfJTvxJxC6lfX0nxRQ0fEuXXjt83qgwiaOjCSFLgDMOwH1SrqBPRRrohhrsHqcZkSASYJxOFL8EfiYlxZ61vsRNNKpO7hMJd77bCsSWFNZiRhmIu_cDa7rM_dLIuNJVj9kXtQoiMJolBQynETdZ7dORZYdw8V6tDBiJfHuufpxvMXxaCGPMUUXNHxoi6eJQOVJ9xZ';
export const WORKSPACE_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4Wg41_hfjWccY7qspGHImlDRiV6jSkdENCI1ScbkUIxLHAj9c1hRJALE9CtMrEYC6Tl75mee3rWcUrB0ZsYGn4o0KdV9v_NUBxq_YuA-XHqVu25Gr7c_lvl-zAbsLy-JIh-ohbZWsDViLkQ41C3-stzZ0iD4p24jBBw3ZL0TqJNWt5g2oKLqqBeRtRZgKPOSjrrYQSyPPbwHC5AiVlCJwvlbSKvmp0NISI5nHEUG5XqAGUsS6MQuiebAamX5d-9OvAXn7FN7CyFqS';
export const ADMIN_AVATAR = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlgVcTYwwOYM7qvJ2zKF3J_DiK1409ErsLB-BNzbi3IrwKiDm98v_7fo4gts5XL_tUGdX3yVMr5Yj8lE2NXRXJc4vjkXLW2FhNp9ZGTzFbu-AldRaF3H5VBU7w37v7oC11il5AIk1_cos6QhzGZ1CgWgCxA5DDD7dZq8AEeBqzySzxn6hvEc-Lbu4Wp8QbEQGeV-LS_KzkxUl3-YMouJ0xhw7WgSmGNuSOmeqY1YEanHzyVrZmBtORLEK4gEoOHWbAqyilvfE0Gqwi';
