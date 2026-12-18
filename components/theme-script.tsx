"use client"

import { useServerInsertedHTML } from "next/navigation"
import { useRef } from "react"

const themeInitScript = `(function () {
  try {
    var stored = localStorage.getItem("theme");
    var systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
    var resolved = theme === "system" ? (systemDark ? "dark" : "light") : theme;
    var root = document.documentElement;
    root.classList.toggle("dark", resolved === "dark");
    root.style.colorScheme = resolved;
  } catch (e) {}
})();`

export function ThemeScript() {
  const inserted = useRef(false)

  useServerInsertedHTML(() => {
    if (inserted.current) return null
    inserted.current = true

    return <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
  })

  return null
}
