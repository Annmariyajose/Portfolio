import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'Full Stack Developer',
    company: 'https://ziuke.com/',
    period: '2026 - Present',
    description: 'Leading development of enterprise-level web applications, mentoring junior developers, and implementing best practices for scalable architecture.',
    achievements: [
      'Reduced application load time by 60%',
      'Delivered 15+ projects successfully',
      'Led team of 5 developers',
      'Implemented CI/CD pipeline',
    ],
  },
  {
    type: 'work',
    title: 'Sr. Representative Operations',
    company: 'Concentrix',
    period: '2024 - 2025',
    description: 'Delivered multi-platform technical support for Apple ecosystems (iOS, macOS, iCloud), contributed to SAP PS configuration and Linux support, monitored AWS environments using CloudWatch, and earned Top Performer recognition while mentoring team members and demonstrating strong leadership and problem-solving skills.',
    achievements: [
      'Delivered 15+ projects successfully',
      'Increased client satisfaction by 40%',
      'Introduced React best practices',
    ],
  },
  {
    type: 'work',
    title: 'AWS Associate',
    company: 'Sutherland Global Services',
    period: '2021 - 2022',
    description: 'Worked with Amazon, managing ticketing and domain-related operations while designing and automating scalable AWS-based data pipelines using Glue, Lambda, S3, Redshift, Athena, Step Functions, and EventBridge, ensuring efficient ETL processing, monitoring, and analytics.',
    achievements: [
      'Improved mobile responsiveness',
      'Implemented design system',
      'Optimized SEO performance',
    ],
  },
  {
    type: 'education',
    title: 'Bachelor of Computer Science',
    company: 'APJ Abdul Kalam Technological University',
    period: '2017 - 2021',
    description: 'Focused on software engineering, data structures, algorithms, and web development. Graduated with honors.',
    achievements: [
      'GPA: 6.8/10',
      'Dean\'s List all semesters',
      'Computer Science Award',
    ],
  },
];

function TimelineItem({ item, index }: { item: typeof experiences[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`flex gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center`}
    >
      {/* Content */}
      <div className="flex-1">
        <motion.div
          className="bg-slate-800/30 backdrop-blur-sm rounded-3xl p-6 md:p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-start gap-4 mb-4">
            <div className={`p-3 rounded-xl ${
              item.type === 'work'
                ? 'bg-gradient-to-br from-blue-500/20 to-violet-500/20'
                : 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20'
            }`}>
              {item.type === 'work' ? (
                <Briefcase className="w-6 h-6 text-blue-400" />
              ) : (
                <GraduationCap className="w-6 h-6 text-emerald-400" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                {item.title}
              </h3>
              <p className="text-blue-400 font-medium mb-1">{item.company}</p>
              <p className="text-slate-500 text-sm">{item.period}</p>
            </div>
          </div>
          <p className="text-slate-300 mb-4">{item.description}</p>
          <ul className="space-y-2">
            {item.achievements.map((achievement) => (
              <li key={achievement} className="flex items-start gap-2 text-slate-400 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0"></span>
                {achievement}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Timeline Line */}
      <div className="hidden md:flex flex-col items-center flex-shrink-0">
        <div className={`w-4 h-4 rounded-full ${
          item.type === 'work'
            ? 'bg-gradient-to-br from-blue-500 to-violet-500'
            : 'bg-gradient-to-br from-emerald-500 to-teal-500'
        } shadow-lg ${item.type === 'work' ? 'shadow-blue-500/50' : 'shadow-emerald-500/50'}`}></div>
        {index < experiences.length - 1 && (
          <div className="w-0.5 h-full bg-gradient-to-b from-slate-700 to-transparent min-h-[100px]"></div>
        )}
      </div>

      {/* Spacer for alternating layout */}
      <div className="flex-1 hidden md:block"></div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="experience" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Experience & Education
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-violet-500 mx-auto rounded-full"></div>
          <p className="text-slate-400 text-lg mt-6 max-w-2xl mx-auto">
            My professional journey and academic background
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((item, index) => (
            <TimelineItem key={`${item.title}-${index}`} item={item} index={index} />
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Certifications & Awards
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              'AWS Certified Solutions Architect',
              'Google Cloud Professional',
              'Meta Frontend Developer',
            ].map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-4 border border-slate-700/50 text-center hover:border-blue-500/50 transition-all"
              >
                <p className="text-slate-300">{cert}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
