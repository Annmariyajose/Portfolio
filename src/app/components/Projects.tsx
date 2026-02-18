import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import profile from "../../images/112.jpeg";
import ann from "../../images/113.jpeg";
import annmariyajose from "../../images/back.jpeg";
import po from "../../images/port.jpeg";
import medi from "../../images/medi.jpeg";
const projects = [
  
  
  {
    title: 'Student Management System',
    description: 'Interactive dashboard for visualizing real-time data with charts, graphs, and custom metrics.',
    image: ann,
    tags: ['React', 'D3.js', 'WebSocket', 'Express'],
    githubUrl: 'https://github.com/Annmariyajose/Student_Portal',
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },

 
  {
    title: 'Hospital Booking System',
    description: 'Comprehensive hospital booking and management system with appointment scheduling and patient records.',
    image: profile,
    tags: ['React Native', 'Node.js', 'MongoDB', 'Redux'],
    githubUrl: 'https://github.com/Annmariyajose/Hospital_Booking_Web',
    gradient: 'from-orange-500/20 to-amber-500/20',
  },

   {
    title: 'E-Commerce Platform for watches',
    description: 'A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
    image: annmariyajose,
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    githubUrl: 'https://github.com/Annmariyajose/Project1',
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    title: 'Portfolio CMS',
    description: 'Headless CMS for managing portfolio content with drag-and-drop interface and custom themes.',
    image: po,
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'AWS'],
    githubUrl: 'https://github.com',
    gradient: 'from-indigo-500/20 to-blue-500/20',
  },

    {
    title: 'Social Media Platform',
    description: 'Modern social networking platform with real-time messaging, posts, and user interactions.',
    image: medi,
    tags: ['Vue.js', 'Firebase', 'Socket.io', 'Tailwind'],
    githubUrl: 'https://github.com',
    gradient: 'from-pink-500/20 to-rose-500/20',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative bg-slate-800/30 backdrop-blur-sm rounded-3xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition-all"
    >
      {/* Project Image */}
      <div className="relative h-64 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
        
        {/* Overlay Links */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-slate-900/80 backdrop-blur-sm text-white hover:bg-slate-800"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Github className="w-5 h-5" />
          </motion.a>
        
        </div>
      </div>

      {/* Project Info */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-violet-400 group-hover:bg-clip-text transition-all">
          {project.title}
        </h3>
        <p className="text-slate-400 mb-4 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-lg bg-slate-700/50 text-slate-300 text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="projects" className="py-20 px-4" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-violet-500 mx-auto rounded-full"></div>
          <p className="text-slate-400 text-lg mt-6 max-w-2xl mx-auto">
            A showcase of my recent work and side projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800/50 backdrop-blur-sm text-slate-300 hover:text-white border border-slate-700/50 hover:border-blue-500/50 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-5 h-5" />
            View More on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
