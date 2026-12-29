import { asset } from "./shared";
import { CalendarDays, Images, MessageCircle } from "lucide-react";

const covers = [
  {
    icon: CalendarDays,
    color: "#7fffd0",
    name: "DeadlineX",
    label: "Academic planner",
  },
  {
    icon: Images,
    color: "#ffb064",
    name: "Gallery Manager",
    label: "Image library",
  },
  {
    icon: MessageCircle,
    color: "#a5bbff",
    name: "Phone Assistant",
    label: "Samsung devices",
  },
];
export default function ProjectCover({ index }) {
  const { icon: Icon, color, name, label } = covers[index];
  return (
    <div
      aria-hidden="true"
      style={{ background: color }}
      className="h-full flex items-center justify-center [container-type:inline-size]"
    >
      <div className="relative w-[80%] p-[5cqw] bg-[#10171e] rounded-[3cqw] text-left shadow-2xl transition-transform duration-500 hover:-rotate-2">
        <div className="flex items-center gap-[3cqw]">
          <Icon size="10%" style={{ color }} />
          <div>
            <div
              className="uppercase text-[1.8cqw] tracking-[.2em]"
              style={{ color }}
            >
              {label}
            </div>
            <div className="text-[5.5cqw] font-bold tracking-tight leading-tight">
              {name}
            </div>
          </div>
        </div>
        {index === 0 ? (
          <div className="mt-[4cqw] grid grid-cols-7 gap-[1cqw]">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
              <div key={i} className="text-center text-[1.9cqw] text-gray-400">
                {day}
              </div>
            ))}
            {Array.from({ length: 21 }, (_, i) => (
              <div
                key={i}
                style={{
                  background: color,
                  opacity: [
                    0.15, 0.28, 0.35, 0.78, 0.65, 0.12, 0.08, 0.28, 0.45, 0.91,
                    0.67, 0.9, 0.28, 0.15, 0.34, 0.75, 0.99, 0.56, 0.37, 0.06,
                    0.12,
                  ][i],
                }}
                className="h-[4cqw] rounded-[.8cqw]"
              />
            ))}
          </div>
        ) : index === 1 ? (
          <div className="mt-[4cqw] flex gap-[2cqw]">
            {["freight", "traffic", "fraud"].map((name) => (
              <img
                key={name}
                alt=""
                loading="lazy"
                className="rounded-[1.5cqw] w-[31%] aspect-square object-cover"
                src={asset(name)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-[4cqw] text-[2.5cqw]">
            <div
              className="ml-auto w-fit rounded-[2cqw] p-[2cqw] text-black"
              style={{ background: color }}
            >
              Compare two Galaxy phones
            </div>
            <div className="w-fit mt-[2cqw] rounded-[2cqw] p-[2cqw] bg-white/10">
              Which models do you have in mind?
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
