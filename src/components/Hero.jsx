import { ROLE } from "../data/portfolio";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Mouse,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { Reveal, asset, email, socials } from "./shared";

function Badge() {
  const reduce = useReducedMotion();
  return (
    <div className="hanger">
      <motion.div
        animate={reduce ? {} : { y: [0, -15, 0], rotateZ: [-1, 1, -1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          drag
          dragElastic={0.2}
          dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
          dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
          whileDrag={{ rotate: -9, scale: 1.05 }}
          className="relative touch-none cursor-grab active:cursor-grabbing"
        >
          <div className="strap" aria-hidden="true">
            <span>✳ JOY.　✳ JOY.　✳ JOY.</span>
          </div>
          <div className="badge">
            <div className="clip" />
            <div className="photo">
              <img
                draggable="false"
                className="absolute inset-0 w-full h-full object-cover"
                src={asset("mostofa")}
                alt="Portrait of Mostofa Kamal Joy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent" />
              <div className="absolute bottom-[6%] left-[7%] right-[7%]">
                <strong className="text-[10cqw] tracking-tighter leading-none">
                  Mostofa K. Joy<span className="text-mint">.</span>
                </strong>
                <div className="text-[4cqw] text-gray-200 mt-1">{ROLE}</div>
                <div className="flex items-end justify-between mt-[5cqw]">
                  <div className="barcode" />
                  <svg viewBox="0 0 40 40" width="13%" aria-hidden="true">
                    {Array.from({ length: 6 }, (_, i) => (
                      <path
                        key={i}
                        transform={"rotate(" + i * 30 + " 20 20)"}
                        stroke="#00df8f"
                        strokeWidth="3.8"
                        d="M20 1V39"
                      />
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
      <div aria-hidden="true" className="dragHint">
        <svg
          width="66"
          height="48"
          viewBox="0 0 66 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M64 40Q19 52 6 5M2 19L6 4L19 13" />
        </svg>
        Drag me
      </div>
    </div>
  );
}
export default function Hero() {
  return (
    <section
      id="home"
      className="hero min-h-screen relative overflow-hidden flex items-center"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black opacity-[.02] tracking-tighter"
      >
        CODE
      </div>
      <div className="wrap relative grid lg:grid-cols-2 items-center">
        <Reveal className="relative z-10">
          <div className="label flex gap-3 items-center text-[clamp(10px,3vw,12px)] sm:text-sm">
            <span className="dot" />
            {ROLE}
          </div>
          <h1 className="heroTitle font-display font-bold">
            MOSTOFA
            <br />
            <span className="stroke">KAMAL JOY</span>
            <span className="text-mint">.</span>
          </h1>
          <p className="max-w-[465px] text-base sm:text-lg">
            I train models to estimate freight rates, detect payment fraud and
            classify crash reports. Try my{" "}
            <a
              href="#ml"
              className="text-mint hover:underline underline-offset-4"
            >
              live freight estimator
            </a>
            .
          </p>
          <div className="flex gap-3 sm:gap-5 mt-9">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="btn bg-gradient-to-br from-mint to-[#00b373] text-black"
              href="#work"
            >
              View My Work{" "}
              <ArrowUpRight strokeWidth={2.6} size={20} color="white" />
            </motion.a>
            <a
              href="#contact"
              className="btn bg-surface border border-white/20 hover:border-mint"
            >
              <span className="dot" />
              Contact Me
            </a>
          </div>
        </Reveal>
        <Reveal className="stage">
          <Badge />
        </Reveal>
      </div>
      <div className="wrap absolute bottom-8 lg:bottom-10 inset-x-0 flex items-center justify-between text-gray-400">
        <a
          href="#about"
          className="flex items-center gap-3 text-[10px] font-semibold tracking-[.22em] hover:text-white"
        >
          <Mouse size={20} strokeWidth={1.5} /> SCROLL DOWN{" "}
          <ArrowDown size={14} className="text-mint" />
        </a>
        <div className="flex gap-6">
          {[Github, Linkedin, Mail].map((Icon, i) => (
            <a
              key={i}
              className="hover:text-mint"
              aria-label={["GitHub", "LinkedIn", "Email"][i]}
              href={[...Object.values(socials), "mailto:" + email][i]}
            >
              <Icon size={20} strokeWidth={1.7} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
