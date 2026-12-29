import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import names from "../skillLogos.json";
import { Infinity as Cycle, Code, Terminal, Layers, Brain, Cloud } from 'lucide-react';

const logos = import.meta.glob('../logos/*.svg', { eager: true, import: 'default' });

export const skillCategories = [
    {
      title: "Languages",
      skills: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML/CSS", "Go", "C+", "R", "VBA", "Salesforce Apex"],
      icon: Code,
      color: "from-blue-400 to-purple-500",
      bgHover: "hover:border-blue-500/50"
    },
    {
      title: "Backend & Data",
      skills: ["GraphQL", "PostgreSQL", "MySQL", "Snowflake", "Databricks", "Apache Kafka", "Apache Spark", "Airflow", "Flink", "Apache Hive", "Metabase"],
      icon: Terminal,
      color: "from-green-400 to-emerald-600",
      bgHover: "hover:border-green-500/50"
    },
    {
      title: "Frameworks & Libraries",
      skills: ["Django", "React.js", "FastAPI", "Flask", "Node.js", "GatsbyJS", "NumPy", "Pandas", "React Bootstrap", "Matplotlib", "Tailwind CSS", "Spring", "Playwright", "Beautiful Soup", "Streamlit"],
      icon: Layers,
      color: "from-violet-400 to-purple-600",
      bgHover: "hover:border-purple-500/50"
    },
    {
      title: "AI & Machine Learning",
      skills: ["Hugging Face Transformers", "vLLM", "PyTorch", "TensorFlow", "scikit-learn", "Claude Code", "Model Context Protocol (MCP)"],
      icon: Brain,
      color: "from-purple-500 to-indigo-600",
      bgHover: "hover:border-purple-500/50"
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS S3", "AWS RDS", "AWS SQS", "CI/CD", "GitHub Actions", "GitLab", "Linux", "Docker", "Kubernetes", "Postman"],
      icon: Cloud,
      color: "from-blue-400 to-emerald-600",
      bgHover: "hover:border-blue-500/50"
    }
  ];
const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 px-6 relative bg-white/[0.02]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Technical <span className="bg-gradient-to-r from-purple-500 to-green-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-white/60 text-center mb-16 max-w-2xl mx-auto">
            Tools I use to build AI applications, data pipelines, and web services
          </p>

          <div className="flex flex-col gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-300 rounded-2xl`}></div>
                
                <div className={`relative bg-white/5 backdrop-blur-sm rounded-2xl p-4 md:p-8 border border-white/10 ${category.bgHover} transition-all h-full`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold">{category.title}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg text-sm font-medium text-white/80 border border-white/10 hover:bg-white/10 transition-all`}
                      >
                        {skill === 'CI/CD' ? <Cycle size={21} /> : (
                          <img className="skill-logo" loading="lazy" width="21" height="21" alt="" src={logos[`../logos/${names[skill]}.svg`]} />
                        )}
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;