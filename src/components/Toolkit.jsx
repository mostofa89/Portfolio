import { useState } from "react";
import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Code2,
  Database,
  Layers3,
  Server,
  Workflow,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, socials } from "./shared";

const groups = [
  {
    name: "Machine learning",
    icon: BrainCircuit,
    tools: [
      "Python",
      "PyTorch",
      "scikit-learn",
      "CatBoost",
      "XGBoost",
      "Regression",
      "Classification",
      "Neural networks",
      "Feature engineering",
      "Cross-validation",
      "Class imbalance",
    ],
    project: "Freight rate prediction",
    repo: "freight-rate-prediction",
  },
  {
    name: "NLP & retrieval",
    icon: Workflow,
    tools: [
      "Hugging Face Transformers",
      "Sentence Transformers",
      "FAISS",
      "RAG",
      "FLAN-T5",
      "Vector search",
      "TF-IDF",
      "Truncated SVD",
      "Beautiful Soup",
    ],
    project: "Samsung Phone Assistant",
    repo: "Chat_Assistance_Samsung",
  },
  {
    name: "Data analysis",
    icon: ChartNoAxesCombined,
    tools: [
      "NumPy",
      "pandas",
      "SciPy",
      "Matplotlib",
      "Seaborn",
      "Jupyter",
      "Google Colab",
      "Data cleaning",
      "Exploratory analysis",
      "Data visualization",
    ],
    project: "Traffic risk analysis",
    repo: "TrafficCongestionRiskZones",
  },
  {
    name: "Frontend",
    icon: Layers3,
    tools: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Bootstrap",
      "Framer Motion",
      "Vite",
      "TanStack Query",
      "Recharts",
      "Radix UI",
      "FullCalendar",
    ],
    project: "DeadlineX frontend",
    repo: "LMS_Workload_Deadline_Planner/tree/main/frontend",
  },
  {
    name: "APIs & databases",
    icon: Database,
    tools: [
      "Django",
      "Django REST Framework",
      "FastAPI",
      "REST APIs",
      "JWT",
      "SQL",
      "SQLAlchemy",
      "Alembic",
      "Pydantic",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Redis",
      "MongoDB",
      "MariaDB",
    ],
    project: "DeadlineX backend",
    repo: "LMS_Workload_Deadline_Planner/tree/main/backend",
  },
  {
    name: "Cloud & delivery",
    icon: Server,
    tools: [
      "AWS S3",
      "Boto3",
      "Docker",
      "Docker Compose",
      "Linux",
      "Nginx",
      "Git",
      "GitHub Actions",
      "GitHub Pages",
      "Render",
      "Gunicorn",
      "Uvicorn",
    ],
    project: "AWS S3 practice",
    repo: "AWS_Basics",
  },
  {
    name: "Testing & tools",
    icon: ShieldCheck,
    tools: [
      "pytest",
      "Vitest",
      "Playwright",
      "Testing Library",
      "ESLint",
      "Postman",
      "VS Code",
      "GitHub",
    ],
    project: "DeadlineX tests",
    repo: "LMS_Workload_Deadline_Planner#tests",
  },
  {
    name: "Foundations",
    icon: Code2,
    tools: [
      "Java",
      "Python",
      "Object-oriented programming",
      "Data structures",
      "Algorithms",
      "Recursion",
      "Binary trees",
      "Linked lists",
    ],
    project: "Data structures",
    repo: "Data_Structues",
  },
];

export default function Toolkit() {
  const [active, setActive] = useState(0);
  const group = groups[active];
  return (
    <Reveal
      id="toolkit"
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-5 sm:p-9"
    >
      <h3 className="font-bold text-3xl tracking-tight mb-6">My Toolkit</h3>
      <div
        role="group"
        aria-label="Toolkit categories"
        className="grid sm:grid-cols-2 gap-2"
      >
        {groups.map(({ name, icon: Icon }, i) => (
          <button
            key={name}
            aria-pressed={active === i}
            aria-controls="skills-list"
            onClick={() => setActive(i)}
            className="flex text-left items-center gap-2 rounded-xl py-3 px-3 text-sm font-medium text-gray-300 bg-black/20 hover:text-mint aria-pressed:bg-mint aria-pressed:text-black"
          >
            <Icon size={16} className="shrink-0" />
            {name}
          </button>
        ))}
      </div>
      <div
        id="skills-list"
        aria-live="polite"
        className="mt-6 border-t border-white/10 pt-6"
      >
        <motion.ul
          key={group.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="flex flex-wrap gap-2"
        >
          {group.tools.map((tool) => (
            <li
              key={tool}
              className="pill px-3 py-1.5 transition-colors hover:border-mint hover:text-mint hover:shadow-[0_0_15px_rgba(0,223,143,.3)]"
            >
              {tool}
            </li>
          ))}
        </motion.ul>
        <a
          className="mt-6 inline-flex items-center gap-2 text-mint hover:text-white text-sm font-semibold"
          href={socials.GitHub + "/" + group.repo}
          target="_blank"
          rel="noreferrer"
        >
          {group.project} <ArrowUpRight size={16} />
        </a>
      </div>
    </Reveal>
  );
}
