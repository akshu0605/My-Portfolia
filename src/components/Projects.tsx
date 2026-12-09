import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import {
  Github,
  ExternalLink,
  Wallet,
  HeartPulse,
  GraduationCap,
  Brain,
  Utensils,
  Droplets,
  ScanEye,
  Check,
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ProjectItem {
  title: string;
  scope: string;
  description: string;
  features: string[];
  tech: string[];
  github?: string;
  demo?: string;
  gradient: string;
  icon: typeof Wallet;
}

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects: ProjectItem[] = [
    {
      title: 'FinMax',
      scope: 'Capstone Project',
      description:
        'Personal finance platform covering financial tracking, budgeting, expense management, and analytics with intuitive visualizations.',
      features: [
        'Financial tracking and expense management',
        'Budget planning and goal tracking',
        'Interactive personal finance analytics',
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
      github: 'https://github.com/akshu0605/FinMax',
      demo: 'https://finmax-five.vercel.app/',
      gradient: 'from-primary to-cyan-500',
      icon: Wallet,
    },
    {
      title: 'HealthLink',
      scope: 'Healthcare Interoperability & UI/UX',
      description:
        'Centralized healthcare platform storing patient records under a Unique Patient ID for secure sharing across government and private hospitals.',
      features: [
        'Unique Patient ID for centralized patient records',
        'AES-256 encryption for data security',
        'FHIR/HL7-based interoperability concepts & healthcare UI/UX',
      ],
      tech: ['AES-256 Encryption', 'FHIR / HL7', 'Healthcare UI/UX', 'Unique Patient ID'],
      gradient: 'from-emerald-500 to-teal-600',
      icon: HeartPulse,
    },
    {
      title: 'Student Performance Prediction',
      scope: 'ML System & Full-Stack Integration',
      description:
        'Machine learning system with a React frontend, Figma-designed UI, and backend integration using models trained on CSV/Kaggle datasets.',
      features: [
        'ML models trained on CSV/Kaggle datasets in Google Colab',
        'Figma-designed UI built with React frontend',
        'Backend integration for prediction workflows',
      ],
      tech: ['Machine Learning', 'Google Colab', 'React', 'Figma', 'Backend Integration'],
      gradient: 'from-blue-500 to-indigo-600',
      icon: GraduationCap,
    },
    {
      title: 'Samatva',
      scope: 'Mental Health Platform (SIH Project)',
      description:
        'Student mental health platform offering mental health analysis, counsellor connection, awareness sessions, interactive games, and a self-rating scale.',
      features: [
        'Mental health analysis and self-rating scale',
        'Counsellor connection and awareness sessions',
        'Interactive mindfulness games and support tools',
      ],
      tech: ['React', 'Node.js', 'MongoDB', 'WebRTC'],
      github: 'https://github.com/dedsec-a/SIH-Project',
      gradient: 'from-purple-500 to-indigo-600',
      icon: Brain,
    },
    {
      title: 'NutriMax',
      scope: 'Nutrition & Diet Tracking',
      description:
        'Nutrition tracker tailored for Indian diets with calorie and macronutrient logging, food recognition, and personalized meal suggestions.',
      features: [
        'Calorie and macro logging for Indian diets',
        'Food recognition support',
        'Personalized meal suggestions',
      ],
      tech: ['Food Recognition', 'Calorie & Macro Logging', 'Meal Suggestions', 'Indian Diets'],
      gradient: 'from-secondary to-amber-500',
      icon: Utensils,
    },
    {
      title: 'SipMax',
      scope: 'Smart Hydration App',
      description:
        'Hydration tracking application that combines live weather data and step tracking to suggest personalized daily water intake.',
      features: [
        'Weather-data-driven hydration adjustment',
        'Step tracking integration',
        'Personalized daily water intake suggestions',
      ],
      tech: ['Weather Data', 'Step Tracking', 'Hydration Analytics'],
      gradient: 'from-cyan-500 to-blue-500',
      icon: Droplets,
    },
    {
      title: 'Dog Breed Classification',
      scope: 'Deep Learning / Computer Vision',
      description:
        'Automated image classification system built using Convolutional Neural Networks (CNNs) to identify dog breeds from images.',
      features: [
        'Convolutional Neural Network (CNN) model',
        'Multi-class dog breed image classification',
      ],
      tech: ['Deep Learning', 'CNN', 'Image Classification', 'Python'],
      gradient: 'from-pink-500 to-rose-600',
      icon: ScanEye,
    },
  ];

  return (
    <section id="projects" ref={ref} className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Full-stack web applications, healthcare &amp; fintech platforms, UI/UX implementations, and AI/ML systems
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="perspective-1000 group"
            >
              <motion.div
                whileHover={{
                  rotateY: hoveredIndex === index ? 3 : 0,
                  rotateX: hoveredIndex === index ? -3 : 0,
                  scale: 1.02,
                }}
                transition={{ duration: 0.3 }}
                className="relative glass rounded-2xl overflow-hidden h-full preserve-3d shadow-xl flex flex-col"
              >
                {/* Gradient header */}
                <div className={`h-36 bg-gradient-to-br ${project.gradient} relative overflow-hidden flex-shrink-0`}>
                  <motion.div
                    animate={{
                      scale: hoveredIndex === index ? 1.15 : 1,
                      rotate: hoveredIndex === index ? 8 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 opacity-30"
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.15),transparent)]" />
                  </motion.div>

                  <div className="absolute top-3 left-3 z-10">
                    <Badge variant="default" className="bg-black/35 backdrop-blur-md text-white border-white/20 text-xs">
                      {project.scope}
                    </Badge>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{
                        scale: hoveredIndex === index ? 1.15 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <project.icon className="w-14 h-14 text-white/85" />
                    </motion.div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4 flex-1 flex flex-col">
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground mb-2">{project.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Key Features */}
                  <ul className="space-y-1.5 text-xs text-foreground/80">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1 mt-auto">
                    {project.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-muted hover:bg-primary hover:text-white transition-colors duration-200 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Action buttons */}
                  {(project.github || project.demo) && (
                    <div className="flex gap-3 pt-3">
                      {project.github && (
                        <Button
                          onClick={() => window.open(project.github, '_blank')}
                          variant="outline"
                          className="flex-1 border-primary text-primary hover:bg-primary hover:text-white group/btn"
                        >
                          <Github className="mr-2 h-4 w-4 group-hover/btn:rotate-12 transition-transform" />
                          Code
                        </Button>
                      )}
                      {project.demo && (
                        <Button
                          onClick={() => window.open(project.demo, '_blank')}
                          className="flex-1 bg-primary hover:bg-primary/90 text-white group/btn"
                        >
                          <ExternalLink className="mr-2 h-4 w-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                          Demo
                        </Button>
                      )}
                    </div>
                  )}
                </div>

                {/* Hover effect border */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  className={`absolute inset-0 border-2 border-transparent bg-gradient-to-r ${project.gradient} rounded-2xl -z-10 blur-sm`}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View more section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button
            onClick={() => window.open('https://github.com/akshu0605', '_blank')}
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-6 text-lg group"
          >
            <Github className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
            View All Repositories on GitHub
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
