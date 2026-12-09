import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, Trophy, Cloud, Sparkles, Medal, Cpu, Code2 } from 'lucide-react';
import { Badge } from './ui/badge';

export function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const achievements = [
    {
      icon: Trophy,
      title: '9th Position — National-Level Hackathon',
      issuer: 'BITS Pilani (Goa Campus)',
      badge: 'National Hackathon',
      description:
        'Secured 9th position among competing teams nationwide in a national-level hackathon at BITS Pilani.',
      color: 'from-yellow-500 to-amber-500',
    },
    {
      icon: Medal,
      title: 'Smart India Hackathon — Round 3',
      issuer: 'Smart India Hackathon (SIH)',
      badge: 'Progressed to Round 3',
      description:
        'Progressed to Round 3 of the Smart India Hackathon, tackling real-world student mental health challenges with Samatva.',
      color: 'from-primary to-cyan-500',
    },
    {
      icon: Cpu,
      title: 'Top 5 — External Engineering Expo',
      issuer: 'External Engineering Expo',
      badge: 'Top 5 Rank',
      description:
        'Project "Predictive Maintenance of Generators and Industrial Motors" ranked in the Top 5 at the External Engineering Expo.',
      color: 'from-secondary to-orange-500',
    },
    {
      icon: Award,
      title: 'Selected — Internal Engineering Expo',
      issuer: 'VIT-AP University',
      badge: 'Official Selection',
      description:
        'Project selected for exhibition at the Internal Engineering Expo hosted by VIT-AP University.',
      color: 'from-purple-500 to-indigo-500',
    },
  ];

  const certifications = [
    {
      icon: Cloud,
      title: 'AWS Certification',
      issuer: 'Amazon Web Services (AWS)',
      description:
        'Certified in AWS cloud computing fundamentals, core cloud services, and infrastructure concepts.',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: Cloud,
      title: 'Oracle Cloud Infrastructure',
      issuer: 'Oracle',
      description:
        'Certified in cloud infrastructure, services, and deployment concepts on the Oracle Cloud platform.',
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: Sparkles,
      title: 'Oracle Generative AI',
      issuer: 'Oracle',
      description:
        'Certified in Oracle Generative AI concepts, foundational models, and applied AI workflows.',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section
      id="certifications"
      ref={ref}
      className="py-20 lg:py-32 relative overflow-hidden bg-gradient-to-b from-transparent via-secondary/5 to-transparent"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
            Achievements &amp; Certifications
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Hackathon rankings, engineering expo selections, and industry cloud &amp; AI certifications
          </p>
        </motion.div>

        {/* Achievements Subsection */}
        <div className="mb-16 max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Trophy className="w-6 h-6 text-secondary" />
            <h3 className="text-2xl sm:text-3xl font-semibold text-foreground">
              Hackathons &amp; Engineering Expos
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="perspective-1000 group"
              >
                <div className="relative glass rounded-3xl p-8 h-full overflow-hidden preserve-3d hover:shadow-2xl transition-all duration-300">
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-5`} />

                  <div className="relative z-10 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg flex-shrink-0`}
                      >
                        <item.icon className="w-7 h-7 text-white" />
                      </div>
                      <Badge variant="default" className={`bg-gradient-to-r ${item.color} text-white border-0`}>
                        {item.badge}
                      </Badge>
                    </div>

                    <div>
                      <h4 className="text-xl font-semibold text-foreground mb-1">{item.title}</h4>
                      <Badge variant="outline" className="border-primary/50 text-primary text-xs">
                        {item.issuer}
                      </Badge>
                    </div>

                    <p className="text-foreground/70 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Subsection */}
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Award className="w-6 h-6 text-primary" />
            <h3 className="text-2xl sm:text-3xl font-semibold text-foreground">
              Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="perspective-1000 group"
              >
                <div className="relative glass rounded-3xl p-8 h-full overflow-hidden preserve-3d hover:shadow-2xl transition-all duration-300">
                  <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-5`} />

                  <div className="relative z-10 space-y-4">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="inline-flex"
                    >
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center shadow-lg`}
                      >
                        <cert.icon className="w-9 h-9 text-white" />
                      </div>
                    </motion.div>

                    <div>
                      <h4 className="text-2xl font-semibold mb-2">{cert.title}</h4>
                      <Badge variant="outline" className="border-primary text-primary">
                        {cert.issuer}
                      </Badge>
                    </div>

                    <p className="text-foreground/70 leading-relaxed text-sm">
                      {cert.description}
                    </p>
                  </div>

                  {/* Verified badge */}
                  <div className="absolute top-4 right-4">
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${cert.color} flex items-center justify-center shadow-lg`}
                    >
                      <Award className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
            <Code2 className="w-5 h-5 text-primary" />
            <span className="text-foreground/70">Continuously learning and achieving new milestones</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
