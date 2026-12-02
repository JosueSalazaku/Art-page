import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/Components/ui/button";


export function ModeToggle() {
  const [theme, setThemeState] = React.useState<
    "theme-light" | "dark" | "system"
  >("theme-light");

  React.useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setThemeState(isDarkMode ? "dark" : "theme-light");
  }, []);

  React.useEffect(() => {
    const isDark =
      theme === "dark" ||
      (theme === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList[isDark ? "add" : "remove"]("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) {}
  }, [theme]);

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setThemeState(theme === "dark" ? "theme-light" : "dark")}
      aria-label="Toggle theme"
      className="rounded-full size-11 border-border/70 bg-background/80 backdrop-blur-md shadow-sm hover:bg-accent/10 hover:border-accent hover:text-accent"
    >
      {theme === "dark" ? (
        <Sun size={18} strokeWidth={1.5} />
      ) : (
        <Moon size={18} strokeWidth={1.5} />
      )}
    </Button>
  );
}