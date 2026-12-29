import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { socials, Reveal } from "./shared";

import ProjectCover from "./ProjectCover";
import RepositoryList from "./RepositoryList";
import repos from "../data/repos.json";
const projects = [
  {
    repo: "LMS_Workload_Deadline_Planner",
    title: "DeadlineX",
    category: "Full-stack application",
    description:
      "Students can import coursework, spot overloaded weeks on a heatmap and get early warnings when deadlines collide.",
    tags: ["Next.js", "FastAPI", "PostgreSQL"],
  },
  {
    repo: "Gallery_Manager",
    title: "Gallery Manager",
    category: "Image management",
    description:
      "I built a Django gallery where users can upload, organize and update their images in one place.",
    tags: ["Django", "Python", "MySQL"],
  },
  {
    repo: "Chat_Assistance_Samsung",
    title: "Samsung Phone Assistant",
    category: "Conversational AI",
    description:
      "Ask about a phone or compare two models. The assistant retrieves relevant specifications with vector search before generating an answer.",
    tags: ["FastAPI", "SQLAlchemy", "Hugging Face"],
  },
];
export default function RecentWorks() {
  const [activeIdx, setActive] = useState(0);
  const [modal, setModal] = useState(false);
  const current = projects[activeIdx];
  return (
    <section id="work" className="wrap py-32">
      <Reveal className="flex flex-wrap gap-6 items-center justify-between mb-16">
        <h2 className="heading">Featured Work</h2>
        <button
          className="btn border border-white/20 hover:border-mint"
          onClick={() => setModal(true)}
        >
          View All Projects ({repos.length}) <ArrowUpRight size={18} />
        </button>
      </Reveal>
      <div className="grid lg:grid-cols-12 items-start gap-10 lg:gap-20">
        <Reveal className="lg:col-span-7">
          <div className="relative h-[340px] sm:h-[450px] md:h-[480px] [perspective:1100px]">
            {projects.map(({ repo, title }, i) => {
              const diff = (i - activeIdx + projects.length) % projects.length;
              return (
                <motion.button
                  key={repo}
                  aria-label={diff ? "Show " + title : "Next project"}
                  className="absolute inset-x-0 top-0 bottom-16 rounded-3xl overflow-hidden border border-white/20 bg-surface shadow-2xl"
                  style={{ zIndex: projects.length - diff }}
                  initial={false}
                  animate={{
                    scale: 1 - diff * 0.05,
                    rotateX: diff * 2,
                    y: diff * 35,
                  }}
                  transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                  onClick={() =>
                    setActive(diff ? i : (i + 1) % projects.length)
                  }
                >
                  <ProjectCover index={i} />
                </motion.button>
              );
            })}
          </div>
          <div className="flex justify-center mt-3">
            {projects.map(({ title }, i) => (
              <button
                key={title}
                aria-label={"Select " + title}
                aria-pressed={i === activeIdx}
                className="p-3"
                onClick={() => setActive(i)}
              >
                <span
                  className={
                    "block w-2.5 h-2.5 rounded-full " +
                    (i === activeIdx ? "bg-mint" : "bg-white/30")
                  }
                />
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal className="lg:col-span-5" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.repo}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
            >
              <span className="label">{current.category}</span>
              <h3 className="font-bold text-5xl tracking-tighter my-6">
                {current.title}
              </h3>
              <p>{current.description}</p>
              <div className="flex flex-wrap gap-2 my-8">
                {current.tags.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                className="btn bg-mint text-black hover:bg-white"
                href={socials.GitHub + "/" + current.repo}
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub <ArrowUpRight size={18} />
              </a>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
      {modal && <RepositoryList close={() => setModal(false)} />}
    </section>
  );
}
