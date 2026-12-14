"use client";

import { text } from "@/lib/i18n";
import { setLang, setTheme, useLang, useTheme } from "@/lib/prefs";
import { Bi } from "./Bi";
import { MoonIcon, SunIcon } from "./icons";

// KO/EN 전환. 지금 언어를 보여 주고 누르면 다른 언어로 바꾼다.
// 글자는 CSS가 <html lang>을 보고 고른다 (처음 그릴 때부터 맞게).
export function LangToggle() {
  const lang = useLang();
  const label = text(lang, "langSwitch");
  return (
    <button type="button" className="ib lang-btn" aria-label={label} title={label} onClick={() => setLang(lang === "ko" ? "en" : "ko")}>
      <Bi ko="KO" en="EN" />
    </button>
  );
}

// 라이트/다크 전환. 아이콘은 지금 모드(해 = 라이트, 달 = 다크)를, 이름은 누르면 바뀔 모드를 알려 준다.
export function ThemeToggle() {
  const lang = useLang();
  const theme = useTheme();
  const label = text(lang, theme === "dark" ? "themeToLight" : "themeToDark");
  return (
    <button type="button" className="ib" aria-label={label} title={label} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      <SunIcon className="hide-in-dark" />
      <MoonIcon className="hide-in-light" />
    </button>
  );
}
