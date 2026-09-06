import { useEffect, useState } from "react";
import { useTranslation } from "@/i18n/context";
import { useTheme } from "@/theme/useTheme";
import { MoonIcon, SunIcon } from "@/components/ui/icons";

export function Header({ userId, saving, onUserIdChange }: { userId: string | null; saving: boolean; onUserIdChange: (v: string) => void }) {
  const { language, toggleLanguage, t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [draft, setDraft] = useState(userId ?? "");
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setDraft(userId ?? "");
  }, [userId, focused]);

  const commit = () => {
    const trimmed = draft.trim();
    if (!trimmed) {
      setDraft(userId ?? "");
      return;
    }
    if (trimmed !== (userId ?? "")) onUserIdChange(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") (e.target as HTMLInputElement).blur();
    if (e.key === "Escape") {
      setDraft(userId ?? "");
      (e.target as HTMLInputElement).blur();
    }
  };

  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/70 dark:bg-zinc-950/70 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-amber-500 grid place-items-center text-zinc-950 font-black text-sm">R</div>
          <div>
            <h1 className="font-display text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100 leading-none">{t("header.title")}</h1>
            <p className="text-[11px] text-zinc-500 leading-none mt-0.5">{t("header.subtitle")}</p>
          </div>
          {saving && <span className="ml-2 text-[11px] text-amber-600 dark:text-amber-400 animate-pulse">{t("common.saving")}</span>}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-[11px] tracking-widest uppercase text-zinc-500">{t("header.user")}</span>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => {
                setFocused(false);
                commit();
              }}
              onKeyDown={handleKeyDown}
              placeholder={t("header.userPlaceholder")}
              aria-label={t("header.user")}
              className="h-8 w-44 lg:w-56 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
            />
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1">
            <button
              onClick={toggleLanguage}
              aria-label={t("header.toggleLanguage")}
              title={t("header.toggleLanguage")}
              className="h-7 px-2.5 rounded-md text-xs font-semibold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-700"
            >
              {language === "pt" ? "PT" : "EN"} <span className="text-zinc-400">·</span> {language === "pt" ? "EN" : "PT"}
            </button>
            <button
              onClick={toggleTheme}
              aria-label={t("header.toggleTheme")}
              title={t("header.toggleTheme")}
              className="h-7 w-7 grid place-items-center rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-700"
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:grid h-8 px-3 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 place-items-center"
          >
            {t("header.version")}
          </a>
        </div>
      </div>
      {/* mobile user input */}
      <div className="sm:hidden px-4 pb-3">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            commit();
          }}
          onKeyDown={handleKeyDown}
          placeholder={t("header.userPlaceholder")}
          aria-label={t("header.user")}
          className="h-9 w-full rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
        />
      </div>
    </header>
  );
}
