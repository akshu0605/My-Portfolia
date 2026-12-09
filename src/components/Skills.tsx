import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import {
  Brain,
  Palette,
  Code,
  Server,
  Database,
  Cloud,
  Cpu,
  Terminal,
  Sparkles,
  Layers,
  GitBranch,
  Wrench,
} from 'lucide-react';
import { Badge } from './ui/badge';

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const technicalSkills = [
    {
      icon: Terminal,
      name: 'Programming',
      description: 'Core languages for systems, DSA, and application development',
      items: ['C', 'C++', 'Java', 'Python', 'JavaScript'],
      color: 'from-primary to-cyan-500',
    },
    {
      icon: Cpu,
      name: 'Core CS',
      description: 'Strong computer science fundamentals and engineering principles',
      items: [
        'Object-Oriented Programming',
        'DSA',
        'DAA',
        'DBMS',
        'Operating Systems',
        'Computer Networks',
        'Software Engineering',
      ],
      color: 'from-blue-500 to-primary',
    },
    {
      icon: Code,
      name: 'Web Frontend',
      description: 'Responsive, accessible, and modern web interfaces',
      items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Responsive Design'],
      color: 'from-cyan-500 to-indigo-500',
    },
    {
      icon: Server,
      name: 'Backend & APIs',
      description: 'RESTful services, authentication, and server-side logic',
      items: ['Node.js', 'Express.js', 'REST APIs', 'OAuth 2.0 (Google)', 'JWT'],
      color: 'from-secondary to-amber-500',
    },
    {
      icon: Database,
      name: 'Databases',
      description: 'Relational and NoSQL data modeling and persistence',
      items: ['PostgreSQL', 'MongoDB', 'Supabase'],
      color: 'from-emerald-500 to-primary',
    },
    {
      icon: Cloud,
      name: 'Cloud & Tools',
      description: 'Cloud platforms, version control, and API testing workflows',
      items: ['AWS', 'Oracle Cloud Infrastructure', 'Git', 'GitHub', 'Postman'],
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Brain,
      name: 'AI / ML',
      description: 'Model training, computer vision, NLP, and generative AI',
      items: ['Machine Learning', 'Deep Learning (CNN)', 'Generative AI', 'NLP', 'Google Colab'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Palette,
      name: 'Design',
      description: 'User-centered design, wireframing, and interactive prototypes',
      items: ['UI/UX Design', 'Figma', 'Wireframing', 'Prototyping'],
      color: 'from-pink-500 to-secondary',
    },
  ];

  const currentlyLearning = [
    {
      icon: Layers,
      name: '.NET Ecosystem',
      items: ['C#', '.NET Core', 'ASP.NET Core', 'MVC', 'Web API', 'Blazor'],
      color: 'from-purple-500 to-indigo-600',
    },
    {
      icon: Database,
      name: 'SQL Server & Tuning',
      items: [
        'Microsoft SQL Server',
        'T-SQL',
        'Stored Procedures',
        'CTEs',
        'Indexing',
        'Query Optimization',
      ],
      color: 'from-primary to-cyan-500',
    },
    {
      icon: Wrench,
      name: 'Architecture & Design',
      items: ['SOLID Principles', 'Design Patterns', 'Microservices'],
      color: 'from-secondary to-orange-500',
    },
    {
      icon: GitBranch,
      name: 'DevOps & Process',
      items: ['Docker', 'Kubernetes', 'CI/CD', 'Agile/Scrum'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Sparkles,
      name: 'Web & AI Tools',
      items: ['Bootstrap', 'jQuery', 'AI-assisted coding (GitHub Copilot)'],
      color: 'from-emerald-500 to-teal-500',
    },
  ];

  return (
    <section id="skills" ref={ref} className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Skills &amp; Expertise
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Technical skills across software engineering, full-stack web development, AI/ML, databases, cloud, and UI/UX design
          </p>
        </motion.div>

        {/* Core Technical Skills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {technicalSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.3, ease: 'easeOut' },
              }}
              className="perspective-1000 group"
            >
              <div className="relative glass rounded-3xl p-6 h-full preserve-3d transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(20,184,166,0.18)] overflow-hidden flex flex-col">
                {/* Animated gradient background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Icon container */}
                <div className="relative z-10 flex items-center gap-4 mb-4">
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${skill.color} shadow-lg flex-shrink-0`}
                  >
                    <skill.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{skill.name}</h3>
                </div>

                {/* Description */}
                <p className="relative z-10 text-sm text-foreground/70 mb-4 leading-relaxed">
                  {skill.description}
                </p>

                {/* Skill Badges */}
                <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
                  {skill.items.map((item) => (
                    <Badge
                      key={item}
                      variant="secondary"
                      className="bg-muted/80 text-foreground/90 hover:bg-primary hover:text-white transition-colors duration-200 text-xs"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>

                {/* Bottom accent line */}
                <div
                  className={`absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r ${skill.color} group-hover:w-full transition-all duration-500`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Currently Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-16"
        >
          <div className="text-center mb-10">
            <Badge
              variant="outline"
              className="border-secondary/50 text-secondary mb-3 px-4 py-1 text-sm"
            >
              Currently Learning
            </Badge>
            <h3 className="text-2xl sm:text-3xl font-semibold text-foreground">
              .NET, Enterprise Databases &amp; DevOps Stack
            </h3>
            <p className="text-foreground/70 mt-2 max-w-2xl mx-auto">
              Actively building expertise in C#, ASP.NET Core, SQL Server, architecture patterns, and modern DevOps workflows
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {currentlyLearning.map((group, index) => (
              <motion.div
                key={group.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.08 }}
                whileHover={{ y: -5 }}
                className="glass rounded-2xl p-6 border border-border hover:border-secondary/40 transition-all duration-300 relative overflow-hidden group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${group.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <group.icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground">{group.name}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="border-secondary/30 bg-secondary/10 text-foreground/90 text-xs"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-14 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm rounded-2xl px-8 py-4 border border-primary/20">
            <p className="text-foreground/80">
              <span className="font-semibold text-primary">Always learning</span> — bridging strong CS fundamentals with modern full-stack, AI/ML, and .NET engineering
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
