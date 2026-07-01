import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

import { FaAws } from "react-icons/fa";
import { IoPrism } from "react-icons/io5";
import {
  SiJavascript,
  SiReact,
  SiFirebase,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiFigma,
  SiGit,
  SiAxios,
} from "react-icons/si";

const skills = [
  // Frontend
  { name: "JavaScript", icon: SiJavascript, category: "Frontend", color: "text-yellow-600 hover:border-yellow-500/20 hover:bg-yellow-50/30" },
  { name: "React", icon: SiReact, category: "Frontend", color: "text-cyan-600 hover:border-cyan-500/20 hover:bg-cyan-50/30" },
  { name: "TypeScript", icon: SiTypescript, category: "Frontend", color: "text-blue-600 hover:border-blue-500/20 hover:bg-blue-50/30" },
  { name: "Next.js", icon: SiNextdotjs, category: "Frontend", color: "text-zinc-900 hover:border-zinc-500/20 hover:bg-zinc-50" },
  { name: "Tailwind CSS", icon: SiTailwindcss, category: "Frontend", color: "text-sky-600 hover:border-sky-500/20 hover:bg-sky-50/30" },

  // Backend
  { name: "Node.js", icon: SiNodedotjs, category: "Backend", color: "text-green-600 hover:border-green-500/20 hover:bg-green-50/30" },
  { name: "Express.js", icon: SiExpress, category: "Backend", color: "text-zinc-600 hover:border-zinc-400/20 hover:bg-zinc-50" },
  { name: "Firebase", icon: SiFirebase, category: "Backend", color: "text-orange-600 hover:border-orange-500/20 hover:bg-orange-50/30" },

  // Database
  { name: "MongoDB", icon: SiMongodb, category: "Database", color: "text-emerald-600 hover:border-emerald-500/20 hover:bg-emerald-50/30" },
  { name: "PostgreSQL", icon: SiPostgresql, category: "Database", color: "text-blue-700 hover:border-blue-500/20 hover:bg-blue-50/30" },
  { name: "Prisma", icon: IoPrism, category: "Database", color: "text-violet-600 hover:border-violet-500/20 hover:bg-violet-50/30" },

  // Tools
  { name: "Git", icon: SiGit, category: "Tools", color: "text-orange-700 hover:border-orange-500/20 hover:bg-orange-50/30" },
  { name: "Docker", icon: SiDocker, category: "Tools", color: "text-sky-600 hover:border-sky-500/20 hover:bg-sky-50/30" },
  { name: "AWS", icon: FaAws, category: "Tools", color: "text-amber-600 hover:border-amber-500/20 hover:bg-amber-50/30" },
  { name: "Axios", icon: SiAxios, category: "Tools", color: "text-indigo-600 hover:border-indigo-500/20 hover:bg-indigo-50/30" },
  { name: "Figma", icon: SiFigma, category: "Tools", color: "text-pink-600 hover:border-pink-500/20 hover:bg-pink-50/30" },
];

const categories = ["All", "Frontend", "Backend", "Database", "Tools"];

export default function MySkill() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-28 bg-[#FAFAFB] text-zinc-900 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center">
          <span className="text-xs font-semibold text-emerald-700 uppercase tracking-widest bg-emerald-500/10 px-3 py-1.5 rounded-full">
            Skills & Expertise
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-6 tracking-tight text-zinc-900">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Proficiency</span>
          </h2>

          <p className="text-zinc-500 mt-4 max-w-xl mx-auto text-base md:text-lg font-light leading-relaxed">
            Technologies I've worked with throughout my development journey.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center flex-wrap gap-2 mt-12 bg-zinc-200/50 p-1.5 rounded-full max-w-xl mx-auto border border-zinc-300/40 backdrop-blur-sm">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? "bg-zinc-900 text-white shadow-md font-semibold"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 mt-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -4 }}
                  className={`group relative bg-white border border-zinc-200/80 rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg hover:shadow-zinc-200/50 ${skill.color}`}
                >
                  {/* Icon Container */}
                  <div className="w-14 h-14 rounded-xl bg-zinc-50 flex items-center justify-center border border-zinc-200/60 group-hover:bg-white group-hover:border-transparent transition-all duration-300 shadow-sm">
                    <Icon className="text-3xl transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  {/* Name */}
                  <h3 className="mt-4 text-base font-semibold tracking-wide text-zinc-800 transition-colors">
                    {skill.name}
                  </h3>

                  {/* Category Tag */}
                  <span className="mt-1 text-[11px] font-medium text-zinc-400 tracking-wider uppercase">
                    {skill.category}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}