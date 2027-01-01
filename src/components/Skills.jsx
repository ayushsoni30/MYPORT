import { motion } from 'framer-motion'

const STACK_CATEGORIES = [
  {
    title: 'AI & GenAI',
    skills: ['LangChain', 'RAG', 'LLMs', 'AI Agents', 'Tool Calling', 'Prompt Engineering'],
  },
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Backend',
    skills: ['FastAPI', 'Node.js', 'Express.js'],
  },
  {
    title: 'Frontend',
    skills: ['React.js', 'Tailwind CSS'],
  },
  {
    title: 'Database & Caching',
    skills: ['MongoDB', 'MongoDB Atlas', 'Redis', 'Caching'],
  },
  {
    title: 'Authentication & Security',
    skills: ['JWT', 'OAuth 2.0', 'Rate Limiting'],
  },
  {
    title: 'DevOps & Cloud',
    skills: ['Docker', 'Render', 'Vercel', 'CI/CD'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Postman', 'Streamlit', 'Jupyter Notebook'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-b border-line relative">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="eyebrow-label mb-3">
            <span className="eyebrow-marker" />
            <span>05 — SKILLS</span>
          </div>
          <h2 className="display text-4xl md:text-6xl max-w-3xl mb-4">
            The stack I build with.
          </h2>
          <p className="font-sans text-base md:text-lg text-ink-muted max-w-2xl">
            Core languages, frameworks, and GenAI tooling deployed across production LLM workflows,
            API backends, and full-stack web applications.
          </p>
        </div>

        {/* 4-Column Desktop / 2-Column Tablet Hairline Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line">
          {STACK_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`py-8 md:py-10 sm:px-6 lg:[&:nth-child(4n+1)]:pl-0 lg:[&:nth-child(4n)]:pr-0 border-b border-line last:border-b-0 ${
                idx >= 6 ? 'sm:border-b-0' : ''
              } ${idx >= 4 ? 'lg:border-b-0' : ''} ${
                idx % 2 === 1 ? 'sm:border-l' : ''
              } ${idx % 4 !== 0 ? 'lg:border-l' : 'lg:border-l-0'}`}
            >
              <h3 className="display text-xl mb-5">{cat.title}</h3>
              <ul className="space-y-2.5">
                {cat.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-accent shrink-0" />
                    <span className="font-sans text-sm text-ink-muted">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
