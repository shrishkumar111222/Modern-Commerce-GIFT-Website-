"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, Mic, X, Clock, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { POPULAR_SEARCHES, useSearchSuggestions } from "@/features/search/use-search-suggestions";

const RECENT_KEY = "lw-recent-searches";
const MAX_RECENT = 5;

interface SearchBarProps {
  className?: string;
  autoFocus?: boolean;
  onNavigate?: () => void;
}

export function SearchBar({ className, autoFocus, onNavigate }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);
  const [recent, setRecent] = React.useState<string[]>([]);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const suggestions = useSearchSuggestions(query);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(RECENT_KEY);
        if (raw) setRecent(JSON.parse(raw));
      } catch {
        // ignore
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function saveRecent(term: string) {
    if (!term.trim()) return;
    const next = [term, ...recent.filter((r) => r !== term)].slice(0, MAX_RECENT);
    setRecent(next);
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  }

  function handleSubmit(term: string) {
    if (!term.trim()) return;
    saveRecent(term.trim());
    setIsOpen(false);
    onNavigate?.();
    router.push(`/search?q=${encodeURIComponent(term.trim())}`);
  }

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(query);
        }}
        className="relative flex items-center"
      >
        <Search
          className="text-ink-subtle pointer-events-none absolute left-4 h-4 w-4"
          aria-hidden="true"
        />
        <label htmlFor="site-search" className="sr-only">
          Search products
        </label>
        <input
          id="site-search"
          type="search"
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          placeholder="Search for toys, gifts, brands..."
          className="border-border bg-surface-muted text-ink placeholder:text-ink-subtle focus:border-primary-600 h-11 w-full rounded-full border pr-20 pl-11 text-sm transition-colors focus:bg-white focus:outline-none"
        />
        <div className="absolute right-1.5 flex items-center gap-1">
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="text-ink-subtle hover:bg-border/60 flex h-8 w-8 items-center justify-center rounded-full"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            aria-label="Voice search (coming soon)"
            title="Voice search — coming soon"
            className="text-ink-subtle hover:bg-border/60 flex h-8 w-8 items-center justify-center rounded-full"
            onClick={() => setIsOpen(true)}
          >
            <Mic className="h-4 w-4" />
          </button>
        </div>
      </form>

      {isOpen && (
        <div className="border-border shadow-lifted absolute top-full left-0 z-40 mt-2 w-full overflow-hidden rounded-2xl border bg-white">
          {query.trim() ? (
            <ul className="max-h-96 overflow-y-auto py-2">
              {suggestions.length === 0 && (
                <li className="text-ink-subtle px-4 py-6 text-center text-sm">
                  No matches for &ldquo;{query}&rdquo;. Try a different term.
                </li>
              )}
              {suggestions.map((s) => (
                <li key={`${s.type}-${s.id}`}>
                  <Link
                    href={s.href}
                    onClick={() => {
                      saveRecent(query);
                      setIsOpen(false);
                      onNavigate?.();
                    }}
                    className="text-ink hover:bg-surface-muted flex items-center justify-between gap-3 px-4 py-2.5 text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <Search className="text-ink-subtle h-3.5 w-3.5" />
                      {s.label}
                      {s.type === "category" && (
                        <span className="bg-primary-50 text-primary-700 rounded-full px-2 py-0.5 text-[10px] font-semibold">
                          Category
                        </span>
                      )}
                    </span>
                    <span className="text-ink-subtle shrink-0 text-xs">{s.meta}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-4">
              {recent.length > 0 && (
                <div className="mb-4">
                  <p className="text-ink-subtle mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase">
                    <Clock className="h-3.5 w-3.5" /> Recent searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {recent.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => handleSubmit(term)}
                        className="border-border text-ink hover:border-primary-600 hover:text-primary-700 rounded-full border px-3 py-1.5 text-xs"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <p className="text-ink-subtle mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase">
                  <TrendingUp className="h-3.5 w-3.5" /> Popular searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => handleSubmit(term)}
                      className="bg-surface-muted text-ink hover:bg-primary-50 hover:text-primary-700 rounded-full px-3 py-1.5 text-xs"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
