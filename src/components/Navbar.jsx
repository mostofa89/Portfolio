import { menu } from "./shared";
export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#0f1115]/80 backdrop-blur-md border-b border-white/5">
      <nav className="wrap flex items-center h-20 lg:h-24">
        <a
          className="mr-auto text-xl sm:text-[28px] font-black tracking-tighter"
          href="#home"
        >
          JOY<span className="text-mint">.</span>
        </a>
        <div className="flex items-center gap-2 min-[360px]:gap-4 sm:gap-10 lg:gap-14">
          {menu.map((label) => (
            <a
              key={label}
              href={"#" + label.toLowerCase()}
              className="uppercase text-[10px] sm:text-sm font-semibold tracking-wider text-gray-300 hover:text-mint"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            aria-label="Contact Mostofa"
            className="grid place-items-center w-8 sm:w-12 aspect-square rounded-full border border-white/20 hover:border-mint"
          >
            <span className="dot" />
          </a>
        </div>
      </nav>
    </header>
  );
}
