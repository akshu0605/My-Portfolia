import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { GraduationCap, School, Trophy, Code2 } from 'lucide-react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const cards = [
    {
      icon: GraduationCap,
      title: 'Current Education',
      description: 'Final-year B.Tech Computer Science and Engineering (AI/ML) student at VIT-AP University (Fourth Year, First Semester).',
      color: 'from-primary to-primary/50',
    },
    {
      icon: School,
      title: 'Academic & CS Foundation',
      description: 'Academic foundation from HIM Academy Public School, grounded in OOP, DSA, DAA, DBMS, Operating Systems, and Computer Networks.',
      color: 'from-secondary to-secondary/50',
    },
    {
      icon: Trophy,
      title: 'Sports & Leadership',
      description: 'National-level badminton player and Tech Team Head at CodeChef Campus Chapter, driving coding events and teamwork.',
      color: 'from-primary to-secondary',
    },
    {
      icon: Code2,
      title: 'Career Interests',
      description: 'Seeking a fresher Software Engineer role; building web apps, REST APIs, and AI/ML projects while learning C#, ASP.NET Core, and SQL Server.',
      color: 'from-secondary to-primary',
    },
  ];

  return (
    <section id="about" ref={ref} className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Final-year B.Tech CSE (AI/ML) student at VIT-AP University combining CS fundamentals, full-stack &amp; AI/ML project experience, and athletic discipline
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, rotateY: 5 }}
              className="relative group perspective-1000"
            >
              <div className="relative bg-card border border-border rounded-2xl p-8 overflow-hidden preserve-3d transition-all duration-300 group-hover:border-primary/50">
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${card.color} mb-4`}
                >
                  <card.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl mb-3 text-foreground">{card.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{card.description}</p>

                {/* Hover effect line */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bio section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative"
        >
          <div className="bg-gradient-to-br from-card to-card/50 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-border relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
            <div className="relative z-10">
              <h3 className="text-3xl mb-6 text-center">Professional Summary &amp; Journey</h3>
              <div className="space-y-6 text-foreground/80 max-w-4xl mx-auto">
                <p className="leading-relaxed">
                  I am a final-year B.Tech Computer Science and Engineering (AI and Machine Learning) student at VIT-AP University, currently in my Fourth Year, First Semester, seeking a fresher Software Engineer role. My journey began at HIM Academy Public School, where I built both academic discipline and a competitive mindset as a national-level badminton player.
                </p>
                <p className="leading-relaxed">
                  Grounded in OOP, DSA, DAA, DBMS, Operating Systems, Computer Networks, and Software Engineering, I have hands-on project experience building full-stack web applications, REST APIs, and relational and NoSQL databases (PostgreSQL, MongoDB, Supabase), alongside AI/ML systems using CNNs, NLP, and Generative AI, and real-world UI/UX design from my six-month paid internship at Design House.
                </p>
                <p className="leading-relaxed">
                  Currently, I am learning C#, .NET Core, ASP.NET Core (MVC, Web API, Blazor), and Microsoft SQL Server (T-SQL, Stored Procedures, CTEs, Indexing, Query Optimization) along with SOLID principles, Design Patterns, Microservices, Docker, Kubernetes, and CI/CD to build a career in .NET development.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
