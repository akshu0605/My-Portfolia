import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Briefcase, Users, CheckCircle2 } from 'lucide-react';
import { Badge } from './ui/badge';

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const experiences = [
    {
      icon: Briefcase,
      role: 'UI/UX Design Intern',
      organization: 'Design House',
      type: 'Six-Month Paid Internship',
      highlights: [
        'Worked on UI/UX design for real-world project requirements, translating client needs into functional design solutions.',
        'Gained professional experience in teamwork, communication, design thinking, and end-to-end project development.',
      ],
      tags: ['UI/UX Design', 'Design Thinking', 'Client Requirements', 'Prototyping', 'Teamwork'],
      color: 'from-primary to-cyan-500',
    },
    {
      icon: Users,
      role: 'Tech Team Head',
      organization: 'CodeChef Campus Chapter',
      type: 'Campus Technical Leadership',
      highlights: [
        'Led the technical team, driving coding events, competitive programming initiatives, and campus technical activities.',
      ],
      tags: ['Technical Leadership', 'Competitive Programming', 'Coding Events', 'Community Building'],
      color: 'from-secondary to-amber-500',
    },
  ];

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 lg:py-32 relative overflow-hidden bg-gradient-to-b from-transparent via-primary/5 to-transparent"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Experience
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Industry internship experience and technical leadership roles
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="perspective-1000 group"
            >
              <div className="relative glass rounded-3xl p-8 h-full preserve-3d transition-all duration-300 hover:border-primary/40 overflow-hidden flex flex-col">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                <div className="relative z-10 flex items-start gap-4 mb-6">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-lg flex-shrink-0`}
                  >
                    <exp.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-2xl font-semibold text-foreground">{exp.role}</h3>
                    <p className="text-lg text-primary font-medium">{exp.organization}</p>
                    <Badge variant="outline" className="border-secondary/40 text-secondary mt-1">
                      {exp.type}
                    </Badge>
                  </div>
                </div>

                <ul className="relative z-10 space-y-3 mb-6 flex-1">
                  {exp.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-foreground/80 leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative z-10 flex flex-wrap gap-2 pt-2">
                  {exp.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-muted text-foreground/85 text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div
                  className={`absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r ${exp.color} group-hover:w-full transition-all duration-500`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
