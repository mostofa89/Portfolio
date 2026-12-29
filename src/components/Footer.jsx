import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal, menu, email, socials, Dialog } from "./shared";
const policies = {
  Privacy:
    "This portfolio has no contact form or analytics. Email links open your mail app. External sites and the hosting provider have their own privacy practices.",
  Cookies:
    "This site does not set cookies. Linked sites may use cookies when you visit them.",
};
export default function Footer() {
  const [policy, setPolicy] = useState(null);
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 pt-32 pb-10"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[25vw] leading-[.8] font-display font-bold opacity-5"
      >
        CONTACT
      </div>
      <div className="wrap relative">
        <Reveal className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="heading">Let’s talk.</h2>
            <p className="my-6 max-w-md">
              Have a project, research question or role in mind? Email me about
              it or connect with me on LinkedIn.
            </p>
            <a
              href={"mailto:" + email}
              className="btn bg-white text-black hover:bg-mint break-all"
            >
              {email}
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="grid grid-cols-2 lg:pl-24">
            {Object.entries({
              Menu: Object.fromEntries(
                menu.map((n) => [n, "#" + n.toLowerCase()]),
              ),
              Socials: socials,
            }).map(([name, links]) => (
              <div key={name}>
                <h3 className="label mb-5">{name}</h3>
                {Object.entries(links).map(([label, url]) => (
                  <a
                    key={url}
                    href={url}
                    className="block w-fit py-2 hover:text-mint"
                  >
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </Reveal>
        <div className="flex flex-wrap gap-5 text-gray-400 text-sm mt-32 border-t border-white/10 pt-8">
          <span className="mr-auto">
            © 2026 Abu Hena Mostofa Kamal Joy. All rights reserved.
          </span>
          {Object.keys(policies).map((name) => (
            <button
              className="hover:text-white"
              key={name}
              onClick={() => setPolicy(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      {policy && (
        <Dialog title={policy} close={() => setPolicy(null)}>
          <p>{policies[policy]}</p>
        </Dialog>
      )}
    </footer>
  );
}
