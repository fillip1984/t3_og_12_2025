"use client";

import { useTheme } from "next-themes";
import { Button } from "./button";
import { Moon, Sun, Computer } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div>
      <Button
        onClick={() =>
          setTheme(
            theme === "dark" ? "light" : theme === "light" ? "system" : "dark",
          )
        }
      >
        {theme === "dark" ? (
          <Sun />
        ) : theme === "light" ? (
          <Moon />
        ) : (
          <Computer />
        )}
      </Button>
    </div>
  );
}
