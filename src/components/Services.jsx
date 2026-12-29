import { useState } from "react";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, socials } from "./shared";

const areas = [
  {
    title: "Full-stack development",
    body: "A student can meet every individual deadline and still have too much work in a single week. I built DeadlineX to put assignments from different courses on one calendar. A workload heatmap shows when several courses compete for the same study hours.",
    link: "Explore DeadlineX",
    repo: "LMS_Workload_Deadline_Planner",
    tools: "Next.js · TypeScript · FastAPI · PostgreSQL",
  },
  {
    title: "APIs & testing",
    body: "Students and instructors need different views of the same course. In DeadlineX, the API checks which sections each person can access before returning workload data. I test those rules against a temporary PostgreSQL database and use Playwright to walk through the app as different users.",
    link: "See the test setup",
    repo: "LMS_Workload_Deadline_Planner#tests",
    tools: "SQLAlchemy · pytest · Playwright · Docker Compose",
  },
  {
    title: "Machine learning",
    body: "Freight rates change with the season, so I trained on earlier months and evaluated on later ones. I combined two CatBoost regressors that penalize pricing errors differently. The interactive estimator lets you change the cargo weight and market conditions to see where the models disagree.",
    link: "Try the freight estimator",
    href: "#ml",
    tools: "CatBoost · Regression · Time-based validation",
  },
  {
    title: "Model evaluation",
    body: "In a dataset of 6.36 million payments, only 0.13% were fraudulent. Two models tied at 99.97% accuracy. Adding a neural network raised fraud recall from 78.58% to 81.64%, while precision fell from 97.95% to 96.40%. That trade-off matters to the people reviewing flagged payments.",
    link: "Read the evaluation report",
    repo: "Online_Payments_Fraud_Detection/blob/main/execution_report.md",
    tools: "scikit-learn · Random forest · Neural networks",
  },
  {
    title: "Language & retrieval",
    body: "When someone asks how two Samsung phones compare, the answer depends on the exact models. I turned phone specifications into searchable records. FAISS retrieves the closest matches, and FLAN-T5 uses those records to answer the question.",
    link: "Explore the phone assistant",
    repo: "Chat_Assistance_Samsung",
    tools: "Sentence Transformers · FAISS · Hugging Face",
  },
  {
    title: "Network security",
    body: "My ongoing thesis asks how intrusion detectors can adapt when traffic patterns change across connected devices. I’m studying how artificial immune systems could recognize unusual behavior and how reinforcement learning could adjust the detector’s response in IoT and fog networks.",
    link: "Read my research overview",
    href: socials.GitHub,
    tools: "Thesis in progress · Intrusion detection · IoT",
  },
];

export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="wrap max-w-4xl py-32">
      <Reveal>
        <h2 className="heading text-center mb-16">
          Development &<br />
          <span className="stroke">Research</span>
        </h2>
      </Reveal>
      {areas.map(({ title, body, tools, repo, link, href }, i) => {
        const expanded = open === i;
        return (
          <Reveal
            key={title}
            index={i}
            className="border-t last:border-b border-white/10"
          >
            <h3>
              <button
                className="flex items-center gap-3 sm:gap-8 w-full py-7 text-lg text-left sm:text-3xl uppercase font-bold tracking-tight hover:text-mint aria-expanded:text-mint"
                onClick={() => setOpen(expanded ? null : i)}
                aria-expanded={expanded}
                aria-controls={"area-" + i}
              >
                <span className="label">0{i + 1}</span>
                {title}
                <span className="ml-auto">
                  {expanded ? <Minus /> : <Plus />}
                </span>
              </button>
            </h3>
            <div id={"area-" + i}>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 sm:pl-14 max-w-3xl">
                      <p className="text-gray-300">{body}</p>
                      <p className="text-sm mt-4">{tools}</p>
                      <a
                        className="inline-flex gap-2 items-center font-semibold mt-5 text-mint hover:text-white"
                        href={repo ? socials.GitHub + "/" + repo : href}
                      >
                        {link}
                        <ArrowUpRight size={17} />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        );
      })}
    </section>
  );
}
