import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export const menu = ["About", "Work", "ML", "Contact"];
export const email = "mostofakamaljoy89@gmail.com";
export const socials = {
  GitHub: "https://github.com/mostofa89",
  LinkedIn: "https://www.linkedin.com/in/mostofa-kamal-joy-636b89260/",
};
// Production modules live in assets/ under the published site directory.
const bundle = import.meta.url;
export const publicBase = import.meta.env.DEV
  ? import.meta.env.BASE_URL
  : new URL("../", bundle).href;
export const asset = (name) => publicBase + name + ".jpg";

export function Reveal({ index = 0, ...props }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        delay: reduce ? 0 : index * 0.1,
        duration: reduce ? 0 : 0.6,
      }}
      {...props}
    />
  );
}

export function Dialog({ title, close, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      aria-label={title}
      className="w-[90%] max-w-xl rounded-3xl border border-white/10 bg-surface text-white backdrop:bg-black/75"
    >
      <div className="p-6 sm:p-10">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="font-bold text-2xl">{title}</h2>
          <button
            onClick={close}
            aria-label="Close"
            className="p-2 hover:text-mint"
          >
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
