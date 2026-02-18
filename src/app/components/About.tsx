import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Code2, Palette, Rocket, Users } from 'lucide-react';
import profilePic from '../../images/profile.jpeg';
const features = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable, and well-documented code',
  },
  {
    icon: Palette,
    title: 'Design First',
    description: 'Creating beautiful, intuitive user interfaces',
  },
  {
    icon: Rocket,
    title: 'Performance',
    description: 'Optimizing for speed and efficiency',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Working effectively in team environments',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 px-4" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-violet-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Passionate Developer & Designer
              </h3>
              <p className="text-slate-300 text-lg mb-6 leading-relaxed">
              </p>
              <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                Motivated and detail-oriented Full Stack Developer with hands-on experience in building scalable web applications using React.js, Node.js, Express.js, and MongoDB.
                Skilled in AWS, Docker, Kubernetes, and CI/CD practices, with a strong focus on clean architecture and secure development.Passionate about solving real-world problems through technology and continuously learning emerging tools and cloud solutions.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                With experience across healthcare, education, and enterprise-level support environments, I have developed a strong understanding of building secure, performance-driven, and user-centric applications.
                I am comfortable working in collaborative teams as well as independently, contributing to system design, API development, cloud deployment, and infrastructure automation.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500/20 to-violet-500/20 border border-blue-500/30">
                  <span className="text-2xl font-bold text-white">5+</span>
                  <p className="text-sm text-slate-300">Years Experience</p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-500/20 to-emerald-500/20 border border-violet-500/30">
                  <span className="text-2xl font-bold text-white">50+</span>
                  <p className="text-sm text-slate-300">Projects Completed</p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-emerald-500/30">
                  <span className="text-2xl font-bold text-white">30+</span>
                  <p className="text-sm text-slate-300">Happy Clients</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Features */}
          {/* Right Column - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={
              isInView
                ? { opacity: 1, scale: 1, rotate: 0 }
                : { opacity: 0, scale: 0.8, rotate: -5 }
            }
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">

              {/* Glowing Animated Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-500 blur-xl opacity-40"
              />

              {/* Profile Image */}
              <motion.img
                src={profilePic}
                alt="Profile"
                className="relative w-72 h-72 md:w-80 md:h-80 object-cover rounded-full border-4 border-slate-700 shadow-2xl"
                whileHover={{ scale: 1.05 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              />
            </div>
          </motion.div>


          

        </div>
      </div>
    </section>
  );
}
