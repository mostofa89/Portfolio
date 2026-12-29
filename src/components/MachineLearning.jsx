import FreightEstimator from "./FreightEstimator";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, asset, Dialog, socials } from "./shared";

const studies = [
  {
    image: "freight",
    accent: "#64f4c0",
    repo: "freight-rate-prediction",
    title: "Freight pricing",
    topic: "CatBoost",
    hook: "What’s a mile worth?",
    summary:
      "Two trucks can travel the same distance and earn different rates. I used route, cargo, equipment and season to estimate the price of a load.",
    method:
      "I trained on January through August and tested on September and October. That kept future prices out of training. I averaged two CatBoost models, then raised the estimate by 1%.",
    metric: "Mean absolute percentage error",
    bars: [
      ["First model", 5.32],
      ["Second model", 5.93],
      ["Adjusted blend", 4.95],
    ],
    max: 6,
    takeaway:
      "The adjusted estimate had the lowest average percentage error on this split. New routes and a shift in the market could change that result.",
  },
  {
    image: "traffic",
    accent: "#ffb461",
    repo: "TrafficCongestionRiskZones",
    title: "Crash severity",
    topic: "PyTorch",
    hook: "Which crashes slip through?",
    summary:
      "A neural network classified 94.57% of accident reports correctly. Splitting the score by severity revealed where it struggled.",
    method:
      "I combined road and weather data with written crash reports in a four-class neural network. I tested it on a random split of a 10% sample of the US Accidents dataset.",
    metric: "Recall by recorded severity",
    bars: [
      ["Level 1", 66.5],
      ["Level 2", 98.2],
      ["Level 3", 84.8],
      ["Level 4", 57.5],
    ],
    max: 100,
    takeaway:
      "The model missed over four in ten level 4 cases. It uses information recorded after a crash, so these scores only describe how well it classifies past incidents.",
  },
  {
    image: "fraud",
    accent: "#c4a0ff",
    repo: "Online_Payments_Fraud_Detection",
    title: "Payment fraud",
    topic: "Scikit-learn",
    hook: "When 99.97% is a tie.",
    summary:
      "Only 0.13% of 6.36 million payments were fraudulent. Two models tied on accuracy. I looked at how many fraudulent payments each one caught.",
    method:
      "I used discrepancies in account balances as clues. Logistic regression passed its predictions to a random forest, then a neural network made the final call.",
    metric: "Fraud recall on held-out payments",
    bars: [
      ["Random forest", 78.58],
      ["Three stages", 81.64],
    ],
    max: 100,
    takeaway:
      "The final stage caught about three more frauds per hundred fraudulent payments. Precision fell from 97.95% to 96.40%, so a larger share of alerts needed unnecessary review.",
  },
];

function Findings({ study, close }) {
  const reduce = useReducedMotion();
  return (
    <Dialog title={study.title} close={close}>
      <p>{study.method}</p>
      <div className="my-6 rounded-2xl bg-black/30 p-4 sm:p-6">
        <h4 className="mb-4 font-semibold">{study.metric}</h4>
        {study.bars.map(([label, value]) => (
          <div key={label} className="mt-3">
            <div className="flex justify-between text-sm mb-1.5">
              <span>{label}</span>
              <strong className="tabular-nums">{value}%</strong>
            </div>
            <div className="bg-white/10 rounded-full">
              <motion.div
                initial={{ scaleX: reduce ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6 }}
                className="origin-left h-2 rounded-full"
                style={{
                  width: (value / study.max) * 100 + "%",
                  background: study.accent,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <p>{study.takeaway}</p>
      <a
        href={socials.GitHub + "/" + study.repo}
        target="_blank"
        rel="noreferrer"
        className="btn mt-6 text-black"
        style={{ background: study.accent }}
      >
        View on GitHub <ArrowUpRight size={18} />
      </a>
    </Dialog>
  );
}

export default function MachineLearning() {
  const [study, setStudy] = useState(null);
  return (
    <section id="ml" className="wrap py-20 lg:py-28 border-t border-white/10">
      <Reveal className="mb-12">
        <h2 className="heading">
          Machine <span className="stroke">learning</span>
        </h2>
        <p className="mt-5 sm:text-lg">
          Adjust a shipment to run my two trained models in your browser, then
          explore the results from all three experiments.
        </p>
      </Reveal>
      <Reveal className="mb-12">
        <FreightEstimator />
      </Reveal>
      <div className="grid lg:grid-cols-3 gap-6">
        {studies.map((item, i) => (
          <Reveal key={item.image} index={i}>
            <button
              className="group flex flex-col w-full h-full rounded-3xl overflow-hidden text-left border border-white/10 bg-surface hover:border-[var(--accent)] focus-visible:border-[var(--accent)]"
              style={{ "--accent": item.accent }}
              onClick={() => setStudy(item)}
              aria-label={"See results for " + item.title}
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <img
                  loading="lazy"
                  src={asset(item.image)}
                  alt=""
                  width="1280"
                  height="853"
                  className="h-full w-full object-cover motion-safe:transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute top-5 left-5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-mono tracking-widest text-white">
                  ML / 0{i + 1}
                </span>
              </div>
              <div className="p-6 xl:p-8 flex flex-col flex-1 w-full">
                <span
                  style={{ color: item.accent }}
                  className="uppercase tracking-widest text-[11px] font-bold"
                >
                  {item.title} · {item.topic}
                </span>
                <h3 className="text-3xl font-bold tracking-tight mt-4 mb-3 text-balance">
                  {item.hook}
                </h3>
                <p className="mb-8">{item.summary}</p>
                <span className="mt-auto flex items-center justify-between border-t border-white/10 pt-5 font-semibold">
                  See results{" "}
                  <Plus
                    size={22}
                    style={{ color: item.accent }}
                    className="motion-safe:transition-transform group-hover:rotate-90"
                  />
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
      {study && <Findings study={study} close={() => setStudy(null)} />}
    </section>
  );
}
