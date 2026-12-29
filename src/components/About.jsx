import Toolkit from "./Toolkit";
import { Download, ArrowUpRight } from "lucide-react";
import { CV_FILE } from "../data/portfolio";
import { Reveal, publicBase } from "./shared";
import repos from "../data/repos.json";
const cvUrl = publicBase + CV_FILE;
export default function About() {
  return (
    <section
      id="about"
      className="wrap py-32 grid gap-16 items-center lg:grid-cols-2"
    >
      <Reveal>
        <h2 className="heading">
          Beyond the
          <br /> code<span className="text-mint">.</span>
        </h2>
        <p className="my-6">
          I’m Abu Hena Mostofa Kamal Joy, a Computer Science and Engineering
          student at BRAC University in Dhaka. I train and evaluate machine
          learning models, then build web applications that let people explore
          their predictions.
        </p>
        <p>
          For my freight estimator, I brought two Python models into the browser
          and checked the JavaScript results against CatBoost across 654 cases.
          You can{" "}
          <a href="#ml" className="text-mint hover:underline">
            try the estimator
          </a>{" "}
          or{" "}
          <a href="#services" className="text-mint hover:underline">
            explore my development and research
          </a>
          .
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <a
            href={cvUrl}
            download={CV_FILE}
            className="btn bg-mint text-black hover:bg-white"
          >
            Download my CV <Download size={17} />
          </a>
          <a
            href={cvUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-mint hover:text-white"
          >
            View CV <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="flex mt-10 divide-x divide-white/20">
          {[
            repos.length,
            repos.filter((r) => r.language === "Jupyter Notebook").length,
          ].map((n, i) => (
            <div key={n} className="pr-6 last:pl-6">
              <b className="text-4xl sm:text-5xl tracking-tighter">{n}</b>
              <p>{i ? "Notebook repos" : "Public repos"}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Toolkit />
    </section>
  );
}
