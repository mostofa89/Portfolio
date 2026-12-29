import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import repos from "../data/repos.json";
import { Dialog, socials } from "./shared";

export default function RepositoryList({ close }) {
  const [query, setQuery] = useState("");
  const results = repos.filter((repo) =>
    Object.values(repo)
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <Dialog title="GitHub projects" close={close}>
      <input
        type="search"
        aria-label="Search repositories"
        placeholder="Search projects or languages"
        className="w-full bg-black/30 rounded-xl px-4 py-3 border border-white/20"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="my-4 flex justify-between text-sm">
        <span role="status">
          {results.length} of {repos.length} repositories
        </span>
        <a href={socials.GitHub} className="text-mint">
          @mostofa89
        </a>
      </div>
      <div className="h-[min(50dvh,520px)] overflow-y-auto overscroll-contain">
        {results.map((repo) => (
          <a
            key={repo.name}
            target="_blank"
            rel="noreferrer"
            className="flex gap-3 items-center py-4 pr-2 border-t border-white/10 hover:text-mint focus-visible:outline-offset-[-2px]"
            href={socials.GitHub + "/" + repo.name}
          >
            <div className="min-w-0">
              <strong className="[overflow-wrap:anywhere]">{repo.name}</strong>
              <p className="text-sm mt-1">
                {repo.description}
                {repo.language && (
                  <span className="text-mint"> · {repo.language}</span>
                )}
              </p>
            </div>
            <ArrowUpRight size={18} className="ml-auto shrink-0" />
          </a>
        ))}
        {!results.length && (
          <button className="text-mint py-5" onClick={() => setQuery("")}>
            No matches. Clear search
          </button>
        )}
      </div>
    </Dialog>
  );
}
